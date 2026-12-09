import { useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { tr } from "../i18n";
import { useWorkspace } from "../state/workspace";
import { programmeOf, visibleReports } from "../domain/programme";
import type { DiscrepancyReport, ReviewLevel } from "../domain/programme-types";
import {
  Markdown,
  Modal,
  PageHeading,
  TextCounter,
  dateTime,
  downloadText,
} from "../components/ui";
import { Pagination, usePagination } from "../components/Pagination";

export function ReportsPage({ staff = false }: { staff?: boolean }) {
  useTranslation();
  const { state, actor } = useWorkspace();
  const reports = visibleReports(state, actor, staff);
  const pages = usePagination(
    reports,
    `${actor.id}:${actor.role}:${staff}`,
    12,
  );
  const [selected, setSelected] = useState<string | null>(null);
  const report = reports.find((row) => row.id === selected);
  return (
    <>
      <PageHeading title={tr(staff ? "Discrepancy reports" : "My reports")} />
      <section className="panel programme-list">
        {pages.items.map((row) => (
          <button
            className="programme-list-row"
            key={row.id}
            onClick={() => setSelected(row.id)}
          >
            <span>
              <strong>
                {state.records.find((record) => record.id === row.recordId)
                  ?.name || row.recordId}
              </strong>
              <small>
                {row.recordId} · {dateTime(row.created)}
              </small>
            </span>
            <span>{tr(row.status)}</span>
          </button>
        ))}
        {!reports.length && (
          <p className="panel-empty-note">{tr("No reports in this view.")}</p>
        )}
        <Pagination {...pages} />
      </section>
      {report && (
        <ReportDialog
          key={`${report.id}:${staff}`}
          report={report}
          staff={staff}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}
function ReportDialog({
  report,
  staff,
  onClose,
}: {
  report: DiscrepancyReport;
  staff: boolean;
  onClose: () => void;
}) {
  const { run, state } = useWorkspace();
  const navigate = useNavigate();
  const location = useLocation();
  const [status, setStatus] = useState(report.status);
  const [response, setResponse] = useState(report.response);
  return (
    <Modal title={tr("Discrepancy report")} onClose={onClose} wide>
      <p className="mono report-reference">{report.recordId}</p>
      <div className="report-submission">
        <Markdown>{report.body}</Markdown>
      </div>
      {staff ? (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (
              run({
                type: "report-handle",
                id: report.id,
                revision: report.revision,
                status,
                response,
              })
            )
              onClose();
          }}
        >
          <p className="field-help">
            {tr(
              "Reporter identity and original evidence stay private. The response below is shared with the reporter and case participants.",
            )}
          </p>
          <label>
            {tr("Status")}
            <select
              aria-label={tr("Status")}
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as DiscrepancyReport["status"])
              }
            >
              {["received", "reviewing", "resolved", "dismissed"].map(
                (value) => (
                  <option key={value} value={value}>
                    {tr(value)}
                  </option>
                ),
              )}
            </select>
          </label>
          <label>
            {tr("Shared response")}
            <textarea
              aria-label={tr("Shared response")}
              value={response}
              maxLength={2000}
              rows={5}
              onChange={(event) => setResponse(event.target.value)}
            />
            <TextCounter value={response} max={2000} />
          </label>
          <div className="modal-actions">
            <button
              type="button"
              className="button button-secondary"
              onClick={() => {
                onClose();
                navigate(
                  `${location.pathname.startsWith("/admin") ? "/admin" : "/review"}/cases/${report.caseId}`,
                );
              }}
            >
              {tr("Open case")}
            </button>
            <button className="button button-primary" type="submit">
              {tr("Save outcome")}
            </button>
          </div>
        </form>
      ) : (
        <>
          <p className="field-help">
            {tr(
              "Your report does not grant access to the website's private case.",
            )}
          </p>
          <h3>{tr("Response")}</h3>
          <p>{report.response || tr("Awaiting review.")}</p>
          <button
            className="button button-secondary"
            onClick={() => {
              onClose();
              navigate(
                `/public/record/${state.records.find((record) => record.id === report.recordId)?.id || report.recordId}`,
              );
            }}
          >
            {tr("View public record")}
          </button>
        </>
      )}
    </Modal>
  );
}
export function BoostCard({ caseId }: { caseId: string }) {
  useTranslation();
  const { state, actor, run } = useWorkspace();
  const item = state.cases.find((row) => row.id === caseId);
  const order = programmeOf(state).boosts.find(
    (row) => row.caseId === caseId && row.payment === "paid",
  );
  if (
    !item ||
    item.applicant !== actor.id ||
    item.status !== "pending" ||
    item.owner
  )
    return null;
  return (
    <section className="panel boost-card">
      <h3>{tr("Priority review")}</h3>
      <p>{tr("Optional queue priority. No guaranteed time or approval.")}</p>
      <button
        className="button button-secondary full-width"
        disabled={Boolean(order)}
        onClick={() => run({ type: "boost-demo-purchase", id: caseId })}
      >
        {tr(order ? "Priority active" : "Simulate priority - $15 example")}
      </button>
      <small>{tr("Demo only. No payment is taken.")}</small>
    </section>
  );
}
export function FinancePage({
  view,
}: {
  view: "personal" | "review" | "admin";
}) {
  const { i18n } = useTranslation();
  const { state, actor, run } = useWorkspace();
  const programme = programmeOf(state);
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const orders = programme.boosts.filter(
    (row) =>
      view === "admin" ||
      (view === "personal"
        ? row.buyer === actor.id
        : row.reviewer === actor.id ||
          state.cases.some(
            (item) => item.id === row.caseId && item.owner === actor.id,
          )),
  );
  const pages = usePagination(orders, `${view}:${actor.id}`, 12);
  const money = (value: number) =>
    new Intl.NumberFormat(i18n.language, {
      style: "currency",
      currency: "USD",
    }).format(value / 100);
  const eligible = programme.boosts.filter(
    (row) =>
      row.payment === "paid" &&
      row.payout === "eligible" &&
      row.completed?.startsWith(month),
  );
  return (
    <>
      <PageHeading
        title={tr(
          view === "personal"
            ? "Priority purchases"
            : view === "review"
              ? "Review statements"
              : "Finance & statements",
        )}
      />
      <p className="programme-demo-note">
        {tr(
          "Illustrative ledger only. Prices and the 70/30 split are demo settings. No provider, funds or bank statements are connected.",
        )}
      </p>
      {view === "admin" && (
        <section className="panel statement-toolbar">
          <label>
            {tr("Statement month")}
            <input
              type="month"
              maxLength={7}
              value={month}
              onChange={(event) => setMonth(event.target.value)}
            />
          </label>
          <button
            className="button button-secondary"
            onClick={() =>
              downloadText(
                JSON.stringify(
                  {
                    month,
                    orders: programme.boosts.filter((row) =>
                      row.completed?.startsWith(month),
                    ),
                    settlements: programme.settlements.filter(
                      (row) => row.month === month,
                    ),
                  },
                  null,
                  2,
                ),
                `demo-statement-${month}.json`,
                "application/json",
              )
            }
          >
            {tr("Download statement")}
          </button>
          <button
            className="button button-primary"
            disabled={!eligible.length}
            onClick={() =>
              run({
                type: "settle-month",
                month,
                revision: programme.financeRevision,
              })
            }
          >
            {tr("Simulate monthly payout")}
          </button>
        </section>
      )}
      <section className="panel programme-list">
        {pages.items.map((order) => {
          const item = state.cases.find((row) => row.id === order.caseId);
          return (
            <div key={order.id} className="programme-list-row finance-row">
              <span>
                <strong>{item?.name || order.caseId}</strong>
                <small>
                  {dateTime(order.created)} · {tr(order.payment)} ·{" "}
                  {tr(order.payout)}
                </small>
              </span>
              <span>
                {money(
                  view === "review" ? order.reviewerMinor : order.amountMinor,
                )}
                {view === "admin" && (
                  <small>
                    {tr("Reviewer")}: {money(order.reviewerMinor)} ·{" "}
                    {tr("Platform")}: {money(order.platformMinor)}
                  </small>
                )}
              </span>
              {view === "review" &&
                order.payout === "pending" &&
                order.payment === "paid" && (
                  <button
                    className="button button-secondary"
                    onClick={() =>
                      run({ type: "boost-complete", id: order.id })
                    }
                  >
                    {tr("Mark review complete")}
                  </button>
                )}
              {view === "admin" &&
                order.payment === "paid" &&
                order.payout !== "paid" && (
                  <button
                    className="button button-secondary"
                    onClick={() => run({ type: "boost-refund", id: order.id })}
                  >
                    {tr("Simulate refund")}
                  </button>
                )}
            </div>
          );
        })}
        {!orders.length && (
          <p className="panel-empty-note">{tr("No entries yet.")}</p>
        )}
        <Pagination {...pages} />
      </section>
    </>
  );
}
export function ReviewerAccessPage() {
  useTranslation();
  const { state, actor } = useWorkspace();
  if (actor.role !== "admin") return null;
  return (
    <>
      <PageHeading title={tr("Reviewer access")} />
      <section className="panel programme-list">
        {Object.entries(programmeOf(state).members).map(([id, member]) => (
          <MemberAccessRow
            key={`${id}:${member.active}:${member.level}`}
            id={id}
            active={member.active}
            level={member.level}
          />
        ))}
      </section>
      <RoleMatrix />
    </>
  );
}
function MemberAccessRow({
  id,
  active,
  level,
}: {
  id: string;
  active: boolean;
  level: ReviewLevel;
}) {
  const { state, run } = useWorkspace();
  const [enabled, setEnabled] = useState(active);
  const [tier, setTier] = useState(level);
  return (
    <form
      className="programme-list-row"
      onSubmit={(event) => {
        event.preventDefault();
        run({ type: "reviewer-access", id, active: enabled, level: tier });
      }}
    >
      <strong>{state.profiles[id]?.name || id}</strong>
      <label>
        {tr("Level")}
        <select
          aria-label={`${state.profiles[id]?.name || id} - ${tr("Level")}`}
          value={tier}
          onChange={(event) => setTier(event.target.value as ReviewLevel)}
        >
          {["contributor", "reviewer", "lead"].map((value) => (
            <option key={value} value={value}>
              {tr(value)}
            </option>
          ))}
        </select>
      </label>
      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(event) => setEnabled(event.target.checked)}
        />
        {tr("Active")}
      </label>
      <button className="button button-secondary" type="submit">
        {tr("Save access")}
      </button>
    </form>
  );
}
export function RoleMatrix() {
  return (
    <details className="role-matrix">
      <summary>{tr("Roles and responsibilities")}</summary>
      <div className="table-scroll">
        <table className="case-table">
          <thead>
            <tr>
              <th>{tr("Role")}</th>
              <th>{tr("Responsibility")}</th>
            </tr>
          </thead>
          <tbody>
            {[
              [
                "Member",
                "Own requests, reports and optional priority purchases.",
              ],
              [
                "contributor",
                "Claim work, collect evidence, draft findings and request lead sign-off.",
              ],
              [
                "reviewer",
                "Review assigned cases and sign decisions that meet the criteria.",
              ],
              [
                "lead",
                "Review cases explicitly sent for sign-off; supervise assessment quality.",
              ],
              [
                "Administrator",
                "Manage access, records, reports, publication and statements. No shell or arbitrary execution.",
              ],
            ].map(([role, body]) => (
              <tr key={role}>
                <td>{tr(role)}</td>
                <td>{tr(body)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
export function ReviewerDirectory() {
  useTranslation();
  const { state } = useWorkspace();
  const navigate = useNavigate();
  const { id } = useParams();
  const members = Object.entries(programmeOf(state).members).filter(
    ([key, member]) => member.active && (!id || key === id),
  );
  return (
    <div className="programme-page">
      <h1>{tr(id ? "Reviewer profile" : "Reviewers")}</h1>
      <p className="programme-lead">
        {tr(
          "Named contributors, published work and public professional references.",
        )}
      </p>
      {members.map(([key, member]) => (
        <section className="panel directory-member" key={key}>
          <h2>{state.profiles[key]?.name || key}</h2>
          <p>{tr(member.level)}</p>
          <p>{state.profiles[key]?.bio || ""}</p>
          {state.profiles[key]?.website &&
            /^https?:\/\//.test(state.profiles[key].website) && (
              <a
                href={state.profiles[key].website}
                target="_blank"
                rel="noopener noreferrer"
              >
                {tr("Professional reference")}
              </a>
            )}
          <h3>{tr("Published records")}</h3>
          {state.records
            .filter((record) => record.reviewer === key)
            .map((record) => (
              <button
                className="programme-list-row"
                key={record.id}
                onClick={() => navigate(`/public/record/${record.id}`)}
              >
                <strong>{record.name}</strong>
                <small>{record.id}</small>
              </button>
            ))}
          {!id && (
            <button
              className="text-link"
              onClick={() =>
                navigate(
                  `/people/${encodeURIComponent(state.profiles[key]?.username || key)}`,
                )
              }
            >
              {tr("View profile")}
            </button>
          )}
        </section>
      ))}
      {!members.length && <p>{tr("Reviewer not found.")}</p>}
    </div>
  );
}
export function TreasuryPage() {
  const { i18n } = useTranslation();
  const { state } = useWorkspace();
  const p = programmeOf(state);
  const money = (value: number) =>
    new Intl.NumberFormat(i18n.language, {
      style: "currency",
      currency: "USD",
    }).format(value / 100);
  return (
    <div className="programme-page">
      <h1>{tr("Programme transparency")}</h1>
      <p className="programme-lead">
        {tr(
          "Illustrative totals from the local simulation. No funds or bank statements are connected.",
        )}
      </p>
      {p.settlements.map((row) => (
        <section className="panel treasury-month" key={row.id}>
          <h2>{row.month}</h2>
          <p>
            {tr("Completed reviews")}: {row.orders.length}
          </p>
          <p>
            {tr("Reviewer payouts")}: {money(row.totalMinor)}
          </p>
          <p>
            {tr("Platform allocation")}:{" "}
            {money(
              p.boosts
                .filter((order) => row.orders.includes(order.id))
                .reduce((sum, order) => sum + order.platformMinor, 0),
            )}
          </p>
        </section>
      ))}
      {!p.settlements.length && (
        <p>{tr("No public statement has been issued in this simulation.")}</p>
      )}
    </div>
  );
}

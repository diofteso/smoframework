import { recordLabels } from "../domain/model";
import { criteriaDefinitions } from "../domain/programme";
import { portalResource } from "../domain/portals";
import { TextCounter } from "../components/ui";
import { TEXT_LIMITS } from "../domain/limits";
import { EmbedPanel } from "../components/EmbedPanel";
export { EmbedPanel } from "../components/EmbedPanel";
import { tr } from "../i18n";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
  useSearchParams,
  useLocation,
} from "react-router-dom";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Copy,
  ExternalLink,
  Flag,
  Globe2,
  Search,
  ShieldCheck,
} from "lucide-react";
import {
  Badge,
  EmptyState,
  LabelPill,
  Modal,
  Markdown,
  PageHeading,
  Pill,
  copyText,
  downloadText,
  dateShort,
  dateTime,
} from "../components/ui";
import { useWorkspace } from "../state/workspace";
import { people } from "../domain/model";
import { Pagination, usePagination } from "../components/Pagination";
import { useConsent } from "../state/consent";

export function RegistryPage({ publicMode = false }: { publicMode?: boolean }) {
  useTranslation();
  const { state } = useWorkspace();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();
  const location = useLocation();
  const shown = state.records.filter(
    (item) =>
      (filter === "all" || item.label === filter) &&
      `${item.name} ${item.domain} ${item.id}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const pagination = usePagination(shown, `${query}:${filter}`, 12);
  return (
    <>
      <PageHeading
        eyebrow="PUBLIC VERIFICATION REGISTRY"
        title={tr("Sổ xác minh public")}
        description={tr(
          "Đúng chủ thể. Rõ phạm vi. Có bằng chứng để đối chiếu.",
        )}
      >
        <span className="registry-count">
          <span className="small-live-dot" />
          {state.records.length} {tr("records")}
        </span>
      </PageHeading>
      <div className="registry-toolbar">
        <div className="filter-tabs">
          {["all", "Verified", "Protected", "Collab"].map((value) => (
            <button
              className={filter === value ? "selected" : ""}
              key={value}
              onClick={() => setFilter(value)}
            >
              {value === "all" ? tr("Tất cả bản ghi") : value}
            </button>
          ))}
        </div>
        <label className="search-input">
          <Search size={16} />
          <input
            aria-label={tr("Tìm bản ghi public")}
            maxLength={TEXT_LIMITS.search}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={tr("Tìm domain, tên hoặc mã...")}
          />
        </label>
      </div>
      <div className="registry-grid">
        {pagination.items.map((record) => (
          <button
            className="record-card"
            key={record.id}
            onClick={() =>
              navigate(
                `${publicMode ? "/public/record" : portalResource(location.pathname, "record")}/${record.id}`,
              )
            }
          >
            <div className="record-card-top">
              <span className="mono">{record.id}</span>
              <ArrowUpRight size={17} />
            </div>
            <div className="record-card-art">
              <Badge label={record.label} status={record.status} size={132} />
            </div>
            <div className="record-card-subject">
              <h3>{record.name}</h3>
              <span>
                <Globe2 size={13} />
                {record.domain}
              </span>
            </div>
            <div className="record-card-footer">
              <Pill status={record.status} />
              <small>{dateShort(record.issued)}</small>
            </div>
          </button>
        ))}
      </div>
      <Pagination {...pagination} />
      {shown.length === 0 && (
        <EmptyState
          title={tr("Chưa có bản ghi phù hợp")}
          description={tr("Thử tìm bằng tên website hoặc domain khác.")}
        />
      )}
      <div className="registry-footnote">
        <ShieldCheck size={17} />
        <p>
          {tr(
            "Badge ghi nhận phạm vi và kết quả được công bố. Nó không bảo đảm mọi hoạt động hoặc toàn bộ website luôn an toàn.",
          )}
        </p>
      </div>
    </>
  );
}

export function PublicRecordPage({
  publicMode = false,
}: {
  publicMode?: boolean;
}) {
  useTranslation();
  const { id } = useParams();
  const { state, notify, signedIn, run } = useWorkspace();
  const { accepted } = useConsent();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const location = useLocation();
  const [report, setReport] = useState(false);
  const [reason, setReason] = useState("");
  const [reportAcknowledged, setReportAcknowledged] = useState(false);
  const record = state.records.find((item) => item.id === id);
  const reportDestination = `/public/record/${id}?report=1`;
  const openReport = () => navigate(reportDestination);
  useEffect(() => {
    if (!record || params.get("report") !== "1") return;
    if (!signedIn) {
      navigate(
        `/auth?next=${encodeURIComponent(`/public/record/${record.id}?report=1`)}`,
        { replace: true },
      );
    } else if (!accepted) {
      navigate(
        `/consent?next=${encodeURIComponent(`/public/record/${record.id}?report=1`)}`,
        { replace: true },
      );
    } else {
      setReport(true);
      setReportAcknowledged(false);
      navigate(location.pathname, { replace: true });
    }
  }, [record, params, signedIn, accepted, navigate, location.pathname]);
  if (!record)
    return (
      <EmptyState
        title={tr("Không tìm thấy bản ghi")}
        description={tr("Mã này chưa được cấp trong bản xem thử.")}
      />
    );
  return (
    <>
      <button
        className="back-link"
        onClick={() =>
          navigate(
            publicMode
              ? "/public/registry"
              : portalResource(location.pathname, "registry"),
          )
        }
      >
        {tr("← Sổ xác minh public")}
      </button>
      <div className="record-detail-hero">
        <div className="public-badge">
          <Badge label={record.label} size={175} status={record.status} flip />
        </div>
        <div className="public-record-title">
          <span className="eyebrow">
            {tr("PUBLIC VERIFICATION RECORD · MINH HỌA")}
          </span>
          <div className="public-title-row">
            <h1>{record.name}</h1>
            <Pill status={record.status} />
          </div>
          <p className="domain-text">
            <Globe2 size={15} />
            {record.domain}
          </p>
          <span className="public-id mono">
            {record.id}
            <button
              className="icon-button"
              aria-label={tr("Sao chép mã bản ghi")}
              onClick={() => copyText(record.id, notify)}
            >
              <Copy size={13} />
            </button>
          </span>
        </div>
        <div className="public-hero-stamp">
          <ShieldCheck size={25} />
          <strong>{record.label}</strong>
          <span>DiOfTeSo</span>
        </div>
      </div>
      {record.domain === "diofteso.example" && (
        <p className="self-issued-note">
          {tr(
            "A self-issued example for this prototype, not an independent review.",
          )}
        </p>
      )}
      {record.status !== "active" && (
        <div className="inline-banner warning">
          <Flag size={20} />
          <div>
            <strong>
              {tr("Bản ghi này")} {tr(recordLabels[record.status])}.
            </strong>
            <p>
              {tr("Trạng thái cập nhật lúc")}{" "}
              {dateTime(record.statusUpdated || record.updated)}
              {tr(". Không sử dụng badge như một xác minh đang hiệu lực.")}
            </p>
          </div>
        </div>
      )}
      <div className="detail-columns public-columns">
        <div>
          <section className="panel">
            <div className="panel-heading">
              <div>
                <h2>{tr("Kết quả & phạm vi đánh giá")}</h2>
                <p>
                  {tr(
                    "Published criterion results and their documented limits.",
                  )}
                </p>
              </div>
              <LabelPill label={record.label} />
            </div>
            <div className="check-list">
              {record.criteria?.length ? (
                record.criteria.map((result) => (
                  <div className="check-row" key={result.key}>
                    <div>
                      <strong>
                        {tr(
                          criteriaDefinitions.find(
                            (def) => def.key === result.key,
                          )?.title || result.key,
                        )}
                      </strong>
                      <p>{result.summary || tr("No public note recorded.")}</p>
                    </div>
                    <span
                      className={`criterion-result result-${result.status}`}
                    >
                      {tr(result.status)}
                    </span>
                  </div>
                ))
              ) : (
                <p className="panel-empty-note">
                  {tr(
                    "This sample has no recorded criterion results. No checks are implied.",
                  )}
                </p>
              )}
            </div>
            <div className="public-scope">
              <h3>{tr("Giới hạn của kết quả")}</h3>
              <p>
                {tr(
                  "Bản ghi mô tả các kiểm tra trong phạm vi đã thống nhất, tại thời điểm đánh giá. Đây không phải kết luận về toàn bộ tính hợp pháp hoặc cam kết website không có lỗ hổng.",
                )}
              </p>
            </div>
          </section>
          <section className="panel assessment-public">
            <div className="panel-heading">
              <div>
                <h2>{tr("Reviewer's assessment")}</h2>
                {record.assessment && (
                  <p>
                    {state.profiles[record.assessment.author]?.name ||
                      people[record.assessment.author] ||
                      tr("Reviewer")}{" "}
                    · {dateTime(record.assessment.updated)}
                  </p>
                )}
              </div>
            </div>
            <div className="case-description">
              {record.assessment ? (
                <Markdown>{record.assessment.body}</Markdown>
              ) : (
                <p className="muted">{tr("No assessment published yet.")}</p>
              )}
            </div>
          </section>
          <section className="panel reference-panel">
            <div className="panel-heading">
              <h2>{tr("Tham chiếu công khai")}</h2>
              <span className="mini-label">EVIDENCE</span>
            </div>
            {[
              [tr("Thông tin vận hành"), `https://${record.domain}/about`],
              [
                tr("Chính sách quyền riêng tư"),
                `https://${record.domain}/privacy`,
              ],
              [
                tr("Mã xác minh quyền quản lý"),
                `https://${record.domain}/.well-known/diofteso`,
              ],
            ].map(([title, url]) => (
              <div className="reference-item" key={title}>
                <span className="reference-icon">
                  <ExternalLink size={16} />
                </span>
                <div>
                  <strong>{title}</strong>
                  <small>{url}</small>
                </div>
                <span className="muted">{tr("Minh họa")}</span>
              </div>
            ))}
          </section>
          <EmbedPanel record={record} />
        </div>
        <aside className="detail-aside">
          <section className="panel public-record-info">
            <div className="panel-heading">
              <h2>{tr("Thông tin xác minh")}</h2>
            </div>
            <dl>
              <div>
                <dt>{tr("Chủ thể")}</dt>
                <dd>{record.name}</dd>
              </div>
              <div>
                <dt>{tr("Đại diện DiOfTeSo")}</dt>
                <dd>
                  <button
                    className="text-link"
                    onClick={() => navigate(`/reviewers/${record.reviewer}`)}
                  >
                    {state.profiles[record.reviewer]?.name ||
                      people[record.reviewer] ||
                      record.reviewer}
                  </button>
                </dd>
              </div>
              <div>
                <dt>{tr("Tiêu chí")}</dt>
                <dd>{record.criteriaVersion || tr("Not recorded")}</dd>
              </div>
              <div>
                <dt>{tr("Cấp lúc")}</dt>
                <dd>{dateTime(record.issued)}</dd>
              </div>
              <div>
                <dt>{tr("Cập nhật")}</dt>
                <dd>{dateTime(record.updated)}</dd>
              </div>
              <div>
                <dt>{tr("Phạm vi")}</dt>
                <dd>{record.domain}</dd>
              </div>
            </dl>
          </section>
          <section className="panel archive-card">
            <span className="archive-symbol">
              <Code2 size={22} />
            </span>
            <h3>{tr("Bản sao public")}</h3>
            <p>{tr("Được xuất từ dữ liệu đã duyệt theo lịch hằng tuần.")}</p>
            <div>
              <span className="small-live-dot" />
              Snapshot {dateShort(state.lastExport)}
            </div>
            <button
              className="text-link subtle"
              onClick={() => {
                downloadText(
                  JSON.stringify(record, null, 2),
                  `${record.id}.json`,
                  "application/json",
                );
                notify(tr("Đã tải bản ghi JSON mô phỏng."));
              }}
            >
              {tr("Tải bản ghi JSON")} <ArrowDownToLine size={15} />
            </button>
          </section>
          <section className="panel report-card">
            <Flag size={21} />
            <h3>{tr("Có thông tin cần cập nhật?")}</h3>
            <p>{tr("Gửi chi tiết để đội ngũ xem xét và đối chiếu lại.")}</p>
            <button
              className="button button-secondary full-width"
              onClick={openReport}
            >
              {tr("Báo cáo sai lệch")} <ArrowRight size={15} />
            </button>
          </section>
        </aside>
      </div>
      {report && signedIn && accepted && (
        <Modal
          title={tr("Gửi phản hồi về bản ghi")}
          onClose={() => setReport(false)}
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (!signedIn || !accepted) {
                openReport();
                return;
              }
              if (
                !reportAcknowledged ||
                reason.trim().length < 15 ||
                reason.length > TEXT_LIMITS.report
              )
                return;
              if (
                !run({
                  type: "report-create",
                  recordId: record.id,
                  body: reason,
                })
              )
                return;
              navigate("/reports");
              setReport(false);
              setReason("");
              setReportAcknowledged(false);
            }}
          >
            <p className="modal-copy">
              {tr("Bản ghi")} <span className="mono">{record.id}</span>
            </p>
            <label>
              {tr("Thông tin cần đối chiếu")}
              <>
                <textarea
                  required
                  value={reason}
                  onChange={(event) => setReason(event.target.value)}
                  rows={5}
                  placeholder={tr(
                    "Mô tả thông tin chưa chính xác và đường dẫn tham chiếu...",
                  )}
                  minLength={15}
                  maxLength={TEXT_LIMITS.report}
                />
                <TextCounter value={reason} max={TEXT_LIMITS.report} />
              </>
            </label>
            <label className="checkbox-row report-acknowledgement">
              <input
                type="checkbox"
                required
                checked={reportAcknowledged}
                onChange={(event) =>
                  setReportAcknowledged(event.target.checked)
                }
              />
              <span>
                {tr(
                  "I understand that sending a report does not give me access to this website's private case or conversation.",
                )}
              </span>
            </label>
            <div className="modal-actions">
              <button
                className="button button-secondary"
                type="button"
                onClick={() => setReport(false)}
              >
                {tr("Hủy")}
              </button>
              <button
                className="button button-primary"
                type="submit"
                disabled={
                  !reportAcknowledged ||
                  reason.trim().length < 15 ||
                  reason.length > TEXT_LIMITS.report
                }
              >
                {tr("Gửi phản hồi")}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}

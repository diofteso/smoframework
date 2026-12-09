import { publicSnapshot } from "../domain/publication";
import { tr } from "../i18n";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowDownToLine,
  ArrowRight,
  Check,
  ChevronRight,
  FileText,
  GitBranch,
  RefreshCw,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  Badge,
  CaseTable,
  LabelPill,
  Markdown,
  Modal,
  PageHeading,
  Pill,
  dateTime,
  downloadText,
} from "../components/ui";
import { useWorkspace } from "../state/workspace";
import { Pagination, usePagination } from "../components/Pagination";
import type {
  MemberApplication,
  PublicRecord,
  RecordStatus,
} from "../domain/model";

export default function AdminPage() {
  useTranslation();
  const { state, actor, run, notify } = useWorkspace();
  const { section } = useParams();
  const tab =
    section &&
    ["records", "cases", "members", "export", "audit"].includes(section)
      ? section
      : "overview";
  const [member, setMember] = useState<MemberApplication | null>(null);
  const [change, setChange] = useState<{
    record: PublicRecord;
    status: RecordStatus;
  } | null>(null);
  const [schedule, setSchedule] = useState(tr("Thứ Hai, 09:00"));
  const navigate = useNavigate();
  const recordsPage = usePagination(state.records, `${actor.id}:${tab}`, 12);
  const casesPage = usePagination(state.cases, `${actor.id}:${tab}`, 12);
  const membersPage = usePagination(
    state.applications,
    `${actor.id}:${tab}`,
    12,
  );
  const activityPage = usePagination(state.activity, `${actor.id}:${tab}`, 20);
  if (actor.role !== "admin") return null;
  function exportSnapshot() {
    downloadText(
      JSON.stringify(publicSnapshot(state, new Date().toISOString()), null, 2),
      "diofteso-public-snapshot.json",
      "application/json",
    );
    notify(tr("Đã tải snapshot public mô phỏng."));
  }
  return (
    <>
      <PageHeading
        eyebrow="PROGRAMME ADMINISTRATION"
        title={tr(
          {
            overview: "Administration overview",
            records: "Bản ghi public",
            cases: "Tất cả hồ sơ",
            members: "Đơn thành viên",
            export: "Xuất bản GitHub",
            audit: "Nhật ký thao tác",
          }[tab] || "Administration overview",
        )}
        description={tr(
          "Quản lý kết quả công bố, đội ngũ và hoạt động xuất bản.",
        )}
      >
        <button className="button button-secondary" onClick={exportSnapshot}>
          <ArrowDownToLine size={16} />
          {tr("Tải snapshot public")}
        </button>
      </PageHeading>
      {tab === "overview" && (
        <>
          <section className="admin-overview">
            {[
              {
                label: tr("Bản ghi public"),
                value: state.records.length,
                icon: ShieldCheck,
              },
              {
                label: tr("Hồ sơ đang mở"),
                value: state.cases.filter(
                  (item) => !["approved", "rejected"].includes(item.status),
                ).length,
                icon: FileText,
              },
              {
                label: tr("Đơn thành viên chờ duyệt"),
                value: state.applications.filter(
                  (item) => item.status === "pending",
                ).length,
                icon: Users,
              },
            ].map((stat) => (
              <div className="panel" key={stat.label}>
                <span className="stat-icon stat-purple">
                  <stat.icon size={19} />
                </span>
                <div>
                  <span>{stat.label}</span>
                  <strong>{String(stat.value).padStart(2, "0")}</strong>
                </div>
              </div>
            ))}
          </section>
          <div className="admin-tabs filter-tabs">
            {[
              { id: "records", title: tr("Bản ghi public") },
              { id: "cases", title: tr("Tất cả hồ sơ") },
              { id: "members", title: tr("Đơn thành viên") },
              { id: "export", title: tr("Xuất bản GitHub") },
              { id: "audit", title: tr("Nhật ký thao tác") },
            ].map((item) => (
              <button
                className={tab === item.id ? "selected" : ""}
                key={item.id}
                onClick={() => navigate(`/admin/${item.id}`)}
              >
                {item.title}
              </button>
            ))}
          </div>
        </>
      )}
      {tab === "records" && (
        <section className="panel">
          <div className="panel-heading">
            <h2>{tr("Bản ghi đã công bố")}</h2>
            <span className="quiet-count">{state.records.length}</span>
          </div>
          <div className="table-scroll">
            <table className="case-table admin-records-table">
              <thead>
                <tr>
                  <th>{tr("Website / mã bản ghi")}</th>
                  <th>Badge</th>
                  <th>{tr("Trạng thái")}</th>
                  <th>{tr("Cập nhật trạng thái")}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {recordsPage.items.map((record) => (
                  <tr key={record.id}>
                    <td>
                      <div className="subject-cell">
                        <span className="subject-icon">
                          <ShieldCheck size={18} />
                        </span>
                        <span>
                          <strong>{record.name}</strong>
                          <small className="mono">{record.id}</small>
                        </span>
                      </div>
                    </td>
                    <td>
                      <LabelPill label={record.label} />
                    </td>
                    <td>
                      <Pill status={record.status} />
                    </td>
                    <td>
                      <select
                        className="status-select"
                        value={record.status}
                        aria-label={tr("Trạng thái {{v0}}", {
                          v0: record.name,
                        })}
                        onChange={(event) =>
                          setChange({
                            record,
                            status: event.target.value as RecordStatus,
                          })
                        }
                      >
                        <option value="active">{tr("Đang hiệu lực")}</option>
                        <option value="needs-review">
                          {tr("Needs review")}
                        </option>
                        <option value="expired">{tr("Expired")}</option>
                        <option value="suspended">{tr("Tạm dừng")}</option>
                        <option value="revoked">{tr("Thu hồi")}</option>
                      </select>
                    </td>
                    <td>
                      <button
                        className="icon-button"
                        aria-label={tr("Xem bản ghi {{v0}}", {
                          v0: record.name,
                        })}
                        onClick={() => navigate(`/admin/record/${record.id}`)}
                      >
                        <ChevronRight size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination {...recordsPage} />
        </section>
      )}
      {tab === "cases" && (
        <section className="panel">
          <div className="panel-heading">
            <h2>{tr("Tất cả hồ sơ")}</h2>
            <span className="quiet-count">{state.cases.length}</span>
          </div>
          <CaseTable
            items={casesPage.items}
            queue
            caseBasePath="/admin/cases"
          />
          <Pagination {...casesPage} />
        </section>
      )}
      {tab === "members" && (
        <section className="panel">
          <div className="panel-heading">
            <h2>{tr("Đơn tham gia đội ngũ")}</h2>
          </div>
          {membersPage.items.map((app) => (
            <div className="admin-member-row" key={app.id}>
              <span className="member-icon">
                <Users size={21} />
              </span>
              <div>
                <strong>{app.name}</strong>
                <small>
                  {app.id} {tr("· Verification reviewer")}
                </small>
              </div>
              <span
                className={`status-pill ${app.status === "approved" ? "status-approved" : "status-pending"}`}
              >
                <i />
                {app.status === "approved"
                  ? tr("Đã chấp thuận")
                  : tr("Chờ xem xét")}
              </span>
              <button
                className="button button-secondary"
                onClick={() => setMember(app)}
              >
                {tr("Xem đơn")} <ArrowRight size={14} />
              </button>
            </div>
          ))}
          <Pagination {...membersPage} />
        </section>
      )}
      {tab === "export" && (
        <div className="export-layout">
          <section className="panel export-main">
            <div className="panel-heading">
              <div>
                <h2>Public GitHub mirror</h2>
                <p>
                  {tr("Bản sao độc lập của dữ liệu đã được phép công khai.")}
                </p>
              </div>
              <GitBranch size={21} />
            </div>
            <div className="export-status">
              <span className="export-check">
                <Check size={28} />
              </span>
              <div>
                <span className="eyebrow">{tr("LẦN XUẤT BẢN GẦN NHẤT")}</span>
                <h3>{dateTime(state.lastExport)}</h3>
                <p>
                  {state.records.length}{" "}
                  {tr("bản ghi public · Trạng thái mô phỏng")}
                </p>
              </div>
            </div>
            <div className="form-grid">
              <label>
                {tr("Lịch xuất bản")}
                <select
                  value={schedule}
                  onChange={(event) => setSchedule(event.target.value)}
                >
                  <option>{tr("Thứ Hai, 09:00")}</option>
                  <option>{tr("Thứ Sáu, 09:00")}</option>
                  <option>{tr("Chủ Nhật, 09:00")}</option>
                </select>
              </label>
              <label>
                {tr("Múi giờ")}
                <input value="Asia/Ho_Chi_Minh" readOnly />
              </label>
            </div>
            <div className="export-path">
              <CodePath />
            </div>
            <div className="form-actions">
              <button
                className="button button-secondary"
                onClick={exportSnapshot}
              >
                <ArrowDownToLine size={15} />
                {tr("Tải dữ liệu mẫu")}
              </button>
              <button
                className="button button-primary"
                onClick={() => run({ type: "export" })}
              >
                <RefreshCw size={15} />
                {tr("Mô phỏng xuất bản")}
              </button>
            </div>
          </section>
          <section className="panel export-note">
            <GitBranch size={28} />
            <h3>{tr("Độc lập với trạng thái live.")}</h3>
            <p>
              {tr(
                "Website và badge được cập nhật theo dữ liệu đã duyệt. Bản sao GitHub theo lịch riêng.",
              )}
            </p>
            <div>
              <Check size={15} />
              {tr("Chỉ dữ liệu public")}
            </div>
            <div>
              <Check size={15} />
              {tr("Không có tài khoản hoặc token")}
            </div>
            <div>
              <Check size={15} />
              {tr("Không xuất tin nhắn riêng")}
            </div>
          </section>
        </div>
      )}
      {tab === "audit" && (
        <section className="panel">
          <div className="panel-heading">
            <h2>{tr("Nhật ký nghiệp vụ")}</h2>
            <span className="mini-label">LATEST EVENTS</span>
          </div>
          <div className="full-activity">
            {activityPage.items.map((event) => (
              <div key={event.id}>
                <span className="audit-dot" />
                <div>
                  <p>
                    <strong>{event.actor}</strong> {tr(event.summary)}.
                  </p>
                  <small>{dateTime(event.time)}</small>
                </div>
              </div>
            ))}
          </div>
          <Pagination {...activityPage} />
        </section>
      )}
      {member && (
        <Modal
          title={tr("Đơn thành viên · {{v0}}", { v0: member.name })}
          onClose={() => setMember(null)}
        >
          <Markdown>{member.body}</Markdown>
          <div className="modal-actions">
            <button
              className="button button-secondary"
              onClick={() => setMember(null)}
            >
              {tr("Đóng")}
            </button>
            {member.status === "pending" && (
              <button
                className="button button-primary"
                onClick={() => {
                  run({ type: "accept-member", id: member.id });
                  setMember(null);
                }}
              >
                <Check size={15} />
                {tr("Chấp thuận reviewer")}
              </button>
            )}
          </div>
        </Modal>
      )}
      {change && (
        <Modal
          title={tr("Cập nhật trạng thái bản ghi")}
          onClose={() => setChange(null)}
        >
          <div className="status-change-preview">
            <Badge
              label={change.record.label}
              status={change.status}
              size={140}
            />
            <strong>{change.record.name}</strong>
            <Pill status={change.status} />
          </div>
          <p className="modal-copy">
            {tr(
              "Thay đổi được áp dụng ngay trên bản ghi và preview badge của bản mô phỏng. Nhật ký thao tác sẽ ghi nhận người cập nhật.",
            )}
          </p>
          <div className="modal-actions">
            <button
              className="button button-secondary"
              onClick={() => setChange(null)}
            >
              {tr("Hủy")}
            </button>
            <button
              className="button button-primary"
              onClick={() => {
                run({
                  type: "record-status",
                  id: change.record.id,
                  status: change.status,
                });
                setChange(null);
              }}
            >
              {tr("Xác nhận cập nhật")}
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
function CodePath() {
  useTranslation();
  return (
    <>
      <span className="mini-label">{tr("CẤU TRÚC DỮ LIỆU DỰ KIẾN")}</span>
      <code>verify/ DOTS-VP-YYYY-ID/ record.yaml</code>
    </>
  );
}

import { MarkdownEditor } from "../components/MarkdownEditor";
import { priorityCases, programmeOf } from "../domain/programme";
import { reviewCases, type ReviewView } from "../domain/portals";
import { TEXT_LIMITS } from "../domain/limits";
import { tr } from "../i18n";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  Clock3,
  FileCheck2,
  FileText,
  Link2,
  Plus,
  MessageSquare,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useWorkspace } from "../state/workspace";
import {
  Badge,
  CaseTable,
  PageHeading,
  dateTime,
  downloadText,
} from "../components/ui";
import { initialDescription, type Label } from "../domain/model";
import { Pagination, usePagination } from "../components/Pagination";

export function DashboardPage() {
  useTranslation();
  const { state, actor } = useWorkspace();
  const navigate = useNavigate();
  const mine = state.cases.filter((item) => item.applicant === actor.id);
  const ownActivity = state.activity.filter(
    (row) => row.caseId && mine.some((item) => item.id === row.caseId),
  );
  const stats = [
    {
      label: tr("Hồ sơ đã gửi"),
      value: mine.length,
      note: tr("Tất cả yêu cầu của bạn"),
      icon: FileText,
      color: "purple",
    },
    {
      label: tr("Đang xử lý"),
      value: mine.filter((item) =>
        ["pending", "reviewing"].includes(item.status),
      ).length,
      note: tr("Đang được tiếp nhận"),
      icon: Clock3,
      color: "blue",
    },
    {
      label: tr("Cần bổ sung"),
      value: mine.filter((item) => item.status === "needs-info").length,
      note: tr("Có phản hồi từ reviewer"),
      icon: MessageSquare,
      color: "peach",
    },
    {
      label: tr("Đã được xác minh"),
      value: mine.filter((item) => item.status === "approved").length,
      note: tr("Bản ghi đã được công bố"),
      icon: ShieldCheck,
      color: "green",
    },
  ];
  return (
    <>
      <PageHeading
        eyebrow="VERIFICATION WORKSPACE"
        title={tr("Tổng quan")}
        description={tr("Mỗi xác minh đều bắt đầu từ những thông tin rõ ràng.")}
      >
        <button
          className="button button-primary"
          onClick={() => navigate("/cases/new")}
        >
          <Plus size={17} />
          {tr("Gửi yêu cầu xác minh")}
        </button>
      </PageHeading>
      <section className="intro-banner">
        <div className="intro-copy">
          <h2>
            {tr("Niềm tin, có thể")}
            <br />
            <span>{tr("kiểm chứng.")}</span>
          </h2>
          <p>
            {tr("Xác minh chủ thể vận hành, công khai kết quả")}
            <br className="desktop-break" />{" "}
            {tr("và kết nối mỗi badge với bằng chứng thực tế.")}
          </p>
          <button className="text-link" onClick={() => navigate("/registry")}>
            {tr("Khám phá sổ xác minh")} <ArrowUpRight size={16} />
          </button>
        </div>
        <div
          className="intro-art"
          aria-label={tr("Ba định dạng huy hiệu DiOfTeSo")}
        >
          <div className="art-rings" />
          <svg
            className="art-circuits"
            viewBox="0 0 560 250"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0 70H80L112 94H180M360 190H430L470 160H560M120 250V220L160 190M440 0V35L400 65"
              stroke="currentColor"
            />
            <circle cx="180" cy="94" r="3" stroke="currentColor" />
            <circle cx="360" cy="190" r="3" stroke="currentColor" />
          </svg>
          <div className="banner-badges">
            <div className="banner-badge badge-offset-left">
              <Badge label="Protected" size={133} />
            </div>
            <div className="banner-badge badge-center">
              <Badge label="Verified" size={163} flip />
            </div>
            <div className="banner-badge badge-offset-right">
              <Badge label="Collab" size={133} />
            </div>
          </div>
        </div>
      </section>
      <section className="stats-grid" aria-label={tr("Thống kê hồ sơ")}>
        {stats.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <div className="stat-top">
              <span>{stat.label}</span>
              <span className={`stat-icon stat-${stat.color}`}>
                <stat.icon size={17} />
              </span>
            </div>
            <strong>{String(stat.value).padStart(2, "0")}</strong>
          </div>
        ))}
      </section>
      <div className="dashboard-columns">
        <section className="panel recent-cases">
          <div className="panel-heading">
            <div>
              <h2>{tr("Hồ sơ gần đây")}</h2>
              <p>{tr("Cập nhật mới nhất từ yêu cầu của bạn.")}</p>
            </div>
            <button
              className="text-link subtle"
              onClick={() => navigate("/cases")}
            >
              {tr("Xem tất cả")} <ArrowUpRight size={15} />
            </button>
          </div>
          <CaseTable items={mine.slice(0, 4)} />
        </section>
        <section className="panel activity-panel">
          <div className="panel-heading">
            <h2>{tr("Hoạt động gần đây")}</h2>
            <span className="quiet-count">
              {Math.min(4, ownActivity.length)}
            </span>
          </div>
          <div className="activity-list">
            {ownActivity.slice(0, 4).map((item, index) => (
              <button
                className="activity-entry"
                key={item.id}
                onClick={() => item.caseId && navigate(`/cases/${item.caseId}`)}
              >
                <span className={`timeline-dot timeline-${index % 3}`}>
                  <Check size={12} />
                </span>
                <span>
                  <p>
                    <strong>{item.actor}</strong> {tr(item.summary)}.
                  </p>
                  <small>{dateTime(item.time)}</small>
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export function CasesPage({
  queue = false,
  view = "queue",
}: {
  queue?: boolean;
  view?: ReviewView;
}) {
  useTranslation();
  const { state, actor, notify } = useWorkspace();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();
  const collection = queue
    ? priorityCases(reviewCases(state.cases, actor, view), state)
    : state.cases.filter((item) => item.applicant === actor.id);
  const shown = collection.filter(
    (item) =>
      `${item.name} ${item.domain} ${item.id}`
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (filter === "all" ||
        (filter === "pending"
          ? item.status === "pending"
          : filter === "mine"
            ? item.owner === actor.id
            : item.status === filter)),
  );
  const pagination = usePagination(
    shown,
    `${actor.id}:${queue}:${view}:${query}:${filter}`,
    12,
  );
  const tabs = !queue
    ? [
        { id: "all", label: tr("Tất cả hồ sơ") },
        { id: "pending", label: tr("Chờ tiếp nhận") },
        { id: "reviewing", label: tr("Đang xác minh") },
        { id: "needs-info", label: tr("Cần bổ sung") },
        { id: "approved", label: tr("Đã duyệt") },
      ]
    : view === "queue"
      ? [{ id: "all", label: tr("New requests") }]
      : view === "completed"
        ? [
            { id: "all", label: tr("Completed reviews") },
            { id: "approved", label: tr("Đã duyệt") },
            { id: "rejected", label: tr("Chưa đạt") },
          ]
        : [
            { id: "all", label: tr("Tất cả") },
            { id: "reviewing", label: tr("Đang xác minh") },
            { id: "needs-info", label: tr("Cần bổ sung") },
          ];
  function exportCases() {
    downloadText(
      JSON.stringify(
        shown.map(({ id, name, domain, status }) => ({
          id,
          name,
          domain,
          status,
        })),
        null,
        2,
      ),
      "diofteso-demo-cases.json",
      "application/json",
    );
    notify(tr("Đã tải danh sách hồ sơ mô phỏng."));
  }
  return (
    <>
      <PageHeading
        eyebrow={queue ? "REVIEW WORKSPACE" : "YOUR REQUESTS"}
        title={
          queue
            ? tr(
                {
                  queue: "New requests",
                  assigned: "Assigned to me",
                  completed: "Completed reviews",
                  collaboration: "Collaborations",
                  signoff: "Lead sign-off",
                }[view],
              )
            : tr("Hồ sơ của tôi")
        }
        description={
          queue
            ? tr("Nhận hồ sơ, ghi nhận bằng chứng và cùng đưa ra kết quả.")
            : tr("Tất cả yêu cầu xác minh, từ lúc gửi đến khi công bố.")
        }
      >
        <button className="button button-secondary" onClick={exportCases}>
          <ArrowDownToLine size={16} />
          {tr("Xuất danh sách")}
        </button>
        {!queue && (
          <button
            className="button button-primary"
            onClick={() => navigate("/cases/new")}
          >
            <Plus size={17} />
            {tr("Gửi yêu cầu")}
          </button>
        )}
      </PageHeading>
      <section className="panel">
        <div className="list-toolbar">
          <div className="filter-tabs">
            {tabs.map((tab) => (
              <button
                className={filter === tab.id ? "selected" : ""}
                key={tab.id}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
                {tab.id === "all" && <span>{collection.length}</span>}
              </button>
            ))}
          </div>
          <label className="search-input">
            <Search size={16} />
            <input
              maxLength={TEXT_LIMITS.search}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={tr("Tìm website, domain...")}
              aria-label={tr("Tìm hồ sơ")}
            />
          </label>
        </div>
        <CaseTable
          items={pagination.items}
          priorityIds={programmeOf(state)
            .boosts.filter((row) => row.payment === "paid")
            .map((row) => row.caseId)}
          queue={queue}
          caseBasePath={queue ? "/review/cases" : "/cases"}
        />
        <Pagination {...pagination} />
      </section>
      {queue && (
        <div className="queue-explainer">
          <span>
            <ShieldCheck size={17} />
            {tr("Nhận việc trước, giữ quyền xử lý")}
          </span>
          <span>
            <Users size={17} />
            {tr("Chỉ cộng tác khi người phụ trách mở quyền")}
          </span>
          <span>
            <FileCheck2 size={17} />
            {tr("Kết quả gắn với người thực hiện")}
          </span>
        </div>
      )}
    </>
  );
}

export function NewCasePage() {
  useTranslation();
  const { run } = useWorkspace();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [domain, setDomain] = useState("");
  const [label, setLabel] = useState<Label>("Verified");
  const [body, setBody] = useState(tr(initialDescription));
  const [accepted, setAccepted] = useState(false);
  return (
    <>
      <button className="back-link" onClick={() => navigate("/cases")}>
        {tr("← Hồ sơ của tôi")}
      </button>
      <PageHeading
        eyebrow="NEW VERIFICATION REQUEST"
        title={tr("Gửi yêu cầu xác minh")}
        description={tr(
          "Cho chúng tôi biết về website và chủ thể vận hành của bạn.",
        )}
      />
      <form
        className="form-columns"
        onSubmit={(event) => {
          event.preventDefault();
          if (
            accepted &&
            run({ type: "create", name, domain, description: body, label })
          )
            navigate("/cases");
        }}
      >
        <div className="panel form-panel">
          <div className="form-section-heading">
            <span>01</span>
            <div>
              <h2>{tr("Thông tin website")}</h2>
              <p>{tr("Domain sẽ gắn với bản ghi khi được duyệt.")}</p>
            </div>
          </div>
          <div className="form-grid">
            <label>
              {tr("Tên website / dự án")}
              <input
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={tr("Ví dụ: Lumen Studio")}
                maxLength={TEXT_LIMITS.name}
              />
            </label>
            <label>
              Domain
              <input
                required
                value={domain}
                onChange={(event) => setDomain(event.target.value)}
                placeholder="website.example"
                maxLength={TEXT_LIMITS.url}
              />
            </label>
          </div>
          <div className="field-label">{tr("Loại yêu cầu")}</div>
          <div className="label-choices">
            {(["Verified", "Protected", "Collab"] as Label[]).map((value) => (
              <button
                type="button"
                key={value}
                onClick={() => setLabel(value)}
                className={
                  label === value ? "label-choice selected" : "label-choice"
                }
              >
                <span className="radio-dot" />
                <strong>{value}</strong>
                <small>
                  {value === "Verified"
                    ? tr("Xác minh theo tiêu chí")
                    : value === "Protected"
                      ? tr("Ghi nhận hỗ trợ bảo mật")
                      : tr("Ghi nhận sự cộng tác")}
                </small>
              </button>
            ))}
          </div>
          <div className="form-divider" />
          <div className="form-section-heading">
            <span>02</span>
            <div>
              <h2>{tr("Giới thiệu & tham chiếu")}</h2>
              <p>
                {tr(
                  "Mô tả người vận hành, chức năng và các liên kết liên quan.",
                )}
              </p>
            </div>
          </div>
          <MarkdownEditor
            value={body}
            onChange={setBody}
            label={tr("Giới thiệu và tham chiếu bằng Markdown")}
            maxLength={TEXT_LIMITS.caseBody}
            required
            minLength={30}
          />
          <label className="checkbox-row form-consent">
            <input
              type="checkbox"
              required
              checked={accepted}
              onChange={(event) => setAccepted(event.target.checked)}
            />
            <span>
              {tr(
                "Tôi có quyền đại diện website này và đồng ý để DiOfTeSo xem xét thông tin đã gửi.",
              )}
            </span>
          </label>
          <div className="form-actions">
            <button
              type="button"
              className="button button-secondary"
              onClick={() => navigate("/cases")}
            >
              {tr("Hủy")}
            </button>
            <button className="button button-primary" type="submit">
              {tr("Gửi hồ sơ")}
            </button>
          </div>
        </div>
        <aside className="form-aside">
          <div className="panel submission-preview">
            <span className="eyebrow">{tr("YÊU CẦU CỦA BẠN")}</span>
            <Badge label={label} size={145} flip />
            <h3>{name || tr("Website của bạn")}</h3>
            <p>{domain || "website.example"}</p>
            <span className="draft-label">
              <span />
              {tr("Chưa gửi")}
            </span>
          </div>
          <div className="panel review-steps">
            <h3>{tr("Tiếp theo là gì?")}</h3>
            {[
              tr("Gửi thông tin website"),
              tr("Reviewer tiếp nhận & kiểm tra"),
              tr("Trao đổi, bổ sung nếu cần"),
              tr("Công bố kết quả & nhận badge"),
            ].map((text, index) => (
              <div key={text}>
                <span>{index + 1}</span>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <div className="small-note">
            <Link2 size={16} />
            <p>
              {tr(
                "Gửi tài liệu bằng đường dẫn tham chiếu. Biểu mẫu không nhận tệp đính kèm.",
              )}
            </p>
          </div>
        </aside>
      </form>
    </>
  );
}

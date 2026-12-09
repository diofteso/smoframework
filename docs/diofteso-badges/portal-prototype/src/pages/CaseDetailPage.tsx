import { MarkdownEditor } from "../components/MarkdownEditor";
import { portalForPath, portalResource } from "../domain/portals";
import { TextCounter } from "../components/ui";
import { TEXT_LIMITS } from "../domain/limits";
import { tr } from "../i18n";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock3,
  FileText,
  Globe2,
  LockKeyhole,
  MessageSquare,
  Pencil,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  Avatar,
  Badge,
  EmptyState,
  LabelPill,
  Markdown,
  Modal,
  Pill,
  dateShort,
  dateTime,
} from "../components/ui";
import {
  canReviewCase,
  canIssueRecord,
  canViewCase,
  people,
} from "../domain/model";
import { useWorkspace } from "../state/workspace";
import { EmbedPanel } from "./RecordPages";
import { Pagination, usePagination } from "../components/Pagination";
import { AssessmentEditor } from "../components/AssessmentEditor";
import { CriteriaEditor } from "../components/CriteriaEditor";
import { BoostCard } from "./ProgrammePages";
import { criteriaReady } from "../domain/programme";

export default function CaseDetailPage() {
  useTranslation();
  const { id } = useParams();
  const { state, actor, run, setActorIndex } = useWorkspace();
  const navigate = useNavigate();
  const location = useLocation();
  const portal = portalForPath(location.pathname);
  const workContext = portal !== "personal";
  const item = state.cases.find((entry) => entry.id === id);
  const [tab, setTab] = useState("overview");
  const [message, setMessage] = useState("");
  const [messagePreview, setMessagePreview] = useState(false);
  const [editing, setEditing] = useState(false);
  const [body, setBody] = useState("");
  const [decision, setDecision] = useState<
    "approved" | "needs-info" | "rejected" | null
  >(null);
  const [reason, setReason] = useState("");
  const [checks, setChecks] = useState([false, false, false]);
  const [visibleMessages, setVisibleMessages] = useState(20);
  const activity = state.activity.filter((entry) => entry.caseId === id);
  const activityPage = usePagination(activity, `${id}:${actor.id}`, 20);
  useEffect(() => {
    if (workContext && id && item && canViewCase(item, actor))
      run({ type: "view", id });
  }, [id, actor.id, actor.role, item?.collaboration, workContext, run]);
  useEffect(() => {
    setTab("overview");
    setVisibleMessages(20);
  }, [id]);
  if (!item)
    return (
      <EmptyState
        title={tr("Không tìm thấy hồ sơ")}
        description={tr("Mã hồ sơ này không có trong dữ liệu mẫu.")}
      />
    );
  const isReviewer = workContext && actor.role !== "applicant";
  const mayReview = workContext && canReviewCase(item, actor);
  const isFinal = ["approved", "rejected"].includes(item.status);
  const record = state.records.find((entry) => entry.id === item.publicId);
  if (
    !canViewCase(item, actor) ||
    (!workContext && item.applicant !== actor.id)
  )
    return (
      <div className="locked-view">
        <span className="lock-orbit">
          <LockKeyhole size={32} />
        </span>
        <span className="eyebrow">{item.id}</span>
        <h1>{tr("Hồ sơ đang được xử lý riêng.")}</h1>
        <p>
          {people[item.owner || ""]} {tr("đã nhận hồ sơ này.")}
          <br />
          {tr("Bạn có thể tham gia khi người phụ trách mở quyền cộng tác.")}
        </p>
        <div className="lock-owner">
          <Avatar name={people[item.owner || ""] || "Reviewer"} />
          <div>
            <strong>{people[item.owner || ""]}</strong>
            <small>{tr("Người phụ trách")}</small>
          </div>
          <LockKeyhole size={16} />
        </div>
        <button
          className="button button-primary"
          onClick={() =>
            navigate(portal === "admin" ? "/admin/cases" : "/review/assigned")
          }
        >
          {tr("Quay lại danh sách")} <ArrowRight size={16} />
        </button>
        <button
          className="text-link subtle"
          onClick={() => {
            setActorIndex(
              item.owner === "linh" ? 4 : item.owner === "minh" ? 2 : 1,
            );
            navigate(`/review/cases/${item.id}`);
          }}
        >
          {tr("Xem thử dưới vai trò người phụ trách")}{" "}
          <ArrowUpRight size={15} />
        </button>
      </div>
    );
  return (
    <>
      <button
        className="back-link"
        onClick={() =>
          navigate(
            portal === "admin"
              ? "/admin/cases"
              : isReviewer
                ? `/review/${item.signoffRequested && actor.reviewLevel === "lead" ? "signoff" : !item.owner ? "queue" : isFinal ? "completed" : item.owner === actor.id ? "assigned" : "collaboration"}`
                : "/cases",
          )
        }
      >
        ←{" "}
        {tr(
          portal === "admin"
            ? "Tất cả hồ sơ"
            : isReviewer
              ? "Reviewer workspace"
              : "Hồ sơ của tôi",
        )}
      </button>
      <div className="case-page-heading">
        <div className="case-title-line">
          <span className="case-large-icon">
            <Globe2 size={27} />
          </span>
          <div>
            <div className="case-title-meta">
              <span className="mono">{item.id}</span>
              <LabelPill label={item.label} />
            </div>
            <h1>{item.name}</h1>
            <span className="domain-text">
              {item.domain}
              <ArrowUpRight size={13} />
            </span>
          </div>
        </div>
        <div className="case-heading-actions">
          <Pill status={item.status} />
          {((!workContext && item.applicant === actor.id) ||
            (portal === "admin" && actor.role === "admin")) && (
            <button
              className="button button-secondary"
              onClick={() => {
                setBody(item.description);
                setEditing(true);
              }}
            >
              <Pencil size={15} />
              {tr("Sửa hồ sơ")}
            </button>
          )}
          {record && (
            <button
              className="button button-primary"
              onClick={() =>
                navigate(
                  `${portalResource(location.pathname, "record")}/${record.id}`,
                )
              }
            >
              {tr("Xem bản ghi public")} <ArrowUpRight size={16} />
            </button>
          )}
        </div>
      </div>
      <div className="case-tabs">
        <button
          className={tab === "overview" ? "selected" : ""}
          onClick={() => setTab("overview")}
        >
          <FileText size={16} />
          {tr("Thông tin hồ sơ")}
        </button>
        <button
          className={tab === "conversation" ? "selected" : ""}
          onClick={() => setTab("conversation")}
        >
          <MessageSquare size={16} />
          {tr("Trao đổi")}
          <span>{item.messages.length}</span>
        </button>
        <button
          className={tab === "activity" ? "selected" : ""}
          onClick={() => setTab("activity")}
        >
          <Clock3 size={16} />
          {tr("Nhật ký hoạt động")}
        </button>
        {record && (
          <button
            className={tab === "badge" ? "selected" : ""}
            onClick={() => setTab("badge")}
          >
            <ShieldCheck size={16} />
            {tr("Badge & hướng dẫn")}
          </button>
        )}
      </div>
      <div className="detail-columns">
        <div>
          {tab === "overview" && (
            <>
              <section className="panel case-content">
                <div className="panel-heading">
                  <h2>{tr("Thông tin được cung cấp")}</h2>
                </div>
                <div className="case-description">
                  <Markdown>{item.description}</Markdown>
                </div>
                <div className="content-update">
                  <Clock3 size={13} />
                  {tr("Chỉnh sửa gần nhất")} {dateTime(item.updated)}{" "}
                  {tr("· Nội dung hiện tại")}
                </div>
              </section>
              <div className="panel scope-card">
                <span className="scope-icon">
                  <ShieldCheck size={21} />
                </span>
                <div>
                  <h3>{tr("Phạm vi xác minh")}</h3>
                  <p>
                    {tr(
                      "Quyền quản lý domain, thông tin chủ thể và những tiêu chí được ghi nhận trong kết quả. Nội dung trao đổi trong case không tự động được công khai.",
                    )}
                  </p>
                </div>
              </div>
              {mayReview && <CriteriaEditor item={item} />}
              {workContext && <AssessmentEditor item={item} record={record} />}
            </>
          )}
          {tab === "conversation" && (
            <section className="panel conversation-panel">
              <div className="panel-heading">
                <h2>{tr("Trao đổi trong hồ sơ")}</h2>
              </div>
              {item.messages.length > visibleMessages && (
                <button
                  type="button"
                  className="button button-secondary load-earlier"
                  onClick={() => setVisibleMessages((count) => count + 20)}
                >
                  {tr("Load earlier messages")}
                </button>
              )}
              <div className="message-list">
                {item.messages.length === 0 ? (
                  <EmptyState
                    title={tr("Bắt đầu cuộc trao đổi")}
                    description={tr(
                      "Đặt câu hỏi hoặc bổ sung đường dẫn tham chiếu cho người phụ trách.",
                    )}
                  />
                ) : (
                  item.messages.slice(-visibleMessages).map((entry) => (
                    <div className="message" key={entry.id}>
                      <Avatar name={entry.author} />
                      <div>
                        <div className="message-header">
                          <strong>{entry.author}</strong>
                          <time>{dateTime(entry.time)}</time>
                        </div>
                        <div className="message-body">
                          <Markdown>{entry.body}</Markdown>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <form
                className="message-composer"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (run({ type: "message", id: item.id, body: message })) {
                    setMessage("");
                    setMessagePreview(false);
                  }
                }}
              >
                <label className="sr-only" htmlFor="case-message">
                  {tr("Nội dung tin nhắn")}
                </label>
                <div className="comment-tabs">
                  <button
                    type="button"
                    className={!messagePreview ? "selected" : ""}
                    onClick={() => setMessagePreview(false)}
                  >
                    {tr("Write")}
                  </button>
                  <button
                    type="button"
                    className={messagePreview ? "selected" : ""}
                    onClick={() => setMessagePreview(true)}
                  >
                    {tr("Xem trước")}
                  </button>
                </div>
                {messagePreview ? (
                  <div className="comment-preview">
                    <Markdown>
                      {message || tr("Nothing to preview yet.")}
                    </Markdown>
                  </div>
                ) : (
                  <>
                    <textarea
                      id="case-message"
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder={tr(
                        "Viết phản hồi hoặc gửi đường dẫn tham chiếu...",
                      )}
                      rows={5}
                      required
                      maxLength={TEXT_LIMITS.message}
                    />
                    <TextCounter value={message} max={TEXT_LIMITS.message} />
                  </>
                )}
                <div className="comment-submit">
                  <button className="button button-primary" type="submit">
                    {tr("Gửi phản hồi")}
                  </button>
                </div>
              </form>
            </section>
          )}
          {tab === "activity" && (
            <section className="panel">
              <div className="panel-heading">
                <h2>{tr("Lịch sử thao tác")}</h2>
              </div>
              <div className="full-activity">
                {activity.length === 0 ? (
                  <p className="muted">
                    {tr("Hồ sơ được tạo ngày")} {dateShort(item.created)}.
                  </p>
                ) : (
                  activityPage.items.map((entry) => (
                    <div key={entry.id}>
                      <span className="audit-dot" />
                      <div>
                        <p>
                          <strong>{entry.actor}</strong> {tr(entry.summary)}.
                        </p>
                        <small>{dateTime(entry.time)}</small>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <Pagination {...activityPage} />
            </section>
          )}
          {tab === "badge" && record && <EmbedPanel record={record} />}
        </div>
        <aside className="detail-aside">
          {!workContext && <BoostCard caseId={item.id} />}
          <section className="panel case-info">
            <div className="panel-heading">
              <h2>{tr("Chi tiết yêu cầu")}</h2>
            </div>
            <dl>
              <div>
                <dt>{tr("Người gửi")}</dt>
                <dd>
                  <Avatar name={people[item.applicant] || actor.name} small />
                  {people[item.applicant] || actor.name}
                </dd>
              </div>
              <div>
                <dt>{tr("Ngày gửi")}</dt>
                <dd>{dateShort(item.created)}</dd>
              </div>
              <div>
                <dt>{tr("Người phụ trách")}</dt>
                <dd>
                  {item.owner ? (
                    <>
                      <Avatar name={people[item.owner]} small />
                      {people[item.owner]}
                    </>
                  ) : (
                    <span className="muted">{tr("Chưa có")}</span>
                  )}
                </dd>
              </div>
              <div>
                <dt>{tr("Quyền truy cập")}</dt>
                <dd>
                  {item.collaboration ? (
                    <>
                      <Users size={14} />
                      {tr("Mở cộng tác")}
                    </>
                  ) : (
                    <>
                      <LockKeyhole size={14} />
                      {tr("Riêng tư theo case")}
                    </>
                  )}
                </dd>
              </div>
            </dl>
          </section>
          {isReviewer &&
            (item.applicant !== actor.id || actor.role === "admin") &&
            !item.owner &&
            item.status === "pending" && (
              <section className="panel claim-card">
                <span className="claim-card-icon">
                  <ShieldCheck size={24} />
                </span>
                <h3>{tr("Sẵn sàng nhận hồ sơ?")}</h3>
                <p>
                  {tr(
                    "Bạn sẽ là người phụ trách và trực tiếp trao đổi với chủ website.",
                  )}
                </p>
                <button
                  className="button button-primary full-width"
                  onClick={() =>
                    run({ type: "claim", id: item.id, revision: item.revision })
                  }
                >
                  {tr("Nhận xác minh")} <ArrowRight size={16} />
                </button>
              </section>
            )}
          {mayReview && !isFinal && (
            <section className="panel review-actions">
              <h3>{tr("Kết quả xét duyệt")}</h3>
              <p>
                {tr(
                  "Ghi nhận sau khi đã kiểm tra thông tin và các tham chiếu.",
                )}
              </p>
              {canIssueRecord(item, actor) ? (
                <button
                  className="button button-primary full-width"
                  disabled={!criteriaReady(item.criteria)}
                  onClick={() => {
                    setChecks([false, false, false]);
                    setDecision("approved");
                  }}
                >
                  <CheckCircle2 size={16} />
                  {tr("Duyệt & cấp bản ghi")}
                </button>
              ) : (
                <button
                  className="button button-primary full-width"
                  disabled={
                    !criteriaReady(item.criteria) || item.signoffRequested
                  }
                  onClick={() =>
                    run({
                      type: "request-signoff",
                      id: item.id,
                      revision: item.revision,
                    })
                  }
                >
                  {tr(
                    item.signoffRequested
                      ? "Awaiting lead sign-off"
                      : "Request lead sign-off",
                  )}
                </button>
              )}
              <button
                className="button button-secondary full-width"
                onClick={() => setDecision("needs-info")}
              >
                {tr("Yêu cầu bổ sung")}
              </button>
              {canIssueRecord(item, actor) && (
                <button
                  className="text-link danger"
                  onClick={() => setDecision("rejected")}
                >
                  {tr("Ghi nhận chưa đạt")}
                </button>
              )}
            </section>
          )}
          {((item.owner === actor.id && isReviewer) ||
            (workContext && actor.role === "admin")) && (
            <section className="panel collaboration-card">
              <div className="collaboration-header">
                <span className="collab-icon">
                  <Users size={20} />
                </span>
                <span className={item.collaboration ? "live-label" : "muted"}>
                  {item.collaboration ? tr("Đang mở") : tr("Chưa mở")}
                </span>
              </div>
              <h3>{tr("Cùng nhau xác minh")}</h3>
              <p>
                {tr(
                  "Cho phép reviewer khác xem hồ sơ, trao đổi và tham gia đánh giá.",
                )}
              </p>
              <button
                className={`button ${item.collaboration ? "button-secondary" : "button-soft"} full-width`}
                onClick={() =>
                  run({
                    type: "collaborate",
                    id: item.id,
                    open: !item.collaboration,
                  })
                }
              >
                {item.collaboration
                  ? tr("Đóng quyền cộng tác")
                  : tr("Mở quyền cộng tác")}
                <Users size={15} />
              </button>
              {item.participants.length > 0 && (
                <div className="participants">
                  <span>{tr("Đã tham gia")}</span>
                  <div>
                    {item.participants.map((person) => (
                      <Avatar
                        name={people[person] || person}
                        key={person}
                        small
                      />
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}
          {record && tab !== "badge" && (
            <button
              className="panel badge-summary"
              onClick={() => setTab("badge")}
            >
              <Badge label={record.label} size={90} status={record.status} />
              <span>
                <strong>{tr("Badge của bạn")}</strong>
                <small>
                  {tr("Xem cách nhúng")} <ArrowUpRight size={12} />
                </small>
              </span>
            </button>
          )}
        </aside>
      </div>
      {editing && (
        <Modal
          title={tr("Chỉnh sửa nội dung hồ sơ")}
          wide
          onClose={() => setEditing(false)}
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (
                run({
                  type: "edit",
                  id: item.id,
                  revision: item.revision,
                  description: body,
                })
              )
                setEditing(false);
            }}
          >
            <label className="field-label" htmlFor="edit-case-body">
              {tr("Nội dung Markdown")}
            </label>
            <MarkdownEditor
              id="edit-case-body"
              value={body}
              onChange={setBody}
              label={tr("Nội dung Markdown")}
              maxLength={TEXT_LIMITS.caseBody}
              required
              rows={13}
            />
            <p className="field-help">
              {tr(
                "Lưu bản hiện tại và ghi nhận thời gian chỉnh sửa. Bản ghi đã công bố không bị sửa trực tiếp.",
              )}
            </p>
            <div className="modal-actions">
              <button
                className="button button-secondary"
                type="button"
                onClick={() => setEditing(false)}
              >
                {tr("Hủy")}
              </button>
              <button className="button button-primary" type="submit">
                {tr("Lưu thay đổi")}
              </button>
            </div>
          </form>
        </Modal>
      )}
      {decision && (
        <Modal
          title={
            decision === "approved"
              ? tr("Duyệt hồ sơ xác minh")
              : decision === "needs-info"
                ? tr("Yêu cầu bổ sung thông tin")
                : tr("Ghi nhận hồ sơ chưa đạt")
          }
          onClose={() => setDecision(null)}
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (decision === "approved" && !checks.every(Boolean)) return;
              if (
                reason.trim() &&
                !run({ type: "message", id: item.id, body: reason })
              )
                return;
              if (
                run({
                  type: "decide",
                  id: item.id,
                  revision: item.revision,
                  decision,
                })
              ) {
                setDecision(null);
                setReason("");
                if (decision === "approved") setTab("badge");
              }
            }}
          >
            <div className="decision-subject">
              <Globe2 size={24} />
              <div>
                <strong>{item.name}</strong>
                <small>{item.domain}</small>
              </div>
              <LabelPill label={item.label} />
            </div>
            {decision === "approved" ? (
              <>
                <p className="modal-copy">
                  {tr(
                    "Xác nhận các mục đã kiểm tra trong bản mô phỏng trước khi tạo bản ghi public.",
                  )}
                </p>
                {[
                  tr("Quyền quản lý domain và thông tin người vận hành"),
                  tr("Các tiêu chí trong phạm vi đánh giá"),
                  tr("Nội dung được phép công khai và giới hạn kết quả"),
                ].map((text, index) => (
                  <label className="checkbox-row decision-check" key={text}>
                    <input
                      type="checkbox"
                      checked={checks[index]}
                      onChange={(event) =>
                        setChecks((current) =>
                          current.map((value, position) =>
                            position === index ? event.target.checked : value,
                          ),
                        )
                      }
                    />
                    <span>{text}</span>
                  </label>
                ))}
              </>
            ) : (
              <label>
                {tr("Nội dung gửi người tạo hồ sơ")}
                <>
                  <textarea
                    maxLength={TEXT_LIMITS.message}
                    value={reason}
                    onChange={(event) => setReason(event.target.value)}
                    rows={4}
                    required
                    placeholder={tr(
                      "Nêu rõ thông tin cần bổ sung hoặc lý do đánh giá...",
                    )}
                  />
                  <TextCounter value={reason} max={TEXT_LIMITS.message} />
                </>
              </label>
            )}
            <div className="modal-actions">
              <button
                type="button"
                className="button button-secondary"
                onClick={() => setDecision(null)}
              >
                {tr("Hủy")}
              </button>
              <button
                className="button button-primary"
                disabled={decision === "approved" && !checks.every(Boolean)}
                type="submit"
              >
                <Check size={16} />
                {tr("Xác nhận")}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}

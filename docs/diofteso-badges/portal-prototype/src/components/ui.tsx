import i18n, { tr } from "../i18n";
import { useTranslation } from "react-i18next";
import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock3,
  Globe2,
  LockKeyhole,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useWorkspace } from "../state/workspace";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Case, CaseStatus, Label, RecordStatus } from "../domain/model";
import { caseLabels, people, recordLabels } from "../domain/model";

export function BrandMark({ className = "" }: { className?: string }) {
  useTranslation();
  const id = `metal${useId().replaceAll(":", "")}`;
  return (
    <svg
      className={className}
      viewBox="20 12 88 104"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={id}
          x1="25"
          y1="15"
          x2="90"
          y2="110"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#34465f" />
          <stop offset=".25" stopColor="#71839a" />
          <stop offset=".44" stopColor="#d3dce5" />
          <stop offset=".51" stopColor="#97a7bb" />
          <stop offset=".7" stopColor="#3c4c64" />
          <stop offset="1" stopColor="#71869d" />
        </linearGradient>
      </defs>
      <g
        stroke={`url(#${id})`}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="64" cy="28" r="8" />
        <path d="M64 36V108M44 52H84" />
        <path
          fill={`url(#${id})`}
          d="M30 74C30 94 46 108 64 108C82 108 98 94 98 74C98 92 86 100 74 96L64 108L54 96C42 100 30 92 30 74Z"
        />
      </g>
    </svg>
  );
}

export function Badge({
  label = "Verified",
  format = "shield",
  size = 128,
  status = "active",
  flip = false,
}: {
  label?: Label;
  format?: "shield" | "rectangular";
  size?: number;
  status?: RecordStatus;
  flip?: boolean;
}) {
  useTranslation();
  const [flipped, setFlipped] = useState(false);
  const source = `/assets/diofteso-${format === "shield" ? "shield-" : ""}${label.toLowerCase()}.svg`;
  const inactive = status !== "active";
  const labelText = `${label} - ${tr(recordLabels[status])}`;
  const style = { "--badge-size": `${size}px` } as CSSProperties;
  const face = (back = false) => (
    <span className={`badge-face ${back ? "badge-back" : "badge-front"}`}>
      <img
        src={back || inactive ? "/assets/diofteso-shield-back.svg" : source}
        alt=""
      />
      {inactive && (
        <span className="badge-inactive">
          <span>{tr(recordLabels[status])}</span>
        </span>
      )}
    </span>
  );
  if (format === "rectangular")
    return (
      <span
        className={`rect-badge ${inactive ? "inactive" : ""}`}
        style={style}
        role="img"
        aria-label={labelText}
      >
        <img src={source} alt="" />
        {inactive && <span>{tr(recordLabels[status])}</span>}
      </span>
    );
  if (!flip)
    return (
      <span
        className="shield-badge"
        style={style}
        role="img"
        aria-label={labelText}
      >
        {face()}
      </span>
    );
  return (
    <button
      type="button"
      className={`shield-badge flip-badge ${flipped ? "flipped" : ""}`}
      style={style}
      onClick={() => setFlipped(!flipped)}
      aria-label={tr("{{v0}}. Lật huy hiệu", { v0: labelText })}
      aria-pressed={flipped}
    >
      <span className="badge-turner">
        {face()}
        {face(true)}
      </span>
    </button>
  );
}

export function Pill({ status }: { status: CaseStatus | RecordStatus }) {
  useTranslation();
  const text = tr(
    status in caseLabels
      ? caseLabels[status as CaseStatus]
      : recordLabels[status as RecordStatus],
  );
  return (
    <span className={`status-pill status-${status}`}>
      <i />
      {text}
    </span>
  );
}
export function LabelPill({ label }: { label: Label }) {
  useTranslation();
  return (
    <span className={`label-pill label-${label.toLowerCase()}`}>{label}</span>
  );
}
export function Avatar({
  name,
  small = false,
}: {
  name: string;
  small?: boolean;
}) {
  useTranslation();
  const { state } = useWorkspace();
  const profile = Object.values(state.profiles).find(
    (item) => item.name === name,
  );
  const initials = name
    .trim()
    .split(" ")
    .slice(-2)
    .map((word) => word[0])
    .join("");
  return (
    <span className={`avatar ${small ? "avatar-small" : ""}`} aria-label={name}>
      {profile?.avatar ? <img src={profile.avatar} alt="" /> : initials}
    </span>
  );
}
export function PageHeading({
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  useTranslation();
  return (
    <div className="page-heading">
      <div>
        <h1>{title}</h1>
      </div>
      <div className="page-actions">{children}</div>
    </div>
  );
}
export function EmptyState({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  useTranslation();
  return (
    <div className="empty-state">
      <span className="empty-icon">
        <Globe2 size={25} />
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </div>
  );
}
export function CaseTable({
  items,
  queue = false,
  caseBasePath = "/cases",
  priorityIds = [],
}: {
  items: Case[];
  queue?: boolean;
  caseBasePath?: string;
  priorityIds?: string[];
}) {
  useTranslation();
  const navigate = useNavigate();
  return (
    <div className="table-scroll">
      <table className="case-table">
        <thead>
          <tr>
            <th>{tr("Website / dự án")}</th>
            <th>{tr("Loại xác minh")}</th>
            <th>{tr("Trạng thái")}</th>
            <th>{queue ? tr("Người phụ trách") : tr("Cập nhật")}</th>
            <th>
              <span className="sr-only">{tr("Mở hồ sơ")}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr
              key={item.id}
              onClick={() => navigate(`${caseBasePath}/${item.id}`)}
            >
              <td>
                <div className="subject-cell">
                  <span
                    className={`subject-icon subject-${item.name.charCodeAt(0) % 4}`}
                  >
                    <Globe2 size={18} />
                  </span>
                  <span>
                    <strong>{item.name}</strong>
                    <small>
                      {item.domain}
                      {priorityIds.includes(item.id)
                        ? ` · ${tr("Priority")}`
                        : ""}
                    </small>
                  </span>
                </div>
              </td>
              <td>
                <LabelPill label={item.label} />
              </td>
              <td>
                <Pill status={item.status} />
              </td>
              <td>
                {queue ? (
                  <span className="owner-label">
                    {item.owner ? (
                      <>
                        <LockKeyhole size={13} />
                        {people[item.owner]}
                      </>
                    ) : (
                      <span className="muted">{tr("Chưa có người nhận")}</span>
                    )}
                  </span>
                ) : (
                  <span className="date-cell">{dateShort(item.updated)}</span>
                )}
              </td>
              <td>
                <button
                  className="icon-button row-arrow"
                  aria-label={tr("Mở {{v0}}", { v0: item.name })}
                  onClick={(event) => {
                    event.stopPropagation();
                    navigate(`${caseBasePath}/${item.id}`);
                  }}
                >
                  <ChevronRight size={17} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {items.length === 0 && (
        <EmptyState
          title={tr("Chưa có hồ sơ phù hợp")}
          description={tr(
            queue
              ? "No assigned work matches this view."
              : "Thử một bộ lọc khác hoặc gửi yêu cầu đầu tiên của bạn.",
          )}
        />
      )}
    </div>
  );
}

export function Modal({
  title,
  children,
  onClose,
  wide = false,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  wide?: boolean;
}) {
  useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current
      ?.querySelector<HTMLElement>("button, input, textarea, select")
      ?.focus();
    const listener = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeRef.current();
      if (event.key !== "Tab") return;
      const elements = Array.from(
        ref.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input, textarea, select, a[href], [tabindex="0"]',
        ) || [],
      );
      const first = elements[0],
        last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", listener);
    return () => {
      document.removeEventListener("keydown", listener);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={ref}
        className={`modal ${wide ? "modal-wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="modal-header">
          <h2 id={titleId}>{title}</h2>
          <button
            className="icon-button"
            onClick={onClose}
            aria-label={tr("Đóng")}
          >
            <X size={19} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}
export function Markdown({ children }: { children: string }) {
  useTranslation();
  return (
    <div className="markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        skipHtml
        components={{
          a: ({ children: text, href }) => (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {text}
              <ArrowUpRight size={12} />
            </a>
          ),
          img: () => null,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
export function TextCounter({ value, max }: { value: string; max: number }) {
  useTranslation();
  if (value.length < max * 0.9) return null;
  return (
    <small
      className={`text-counter ${value.length > max ? "text-counter-error" : ""}`}
      role="status"
      aria-label={tr("Characters used: {{used}} of {{limit}}", {
        used: value.length,
        limit: max,
      })}
    >
      {value.length.toLocaleString()} / {max.toLocaleString()}
    </small>
  );
}
export function CheckRow({ title, detail }: { title: string; detail: string }) {
  useTranslation();
  return (
    <div className="check-row">
      <span className="check-icon">
        <Check size={15} />
      </span>
      <div>
        <strong>{title}</strong>
        <p>{detail}</p>
      </div>
      <span className="check-passed">{tr("Đã kiểm tra")}</span>
    </div>
  );
}
export function TimeLabel({ value }: { value: string }) {
  useTranslation();
  return (
    <span className="time-label">
      <Clock3 size={13} />
      {dateShort(value)}
    </span>
  );
}
export function dateShort(value: string) {
  return new Intl.DateTimeFormat(i18n.language === "vi" ? "vi-VN" : "en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(value));
}
export function dateTime(value: string) {
  return new Intl.DateTimeFormat(i18n.language === "vi" ? "vi-VN" : "en-GB", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}
export async function copyText(
  value: string,
  notify: (message: string) => void,
) {
  try {
    if (!navigator.clipboard) throw new Error();
    await navigator.clipboard.writeText(value);
    notify(tr("Đã sao chép vào clipboard."));
  } catch {
    notify(
      tr(
        "Trình duyệt chưa cho phép sao chép. Bạn có thể chọn và copy đoạn mã.",
      ),
    );
  }
}
export function downloadText(
  text: string,
  filename: string,
  type = "text/plain",
) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

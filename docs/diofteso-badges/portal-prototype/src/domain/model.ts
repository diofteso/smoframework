import {
  createProgrammeState,
  type ProgrammeState,
  type ProgrammeCommand,
  type ReviewLevel,
  type CriterionResult,
} from "./programme-types";
import { emptyCriteria, CRITERIA_VERSION } from "./criteria";
export type Role = "applicant" | "reviewer" | "admin";
export type Actor = {
  id: string;
  name: string;
  initials: string;
  role: Role;
  reviewLevel?: ReviewLevel;
};
export type Label = "Verified" | "Protected" | "Collab";
export type CaseStatus =
  "pending" | "reviewing" | "needs-info" | "approved" | "rejected";
export type RecordStatus =
  "active" | "needs-review" | "suspended" | "expired" | "revoked";
export type Message = {
  id: string;
  author: string;
  initials: string;
  body: string;
  time: string;
  reportId?: string;
};
export type Case = {
  id: string;
  name: string;
  domain: string;
  description: string;
  label: Label;
  applicant: string;
  status: CaseStatus;
  owner: string | null;
  collaboration: boolean;
  participants: string[];
  revision: number;
  updated: string;
  created: string;
  messages: Message[];
  publicId?: string;
  criteria?: CriterionResult[];
  criteriaVersion?: string;
  signoffRequested?: boolean;
  assessmentDraft?: {
    body: string;
    author: string;
    updated: string;
    revision: number;
    publishedRevision?: number;
  };
};
export type PublicRecord = {
  id: string;
  caseId: string;
  name: string;
  domain: string;
  label: Label;
  status: RecordStatus;
  reviewer: string;
  issued: string;
  updated: string;
  assessment?: { body: string; author: string; updated: string };
  statusUpdated?: string;
  criteriaVersion?: string;
  criteria?: {
    key: string;
    status: CriterionResult["status"];
    summary: string;
  }[];
};
export type Activity = {
  id: string;
  actor: string;
  summary: string;
  time: string;
  caseId?: string;
};
export type Notification = {
  id: string;
  title: string;
  detail: string;
  caseId?: string;
  read: boolean;
};
export type MemberApplication = {
  id: string;
  name: string;
  body: string;
  status: "pending" | "approved";
  applicant?: string;
};
export type Profile = {
  name: string;
  username: string;
  email: string;
  bio: string;
  location: string;
  website: string;
  avatar: string;
};
export type Workspace = {
  schema: 1;
  cases: Case[];
  records: PublicRecord[];
  activity: Activity[];
  notifications: Notification[];
  applications: MemberApplication[];
  security: {
    google: boolean;
    github: boolean;
    recovery: boolean;
    mfa: boolean;
  };
  lastExport: string;
  profiles: Record<string, Profile>;
  programme?: ProgrammeState;
};
export type Command =
  | ProgrammeCommand
  | {
      type: "create";
      name: string;
      domain: string;
      description: string;
      label: Label;
    }
  | { type: "claim"; id: string; revision: number }
  | { type: "collaborate"; id: string; open: boolean }
  | { type: "view"; id: string }
  | { type: "message"; id: string; body: string }
  | { type: "edit"; id: string; revision: number; description: string }
  | { type: "assessment-save"; id: string; revision: number; body: string }
  | { type: "assessment-publish"; id: string; revision: number }
  | {
      type: "decide";
      id: string;
      revision: number;
      decision: "approved" | "rejected" | "needs-info";
    }
  | { type: "record-status"; id: string; status: RecordStatus }
  | { type: "read-notifications" }
  | { type: "security"; key: keyof Workspace["security"]; enabled: boolean }
  | { type: "apply"; body: string }
  | { type: "accept-member"; id: string }
  | { type: "export" }
  | { type: "profile"; profile: Profile };

export const people: Record<string, string> = {
  diofteso: "DiOfTeSo",
  canh: "Đức Cảnh",
  minh: "Hoàng Minh",
  linh: "Linh Nguyễn",
};
export const caseLabels: Record<CaseStatus, string> = {
  pending: "Chờ tiếp nhận",
  reviewing: "Đang xác minh",
  "needs-info": "Cần bổ sung",
  approved: "Đã duyệt",
  rejected: "Chưa đạt",
};
export const recordLabels: Record<RecordStatus, string> = {
  active: "Đang hiệu lực",
  suspended: "Tạm dừng",
  revoked: "Đã thu hồi",
  "needs-review": "Needs review",
  expired: "Expired",
};
export const initialDescription =
  "## About\nWe build useful tools for the design and developer community.\n\n### Operator information\n- Operator: independent development collective\n- Contact: hello@lumen.example\n- Scope: website and user accounts\n\n| Item | Reference |\n| --- | --- |\n| Privacy policy | https://lumen.example/privacy |\n| Source code | https://github.com/example/project |";

export function nextRecordId(records: PublicRecord[], issuedAt: string) {
  const prefix = `DOTS-VP-${new Date(issuedAt).getUTCFullYear()}-`;
  const lastNumber = records.reduce((highest, record) => {
    if (!record.id.startsWith(prefix)) return highest;
    const suffix = record.id.slice(prefix.length);
    return /^\d+$/.test(suffix) ? Math.max(highest, Number(suffix)) : highest;
  }, 0);
  return `${prefix}${String(lastNumber + 1).padStart(4, "0")}`;
}

export function withProgrammeExample(workspace: Workspace): Workspace {
  if (workspace.records.some((record) => record.domain === "diofteso.example"))
    return workspace;
  const issued = "2026-12-08T08:30:00.000Z";
  const id = nextRecordId(workspace.records, issued);
  const number =
    Math.max(
      1042,
      ...workspace.cases
        .map((item) => Number(item.id.replace("CASE-", "")))
        .filter(Number.isFinite),
    ) + 1;
  const caseId = `CASE-${number}`;
  return {
    ...workspace,
    cases: [
      ...workspace.cases,
      {
        id: caseId,
        name: "DiOfTeSo",
        domain: "diofteso.example",
        label: "Verified",
        applicant: "diofteso",
        owner: "canh",
        status: "approved",
        publicId: id,
        revision: 1,
        collaboration: false,
        participants: [],
        messages: [],
        created: issued,
        updated: issued,
        description:
          "## DiOfTeSo\n\nA self-issued demonstration of the verification programme and badge embedding.\n\n- Public profile: https://github.com/diofteso\n- Scope: this frontend prototype\n- This example does not represent an independent review.",
      },
    ],
    records: [
      ...workspace.records,
      {
        id,
        caseId,
        name: "DiOfTeSo",
        domain: "diofteso.example",
        label: "Verified",
        status: "active",
        reviewer: "canh",
        issued,
        updated: issued,
      },
    ],
  };
}

export function seedWorkspace(): Workspace {
  const date = "2026-12-08T08:30:00.000Z";
  const base = {
    criteria: emptyCriteria(),
    criteriaVersion: CRITERIA_VERSION,
    revision: 1,
    collaboration: false,
    participants: [],
    updated: date,
    created: "2026-12-05T08:00:00.000Z",
    messages: [],
    description: initialDescription,
  };
  return withProgrammeExample({
    schema: 1,
    programme: createProgrammeState(),
    profiles: {
      linh: {
        name: "Linh Nguyễn",
        username: "linh",
        email: "linh@diofteso.example",
        bio: "Community contributor in this prototype.",
        location: "",
        website: "",
        avatar: "",
      },
      canh: {
        name: "Đức Cảnh",
        username: "dotlinux26",
        email: "canh@diofteso.example",
        bio: "Independent security researcher. Building with DiOfTeSo.",
        location: "Hà Nội, Việt Nam",
        website: "https://github.com/dotlinux26",
        avatar: "",
      },
      minh: {
        name: "Hoàng Minh",
        username: "hoangminh",
        email: "minh@diofteso.example",
        bio: "Verification reviewer at DiOfTeSo.",
        location: "",
        website: "",
        avatar: "",
      },
    },
    cases: [
      {
        ...base,
        id: "CASE-1042",
        name: "Lumen Studio",
        domain: "lumen.example",
        label: "Verified",
        applicant: "canh",
        status: "needs-info",
        owner: "minh",
        messages: [
          {
            id: "m1",
            author: "Hoàng Minh",
            initials: "HM",
            body: "Chào Cảnh, phần xác minh quyền quản lý domain đã hoàn tất. Bạn bổ sung giúp mình đường dẫn chính sách quyền riêng tư nhé.",
            time: "2026-12-08T07:15:00.000Z",
          },
          {
            id: "m2",
            author: "Đức Cảnh",
            initials: "ĐC",
            body: "Mình đã cập nhật tại https://lumen.example/privacy. Nhờ Minh kiểm tra lại giúp mình.",
            time: "2026-12-08T08:30:00.000Z",
          },
        ],
      },
      {
        ...base,
        id: "CASE-1041",
        name: "Aster Tools",
        domain: "aster.example",
        label: "Verified",
        applicant: "canh",
        status: "pending",
        owner: null,
      },
      {
        ...base,
        id: "CASE-1040",
        name: "Atlas Notes",
        domain: "atlas.example",
        label: "Verified",
        applicant: "canh",
        status: "approved",
        owner: "canh",
        publicId: "DOTS-VP-2026-0001",
      },
      {
        ...base,
        id: "CASE-1039",
        name: "Mộc Workspace",
        domain: "moc.example",
        label: "Protected",
        applicant: "canh",
        status: "approved",
        owner: "minh",
        publicId: "DOTS-VP-2026-0002",
      },
      {
        ...base,
        id: "CASE-1038",
        name: "Orbit Open Source",
        domain: "orbit.example",
        label: "Collab",
        applicant: "linh",
        status: "reviewing",
        owner: "minh",
      },
      {
        ...base,
        id: "CASE-1037",
        name: "Cedar Community",
        domain: "cedar.example",
        label: "Verified",
        applicant: "diofteso",
        status: "pending",
        owner: null,
      },
      {
        ...base,
        id: "CASE-1036",
        name: "Mono Collective",
        domain: "mono.example",
        label: "Collab",
        applicant: "linh",
        status: "approved",
        owner: "canh",
        publicId: "DOTS-VP-2026-0003",
      },
    ],
    records: [
      {
        id: "DOTS-VP-2026-0001",
        caseId: "CASE-1040",
        name: "Atlas Notes",
        domain: "atlas.example",
        label: "Verified",
        status: "active",
        reviewer: "canh",
        issued: "2026-12-06T09:12:00.000Z",
        updated: date,
      },
      {
        id: "DOTS-VP-2026-0002",
        caseId: "CASE-1039",
        name: "Mộc Workspace",
        domain: "moc.example",
        label: "Protected",
        status: "active",
        reviewer: "minh",
        issued: "2026-12-05T04:05:00.000Z",
        updated: date,
      },
      {
        id: "DOTS-VP-2026-0003",
        caseId: "CASE-1036",
        name: "Mono Collective",
        domain: "mono.example",
        label: "Collab",
        status: "active",
        reviewer: "canh",
        issued: "2026-12-04T10:45:00.000Z",
        updated: date,
      },
    ],
    activity: [
      {
        id: "a1",
        actor: "Hoàng Minh",
        summary: "đề nghị bổ sung thông tin cho Lumen Studio",
        time: "2026-12-08T07:15:00.000Z",
        caseId: "CASE-1042",
      },
      {
        id: "a2",
        actor: "Đức Cảnh",
        summary: "gửi hồ sơ Aster Tools",
        time: "2026-12-07T08:12:00.000Z",
        caseId: "CASE-1041",
      },
      {
        id: "a3",
        actor: "Đức Cảnh",
        summary: "hoàn tất xác minh Atlas Notes",
        time: "2026-12-06T09:12:00.000Z",
        caseId: "CASE-1040",
      },
    ],
    notifications: [
      {
        id: "n1",
        title: "Lumen Studio cần bổ sung",
        detail: "Minh đã gửi câu hỏi trong hồ sơ của bạn.",
        caseId: "CASE-1042",
        read: false,
      },
      {
        id: "n2",
        title: "Atlas Notes đã được duyệt",
        detail: "Badge và hướng dẫn nhúng đã sẵn sàng.",
        caseId: "CASE-1040",
        read: false,
      },
      {
        id: "n3",
        title: "Đã tiếp nhận Aster Tools",
        detail: "Hồ sơ đang chờ kiểm duyệt viên nhận.",
        caseId: "CASE-1041",
        read: true,
      },
    ],
    applications: [
      {
        id: "MEM-001",
        name: "Linh Nguyễn",
        status: "pending",
        body: "## Xin chào DiOfTeSo\nMình là lập trình viên quan tâm đến bảo mật ứng dụng và muốn tham gia xác minh website.\n\n- Kinh nghiệm: kiểm thử ứng dụng web, nghiên cứu OWASP\n- GitHub: https://github.com/example\n- Thời gian: 4 giờ mỗi tuần",
      },
    ],
    security: { google: true, github: false, recovery: true, mfa: false },
    lastExport: "2026-12-07T02:00:00.000Z",
  });
}

export function canViewCase(item: Case, actor: Actor) {
  return (
    actor.role === "admin" ||
    item.applicant === actor.id ||
    (actor.role === "reviewer" &&
      (!item.owner ||
        item.owner === actor.id ||
        item.collaboration ||
        (actor.reviewLevel === "lead" && Boolean(item.signoffRequested))))
  );
}
export function canReviewCase(item: Case, actor: Actor) {
  return (
    actor.role === "admin" ||
    (actor.role === "reviewer" &&
      item.applicant !== actor.id &&
      (item.owner === actor.id ||
        Boolean(item.owner && item.collaboration) ||
        (actor.reviewLevel === "lead" && Boolean(item.signoffRequested))))
  );
}
export function canIssueRecord(item: Case, actor: Actor) {
  return (
    canReviewCase(item, actor) &&
    (actor.role === "admin" ||
      actor.reviewLevel === "reviewer" ||
      actor.reviewLevel === "lead")
  );
}
export function safeDomain(value: string) {
  try {
    const url = new URL(value.includes("://") ? value : `https://${value}`);
    return ["http:", "https:"].includes(url.protocol) &&
      url.hostname.includes(".")
      ? url.hostname
      : null;
  } catch {
    return null;
  }
}

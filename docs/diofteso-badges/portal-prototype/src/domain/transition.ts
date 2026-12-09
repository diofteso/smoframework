import { USERNAME_PATTERN, validPublicWebsite } from "./profiles";
import { tr } from "../i18n";
import {
  canReviewCase,
  canIssueRecord,
  canViewCase,
  nextRecordId,
  safeDomain,
} from "./model.ts";
import type { Actor, Command, Workspace } from "./model.ts";
import { commandTextFits, TEXT_LIMITS } from "./limits";
import {
  emptyCriteria,
  criteriaReady,
  CRITERIA_VERSION,
  programmeTransition,
  programmeOf,
} from "./programme";

export function transition(
  source: Workspace,
  command: Command,
  incomingActor: Actor,
  now = new Date().toISOString(),
) {
  const member = programmeOf(source).members[incomingActor.id];
  const actor: Actor = {
    ...incomingActor,
    role:
      incomingActor.role === "reviewer" && !member?.active
        ? "applicant"
        : incomingActor.role,
    reviewLevel: member?.level,
  };
  const deny = (notice: string) => ({ state: source, ok: false, notice });
  if (!commandTextFits(command))
    return deny(
      tr("Text exceeds the allowed limit. Shorten it before saving."),
    );
  const state = structuredClone(source);
  const id = () => globalThis.crypto.randomUUID();
  const event = (summary: string, caseId?: string) => {
    state.activity.unshift({
      id: id(),
      actor: actor.name,
      summary,
      caseId,
      time: now,
    });
    state.activity = state.activity.slice(0, 40);
  };
  const done = (notice = "") => ({ state, ok: true, notice });
  const extension = programmeTransition(state, command, actor, now, event);
  if (extension)
    return extension.ok
      ? done(tr(extension.notice))
      : deny(tr(extension.notice));
  if (command.type === "profile") {
    if (!command.profile.name.trim() || !command.profile.username.trim())
      return deny(tr("Display name and username are required."));
    if (!USERNAME_PATTERN.test(command.profile.username.trim()))
      return deny(
        tr("Use letters, numbers, underscores or hyphens for your username."),
      );
    if (
      Object.entries(state.profiles).some(
        ([key, profile]) =>
          key !== actor.id &&
          profile.username.toLowerCase() ===
            command.profile.username.trim().toLowerCase(),
      )
    )
      return deny(tr("This username is already in use."));
    if (command.profile.website && !validPublicWebsite(command.profile.website))
      return deny(
        tr("Use a public HTTP or HTTPS website link without credentials."),
      );
    if (
      command.profile.avatar &&
      !/^data:image\/(jpeg|png|webp);base64,/.test(command.profile.avatar)
    )
      return deny(tr("Choose a PNG, JPG or WebP image."));
    if (command.profile.avatar.length > 500000)
      return deny(tr("The avatar is too large. Please crop it again."));
    state.profiles[actor.id] = {
      ...command.profile,
      name: command.profile.name.trim(),
      username: command.profile.username.trim(),
    };
    event(tr("updated their profile"));
    return done(tr("Profile saved."));
  }
  if (command.type === "create") {
    const domain = safeDomain(command.domain);
    if (
      !domain ||
      domain.length > TEXT_LIMITS.hostname ||
      !command.name.trim() ||
      !command.description.trim()
    )
      return deny(tr("Bạn kiểm tra lại tên, domain và nội dung hồ sơ nhé."));
    if (!["Verified", "Protected", "Collab"].includes(command.label))
      return deny(tr("Invalid badge label."));
    const number =
      Math.max(
        1042,
        ...state.cases.map((item) => Number(item.id.split("-")[1])),
      ) + 1;
    const caseId = `CASE-${number}`;
    state.cases.unshift({
      id: caseId,
      name: command.name.trim(),
      domain,
      description: command.description,
      label: command.label,
      applicant: actor.id,
      status: "pending",
      owner: null,
      collaboration: false,
      participants: [],
      revision: 1,
      created: now,
      updated: now,
      messages: [],
      criteria: emptyCriteria(),
      criteriaVersion: CRITERIA_VERSION,
    });
    event(tr("gửi hồ sơ {{v0}}", { v0: command.name.trim() }), caseId);
    state.notifications.unshift({
      id: id(),
      title: tr("Đã gửi hồ sơ"),
      detail: tr("{{v0}} đang chờ tiếp nhận.", { v0: command.name.trim() }),
      caseId,
      read: false,
    });
    return done(tr("Đã gửi {{v0}}.", { v0: caseId }));
  }
  if (command.type === "read-notifications") {
    state.notifications.forEach((item) => {
      item.read = true;
    });
    return done();
  }
  if (command.type === "security") {
    state.security[command.key] = command.enabled;
    event(tr("cập nhật phương thức bảo mật trong bản mô phỏng"));
    return done(tr("Đã cập nhật thiết lập mô phỏng."));
  }
  if (command.type === "apply") {
    if (command.body.trim().length < 30)
      return deny(
        tr("Bạn bổ sung thêm kinh nghiệm và thông tin giới thiệu nhé."),
      );
    state.applications.unshift({
      id: `MEM-${id().slice(0, 5)}`,
      name: actor.name,
      applicant: actor.id,
      body: command.body,
      status: "pending",
    });
    event(tr("gửi đơn tham gia đội ngũ xác minh"));
    return done(tr("Đã gửi đơn. Bạn có thể theo dõi tại trang thành viên."));
  }
  if (command.type === "accept-member") {
    if (actor.role !== "admin")
      return deny(tr("Chỉ quản trị viên được duyệt đơn thành viên."));
    const app = state.applications.find((item) => item.id === command.id);
    if (!app || app.status !== "pending")
      return deny(tr("Đơn này đã được xử lý."));
    app.status = "approved";
    if (
      app.applicant &&
      state.programme &&
      !state.programme.members[app.applicant]
    )
      state.programme.members[app.applicant] = {
        active: true,
        level: "contributor",
      };
    event(tr("chấp thuận đơn thành viên của {{v0}}", { v0: app.name }));
    return done(
      tr("Đã chấp thuận vai trò kiểm duyệt viên trong bản mô phỏng."),
    );
  }
  if (command.type === "record-status") {
    if (actor.role !== "admin")
      return deny(tr("Chỉ quản trị viên được đổi trạng thái bản ghi."));
    const record = state.records.find((item) => item.id === command.id);
    if (!record) return deny(tr("Không tìm thấy bản ghi."));
    if (
      !["active", "needs-review", "suspended", "expired", "revoked"].includes(
        command.status,
      )
    )
      return deny(tr("Invalid record status."));
    record.status = command.status;
    record.statusUpdated = now;
    record.updated = now;
    event(tr("cập nhật trạng thái {{v0}}", { v0: record.id }), record.caseId);
    return done(tr("Đã cập nhật bản ghi và giao diện badge mô phỏng."));
  }
  if (command.type === "export") {
    if (actor.role !== "admin")
      return deny(tr("Chỉ quản trị viên được chạy xuất bản mô phỏng."));
    state.lastExport = now;
    event(tr("mô phỏng một lượt xuất bản public sang GitHub"));
    return done(
      tr("Đã mô phỏng xuất bản. Không có dữ liệu nào gửi tới GitHub."),
    );
  }
  if (!("id" in command)) return deny(tr("Thao tác chưa được hỗ trợ."));
  const item = state.cases.find((entry) => entry.id === command.id);
  if (!item) return deny(tr("Không tìm thấy hồ sơ."));
  if (command.type === "claim") {
    if (item.applicant === actor.id && actor.role !== "admin")
      return deny(tr("You cannot review your own request."));
    if (actor.role !== "reviewer" && actor.role !== "admin")
      return deny(tr("Chuyển sang vai trò kiểm duyệt viên để nhận hồ sơ."));
    if (
      item.owner ||
      item.status !== "pending" ||
      item.revision !== command.revision
    )
      return deny(tr("Hồ sơ đã có người nhận hoặc vừa được cập nhật."));
    item.owner = actor.id;
    item.status = "reviewing";
    item.revision++;
    item.updated = now;
    event(tr("nhận xác minh {{v0}}", { v0: item.name }), item.id);
    return done(tr("Đã nhận hồ sơ. Bạn là người phụ trách."));
  }
  if (!canViewCase(item, actor))
    return deny(
      tr("Hồ sơ đang được kiểm duyệt riêng bởi một thành viên khác."),
    );
  if (command.type === "view") {
    if (
      actor.role === "reviewer" &&
      item.owner &&
      item.owner !== actor.id &&
      item.collaboration &&
      !item.participants.includes(actor.id)
    ) {
      item.participants.push(actor.id);
      event(
        tr("tham gia cộng tác bằng việc mở {{v0}}", { v0: item.name }),
        item.id,
      );
    }
    return done();
  }
  if (
    command.type === "assessment-save" ||
    command.type === "assessment-publish"
  ) {
    if (!canReviewCase(item, actor))
      return deny(tr("Only an authorised reviewer can edit this assessment."));
    const previous = item.assessmentDraft;
    if ((previous?.revision || 0) !== command.revision)
      return deny(tr("The assessment draft changed. Reload it before saving."));
    if (command.type === "assessment-save") {
      if (!command.body.trim())
        return deny(tr("Write an assessment before saving."));
      item.assessmentDraft = {
        body: command.body,
        author: actor.id,
        updated: now,
        revision: (previous?.revision || 0) + 1,
        publishedRevision: previous?.publishedRevision,
      };
      event(tr("saved an assessment draft"), item.id);
      return done(tr("Assessment draft saved."));
    }
    const record = state.records.find((entry) => entry.caseId === item.id);
    if (!canIssueRecord(item, actor))
      return deny(tr("A qualified reviewer must publish this assessment."));
    if (
      !record ||
      !previous ||
      !previous.body.trim() ||
      previous.body.length > TEXT_LIMITS.assessment
    )
      return deny(tr("Save a draft and approve the case before publishing."));
    if (previous.publishedRevision === previous.revision)
      return deny(tr("This assessment is already published."));
    if (record.status !== "active" && !record.statusUpdated)
      record.statusUpdated = record.updated;
    record.assessment = {
      body: previous.body,
      author: previous.author,
      updated: now,
    };
    record.updated = now;
    previous.publishedRevision = previous.revision;
    event(tr("published the assessment"), item.id);
    return done(tr("Assessment published."));
  }
  if (command.type === "collaborate") {
    if (actor.role !== "admin" && item.owner !== actor.id)
      return deny(tr("Chỉ người phụ trách được mở quyền cộng tác."));
    item.collaboration = command.open;
    item.revision++;
    item.updated = now;
    event(
      tr("{{v0}} quyền cộng tác cho {{v1}}", {
        v0: tr(command.open ? "mở" : "đóng"),
        v1: item.name,
      }),
      item.id,
    );
    return done(
      command.open
        ? tr("Đã mở quyền cho các kiểm duyệt viên cùng tham gia.")
        : tr("Đã đóng quyền cộng tác."),
    );
  }
  if (command.type === "message") {
    if (!command.body.trim())
      return deny(tr("Bạn nhập nội dung tin nhắn nhé."));
    item.messages.push({
      id: id(),
      author: actor.name,
      initials: actor.initials,
      body: command.body.trim(),
      time: now,
    });
    item.updated = now;
    event(tr("gửi tin nhắn trong {{v0}}", { v0: item.name }), item.id);
    return done(tr("Đã gửi tin nhắn."));
  }
  if (command.type === "edit") {
    if (item.applicant !== actor.id && actor.role !== "admin")
      return deny(tr("Bạn không có quyền sửa nội dung hồ sơ."));
    if (item.revision !== command.revision)
      return deny(tr("Hồ sơ vừa thay đổi. Mở lại bản mới trước khi lưu."));
    if (!command.description.trim())
      return deny(tr("Nội dung hồ sơ không được để trống."));
    item.description = command.description;
    item.revision++;
    item.updated = now;
    event(tr("sửa nội dung {{v0}} (bản hiện tại)", { v0: item.name }), item.id);
    return done(
      item.status === "approved"
        ? tr("Đã lưu nội dung. Bản ghi public đã duyệt được giữ nguyên.")
        : tr("Đã lưu nội dung mới nhất và thời gian chỉnh sửa."),
    );
  }
  if (command.type === "decide") {
    if (!["approved", "rejected", "needs-info"].includes(command.decision))
      return deny(tr("Invalid decision."));
    if (command.decision !== "needs-info" && !canIssueRecord(item, actor))
      return deny(tr("A qualified reviewer must sign off this decision."));
    if (command.decision === "approved" && !criteriaReady(item.criteria))
      return deny(
        tr("Complete all required criterion checks before approval."),
      );
    if (!canReviewCase(item, actor))
      return deny(tr("Bạn chưa có quyền đưa ra kết quả cho hồ sơ này."));
    if (
      item.revision !== command.revision ||
      ["approved", "rejected"].includes(item.status)
    )
      return deny(tr("Hồ sơ đã thay đổi hoặc đã có kết quả. Vui lòng mở lại."));
    item.status = command.decision;
    item.signoffRequested = false;
    item.revision++;
    item.updated = now;
    if (command.decision === "approved") {
      const recordId = nextRecordId(state.records, now);
      item.publicId = recordId;
      state.records.unshift({
        id: recordId,
        caseId: item.id,
        name: item.name,
        domain: item.domain,
        label: item.label,
        status: "active",
        reviewer: actor.id,
        issued: now,
        updated: now,
        criteriaVersion: item.criteriaVersion,
        criteria: item.criteria?.map((row) => ({
          key: row.key,
          status: row.status,
          summary: row.publicNote,
        })),
      });
    }
    state.notifications.unshift({
      id: id(),
      title: tr("{{v0}} có cập nhật", { v0: item.name }),
      detail:
        command.decision === "approved"
          ? tr("Hồ sơ đã được duyệt. Hướng dẫn nhúng badge đã sẵn sàng.")
          : tr("Bạn xem kết quả và trao đổi với người phụ trách nhé."),
      caseId: item.id,
      read: false,
    });
    event(tr("cập nhật kết quả xác minh {{v0}}", { v0: item.name }), item.id);
    return done(
      command.decision === "approved"
        ? tr("Đã duyệt hồ sơ và tạo bản ghi public.")
        : tr("Đã cập nhật kết quả."),
    );
  }
  return deny(tr("Thao tác chưa được hỗ trợ."));
}

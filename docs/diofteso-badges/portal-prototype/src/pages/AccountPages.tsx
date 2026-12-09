import { MarkdownEditor } from "../components/MarkdownEditor";
import { TEXT_LIMITS } from "../domain/limits";
import { tr } from "../i18n";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Eye,
  EyeOff,
  Github,
  KeyRound,
  Link2,
  Mail,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { Avatar, Badge, BrandMark, Modal, PageHeading } from "../components/ui";
import { useWorkspace } from "../state/workspace";
import { useConsent } from "../state/consent";
import { Pagination, usePagination } from "../components/Pagination";
import { DeleteAccountSection } from "../components/DeleteAccountSection";
import { safeWorkspaceDestination } from "../domain/consent";

export function MembershipPage() {
  useTranslation();
  const { state, actor, run } = useWorkspace();
  const [body, setBody] = useState(
    tr(
      "## Giới thiệu Mình muốn tham gia đội ngũ xác minh DiOfTeSo. ### Kinh nghiệm - Bảo mật ứng dụng web - Kiểm tra thông tin và tổng hợp bằng chứng ### Tham chiếu - GitHub: https://github.com/your-profile - Hồ sơ / CV: https://your-profile.example ### Thời gian đóng góp Khoảng 3-4 giờ mỗi tuần.",
    ),
  );
  const [accepted, setAccepted] = useState(false);
  const mine = state.applications.filter((item) => item.name === actor.name);
  const applicationsPage = usePagination(mine, actor.id, 4);
  return (
    <>
      <PageHeading
        eyebrow="INDEPENDENT PEOPLE. SHARED PURPOSE."
        title={tr("Tham gia đội ngũ")}
        description={tr(
          "Tham gia DiOfTeSo với vai trò kiểm duyệt viên xác minh.",
        )}
      />

      <div className="form-columns">
        <form
          className="panel form-panel"
          onSubmit={(event) => {
            event.preventDefault();
            if (accepted && run({ type: "apply", body })) {
              setAccepted(false);
            }
          }}
        >
          <div className="panel-heading no-padding">
            <div>
              <h2>{tr("Đơn tham gia đội ngũ xác minh")}</h2>
              <p>
                {tr("Giới thiệu kinh nghiệm và những gì bạn muốn đóng góp.")}
              </p>
            </div>
          </div>
          <div className="application-identity">
            <Avatar name={actor.name} />
            <div>
              <strong>{actor.name}</strong>
              <small>
                {tr("Tài khoản sẽ được nâng quyền khi đơn được duyệt.")}
              </small>
            </div>
          </div>
          <MarkdownEditor
            value={body}
            onChange={setBody}
            label={tr("Nội dung ứng tuyển kiểm duyệt viên")}
            maxLength={TEXT_LIMITS.membership}
            minLength={30}
            required
          />
          <label className="checkbox-row form-consent">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(event) => setAccepted(event.target.checked)}
              required
            />
            <span>
              {tr(
                "Tôi đồng ý làm việc theo phạm vi được giao và bảo vệ thông tin trong quá trình xác minh.",
              )}
            </span>
          </label>
          <div className="form-actions">
            <button type="submit" className="button button-primary">
              {tr("Gửi đơn tham gia")}
            </button>
          </div>
        </form>
        <aside className="form-aside">
          <section className="panel review-steps">
            <h3>{tr("Hành trình tham gia")}</h3>
            {[
              tr("Giới thiệu bản thân & tham chiếu"),
              tr("Trao đổi về chuyên môn và thời gian"),
              tr("Thử một hồ sơ được hướng dẫn"),
              tr("Tham gia với vai trò rõ ràng"),
            ].map((text, index) => (
              <div key={text}>
                <span>{index + 1}</span>
                <p>{text}</p>
              </div>
            ))}
          </section>
          {applicationsPage.items.map((app) => (
            <section className="panel member-application-status" key={app.id}>
              <span
                className={`membership-status-icon ${app.status === "approved" ? "accepted" : ""}`}
              >
                {app.status === "approved" ? (
                  <CheckCircle2 size={21} />
                ) : (
                  <Mail size={21} />
                )}
              </span>
              <h3>
                {app.status === "approved"
                  ? tr("Đơn của bạn đã được duyệt")
                  : tr("Đơn của bạn đang chờ xem xét")}
              </h3>
              <p>
                {app.id} ·{" "}
                {app.status === "approved"
                  ? tr("Thử chuyển vai trò reviewer ở thanh bên.")
                  : tr("Đội ngũ sẽ xem xét thông tin bạn cung cấp.")}
              </p>
            </section>
          ))}
          <Pagination {...applicationsPage} />
          <div className="small-note">
            <Link2 size={17} />
            <p>
              {tr("Gửi đường dẫn đến hồ sơ hoặc CV. Không cần tải tệp lên.")}
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}

export function SecurityPage() {
  useTranslation();
  const { state, actor, run, notify } = useWorkspace();
  const [modal, setModal] = useState<"recovery" | "mfa" | "password" | null>(
    null,
  );
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  return (
    <>
      <PageHeading
        eyebrow="YOUR ACCOUNT"
        title={tr("Tài khoản & bảo mật")}
        description={tr(
          "Quản lý thông tin, phương thức đăng nhập và khôi phục của bạn.",
        )}
      />
      <div className="security-layout">
        <div>
          <section className="panel profile-card">
            <div className="panel-heading">
              <h2>{tr("Thông tin tài khoản")}</h2>
              <span className="mini-label">LOCAL ACCOUNT</span>
            </div>
            <div className="profile-detail">
              <Avatar name={actor.name} />
              <div>
                <h3>{actor.name}</h3>
                <p>@{actor.id === "canh" ? "dotlinux26" : "hoangminh"}</p>
              </div>
              <span className="account-status">
                <span className="small-live-dot" />
                {tr("Đang hoạt động")}
              </span>
            </div>
            <div className="profile-fields">
              <label>
                Email
                <input readOnly value={`${actor.id}@diofteso.example`} />
              </label>
              <label>
                {tr("Tên hiển thị")}
                <input readOnly value={actor.name} />
              </label>
            </div>
          </section>
          <section className="panel security-section">
            <div className="panel-heading">
              <div>
                <h2>{tr("Phương thức đăng nhập")}</h2>
                <p>{tr("Các phương thức cùng liên kết tới một tài khoản.")}</p>
              </div>
            </div>
            <div className="security-setting">
              <span className="setting-icon">
                <KeyRound size={20} />
              </span>
              <div>
                <strong>{tr("Mật khẩu tài khoản")}</strong>
                <p>{tr("Phương thức đăng nhập dự phòng của bạn.")}</p>
              </div>
              <button
                className="button button-secondary"
                onClick={() => {
                  setNewPassword("");
                  setModal("password");
                }}
              >
                {tr("Đổi mật khẩu")}
              </button>
            </div>
            {(["google", "github"] as const).map((provider) => (
              <div className="security-setting" key={provider}>
                <span className="setting-icon">
                  {provider === "github" ? (
                    <Github size={21} />
                  ) : (
                    <span className="google-g">G</span>
                  )}
                </span>
                <div>
                  <strong>{provider === "google" ? "Google" : "GitHub"}</strong>
                  <p>
                    {state.security[provider]
                      ? tr("Đã liên kết với tài khoản của bạn.")
                      : tr("Thêm phương thức đăng nhập nhanh.")}
                  </p>
                </div>
                <button
                  className={`button ${state.security[provider] ? "button-quiet" : "button-secondary"}`}
                  onClick={() =>
                    run({
                      type: "security",
                      key: provider,
                      enabled: !state.security[provider],
                    })
                  }
                >
                  {state.security[provider] ? (
                    <>
                      <Check size={14} />
                      {tr("Đã liên kết")}
                    </>
                  ) : (
                    <>
                      <Link2 size={14} />
                      {tr("Liên kết")}
                    </>
                  )}
                </button>
              </div>
            ))}
          </section>
          <section className="panel security-section">
            <div className="panel-heading">
              <div>
                <h2>{tr("Xác thực & khôi phục")}</h2>
                <p>{tr("Thiết lập riêng theo mục đích sử dụng.")}</p>
              </div>
            </div>
            {(
              [
                {
                  key: "recovery",
                  title: tr("Authenticator khôi phục"),
                  detail: tr("Dùng khi bạn cần khôi phục quyền truy cập."),
                  icon: Smartphone,
                },
                {
                  key: "mfa",
                  title: tr("Xác thực hai bước"),
                  detail: tr("Yêu cầu thêm mã khi thực hiện bước xác thực."),
                  icon: ShieldCheck,
                },
              ] as const
            ).map((setting) => (
              <div className="security-setting" key={setting.key}>
                <span
                  className={`setting-icon ${state.security[setting.key] ? "setting-active" : ""}`}
                >
                  <setting.icon size={21} />
                </span>
                <div>
                  <strong>{setting.title}</strong>
                  <p>{setting.detail}</p>
                </div>
                <button
                  className={`button ${state.security[setting.key] ? "button-quiet" : "button-secondary"}`}
                  onClick={() => {
                    setCode("");
                    setModal(setting.key);
                  }}
                >
                  {state.security[setting.key] ? (
                    <>
                      <Check size={14} />
                      {tr("Đã thiết lập")}
                    </>
                  ) : (
                    tr("Thiết lập")
                  )}
                </button>
              </div>
            ))}
          </section>
        </div>
      </div>
      <DeleteAccountSection />
      {modal && (
        <Modal
          title={
            modal === "password"
              ? tr("Đổi mật khẩu")
              : modal === "recovery"
                ? tr("Thiết lập Authenticator khôi phục")
                : tr("Thiết lập xác thực hai bước")
          }
          onClose={() => setModal(null)}
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (modal === "password") {
                notify(
                  tr("Đã mô phỏng đổi mật khẩu. Không lưu mật khẩu bạn nhập."),
                );
                setNewPassword("");
                setModal(null);
              } else if (code === "123456") {
                run({ type: "security", key: modal, enabled: true });
                setModal(null);
                setCode("");
              } else notify(tr("Trong bản xem thử, nhập mã 123456."));
            }}
          >
            {modal === "password" ? (
              <>
                <label>
                  {tr("Mật khẩu mới")}
                  <input
                    type="password"
                    required
                    minLength={8}
                    maxLength={TEXT_LIMITS.password}
                    value={newPassword}
                    onChange={(event) => setNewPassword(event.target.value)}
                    autoComplete="new-password"
                    placeholder={tr("Tối thiểu 8 ký tự trong bản demo")}
                  />
                </label>
                <p className="field-help">
                  {tr(
                    "Chỉ minh họa biểu mẫu. Không có mật khẩu nào được gửi hoặc lưu.",
                  )}
                </p>
              </>
            ) : (
              <>
                <div className="authenticator-illustration">
                  <Smartphone size={50} strokeWidth={1.1} />
                  <span className="otp-example">123 456</span>
                </div>
                <p className="modal-copy">
                  {tr(
                    "Ở hệ thống thật, bạn quét mã thiết lập bằng ứng dụng Authenticator rồi xác nhận mã. Bản xem thử dùng mã",
                  )}{" "}
                  <strong>123456</strong>.
                </p>
                <label>
                  {tr("Mã xác nhận")}
                  <input
                    className="otp-input"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    pattern="[0-9]{6}"
                    required
                    maxLength={6}
                    value={code}
                    onChange={(event) =>
                      setCode(event.target.value.replace(/\D/g, ""))
                    }
                    placeholder="000000"
                  />
                </label>
              </>
            )}
            <div className="modal-actions">
              <button
                type="button"
                className="button button-secondary"
                onClick={() => setModal(null)}
              >
                {tr("Hủy")}
              </button>
              <button className="button button-primary" type="submit">
                {modal === "password"
                  ? tr("Lưu mật khẩu")
                  : tr("Xác nhận thiết lập")}
                <ArrowRight size={15} />
              </button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}

export function AuthPage() {
  useTranslation();
  const { notify, signIn } = useWorkspace();
  const { beginRegistration, accepted } = useConsent();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const destination = safeWorkspaceDestination(params.get("next"));
  const [mode, setMode] = useState<
    "login" | "register" | "forgot" | "onboarding"
  >("login");
  const [provider, setProvider] = useState("Google");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [remember, setRemember] = useState(false);
  const switchMode = (value: typeof mode) => {
    setMode(value);
    setPassword("");
    setPasswordVisible(false);
  };
  const titles = {
    login: tr("Chào mừng trở lại."),
    register: tr("Bắt đầu từ sự minh bạch."),
    forgot: tr("Lấy lại quyền truy cập."),
    onboarding: tr("Tạo phương thức dự phòng."),
  };
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-form-side">
          <button className="back-link" onClick={() => navigate("/")}>
            {tr("Back to home")}
          </button>
          <div className="auth-inner">
            <BrandMark className="auth-brand-mark" />
            {["login", "register"].includes(mode) && (
              <div className="segmented auth-tabs">
                <button
                  className={mode === "login" ? "selected" : ""}
                  onClick={() => switchMode("login")}
                >
                  {tr("Đăng nhập")}
                </button>
                <button
                  className={mode === "register" ? "selected" : ""}
                  onClick={() => switchMode("register")}
                >
                  {tr("Đăng ký")}
                </button>
              </div>
            )}
            <h1>{titles[mode]}</h1>
            <p className="auth-description">
              {mode === "onboarding"
                ? tr(
                    "Đã mô phỏng xác thực bằng {{v0}}. Hoàn tất tài khoản và mật khẩu cục bộ để tiếp tục.",
                    { v0: provider },
                  )
                : mode === "forgot"
                  ? tr("Khôi phục bằng phương thức đã thiết lập cho tài khoản.")
                  : tr("Một tài khoản cho mọi hoạt động cùng DiOfTeSo.")}
            </p>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setPassword("");
                if (mode === "forgot")
                  notify(
                    tr(
                      "Đã mô phỏng gửi yêu cầu khôi phục. Không gửi email thật.",
                    ),
                  );
                else if (mode === "login" && accepted)
                  notify(tr("Đã hoàn tất luồng đăng nhập mô phỏng."));
                if (mode !== "forgot") {
                  if (mode === "register" || mode === "onboarding")
                    beginRegistration();
                  signIn();
                  navigate(
                    mode === "login" && accepted
                      ? destination
                      : `/consent?next=${encodeURIComponent(destination)}`,
                  );
                }
              }}
            >
              {mode === "register" && (
                <label>
                  {tr("Tên hiển thị")}
                  <input
                    required
                    maxLength={TEXT_LIMITS.name}
                    autoComplete="name"
                    placeholder={tr("Tên của bạn")}
                  />
                </label>
              )}
              <label>
                {mode === "onboarding"
                  ? tr("Tên tài khoản DiOfTeSo")
                  : tr("Email hoặc tên tài khoản")}
                <input
                  required
                  maxLength={
                    mode === "onboarding"
                      ? TEXT_LIMITS.username
                      : TEXT_LIMITS.email
                  }
                  autoComplete="username"
                  placeholder={
                    mode === "onboarding" ? "your-handle" : "you@example.com"
                  }
                />
              </label>
              {mode !== "forgot" && (
                <div className="auth-password-field">
                  <div className="password-label">
                    <label htmlFor="auth-password">{tr("Mật khẩu")}</label>
                    {mode === "login" && (
                      <button
                        type="button"
                        onClick={() => switchMode("forgot")}
                      >
                        {tr("Quên mật khẩu?")}
                      </button>
                    )}
                  </div>
                  <input
                    id="auth-password"
                    type={passwordVisible ? "text" : "password"}
                    required
                    minLength={8}
                    maxLength={TEXT_LIMITS.password}
                    autoComplete={
                      mode === "login" ? "current-password" : "new-password"
                    }
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder={tr("Nhập mật khẩu của bạn")}
                  />
                  <button
                    type="button"
                    className="password-visibility-toggle"
                    onClick={() => setPasswordVisible(!passwordVisible)}
                    aria-label={tr(
                      passwordVisible ? "Hide password" : "Show password",
                    )}
                    aria-pressed={passwordVisible}
                    aria-controls="auth-password"
                  >
                    {passwordVisible ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              )}
              {mode === "login" && (
                <label className="checkbox-row auth-remember">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                  />
                  <span>{tr("Ghi nhớ đăng nhập")}</span>
                </label>
              )}
              <button
                className="button button-primary full-width auth-submit"
                type="submit"
              >
                {mode === "register"
                  ? tr("Tạo tài khoản")
                  : mode === "forgot"
                    ? tr("Tiếp tục khôi phục")
                    : mode === "onboarding"
                      ? tr("Hoàn tất tài khoản")
                      : tr("Đăng nhập")}
                <ArrowRight size={16} />
              </button>
            </form>
            {mode !== "onboarding" && (
              <>
                <div className="auth-or">
                  <span />
                  {tr("hoặc tiếp tục với")}
                  <span />
                </div>
                <div className="social-buttons">
                  <button
                    className="button button-secondary"
                    onClick={() => {
                      setProvider("Google");
                      switchMode("onboarding");
                    }}
                  >
                    <span className="google-g">G</span>Google
                  </button>
                  <button
                    className="button button-secondary"
                    onClick={() => {
                      setProvider("GitHub");
                      switchMode("onboarding");
                    }}
                  >
                    <Github size={18} />
                    GitHub
                  </button>
                </div>
              </>
            )}
            {mode === "forgot" && (
              <button
                className="text-link auth-back"
                onClick={() => switchMode("login")}
              >
                {tr("Quay lại đăng nhập")} <ChevronRight size={14} />
              </button>
            )}
            <p className="auth-demo-note">
              {tr(
                "Giao diện mô phỏng. Không kết nối tới nhà cung cấp đăng nhập.",
              )}
            </p>
          </div>
        </div>
        <div className="auth-art-side">
          <span className="tiny-label">DiOfTeSo</span>
          <div>
            <h2>
              {tr("Độc lập.")}
              <br />
              {tr("Cởi mở.")}
              <br />
              <span>{tr("Có thể kiểm chứng.")}</span>
            </h2>
            <p>
              {tr("Những con người cùng góp sức")}
              <br />
              {tr("cho một môi trường số minh bạch hơn.")}
            </p>
          </div>
          <div className="auth-art-badge">
            <Badge size={210} label="Verified" flip />
          </div>
          <div className="auth-art-footer">
            <span>
              Distributed Offensive
              <br />
              Technology Solutions
            </span>
            <BrandMark className="auth-footer-anchor" />
          </div>
        </div>
      </div>
    </div>
  );
}

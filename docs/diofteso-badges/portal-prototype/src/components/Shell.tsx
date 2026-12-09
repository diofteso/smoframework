import {
  portalForPath,
  portalHome,
  portalResource,
  canEnterPortal,
  casesInPortal,
  type Portal,
} from "../domain/portals";
import { TEXT_LIMITS } from "../domain/limits";
import { tr } from "../i18n";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  FileText,
  Globe2,
  LayoutDashboard,
  Menu,
  RotateCcw,
  Search,
  Settings2,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useWorkspace } from "../state/workspace";
import { Avatar, BrandMark, Modal } from "./ui";
import { previewRoleKeys, previewLanding } from "../domain/preview";
import {
  AccountMenu,
  AppearanceControls,
  NotificationBell,
} from "./AccountControls";

const personalNavigation = [
  { path: "/workspace", name: tr("Tổng quan"), icon: LayoutDashboard },
  { path: "/cases", name: tr("Hồ sơ của tôi"), icon: FileText },
  { path: "/reports", name: "My reports", icon: FileText },
  { path: "/billing", name: "Priority purchases", icon: FileText },
  { path: "/registry", name: tr("Sổ xác minh public"), icon: Globe2 },
];

export default function Shell() {
  useTranslation();
  const { state, actor, actorIndex, setActorIndex, run, reset, toast } =
    useWorkspace();
  const [mobile, setMobile] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const requestedPortal = portalForPath(location.pathname);
  const portal = canEnterPortal(requestedPortal, actor)
    ? requestedPortal
    : "personal";
  const navigation =
    portal === "review"
      ? [
          {
            path: "/review",
            name: tr("Review overview"),
            icon: LayoutDashboard,
          },
          { path: "/review/queue", name: tr("New requests"), icon: FileText },
          {
            path: "/review/assigned",
            name: tr("Assigned to me"),
            icon: ShieldCheck,
          },
          {
            path: "/review/collaboration",
            name: tr("Collaborations"),
            icon: Users,
          },
          {
            path: "/review/completed",
            name: tr("Completed reviews"),
            icon: FileText,
          },
          {
            path: "/review/registry",
            name: tr("Published records"),
            icon: Globe2,
          },
          {
            path: "/review/reports",
            name: tr("Discrepancy reports"),
            icon: FileText,
          },
          {
            path: "/review/earnings",
            name: tr("Review statements"),
            icon: FileText,
          },
          ...(actor.role === "admin" || actor.reviewLevel === "lead"
            ? [
                {
                  path: "/review/signoff",
                  name: tr("Lead sign-off"),
                  icon: ShieldCheck,
                },
              ]
            : []),
        ]
      : portal === "admin"
        ? [
            {
              path: "/admin",
              name: tr("Administration overview"),
              icon: LayoutDashboard,
            },
            {
              path: "/admin/records",
              name: tr("Bản ghi public"),
              icon: ShieldCheck,
            },
            { path: "/admin/cases", name: tr("Tất cả hồ sơ"), icon: FileText },
            { path: "/admin/members", name: tr("Đơn thành viên"), icon: Users },
            {
              path: "/admin/export",
              name: tr("Xuất bản GitHub"),
              icon: Globe2,
            },
            {
              path: "/admin/audit",
              name: tr("Nhật ký thao tác"),
              icon: FileText,
            },
          ]
        : personalNavigation;
  if (portal === "admin")
    navigation.push(
      {
        path: "/admin/reports",
        name: tr("Discrepancy reports"),
        icon: FileText,
      },
      { path: "/admin/reviewers", name: tr("Reviewer access"), icon: Users },
      {
        path: "/admin/finance",
        name: tr("Finance & statements"),
        icon: FileText,
      },
    );
  const visibleCases = casesInPortal(state.cases, actor, portal);
  const visibleNotifications = state.notifications.filter(
    (item) =>
      !item.caseId || visibleCases.some((entry) => entry.id === item.caseId),
  );
  const unread = visibleNotifications.filter((item) => !item.read).length;
  const pending = state.cases.filter(
    (item) => item.status === "pending",
  ).length;
  useEffect(() => {
    setMobile(false);
    setNotifications(false);
    window.scrollTo({ top: 0 });
  }, [location.pathname]);
  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      if (
        event.key === "/" &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(
          (event.target as HTMLElement).tagName,
        )
      ) {
        event.preventDefault();
        setSearch(true);
      }
      if (event.key === "Escape") {
        setNotifications(false);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);
  const title =
    location.pathname === "/cases/new"
      ? tr("Gửi yêu cầu xác minh")
      : location.pathname.startsWith("/profile")
        ? tr("Your profile")
        : /\/(?:cases)\//.test(location.pathname)
          ? tr("Chi tiết hồ sơ")
          : [
              ...navigation,
              { path: "/membership", name: tr("Đội ngũ & thành viên") },
              { path: "/security", name: tr("Tài khoản & bảo mật") },
              { path: "/admin", name: tr("Quản trị chương trình") },
              { path: "/auth", name: tr("Đăng nhập") },
            ].find((item) => item.path === location.pathname)?.name ||
            tr("Bản ghi xác minh");
  return (
    <div className="app-layout">
      {mobile && (
        <button
          className="sidebar-scrim"
          aria-label={tr("Đóng điều hướng")}
          onClick={() => setMobile(false)}
        />
      )}
      <aside className={`sidebar ${mobile ? "sidebar-open" : ""}`}>
        <NavLink className="brand" to={portalHome(portal)}>
          <BrandMark />
          <span>
            DiOfTeSo<small>VERIFICATION PROGRAMME</small>
          </span>
        </NavLink>
        <label className="portal-switcher" htmlFor="portal-select">
          {tr("Workspace")}
          <select
            id="portal-select"
            aria-label={tr("Workspace")}
            value={portal}
            onChange={(event) =>
              navigate(portalHome(event.target.value as Portal))
            }
          >
            {(["personal", "review", "admin"] as const)
              .filter((value) => canEnterPortal(value, actor))
              .map((value) => (
                <option key={value} value={value}>
                  {tr(
                    value === "personal"
                      ? "Personal workspace"
                      : value === "review"
                        ? "Reviewer workspace"
                        : "Administration",
                  )}
                </option>
              ))}
          </select>
        </label>
        <nav className="main-navigation" aria-label={tr("Điều hướng chính")}>
          {navigation.map((item) => (
            <NavLink
              to={item.path}
              end={item.path === portalHome(portal)}
              key={item.path}
              className={({ isActive }) =>
                isActive ? "nav-item nav-active" : "nav-item"
              }
            >
              <item.icon size={18} />
              <span>{tr(item.name)}</span>
              {item.path === "/review/queue" && (
                <span className="nav-count">{pending}</span>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="nav-caption nav-caption-second">{tr("TÀI KHOẢN")}</div>
        <nav className="main-navigation" aria-label={tr("Tài khoản")}>
          {portal === "personal" && (
            <NavLink
              to="/membership"
              className={({ isActive }) =>
                `nav-item ${isActive ? "nav-active" : ""}`
              }
            >
              <Users size={18} />
              <span>{tr("Đội ngũ & thành viên")}</span>
            </NavLink>
          )}
          <NavLink
            to="/security"
            className={({ isActive }) =>
              `nav-item ${isActive ? "nav-active" : ""}`
            }
          >
            <Settings2 size={18} />
            <span>{tr("Tài khoản & bảo mật")}</span>
          </NavLink>
        </nav>
        <div className="sidebar-bottom">
          <label className="demo-role-label" htmlFor="demo-role">
            {tr("VAI TRÒ XEM THỬ")}
          </label>
          <div className="role-select-wrap">
            <select
              id="demo-role"
              value={actorIndex}
              onChange={(event) => {
                const index = Number(event.target.value);
                setActorIndex(index);
                navigate(previewLanding(index));
              }}
            >
              {previewRoleKeys.map((label, index) => (
                <option value={index} key={label}>
                  {tr(label)}
                </option>
              ))}
            </select>
            <ChevronDown size={13} />
          </div>
          <div className="sidebar-person">
            <Avatar name={actor.name} />
            <div>
              <strong>{actor.name}</strong>
              <small>@{state.profiles[actor.id]?.username || actor.id}</small>
            </div>
            <button
              className="icon-button"
              title={tr("Khôi phục dữ liệu mẫu")}
              aria-label={tr("Khôi phục dữ liệu mẫu")}
              onClick={reset}
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <div className="breadcrumb">
            <button
              className="icon-button mobile-menu"
              aria-label={tr("Mở điều hướng")}
              onClick={() => setMobile(true)}
            >
              <Menu size={20} />
            </button>
            <span className="breadcrumb-home">Workspace</span>
            <ChevronRight size={13} />
            <strong>{tr(title)}</strong>
          </div>
          <div className="topbar-actions">
            <button
              className="top-search"
              onClick={() => setSearch(true)}
              aria-label={tr("Tìm kiếm")}
            >
              <Search size={16} />
              <span>{tr("Tìm kiếm")}</span>
              <kbd>/</kbd>
            </button>
            <AppearanceControls />
            <div className="notifications-wrap">
              <button
                className={`icon-button bell-button ${notifications ? "is-open" : ""}`}
                aria-label={tr("Thông báo")}
                aria-expanded={notifications}
                onClick={() => setNotifications(!notifications)}
              >
                <NotificationBell />
                {unread > 0 && <i />}
              </button>
              {notifications && (
                <>
                  <button
                    className="popover-scrim"
                    aria-label={tr("Đóng thông báo")}
                    onClick={() => setNotifications(false)}
                  />
                  <div className="notifications-popover">
                    <div className="popover-heading">
                      <h3>
                        {tr("Thông báo")} <span>{unread}</span>
                      </h3>
                      <button
                        className="icon-button"
                        aria-label={tr("Đánh dấu tất cả đã đọc")}
                        onClick={() => run({ type: "read-notifications" })}
                      >
                        <CheckCheck size={17} />
                      </button>
                    </div>
                    {visibleNotifications.slice(0, 7).map((item) => (
                      <button
                        key={item.id}
                        className={`notification-item ${!item.read ? "unread" : ""}`}
                        onClick={() => {
                          if (item.caseId)
                            navigate(
                              `${portalResource(location.pathname, "cases")}/${item.caseId}`,
                            );
                          setNotifications(false);
                        }}
                      >
                        <span className="notification-dot" />
                        <span>
                          <strong>{tr(item.title)}</strong>
                          <small>{tr(item.detail)}</small>
                        </span>
                        <ChevronRight size={14} />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
            <AccountMenu />
          </div>
        </header>
        <main className="page-content">
          <Outlet />
        </main>
        <footer className="workspace-footer">
          <span>{tr("© 2026 DiOfTeSo")}</span>
          <span>Distributed Offensive Technology Solutions</span>
          <span className="footer-status">
            <i />
            {tr("Dữ liệu mô phỏng, lưu trên thiết bị")}
          </span>
        </footer>
      </div>
      {toast && (
        <div role="status" className="toast">
          <CheckCheck size={18} />
          <span>{tr(toast)}</span>
        </div>
      )}
      {search && (
        <Modal
          title={tr("Tìm trong không gian làm việc")}
          onClose={() => setSearch(false)}
        >
          <div className="search-modal-input">
            <Search size={20} />
            <input
              autoFocus
              placeholder={tr("Tên website, domain hoặc mã hồ sơ...")}
              maxLength={TEXT_LIMITS.search}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <div className="search-results">
            {visibleCases
              .filter((item) =>
                `${item.name} ${item.domain} ${item.id}`
                  .toLowerCase()
                  .includes(query.toLowerCase()),
              )
              .slice(0, 7)
              .map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    navigate(
                      `${portalResource(location.pathname, "cases")}/${item.id}`,
                    );
                    setSearch(false);
                  }}
                >
                  <span className="search-result-icon">
                    <FileText size={18} />
                  </span>
                  <span>
                    <strong>{item.name}</strong>
                    <small>
                      {item.id} · {item.domain}
                    </small>
                  </span>
                  <ArrowUpRight size={16} />
                </button>
              ))}
          </div>
        </Modal>
      )}
    </div>
  );
}

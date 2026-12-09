import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Check, Languages, Moon, Sun } from "lucide-react";
import { tr } from "../i18n";
import { useWorkspace } from "../state/workspace";
import { Avatar } from "./ui";
import { previewRoleKeys, previewLanding } from "../domain/preview";

export function AppearanceControls() {
  const { i18n } = useTranslation();
  const [languageOpen, setLanguageOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("diofteso.theme") === "dark"
        ? "dark"
        : "light";
    } catch {
      return "light";
    }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("diofteso.theme", theme);
    } catch {
      /* Keep preferences in memory. */
    }
  }, [theme]);
  return (
    <>
      <div className="language-picker">
        <button
          className="icon-button language-icon-button"
          onClick={() => setLanguageOpen(!languageOpen)}
          aria-label={tr("Choose language")}
          aria-haspopup="menu"
          aria-expanded={languageOpen}
        >
          <Languages size={18} strokeWidth={1.7} />
        </button>
        {languageOpen && (
          <>
            <button
              className="popover-scrim"
              aria-label={tr("Close language menu")}
              onClick={() => setLanguageOpen(false)}
            />
            <div
              className="language-menu"
              role="menu"
              aria-label={tr("Choose language")}
            >
              {[
                { code: "en", label: "English" },
                { code: "vi", label: "Tiếng Việt" },
              ].map((language) => (
                <button
                  role="menuitemradio"
                  aria-checked={i18n.language === language.code}
                  key={language.code}
                  onClick={() => {
                    void i18n.changeLanguage(language.code);
                    setLanguageOpen(false);
                  }}
                >
                  <span>{language.label}</span>
                  <small>{language.code.toUpperCase()}</small>
                  {i18n.language === language.code && <Check size={14} />}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      <button
        className="icon-button theme-button"
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        aria-label={tr(
          theme === "light" ? "Switch to dark theme" : "Switch to light theme",
        )}
      >
        {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
      </button>
    </>
  );
}

export function AccountMenu() {
  useTranslation();
  const { actor, actorIndex, setActorIndex, state, signOut } = useWorkspace();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const profile = state.profiles[actor.id];
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  function go(path: string) {
    setOpen(false);
    navigate(path);
  }
  return (
    <div className="account-menu-wrap">
      <button
        className="profile-button"
        aria-label={tr("Open account menu")}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <Avatar name={actor.name} small />
        <span className="account-role-name">
          {tr(
            actor.role === "admin"
              ? "Administrator"
              : actor.role === "reviewer"
                ? actor.reviewLevel || "reviewer"
                : "Applicant",
          )}
        </span>
      </button>
      {open && (
        <>
          <button
            className="popover-scrim"
            aria-label={tr("Close account menu")}
            onClick={() => setOpen(false)}
          />
          <div className="account-popover">
            <div className="account-popover-identity">
              <Avatar name={actor.name} />
              <div>
                <strong>{actor.name}</strong>
                <small>@{profile?.username || actor.id}</small>
              </div>
            </div>
            <label
              className="account-role-switch"
              htmlFor="account-preview-role"
            >
              {tr("Switch preview role")}
              <select
                id="account-preview-role"
                aria-label={tr("Switch preview role")}
                value={actorIndex}
                onChange={(event) => {
                  const index = Number(event.target.value);
                  setActorIndex(index);
                  go(previewLanding(index));
                }}
              >
                {previewRoleKeys.map((key, index) => (
                  <option value={index} key={key}>
                    {tr(key)}
                  </option>
                ))}
              </select>
            </label>
            <div className="menu-divider" />
            <button onClick={() => go("/profile")}>{tr("Your profile")}</button>
            <button
              onClick={() =>
                go(
                  `/people/${encodeURIComponent(profile?.username || actor.id)}`,
                )
              }
            >
              {tr("Public profile")}
            </button>
            <button onClick={() => go("/profile/edit")}>
              {tr("Edit profile")}
            </button>
            <button onClick={() => go("/security")}>
              {tr("Tài khoản & bảo mật")}
            </button>
            <div className="menu-divider" />
            <button onClick={() => go("/workspace")}>
              {tr("Personal workspace")}
            </button>
            {actor.role !== "applicant" && (
              <button onClick={() => go("/review")}>
                {tr("Reviewer workspace")}
              </button>
            )}
            {actor.role === "admin" && (
              <button onClick={() => go("/admin")}>
                {tr("Administration")}
              </button>
            )}
            <button onClick={() => go("/")}>{tr("Public website")}</button>
            <div className="menu-divider" />
            <button
              onClick={() => {
                signOut();
                go("/");
              }}
            >
              {tr("Sign out")}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/** Phosphor Icons, bell-simple regular. MIT; see THIRD-PARTY-NOTICES.txt. */
export function NotificationBell() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 256 256"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M168 224a8 8 0 0 1-8 8H96a8 8 0 1 1 0-16h64a8 8 0 0 1 8 8m53.85-32a15.8 15.8 0 0 1-13.85 8H48a16 16 0 0 1-13.8-24.06C39.75 166.38 48 139.34 48 104a80 80 0 1 1 160 0c0 35.33 8.26 62.38 13.81 71.94a15.89 15.89 0 0 1 .03 16.06ZM208 184c-7.73-13.27-16-43.95-16-80a64 64 0 1 0-128 0c0 36.06-8.28 66.74-16 80Z" />
    </svg>
  );
}

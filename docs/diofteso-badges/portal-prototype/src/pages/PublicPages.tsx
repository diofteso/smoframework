import { RoleMatrix } from "./ProgrammePages";
import { criteriaDefinitions } from "../domain/criteria";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { tr } from "../i18n";
import { useWorkspace } from "../state/workspace";
import { AccountMenu, AppearanceControls } from "../components/AccountControls";
import { Badge, LabelPill, Pill, dateShort } from "../components/ui";
import type { Label } from "../domain/model";

export function PublicLayout() {
  useTranslation();
  const { signedIn, state, toast, actor } = useWorkspace();
  const ownRecord = state.records.find(
    (record) => record.domain === "diofteso.example",
  );
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0 });
  }, [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);
  return (
    <div className="public-site">
      <header className="public-header">
        <NavLink to="/" className="public-brand">
          <img src="/assets/logo-text.svg" alt="DiOfTeSo" />
        </NavLink>
        <nav
          className="public-desktop-nav"
          aria-label={tr("Public navigation")}
        >
          <NavLink to="/programme" className="public-programme-link">
            {tr("Programme")}
          </NavLink>
          <NavLink to="/public/registry">{tr("Registry")}</NavLink>
          <a
            href="https://github.com/diofteso"
            target="_blank"
            rel="noopener noreferrer"
            className="public-github-link"
          >
            GitHub
          </a>
        </nav>
        <div className="public-header-actions">
          <AppearanceControls />
          {signedIn ? (
            <>
              <button
                className="public-workspace-link"
                onClick={() =>
                  navigate(
                    actor.role === "admin"
                      ? "/admin"
                      : actor.role === "reviewer"
                        ? "/review"
                        : "/workspace",
                  )
                }
              >
                {tr("Workspace")}
              </button>
              <AccountMenu />
            </>
          ) : (
            <button
              className="public-sign-in"
              onClick={() => navigate("/auth")}
            >
              {tr("Đăng nhập")}
            </button>
          )}
          <button
            type="button"
            className="icon-button public-menu-toggle"
            aria-label={tr(
              menuOpen ? "Close navigation menu" : "Open navigation menu",
            )}
            aria-expanded={menuOpen}
            aria-controls="public-mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
        {menuOpen && (
          <>
            <button
              className="public-menu-scrim"
              aria-label={tr("Close navigation menu")}
              onClick={() => setMenuOpen(false)}
            />
            <nav
              id="public-mobile-navigation"
              className="public-mobile-nav"
              aria-label={tr("Public navigation")}
            >
              <NavLink to="/programme">{tr("Programme")}</NavLink>
              <NavLink to="/public/registry">{tr("Registry")}</NavLink>
              <a
                href="https://github.com/diofteso"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                GitHub
              </a>
              <NavLink to={signedIn ? "/workspace" : "/auth"}>
                {tr(signedIn ? "Workspace" : "Đăng nhập")}
              </NavLink>
            </nav>
          </>
        )}
      </header>
      <main className="public-main">
        <Outlet />
      </main>
      <footer className="public-footer">
        <NavLink to="/" className="public-brand">
          <img src="/assets/logo-text.svg" alt="DiOfTeSo" />
        </NavLink>
        <span>© 2026 Distributed Offensive Technology Solutions</span>
        <div>
          <NavLink to="/programme">{tr("Programme")}</NavLink>
          <NavLink to="/terms">{tr("Terms")}</NavLink>
          <NavLink to="/privacy">{tr("Privacy")}</NavLink>
          <a
            href="https://github.com/diofteso"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
        {ownRecord && (
          <NavLink
            className="footer-verification"
            to={`/public/record/${ownRecord.id}`}
            aria-label={tr("View DiOfTeSo's verification record")}
          >
            <Badge
              label="Verified"
              format="rectangular"
              status={ownRecord.status}
            />
          </NavLink>
        )}
      </footer>
      {toast && (
        <div role="status" className="toast public-toast">
          {tr(toast)}
        </div>
      )}
    </div>
  );
}

export function HomePage() {
  useTranslation();
  const { state, signIn, signedIn } = useWorkspace();
  const navigate = useNavigate();
  const featured = state.records[0];
  return (
    <>
      <section className="public-hero">
        <div className="public-hero-copy">
          <p className="public-kicker">
            {tr("Independent people. Public evidence.")}
          </p>
          <h1>
            {tr("Know who's behind")}
            <br />
            <span>{tr("the website.")}</span>
          </h1>
          <p className="public-hero-lead">
            {tr(
              "Check the operator, the scope and the people who reviewed it.",
            )}
          </p>
          <div className="public-hero-actions">
            <button
              className="button button-primary"
              onClick={() => navigate("/public/registry")}
            >
              {tr("Browse the registry")}
            </button>
            <button
              className="button button-secondary"
              onClick={() => navigate(signedIn ? "/cases/new" : "/auth")}
            >
              {tr("Get verified")}
            </button>
          </div>
          <button
            className="public-demo-link"
            onClick={() => {
              signIn();
              navigate("/workspace");
            }}
          >
            {tr("Explore the workspace")}
          </button>
        </div>
        <div className="public-hero-visual">
          <div className="hero-record-card">
            <div className="hero-record-top">
              <span>{tr("Verification record")}</span>
              <span className="mono">{featured.id}</span>
            </div>
            <div className="hero-record-badge">
              <Badge
                label={featured.label}
                status={featured.status}
                size={188}
                flip
              />
            </div>
            <div className="hero-record-name">
              <h2>{featured.name}</h2>
              <span>{featured.domain}</span>
            </div>
            <div className="hero-record-bottom">
              <Pill status={featured.status} />
              <button onClick={() => navigate(`/public/record/${featured.id}`)}>
                {tr("View record")} ↗
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="public-labels" aria-label={tr("Badge labels")}>
        {(
          [
            {
              label: "Verified",
              description: "Published checks and findings.",
            },
            {
              label: "Protected",
              description: "An active security support relationship.",
            },
            { label: "Collab", description: "A documented collaboration." },
          ] as { label: Label; description: string }[]
        ).map((item) => (
          <div key={item.label}>
            <Badge label={item.label} format="rectangular" />
            <p>{tr(item.description)}</p>
          </div>
        ))}
      </section>
      <section className="public-record-section">
        <div className="public-section-heading">
          <h2>{tr("Public records")}</h2>
          <NavLink to="/public/registry">{tr("View all")} ↗</NavLink>
        </div>
        <div className="public-record-list">
          {state.records.slice(0, 3).map((record) => (
            <button
              className="public-record-row"
              key={record.id}
              onClick={() => navigate(`/public/record/${record.id}`)}
            >
              <span className="public-record-name">
                <strong>{record.name}</strong>
                <small>{record.domain}</small>
              </span>
              <LabelPill label={record.label} />
              <span className="public-row-date">
                {dateShort(record.issued)}
              </span>
              <Pill status={record.status} />
              <span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </section>
      <section className="public-how">
        <div className="public-section-heading">
          <h2>{tr("How it works")}</h2>
          <NavLink to="/programme">{tr("About the programme")} ↗</NavLink>
        </div>
        <div className="public-steps">
          {[
            {
              title: "Request",
              body: "Tell us about your website and operator.",
            },
            {
              title: "Review",
              body: "A named reviewer checks the agreed criteria.",
            },
            {
              title: "Publish",
              body: "Get a public record and a linked badge.",
            },
          ].map((step, index) => (
            <div key={step.title}>
              <div className="public-step-track">
                <span className="public-step-number">0{index + 1}</span>
                <span className="public-step-connector" aria-hidden="true" />
                {index === 2 && (
                  <svg
                    className="public-step-goal"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <pattern
                        id="public-goal-checks"
                        width="6"
                        height="6"
                        patternUnits="userSpaceOnUse"
                      >
                        <path d="M0 0H3V3H0ZM3 3H6V6H3Z" fill="currentColor" />
                      </pattern>
                    </defs>
                    <path
                      d="M4 2.5V21.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M4 7C9 5 15 9 21 7V17C15 19 9 15 4 17Z"
                      fill="url(#public-goal-checks)"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
              <h3>{tr(step.title)}</h3>
              <p>{tr(step.body)}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="public-team-link">
        <div>
          <h2>{tr("Independent, together.")}</h2>
          <p>
            {tr(
              "DiOfTeSo is an independent security research and engineering collective.",
            )}
          </p>
        </div>
        <button
          className="button button-secondary"
          onClick={() => navigate(signedIn ? "/membership" : "/auth")}
        >
          {tr("Join the team")}
        </button>
      </section>
    </>
  );
}

export function ProgrammePage() {
  useTranslation();
  const navigate = useNavigate();
  return (
    <div className="programme-page">
      <h1>{tr("The verification programme.")}</h1>
      <p className="programme-lead">
        {tr("Free community verification. A defined scope. A public record.")}
      </p>
      <div className="programme-label-list">
        {(
          [
            {
              label: "Verified",
              title: "Checks you can look up.",
              body: "A record of operator information, domain control and the checks completed within the published scope.",
            },
            {
              label: "Protected",
              title: "Support with a defined scope.",
              body: "An active security support relationship, with responsible people and the services covered.",
            },
            {
              label: "Collab",
              title: "Work done together.",
              body: "A documented collaboration, with participating people and their contributions.",
            },
          ] as { label: Label; title: string; body: string }[]
        ).map((item) => (
          <section key={item.label}>
            <Badge label={item.label} size={118} flip />
            <div>
              <span>{item.label}</span>
              <h2>{tr(item.title)}</h2>
              <p>{tr(item.body)}</p>
            </div>
          </section>
        ))}
      </div>
      <section className="programme-faq">
        <h2>{tr("Assessment criteria")}</h2>
        <p>
          {tr(
            "Best-effort community review. No guaranteed deadline. Priority never changes the criteria.",
          )}
        </p>
        {criteriaDefinitions.map((item) => (
          <details key={item.key}>
            <summary>{tr(item.title)}</summary>
            <p>{tr(item.detail)}</p>
          </details>
        ))}
      </section>
      <RoleMatrix />
      <div className="programme-actions">
        <button className="text-link" onClick={() => navigate("/reviewers")}>
          {tr("Reviewers")}
        </button>
        <button className="text-link" onClick={() => navigate("/transparency")}>
          {tr("Programme transparency")}
        </button>
      </div>
      <section className="programme-faq">
        <h2>{tr("A few things to know")}</h2>
        {[
          [
            "Is verification free?",
            "The community route is free. Requests are reviewed as team capacity allows.",
          ],
          [
            "What does a badge confirm?",
            "Only the checks or relationship described in its public record. It is not a guarantee of universal legality or security.",
          ],
          [
            "Can a record change?",
            "Yes. Findings can be corrected, reassessed, suspended or withdrawn. The live record shows the current status.",
          ],
          [
            "Which badge format should I use?",
            "Rectangular and shield formats represent the same record. Choose the one that fits your website.",
          ],
        ].map(([title, body]) => (
          <details key={title}>
            <summary>{tr(title)}</summary>
            <p>{tr(body)}</p>
          </details>
        ))}
      </section>
      <div className="programme-actions">
        <button
          className="button button-primary"
          onClick={() => navigate("/public/registry")}
        >
          {tr("Browse the registry")}
        </button>
        <button
          className="button button-secondary"
          onClick={() => navigate("/auth")}
        >
          {tr("Get started")}
        </button>
      </div>
    </div>
  );
}

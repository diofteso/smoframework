import { useState } from "react";
import {
  Navigate,
  NavLink,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { useTranslation } from "react-i18next";
import { tr } from "../i18n";
import { BrandMark, Markdown, Modal } from "../components/ui";
import { policyContent } from "../content/policies";
import {
  POLICY_VERSION,
  safeWorkspaceDestination,
  type PolicyDocument,
} from "../domain/consent";
import { useConsent } from "../state/consent";
import { useWorkspace } from "../state/workspace";

export function PolicyPage({ document }: { document: PolicyDocument }) {
  const { i18n } = useTranslation();
  return (
    <article className="policy-page">
      <h1>
        {tr(document === "terms" ? "Terms of service" : "Privacy & security")}
      </h1>
      <p className="policy-version">
        {tr("Draft for the prototype")} · {POLICY_VERSION}
      </p>
      <Markdown>
        {policyContent[i18n.language === "vi" ? "vi" : "en"][document]}
      </Markdown>
      <NavLink
        className="text-link"
        to={document === "terms" ? "/privacy" : "/terms"}
      >
        {tr(document === "terms" ? "Privacy & security" : "Terms of service")}
      </NavLink>
    </article>
  );
}

export function ConsentPage() {
  const { i18n } = useTranslation();
  const { signedIn, signOut } = useWorkspace();
  const { accepted, accept } = useConsent();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [document, setDocument] = useState<PolicyDocument>("terms");
  const [reviewed, setReviewed] = useState<PolicyDocument[]>(["terms"]);
  const [agreed, setAgreed] = useState(false);
  const ready = reviewed.includes("terms") && reviewed.includes("privacy");
  const cancel = () => {
    signOut();
    navigate(
      `/auth?next=${encodeURIComponent(safeWorkspaceDestination(params.get("next")))}`,
      { replace: true },
    );
  };
  if (!signedIn)
    return (
      <Navigate
        to={`/auth?next=${encodeURIComponent(safeWorkspaceDestination(params.get("next")))}`}
        replace
      />
    );
  if (accepted)
    return (
      <Navigate to={safeWorkspaceDestination(params.get("next"))} replace />
    );
  return (
    <div className="consent-stage">
      <BrandMark className="consent-stage-mark" />
      <Modal title={tr("Before you continue")} onClose={cancel} wide>
        <div className="policy-consent">
          <p className="modal-copy">
            {tr("Review both documents before using your account.")}
          </p>
          <div
            className="policy-tabs"
            role="tablist"
            aria-label={tr("Account policies")}
          >
            {(["terms", "privacy"] as const).map((id) => (
              <button
                type="button"
                role="tab"
                id={`policy-tab-${id}`}
                aria-selected={document === id}
                aria-controls="policy-document"
                key={id}
                onClick={() => {
                  setDocument(id);
                  setReviewed((previous) =>
                    previous.includes(id) ? previous : [...previous, id],
                  );
                }}
              >
                {tr(id === "terms" ? "Terms of service" : "Privacy & security")}
              </button>
            ))}
          </div>
          <div
            className="policy-document"
            role="tabpanel"
            id="policy-document"
            aria-labelledby={`policy-tab-${document}`}
            tabIndex={0}
            key={document}
          >
            <Markdown>
              {policyContent[i18n.language === "vi" ? "vi" : "en"][document]}
            </Markdown>
          </div>
          <p className="policy-review-help">
            {ready
              ? tr("Draft policies for this prototype.")
              : tr("Open both documents to enable agreement.")}
          </p>
          <label className="checkbox-row policy-agreement">
            <input
              type="checkbox"
              checked={agreed}
              disabled={!ready}
              onChange={(event) => setAgreed(event.target.checked)}
            />
            <span>
              {tr(
                "I have read and agree to the Terms of service and Privacy & security policy.",
              )}
            </span>
          </label>
          <div className="modal-actions">
            <button
              type="button"
              className="button button-secondary"
              onClick={cancel}
            >
              {tr("Not now")}
            </button>
            <button
              type="button"
              className="button button-primary"
              disabled={!ready || !agreed}
              onClick={() => accept(reviewed, agreed, i18n.language)}
            >
              {tr("Agree and continue")}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

import { TEXT_LIMITS } from "../domain/limits";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { tr } from "../i18n";
import { Modal } from "./ui";
import { useWorkspace } from "../state/workspace";
import { useConsent } from "../state/consent";

export function DeleteAccountSection() {
  const { i18n } = useTranslation();
  const { actor, state, signOut, notify } = useWorkspace();
  const { beginRegistration: clearConsent } = useConsent();
  const navigate = useNavigate();
  const [step, setStep] = useState<"warning" | "confirm" | null>(null);
  const [confirmation, setConfirmation] = useState("");
  const phrase = i18n.language === "vi" ? "tôi đồng ý" : "I agree";
  useEffect(() => setConfirmation(""), [i18n.language]);
  const close = () => {
    setStep(null);
    setConfirmation("");
  };
  const simulateDeletion = () => {
    if (step !== "confirm" || confirmation !== phrase) return;
    clearConsent();
    signOut();
    notify(tr("Account deletion simulated."));
    navigate("/", { replace: true });
  };
  return (
    <>
      <section className="panel delete-account-section">
        <div>
          <h2>{tr("Delete account")}</h2>
          <p>{tr("Two confirmations are required before continuing.")}</p>
        </div>
        <button
          type="button"
          className="button button-danger-outline"
          onClick={() => setStep("warning")}
        >
          {tr("Delete account")}
        </button>
      </section>
      {step && (
        <Modal
          key={step}
          title={tr(
            step === "warning"
              ? "Delete your account?"
              : "Confirm account deletion",
          )}
          onClose={close}
        >
          <p className="deletion-identity">
            <strong>{actor.name}</strong>
            <span>@{state.profiles[actor.id]?.username || actor.id}</span>
          </p>
          {step === "warning" ? (
            <>
              <p className="modal-copy">
                {tr(
                  "Check that this is the account you want to remove. You will be asked to confirm once more.",
                )}
              </p>
              <div className="modal-actions">
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={close}
                >
                  {tr("Hủy")}
                </button>
                <button
                  type="button"
                  className="button button-danger-outline"
                  onClick={() => {
                    setConfirmation("");
                    setStep("confirm");
                  }}
                >
                  {tr("Continue")}
                </button>
              </div>
            </>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                simulateDeletion();
              }}
            >
              <p className="modal-copy">
                {tr(
                  "Preview only: this signs you out and clears your local policy consent. Sample case data are preserved; no server account is deleted.",
                )}
              </p>
              <label className="deletion-confirmation-label">
                {tr("Type {{phrase}} to confirm.", { phrase })}
                <input
                  maxLength={TEXT_LIMITS.confirmation}
                  value={confirmation}
                  onChange={(event) => setConfirmation(event.target.value)}
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  aria-label={tr("Account deletion confirmation")}
                />
              </label>
              <div className="modal-actions">
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={close}
                >
                  {tr("Hủy")}
                </button>
                <button
                  type="submit"
                  className="button button-danger"
                  disabled={confirmation !== phrase}
                >
                  {tr("Delete account")}
                </button>
              </div>
            </form>
          )}
        </Modal>
      )}
    </>
  );
}

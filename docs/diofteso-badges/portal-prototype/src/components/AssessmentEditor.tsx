import { MarkdownEditor } from "./MarkdownEditor";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { tr } from "../i18n";
import { useWorkspace } from "../state/workspace";
import {
  canReviewCase,
  canIssueRecord,
  type Case,
  type PublicRecord,
} from "../domain/model";
import { TEXT_LIMITS } from "../domain/limits";
import { dateTime } from "./ui";

export function AssessmentEditor({
  item,
  record,
}: {
  item: Case;
  record?: PublicRecord;
}) {
  useTranslation();
  const { actor, run } = useWorkspace();
  const [body, setBody] = useState(item.assessmentDraft?.body || "");
  const [revision, setRevision] = useState(item.assessmentDraft?.revision || 0);
  useEffect(() => {
    setBody(item.assessmentDraft?.body || "");
    setRevision(item.assessmentDraft?.revision || 0);
  }, [item.id, actor.id, actor.role]);
  if (!canReviewCase(item, actor)) return null;
  const draft = item.assessmentDraft;
  const stale = revision !== (draft?.revision || 0);
  const changed = body !== (draft?.body || "");
  const reload = () => {
    setBody(draft?.body || "");
    setRevision(draft?.revision || 0);
  };
  return (
    <section className="panel assessment-editor">
      <div className="panel-heading">
        <div>
          <h2>{tr("Reviewer's assessment")}</h2>
          <p>{tr("Draft stays private until you publish it.")}</p>
        </div>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (
            !stale &&
            run({ type: "assessment-save", id: item.id, revision, body })
          )
            setRevision(revision + 1);
        }}
      >
        <MarkdownEditor
          key={`${item.id}:${actor.id}`}
          value={body}
          onChange={setBody}
          label={tr("Assessment Markdown")}
          maxLength={TEXT_LIMITS.assessment}
          rows={12}
          placeholder={tr(
            "Describe the checks, evidence, findings and limits of this assessment.",
          )}
        />
        <div className="assessment-editor-meta">
          {draft && (
            <span>
              {tr("Draft saved")} {dateTime(draft.updated)}
            </span>
          )}
          {!record && <span>{tr("Approve the case before publishing.")}</span>}
        </div>
        {stale && (
          <p role="alert" className="form-error">
            {tr("The assessment draft changed. Reload it before saving.")}
          </p>
        )}
        <div className="form-actions">
          {(stale || changed) && (
            <button
              type="button"
              className="button button-secondary"
              onClick={reload}
            >
              {tr("Reload saved draft")}
            </button>
          )}
          <button
            type="submit"
            className="button button-secondary"
            disabled={
              stale ||
              !body.trim() ||
              !changed ||
              body.length > TEXT_LIMITS.assessment
            }
          >
            {tr("Save draft")}
          </button>
          <button
            type="button"
            className="button button-primary"
            disabled={
              stale ||
              changed ||
              !record ||
              !canIssueRecord(item, actor) ||
              !draft ||
              draft.publishedRevision === draft.revision
            }
            onClick={() =>
              run({ type: "assessment-publish", id: item.id, revision })
            }
          >
            {tr("Publish assessment")}
          </button>
        </div>
      </form>
    </section>
  );
}

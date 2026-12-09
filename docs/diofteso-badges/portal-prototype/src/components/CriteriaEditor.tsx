import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { tr } from "../i18n";
import type { Case } from "../domain/model";
import type { CriterionStatus } from "../domain/programme-types";
import {
  criteriaDefinitions,
  emptyCriteria,
  CRITERIA_VERSION,
} from "../domain/programme";
import { useWorkspace } from "../state/workspace";
import { TextCounter } from "./ui";
export function CriteriaEditor({ item }: { item: Case }) {
  useTranslation();
  const { run } = useWorkspace();
  const [rows, setRows] = useState(item.criteria || emptyCriteria());
  const [revision, setRevision] = useState(item.revision);
  useEffect(() => {
    setRows(item.criteria || emptyCriteria());
    setRevision(item.revision);
  }, [item.id]);
  const stale = revision !== item.revision;
  function reload() {
    setRows(item.criteria || emptyCriteria());
    setRevision(item.revision);
  }
  return (
    <section className="panel criteria-editor">
      <div className="panel-heading">
        <div>
          <h2>{tr("Assessment criteria")}</h2>
          <p>{CRITERIA_VERSION}</p>
        </div>
        <button type="button" className="text-link" onClick={reload}>
          {tr("Reload saved draft")}
        </button>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (
            run({ type: "criteria-save", id: item.id, revision, results: rows })
          )
            setRevision(revision + 1);
        }}
      >
        <p className="field-help">
          {tr(
            "Evidence stays private. Only the public note is published. Checks in this prototype are simulated.",
          )}
        </p>
        {criteriaDefinitions.map((definition, index) => (
          <fieldset className="criterion-edit" key={definition.key}>
            <legend>{tr(definition.title)}</legend>
            <p>{tr(definition.detail)}</p>
            <label>
              {tr("Result")}
              <select
                aria-label={`${tr(definition.title)} - ${tr("Result")}`}
                value={rows[index].status}
                onChange={(event) =>
                  setRows(
                    rows.map((row, i) =>
                      i === index
                        ? {
                            ...row,
                            status: event.target.value as CriterionStatus,
                          }
                        : row,
                    ),
                  )
                }
              >
                {[
                  "not-tested",
                  "pass",
                  "fail",
                  ...(definition.optional ? ["not-applicable"] : []),
                ].map((value) => (
                  <option key={value} value={value}>
                    {tr(value)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {tr("Private evidence")}
              <textarea
                aria-label={`${tr(definition.title)} - ${tr("Private evidence")}`}
                rows={2}
                maxLength={1000}
                value={rows[index].evidence}
                onChange={(event) =>
                  setRows(
                    rows.map((row, i) =>
                      i === index
                        ? { ...row, evidence: event.target.value }
                        : row,
                    ),
                  )
                }
              />
              <TextCounter value={rows[index].evidence} max={1000} />
            </label>
            <label>
              {tr("Public note")}
              <textarea
                aria-label={`${tr(definition.title)} - ${tr("Public note")}`}
                rows={2}
                maxLength={1000}
                value={rows[index].publicNote}
                onChange={(event) =>
                  setRows(
                    rows.map((row, i) =>
                      i === index
                        ? { ...row, publicNote: event.target.value }
                        : row,
                    ),
                  )
                }
              />
              <TextCounter value={rows[index].publicNote} max={1000} />
            </label>
          </fieldset>
        ))}
        {stale && (
          <p className="form-error">
            {tr("The case changed. Reload before saving.")}
          </p>
        )}
        <div className="form-actions">
          <button
            className="button button-primary"
            type="submit"
            disabled={stale}
          >
            {tr("Save criterion results")}
          </button>
        </div>
      </form>
    </section>
  );
}

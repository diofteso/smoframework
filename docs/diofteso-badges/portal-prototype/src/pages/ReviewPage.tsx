import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { RoleMatrix } from "./ProgrammePages";
import { tr } from "../i18n";
import { useWorkspace } from "../state/workspace";
import { reviewCases } from "../domain/portals";
import { CaseTable, PageHeading } from "../components/ui";

export default function ReviewPage() {
  useTranslation();
  const { state, actor } = useWorkspace();
  const navigate = useNavigate();
  const assigned = reviewCases(state.cases, actor, "assigned");
  const sections = [
    { view: "queue" as const, title: "New requests" },
    { view: "assigned" as const, title: "Assigned to me" },
    { view: "collaboration" as const, title: "Collaborations" },
    { view: "completed" as const, title: "Completed reviews" },
  ];
  return (
    <>
      <PageHeading title={tr("Reviewer workspace")}>
        <button
          className="button button-primary"
          onClick={() => navigate("/review/queue")}
        >
          {tr("Browse new requests")}
        </button>
      </PageHeading>
      <p className="programme-demo-note">
        {tr(actor.reviewLevel || "reviewer")}
      </p>
      <div className="portal-summary-grid">
        {sections.map((section) => (
          <button
            key={section.view}
            className="panel portal-summary-card"
            onClick={() => navigate(`/review/${section.view}`)}
          >
            <span>{tr(section.title)}</span>
            <strong>
              {reviewCases(state.cases, actor, section.view).length}
            </strong>
          </button>
        ))}
      </div>
      <section className="panel">
        <div className="panel-heading">
          <h2>{tr("Assigned to me")}</h2>
          <button
            className="text-link"
            onClick={() => navigate("/review/assigned")}
          >
            {tr("Xem tất cả")}
          </button>
        </div>
        <CaseTable
          items={assigned.slice(0, 4)}
          queue
          caseBasePath="/review/cases"
        />
      </section>
      <RoleMatrix />
    </>
  );
}

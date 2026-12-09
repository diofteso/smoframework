import type { Workspace } from "./model";
/** Deliberately select public fields. Never serialise the workspace or private case. */
export function publicSnapshot(state: Workspace, capturedAt: string) {
  return {
    capturedAt,
    records: state.records.map((record) => ({
      id: record.id,
      caseId: record.caseId,
      name: record.name,
      domain: record.domain,
      label: record.label,
      status: record.status,
      reviewer: record.reviewer,
      issued: record.issued,
      updated: record.updated,
      statusUpdated: record.statusUpdated,
      criteriaVersion: record.criteriaVersion,
      criteria: record.criteria?.map((row) => ({
        key: row.key,
        status: row.status,
        summary: row.summary,
      })),
      assessment: record.assessment
        ? {
            body: record.assessment.body,
            author: record.assessment.author,
            updated: record.assessment.updated,
          }
        : undefined,
    })),
  };
}

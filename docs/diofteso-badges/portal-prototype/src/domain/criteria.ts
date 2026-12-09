import type { CriterionResult } from "./programme-types";
export const CRITERIA_VERSION = "community-0.1";
export const criteriaDefinitions = [
  {
    key: "domain",
    title: "Domain control",
    detail:
      "A current DNS or website challenge establishes control, not legal ownership.",
    optional: false,
  },
  {
    key: "operator",
    title: "Accountable operator",
    detail: "Confirm a responsible operator and a working contact channel.",
    optional: false,
  },
  {
    key: "transparency",
    title: "Service transparency",
    detail:
      "Purpose, material terms, contact and privacy information match the service.",
    optional: false,
  },
  {
    key: "security",
    title: "Baseline security",
    detail:
      "Record authorised transport, access and data-handling checks with their limits.",
    optional: false,
  },
  {
    key: "craft",
    title: "Functional craftsmanship",
    detail: "Core flows work, layouts adapt, and controls remain usable.",
    optional: false,
  },
  {
    key: "authenticity",
    title: "Authenticity and usefulness",
    detail:
      "Reject deception, plagiarism and empty or broken functions. AI assistance alone is not a failure.",
    optional: false,
  },
  {
    key: "accounts",
    title: "Account access isolation",
    detail:
      "Where accounts exist, check session, recovery and cross-account access within authorisation.",
    optional: true,
  },
] as const;
export function emptyCriteria(): CriterionResult[] {
  return criteriaDefinitions.map((item) => ({
    key: item.key,
    status: "not-tested",
    evidence: "",
    publicNote: "",
  }));
}
export function criteriaReady(results?: CriterionResult[]) {
  return Boolean(
    results &&
    criteriaDefinitions.every((definition) => {
      const result = results.find((row) => row.key === definition.key);
      return (
        result &&
        result.evidence.trim().length >= 15 &&
        (result.status === "pass" ||
          (definition.optional && result.status === "not-applicable"))
      );
    }),
  );
}

export type ReviewLevel = "contributor" | "reviewer" | "lead";
export type CriterionStatus = "not-tested" | "pass" | "fail" | "not-applicable";
export type CriterionResult = {
  key: string;
  status: CriterionStatus;
  evidence: string;
  publicNote: string;
};
export type DiscrepancyReport = {
  id: string;
  recordId: string;
  caseId: string;
  reporter: string;
  body: string;
  status: "received" | "reviewing" | "resolved" | "dismissed";
  response: string;
  created: string;
  updated: string;
  revision: number;
};
export type BoostOrder = {
  id: string;
  caseId: string;
  buyer: string;
  amountMinor: number;
  currency: "USD";
  reviewerMinor: number;
  platformMinor: number;
  payment: "paid" | "refunded";
  payout: "pending" | "eligible" | "paid" | "void";
  reviewer?: string;
  created: string;
  completed?: string;
  settlementId?: string;
  source: "simulation";
};
export type Settlement = {
  id: string;
  month: string;
  orders: string[];
  totalMinor: number;
  created: string;
};
export type ProgrammeState = {
  reports: DiscrepancyReport[];
  boosts: BoostOrder[];
  settlements: Settlement[];
  members: Record<string, { active: boolean; level: ReviewLevel }>;
  financeRevision: number;
};
export function createProgrammeState(): ProgrammeState {
  return {
    reports: [],
    boosts: [],
    settlements: [],
    financeRevision: 0,
    members: {
      canh: { active: true, level: "lead" },
      minh: { active: true, level: "reviewer" },
      linh: { active: true, level: "contributor" },
    },
  };
}
export type ProgrammeCommand =
  | {
      type: "criteria-save";
      id: string;
      revision: number;
      results: CriterionResult[];
    }
  | { type: "report-create"; recordId: string; body: string }
  | {
      type: "report-handle";
      id: string;
      revision: number;
      status: DiscrepancyReport["status"];
      response: string;
    }
  | { type: "boost-demo-purchase"; id: string }
  | { type: "boost-complete"; id: string }
  | { type: "boost-refund"; id: string }
  | { type: "settle-month"; month: string; revision: number }
  | { type: "reviewer-access"; id: string; active: boolean; level: ReviewLevel }
  | { type: "request-signoff"; id: string; revision: number };

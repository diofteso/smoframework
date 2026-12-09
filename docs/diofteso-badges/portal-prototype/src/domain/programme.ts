import {
  canReviewCase,
  type Actor,
  type Case,
  type Command,
  type Workspace,
} from "./model";
import {
  createProgrammeState,
  type DiscrepancyReport,
} from "./programme-types";
import {
  criteriaDefinitions,
  criteriaReady,
  CRITERIA_VERSION,
} from "./criteria";
export {
  criteriaDefinitions,
  criteriaReady,
  CRITERIA_VERSION,
  emptyCriteria,
} from "./criteria";
export function programmeOf(state: Workspace) {
  return state.programme || createProgrammeState();
}
export function mayHandleReport(
  state: Workspace,
  report: DiscrepancyReport,
  actor: Actor,
) {
  const item = state.cases.find((row) => row.id === report.caseId);
  return (
    actor.role === "admin" ||
    (actor.role === "reviewer" && item?.owner === actor.id)
  );
}
export function visibleReports(state: Workspace, actor: Actor, staff: boolean) {
  return programmeOf(state).reports.filter((report) =>
    staff
      ? mayHandleReport(state, report, actor)
      : report.reporter === actor.id,
  );
}
export function priorityCases(items: Case[], state: Workspace) {
  const paid = new Set(
    programmeOf(state)
      .boosts.filter((row) => row.payment === "paid")
      .map((row) => row.caseId),
  );
  return [...items].sort(
    (a, b) =>
      Number(paid.has(b.id)) - Number(paid.has(a.id)) ||
      a.created.localeCompare(b.created),
  );
}
type Result = { ok: boolean; notice: string };
export function programmeTransition(
  state: Workspace,
  command: Command,
  actor: Actor,
  now: string,
  event: (text: string, caseId?: string) => void,
): Result | null {
  const p = (state.programme ||= createProgrammeState());
  const ok = (notice: string): Result => ({ ok: true, notice });
  const no = (notice: string): Result => ({ ok: false, notice });
  const uid = (prefix: string) => `${prefix}-${crypto.randomUUID()}`;
  if (command.type === "criteria-save") {
    const item = state.cases.find((row) => row.id === command.id);
    if (!item || !canReviewCase(item, actor))
      return no("You cannot assess this case.");
    if (item.revision !== command.revision)
      return no("The case changed. Reload before saving.");
    if (
      command.results.length !== criteriaDefinitions.length ||
      new Set(command.results.map((row) => row.key)).size !==
        criteriaDefinitions.length ||
      command.results.some(
        (row) =>
          !criteriaDefinitions.some((def) => def.key === row.key) ||
          !["not-tested", "pass", "fail", "not-applicable"].includes(
            row.status,
          ) ||
          row.evidence.length > 1000 ||
          row.publicNote.length > 1000,
      )
    )
      return no("Check the criterion results and text limits.");
    item.criteria = command.results;
    item.criteriaVersion = CRITERIA_VERSION;
    if (item.owner === actor.id) item.signoffRequested = false;
    item.revision++;
    item.updated = now;
    event("saved criterion results", item.id);
    return ok("Criterion results saved.");
  }
  if (command.type === "request-signoff") {
    const item = state.cases.find((row) => row.id === command.id);
    if (
      !item ||
      !canReviewCase(item, actor) ||
      item.revision !== command.revision ||
      !criteriaReady(item.criteria) ||
      ["approved", "rejected"].includes(item.status)
    )
      return no("Complete the assessment before requesting sign-off.");
    item.signoffRequested = true;
    item.revision++;
    event("requested lead sign-off", item.id);
    return ok("Sent for lead sign-off.");
  }
  if (command.type === "report-create") {
    const record = state.records.find((row) => row.id === command.recordId);
    if (
      !record ||
      command.body.trim().length < 15 ||
      command.body.length > 5000
    )
      return no("Check the report content.");
    const duplicate = p.reports.find(
      (row) =>
        row.recordId === record.id &&
        row.reporter === actor.id &&
        ["received", "reviewing"].includes(row.status),
    );
    if (duplicate) return ok("An open report already exists in My reports.");
    const recent = p.reports.filter(
      (row) =>
        row.reporter === actor.id &&
        Date.parse(now) - Date.parse(row.created) < 86400000,
    );
    if (
      recent.length >= 3 ||
      recent.some((row) => Date.parse(now) - Date.parse(row.created) < 60000)
    )
      return no("Report limit reached. Try again later.");
    const report: DiscrepancyReport = {
      id: uid("REP"),
      recordId: record.id,
      caseId: record.caseId,
      reporter: actor.id,
      body: command.body.trim(),
      status: "received",
      response: "",
      created: now,
      updated: now,
      revision: 1,
    };
    p.reports.unshift(report);
    const item = state.cases.find((row) => row.id === record.caseId);
    item?.messages.push({
      id: uid("MSG"),
      author: "DiOfTeSo",
      initials: "D",
      body: "A discrepancy report was received. The assigned reviewer will assess it separately.",
      time: now,
      reportId: report.id,
    });
    state.notifications.unshift({
      id: uid("N"),
      title: "New discrepancy report",
      detail: "A report is awaiting private review.",
      caseId: record.caseId,
      read: false,
    });
    event("received a discrepancy report", record.caseId);
    return ok("Report received. Follow its status in My reports.");
  }
  if (command.type === "report-handle") {
    const report = p.reports.find((row) => row.id === command.id);
    if (!report || !mayHandleReport(state, report, actor))
      return no("You cannot handle this report.");
    if (
      report.revision !== command.revision ||
      !["received", "reviewing", "resolved", "dismissed"].includes(
        command.status,
      ) ||
      command.response.length > 2000
    )
      return no("The report changed or its response exceeds the limit.");
    if (
      ["resolved", "dismissed"].includes(command.status) &&
      command.response.trim().length < 15
    )
      return no("Explain the outcome before closing the report.");
    report.status = command.status;
    report.response = command.response.trim();
    report.revision++;
    report.updated = now;
    if (report.response)
      state.cases
        .find((row) => row.id === report.caseId)
        ?.messages.push({
          id: uid("MSG"),
          author: actor.name,
          initials: actor.initials,
          body: `Report update: ${report.response}`,
          time: now,
          reportId: report.id,
        });
    event("updated a discrepancy report", report.caseId);
    return ok("Report updated.");
  }
  if (command.type === "boost-demo-purchase") {
    const item = state.cases.find((row) => row.id === command.id);
    if (
      !item ||
      item.applicant !== actor.id ||
      item.owner ||
      item.status !== "pending"
    )
      return no("Only an unassigned request you own can be boosted.");
    if (
      p.boosts.some((row) => row.caseId === item.id && row.payment === "paid")
    )
      return no("This request already has priority.");
    p.boosts.unshift({
      id: uid("DEMO"),
      caseId: item.id,
      buyer: actor.id,
      amountMinor: 1500,
      currency: "USD",
      reviewerMinor: 1050,
      platformMinor: 450,
      payment: "paid",
      payout: "pending",
      created: now,
      source: "simulation",
    });
    p.financeRevision++;
    event("simulated a priority review purchase", item.id);
    return ok("Priority simulated. No payment was taken.");
  }
  if (command.type === "boost-complete") {
    const order = p.boosts.find((row) => row.id === command.id);
    const item = state.cases.find((row) => row.id === order?.caseId);
    if (
      !order ||
      !item ||
      (actor.role !== "admin" &&
        (actor.role !== "reviewer" || item.owner !== actor.id))
    )
      return no("You cannot complete this review payment.");
    if (
      order.payment !== "paid" ||
      order.payout !== "pending" ||
      !item.owner ||
      !["approved", "rejected"].includes(item.status) ||
      (item.assessmentDraft?.body.trim().length || 0) < 30
    )
      return no("Finish and document the review before marking it payable.");
    order.reviewer = item.owner;
    order.completed = now;
    order.payout = "eligible";
    p.financeRevision++;
    event("completed a simulated priority review", item.id);
    return ok("Review added to the monthly statement.");
  }
  if (command.type === "boost-refund") {
    if (actor.role !== "admin")
      return no("Only administrators can record refunds.");
    const order = p.boosts.find((row) => row.id === command.id);
    if (!order || order.payment !== "paid" || order.payout === "paid")
      return no(
        "A settled payout needs a correction, not an overwritten refund.",
      );
    order.payment = "refunded";
    order.payout = "void";
    p.financeRevision++;
    event("simulated a refund", order.caseId);
    return ok("Refund simulated. No money was moved.");
  }
  if (command.type === "settle-month") {
    if (
      actor.role !== "admin" ||
      command.revision !== p.financeRevision ||
      !/^\d{4}-(0[1-9]|1[0-2])$/.test(command.month)
    )
      return no("The statement changed or you lack permission.");
    const orders = p.boosts.filter(
      (row) =>
        row.payment === "paid" &&
        row.payout === "eligible" &&
        row.completed?.startsWith(command.month),
    );
    if (!orders.length) return no("No eligible reviews for this month.");
    const settlement = {
      id: uid("SET"),
      month: command.month,
      orders: orders.map((row) => row.id),
      totalMinor: orders.reduce((sum, row) => sum + row.reviewerMinor, 0),
      created: now,
    };
    p.settlements.unshift(settlement);
    for (const order of orders) {
      order.payout = "paid";
      order.settlementId = settlement.id;
    }
    p.financeRevision++;
    event("closed a simulated monthly statement");
    return ok("Statement closed in the simulation. No payout was sent.");
  }
  if (command.type === "reviewer-access") {
    if (
      actor.role !== "admin" ||
      !p.members[command.id] ||
      !["contributor", "reviewer", "lead"].includes(command.level)
    )
      return no("You cannot change this reviewer access.");
    p.members[command.id] = { active: command.active, level: command.level };
    event("updated reviewer access");
    return ok("Reviewer access updated in the simulation.");
  }
  return null;
}

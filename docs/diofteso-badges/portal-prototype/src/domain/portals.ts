import { canViewCase, type Actor, type Case } from "./model";
export type Portal = "personal" | "review" | "admin";
export type ReviewView =
  "queue" | "assigned" | "completed" | "collaboration" | "signoff";
export function portalForPath(path: string): Portal {
  return /^\/admin(?:\/|$)/.test(path)
    ? "admin"
    : /^\/review(?:\/|$)/.test(path) || path === "/queue"
      ? "review"
      : "personal";
}
export function canEnterPortal(portal: Portal, actor: Actor) {
  return (
    portal === "personal" ||
    (portal === "review" && actor.role !== "applicant") ||
    (portal === "admin" && actor.role === "admin")
  );
}
export function portalHome(portal: Portal) {
  return portal === "personal"
    ? "/workspace"
    : portal === "review"
      ? "/review"
      : "/admin";
}
export function portalResource(
  path: string,
  resource: "cases" | "record" | "registry",
) {
  const portal = portalForPath(path);
  return `${portal === "personal" ? "" : `/${portal}`}/${resource}`;
}
export function reviewCases(cases: Case[], actor: Actor, view: ReviewView) {
  if (!canEnterPortal("review", actor)) return [];
  return cases.filter((item) => {
    if (!canViewCase(item, actor)) return false;
    const final = item.status === "approved" || item.status === "rejected";
    if (view === "signoff")
      return Boolean(
        item.signoffRequested &&
        !final &&
        (actor.role === "admin" || actor.reviewLevel === "lead"),
      );
    if (view === "queue") return item.status === "pending" && !item.owner;
    if (view === "completed") return item.owner === actor.id && final;
    if (view === "collaboration")
      return item.owner !== actor.id && item.collaboration && !final;
    return item.owner === actor.id && !final;
  });
}
export function casesInPortal(cases: Case[], actor: Actor, portal: Portal) {
  if (!canEnterPortal(portal, actor)) return [];
  return cases.filter((item) =>
    portal === "personal"
      ? item.applicant === actor.id
      : canViewCase(item, actor),
  );
}

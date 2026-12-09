export const POLICY_VERSION = "2026-12-08.1";
export type PolicyDocument = "terms" | "privacy";
export type ConsentReceipt = {
  accountId: string;
  version: string;
  language: "en" | "vi";
  acceptedAt: string;
};

export function hasCurrentConsent(receipt: unknown, accountId: string) {
  if (!receipt || typeof receipt !== "object") return false;
  const value = receipt as Partial<ConsentReceipt>;
  return (
    value.accountId === accountId &&
    value.version === POLICY_VERSION &&
    (value.language === "en" || value.language === "vi") &&
    typeof value.acceptedAt === "string" &&
    Number.isFinite(Date.parse(value.acceptedAt))
  );
}

export function createConsentReceipt(
  accountId: string,
  reviewed: PolicyDocument[],
  agreed: boolean,
  language: string,
  now = new Date().toISOString(),
): ConsentReceipt | null {
  if (
    !accountId ||
    !agreed ||
    !reviewed.includes("terms") ||
    !reviewed.includes("privacy") ||
    !Number.isFinite(Date.parse(now))
  )
    return null;
  return {
    accountId,
    version: POLICY_VERSION,
    language: language === "vi" ? "vi" : "en",
    acceptedAt: now,
  };
}

export function safeWorkspaceDestination(value: string | null) {
  if (
    !value ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    /[\\\u0000-\u0020]/.test(value)
  )
    return "/workspace";
  try {
    const url = new URL(value, "https://preview.invalid");
    if (url.origin !== "https://preview.invalid" || url.hash)
      return "/workspace";
    if (/^\/public\/record\/DOTS-VP-\d{4}-\d{4,}$/.test(url.pathname))
      return url.search === "?report=1"
        ? `${url.pathname}?report=1`
        : "/workspace";
    if (
      /^\/(?:review(?:\/(?:queue|assigned|completed|collaboration|signoff|reports|earnings|registry|cases\/CASE-\d+|record\/DOTS-VP-\d{4}-\d{4,}))?|admin(?:\/(?:records|cases(?:\/CASE-\d+)?|members|reports|finance|reviewers|export|audit|record\/DOTS-VP-\d{4}-\d{4,}))?)$/.test(
        url.pathname,
      )
    )
      return url.search ? "/workspace" : url.pathname;
    if (
      !/^\/(workspace|reports|billing|cases(?:\/(?:new|CASE-\d+))?|queue|registry|record\/DOTS-VP-\d{4}-\d{4,}|membership|security|profile(?:\/edit)?|admin)$/.test(
        url.pathname,
      )
    )
      return "/workspace";
    return `${url.pathname}${url.search}`;
  } catch {
    return "/workspace";
  }
}

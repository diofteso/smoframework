import { StaticRouter } from "react-router-dom";
import { emptyCriteria } from "../src/domain/criteria";
import {
  portalForPath,
  canEnterPortal,
  portalResource,
  reviewCases,
  casesInPortal,
} from "../src/domain/portals";
import { previewActorIndex, previewLanding } from "../src/domain/preview";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { unzipSync, strFromU8 } from "fflate";
import {
  badgeEmbedding,
  escapeAttribute,
  integrationFiles,
  integrationZip,
  type EmbedOptions,
} from "../src/domain/embed";
import { renderToStaticMarkup } from "react-dom/server";
import {
  seedWorkspace,
  withProgrammeExample,
  canViewCase,
  type Actor,
} from "../src/domain/model";
import { transition } from "../src/domain/transition";
import { Markdown } from "../src/components/ui";
import i18n, { tr } from "../src/i18n";
import {
  POLICY_VERSION,
  createConsentReceipt,
  hasCurrentConsent,
  safeWorkspaceDestination,
} from "../src/domain/consent";
import { paginate, pageLinks } from "../src/domain/pagination";
import { TEXT_LIMITS, commandTextFits } from "../src/domain/limits";

const owner: Actor = {
  id: "canh",
  name: "Đức Cảnh",
  initials: "ĐC",
  role: "reviewer",
};
const other: Actor = {
  id: "minh",
  name: "Hoàng Minh",
  initials: "HM",
  role: "reviewer",
};
const admin: Actor = { ...owner, role: "admin" };
const applicant: Actor = { ...owner, role: "applicant" };
let state = seedWorkspace();
const caseId = "CASE-1037";
const current = () => state.cases.find((item) => item.id === caseId)!;
const act = (command: Parameters<typeof transition>[1], actor = owner) => {
  const result = transition(state, command, actor, "2026-12-08T12:00:00.000Z");
  if (result.ok) state = result.state;
  return result;
};

assert.equal(act({ type: "claim", id: caseId, revision: 1 }).ok, true);
assert.equal(current().owner, owner.id);
assert.equal(act({ type: "claim", id: caseId, revision: 1 }, other).ok, false);
assert.equal(canViewCase(current(), other), false);
assert.equal(
  act({ type: "message", id: caseId, body: "Unauthorised message" }, other).ok,
  false,
);
assert.equal(
  act({ type: "collaborate", id: caseId, open: true }, other).ok,
  false,
);
console.log("PASS exclusive claim and private-case permissions");

assert.equal(act({ type: "collaborate", id: caseId, open: true }).ok, true);
assert.equal(canViewCase(current(), other), true);
assert.equal(act({ type: "view", id: caseId }, other).ok, true);
assert.deepEqual(current().participants, [other.id]);
const eventCount = state.activity.length;
act({ type: "view", id: caseId }, other);
assert.equal(state.activity.length, eventCount);
assert.equal(
  act({ type: "message", id: caseId, body: "A collaborative reply" }, other).ok,
  true,
);
console.log(
  "PASS view-only collaboration attribution and duplicate-view handling",
);

assert.equal(
  act(
    {
      type: "decide",
      id: caseId,
      revision: current().revision,
      decision: "approved",
    },
    applicant,
  ).ok,
  false,
);
const staleRevision = current().revision - 1;
assert.equal(
  act(
    {
      type: "decide",
      id: caseId,
      revision: staleRevision,
      decision: "approved",
    },
    other,
  ).ok,
  false,
);
current().criteria = emptyCriteria().map((row) => ({
  ...row,
  status: "pass",
  evidence: "Documented test evidence for this criterion.",
  publicNote: "Checked within the stated scope.",
}));
const decidingRevision = current().revision;
assert.equal(
  act(
    {
      type: "decide",
      id: caseId,
      revision: decidingRevision,
      decision: "approved",
    },
    other,
  ).ok,
  true,
);
assert.equal(current().status, "approved");
const publicId = current().publicId!;
assert.equal(state.records.filter((item) => item.caseId === caseId).length, 1);
assert.equal(
  act(
    {
      type: "decide",
      id: caseId,
      revision: decidingRevision,
      decision: "approved",
    },
    owner,
  ).ok,
  false,
);
assert.equal(state.records.filter((item) => item.caseId === caseId).length, 1);
console.log("PASS collaborative decision, stale revisions and single issuance");

const approveWithRecords = (ids: string[], now: string) => {
  const source = seedWorkspace();
  const candidate = source.cases.find((item) => item.id === "CASE-1041")!;
  candidate.criteria = emptyCriteria().map((row) => ({
    ...row,
    status: "pass",
    evidence: "Documented test evidence for this criterion.",
    publicNote: "Public test result.",
  }));
  source.records = ids.map((id) => ({
    ...source.records[0],
    id,
    status: "revoked",
  }));
  const result = transition(
    source,
    {
      type: "decide",
      id: candidate.id,
      revision: candidate.revision,
      decision: "approved",
    },
    admin,
    now,
  );
  assert.equal(result.ok, true);
  return result.state.records[0].id;
};
assert.equal(
  approveWithRecords(["DOTS-VP-2026-9999"], "2026-12-31T23:59:59.000Z"),
  "DOTS-VP-2026-10000",
);
assert.equal(
  approveWithRecords(["DOTS-VP-2026-9999"], "2027-01-01T00:00:00.000Z"),
  "DOTS-VP-2027-0001",
);
assert.equal(
  approveWithRecords(
    ["DOTS-VP-2027-0001", "DOTS-VP-2026-9999"],
    "2027-01-01T00:00:00.000Z",
  ),
  "DOTS-VP-2027-0002",
);
console.log(
  "PASS yearly issuance, growth beyond four digits and no revoked-ID reuse",
);

const earlierPreview = seedWorkspace();
earlierPreview.records = earlierPreview.records.filter(
  (record) => record.domain !== "diofteso.example",
);
earlierPreview.cases = earlierPreview.cases.filter(
  (item) => item.domain !== "diofteso.example",
);
earlierPreview.records.push({
  ...earlierPreview.records[0],
  id: "DOTS-VP-2026-0042",
});
const upgradedPreview = withProgrammeExample(earlierPreview);
assert.equal(
  upgradedPreview.records.find(
    (record) => record.domain === "diofteso.example",
  )!.id,
  "DOTS-VP-2026-0043",
);
assert.equal(upgradedPreview.records.length, earlierPreview.records.length + 1);
assert.equal(
  new Set(upgradedPreview.cases.map((item) => item.id)).size,
  upgradedPreview.cases.length,
);
assert.equal(withProgrammeExample(upgradedPreview), upgradedPreview);
assert.deepEqual(upgradedPreview.records.slice(0, -1), earlierPreview.records);
console.log(
  "PASS existing preview upgrade, collision-free self example and idempotence",
);

assert.equal(act({ type: "collaborate", id: caseId, open: false }).ok, true);
assert.equal(canViewCase(current(), other), false);
assert.equal(
  act({ type: "message", id: caseId, body: "After access removal" }, other).ok,
  false,
);
assert.equal(
  act({ type: "record-status", id: publicId, status: "revoked" }, owner).ok,
  false,
);
assert.equal(
  act({ type: "record-status", id: publicId, status: "revoked" }, admin).ok,
  true,
);
assert.equal(
  state.records.find((item) => item.id === publicId)!.status,
  "revoked",
);
console.log("PASS removed access and administrator-only status updates");

assert.equal(
  act(
    {
      type: "create",
      name: "Unsafe",
      domain: "javascript:alert(1)",
      description: "Sample",
      label: "Verified",
    },
    applicant,
  ).ok,
  false,
);
const original = state.cases.find((item) => item.id === "CASE-1042")!;
assert.equal(
  act(
    {
      type: "edit",
      id: original.id,
      revision: original.revision,
      description: "Updated current body",
    },
    applicant,
  ).ok,
  true,
);
assert.equal(
  act(
    {
      type: "edit",
      id: original.id,
      revision: original.revision,
      description: "Stale overwrite",
    },
    applicant,
  ).ok,
  false,
);
assert.equal(
  state.cases.find((item) => item.id === original.id)!.description,
  "Updated current body",
);
console.log("PASS unsafe domain rejection and optimistic editing");

const malicious =
  "<script>alert(1)</script>\n\n[bad](javascript:alert(1))\n\n![attachment](https://example.com/pixel.svg)";
const html = renderToStaticMarkup(<Markdown>{malicious}</Markdown>);
assert.equal(/<script|href="javascript:|<img/.test(html), false);
console.log("PASS Markdown HTML, script URLs and image attachment handling");

const receipt = createConsentReceipt(
  "canh",
  ["terms", "privacy"],
  true,
  "en",
  "2026-12-08T12:00:00.000Z",
)!;
assert.equal(hasCurrentConsent(receipt, "canh"), true);
assert.equal(hasCurrentConsent(receipt, "minh"), false);
assert.equal(
  hasCurrentConsent({ ...receipt, version: "previous" }, "canh"),
  false,
);
assert.equal(
  hasCurrentConsent({ ...receipt, acceptedAt: "invalid" }, "canh"),
  false,
);
assert.equal(hasCurrentConsent(null, "canh"), false);
assert.equal(receipt.version, POLICY_VERSION);
assert.equal(createConsentReceipt("canh", ["terms"], true, "en"), null);
assert.equal(createConsentReceipt("canh", ["privacy"], true, "en"), null);
assert.equal(
  createConsentReceipt("canh", ["terms", "privacy"], false, "en"),
  null,
);
assert.equal(
  safeWorkspaceDestination("/cases/CASE-1042?tab=conversation"),
  "/cases/CASE-1042?tab=conversation",
);
assert.equal(
  safeWorkspaceDestination("/public/record/DOTS-VP-2026-0001?report=1"),
  "/public/record/DOTS-VP-2026-0001?report=1",
);
for (const path of [
  "/public/record/DOTS-VP-2026-0001?report=1&next=https://evil.example",
  "/public/record/DOTS-VP-2026-0001?redirect=https://evil.example",
  "/public/record/DOTS-VP-2026-0001?report=1#external",
])
  assert.equal(safeWorkspaceDestination(path), "/workspace");
for (const target of [
  "https://evil.example",
  "//evil.example",
  "/\\evil.example",
  "/%2f%2fevil.example",
  "/consent",
  "/terms",
  "/workspace#fragment",
  "/workspace\n",
]) {
  assert.equal(safeWorkspaceDestination(target), "/workspace");
}
console.log(
  "PASS explicit versioned account consent and safe internal return paths",
);

const rows = Array.from({ length: 25 }, (_, index) => index + 1);
assert.deepEqual(paginate(rows, 1, 12).items, rows.slice(0, 12));
assert.deepEqual(paginate(rows, 2, 12).items, rows.slice(12, 24));
assert.deepEqual(paginate(rows, 3, 12).items, [25]);
assert.equal(paginate(rows, 999, 12).page, 3);
assert.equal(paginate(rows, -1, 12).page, 1);
assert.equal(paginate(rows, NaN, 12).page, 1);
assert.equal(paginate(rows, 1, Infinity).items.length, 12);
assert.equal(paginate(rows, 1, 100000).items.length, 25);
assert.equal(
  paginate(
    Array.from({ length: 1000 }, (_, index) => index),
    1,
    100000,
  ).items.length,
  100,
);
assert.deepEqual(paginate([], 50).items, []);
assert.equal(paginate([], 50).start, 0);
const links = pageLinks(50000, 100000);
assert.equal(links[0], 1);
assert.equal(links.at(-1), 100000);
assert.ok(links.includes(50000));
assert.ok(links.length <= 9);
console.log(
  "PASS bounded pagination, empty results, invalid pages and compact controls",
);

await i18n.changeLanguage("en");
assert.equal(tr("Tổng quan"), "Overview");
assert.equal(
  tr("Chào {{v0}}, một ngày tốt lành.", { v0: "Cảnh" }),
  "Hello Cảnh, good to see you.",
);
await i18n.changeLanguage("vi");
assert.equal(tr("Overview"), "Tổng quan");
assert.equal(tr("Cần bổ sung"), "Cần bổ sung");
await i18n.changeLanguage("en");
assert.equal(tr("Cần bổ sung"), "Needs information");
console.log(
  "PASS English default resources, Vietnamese switch and interpolation",
);

const embedOptions: EmbedOptions = {
  origin: "https://badges.example",
  id: "DOTS-VP-2026-10000",
  label: "Verified",
  format: "shield",
  size: 128,
  flip: true,
};
const enhancedEmbed = badgeEmbedding(embedOptions);
assert.ok(
  enhancedEmbed.code.includes(`${enhancedEmbed.record}/badge/shield.svg`),
);
assert.ok(
  enhancedEmbed.code.includes(`${enhancedEmbed.record}/badge/shield-back.svg`),
);
assert.ok(enhancedEmbed.code.includes("/embed/v1.0.0/badge.css"));
assert.ok(!enhancedEmbed.code.includes("<script"));
assert.ok(
  badgeEmbedding(embedOptions, true).code.includes('href="./badge.css"'),
);
const basicEmbed = badgeEmbedding({ ...embedOptions, flip: false });
assert.equal((basicEmbed.code.match(/<img/g) || []).length, 1);
assert.ok(!basicEmbed.code.includes("stylesheet"));
const rectangularEmbed = badgeEmbedding({
  ...embedOptions,
  format: "rectangular",
});
assert.equal(rectangularEmbed.enhanced, false);
assert.ok(rectangularEmbed.code.includes("/badge/rectangular.svg"));
assert.ok(rectangularEmbed.code.includes('width="175" height="45"'));
for (const origin of [
  "javascript:alert(1)",
  "http://host.example",
  "https://name:secret@host.example",
  "https://host.example/path",
  "https://host.example?x=1",
  "https://host.example/#a",
  "https://host.example/\\evil",
]) {
  assert.throws(() => badgeEmbedding({ ...embedOptions, origin }));
}
for (const id of [
  "../escape",
  'DOTS-VP-2026-0001" onload="x',
  "DOTS-VP-26-0001",
]) {
  assert.throws(() => badgeEmbedding({ ...embedOptions, id }));
}
for (const size of [NaN, 0, 47, 513, 128.5])
  assert.throws(() => badgeEmbedding({ ...embedOptions, size }));
assert.equal(
  escapeAttribute(`<img "a" & 'b'>`),
  "&lt;img &quot;a&quot; &amp; &#39;b&#39;&gt;",
);
console.log(
  "PASS safe remote embed URLs, both shield faces, plain and rectangular variants",
);

const effectsCss = readFileSync("public/embed/v1.0.0/badge.css", "utf8");
const effectsLicense = readFileSync("public/embed/v1.0.0/LICENSE.txt", "utf8");
const files = integrationFiles(embedOptions, effectsCss, effectsLicense);
const archive = unzipSync(
  await integrationZip(embedOptions, effectsCss, effectsLicense),
);
assert.deepEqual(Object.keys(archive).sort(), Object.keys(files).sort());
for (const [name, text] of Object.entries(files))
  assert.equal(strFromU8(archive[name]), text);
assert.equal(strFromU8(archive["badge.css"]), effectsCss);
assert.ok(!Object.keys(archive).some((name) => /\.(svg|js)$/.test(name)));
const manifest = JSON.parse(strFromU8(archive["manifest.json"]));
assert.equal(manifest.backUrl, enhancedEmbed.back);
assert.deepEqual(
  Object.keys(manifest).sort(),
  [
    "version",
    "recordId",
    "recordUrl",
    "format",
    "width",
    "height",
    "flip",
    "frontUrl",
    "backUrl",
  ].sort(),
);
assert.ok(
  !(
    "flip.html" in
    integrationFiles(
      { ...embedOptions, format: "rectangular" },
      effectsCss,
      effectsLicense,
    )
  ),
);
assert.ok(
  integrationFiles(
    { ...embedOptions, origin: "https://diofteso.example" },
    effectsCss,
    effectsLicense,
  )["README.en.txt"].includes("PROTOTYPE"),
);
assert.ok(effectsCss.includes("(prefers-reduced-motion: reduce)"));
assert.ok(effectsCss.includes("(hover: hover) and (pointer: fine)"));
assert.ok(effectsCss.includes(":focus-visible"));
console.log(
  "PASS ZIP round trip, exact shared CSS, no frozen SVGs or private record fields",
);

const assessmentSeed = seedWorkspace();
assessmentSeed.cases.find((row) => row.id === "CASE-1040")!.applicant = "linh";
assessmentSeed.cases.find((row) => row.id === "CASE-1041")!.applicant = "linh";
const saveAssessment = {
  type: "assessment-save" as const,
  id: "CASE-1040",
  revision: 0,
  body: "## Findings\nOnly content deliberately prepared for public review.",
};
assert.equal(
  transition(assessmentSeed, saveAssessment, { ...owner, role: "applicant" })
    .ok,
  false,
);
assert.equal(transition(assessmentSeed, saveAssessment, other).ok, false);
const draftResult = transition(assessmentSeed, saveAssessment, owner);
assert.equal(draftResult.ok, true);
assert.equal(
  draftResult.state.records.find((r) => r.caseId === "CASE-1040")?.assessment,
  undefined,
);
assert.ok(
  !JSON.stringify(draftResult.state.records).includes(saveAssessment.body),
);
assert.equal(transition(draftResult.state, saveAssessment, owner).ok, false);
const publishedAssessment = transition(
  draftResult.state,
  { type: "assessment-publish", id: "CASE-1040", revision: 1 },
  owner,
);
assert.equal(publishedAssessment.ok, true);
const article = publishedAssessment.state.records.find(
  (r) => r.caseId === "CASE-1040",
)?.assessment;
assert.equal(article?.body, saveAssessment.body);
assert.equal(article?.author, owner.id);
assert.ok(
  !JSON.stringify(publishedAssessment.state.records).includes(
    "assessmentDraft",
  ),
);
assert.equal(
  transition(
    publishedAssessment.state,
    { type: "assessment-publish", id: "CASE-1040", revision: 1 },
    owner,
  ).ok,
  false,
);
const changedDraft = transition(
  publishedAssessment.state,
  {
    ...saveAssessment,
    revision: 1,
    body: "## Updated draft\nThis has not yet been published.",
  },
  owner,
);
assert.equal(changedDraft.ok, true);
assert.equal(
  changedDraft.state.records.find((r) => r.caseId === "CASE-1040")?.assessment
    ?.body,
  saveAssessment.body,
);
const unapproved = transition(
  assessmentSeed,
  { type: "claim", id: "CASE-1041", revision: 1 },
  owner,
);
const unapprovedDraft = transition(
  unapproved.state,
  { ...saveAssessment, id: "CASE-1041" },
  owner,
);
assert.equal(
  transition(
    unapprovedDraft.state,
    { type: "assessment-publish", id: "CASE-1041", revision: 1 },
    owner,
  ).ok,
  false,
);
console.log(
  "PASS reviewer-only Markdown drafts, explicit publication, stale edits and public projection isolation",
);
const suspendedDraft = transition(
  draftResult.state,
  { type: "record-status", id: "DOTS-VP-2026-0001", status: "suspended" },
  admin,
  "2026-12-08T10:00:00.000Z",
);
const suspendedArticle = transition(
  suspendedDraft.state,
  { type: "assessment-publish", id: "CASE-1040", revision: 1 },
  owner,
  "2026-12-08T11:00:00.000Z",
);
const suspendedRecord = suspendedArticle.state.records.find(
  (r) => r.id === "DOTS-VP-2026-0001",
)!;
assert.equal(suspendedRecord.statusUpdated, "2026-12-08T10:00:00.000Z");
assert.equal(suspendedRecord.updated, "2026-12-08T11:00:00.000Z");
assert.equal(suspendedRecord.status, "suspended");

for (const [type, limit] of [
  ["message", TEXT_LIMITS.message],
  ["apply", TEXT_LIMITS.membership],
  ["assessment-save", TEXT_LIMITS.assessment],
] as const) {
  const command =
    type === "assessment-save"
      ? { type, id: "CASE-1040", revision: 0, body: "x".repeat(limit) }
      : { type, id: "CASE-1040", body: "x".repeat(limit) };
  assert.equal(commandTextFits(command), true);
  assert.equal(
    commandTextFits({ ...command, body: command.body + "x" }),
    false,
  );
  const rejected = transition(
    assessmentSeed,
    { ...command, body: command.body + "x" },
    owner,
  );
  assert.equal(rejected.ok, false);
  assert.equal(rejected.state, assessmentSeed);
}
const profileLimits = {
  ...assessmentSeed.profiles.canh,
  bio: "x".repeat(TEXT_LIMITS.bio),
};
assert.equal(
  commandTextFits({ type: "profile", profile: profileLimits }),
  true,
);
assert.equal(
  transition(
    assessmentSeed,
    {
      type: "profile",
      profile: { ...profileLimits, bio: profileLimits.bio + "x" },
    },
    owner,
  ).ok,
  false,
);
assert.equal(
  commandTextFits({
    type: "create",
    name: "x".repeat(TEXT_LIMITS.name),
    domain: "test.example",
    label: "Verified",
    description: "x".repeat(TEXT_LIMITS.caseBody),
  }),
  true,
);
assert.equal(
  commandTextFits({
    type: "edit",
    id: "CASE-1040",
    revision: 1,
    description: "x".repeat(TEXT_LIMITS.caseBody + 1),
  }),
  false,
);
console.log(
  "PASS shared text budgets at boundaries and rejection before any data mutation",
);

assert.equal(portalForPath("/review/cases/CASE-1040"), "review");
assert.equal(portalForPath("/admin/records"), "admin");
assert.equal(portalForPath("/cases/CASE-1040"), "personal");
assert.equal(portalResource("/review/registry", "record"), "/review/record");
assert.equal(portalResource("/admin/cases", "cases"), "/admin/cases");
const applicantActor = { ...owner, role: "applicant" as const };
assert.equal(canEnterPortal("review", applicantActor), false);
assert.equal(canEnterPortal("admin", owner), false);
assert.equal(canEnterPortal("review", admin), true);
assert.equal(canEnterPortal("admin", admin), true);
assert.deepEqual(
  reviewCases(seedWorkspace().cases, applicantActor, "queue"),
  [],
);
assert.ok(
  reviewCases(seedWorkspace().cases, owner, "queue").every(
    (c) => c.status === "pending" && !c.owner,
  ),
);
assert.ok(
  reviewCases(seedWorkspace().cases, owner, "completed").every(
    (c) => c.owner === owner.id && ["approved", "rejected"].includes(c.status),
  ),
);
assert.ok(
  casesInPortal(seedWorkspace().cases, applicantActor, "personal").every(
    (c) => c.applicant === applicantActor.id,
  ),
);
assert.deepEqual(casesInPortal(seedWorkspace().cases, owner, "admin"), []);
assert.equal(safeWorkspaceDestination("/review/assigned"), "/review/assigned");
assert.equal(
  safeWorkspaceDestination("/admin/cases/CASE-1040"),
  "/admin/cases/CASE-1040",
);
assert.equal(
  safeWorkspaceDestination("/review/assigned?next=https://evil.example"),
  "/workspace",
);
for (const value of ["-1", "5", "NaN", "1e0", "1.5", "", null])
  assert.equal(previewActorIndex(value), 0);
assert.equal(previewActorIndex("3"), 3);
assert.equal(previewActorIndex("4"), 4);
assert.equal(previewLanding(1), "/review");
assert.equal(previewLanding(3), "/admin");
console.log(
  "PASS portal permissions, scoped case lists, context-preserving URLs and mock role restoration",
);
import { criteriaReady, emptyCriteria } from "../src/domain/criteria";
import {
  programmeOf,
  visibleReports,
  priorityCases,
} from "../src/domain/programme";
import { publicSnapshot } from "../src/domain/publication";
const passedCriteria = () =>
  emptyCriteria().map((row) => ({
    ...row,
    status: "pass" as const,
    evidence: "PRIVATE evidence within authorised scope.",
    publicNote: "PUBLIC summary of the documented check.",
  }));
let programme = seedWorkspace();
const contributor: Actor = {
  id: "linh",
  name: "Linh Nguyễn",
  initials: "LN",
  role: "reviewer",
};
const execute = (
  command: Parameters<typeof transition>[1],
  actor: Actor = owner,
  time = "2026-12-09T10:00:00.000Z",
) => {
  const result = transition(programme, command, actor, time);
  if (result.ok) programme = result.state;
  return result;
};
const candidate = () => programme.cases.find((row) => row.id === "CASE-1041")!;
assert.equal(criteriaReady(emptyCriteria()), false);
assert.equal(criteriaReady(passedCriteria()), true);
const inapplicable = passedCriteria();
inapplicable.find((row) => row.key === "accounts")!.status =
  "not-applicable" as never;
assert.equal(criteriaReady(inapplicable), true);
inapplicable.find((row) => row.key === "domain")!.status =
  "not-applicable" as never;
assert.equal(criteriaReady(inapplicable), false);
assert.equal(
  execute({ type: "claim", id: candidate().id, revision: 1 }, owner).ok,
  false,
); // self review
assert.equal(
  execute({ type: "claim", id: candidate().id, revision: 1 }, contributor).ok,
  true,
);
assert.equal(
  execute(
    {
      type: "decide",
      id: candidate().id,
      revision: candidate().revision,
      decision: "approved",
    },
    contributor,
  ).ok,
  false,
);
assert.equal(
  execute(
    {
      type: "criteria-save",
      id: candidate().id,
      revision: candidate().revision,
      results: passedCriteria(),
    },
    other,
  ).ok,
  false,
);
assert.equal(
  execute(
    {
      type: "criteria-save",
      id: candidate().id,
      revision: candidate().revision,
      results: passedCriteria(),
    },
    contributor,
  ).ok,
  true,
);
assert.equal(canViewCase(candidate(), { ...owner, reviewLevel: "lead" }), true); // applicant may view own
assert.equal(
  reviewCases(programme.cases, { ...owner, reviewLevel: "lead" }, "signoff")
    .length,
  0,
);
assert.equal(
  execute(
    {
      type: "request-signoff",
      id: candidate().id,
      revision: candidate().revision,
    },
    contributor,
  ).ok,
  true,
);
// Lead is the applicant here and cannot independently sign their own request.
assert.equal(
  execute(
    {
      type: "decide",
      id: candidate().id,
      revision: candidate().revision,
      decision: "approved",
    },
    owner,
  ).ok,
  false,
);
assert.equal(
  execute(
    { type: "reviewer-access", id: "minh", active: true, level: "lead" },
    contributor,
  ).ok,
  false,
);
assert.equal(
  execute(
    { type: "reviewer-access", id: "minh", active: true, level: "lead" },
    admin,
  ).ok,
  true,
);
assert.equal(
  reviewCases(programme.cases, { ...other, reviewLevel: "lead" }, "signoff")
    .length,
  1,
);
assert.equal(
  execute(
    {
      type: "decide",
      id: candidate().id,
      revision: candidate().revision,
      decision: "approved",
    },
    other,
  ).ok,
  true,
);
const issued = programme.records.find((row) => row.caseId === candidate().id)!;
assert.ok(!JSON.stringify(issued).includes("PRIVATE"));
assert.ok(JSON.stringify(issued).includes("PUBLIC"));
assert.equal(issued.reviewer, "minh");
assert.equal(
  execute(
    {
      type: "assessment-save",
      id: candidate().id,
      revision: 0,
      body: "## Assessment\nDocumented results for the public scope.",
    },
    contributor,
  ).ok,
  true,
);
assert.equal(
  execute(
    { type: "assessment-publish", id: candidate().id, revision: 1 },
    contributor,
  ).ok,
  false,
);
assert.equal(
  execute(
    {
      type: "reviewer-access",
      id: "linh",
      active: false,
      level: "contributor",
    },
    admin,
  ).ok,
  true,
);
assert.equal(
  execute(
    {
      type: "message",
      id: candidate().id,
      body: "Removed reviewer cannot write this private case.",
    },
    contributor,
  ).ok,
  false,
);
console.log(
  "PASS criterion evidence, no self-review, contributor sign-off, lead queue, private/public separation and suspended access",
);

// A reporter never becomes a case participant and operators receive no raw allegation.
programme = seedWorkspace();
const recordId = "DOTS-VP-2026-0001";
const reportText =
  "PRIVATE_REPORT An external discrepancy with concrete evidence.";
assert.equal(
  execute({ type: "report-create", recordId, body: reportText }, contributor)
    .ok,
  true,
);
const report = programmeOf(programme).reports[0];
assert.equal(visibleReports(programme, other, false).length, 0);
assert.equal(visibleReports(programme, contributor, false).length, 1);
assert.equal(visibleReports(programme, other, true).length, 0);
assert.equal(visibleReports(programme, owner, true).length, 1);
assert.equal(
  execute({ type: "report-create", recordId, body: reportText }, contributor)
    .ok,
  true,
);
assert.equal(programmeOf(programme).reports.length, 1);
assert.equal(
  execute(
    { type: "report-create", recordId: "DOTS-VP-2026-0002", body: reportText },
    contributor,
  ).ok,
  false,
);
const target = programme.cases.find((row) => row.id === report.caseId)!;
assert.ok(!JSON.stringify(target.messages).includes(reportText));
assert.ok(!target.participants.includes(contributor.id));
assert.ok(
  !JSON.stringify(publicSnapshot(programme, "2026-12-09")).includes(reportText),
);
assert.equal(
  execute(
    {
      type: "report-handle",
      id: report.id,
      revision: 1,
      status: "resolved",
      response: "too short",
    },
    owner,
  ).ok,
  false,
);
assert.equal(
  execute(
    {
      type: "report-handle",
      id: report.id,
      revision: 1,
      status: "resolved",
      response: "Public service information corrected after verification.",
    },
    other,
  ).ok,
  false,
);
assert.equal(
  execute(
    {
      type: "report-handle",
      id: report.id,
      revision: 1,
      status: "resolved",
      response: "Public service information corrected after verification.",
    },
    owner,
  ).ok,
  true,
);
assert.equal(
  execute(
    {
      type: "report-handle",
      id: report.id,
      revision: 1,
      status: "dismissed",
      response: "Stale overwrite must be refused.",
    },
    owner,
  ).ok,
  false,
);
assert.equal(
  programme.records.find((row) => row.id === recordId)!.status,
  "active",
);
assert.equal(
  execute(
    { type: "report-create", recordId: "DOTS-VP-2026-0002", body: reportText },
    contributor,
    "2026-12-09T10:02:00.000Z",
  ).ok,
  true,
);
assert.equal(
  execute(
    { type: "report-create", recordId: "DOTS-VP-2026-0003", body: reportText },
    contributor,
    "2026-12-09T10:04:00.000Z",
  ).ok,
  true,
);
assert.equal(
  execute(
    { type: "report-create", recordId: "DOTS-VP-2026-0004", body: reportText },
    contributor,
    "2026-12-09T10:06:00.000Z",
  ).ok,
  false,
);
console.log(
  "PASS private discrepancy reports, neutral case events, duplicate and rate guards, handling ownership and stale updates",
);

programme = seedWorkspace();
assert.equal(
  execute({ type: "boost-demo-purchase", id: candidate().id }, other).ok,
  false,
);
assert.equal(
  execute({ type: "boost-demo-purchase", id: candidate().id }, applicant).ok,
  true,
);
const order = programmeOf(programme).boosts[0];
assert.equal(order.amountMinor, order.reviewerMinor + order.platformMinor);
assert.equal(order.amountMinor, 1500);
assert.equal(
  execute({ type: "boost-demo-purchase", id: candidate().id }, applicant).ok,
  false,
);
assert.equal(priorityCases(programme.cases, programme)[0].id, candidate().id);
assert.equal(
  execute({ type: "boost-complete", id: order.id }, other).ok,
  false,
);
assert.equal(
  execute({ type: "claim", id: candidate().id, revision: 1 }, other).ok,
  true,
);
assert.equal(
  execute(
    {
      type: "decide",
      id: candidate().id,
      revision: candidate().revision,
      decision: "approved",
    },
    other,
  ).ok,
  false,
);
assert.equal(
  execute(
    {
      type: "criteria-save",
      id: candidate().id,
      revision: candidate().revision,
      results: passedCriteria(),
    },
    other,
  ).ok,
  true,
);
assert.equal(
  execute(
    {
      type: "assessment-save",
      id: candidate().id,
      revision: 0,
      body: "## Review\nA documented assessment meeting the agreed scope.",
    },
    other,
  ).ok,
  true,
);
assert.equal(
  execute(
    {
      type: "decide",
      id: candidate().id,
      revision: candidate().revision,
      decision: "approved",
    },
    other,
  ).ok,
  true,
);
assert.equal(execute({ type: "boost-complete", id: order.id }, other).ok, true);
const financeRevision = programmeOf(programme).financeRevision;
assert.equal(
  execute(
    { type: "settle-month", month: "2026-12", revision: financeRevision },
    other,
  ).ok,
  false,
);
assert.equal(
  execute(
    { type: "settle-month", month: "2026-12", revision: financeRevision - 1 },
    admin,
  ).ok,
  false,
);
assert.equal(
  execute(
    { type: "settle-month", month: "2026-12", revision: financeRevision },
    admin,
  ).ok,
  true,
);
assert.equal(programmeOf(programme).settlements[0].totalMinor, 1050);
assert.equal(
  execute(
    {
      type: "settle-month",
      month: "2026-12",
      revision: programmeOf(programme).financeRevision,
    },
    admin,
  ).ok,
  false,
);
assert.equal(execute({ type: "boost-refund", id: order.id }, admin).ok, false);
assert.ok(
  !JSON.stringify(publicSnapshot(programme, "2026-12-09")).includes(order.id),
);
programme = seedWorkspace();
assert.equal(
  execute({ type: "boost-demo-purchase", id: candidate().id }, applicant).ok,
  true,
);
const refundable = programmeOf(programme).boosts[0];
assert.equal(
  execute({ type: "boost-refund", id: refundable.id }, other).ok,
  false,
);
assert.equal(
  execute({ type: "boost-refund", id: refundable.id }, admin).ok,
  true,
);
assert.equal(programmeOf(programme).boosts[0].payout, "void");
assert.equal(programmeOf(programme).boosts[0].payment, "refunded");
console.log(
  "PASS simulated priority ownership, criteria unchanged by payment, fixed split, payable completion and single settlement/refund guards",
);

const unknownReviewer: Actor = {
  id: "outsider",
  name: "Outsider",
  initials: "O",
  role: "reviewer",
  reviewLevel: "lead",
};
assert.equal(
  transition(
    seedWorkspace(),
    { type: "claim", id: "CASE-1037", revision: 1 },
    unknownReviewer,
  ).ok,
  false,
);
const polluted = seedWorkspace();
(polluted.records[0] as unknown as Record<string, unknown>).privateToken =
  "PRIVATE_SECRET";
assert.ok(
  !JSON.stringify(publicSnapshot(polluted, "2026-12-09")).includes(
    "PRIVATE_SECRET",
  ),
);
for (const destination of [
  "/reports",
  "/billing",
  "/review/reports",
  "/review/signoff",
  "/admin/finance",
  "/admin/reviewers",
])
  assert.equal(safeWorkspaceDestination(destination), destination);
assert.equal(
  safeWorkspaceDestination("/admin/finance?next=https://evil.example"),
  "/workspace",
);
console.log(
  "PASS unknown reviewer denial, explicit public projection and safe new portal destinations",
);
// Supervisory access is opened by explicit sign-off, not by a lead title alone.
const privateSupervision = seedWorkspace();
const supervised = privateSupervision.cases.find(
  (row) => row.id === "CASE-1037",
)!;
supervised.owner = "linh";
supervised.status = "reviewing";
assert.equal(canViewCase(supervised, { ...owner, reviewLevel: "lead" }), false);
supervised.signoffRequested = true;
assert.equal(canViewCase(supervised, { ...owner, reviewLevel: "lead" }), true);
assert.equal(
  canViewCase(supervised, { ...other, reviewLevel: "reviewer" }),
  false,
);
assert.equal(
  canViewCase(supervised, { ...applicant, reviewLevel: "lead" }),
  false,
);
console.log(
  "PASS lead supervisory access requires explicit sign-off and cannot be obtained by applicant context",
);

import {
  findPublicProfile,
  projectPublicProfile,
  validPublicWebsite,
} from "../src/domain/profiles";
import { PublicProfileView } from "../src/pages/PublicProfilePage";
const profileSeed = seedWorkspace();
const projected = findPublicProfile(profileSeed, "DotLinux26")!;
assert.equal(projected.id, "canh");
assert.equal(projected.reviewLevel, "lead");
assert.equal("email" in projected, false);
assert.equal(findPublicProfile(profileSeed, "../security"), null);
assert.equal(findPublicProfile(profileSeed, "nobody"), null);
assert.equal(validPublicWebsite("javascript:alert(1)"), "");
assert.equal(validPublicWebsite("https://secret:password@example.com"), "");
const visibleProfile = renderToStaticMarkup(
  <StaticRouter>
    <PublicProfileView
      profile={projected}
      records={profileSeed.records.filter(
        (record) => record.reviewer === "canh",
      )}
    />
  </StaticRouter>,
);
assert.ok(!visibleProfile.includes("canh@diofteso.example"));
assert.ok(!visibleProfile.includes("CASE-1042"));
assert.ok(!visibleProfile.includes("Lumen Studio"));
assert.ok(!visibleProfile.includes("Recovery authenticator"));
assert.ok(visibleProfile.includes("DOTS-VP-2026-0001"));
const draftProjection = projectPublicProfile(profileSeed, "canh", {
  ...profileSeed.profiles.canh,
  bio: "Unsaved preview only.",
  email: "PRIVATE_EMAIL",
})!;
assert.equal(draftProjection.bio, "Unsaved preview only.");
assert.equal(profileSeed.profiles.canh.bio, projected.bio);
assert.ok(!JSON.stringify(draftProjection).includes("PRIVATE_EMAIL"));
const duplicateProfile = transition(
  profileSeed,
  {
    type: "profile",
    profile: { ...profileSeed.profiles.canh, username: "HOANGMINH" },
  },
  applicant,
);
assert.equal(duplicateProfile.ok, false);
for (const username of ["../admin", "bad name", "<script>"])
  assert.equal(
    transition(
      profileSeed,
      { type: "profile", profile: { ...profileSeed.profiles.canh, username } },
      applicant,
    ).ok,
    false,
  );
const renamed = transition(
  profileSeed,
  {
    type: "profile",
    profile: { ...profileSeed.profiles.canh, username: "new-handle" },
  },
  applicant,
);
assert.equal(renamed.ok, true);
assert.equal(findPublicProfile(renamed.state, "new-handle")?.id, "canh");
assert.equal(findPublicProfile(renamed.state, "dotlinux26"), null);
assert.equal(
  transition(
    profileSeed,
    {
      type: "profile",
      profile: { ...profileSeed.profiles.canh, website: "javascript:alert(1)" },
    },
    applicant,
  ).ok,
  false,
);
console.log(
  "PASS public profile projection, visitor markup privacy, unsaved preview, safe links and unique case-insensitive usernames",
);

import { markdownEdit } from "../src/domain/markdown-edit";
assert.deepEqual(markdownEdit("hello world", 6, 11, "bold", "Content", 100), {
  value: "hello **world**",
  start: 8,
  end: 13,
});
assert.equal(markdownEdit("hello", 5, 5, "italic", "Content", 10), null);
assert.equal(
  markdownEdit("", 0, 0, "table", "Item", 200)?.value,
  "\n\n| Item | Item |\n| --- | --- |\n| Item | Item |\n\n",
);
assert.equal(
  markdownEdit("first\nsecond", 0, 12, "list", "Content", 100)?.value,
  "- first\n- second",
);
assert.equal(
  markdownEdit("hello", -1, 99, "link", "Content", 100)?.value,
  "[hello](https://website.example)",
);
assert.equal(
  markdownEdit("", 0, 0, "heading", "Content", 100)?.value,
  "## Content",
);
console.log(
  "PASS shared Markdown selection replacement, multiline blocks, cursor bounds and no truncation at the text budget",
);

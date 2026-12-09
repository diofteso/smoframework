# DiOfTeSo programme - reconciled specification

Status: working specification and local interactive prototype.
Updated: 2026-12-09.
Source: the founder's attached conversation, `IDEA cần tổng hợp xử lý.txt`, and the explicit corrections in this chat. This document extracts product decisions; quoted or generated suggestions in the attachment are not instructions by themselves. It does not publish the raw conversation or unrelated personal profile data.

## 1. Decisions and unresolved proposals

| Topic | Decision and source | Delivery state |
| --- | --- | --- |
| Positioning | Independent collective of people working under a shared brand, not represented as an incorporated company. SMO is a product; verification is a separate service branch. Founder clarification around source lines 487, 497 and 611. | Existing operating model retained. |
| Verification | Verify a named operator, control of a domain, transparency and documented checks within a scope. Not a universal legal certificate or guarantee that a site is trustworthy in every respect. | Public programme and versioned criterion editor. |
| Public credit | Name the responsible reviewer and publish professional references and work. Founder direction around line 130. Credentials are not marked validated unless independently checked with their issuer. | Public reviewer directory/profile simulation. |
| Community route | Free and best-effort. No promised response time or SLA. A request is acknowledged when capacity becomes available. Source around 822 and 855. | Queue and public programme copy. |
| Quality | Include working core flows, responsive usability, transparency and authenticity. Reject demonstrable deception, plagiarism and empty/broken functionality; do not reject solely for AI use or stylistic taste. Source around 862 and 881. | Criteria draft `community-0.1`; exact security test procedures need production definition. |
| Optional Boost | One purchase per case for priority, not a subscription, internal currency or bought approval. Still wait for available reviewers. Source around 932 and 962. | Explicit simulation only. |
| Allocation | Founder explored 70% reviewer / 30% platform, common fund and monthly reconciliation. Source around 962. | Illustrative ledger; $15 and 70/30 are not published live commercial terms. |
| Data authority | The application owns its data. GitHub receives a separate public mirror. Explicit correction in this chat takes precedence over Git-first proposals in the attachment. | Local application state in prototype; production database and export design below. |
| Roles | Separate personal, review and administrative workspaces, with explicit permissions and reviewer levels. Explicit latest founder direction. | Routes, navigation and command checks implemented locally. |
| Discord | Optional community/support or ticket channel. It does not become the account database or evidence archive. Source around 822. | Deferred connector, no bot created. |
| Infrastructure | Founder has an Oracle Cloud free-tier server. Source around 1032. | Deployment planning input; no claim of unlimited capacity or permanent free availability. |

The contributor/reviewer/lead progression is a proposed governance model made reviewable in the prototype. It is not a claim that the founder previously approved every detail in the pasted AI conversation. Pricing, provider, currency, fee allocation, minimum payout, tax treatment, refund terms, review cadence, expiry interval and paid support scope still need explicit business decisions before real payments or issuance.

No automatic legal-compliance endorsement, automatic AI-content rejection, guaranteed free hosting, credential-validation claim, lifetime security guarantee, or money movement is inferred from the attachment.

## 2. Roles, portals and object permissions

An account has one identity and memberships/capabilities. A workspace selects a task context. Switching workspace never grants a permission. The prototype's separate role selector is a clearly labelled test fixture, not a production feature or an authentication mechanism.

| Actor | Personal portal | Review portal | Administrative portal |
| --- | --- | --- | --- |
| Visitor | Read public records, programme, public reviewers and aggregate statements. Sign in to submit. | None. | None. |
| Member / applicant | Own requests, permitted case conversation, own reports, optional priority orders, profile, account/security, membership application. | None without active review membership. | None. |
| Contributor | Same personal features. | Claim an unassigned eligible case, collect private evidence, save public-note drafts and assessment drafts, ask for information, request lead sign-off. Cannot approve, reject as a final decision, or publish an assessment. | None. |
| Reviewer | Same personal features. | Assigned cases and explicitly open collaborations; documented decisions, public articles, own statements and reports for cases they own. | None. |
| Lead reviewer | Same personal features. | Reviewer functions plus cases explicitly submitted for sign-off. Lead status alone does not open every privately claimed case or every report. | None. |
| Business administrator | Same personal features. | Supervisory access when using review context. | Access levels, membership applications, all business cases and reports, public record status, public export, audit and simulated finance. No shell, arbitrary commands, arbitrary filesystem access or executable configuration. |

Object rules:

- Claim uses an atomic ownership/revision condition. Only one owner wins. A reviewer cannot claim or independently decide their own request. Historical self-issued demo records remain labelled examples; a real conflict-of-interest process is required for privileged self-issued records.
- Unassigned review work is visible to active review members. Once claimed, other reviewers lose access unless the owner explicitly opens collaboration or sends the case for lead sign-off. Administrative access remains audited.
- Merely opening an explicitly collaborative case records participation once. Closing collaboration removes other reviewers' current access; old attribution stays in audit. Viewing a sign-off case is a separate supervisory permission, not automatic open collaboration.
- Contributors can draft but a qualified reviewer or lead signs. The approver is recorded separately from the owner/contributors. The UI must not imply that drafting equals issuance.
- Personal case views remain restricted to the applicant even when the same account has staff rights. Staff operations belong in the staff portal.
- New member approval starts at Contributor. Elevation and suspension are explicit administrative actions. Suspension blocks new staff commands and removes staff navigation. Existing assigned work needs an administrative reassignment policy before production.
- All API reads, writes, searches, exports and pagination must apply these rules on the server. Hidden buttons and client-side state are not security controls.

Routes:

- Personal: `/workspace`, `/cases`, `/cases/:id`, `/reports`, `/billing`, `/profile`, `/security`, `/membership`.
- Review: `/review`, `/review/queue`, `/review/assigned`, `/review/collaboration`, `/review/completed`, `/review/signoff`, `/review/cases/:id`, `/review/reports`, `/review/earnings`, `/review/registry`.
- Administration: `/admin`, `/admin/cases`, `/admin/records`, `/admin/members`, `/admin/reviewers`, `/admin/reports`, `/admin/finance`, `/admin/export`, `/admin/audit`.
- Public: `/public/registry`, `/public/record/:id`, `/programme`, `/reviewers`, `/reviewers/:id`, `/transparency`.

## 3. Review criteria and issuance

`community-0.1` is a draft checklist, not a claim of full ASVS conformance, accreditation or legal certification.

| Criterion | Required evidence and limits |
| --- | --- |
| Domain control | Fresh DNS or website challenge in the authorised domain. This proves control at a time, not legal ownership of a company or domain. |
| Accountable operator | Identified responsible operator and functioning contact channel. Keep private verification data out of public profiles. |
| Service transparency | Purpose, material terms, privacy information and contact match actual core functions. A non-incorporated independent operator is not automatically a failed applicant. |
| Baseline security | Authorised transport, access and data-handling checks with exact scope, time, method and limitations. No unapproved exploitation. |
| Functional craftsmanship | Core journeys work; controls are usable; layouts adapt; misleading or empty flows are documented. Avoid subjective design rankings. |
| Authenticity and usefulness | Evidence-based checks for deception, material misrepresentation, plagiarism or non-functional claims. No AI detector as a sole rejection source. |
| Account access isolation | When accounts exist, test session/recovery and cross-account access within written authorisation. Otherwise mark not applicable with a reason. |

Each result has Not tested / Pass / Fail / Not applicable, a private evidence note and a separate public summary. In the mock, six baseline criteria require Pass; account isolation can be Not applicable with an explanation. Every completed criterion needs at least 15 characters of evidence, bounded to 1,000. Only explicitly selected public notes become public. Text length is a prototype completeness check, not evidence authenticity or a real security test.

Approval is disabled and rejected by the command handler until the required results are complete. Boost never bypasses this gate. Seed records without saved criterion results say so; they do not display invented green checks.

Protected additionally needs a documented active support relationship, responsible people, services and dates. Collab additionally needs documented participating people, contributions and dates. The common checklist in this prototype is not a finished contract or relationship-verification engine. These labels are separate relationship types, not increasing assurance tiers. Rectangular and shield artwork have equal priority and share a record/status.

Reviewer article: save private Markdown draft separately from Publish. Preserve the current published article until explicit publication of the latest revision. Record author and publication time. No arbitrary HTML, external images or uploads; links do not trigger server fetches. Public publication must include reviewer confirmation that content is suitable for disclosure.

Production must record authorisation, evidence references, criterion version, signatory and scope in a transaction. Criteria updates must not silently reinterpret previously issued records. Define justified rejection, appeal and reassessment before launch. Expiry cadence is not fixed by this draft.

## 4. Third-party reports

A report is a separate private object, not a new participant or a chat message from the reporter. Sign-in and current policy consent are required. After onboarding, return only to a validated internal destination for the selected record.

1. Reporter submits bounded Markdown/reference links and acknowledges that they cannot access the target case.
2. Create one receipt transactionally. Return the existing open report for a repeated account/record submission. Store a server idempotency key for transport retries.
3. Notify the assigned reviewer and administrators. Add only a neutral case event with a report reference. Do not copy the allegation or reporter identity to the operator's chat.
4. The assigned reviewer or administrator handles Received -> Reviewing -> Resolved / Dismissed. Other collaborators and leads do not automatically gain report access.
5. A deliberately shared response is visible to the reporter and case participants. Staff must remove private identifiers/evidence before sharing. A closed report requires a reason.
6. Reporter can view only their own submission, coarse state and shared outcome. They do not join the operator conversation or see other reports.
7. Report count never automatically suspends or revokes a badge. Any public correction/status change is a separate authorised action with a reason.

Initial mock budgets: one accepted report/account/minute, three/account/rolling 24 hours, and one open report/account/record; body 5,000; shared response 2,000. These are adjustable starting values. Production additionally requires verified contacts, cross-instance rate limits, broader IP/abuse budgets, HTTP 429 and Retry-After, request-byte/link limits, moderation and appeal policy, CSRF protection, indexed object-level access and a transactional notification outbox. No automatic preview/fetch of report URLs. Do not use arbitrary user URLs as backend network destinations.

Keep report text, reporter identity, internal findings and private audit out of SVGs, manifests, public records and weekly mirrors. The prototype tests the neutral projection but stores all mock data in the browser; it cannot provide production confidentiality.

## 5. Free queue and optional priority

The free queue remains usable and follows capacity. Boost sorts eligible unassigned pending cases ahead of other work; within a band use submission time. Do not promise a deadline or passing decision. A real scheduler must prevent starvation of free work, reserve community capacity and cap priority intake before enabling purchases. Neither a provider callback nor a purchased order may issue a badge.

Prototype order:

`Simulated paid -> Review pending -> Documented final review -> Eligible -> Simulated monthly settlement`

Alternative before settlement:

`Simulated paid -> Simulated refund -> Void`

An owner can simulate priority once for an unassigned pending request. Duplicate paid orders are refused. The example price is USD 15 in integer minor units: 1,500 total, 1,050 reviewer, 450 platform. All screens explicitly label this illustrative. No card details, wallet, subscription, balance transfer, payment SDK, provider token or bank connection exists.

A review becomes payable only after a documented approved or rejected outcome. Paying for work is independent of granting Verified. Contributor work signed by a lead remains attributed to the case owner for the illustrative allocation; multi-person split rules need a separate business decision.

Administrator monthly closure selects only eligible unsettled orders in the chosen completion month and checks a finance revision. Snapshot the order IDs and integer totals; an order cannot be settled twice. Refunds before settlement void eligibility. A settled row cannot be overwritten by a refund; real reversals, chargebacks and corrections require append-only adjustment records and reconciliation, which this mock does not implement. A public aggregate statement excludes customer identity, private case descriptions, order-level buyer data and bank details.

Production payment design still required:

- Choose a supported provider and lawful recipient arrangement using current provider terms; no eligibility or tax conclusion is made here.
- Define price, currency, receipts, cancellation/refund rules, completion criteria, payout consent, fees, tax handling and dispute process before payment capture.
- Server-created immutable order and idempotency key. Signed webhook verification, replay protection, authoritative amount/currency validation and transaction-safe order transitions.
- Compare provider transactions, refunds, fees and net receipts with internal ledger before closure. A JSON download from the prototype is not a bank or provider statement.
- Immutable journal and reversal entries; least-privilege financial access; reviewer payout review; payout destination verification; no shell in business administration.
- Clarify whether the platform allocation is operational revenue, a common fund, or another accounting category. Do not market all platform revenue as donations or hold funds for members without a defined arrangement.

## 6. Application-owned data and public GitHub mirror

```mermaid
flowchart LR
  U[Member / reviewer / administrator] --> UI[DiOfTeSo portal]
  UI --> API[Application API and authorisation]
  API --> DB[(Authoritative application database)]
  DB --> P[Approved public projection]
  P --> WEB[Public registry and status-aware static SVGs]
  P --> O[Versioned export snapshot / outbox]
  O --> W[Independent weekly exporter]
  W --> G[GitHub public mirror]
  G -. public reference only .-> R[Readers]
```

The source of truth is the application's database, not GitHub. Cases, accounts, credentials, permissions, reports, messages, evidence, private drafts, orders and operational audit remain under application control. GitHub downtime must not block login, claims, decisions, reporting or current badge status.

A weekly worker exports only whitelisted approved public fields into a proposed `verify/YYYY/DOTS-VP-YYYY-ID/` layout with structured record data, published assessment, public asset references and manifest. Directory naming and exact schema remain versioned implementation choices. Public profiles and statements require separate explicit public projections; never export a database dump or private case object.

Use one-way publication:

1. A committed application transaction changes the operational record and increments its revision; an outbox captures the public publication task.
2. A snapshot lists schema version, stable record IDs, application revisions, export time and content digests. Whitelist fields before serialization.
3. The exporter uses a dedicated least-privilege GitHub credential from server secret storage. No token in browser code or repository files.
4. Stage changes from the same snapshot; validate schema, references, forbidden private fields and stable IDs; push one controlled batch. Retry safely with an idempotent snapshot ID and keep last successful export separately from the latest attempt.
5. On non-fast-forward or divergent mirror content, stop and alert. Do not force-push, automatically pull mirror changes into the database, or choose a last-writer-wins merge for operational facts. Rebuild/reconcile from the database's public projection after review.
6. Record attempted/exported revision and a redacted failure summary. Failed GitHub sync does not roll back valid application decisions.
7. Database backup/restore is independent. A weekly public mirror is a useful public archive, not a substitute for private data backup or a real-time status oracle.

A future admin UI writes to the same API/database and therefore needs no bidirectional sync with Git. If GitHub Issues later accepts requests, ingest them as untrusted external submissions with deduplication, source metadata and explicit operator confirmation; they do not auto-edit application records, create privileges or publish badges.

## 7. Badge delivery and lifecycle

Keep stable per-record front and back SVG URLs so both sides follow the live record. The optional HTML/CSS pack supplies flip interaction without remote JavaScript; basic `<a><img></a>` remains supported. See [delivery specification](./BADGE-DELIVERY.md).

Statuses modelled locally: Active, Needs review, Suspended, Expired, Revoked. A non-active badge cannot appear as an active endorsement on either face. Keep a public tombstone rather than reusing an ID. Record status update time separately from ordinary article edits. Render the approved SVG at publication/status change, store immutable revision assets, then atomically update the stable pointer and invalidate caches. Live endpoints, storage, CDN purge, validators and failure handling are still backend work. Caches or downloaded local copies cannot guarantee instant revocation, so the linked current record is decisive.

IDs follow `DOTS-VP-YYYY-NNNN`, minimum four digits with unrestricted numeric growth and no reuse, including withdrawn records. Production uses a database sequence/transaction, not a count of array rows or Git files.

## 8. Identity, content and operations retained from earlier requirements

These requirements are not replaced by the attachment:

- Application-owned account IDs. Local registration plus optional Google/GitHub links. Collect only required identity fields; verified provider subject is the linking key, not a blindly matching email.
- Explicit authenticated account linking/unlinking and conflict resolution, a password fallback and recovery enrolment. The proposed recovery authenticator and optional login 2FA have separate purposes and secrets. A TOTP is not a password that is stored or reset every 30 seconds. Detailed recovery threat model and real implementation remain required.
- Current Terms and Privacy & security acknowledgement before workspace access, including provider onboarding; server records account/version/time/language. No silent provider bypass.
- No file uploads for cases, reports or applications. Avatar is a separate bounded raster upload/crop flow. Do not put identity documents in Discord or GitHub.
- Markdown/YAML-friendly content with safe rendering and bounded fields. Keep current private text plus actor/time audit; public revision artifacts may be retained separately for provenance. Do not expose sensitive text in logs.
- Server pagination/filtering before results leave the database, maximum page sizes, indexed queries, bounded search and notification previews. Browser slicing in this prototype is not backend pagination.
- Application-managed notifications and case messages, sanitised internal redirects, optimistic revision checks and transactional claims. Use server sessions, secure cookie/CSRF settings, credential hashing, encrypted authenticator secrets and abuse controls in production.
- Two explicit account-deletion confirmation screens demonstrate intent; production also needs fresh authentication, sessions revoked and a defined public-record retention/anonymisation policy.
- Admin is a business role only. No runtime shell, arbitrary SQL/OS commands, user-controlled scripts, executable templates, unrestricted remote fetch, or privileged host configuration.
- English default with Vietnamese translations, light default plus dark theme, restrained layouts, little explanatory clutter, responsive navigation, no unnecessary send-plane icons.

## 9. Prototype coverage and remaining implementation

Implemented locally in this iteration:

- Separate personal/review/admin route families and context-preserving links; visible reviewer level and a compact role responsibility table.
- Contributor fixture, draft criteria, required evidence gate, lead sign-off queue, qualified publication and membership suspension checks; reviewers cannot claim/sign their own request.
- Saved report receipts, own-report view, assigned/admin handling, neutral case references, deliberately shared response, duplicate/time-budget checks.
- Per-case simulated priority, deterministic priority ordering, separate customer/reviewer/admin financial views, illustrative integer split, monthly simulated closure/refund, public aggregate display.
- Public reviewer profiles, programme criteria, public disclosure boundaries and explicit export whitelist.
- Existing consent, Markdown, pagination, profile/security, embedding ZIP and live-face URL simulation retained.

Not implemented: database/API, real authentication or authorisation, multi-process locks, real challenge/security tests, live payments/payouts, append-only accounting journal, provider statements, Discord integration, GitHub synchronisation, deployed badge endpoints, scheduled background tasks or production hosting. No external account or service was created by this work.

Prototype data live in browser storage. Mock role switching and client clocks are intentionally editable. Permission and rate tests exercise proposed business rules; they do not turn this UI into a secure production system.

Delivery order for production:

1. Finalise role/relationship matrix, evidence policy, conflict/appeal rules and public/private schemas; keep proposed commercial values explicitly pending.
2. Implement application database, migrations, account identity/linking/recovery, server consent and object-level access. Add regression tests across all roles and removed permissions.
3. Implement transactional claims, collaboration, assessment/sign-off, public projection and atomic badge publication. Bound every list and write.
4. Implement private reports, abuse budgets and transactional notifications. Test reporter/operator separation and export leakage.
5. Publish the free community route after operational/security review. Add public reviewer references only with consent and substantiated claims.
6. Add optional priority only after provider, commercial terms, accounting, refund and payout decisions. Implement webhook/journal/reconciliation tests before any money flow.
7. Deploy independent one-way weekly mirror with safe recovery, least-privilege secrets and a public freshness indicator. Exercise outage, conflict and privacy-failure cases.

## 10. References

- [Operating model](./OPERATING-MODEL.md)
- [Existing portal requirements](./PORTAL-REQUIREMENTS.md)
- [Verification programme](./VERIFICATION-PROGRAMME.md)
- [Badge delivery](./BADGE-DELIVERY.md)
- [Prototype and field budgets](./portal-prototype/README.md)
- [OWASP ASVS](https://asvs.owasp.org/), a requirements reference, not a claim of certification.
- [OWASP WSTG](https://owasp.org/projects/web-security-testing-guide), a versioned testing-method reference.
- [OWASP authorisation guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
- [OWASP resource-consumption guidance](https://owasp.org/API-Security/editions/2023/en/0xa4-unrestricted-resource-consumption/)

## Public account profiles - addition from the founder

The founder requested GitHub-style public member profiles on 2026-12-09. `/profile` and `/profile/edit` are private management; `/people/:username` is public and readable without an account. Use a stable internal account ID, a unique case-insensitive handle and an explicit public projection. Never serialize the private profile/account object to a public endpoint.

Public fields: chosen display name, username, cropped avatar, bio, location, website and current public reviewer level. Public work consists of published records credited to that member; activity is derived from public records only. Do not expose sign-in email, private request counts, messages, reports, financial details or raw administrative audit. Business administrator privileges are not a public role badge. Users are told which editable fields are public.

Offer both `View public profile` for the saved page and `Preview public view` for the current draft. Preview must render the same public component/projection and must not persist or publish unsaved changes. It is not a switch that changes access controls. Save updates the profile explicitly. Public visitors never see edit, avatar upload or security controls; the owner may follow a separate edit link after authentication.

The prototype implements this locally, including safe external links, bounded paginated public work, missing-profile view and case-insensitive username validation/uniqueness. Production additionally needs server projections, unique indexed handles, privacy/consent policies, avatar storage/scanning and an explicit rename reservation/redirect policy. Current prototype renames invalidate the old handle; record credit stays linked by internal account ID.

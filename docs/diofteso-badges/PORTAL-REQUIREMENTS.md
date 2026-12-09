# DiOfTeSo portal requirements

Current founder requirements recorded on 8 December 2026. **DiOfTeSo operates its own accounts, case workflow, reviewer permissions, public records, notifications, and badge publication. A server-side bot exports approved public information to GitHub independently each week.** GitHub is a public mirror, not the live source of truth or the application's authentication authority.

The [original founder request](./PORTAL-FOUNDER-NOTES-2026-12-08.md) is preserved in full. This specification records all its capabilities and identifies decisions to clarify before implementation. The [delivery design](./BADGE-DELIVERY.md) describes current publication and export. The earlier Git-first architecture is retained as a historical proposal.

## Requirement coverage

| ID | Founder requirement | Detail |
| --- | --- | --- |
| R01 | Self-operated service with independent weekly GitHub updates | System ownership and public export |
| R02 | Server-local export bot authenticated with a GitHub token | System ownership and public export |
| R03 | Local registration, account name, and password | Accounts and linked identities |
| R04 | Google and GitHub sign-in limited to ordinary identity information | Accounts and linked identities |
| R05 | Social sign-in users must also initialise local credentials as a fallback | Accounts and linked identities |
| R06 | Local and provider sign-in resolve to the same internal account | Accounts and linked identities |
| R07 | Linked providers can support regaining access or resetting a forgotten local password | Recovery and time-based authentication |
| R08 | Users without either provider must enrol an authenticator recovery route | Recovery and time-based authentication |
| R09 | A proposed code changes every 30 or 60 seconds alongside the password arrangement | Recovery and time-based authentication |
| R10 | A separate second time-based layer is intended for actual 2FA | Recovery and time-based authentication |
| R11 | Structured case creation with form fields, tables, and references | Applicant portal |
| R12 | No file uploads | Content and transport boundaries |
| R13 | List and view one's own cases, and edit their current contents | Applicant portal |
| R14 | Record who edited and when, keeping only the latest case content | Editing and audit |
| R15 | Approved case detail includes embed, link, configuration, and download instructions | Approved records and badge guidance |
| R16 | Offer animated badge downloads and access to public assessment results | Approved records and badge guidance |
| R17 | Case conversations for questions and progress requests | Messages and notifications |
| R18 | An in-web notification bell opens a notification list | Messages and notifications |
| R19 | Safe redirects and server-side access enforcement | Content and transport boundaries |
| R20 | Selected Markdown features and structured Markdown or YAML export | Content and transport boundaries |
| R21 | Separate reviewer membership application using Markdown and profile or CV links | Reviewer membership |
| R22 | An accepted account gains reviewer privileges | Reviewer membership |
| R23 | All reviewers can browse the review queue and claim available work first | Queue ownership and collaboration |
| R24 | Stable database concurrency control prevents simultaneous case ownership | Queue ownership and collaboration |
| R25 | A claimed case is inaccessible to other reviewers by default | Queue ownership and collaboration |
| R26 | Its reviewer can open access for other reviewers to view, message, and assess together | Queue ownership and collaboration |
| R27 | Another authorised reviewer's view alone activates collaboration tracking | Queue ownership and collaboration |
| R28 | Administrators have unrestricted business control over cases and public records | Business administration |
| R29 | Administrators have relevant internal configuration controls | Business administration |
| R30 | Business admin access must not provide shell or arbitrary host execution | Business administration |
| R31 | Preserve the whole idea and refine uncertainties progressively | Original notes and decision register |
| R32 | Bilingual interface with English as the default | Interface and profile additions |
| R33 | Light and dark appearance with light as the default | Interface and profile additions |
| R34 | Minimal interface copy, fewer decorative tags, and GitHub-like case discussions | Interface and profile additions |
| R35 | A public home page and sign-out returning to that public site | Interface and profile additions |
| R36 | Avatar account menu, editable profile, and avatar image selection with crop and zoom | Interface and profile additions |
| R37 | A bordered search control with slash shortcut and a language icon opening an EN/VI menu | Interface and profile additions |

## System ownership and public export

The application database is authoritative for accounts, identity links, sessions, authenticators, case assignment, case content, messages, permissions, decisions, notifications, public records, and audit metadata. Private data remain within DiOfTeSo's infrastructure and backups.

The live website and SVG publisher use current approved application data. Publication and badge withdrawal do not wait for the weekly GitHub job. The Git repository contains only the approved public projection: structured record data, reviewed narrative, public references, status, and dates. A private case or message is not public merely because it can be represented as Markdown or YAML.

A local worker runs the weekly export with a dedicated repository-scoped credential. The founder's suggested GitHub token is retained as a valid design option; a narrowly scoped GitHub App installation token is another option to evaluate. User sign-in credentials and the exporter credential are separate. The job performs a controlled, rate-aware export rather than creating spam issues or a commit per page view.

Export is one-way from approved application data to the public repository. Do not automatically import Git changes into accounts, permissions, decisions, or live records. GitHub can remain available as an alternate public archive while the website is unavailable, with its snapshot date and link to the live record clearly shown. Choose the weekly day, time, and timezone before launch; no real automation is scheduled by this specification.

## Accounts and linked identities

Every person has one internal account ID with local credentials and optional Google and GitHub identity links. Roles and case ownership use this ID, not a mutable provider email, display name, or username.

Registration paths are:

1. Local signup: initialise the local account identifier and password, verify the configured contact channel, and complete the required recovery setup before full use.
2. First Google or GitHub sign-in: validate the provider response, retrieve the permitted basic profile information, and enter a limited onboarding session. The person must initialise their local identifier and password before accessing normal case functions. Repeating provider login must not reset that password.
3. Existing account linking: sign into the existing account, reauthenticate, and explicitly authorise adding the provider identity. Prove control of the provider as part of the link.
4. Returning provider login: resolve the provider's stable subject identifier to the existing internal account and apply that account's role, security state, and required challenges.

Store each provider link under a unique provider and stable subject pair. Google uses its validated issuer and subject claims; use GitHub's stable user ID for that provider. Profile names and avatars are optional. Email may be absent, private, changed, or unsuitable as proof; request and verify required local contact details when necessary.

Do not silently merge accounts because email addresses match. Resolve an existing-account collision through proof of control and an explicit linking process. Decide on a reviewed duplicate-account consolidation flow rather than automatically transferring cases between accounts. Removing the last provider must first satisfy the mandatory recovery setup for a local-only account.

Provider sign-in requests only the profile and email permissions needed for authentication. It does not request repository write permissions or turn a user into a reviewer because they belong to a GitHub organisation. Use standard OAuth or OpenID Connect libraries, response validation, state binding, provider-specific code-flow protections, and exact callback configuration. Tokens are never accepted merely by decoding their payload.

Local passwords are chosen by users, stored using a suitable adaptive password hash, and never synchronised to Google, GitHub, Git exports, or notification content. Provider identity links synchronise account access, not the providers' passwords.

## Recovery and time-based authentication

The founder requests two distinct time-based functions. Preserve that intent while keeping their purposes explicit:

Google Authenticator here means a compatible TOTP authenticator application. It is separate from Sign in with Google and does not require the portal to use Google's login service to validate each code.

| Function | Requested purpose | Design clarification |
| --- | --- | --- |
| Local password | A fallback credential even for social sign-in users | Remains a local password; do not invent a custom rotating password algorithm |
| First TOTP arrangement | Mandatory alternative setup for users without Google or GitHub, associated with forgotten-password recovery or password-plus-code access | Whether it is recovery-only or required at every local login still needs confirmation |
| Second TOTP arrangement | A separate layer intended for actual 2FA | Define enrolment, prompts, recovery, and the meaning of separation before implementation |

TOTP is a code generated from a secret and time step, not a mutation of the stored password. A 30- or 60-second period must be configured consistently between service and authenticator; choose one supported policy rather than accepting arbitrary client settings. A TOTP can be used with a password through separate input fields. Do not concatenate it into a new password or rotate the stored password every interval.

Two TOTP secrets in the same authenticator are not automatically two independent authentication factors. Both can be possession-based credentials exposed by the loss of the same device or backup. Separate their purposes, challenges, secrets if both are retained, and authorisation policies; do not market this as an additional independent factor without evidence of independence. Password plus an authenticator can provide two-factor authentication, while ordinary OTP use is not phishing-resistant. A future passkey option may be evaluated separately without removing the founder's requested TOTP flows.

For local-only accounts, the onboarding gate must require confirmation of the recovery authenticator setup. Design the lost-device and lost-provider route as well: provide independently generated recovery codes or a carefully controlled account-recovery process. This is an engineering addition needed to avoid permanent lockout, not a replacement for mandatory setup.

A successful login through an already linked Google or GitHub identity can establish a route to initiate a local password reset, subject to fresh provider authentication and the application's additional challenges. Provider login is not a guarantee that access can always be recovered, and must not silently bypass a required second factor. Do not let knowledge of an email address attach a new provider or reset local credentials.

Protect sensitive operations such as password reset, provider link or unlink, authenticator replacement, recovery-code regeneration, and staff role elevation with appropriate recent authentication. Notify the account owner of security changes and apply session revocation policies. An account must not become weaker simply by choosing the easiest fallback path.

Enrol authenticators only after proof of setup, protect their secrets at rest, limit attempts, reject code replay within the accepted window, and keep recovery and login challenges bound to their purpose and session. Store recovery-code verifiers rather than readable codes. Rate limits and one-time-use enforcement must work across concurrent requests and application instances.

These are proposed application controls, not a claim of NIST compliance or an assurance-level certification. See the authentication references below for the distinctions between factors, OTP, and recovery.

## Applicant portal

Ordinary users can create a verification case using structured fields for the subject, operator, requested relationship, applicable form answers, Markdown narrative, tables, and reference links. Validate required fields and scope before accepting a submission. No attachment or file-upload feature is included.

Provide a portal listing the user's own cases with status, assigned reviewer where appropriate, last update, and a link to the case detail. Users can edit the latest submitted content through the permitted editing rules and discuss the case with authorised participants. A user cannot view another applicant's private case by guessing an ID.

Keep a request or case ID separate from a public issuance ID. Drafts, submitted cases, reviewer applications, rejected requests, and discussions do not automatically become public records. A case can be approved for issuance, rejected with a reason, returned for more information, or withdrawn under the agreed workflow.

Editing a case already under review increments its concurrency revision and alerts the reviewer. If an assessment was prepared against an older revision, require a fresh acknowledgement or review of the changed content before the decision can be committed. If the applicant edits after approval, the change creates a pending reassessment or amendment; it must not directly mutate an already approved public record.

## Editing and audit

Keep the latest case body rather than a user-facing history of old bodies. Record metadata for creation and edits: actor, timestamp, case ID, action, request or event ID, and concurrency revision. Field names or change categories can be recorded without storing old and new content values. The numeric revision is a concurrency token, not a saved body version.

Record role changes, assignments, collaboration access, first collaborative views, messages, decisions, administrative overrides, public record changes, badge publication, and export outcomes. Audit records are separate from editable business content and ordinary administrators cannot rewrite them to hide their own actions. Administrative business deletion remains available while preserving an appropriate deletion event.

Do not log passwords, tokens, OTP codes, authenticator secrets, or private message bodies as generic activity logs. Messages are their own case content. Their edit and deletion policy still needs agreement. Database backups can contain earlier content, and Git keeps history of already published public snapshots; clarify those separately from the founder's no-case-version-history requirement. No automatic export of private edit logs is allowed.

## Messages and notifications

Each case has a conversation for the applicant and authorised staff to ask questions, supply permitted references, and request progress. Apply the same ownership and collaboration checks to message read, write, edit, and notification endpoints. A message is not an instruction for the server to fetch a URL or run a command.

Provide an in-web notification bell, unread count, paginated list, timestamps, read state, and links to relevant cases or public records. Initial events include case assignment, questions, applicant replies, material edits, collaboration participation, decisions, and security or account changes. Store notifications per recipient and deduplicate delivery retries.

Use internal destination types and resource IDs instead of accepting arbitrary redirect URLs. Check permission when opening a notification target. Role or collaboration removal must revoke access even if an old notification remains. Notification previews shown to a recipient must not expose content they can no longer view. Polling, server-sent events, or WebSocket delivery is a later implementation choice; the visible feature is required regardless of transport.

## Reviewer membership

Provide a separate portal form to apply for DiOfTeSo membership as a verification reviewer. The application contains Markdown describing the person, relevant experience, availability, and links to professional profiles, CVs, and work samples. Accept links rather than CV uploads. The application starts private to the applicant and authorised administrators unless publication is separately agreed.

An authorised approval elevates the existing internal account to reviewer status without creating a second account. Reviewer privileges come from the application's role assignment, not a Google or GitHub profile field. Record who granted the role and when. Support suspension or removal of the role and handling of cases still assigned to the member.

Reviewers directly assess and decide assigned cases under programme rules. The new proposal does not impose the old Git-first requirement that every decision await a separate maintainer's PR approval. A future second-review rule for particular high-impact decisions is an open policy choice and must not be silently added as a universal restriction.

## Queue ownership and collaboration

All active reviewers can browse the review queue. Expose suitable queue metadata for available and claimed cases, without making another reviewer's claimed private body, messages, references, or assessment visible. A reviewer may claim available work on a first-successful-claim basis.

Claim ownership in one short database transaction using a row lock or conditional update. The condition includes the eligible state and lack of an owner. Exactly one concurrent claimant succeeds. Return a clear already-claimed result to the others. Do not hold a database transaction open while a person reviews a case for hours or days; persistent assignment is the business lock.

All case endpoints enforce the assignment rule on the server. Until collaboration is opened, the applicant, assigned reviewer, and business administrators retain their permitted access; other reviewers cannot open the detailed case, assessment, messages, or edit endpoints. Hiding controls in the UI is insufficient.

The assigned reviewer can explicitly open the case to other eligible reviewers for viewing, discussion, and collaborative assessment. Represent view, comment, edit-assessment, and decision permissions explicitly. The founder's open collaboration mode permits the collaborative work described above; narrower access presets are an optional extension, not a substitute for that mode.

Track these events separately:

1. The owner opens collaboration, making permitted access available.
2. A different authorised reviewer successfully opens the case, even without messaging or editing. Record participation and mark collaboration active at this point.
3. Further authorised comments, assessment changes, or decisions are attributed to their actors.

Do not activate collaboration from a denied request, queue preview, crawler, prefetch, or repeated background read. Define a successful intentional detail view and deduplicate its participation event. This preserves the founder's view-alone rule without allowing accidental background traffic to produce false participation.

Use optimistic concurrency on edits to avoid lost assessment changes. A decision transaction checks current case state, ownership or collaboration permission, content revision, and assessment revision. If multiple authorised reviewers attempt a final decision, only one valid state transition succeeds; the others refresh rather than create conflicting records or duplicate badge IDs.

Closing collaboration revokes the extra reviewers' future access and writes. Preserve attribution of their actual contributions. Browser displays already loaded cannot be remotely erased, so do not describe permission withdrawal as erasing previously seen content. The owner can release a case, and administrators can reassign or override ownership with an audit event. The timeout and abandoned-case policy must be decided before implementation.

## Approved records and badge guidance

When a case is approved, produce the public record separately from private case contents. Include the subject and scope, results, named reviewer or collaborating reviewers, decision time, issue time, current state, and approved public references. Approval does not imply the whole case discussion is publishable.

The applicant's approved case detail includes:

- A link to the public assessment record and its current status.
- Copyable HTML for rectangular and shield embeds, both supported equally.
- Instructions for configuring the record link and stable image URL.
- Size, layout, and optional hover or flip instructions.
- An optional download of animated SVG artwork or an effects package.
- An explanation that downloaded local SVGs do not automatically follow later status changes; a live-status embed keeps the hosted image URLs.

Static badges are generated from approved application state when it changes, served by DiOfTeSo's static delivery infrastructure, and updated for withdrawal or expiry without waiting for GitHub. Keep the earlier decisions about revoked appearance, both formats, meaningful inactive labels, and progressively enhanced effects. The public page can link to the latest GitHub snapshot with its actual export timestamp.

## Content and transport boundaries

Support an explicit Markdown subset, including headings, lists, emphasis, tables, code blocks, and safe reference links. Store source text and render through a maintained parser with sanitisation. Disable raw HTML, executable diagrams or macros, dangerous URL schemes, embedded SVG or data payloads, and scripts. Code blocks are displayed as text and are never executed.

YAML or JSON is a structured export format generated from validated application data. If importing YAML is added later, use a safe parser, a fixed schema, and size and complexity limits; no custom object tags, includes, or executable behaviour. An export-friendly text format does not make all content public or trustworthy.

The no-upload requirement applies to applicant, membership, and case forms and must also be enforced at the API. Pasting or dragging files must not silently create attachments or data URLs. References are links. The subsequently requested avatar editor is a narrowly scoped exception for profile images, separate from case attachments. Automatic link previews, avatar proxies, screenshot fetching, and URL-based domain checks need separate SSRF-safe designs before being enabled; the application must not fetch arbitrary internal addresses on a user's behalf.

Validate notification targets, login return locations, and OAuth callbacks independently. Use relative internal destinations or fixed allowlists as appropriate, enforce CSRF protection and authenticated state-changing methods, and prevent open redirects. Authorisation applies equally to HTML, API, export, preview, notification, and collaboration routes.

## Business administration

Administrators can view and manage all business cases regardless of reviewer ownership, create and modify records, delete or withdraw inappropriate content, reassign cases, manage membership and account status, update badge states, and change the approved internal business settings. These operations stay audited and use appropriate step-up checks for sensitive changes.

Business administration is not host administration. Do not expose a terminal, shell commands, arbitrary SQL, arbitrary file paths, package installation, editable server templates, executable plugins, or user-configured commands. Business settings are validated fields rather than general configuration evaluation. Keep database migrations, deployment, operating-system access, and secret management outside the web admin feature set.

The web process, renderer, and exporter use separate least-privilege identities where practical. The exporter has repository credentials but no business authority to approve cases. User OAuth access does not grant host or repository publishing privileges. This is a required security boundary to implement and test, not a promise that software can never contain an execution vulnerability.

## Interface and profile additions

The founder's subsequent prototype feedback on 8 December 2026 adds English and Vietnamese localisation, English by default, and light and dark appearance with light by default. Use an icon-triggered language menu with the current choice indicated. Retain selected preferences without translating or changing applicant-authored content.

Keep the approved DiOfTeSo colour and badge design language while reducing repeated explanations, promotional callouts, decorative labels, and unnecessary action icons. In particular, send and submit buttons use text without paper-plane icons. Use GitHub-like Write and Preview tabs for case conversations. The header search has a bounded background, border, and neatly aligned slash shortcut.

Provide a public home and registry before login. Signing out returns to the public home. Clicking the avatar opens a menu with the profile, profile editing, security, public site, workspace, and sign-out actions. Profile information includes display name, username, bio, contact details, location, and a website reference with appropriate public/private distinctions.

Profile avatar selection is now explicitly requested. Offer a dedicated raster-image editor with crop, zoom, and rotation; position its change-image button below the avatar rather than awkwardly over the image. Enforce image type, byte and decoded-size limits and rasterise before production storage. Profile image handling does not enable attachment uploads in cases or membership applications. The frontend prototype stores a resized local image only; production upload, storage, processing and access controls remain to be implemented.

The [interactive prototype](./portal-prototype/README.md) demonstrates these flows with local sample data. It is not the account, authorisation, or publishing backend.

## Proposed data entities

| Entity | Main purpose |
| --- | --- |
| Account | Stable internal identity, profile, local credential verifier, status |
| Provider identity | Google or GitHub subject linked to one account |
| Authenticator and recovery credential | Purpose-bound enrolment, protected secret or recovery verifier |
| Session and authentication challenge | Expiring session state, reauthentication, replay control |
| Membership application and role assignment | Applicant narrative, decision, reviewer capabilities |
| Case | Latest structured content, owner, workflow state, concurrency revision |
| Case participant | Explicit access, collaborative participation, grant and removal events |
| Assessment and decision | Latest working assessment, evaluated revision, final decision metadata |
| Case message | Permitted conversation content and edit metadata |
| Notification | Recipient, event, internal target, unread state |
| Audit event | Actor, action, time, resource, request correlation, no credential data |
| Public record | Approved projection, stable issuance ID, scope, status, timestamps |
| Publication job | Approved source revision, generated artifact hashes, deployed state |
| Export run | Snapshot watermark, export time, Git commit, success or retry state |

These are domain responsibilities, not a final database schema or a technology selection.

## Decisions to clarify progressively

| ID | Open decision | Preserved requirement |
| --- | --- | --- |
| D01 | Is the first TOTP only for recovery, or required at every local login? | Mandatory alternative setup for accounts without linked providers |
| D02 | How is the separate second time-based layer enrolled and challenged, and does it use a separate authenticator? | The requested additional 2FA layer remains in scope |
| D03 | Which 30- or 60-second policy is used, and which clients are supported? | Time-based authenticator codes remain supported |
| D04 | What proof is sufficient when all providers and authenticators are unavailable? | A controlled recovery route must exist without silently bypassing MFA |
| D05 | What may applicants edit after submission or approval, and how are messages edited or deleted? | Latest case body plus edit metadata, no mandatory body-version archive |
| D06 | Who accepts reviewer applications, how are competencies assessed, and when is extra review required? | Approved users become directly participating reviewers |
| D07 | Is collaboration open to all active reviewers or a chosen subset; which decisions can each make? | Owner-controlled access and view-triggered participation |
| D08 | How are abandoned assignments released, reviewer departures handled, and disputes escalated? | One stable owner with audited admin override |
| D09 | Which exact public fields, references, and screenshots may be mirrored? | No file uploads and no private case export |
| D10 | Which weekly export schedule, credential, repository layout, and retry thresholds are used? | Independent server-local GitHub export each week |
| D11 | What content can admin delete permanently, and how are public withdrawal history and Git history handled? | Broad business authority with audit accountability |
| D12 | Are direct GitHub applications still accepted as an optional secondary intake channel? | The portal is authoritative; earlier GitHub-first intake is not assumed active |

## Delivery sequence and verification

1. Agree on the decision register without dropping requirements, then define role and state-transition tables.
2. Implement the account and linked-identity model, mandatory onboarding, recovery flows, sessions, and role boundaries.
3. Build cases, current-content edits and audit metadata, conversations, and notifications with object-level authorisation.
4. Implement transactional claims, reviewer isolation, explicit collaboration access, view attribution, and concurrent decision guards.
5. Implement approved public projections, static status-aware badges, download guidance, and business administration without execution features.
6. Implement the independent weekly export, schema validation, privacy checks, reconciliation, and recovery from failed Git writes.
7. Verify negative paths: duplicate provider linking, MFA bypass, concurrent claims and decisions, access after permission removal, guessed case IDs, unsafe Markdown and redirects, upload bypass, exporter leakage, and admin-to-host escalation.

## Account policies, list loading, and deletion

All local registrations and provider onboarding flows pass through the same Terms of service and Privacy & security review before workspace access. Direct workspace routes enforce the pending-consent state as well. Require an explicit unchecked agreement control after both documents have been opened. Production must record the authenticated account, document version, acceptance language and time on the server; browser storage is only the prototype demonstration. Updated policy versions require a new review.

Growing collections need bounded pages: registry, applicant cases, reviewer queue, administrative records, member applications, profile reviews and audit lists. Conversations load recent messages first and offer earlier messages separately. Dashboard, notification and search previews remain short bounded views. Production APIs must apply authorisation and filtering before pagination, cap the requested page size, use indexed queries, and return only the requested page with suitable metadata. Local array slicing in the prototype does not fulfil that server requirement.

Account deletion uses two separate confirmation dialogs. The second requires the exact phrase for the selected language before enabling confirmation. The prototype only clears local policy consent and signs out, preserving shared sample cases. Production deletion additionally needs fresh reauthentication, any required second factor, server-side validation and session revocation. Define treatment of associated public records before enabling real deletion; the confirmation dialogs are not themselves two-factor authentication.

## Third-party discrepancy reports

Public record readers can report a discrepancy after signing in and completing the current account-policy flow. Preserve a validated return destination so local and provider onboarding return to the selected record's report form. Read-only access to public records stays open. A report submission never grants case membership, private conversation access, reviewer rights or collaboration participation.

Keep reports as separate, private business objects: report ID, public record ID, linked case ID, authenticated reporter ID, current text and reference links, creation/update times, handling status and reviewer disposition. The reporter can receive a receipt and view only their own submission and a coarse status. They cannot enumerate reports or inspect the target's private case. A short acknowledgement in the form makes this access boundary clear. No file uploads are needed.

After a successful, idempotent report creation, enqueue a private review notification linked to the existing record/case. The case timeline can carry a system event referencing the report, without impersonating the reporter as a chat participant. The full report and reporter identity are visible only to the assigned reviewer and business administrators. Other case participants, including the operator, receive only a neutral summary or a reviewer-approved request for clarification. Existing private claim and collaboration boundaries still apply; report arrival and notification delivery do not count as reviewer participation. If the assigned reviewer is unavailable, administrators triage the report.

Suggested initial handling states are Received, Reviewing, Resolved and Dismissed. A report is an allegation to assess, not a finding. Report volume alone never changes a badge's status. A reviewer records the outcome; a separate authorised decision controls any published correction, suspension or withdrawal. Report text, reporter identity and private evidence are excluded from public registry pages, SVGs, manifests and weekly Git exports.

Start with configurable limits, for example one accepted submission per account per minute and three per account per day, with one open report per account/record. Retries use an idempotency key; duplicate content returns the existing receipt and does not generate more notifications. Add a broader IP budget for automated bursts without making a shared-IP quota the only gate. Verified contact, maximum text/link/body sizes, concurrency limits and backpressure supplement sign-in. Enforce limits across server instances before expensive processing, return HTTP 429 with Retry-After, and adjust thresholds from observed legitimate use. Logging in alone does not stop bulk account creation or bots.

Validate reference URLs without fetching them in the initial design; permit only supported public HTTP(S) links and never auto-load previews from arbitrary report input. Render supported Markdown safely, apply object-level authorisation to every report lookup, and protect authenticated writes against CSRF. Send a minimal, deduplicated notification and keep the report in private storage even when a notification retry is needed. The database transaction and outbox event should not leave a notification for an uncommitted report.

The prototype now saves report receipts in browser state, lists the reporter's own reports, provides assigned-reviewer/admin handling, emits neutral case events and simulates duplicate/time budgets. Sign-in, consent and validated return destinations remain in place. These are local demonstrations; server-enforced limits, durable private storage, object-level API authorisation and a transactional notification outbox are not implemented.

## Reviewer assessment articles

Below the public checklist, display a separately authored Markdown assessment, with a named reviewer and publication/update time. Do not derive it automatically from private case messages, applicant descriptions or third-party reports. Reuse the safe Markdown renderer with links, lists, tables and code; do not enable arbitrary HTML, scripts or automatic external-image loading.

The assigned reviewer, an explicitly authorised collaborator, or a business administrator can save the current private draft from the case view. Save draft and Publish are separate actions. Publication requires a public record, the latest saved draft revision and an explicit click. Reject stale revisions and unauthorised writes. Private drafts stay outside the public projection, badge manifests and Git snapshots. Updating a draft preserves the current published article until the next publication. Keep actor/time audit metadata; this does not require storing full private text history. Production enforces all of these boundaries on the server. The prototype now demonstrates this workflow locally.

Use the shared [prototype field budgets](./portal-prototype/README.md#assessment-articles-and-text-limits) for a first implementation. Names and short metadata use small bounds; messages/reports use 5,000, case Markdown 16,000, membership Markdown 12,000 and assessment Markdown 20,000. Enforce the same limits at the API and persistence boundaries, reject rather than silently truncate, and apply separate request-byte, link-count, storage and rate budgets. Display remaining character counts near the limit so forms stay quiet during normal typing.

## References

- [Current delivery design](./BADGE-DELIVERY.md)
- [Verification programme](./VERIFICATION-PROGRAMME.md)
- [Original founder notes](./PORTAL-FOUNDER-NOTES-2026-12-08.md)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [OWASP Multifactor Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html)
- [NIST SP 800-63B](https://pages.nist.gov/800-63-4/sp800-63b.html)
- [Google OpenID Connect](https://developers.google.com/identity/openid-connect/openid-connect)
- [GitHub authorisation flows](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps)
- [OWASP Unvalidated Redirects and Forwards](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html)
- [OWASP API resource consumption](https://owasp.org/API-Security/editions/2023/en/0xa4-unrestricted-resource-consumption/)
- [OWASP object authorisation](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)


## Reconciled roles and programme extension

The [2026-12-09 specification](./IDEA-RECONCILIATION-2026-12-09.md) separates personal, review and administrative portals, adds the proposed Contributor / Reviewer / Lead progression, private report handling, criterion evidence gates and illustrative priority/statement flows. The application owns the operational data. GitHub is only a one-way public mirror; no Git-based operational source is introduced. Commercial values and real payment/payout integration remain pending.

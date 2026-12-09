# DiOfTeSo portal prototype

Interactive frontend prototype for reviewing the verification programme before backend implementation. Uses React 18, TypeScript, Vite, Tailwind, React Router, i18next, Lucide, and the approved DiOfTeSo SVG assets.

## Run

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5188. The public home is at `/#/`; the working area is at `/#/workspace`. The home page's workspace link opens the local simulation directly. English and light theme are the defaults. Appearance choices are stored on the browser.

## Explore

Quick mock sign-in: username `demo`, password `Demo12345!`. The prototype accepts any non-empty username and a password of at least eight characters; these are not real account credentials. Open the avatar menu and choose Switch preview role to try applicant, reviewer, and administrator workflows. The choice opens the Personal, Reviewer or Administration overview and survives refresh in this tab. The sidebar selector uses the same role choices. Sign-out and reset return to the applicant role. These switches exist only for mock testing and must not be used as production role assignment.

- Public home, programme explanation, registry, record detail, and badge embed configuration.
- Applicant requests, Markdown editing and preview, conversations, notifications, and membership applications.
- Reviewer claims, private assigned cases, explicit collaboration, view-triggered participation, and decisions.
- Administrator record status changes, membership decisions, activity log, and simulated GitHub exports.
- Account menu, profile editing, local avatar selection with crop, zoom and rotation, linked sign-in settings, and authenticator setup screens.
- Language menu with English and Vietnamese, light/dark appearance, and responsive layouts.
- Terms and Privacy & security pages, plus a shared consent dialog before workspace access. Both documents must be opened and the agreement checkbox selected. Local sign-up and simulated provider onboarding ask again; direct workspace links also pass through the gate. The preview records the policy version, mock account, language and acceptance time locally.

Long lists are paginated: registry, case lists, admin records and applications, and profile reviews use 12 items per page; activity lists use 20. The membership sidebar uses four applications per page. Conversations initially show the latest 20 messages with a control to load earlier ones. Dashboard, profile activity, notification and search previews remain bounded short lists. A single-page collection shows its range without unnecessary navigation buttons.

Pagination here limits rendering of local mock data. It does not replace API/database pagination: production needs server-side access checks, filtering, indexed queries and capped page sizes, rather than downloading the entire dataset. Snapshot and list downloads are separate explicit actions.

Use the role selector in the working area's sidebar to try both reviewers and the administrator. To try privacy boundaries, claim an unassigned case as one reviewer, switch to the other reviewer, then open collaboration as the assigned reviewer. Another permitted reviewer's intentional case view is recorded as participation.

The reset control in the sidebar restores sample business data. Signing out preserves those data and returns to the public site. Case and membership forms accept text and links; only the separate avatar editor accepts image files.

## Badge integration

Open a public record or an approved case's Badge & integration tab. Choose shield or rectangular, select a shield size and optional flip, then copy the generated code or download the integration ZIP. The enhanced copy includes a versioned hosted CSS link. The ZIP self-hosts that CSS and provides a selected fragment, full HTML example, plain example, shield flip example, public manifest, EN/VI instructions and licence notices. It requires no framework or JavaScript on the recipient site.

Both SVG faces keep their HTTPS record URLs in the code and ZIP. No frozen badge SVG is bundled. The preview uses local artwork with current mock status; it shares the portable CSS with the pack. Touch, reduced motion and unsupported 3D transforms keep a static front with an ordinary record link. A separate Download SVG snapshot action saves the current local artwork and does not track later status changes.

The default publisher is the reserved `https://diofteso.example` placeholder. An HTTPS origin can be configured, but this prototype does not deploy or validate that publisher's endpoints. Production must publish the front and reverse for each record and update BOTH on suspension or revocation, with suitable caching. CSS cannot supply status enforcement or refresh an image already loaded in an open tab. See [Badge delivery](../BADGE-DELIVERY.md).

## Simulation boundaries

All authentication, permissions, decisions, notifications and exports are browser-side demonstrations. They are not production security controls. Sign-in providers, email, GitHub publishing and a backend are not connected. Enter test credentials only; passwords and OTP inputs are not retained. The authenticator setup demonstration accepts `123456`.

Policy text is a bilingual draft for this prototype. Agreement in the preview is non-binding; production policies, account-scoped acceptance records and server-side enforcement still need implementation and review. Browser storage can be edited or cleared and cannot prove real consent.

Account & security includes a two-dialog account deletion demonstration. The second dialog requires the exact phrase `I agree` or `tôi đồng ý` for the active language. Confirming clears that mock account's local policy consent and signs out; it preserves the shared sample cases and does not delete a server account. Real deletion needs backend implementation and reauthentication.

Business data and resized avatar images are stored in this browser's localStorage. No application data are sent to an external service. A user's deliberate click on a reference link may open that external website. The profile editor rasterises accepted PNG, JPEG or WebP images to a small local avatar.

Domains ending in `.example`, issuance IDs and review findings are sample data. Embed code uses the reserved `diofteso.example` hostname as a configuration example. The SVG downloads reuse the approved vector artwork; downloaded copies do not update themselves when record status changes. Production hosted state-aware delivery is described in [Badge delivery](../BADGE-DELIVERY.md).

## Discrepancy reports

The public report action redirects signed-out visitors to sign-in and returns them to the selected record. Local and simulated provider onboarding preserve that validated return path through policy consent. The report form asks the sender to acknowledge that submitting does not grant private case or chat access. Submission remains a labelled simulation; report storage, receipts, reviewer triage, notifications and server-enforced rate limits are specified in [Portal requirements](../PORTAL-REQUIREMENTS.md) and are not yet connected.

## Separate workspaces

The sidebar workspace selector changes work context while retaining the same mock account and its permissions. Everyone has Personal workspace. Reviewers additionally have Reviewer workspace; administrators have all three. Changing workspace never grants a role. Prototype role switching is separate, labelled in the avatar menu and sidebar, and stored only for the current browser tab. Remove that testing mechanism from production.

- Personal: overview, own requests, public registry, membership and account settings.
- Reviewer: review overview, unassigned new requests, assigned work, explicit collaborations, completed reviews and published records.
- Administration: overview, public records, all cases, membership decisions, GitHub publication and audit activity on separate routes.

Reviewer/admin case and record links retain their workspace context. Personal cases show applicant actions; assessment editing, claim, collaboration and decision controls are available in authorised workspaces. Routes and case queries check the mock role before displaying data, and private case ownership remains enforced. Search and notification previews use the current workspace's permitted case collection. These frontend checks still require server enforcement in production.

## Assessment articles and text limits

Assigned or explicitly collaborating reviewers and administrators can write an assessment in the case's Submission tab. The Markdown editor has Write/Preview modes, private Save draft and separate Publish assessment actions. Publication requires an approved public record and a saved, unchanged draft. Stale draft revisions are rejected. Saving a later draft leaves the previously published article intact until publication. Public records and JSON snapshots include only the published article, author and publication time, not the draft or case conversation. Markdown uses the existing safe renderer with raw HTML and images disabled.

Shared field limits live in `src/domain/limits.ts`. HTML controls use the same limits as business-command validation; oversized writes are rejected without silently truncating stored content. Long-text counters appear only above 90% of the limit. Browser-side validation remains a demonstration and must be mirrored on the production server.

| Field                                               | Maximum |
| --------------------------------------------------- | ------: |
| Display/project name                                |      80 |
| Username                                            |      40 |
| Email or sign-in identifier                         |     254 |
| Profile bio                                         |     300 |
| Location                                            |     100 |
| Website/reference input or publisher origin         |   2,048 |
| Normalised domain hostname                          |     253 |
| Search query                                        |     200 |
| Password                                            |     128 |
| Case description                                    |  16,000 |
| Membership application                              |  12,000 |
| Message, decision explanation or discrepancy report |   5,000 |
| Reviewer assessment                                 |  20,000 |

These are application budgets, not universal web standards. Browser `maxLength` and the prototype string checks count UTF-16 code units. Preserve Unicode content and enforce compatible semantic and request-byte limits on the server. Passwords must never be silently truncated. Avatar uploads have separate image size/crop rules. Rate limits, storage quotas and request-body caps complement per-field limits.

## Checks

```sh
npm test
npm run build
```

The workflow checks cover competing claims, case isolation, collaboration attribution, stale decisions and edits, single issuance, revoked permissions, administrator status changes, Markdown output, and language switching. Actual backend enforcement, OAuth, recovery and storage security need separate implementation and review.

The preview uses native canvas for the avatar editor, adapting the crop/zoom/rotation approach already used by the IT Supporter frontend. Original frozen badge releases remain unchanged. See [third-party notices](./THIRD-PARTY-NOTICES.txt) for the Phosphor notification icon and fflate ZIP library.


## Programme workflow extension - 2026-12-09

See the [reconciled specification](../IDEA-RECONCILIATION-2026-12-09.md). Application data is authoritative; no GitHub source-of-truth or runtime dependency was introduced.

Use the labelled preview-role selector (sidebar or avatar menu): Member Canh, Lead Canh, Reviewer Minh, Admin Canh and Contributor Linh. Workspace selection only changes task context; it does not grant capabilities. A reviewer cannot claim or independently approve their own request. Use Reviewer Minh to claim Aster Tools, which belongs to Canh. For contributor-to-lead sign-off, claim Cedar Community as Contributor Linh, complete criteria, then switch to Lead Canh. Contributors collect evidence and request lead sign-off; qualified reviewers can publish. Existing seeded self-issued records are demonstrations, not independent checks.

New views: personal `/reports` and `/billing`; review `/review/signoff`, `/review/reports`, `/review/earnings`; admin `/admin/reviewers`, `/admin/reports`, `/admin/finance`; public `/reviewers` and `/transparency`.

Reports are separate mock objects with own receipts, assigned/admin handling, neutral case events, a shared response, one open report per account/record and illustrative one/minute + three/24-hour budgets. Reporters never join the target conversation. Raw reports and criterion evidence are excluded from the public snapshot.

The criterion editor records private evidence and separate public notes. Unrecorded seed findings remain unrecorded. Required criteria block approval; text completeness is not a real security test. Contributor drafts require qualified sign-off. Business commands recheck current membership; suspended/unknown reviewers cannot claim.

Priority is a simulation: example USD 15, illustrative 70/30 split, no provider, no funds. A documented final review becomes eligible for a simulated monthly statement. Duplicate settlement and overwrite of settled refunds are rejected. A live accounting journal, payments, chargebacks, refunds and payouts remain backend work. Public totals contain no buyer identity.

All data remains local browser state. These rules model intended business behaviour, not production authentication, confidentiality, rate limiting or transaction isolation. No GitHub/Discord/payment connections or deployment were created.

## Public account profiles - 2026-12-09

Public profile URLs are `/people/:username`, accessible without sign-in; `/profile` remains the private management page. Anyone can view another profile by its link. Reviewer directory and record credit links lead to the same public profile, with legacy reviewer-ID links redirected. Public view uses a deliberately selected projection: display name, username, avatar, bio, location, website and active public reviewer level. It shows published record work and activity derived only from published records. It does not show sign-in email, private request counts, raw operational audit, case messages, reports, financial data or security settings.

`View public profile` opens the saved public page. `Preview public view` renders exactly the same profile component in a dialog; while editing, it uses the current unsaved draft without publishing it. Save profile updates the mock public view. Username validation and case-insensitive uniqueness protect lookup; HTTP(S) links with embedded credentials are rejected. No arbitrary external avatar URLs are rendered. Production requires server-side public projections, database uniqueness and a handle rename/redirect policy; mock storage is still not a confidentiality boundary.

## Shared Markdown editor

New requests, request edits, membership applications and reviewer assessments share the same toolbar and safe preview. Bold, italic, heading, lists, quote, link, table and code operate on the selection; Ctrl/Cmd+B, I and K are supported. The toolbar never submits the surrounding form. Insertions that exceed the field budget are refused instead of truncating content. Assessment draft saving and explicit publication retain their separate permissions and revision checks.

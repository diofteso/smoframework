# DiOfTeSo verification programme

Current direction from 8 December 2026. **The programme provides free community verification backed by public records, named reviewers, and published criteria. DiOfTeSo operates the portal and authoritative database; GitHub receives a public snapshot independently each week.** The website, portal, bot, and delivery service remain planned work. Existing badge artwork is available separately.

The complete [portal requirements](./PORTAL-REQUIREMENTS.md) and [original founder request](./PORTAL-FOUNDER-NOTES-2026-12-08.md) govern the new account, case, membership, and collaboration design. The [earlier Git-first proposal](./history/2026-12-08-git-first/VERIFICATION-PROGRAMME.md) is preserved as history.

DiOfTeSo is an independent collective whose members collaborate under a shared brand. SMO remains a product in development. This programme is a branch of DiOfTeSo's services, alongside individual members' security and engineering engagements.

## Purpose and meaning

Applicants submit a website or project for review. DiOfTeSo checks control of the subject, information about its operator, and the applicable published criteria. An approved record explains exactly what was examined and what the reviewer established.

The programme records evidence of an identifiable operator, transparent operations, suitable practices for the declared purpose, and specified technical checks. It does not certify universal legal compliance, commercial honesty, or freedom from vulnerabilities. Requirements concerning an organisation, licence, or platform must name the actual evidence checked and the applicable context. An individual or informal project can be eligible without being a company.

The founder's design combines a public record for each issuance, a self-operated request and review portal, hosted SVGs generated when approved records change, and a weekly public GitHub archive. The badge is an entry point to the evidence. Git history makes exported public snapshots inspectable outside the DiOfTeSo website, with their snapshot age visible.

## Labels and formats

| Label | Basis for issuance | What the record communicates |
| --- | --- | --- |
| Verified | Completed review against the published criteria for the subject and scope | Ownership or control, operator information, and the checks actually completed |
| Protected | An active security support relationship with named participants and an agreed scope | Who provides support, what it covers, and whether it remains active |
| Collab | A documented collaboration with contributions and participants identified | The actual relationship and work performed together |

These labels describe separate facts, not ascending assurance levels. A subject can have multiple records for different relationships. Protected or Collab does not automatically qualify a subject for Verified.

Rectangular and shield formats have equal priority and refer to the same record for a given issuance. The normal rectangular display is 175 x 45 px. The normal shield display is 128 x 128 px. Optional shield effects use a shared reverse design. Follow the [brand guidelines](./BRAND-GUIDELINES.md), [rectangular kit](./v1.1.0/README.txt), and [shield kit](./shield-v1.0.0/README.txt).

## Free access and sustainable operation

The initial community Verified route is free. Review depends on volunteer capacity and eligibility; submission does not guarantee acceptance or a completion date. Payment, sponsorship, or donation must not buy a passing result or block corrections and reports.

Separate paid engagements can cover deeper assessments, remediation, hardening, or ongoing support. A paid engagement still needs the relevant evidence before any label is issued. The public record discloses whether the subject is a client, collaborator, or project maintained by the reviewers.

Likely early applicants include independent developers, small studios, student projects, and community services. They receive useful feedback and a reusable public account of what was verified. DiOfTeSo can gain demonstrable work, contributors, professional relationships, and opportunities for separate service engagements. These are hypotheses to test, not promised acquisition or revenue outcomes.

Start with a small pilot of roughly 5-10 subjects. Measure review time, correction effort, record freshness, reports handled, and whether operators and visitors find the records useful. Set intake limits from that evidence before expanding.

## Public criteria

Publish a versioned checklist before accepting requests. It must explain applicability, evidence requirements, decision rules, exclusions, and review triggers. Avoid vague pass conditions such as "a suitable platform" without a testable definition.

The initial checklist should cover:

- Control of the exact domain or project, using a time-limited challenge such as DNS TXT or a file at a specified path. Domain control alone does not establish a person's real-world identity.
- Operator transparency, including the declared operator, working contact channel, purpose, and any identity or organisation facts that can actually be corroborated.
- Practices relevant to the site's function, such as clearly described service delivery, support, privacy information, or handling of account data. Mark applicability per subject.
- Basic technical checks within the authorised scope, including HTTPS, suspicious redirects, impersonation indicators, and the selected security configuration checks.
- Functional observations where relevant, using permitted test accounts and data. A screenshot of a working function records an observation; it does not prove every transaction will succeed.

Each criterion has a result, method, date, evidence reference, and reviewer. Distinguish `verified`, `operator_declared`, `not_verified`, `failed`, and `not_applicable`. Missing evidence cannot become a pass. Record unresolved limitations. Agree on the actual passing rules before launch; do not silently inherit the requirements of a full penetration test.

OWASP ASVS can inform selected security requirements, and WSTG can inform testing methods. Record the versions and selected controls when used. Using those references does not make this an OWASP-issued certification.

## Portal requests and account access

Applicants use DiOfTeSo's portal to submit structured verification cases, maintain their latest case contents, discuss progress, and receive in-web notifications. Accept selected Markdown features, tables, and safe reference links. No file uploads are included.

The service manages its own internal accounts and local passwords, with optional Google and GitHub sign-in linked to the same account. Even social sign-in users must initialise their local credentials as a fallback. Mandatory recovery setup for local-only users, the proposed first TOTP function, and the separate actual 2FA layer are captured in the [portal requirements](./PORTAL-REQUIREMENTS.md), including the ambiguities still to resolve.

A case ID tracks intake; the public issuance ID is assigned after approval. Pending and rejected requests are not represented as issued badges. Case content, messages, accounts, and notifications are private operational data unless specific content has been approved for public release.

The earlier GitHub issue intake remains a historical option. Whether it continues as a secondary channel must be explicitly decided. GitHub accounts are not required for local portal membership, and the weekly public mirror does not control current review decisions.

## Membership and reviewer roles

DiOfTeSo welcomes applications to join the collective as working members with defined responsibilities. Applicants submit Markdown about their experience and links to professional profiles, CVs, or work samples through a separate portal form. This is membership in the working organisation, not merely joining a discussion community, and does not imply employment.

An approved application elevates the existing account to reviewer status. Define the accepting authority, competency checks, supervision, voluntary workload, and any compensation policy before launch. Relevant credentials support an application but are not automatically proof of competence. Any trial uses authorised demonstration subjects or sanitised cases.

Reviewers browse queue metadata and claim available cases on a first-successful-claim basis. The claim is atomic, and detailed access is restricted to the applicant, owner, and administrators until the owner opens collaboration. Another authorised reviewer's intentional detail view is enough to activate recorded collaboration, even before a comment or edit.

Reviewers directly assess and decide cases within their assigned or granted scope. The former requirement for a separate maintainer's Git PR approval is superseded. Extra review for selected decisions remains an explicit policy choice. Administrators retain audited business authority across cases; publishing automation and the weekly export bot cannot make verification judgements.

Public reviewer attribution reflects actual participation. Disclose conflicts of interest and relationships to the subject. Define recusal and administrative reassignment without suggesting that all contributors independently reviewed every record. See the [portal requirements](./PORTAL-REQUIREMENTS.md) for the exact ownership, access, concurrency, and collaboration controls.

## Review and issuance workflow

1. Accept a validated portal case and make suitable metadata available in the review queue.
2. Allow one eligible reviewer to claim it transactionally, then enforce exclusive detailed access by default.
3. Verify authority and subject control, agree on the permitted scope, and perform the applicable checks with recorded methods and references.
4. Exchange questions and updates in the case. Record edit timestamps and actors while keeping the latest case body; reassess changed submissions before deciding.
5. If the owner opens collaboration, allow authorised reviewers to view, message, and assess together. Attribute participation and enforce current permissions on every operation.
6. Commit a decision against the current case and assessment revisions. Only one valid final transition succeeds, even during concurrent collaborative decisions.
7. Prepare and approve the public projection separately from private case contents. Generate the live record and badge artifacts from authoritative application state.
8. Give the applicant the public record link, embed and configuration instructions, and optional animated artwork or effects download.
9. Export the approved public snapshot to GitHub through the weekly local job, independently of live publication.
10. Handle amendments, reports, expiry, support changes, and withdrawal through audited application workflows and immediate live badge publication.

## Public registry and individual records

Use `/registry` for search and filtering. Clicking a badge opens `/verify/DOTS-VP-YYYY-ID` directly, rather than sending the visitor to an unfiltered list. IDs are stable, unique, and never reused. The namespace resembles a structured registry identifier but is separate from CVE and other existing programmes.

Use `DOTS-VP-YYYY-NNNN`, for example `DOTS-VP-2026-0001`. The year is the UTC year of issuance. The sequence starts at 1 for each year, is padded to at least four digits, and expands naturally: `9999` is followed by `10000`. Suspension, revocation, correction, and renewal of the same record retain its ID. Production issuance must allocate the yearly sequence atomically in the database, enforce a unique ID, and preserve allocated numbers even if a record is withdrawn. Never derive production IDs from a row count or reuse gaps. The frontend prototype only demonstrates the numbering convention locally.

| Field group | Public content |
| --- | --- |
| Identity | Issuance ID, label, subject name, exact domains or project identifiers, and operator's approved public identity |
| Scope | Purpose, criteria version, checks included, exclusions, and relationship to DiOfTeSo |
| People | Reviewer, approving representative, their roles, and any disclosed conflict of interest |
| Results | Criterion results, methods, evidence references, limitations, and unresolved observations |
| Evidence | Approved links, redacted screenshots, capture times, and optional content hashes |
| Time | Review start and completion, issuance, last review, last update, and next review or expiry where applicable |
| State | Current status, effective time, reason for status changes, and linked replacement record where applicable |
| History | Current public update and status history, plus a dated GitHub snapshot link |
| Feedback | Correction, appeal, and private security reporting routes |

Store timestamps in UTC and show the timezone in the interface. The public reviewer identity can be a stable professional handle; the person remains identifiable and accountable within the programme. Do not publish identity documents as proof of accountability.

The current public record on DiOfTeSo's website is the authoritative explanation of what the badge represents. The weekly GitHub archive shows a dated exported snapshot. An image alone cannot prove that the embedding website is the approved subject. Visitors must be able to compare the current hostname with the scope shown on the record.

## Status and corrections

| Status | Meaning | Badge behaviour |
| --- | --- | --- |
| Active | The issued relationship or verification remains current under its policy | Show the appropriate active label |
| Needs review | A material change or credible report requires reassessment | Show a distinct non-active status until resolved |
| Suspended | Reliance on the current issuance is temporarily withdrawn | Show Suspended rather than an active label |
| Expired | A stated validity or support period has ended without renewal | Show Expired |
| Revoked | The issuance has been withdrawn | Show Revoked and preserve its history |

Rejection is an intake outcome, not an issued status. Unknown IDs must never produce an active badge. Withdrawal stays traceable through public status metadata and approved export history. Define reactivation, replacement issuance, deletion, and administrator override rules explicitly before implementation. Every status transition records a reason, actor, effective time, and audit event.

The founder's proposed revoked shield uses the shared reverse, a dark overlay, and an explicit Revoked label. The rectangular format needs an equivalent state. Status must remain understandable without relying on darkness or colour alone. Needs review, Suspended, and Expired must not be presented as Revoked. These are new variants to design; the approved active artwork and shared reverse stay unchanged.

A report opens a review; it does not automatically rewrite the record or label the operator as malicious. Provide an appeal and correction process, redact report content appropriately, and distinguish allegations from established findings. Important state changes stay visible in history. Website ownership changes and new domains trigger fresh control checks.

## Public evidence and private material

The approved public record, dates, conclusions, public reviewer identities, and approved references are published on the live website and included in the weekly public repository snapshot. Private case content, messages, account data, and internal audit events remain separate. The current scope has no file uploads. A reference to an externally available screenshot can be included only after publication review, permission where required, and confirmation that it exposes no private data or unresolved exploit details.

Do not accept arbitrary applicant-supplied HTML or SVG into the publishing pipeline. Render narrative content safely and use approved asset types. Check screenshots and other media before publication. Public repositories and their history make accidental disclosures difficult to reverse, so sanitisation occurs before commit.

Publish programme criteria and operational code under explicit licences. Establish separate terms for submitted evidence, screenshots, and badge trademarks; an open-source code licence does not automatically license every applicant's material.

## Implementation sequence

1. Resolve the portal decision register while preserving every founder requirement, and finalise criteria, reviewer authority, publication policy, and appeals.
2. Build internal accounts, local and linked-provider onboarding, purpose-bound recovery and authentication flows, sessions, and permissions.
3. Build cases, latest-content editing and audit metadata, reviewer applications, conversations, and notifications without file uploads.
4. Implement transactional case claims, reviewer isolation, explicit collaboration, participant attribution, and concurrent decision controls.
5. Implement business administration without host execution features, approved public records, and status-aware static badge publication.
6. Package basic and enhanced embeds, animated downloads, configuration instructions, and accessible fallbacks.
7. Build the independent weekly GitHub export and monitor snapshot age, failures, privacy exclusions, and reconciliation.
8. Run a small pilot and revise review criteria, capacity, recovery policies, and operational safeguards from evidence.

## References

- [Operating model](./OPERATING-MODEL.md)
- [Full portal requirements](./PORTAL-REQUIREMENTS.md)
- [Original founder request](./PORTAL-FOUNDER-NOTES-2026-12-08.md)
- [Historical Git-first programme proposal](./history/2026-12-08-git-first/VERIFICATION-PROGRAMME.md)
- [Badge delivery and public storage](./BADGE-DELIVERY.md)
- [OWASP ASVS](https://owasp.org/projects/asvs)
- [OWASP Web Security Testing Guide](https://owasp.org/projects/web-security-testing-guide)
- [OpenSSF Best Practices Badge](https://openssf.org/projects/best-practices-badge/), an example of a free criteria-based programme; its self-certification model differs from DiOfTeSo's proposed reviewer-led process.
- [GitHub repository security advisories](https://docs.github.com/en/code-security/concepts/vulnerability-reporting-and-management/repository-security-advisories), for private reporting support where enabled and applicable.

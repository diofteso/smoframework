> Historical Git-first proposal from 8 December 2026. Superseded by the founder's self-operated portal and weekly public export design. See [current portal requirements](../../PORTAL-REQUIREMENTS.md) and [current delivery design](../../BADGE-DELIVERY.md).

# DiOfTeSo verification programme

Design agreed in discussion on 8 December 2026. **The programme provides free community verification backed by public records, named reviewers, and published criteria.** The registry, request repository, website, and delivery service are planned work. The existing badge artwork is available separately.

DiOfTeSo is an independent collective whose members collaborate under a shared brand. SMO remains a product in development. This programme is a branch of DiOfTeSo's services, alongside individual members' security and engineering engagements.

## Purpose and meaning

Applicants submit a website or project for review. DiOfTeSo checks control of the subject, information about its operator, and the applicable published criteria. An approved record explains exactly what was examined and what the reviewer established.

The programme records evidence of an identifiable operator, transparent operations, suitable practices for the declared purpose, and specified technical checks. It does not certify universal legal compliance, commercial honesty, or freedom from vulnerabilities. Requirements concerning an organisation, licence, or platform must name the actual evidence checked and the applicable context. An individual or informal project can be eligible without being a company.

The founder's design combines a public record for each issuance, GitHub requests, an accessible website, and hosted SVGs generated when records change. The badge is an entry point to the evidence. Git history makes the approved public record inspectable outside the DiOfTeSo website.

## Labels and formats

| Label | Basis for issuance | What the record communicates |
| --- | --- | --- |
| Verified | Completed review against the published criteria for the subject and scope | Ownership or control, operator information, and the checks actually completed |
| Protected | An active security support relationship with named participants and an agreed scope | Who provides support, what it covers, and whether it remains active |
| Collab | A documented collaboration with contributions and participants identified | The actual relationship and work performed together |

These labels describe separate facts, not ascending assurance levels. A subject can have multiple records for different relationships. Protected or Collab does not automatically qualify a subject for Verified.

Rectangular and shield formats have equal priority and refer to the same record for a given issuance. The normal rectangular display is 175 x 45 px. The normal shield display is 128 x 128 px. Optional shield effects use a shared reverse design. Follow the [brand guidelines](../../BRAND-GUIDELINES.md), [rectangular kit](../../v1.1.0/README.txt), and [shield kit](../../shield-v1.0.0/README.txt).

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

## Requests through GitHub and the website

The proposed repository is `diofteso/verification-program`. This name is a deployment proposal, not an existing service created by this documentation.

Provide an issue form for applications with subject URL, requested label, project purpose, public operator identity, contact route, and agreement to the review scope and publication policy. Explain what can be public before submission. Keep identity documents, credentials, private contact details, and vulnerability evidence out of public issues.

Use issue templates and labels for triage, duplicate detection, incomplete requests, and moderation. Limit repeated submissions per subject, prohibit spam, and publish the queue policy. A GitHub account or issue is not proof of domain control.

The website provides an equivalent request form and a private route for sensitive material. It feeds the same review process and must deduplicate applications from both channels. Publishing a GitHub issue from a web form requires the applicant's explicit agreement; a private form must not silently publish its contents.

A request ID tracks intake. The public issuance ID is assigned only after approval. Pending and rejected requests are not listed as issued badges. Public issue status describes workflow, not verification success.

## Membership and verification roles

DiOfTeSo welcomes applications to join the collective as working members with defined responsibilities, including website verification. This is a route to membership and accountable participation, rather than simply joining a discussion community. Members remain independent under the shared brand; joining does not imply employment or authority over every DiOfTeSo project.

Provide a separate GitHub issue form called `Member application`, labelled `membership`, with a requested role such as `Verification reviewer`. Keep this distinct from requests to verify a website. Ask for the applicant's public professional handle, relevant experience or work samples, areas of interest, expected availability, and acknowledgement of the review and confidentiality policies. Sensitive identity or contact information goes through a private channel.

The proposed application process is:

1. An applicant opens a membership issue and selects the work they want to undertake.
2. A maintainer reviews their experience, discusses expectations, and checks relevant claims where needed. Certifications can support an application but are not a universal requirement or proof of competence on their own.
3. The applicant completes a bounded exercise using an authorised demonstration subject or sanitised case. No unsolicited testing of third-party websites is part of recruitment.
4. Accepted applicants contribute under supervision before receiving independent review responsibilities. Record the acceptance decision and agreed role; submitting an issue does not automatically grant membership or organisation access.
5. A maintainer grants only the access needed for the role, identifies the person's reviewer handle, and documents their permitted scope. Review assignments and access can change or end, with historical work still attributed accurately.

| Role | Responsibility | Authority boundary |
| --- | --- | --- |
| Request triager | Check completeness, duplicates, and routing | Cannot declare a subject verified |
| Verification reviewer | Perform assigned checks and propose evidence-backed records | Cannot approve their own record or publish badges solely by virtue of membership |
| Approving maintainer | Review evidence, conflicts, and issuance or status decisions | Acts within the programme's documented approval policy |
| Publishing automation | Generate and deploy outputs from approved records | Cannot make verification judgements |

The same member can hold multiple roles where policy allows, but role combinations and self-related assessments must be disclosed. Prefer separate assessment and approval, and apply the existing disclosure rule when a small team cannot provide that separation. Members recuse themselves from review decisions where their relationship with the subject creates a conflict; another authorised person handles the decision.

Publish contribution credit and reviewer histories using agreed public identities. Explain whether a role is voluntary, its expected workload, supervision, and any separately agreed compensation before acceptance. Do not present prospective paid work as guaranteed. Assess membership and reviewing performance by the quality of evidence and judgement, not the number of badges approved.

## Review and issuance workflow

1. Triage the request, check eligibility, detect duplicates, and assign a reviewer.
2. Verify the applicant's authority and subject control. Agree on scope, authorised testing, and the public information to be published.
3. Perform the applicable checks, record methods and evidence, and request clarification or remediation when needed.
4. Prepare a public record with sanitised evidence. Allow the applicant to correct factual identity and publication errors without controlling the review conclusion.
5. Have an authorised maintainer review the criteria, evidence, conflicts of interest, and publication content. Prefer a second reviewer; if the same person performs both roles, disclose this and do not describe it as independent review.
6. Approve and merge the public record through the controlled Git workflow described in [Badge delivery and public storage](BADGE-DELIVERY.md).
7. Publish the record page and all supported badge variants. Deliver the stable record link and embed examples after publication succeeds.
8. Revisit the record when its review date arrives, the subject changes materially, support ends, or a credible report identifies a discrepancy.

## Public registry and individual records

Use `/registry` for search and filtering. Clicking a badge opens `/verify/DOTS-VP-YYYY-ID` directly, rather than sending the visitor to an unfiltered list. IDs are stable, unique, and never reused. The namespace resembles a structured registry identifier but is separate from CVE and other existing programmes.

| Field group | Public content |
| --- | --- |
| Identity | Issuance ID, label, subject name, exact domains or project identifiers, and operator's approved public identity |
| Scope | Purpose, criteria version, checks included, exclusions, and relationship to DiOfTeSo |
| People | Reviewer, approving representative, their roles, and any disclosed conflict of interest |
| Results | Criterion results, methods, evidence references, limitations, and unresolved observations |
| Evidence | Approved links, redacted screenshots, capture times, and optional content hashes |
| Time | Review start and completion, issuance, last review, last update, and next review or expiry where applicable |
| State | Current status, effective time, reason for status changes, and linked replacement record where applicable |
| History | Revision history and links to the approved public Git record |
| Feedback | Correction, appeal, and private security reporting routes |

Store timestamps in UTC and show the timezone in the interface. The public reviewer identity can be a stable professional handle; the person remains identifiable and accountable within the programme. Do not publish identity documents as proof of accountability.

The public record and its revision history are the authoritative explanation of what the badge represents. An image alone cannot prove that the embedding website is the approved subject. Visitors must be able to compare the current hostname with the scope shown on the record.

## Status and corrections

| Status | Meaning | Badge behaviour |
| --- | --- | --- |
| Active | The issued relationship or verification remains current under its policy | Show the appropriate active label |
| Needs review | A material change or credible report requires reassessment | Show a distinct non-active status until resolved |
| Suspended | Reliance on the current issuance is temporarily withdrawn | Show Suspended rather than an active label |
| Expired | A stated validity or support period has ended without renewal | Show Expired |
| Revoked | The issuance has been withdrawn | Show Revoked and preserve its history |

Rejection is an intake outcome, not an issued status. Unknown IDs must never produce an active badge. Revocation is retained on the original record; a later approved issuance receives a new ID with a link to the old one. Other status transitions require a reason, actor, evidence, and history entry.

The founder's proposed revoked shield uses the shared reverse, a dark overlay, and an explicit Revoked label. The rectangular format needs an equivalent state. Status must remain understandable without relying on darkness or colour alone. Needs review, Suspended, and Expired must not be presented as Revoked. These are new variants to design; the approved active artwork and shared reverse stay unchanged.

A report opens a review; it does not automatically rewrite the record or label the operator as malicious. Provide an appeal and correction process, redact report content appropriately, and distinguish allegations from established findings. Important state changes stay visible in history. Website ownership changes and new domains trigger fresh control checks.

## Public evidence and private material

The approved record, dates, conclusions, public reviewer identity, and publication-approved evidence are intentionally public and belong in the public repository. Internal working notes and sensitive evidence remain separate. Obtain the required permission to publish screenshots and remove personal data, credentials, real account contents, and details that would expose an unresolved vulnerability.

Do not accept arbitrary applicant-supplied HTML or SVG into the publishing pipeline. Render narrative content safely and use approved asset types. Check screenshots and other media before publication. Public repositories and their history make accidental disclosures difficult to reverse, so sanitisation occurs before commit.

Publish programme criteria and operational code under explicit licences. Establish separate terms for submitted evidence, screenshots, and badge trademarks; an open-source code licence does not automatically license every applicant's material.

## Implementation sequence

1. Finalise the pilot criteria, review roles, publication policy, status rules, and appeal process.
2. Create the request repository, website verification and membership issue forms, role permissions, protected review workflow, record schema, and approved public evidence structure.
3. Build the public directory and record pages from Git, with GitHub serving as an alternate public lookup route.
4. Implement the static SVG publishing pipeline, state variants, cache policy, expiry jobs, and publication monitoring.
5. Package basic embeds and the optional framework-free effects kit, with accessible fallbacks.
6. Add web intake and a staff interface which propose changes to the same Git workflow.
7. Run the pilot and revise criteria and capacity limits from actual results.

## References

- [Operating model](../../OPERATING-MODEL.md)
- [Badge delivery and public storage](BADGE-DELIVERY.md)
- [OWASP ASVS](https://owasp.org/projects/asvs)
- [OWASP Web Security Testing Guide](https://owasp.org/projects/web-security-testing-guide)
- [OpenSSF Best Practices Badge](https://openssf.org/projects/best-practices-badge/), an example of a free criteria-based programme; its self-certification model differs from DiOfTeSo's proposed reviewer-led process.
- [GitHub repository security advisories](https://docs.github.com/en/code-security/concepts/vulnerability-reporting-and-management/repository-security-advisories), for private reporting support where enabled and applicable.

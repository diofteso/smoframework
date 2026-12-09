> Historical Git-first proposal from 8 December 2026. Superseded by the founder's self-operated portal and weekly public export design. See [current portal requirements](../../PORTAL-REQUIREMENTS.md) and [current delivery design](../../BADGE-DELIVERY.md).

# DiOfTeSo badge delivery and public storage

Architecture proposed on 8 December 2026 for the [verification programme](VERIFICATION-PROGRAMME.md). **Git stores approved public records. A publication job generates the record pages and SVG badges when those records change. Visitors retrieve static files through the delivery layer.** This is a design for future implementation, not a deployed endpoint or packaged hosted integration.

The founder proposed serving a stable URL such as `/verify/DOTS-VP-YYYY-ID/badge.svg`, replacing its contents when the record's state changes. This removes database queries and SVG generation from ordinary badge requests while preserving a stable embed URL.

## Architecture

```mermaid
flowchart TD
    Applicant[Website operator] --> Issue[GitHub request issue]
    Applicant --> Form[DiOfTeSo request form]
    Issue --> Review[Control checks and evidence review]
    Form --> Review
    Review --> PR[Proposed public record in a pull request]
    Staff[Authorised reviewer or staff interface] --> PR
    PR --> Approval[Maintainer approval and merge]
    Approval --> Git[Protected Git branch with public records]
    Git --> Publisher[Validate and build publication]
    Schedule[Scheduled review and expiry processing] --> PR
    Publisher --> Pages[Static registry and detail pages]
    Publisher --> SVG[Static SVG variants for each ID]
    Pages --> CDN[Static host and optional CDN]
    SVG --> CDN
    CDN --> Embed[Badge embedded on another website]
    Embed -->|Visitor clicks| Detail[Public record detail page]
    Detail --> GitCopy[Public record and history on GitHub]
    Report[Correction or discrepancy report] --> Review
```

The directory is for discovery. The badge link opens the individual detail page. Both point to the same approved record and revision.

## Git as the public record store

Use one source of truth for approved public content: a protected branch in the proposed `diofteso/verification-program` repository. The website and the SVGs are generated projections of that content. Do not maintain a separately editable database copy and attempt unrestricted two-way synchronisation.

Example repository structure:

```text
verification-program/
  .github/ISSUE_TEMPLATE/verification-request.yml
  .github/ISSUE_TEMPLATE/record-correction.yml
  .github/workflows/validate.yml
  .github/workflows/publish.yml
  criteria/verified-v0.1.md
  schema/record.schema.json
  verify/
    DOTS-VP-2026-0001/
      record.json
      detail.md
      evidence/
        public-function-example.webp
  templates/
    badge-variants/
  docs/
    review-policy.md
    publication-policy.md
    reporting.md
```

`record.json` contains structured identity, scope, criteria results, people, timestamps, status, and revision metadata. `detail.md` contains the reviewed narrative. Evidence files are already approved for public disclosure. Schema validation checks that these parts agree. Use one record per issuance and forbid duplicate IDs.

Do not store credentials, private contact information, identity documents, or unredacted evidence here. An optional private intake store can hold operational material. It does not become a second authority for published verification status.

GitHub provides a public history and an alternate place to read records if the website is unavailable. Keep independent clones or exports as well; a single remote repository is not a complete recovery plan. Evidence hashes identify recorded bytes, but do not by themselves prove that a screenshot is authentic or a conclusion is correct.

## Changes through the website

The staff interface proposes a record change as a branch and pull request using a narrowly scoped server-side integration. Authorised maintainers approve the merge. Reviewer login and write permission stay separate from the anonymous public pages and badge endpoints.

Public lookup needs no DiOfTeSo account. GitHub issues use the applicant's existing GitHub identity. A future staff interface can authenticate through GitHub while DiOfTeSo checks its own role assignments and permitted scope. GitHub authentication alone does not grant membership, reviewer authority, or publishing access. A DiOfTeSo password database is not required for this design. Keep integration credentials on the server and restrict them to the intended repository and operations.

Treat the staff interface as an editor for the Git workflow. It reads the approved record and remembers the base revision, submits a proposed change, and displays the pull request and publication progress. GitHub and the staff interface are two ways to propose changes to one store, rather than two stores to synchronise.

| Staff interface state | Meaning |
| --- | --- |
| Draft | The edit has not been submitted to the approved Git workflow |
| Submitted | A branch and pull request exist; the approved record is unchanged |
| Awaiting review | Checks or an authorised approval are outstanding |
| Approved and publishing | The change has merged but its public outputs are not all confirmed |
| Published | The expected revision is confirmed at the public outputs |
| Conflict or publication failed | Human reconciliation or a controlled retry is required |

For concurrent edits, compare the submitted base revision with the latest record. If another person changed it, show the difference and require reconciliation; never blindly overwrite an intervening status decision. Assemble a record's related JSON, narrative, and evidence updates into a coherent commit before review. Apply schema checks and approval rules equally to edits from the website and GitHub. Do not let a publishing bot's identity conceal the actual requesting person or substitute for an authorised approval.

Webhooks refresh the interface and start publication, but periodic reconciliation must recover missed events. Deduplicate deliveries and handle out-of-order events by revision rather than arrival time. If GitHub is unavailable or rate limited, preserve drafts where supported and show that submission is pending or failed. Do not report a Git write as successful until confirmed. Public pages and badge files can continue serving the last deployed revision from the separate static host, subject to their recorded freshness limitations.

GitHub issue creation never directly writes an approved record. A request can suggest information, but the reviewer verifies it before publication. Jobs triggered by untrusted issues or pull requests must not receive publishing credentials or execute applicant-controlled code. Validate paths and IDs, escape output, and restrict generated SVGs to trusted templates.

For a small pilot, staff can work entirely through issues and reviewed pull requests. A database and a web editing interface are optional. In a later system, if the canonical store changes, document a deliberate migration instead of allowing both stores to accept authoritative edits.

## Publication and synchronisation

1. Merge an approved change with a reason, responsible actor, and new record revision.
2. Trigger publication from the trusted protected branch. Authenticate webhook events if used and deduplicate repeated deliveries.
3. Validate the schema, cross-file consistency, allowed state transitions, public evidence, and templates before rendering.
4. Generate the public page, machine-readable record, and supported SVG variants from the same approved revision.
5. Publish complete files using staging plus atomic replacement where supported. Publish an inactive detail record before exposing its inactive badge variants; do not report the change as fully deployed until all required outputs are confirmed.
6. Purge the affected mutable URLs from managed caches and check the published revision, status, SVG response type, and body hash.
7. Record deployment completion. Retry failures without losing the approved Git change; expose failed or delayed publication to maintainers.

Serialize publication for an issuance, or use revision guards, so a delayed Active job cannot overwrite a newer Revoked result. Before changing stable URLs, ensure the job is still publishing the newest approved revision for that ID. A rendering rollback must not silently roll verification status back to Active. Revocation and suspension updates receive publication priority.

Git commits, deploys, and browser caches are not one atomic transaction. Track both approved and deployed revisions. Reconcile them periodically, including after missed webhooks, and alert on mismatches. A generation failure leaves the last deployed files in place, which can be stale; it must trigger an operational alert rather than being treated as a successful revocation.

Expiry requires a scheduled process which proposes or applies policy-approved status changes and republishes the affected outputs. A static SVG cannot discover the current time and revoke itself at the server. Display the relevant review date and monitor missed expiry jobs.

## Static URLs and HTTP behaviour

The following paths are proposals. Replace the reserved example hostname with DiOfTeSo's actual production hostname at deployment.

| URL path | Purpose |
| --- | --- |
| `/registry` | Public directory and filters |
| `/verify/DOTS-VP-2026-0001` | Canonical detail page |
| `/verify/DOTS-VP-2026-0001/record.json` | Published public record |
| `/verify/DOTS-VP-2026-0001/badge.svg` | Current shield face, as the default format |
| `/verify/DOTS-VP-2026-0001/badge/rectangular.svg` | Current rectangular variant |
| `/verify/DOTS-VP-2026-0001/badge/shield.svg` | Explicit current shield face |
| `/verify/DOTS-VP-2026-0001/badge/shield-back.svg` | Current shield reverse for an optional flip embed |

Generate a real file at every supported path, including the default alias. No viewer request needs to query GitHub, fetch the database, generate SVG, or discover the current record. A static server or object store serves the file, optionally through a CDN. Do not redirect stable badge URLs to permanent immutable historical versions.

Unknown IDs return a non-success response and never an active template. Known inactive records return their inactive SVG with a successful image response so the status remains visible. The detail record stays available after revocation.

The normal responses need the correct `image/svg+xml` type, content validation, `X-Content-Type-Options: nosniff`, HTTPS, and a defined cache policy. An initial mutable-file policy to evaluate is:

```http
Content-Type: image/svg+xml; charset=utf-8
Cache-Control: public, max-age=60, s-maxage=60, must-revalidate
ETag: "hash-of-the-exact-svg-bytes"
X-Content-Type-Options: nosniff
```

This is a proposed configuration, not a measured freshness guarantee. Confirm the hosting provider's handling of cache age, purge operations, revalidation, and errors. Use changed validators when content changes. Do not use `immutable`, long freshness periods, or stale-serving overrides on current-status URLs. Immutable caching is appropriate for versioned CSS, templates, and revision snapshots, which must never be used as the live-status embed.

Cache headers control reuse on later requests; they do not replace an already loaded image on an open page. CDN purges also do not erase browser caches, third-party image proxies, screenshots, or downloaded copies. A static embed does not continuously poll. The public detail page is the place to look up current status, with its own short freshness or revalidation policy. See [MDN Cache-Control](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control).

## Inactive badge rendering

Render from the approved status at publication time. Both formats and both shield faces must indicate inactivity. Otherwise a default reverse could hide a revocation until hover.

For Revoked, use the founder's proposed shared reverse motif with a darker overlay and a legible Revoked label. Create a rectangular equivalent. Show distinct labels for Needs review, Suspended, and Expired. Do not rely on a grey or dark appearance alone, and do not overwrite the frozen approved active release artwork to create these variants.

The public record preserves the original issuance, current state, effective time, reason, and revision history. Do not delete the record or return an active generic logo after withdrawal.

## Embeds and optional effects package

The default integration is plain HTML, with no JavaScript or framework dependency:

```html
<a href="https://diofteso.example/verify/DOTS-VP-2026-0001">
  <img
    src="https://diofteso.example/verify/DOTS-VP-2026-0001/badge.svg"
    alt="DiOfTeSo verification record for this website"
    width="128"
    height="128"
    loading="lazy"
  >
</a>
```

The link provides the click action. A script inside an SVG loaded through `img` cannot provide a general interactive integration. SVG image contexts restrict scripting and external resources; keep the hosted asset self-contained. See [MDN SVG as an image](https://developer.mozilla.org/en-US/docs/Web/SVG/Guides/SVG_as_an_image).

Recipients may add their own hover effects or download an optional effects kit. Downloading the HTML, CSS, or helper script is compatible with current status updates as long as the image sources remain the hosted URLs for that record. Locally copying the record's SVG freezes its state and is unsuitable for a live verification embed.

Package the optional integration as an independently versioned ZIP containing:

- A basic embed and examples for rectangular and shield formats.
- A framework-free HTML/CSS flip template, plus a small optional helper only if needed.
- Documentation for the two hosted shield-face URLs, size settings, layout, focus behaviour, and current-state rendering.
- Copyable instructions for plain HTML and common framework/CMS integrations, without requiring a build tool.
- A static fallback, reduced-motion support, a licence, a changelog, and a compatibility checklist.

Use scoped CSS classes and a small stable API. Avoid mandatory remotely executed third-party JavaScript and iframes. Give recipients control over effects. Keep licensing for the helper code distinct from the conditions for displaying the verification mark.

For the enhanced shield, use two hosted `img` elements in a wrapper with CSS perspective and backface visibility. Keep both faces' status current at the server. Hover and keyboard focus can reveal the other face while the surrounding link still opens the record. On touch-only devices, show a useful current-status face and allow a normal tap to open the record. If a separate flip control is added later, give it its own accessible button rather than consuming the link's first activation.

Provide progressive enhancement rather than promising every environment supports 3D effects. The essential content is the image and record link. Support readable status without hover, `prefers-reduced-motion`, visible focus, preserved aspect ratio, and image alt text. Environments which strip HTML or CSS should still have a plain image and a textual record link where supported.

The existing [shield v1.0.0 kit](../../shield-v1.0.0/README.txt) demonstrates local flip effects. Its bundled artwork is a reusable design asset, not a live issuance integration. A hosted-record edition needs its own release and compatibility checks; do not silently change the approved kit.

## Capacity and costs

This architecture shifts rendering and validation to writes. CDN caching reduces origin requests, but bandwidth, object requests, publication work, and review effort still have costs.

The current verified rectangular SVG is about 42 kB and the shield about 173 kB before transport compression. As an illustration, one million full downloads of a 173 kB shield is roughly 173 GB of uncompressed transfer. A flip can load two faces. These are asset-size calculations, not expected traffic or a hosting bill. Measure compressed transfer, cache hit rate, and request volume before choosing a plan.

Evaluate lossless delivery optimisation as a separate release task, preserving the approved geometry and effects. Limit applicant-driven writes and uploads. Prefer simple static hosting first and add CDN capacity based on observed demand. Do not use Referer checks as proof that an embedding domain is entitled to a badge; the public record must identify the actual subject.

## Implementation acceptance checks

- A clean checkout can validate and rebuild the approved public registry without applicant-controlled code execution.
- One record revision produces matching page, JSON, label, and state across all image variants.
- Publishing an old job after a new one cannot restore Active artwork.
- Duplicate events are harmless; missed events and failed deployments are detected and reconciled.
- Revocation, suspension, expiry, and unknown IDs never produce a new active response.
- Short mutable caching, validators, purges, and the provider's stale-response behaviour are exercised together.
- An already open tab or locally copied badge is explicitly outside the live-update guarantee.
- Basic embeds work without scripts. Enhanced embeds remain usable with keyboard, touch, reduced motion, and unsupported CSS.
- Both faces of an inactive flip show the correct state; click and focus do not obscure the record link.
- Public media contain no private account data, credentials, or unresolved exploit details.

## Decisions still required before launch

Select the production hostname and repository, final criteria and review authority, state-specific artwork, publication host, cache freshness target, expiry policy, intake capacity, and evidence publication terms. Test the enhanced package on the selected browsers, CMS platforms, and repository Markdown renderers. This documentation does not assert those deployments or compatibility tests have already happened.

## GitHub use and operational references

The proposed use of GitHub is for source code, reviewed public record files, issues, pull requests, and integration workflows. It does not imply GitHub endorsement or sponsorship. Review the current terms and resource limits before deployment. Serve production badge traffic from the chosen static host or CDN rather than treating GitHub API or raw file URLs as an unlimited delivery backend. GitHub Pages has separate hosting restrictions, including restrictions on using it to run a commercial service; selecting GitHub as the record store does not require Pages hosting.

- [GitHub Acceptable Use Policies](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies)
- [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [Repository contents API](https://docs.github.com/en/rest/repos/contents), including file revision identifiers for updates.
- [Handling failed webhook deliveries](https://docs.github.com/en/webhooks/using-webhooks/handling-failed-webhook-deliveries), which require application handling or manual redelivery rather than assuming automatic retries.
- [REST API rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)

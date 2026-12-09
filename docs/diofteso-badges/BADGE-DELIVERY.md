# DiOfTeSo badge delivery and public storage

Current architecture direction from 8 December 2026. **The DiOfTeSo application and database are authoritative. Public pages and SVGs are published from approved application state. A server-local job exports an approved public snapshot to GitHub independently each week.** This supersedes the earlier Git-first proposal, which is preserved in [historical delivery notes](./history/2026-12-08-git-first/BADGE-DELIVERY.md).

The [portal requirements](./PORTAL-REQUIREMENTS.md) cover accounts, provider linking, recovery, cases, messages, notifications, reviewer locks, collaboration, and administration. The [original founder request](./PORTAL-FOUNDER-NOTES-2026-12-08.md) is preserved without shortening. The service, bot, and endpoints described here are planned, not deployed by this documentation.

## Architecture

```mermaid
flowchart TD
    Person[Applicant or reviewer] --> Auth[Local credentials or linked Google and GitHub]
    Auth --> Portal[DiOfTeSo portal]
    Portal --> API[Authenticated business API]
    Admin[Business admin interface] --> API
    API --> DB[Authoritative application database]
    DB --> Cases[Cases, claims, collaboration and messages]
    DB --> Notifications[Recipient-scoped notifications]
    DB --> Public[Approved public record projection]
    Public --> Publisher[Local publication worker]
    Publisher --> Pages[Live registry and record pages]
    Publisher --> SVG[Static SVG variants at stable URLs]
    Pages --> CDN[Static host and optional CDN]
    SVG --> CDN
    CDN --> Embed[Badge on another website]
    Embed -->|Click| Detail[Live public detail page]
    Public --> Weekly[Weekly local export bot]
    Weekly --> Git[Public GitHub snapshot and history]
    Detail -->|Dated archive link| Git
```

Normal user actions, approval, revocation, messages, and live badge delivery do not require a successful GitHub write. Optional Google and GitHub login are authentication integrations, separate from the export credential and the public archive.

## Authoritative data and projections

The database owns the latest case content, authentication and role state, assignments, conversations, decisions, notifications, audit metadata, and approved public records. Private data are never made public simply to fit a Git export format.

Derive two outputs from an approved public record:

- The live website and badge artifacts, updated when approved state changes.
- A dated GitHub snapshot, exported on the weekly schedule.

These outputs serve different freshness requirements. A Revoked record updates the live page and badge immediately through the publication queue, while the repository can still show the preceding weekly snapshot. Show the export time and a prominent link to the live record in the repository. Do not describe GitHub as a real-time status authority.

Use stable issuance IDs such as `DOTS-VP-2026-0001`. Keep account IDs, case IDs, issuance IDs, database concurrency revisions, deployed revisions, and export snapshots distinct. A revision number can prevent conflicting writes without storing old private case bodies.

## Business changes and publication

1. An authorised applicant, reviewer, collaborator, or administrator performs an allowed action.
2. The business API checks identity, object access, workflow state, ownership or collaboration permission, and the submitted revision.
3. Commit the business state and its publication event together, using a transactional outbox or equivalent recoverable queue handoff.
4. A local worker reads the latest approved public projection, validates the schema, and renders the page, machine-readable record, and supported SVGs.
5. Publish complete artifacts with staging and atomic replacement where supported. Record the exact source revision and deployed result.
6. Purge mutable delivery URLs where available and confirm the expected status and content hash.
7. Retry failures safely, and alert when an approved revision has not been deployed.

Serialize publication per issuance or apply revision guards so an old Active job cannot overwrite a newer Revoked result. A renderer rollback must not reactivate an issuance. Revocation and suspension updates have priority. Commit, rendering, static storage, and caches are not a single transaction; monitor the gap between approved and deployed states.

Scheduled expiry handling runs within DiOfTeSo's application infrastructure and feeds the same publication path. It must not depend on the weekly Git export. A static SVG cannot discover its server-side expiry without a publication event. Define and monitor the expiry policy before launch.

## Weekly GitHub export

The founder's local bot idea is a bounded scheduled publisher. It uses a dedicated repository-scoped credential on the server and produces a public snapshot rather than spam issues or continuous page-view commits.

A proposed repository layout is:

```text
verification-program/
  README.md
  schema/record.schema.json
  criteria/verified-v0.1.md
  snapshot.json
  verify/
    DOTS-VP-2026-0001/
      record.yaml
      detail.md
      references.yaml
  docs/
    programme-policy.md
    corrections.md
```

The public repository name remains a proposal. Request intake and reviewer membership now live in the DiOfTeSo portal. Whether direct GitHub applications remain as an optional additional channel is an explicit open decision.

The export process should:

1. Start one run under an exporter lock. Capture a consistent snapshot of the approved public dataset and a monotonic application watermark.
2. Select only publication-approved fields. Exclude credentials, provider tokens, authenticator secrets, account recovery data, private cases, private messages, internal logs, and unpublished assessment details.
3. Generate deterministic Markdown and YAML or JSON using fixed schemas and stable ordering. Link to reviewed external references; do not add a general file-upload or remote-fetch feature.
4. Produce snapshot metadata with capture time, last successful export, source watermark, schema version, and canonical live URLs.
5. Compare the candidate tree with the last successful export. Avoid a content commit when nothing substantive changed; record no-change job health locally without pretending an old snapshot was freshly captured.
6. Push or propose one controlled batch according to the selected repository workflow. Detect unexpected remote edits and report the conflict rather than blindly force-pushing or importing them.
7. Confirm the resulting commit and then mark that watermark exported. On failure, retain pending work, retry with backoff, and leave the previous successful marker unchanged.

A revoked, removed, or superseded issuance needs an explicit public tombstone or status record where programme policy requires it. Deleting a live row must not leave an apparently active Git snapshot indefinitely. Removal and privacy corrections can use an authorised urgent export outside the weekly cadence; define that exception before deployment.

Independent publication and export workers can consume the same approved projection without competing to own the data. The bot never reads from a rendered webpage to reconstruct business state. Git edits do not change local account access, case decisions, or badge state. A future bidirectional import would need a separately designed validation and approval process.

Git preserves the history of already published snapshots, even though the portal keeps only the latest private case body. Make this distinction visible in the publication policy. Git is an alternate public archive and recovery input for public records, not a backup of the private database, authentication secrets, conversations, or audit store.

## Export authentication and operation

Evaluate either the founder's proposed fine-grained GitHub token or a repository-scoped GitHub App installation token. Keep it separate from user Google and GitHub login tokens, outside the repository, and unavailable to browser code or business settings forms. Document rotation, expiry handling, revocation, and the exporter identity.

The exporter needs public-record publishing access, not organisation ownership or host administration. Run it under a restricted service identity using fixed operations. The web administrator can manage business records and approved schedule settings but cannot submit shell commands, arbitrary Git remotes, filesystem paths, executable templates, or token-reading tasks.

Respect GitHub API limits and use bounded retries. A GitHub outage does not block local cases or badge publication; expose archive lag to operators and the public snapshot's reader. The weekly day, time, timezone, retry policy, repository workflow, and credential remain launch decisions. This specification does not create a scheduled automation.

## Stable badge URLs

Preserve the founder's idea of generating SVGs on state changes and serving stable file URLs. The following reserved example hostname must be replaced during deployment.

| Path | Purpose |
| --- | --- |
| `/registry` | Live public list and filtering |
| `/verify/DOTS-VP-2026-0001` | Live detail page |
| `/verify/DOTS-VP-2026-0001/record.json` | Live public projection |
| `/verify/DOTS-VP-2026-0001/badge.svg` | Current shield face as default format |
| `/verify/DOTS-VP-2026-0001/badge/rectangular.svg` | Current rectangular format |
| `/verify/DOTS-VP-2026-0001/badge/shield.svg` | Explicit current shield face |
| `/verify/DOTS-VP-2026-0001/badge/shield-back.svg` | Current state-aware reverse for optional effects |

A static host or object store serves generated files, optionally through a CDN. Ordinary badge loads do not need database, GitHub, or renderer calls. Unknown IDs never receive an active template. Known inactive IDs return a meaningful inactive SVG, and their live records remain inspectable according to the withdrawal policy.

## Cache and state changes

An initial mutable-file policy to evaluate is:

```http
Content-Type: image/svg+xml; charset=utf-8
Cache-Control: public, max-age=60, s-maxage=60, must-revalidate
ETag: "hash-of-the-exact-svg-bytes"
X-Content-Type-Options: nosniff
```

This is a proposed policy, not a measured freshness guarantee. Use correct content types, HTTPS, changed validators, and provider-specific cache invalidation. Do not use long immutable caching or stale-serving overrides on live-status URLs. Versioned effects code and historical artifacts can have a different policy.

Cache headers govern later requests, not an image already loaded in an open tab. Purging a CDN cannot erase local copies, screenshots, or third-party image proxy caches. A plain embed does not continuously poll. The live detail page is the current lookup destination and must have a suitable freshness policy. See [MDN Cache-Control](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control).

For Revoked, the founder proposed the shared shield reverse with a dark overlay and an explicit label. Generate a rectangular equivalent. Needs review, Suspended, and Expired need their own readable state. Both faces of a flip must show inactivity, so the reverse cannot conceal a withdrawal until hover. Keep the frozen active artwork unchanged.

## Basic and enhanced packaging

A normal embed requires only an image wrapped in a link:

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

The approved case page supplies copyable examples for both formats, image URL and link configuration, sizing, animated SVG download, and optional hover instructions. Downloaded SVGs are design assets and do not update themselves when the issuance changes. A current-state embed keeps the hosted image source.

The frontend prototype now generates copyable basic and enhanced embeds and a real, separately versioned integration ZIP. Recipients can choose the format, shield size, hover effect and HTTPS publisher origin. Both rectangular and shield formats remain supported with equal priority; the optional 3D flip applies to shields. Recipients may add their own effects. No remote script, iframe, build system, or framework is required.

The ZIP contains `embed.html`, `example.html`, `plain.html`, `badge.css`, a public configuration manifest, English and Vietnamese instructions, the repository code licence, notices and a changelog. Shield packs also include `flip.html`. CSS is self-hosted by the recipient. The copyable enhanced snippet instead references versioned publisher CSS at `/embed/v1.0.0/badge.css`; include that stylesheet once per page. The prototype serves that CSS locally but does not publish the production badge endpoints.

Neither SVG face is frozen into the integration ZIP. The front uses `/verify/{id}/badge/shield.svg` and the reverse uses `/verify/{id}/badge/shield-back.svg`. Rectangles use `/verify/{id}/badge/rectangular.svg`. All retain the record link at `/verify/{id}`. The publisher must regenerate both faces when status changes, including the common reverse, with readable inactive artwork. A static active reverse shared across all records is not an acceptable status-aware reverse. Already-loaded images still have the cache limitations described above.

The default `diofteso.example` origin is explicitly a placeholder. Generated files explain that the publisher URLs must be deployed before integration can work. Changing the origin generates configuration; it does not deploy or verify the destination. The portal preview uses local approved artwork with status overlays so it can be reviewed without a backend. A standalone SVG download is separately labelled as a snapshot.

The enhanced shield uses two hosted image elements and CSS transforms. Hover and keyboard focus can reveal a face, and the main link still opens the record. Touch and reduced-motion users receive a useful current-state face and a normal link. An optional flip button must not consume the record link's activation. Unsupported CSS falls back to a readable image and link.

An SVG loaded as an image does not provide a general script-driven interactive integration. Keep delivered SVGs self-contained; see [MDN SVG as an image](https://developer.mozilla.org/en-US/docs/Web/SVG/Guides/SVG_as_an_image). The [existing shield kit](./shield-v1.0.0/README.txt) remains a frozen local-artwork release. The new hosted-record pack is separate and uses the same portable effects CSS as the portal embed preview. Production publication, expiry jobs, cache invalidation and testing on actual integrating sites remain deployment work.

## Capacity and recovery

Static delivery reduces per-view computation, not bandwidth or hosting costs. Current verified assets are approximately 42 kB for the rectangle and 173 kB for the shield before compression. One million full 173 kB downloads is roughly 173 GB uncompressed; this is an illustration, not a traffic forecast or bill. A flip may load two faces. Measure compressed payload, hit rate, request volume, and worker load before selecting infrastructure.

Keep database, protected secrets, and operational audit backups separately from the public Git mirror. Test restoring the live public projection and regenerating its artifacts from approved data. Public Git snapshots can help reconstruct published facts, but omit private business state by design.

## Acceptance checks

- Local, Google, and GitHub login resolve to the correct internal identity without email-only account merging.
- Weekly Git export contains only the approved public projection and never includes credentials or private conversations.
- Cases and live publication continue when GitHub is unavailable; snapshot age remains visible.
- Concurrent claims and decisions cannot create two owners, conflicting decisions, or duplicate issuance IDs.
- A claimed private case rejects other reviewers unless collaboration access is explicitly granted.
- Authorised view alone activates collaborative participation; denied or background requests do not.
- Old publication or export jobs cannot overwrite newer live states or advance an unconfirmed watermark.
- No private case body history is introduced by numeric concurrency revisions or generic edit logs.
- Basic embeds work without scripts, and enhanced ones remain usable by keyboard, touch, and reduced-motion users.
- Mutable cache behaviour, inactive variants, expiry processing, and already-open-page limitations are verified.
- Admin business permissions cannot invoke a terminal, arbitrary SQL, executable templates, or arbitrary filesystem operations.

## References and history

- [Portal requirements](./PORTAL-REQUIREMENTS.md)
- [Verification programme](./VERIFICATION-PROGRAMME.md)
- [Original founder request](./PORTAL-FOUNDER-NOTES-2026-12-08.md)
- [Historical Git-first delivery proposal](./history/2026-12-08-git-first/BADGE-DELIVERY.md)
- [GitHub Acceptable Use Policies](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies)
- [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [GitHub App authorisation and token model](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps)
- [GitHub REST API rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)

GitHub is the proposed collaboration and public archive platform, not an endorser of DiOfTeSo's conclusions. Production website and badge traffic use DiOfTeSo's selected hosting infrastructure.

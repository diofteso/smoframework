# DiOfTeSo operating model and positioning

Agreed on 8 December 2026: **DiOfTeSo is an independent security research and engineering collective operating under a shared brand. SMO is a product in development. The badge programme is one branch of its services.**

## Brand positioning

The public brand is **DiOfTeSo**, expanded as **Distributed Offensive Technology Solutions**. Use this name consistently across the website, GitHub, products, services, and visual assets. D.O.T Solutions is the former name and belongs in historical context when relevant.

> DiOfTeSo is an independent security research and engineering collective.

The shared brand covers the research, products, and service work of participating members. DiOfTeSo is not an incorporated company. Members remain independent, manage their own professional engagements, and collaborate voluntarily under a shared identity in the spirit of open source. Team descriptions should identify the people involved and their actual contributions.

## Product and service model

| Area | Role within DiOfTeSo | Website presentation |
| --- | --- | --- |
| Research and engineering | Develop technology, open-source software, and technical tools | Show research interests, repositories, documentation, and demonstrable work |
| Products | **SMO - Secure Mesh Operation** is a product in development | Give SMO its own product page with its purpose, development status, documentation, and source code |
| Security services | Assessments, penetration testing, hardening, consulting, and technical support within an agreed scope | Describe available work, deliverables, and contact channels |
| Badge programme | **A branch of services** recording documented checks, support, or collaboration | Provide programme information and individual verification records when issuance is implemented |

SMO represents DiOfTeSo's product development and systems engineering work. Services address client needs within a defined engagement. The badge programme provides a public way to identify and look up the scope of recorded work and relationships.

## SMO as a product

SMO is DiOfTeSo's software product for exploring capability-scoped distributed execution and mesh operations. Its C++20 codebase contains CLI applications and runtime, networking, identity, cryptographic provider, and storage components.

SMO is under active development. Public descriptions of capabilities, supported platforms, and releases should follow the [product README](../../README.md), [project status](../project/status.md), and verified milestones. The DiOfTeSo website should place SMO under Products and link to these sources.

## Badge services

The planned programme uses three short labels:

| Label | Recorded scope |
| --- | --- |
| **Verified** | Checks or verification performed against published criteria and scope |
| **Protected** | Active security support under an agreed scope |
| **Collab** | A documented collaboration or contribution to a project |

**Rectangular badges and shield badges are supported in parallel, with equal priority.** Recipients can choose the format that suits their layout or use both formats for the same issued badge.

| Format | Available assets | Typical placement |
| --- | --- | --- |
| Rectangular badge | [v1.1.0 kit](./v1.1.0/README.txt), typically displayed at 175 x 45 px | Footers, information bars, and compact horizontal spaces |
| Shield badge | [shield v1.0.0 kit](./shield-v1.0.0/README.txt), recommended at 128 x 128 px | Dedicated identity areas, with a shared reverse and flip effect |

Service labels and visual formats are separate choices. Verified, Protected, and Collab are each available in both formats. For a given issuance, both formats refer to the same ID and public record. Changing the visual format preserves its scope and status.

The issuance workflow and public registry remain to be implemented. The workflow covers request intake, verification of control over the relevant domain or project, review of scope and evidence, issuance of a badge ID, and status updates when the engagement changes.

The [verification programme](./VERIFICATION-PROGRAMME.md) defines the free community route, portal requests, reviewer responsibilities, public evidence, issuance, corrections, and status changes. It records what was actually verified rather than certifying universal legality or safety. The complete [portal requirements](./PORTAL-REQUIREMENTS.md) preserve the founder's self-operated account, case, membership, and collaboration design.

The [delivery architecture](./BADGE-DELIVERY.md) uses DiOfTeSo's application database as the authority and generates live detail pages and SVGs when approved records change. A server-local bot exports approved public snapshots to GitHub independently each week. Stable badge URLs serve static files; optional effects are packaged separately and preserve hosted image sources for status updates. GitHub is a dated public mirror rather than the live operational store.

Each public verification record should identify the domain or project, badge label, scope of checks or support, update dates, and current validity status. Badges link to that record. Any future certificate should also identify the subject and the scope of work it records.

## DiOfTeSo website structure

Main navigation: **Home, Products, Services, About, Contact**.

| Area | Priority content |
| --- | --- |
| Home | Introduce DiOfTeSo as a collective and lead visitors to SMO and its services |
| Products | Present SMO with development information and links to its repository and documentation |
| Services | Describe security and engineering engagements; present both badge formats with equal visibility within the badge programme |
| About | Introduce participating members, research interests, working practices, and actual contributions |
| Contact | Provide public contact channels and a way to request an engagement |
| Verification records | Let visitors look up issued records through a badge or the services section |

The home page should represent both product development and service work. Certifications should be attributed to their actual holders and linked to verification when published. Project examples and collaborations should describe DiOfTeSo's actual role.

## Public communication and visual identity

- Follow the [brand guidelines](./BRAND-GUIDELINES.md) and [CSS tokens](./brand-tokens.css) for colours, materials, and layout.
- Use the [GitHub profile copy](./GITHUB-PROFILE.md) and [short bio](./GITHUB-BIO.txt) as the basis for public introductions.
- Keep the hierarchy explicit: **DiOfTeSo is the shared brand, SMO is a product, and badges are one branch of services.**
- Describe the badge programme as being developed until issuance and public verification are operational.


## Reconciled programme specification

See [2026-12-09 specification](./IDEA-RECONCILIATION-2026-12-09.md) for separate role workspaces, reviewer governance, private reports, draft criteria and optional priority/statement simulation. The operational database belongs to the application; GitHub receives an independent public mirror. Pricing and money-flow rules are not final commercial terms.

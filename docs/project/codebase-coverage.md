# Whole-codebase coverage catalog

Generated from public Git-tracked source/build paths and their current worktree contents. The known inventory generator is included before `git add`; other untracked files and private/build trees are never scanned. The two generated outputs are excluded from both enumeration and fingerprinting, so committing them does not stale this catalog.

Code footprint: `45d28eef8f2233e5bbfbfa35c53906b4c559a39bf02be9139a83213ee89f6676`.

Text hashes normalize CRLF to LF for Windows/Linux consistency; binary assets use raw bytes. Neither HEAD/branch nor timestamps/absolute paths enter the fingerprint. File hashes and exact membership are in `docs/project/codebase-inventory.json`.

The catalog accounts for **969 effective tracked paths**, **745 source/build/asset inputs**, **689 first-party-tree inputs** and **122 static first-party groups**. It is not an audit completion percentage.

## Scope boundaries

| Path scope | All paths | Inventoried inputs | Other paths | Meaning |
| --- | ---: | ---: | ---: | --- |
| archive | 43 | 3 | 40 | Historical archive path scope; excluded from first-party review claims. |
| dependency-tree | 41 | 24 | 17 | third_party path scope: includes project build integration and dependency bodies; not an ownership/license verdict. |
| first-party-tree | 828 | 689 | 139 | Project tree: source/build inputs plus separately counted documentation/metadata. |
| reference | 57 | 29 | 28 | Reference path scope, including docs/archive/reference; excluded from first-party review claims. |

`third_party/` contains both project build wrappers and dependency bodies. Build-definition paths are listed separately in JSON; folder placement does not establish authorship, license or active dependency selection. LIC-01/03 and the [dependency register](./third-party.md) still require manual provenance work. Archives/reference code and non-code paths are accounted for, not certified. Non-input files are enumerated by name only; keys, binary fixtures, backups, prose and placeholders are not read as source inputs.

## Review states and evidence

- **Unreviewed:** no scoped review reference is assigned to this group in the ledger. Existing tests or prior work may exist.
- **Partial:** selected structures/behaviors received the referenced review; not every file or the current fingerprint was reviewed.
- **Verified:** none. Generation cannot establish review completion. Closure needs the scoped requirement, actual source/call path, meaningful behavior checks and exact CI evidence.

The [three scoped core reviews](./core-wiring-investigation.md) are **partial**, not a whole-codebase audit. The [gap register](./quality-audit.md) owns findings and closure decisions; [crypto agility](./crypto-agility.md) and [CI evidence](./ci-status.md) record additional bounded work. A source read, a native probe, a passing test entry and a complete product workflow prove different things. Fetched/system dependency source, generated code, compiled artifacts and private drafts are outside this public tracked-path catalog; upstream selection/provenance needs separate evidence.

## Static module catalog

Grouping follows the nearest physical first-party `CMakeLists.txt`, with explicit scripts, `.github` and docs-site groups. A child CMake target can compile sources outside its directory: these groups therefore do **not** prove target membership, active build reachability, absence of cycles or supported APIs. Counts include build/configuration and asset inputs, not only implementation files.

| Group | Inputs | Input types | Review state | Partial evidence |
| --- | ---: | --- | --- | --- |
| `.github` | 15 | build-config: 15 | unreviewed | — |
| `cmake:.` | 22 | build-config: 8, build-template: 1, cmake: 6, containerfile: 2, makefile: 1, package-spec: 1, shell: 3 | partial | wiring-topology |
| `cmake:acl` | 2 | cmake: 1, header: 1 | unreviewed | — |
| `cmake:acl/policy` | 1 | cmake: 1 | unreviewed | — |
| `cmake:acl/presets` | 2 | cmake: 1, header: 1 | unreviewed | — |
| `cmake:acl/revocation` | 1 | cmake: 1 | unreviewed | — |
| `cmake:bench` | 4 | build-config: 2, cmake: 1, cpp-source: 1 | unreviewed | — |
| `cmake:bench/anti_entropy` | 2 | cmake: 1, cpp-source: 1 | unreviewed | — |
| `cmake:bench/gossip_throughput` | 2 | cmake: 1, cpp-source: 1 | unreviewed | — |
| `cmake:bench/tcp_sessions` | 2 | cmake: 1, cpp-source: 1 | unreviewed | — |
| `cmake:bench/udp_targets` | 2 | cmake: 1, cpp-source: 1 | unreviewed | — |
| `cmake:cmd` | 1 | cmake: 1 | unreviewed | — |
| `cmake:cmd/smo` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:cmd/smo-admin` | 2 | cmake: 1, cpp-source: 1 | unreviewed | — |
| `cmake:cmd/smo-cli` | 8 | cmake: 1, cpp-source: 4, header: 3 | unreviewed | — |
| `cmake:cmd/smo-debug` | 2 | cmake: 1, cpp-source: 1 | partial | service-lifecycle-api-observation |
| `cmake:cmd/smo-node` | 2 | cmake: 1, cpp-source: 1 | unreviewed | — |
| `cmake:compiler` | 4 | cmake: 1, cpp-source: 2, header: 1 | unreviewed | — |
| `cmake:compiler/ast` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:compiler/graph` | 4 | cmake: 1, cpp-source: 1, header: 2 | unreviewed | — |
| `cmake:compiler/optimizer` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:compiler/parser` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:compiler/planner` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:compiler/smir` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:compiler/validator` | 5 | cmake: 1, cpp-source: 2, header: 2 | unreviewed | — |
| `cmake:contract` | 1 | cmake: 1 | unreviewed | — |
| `cmake:contract/factory` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:contract/kernel` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:contract/registry` | 5 | cmake: 1, cpp-source: 2, header: 2 | unreviewed | — |
| `cmake:core` | 2 | cmake: 1, header: 1 | partial | wiring-topology |
| `cmake:core/acl` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:core/authority` | 9 | cmake: 1, cpp-source: 4, header: 4 | unreviewed | — |
| `cmake:core/bootstrap` | 12 | cmake: 1, cpp-source: 5, header: 6 | unreviewed | — |
| `cmake:core/capability` | 2 | cmake: 1, header: 1 | unreviewed | — |
| `cmake:core/cbor` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:core/certificate` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:core/consensus` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:core/contract` | 18 | cmake: 1, cpp-source: 8, header: 9 | unreviewed | — |
| `cmake:core/crypto` | 37 | cmake: 1, cpp-source: 16, header: 20 | unreviewed | — |
| `cmake:core/discovery` | 9 | cmake: 1, cpp-source: 4, header: 4 | unreviewed | — |
| `cmake:core/enroll` | 5 | cmake: 1, cpp-source: 2, header: 2 | unreviewed | — |
| `cmake:core/errors` | 4 | cmake: 1, cpp-source: 1, header: 2 | unreviewed | — |
| `cmake:core/federation` | 9 | cmake: 1, cpp-source: 4, header: 4 | unreviewed | — |
| `cmake:core/fsm` | 5 | cmake: 1, cpp-source: 2, header: 2 | unreviewed | — |
| `cmake:core/genesis` | 13 | cmake: 1, cpp-source: 6, header: 6 | unreviewed | — |
| `cmake:core/governance` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:core/identity` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:core/intent` | 2 | cmake: 1, header: 1 | unreviewed | — |
| `cmake:core/join` | 5 | cmake: 1, cpp-source: 2, header: 2 | unreviewed | — |
| `cmake:core/mesh` | 7 | cmake: 1, cpp-source: 2, header: 4 | unreviewed | — |
| `cmake:core/network` | 57 | cmake: 1, cpp-source: 22, header: 34 | unreviewed | — |
| `cmake:core/observability` | 7 | cmake: 1, cpp-source: 3, header: 3 | partial | wiring-topology, service-lifecycle-api-observation |
| `cmake:core/opcode` | 4 | cmake: 1, cpp-source: 1, header: 2 | unreviewed | — |
| `cmake:core/recovery` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:core/runtime` | 97 | cmake: 1, cpp-source: 39, header: 57 | partial | wiring-topology, synchronous-execution-flow, service-lifecycle-api-observation |
| `cmake:core/runtime/engine` | 2 | build-template: 1, cmake: 1 | partial | wiring-topology |
| `cmake:core/select` | 5 | cmake: 1, cpp-source: 2, header: 2 | unreviewed | — |
| `cmake:core/session` | 12 | cmake: 1, cpp-source: 5, header: 6 | unreviewed | — |
| `cmake:core/state` | 2 | cmake: 1, header: 1 | unreviewed | — |
| `cmake:core/storage` | 13 | cmake: 1, cpp-source: 5, header: 7 | unreviewed | — |
| `cmake:core/transport` | 11 | cmake: 1, cpp-source: 5, header: 5 | unreviewed | — |
| `cmake:core/transport/portable` | 1 | cmake: 1 | unreviewed | — |
| `cmake:core/trust` | 5 | cmake: 1, cpp-source: 2, header: 2 | unreviewed | — |
| `cmake:examples` | 2 | cmake: 1, cpp-source: 1 | unreviewed | — |
| `cmake:protocol` | 1 | cmake: 1 | unreviewed | — |
| `cmake:protocol/encryption` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:protocol/packet` | 7 | cmake: 1, cpp-source: 3, header: 3 | unreviewed | — |
| `cmake:protocol/replay` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:protocol/schema` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:protocol/signing` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:providers` | 1 | cmake: 1 | unreviewed | — |
| `cmake:providers/blake3_provider` | 3 | cmake: 1, cpp-source: 1, header: 1 | partial | wiring-topology |
| `cmake:providers/suite1_classical` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:providers/suite2_modern` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:providers/suite3_purepqc` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:runtime` | 1 | cmake: 1 | partial | wiring-topology |
| `cmake:runtime/audit` | 1 | cmake: 1 | unreviewed | — |
| `cmake:runtime/fsm` | 2 | cmake: 1, header: 1 | unreviewed | — |
| `cmake:runtime/fsm/consensus_fsm` | 1 | cmake: 1 | unreviewed | — |
| `cmake:runtime/fsm/mesh_fsm` | 1 | cmake: 1 | unreviewed | — |
| `cmake:runtime/fsm/node_fsm` | 1 | cmake: 1 | unreviewed | — |
| `cmake:runtime/fsm/transitions` | 1 | cmake: 1 | unreviewed | — |
| `cmake:runtime/recovery` | 1 | cmake: 1 | unreviewed | — |
| `cmake:runtime/scheduler` | 1 | cmake: 1 | unreviewed | — |
| `cmake:runtime/workerpool` | 3 | cmake: 1, cpp-source: 1, header: 1 | partial | wiring-topology |
| `cmake:sdk` | 1 | cmake: 1 | partial | service-lifecycle-api-observation |
| `cmake:sdk/client` | 2 | cmake: 1, header: 1 | partial | service-lifecycle-api-observation |
| `cmake:sdk/plugin` | 2 | cmake: 1, header: 1 | partial | service-lifecycle-api-observation |
| `cmake:storage` | 2 | cmake: 1, header: 1 | unreviewed | — |
| `cmake:storage/audit_store` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:storage/dag_store` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:storage/node_store` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:storage/policy_store` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:storage/session_store` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:storage/trust_store` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:tests` | 49 | build-config: 2, cmake: 1, cpp-source: 45, shell: 1 | unreviewed | — |
| `cmake:tests/adversarial` | 1 | cmake: 1 | unreviewed | — |
| `cmake:tests/chaos` | 1 | cmake: 1 | unreviewed | — |
| `cmake:tests/integration` | 4 | cmake: 1, python: 2, shell: 1 | unreviewed | — |
| `cmake:tests/integration/observability_component` | 2 | cmake: 1, cpp-source: 1 | unreviewed | — |
| `cmake:tests/integration/runtime_package_consumer` | 2 | cmake: 1, cpp-source: 1 | unreviewed | — |
| `cmake:tests/mesh` | 1 | cmake: 1 | unreviewed | — |
| `cmake:tests/replay` | 1 | cmake: 1 | unreviewed | — |
| `cmake:tooling` | 2 | cmake: 1, header: 1 | unreviewed | — |
| `cmake:tooling/audit-viewer` | 1 | cmake: 1 | unreviewed | — |
| `cmake:tooling/metrics` | 1 | cmake: 1 | unreviewed | — |
| `cmake:tooling/platform` | 6 | cmake: 1, cpp-source: 2, header: 3 | unreviewed | — |
| `cmake:tooling/profiling` | 1 | cmake: 1 | unreviewed | — |
| `cmake:tooling/tracing` | 1 | cmake: 1 | unreviewed | — |
| `cmake:transport` | 2 | cmake: 1, header: 1 | unreviewed | — |
| `cmake:transport/framing` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:transport/quic` | 1 | cmake: 1 | unreviewed | — |
| `cmake:transport/relay` | 1 | cmake: 1 | unreviewed | — |
| `cmake:transport/serialization` | 2 | cmake: 1, header: 1 | unreviewed | — |
| `cmake:transport/tcp` | 3 | cmake: 1, cpp-source: 1, header: 1 | unreviewed | — |
| `cmake:trust` | 2 | cmake: 1, header: 1 | unreviewed | — |
| `cmake:trust/decay` | 1 | cmake: 1 | unreviewed | — |
| `cmake:trust/exchange` | 1 | cmake: 1 | unreviewed | — |
| `cmake:trust/scoring` | 1 | cmake: 1 | unreviewed | — |
| `cmake:trust/store` | 1 | cmake: 1 | unreviewed | — |
| `docs-site` | 12 | dependency-lock: 1, javascript: 3, package-manifest: 1, source-asset: 4, web-component: 2, web-style: 1 | unreviewed | — |
| `scripts` | 24 | build-config: 2, javascript: 9, powershell: 1, python: 6, service-unit: 1, shell: 5 | unreviewed | — |

## Remaining investigation waves

1. Trace every declared module to actual targets, compiled sources and consumers; distinguish active, interface-only, orphaned and deferred code. Resolve dependency cycles and owner lifetimes using the real build graph, not this directory heuristic.
2. Follow product workflows across CLI, compiler/planning, runtime/contracts, provider/network/session boundaries, storage and observation. Record request/result/action ownership and failure/restart behavior; do not certify modules from file counts.
3. Test and reverify bounded repairs through actual consumers, installed library APIs and native Linux/Windows integration. Keep benchmark, packaging, telemetry and two-node MVP evidence separate.
4. Reconcile in-scope RFC/spec requirements, provenance, versioning and remaining deferred surfaces. Update manual review extent and the gap register only from new evidence. Private security triage follows its separate reporting process.

## Regeneration and drift check

```sh
node scripts/build-codebase-inventory.mjs
node scripts/build-codebase-inventory.mjs --check
```

Regenerate after tracked source/build additions or changes. `--check` compares both generated artifacts and fails on drift; it does not execute tests or grant review status. Unknown/non-source paths remain separately accounted for; add a source-kind rule when adopting a new source format. Inputs cover C/C++ headers, assembly, scripts, schemas, CMake/build templates, configuration, packaging and docs-site code/assets.

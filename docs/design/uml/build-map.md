# Current build atlas

Snapshot: `667c5c0d98ad5788d226b951abf61a0b30102562`. This is a static map of the **current tracked code/build files**, not an RFC architecture or configured build result.

`files[].sha256_git_blob` in JSON means SHA-256 of the exact file-content bytes returned by `git show <snapshot>:<path>`, not a Git object ID. Source text is decoded explicitly as UTF-8 with strict error handling; generated documents use UTF-8.

The diagram [build-map.puml](./build-map.puml) shows selected production aggregate targets and their literal direct dependencies. [build-map.json](./build-map.json) is the complete machine-readable inventory, including every tracked path, every parsed CMake command, exact source ownership, conditions, aliases, dormant files, external integration and unresolved expressions.

## Coverage and interpretation

- tracked tree paths: **972**.
- build integration files: **131**.
- cmake lists: **124**.
- cmake modules: **5**.
- package templates: **2**.
- parsed commands: **1201**.
- declaration occurrences: **155**.
- target keys including symbolic references: **149**.
- source records: **360**.
- link records: **337**.
- potentially root reachable files: **113**.
- not root reached files: **18**.
- unresolved or genex records: **204**.

- Potential reachability follows literal add_subdirectory/include edges across all branches; it does not prove selected options, guard order, TARGET existence, return/FATAL_ERROR continuation or successful configure.
- CMAKE_SOURCE_DIR/PROJECT_SOURCE_DIR path substitutions describe the root checkout context; standalone entry-point roots differ.
- Unknown variables, environment/cache lookups, generator expressions, fetched/generated targets and function/loop-dependent text remain explicit.
- Function bodies are recorded separately as definition_only; direct calls additionally carry function_invocation provenance. Dynamic recursive traversal is not executed.
- PUBLIC/PRIVATE/INTERFACE source declarations are preserved; INTERFACE headers are not counted as compiled translation units.
- No external fetched package internals are enumerated; only tracked wrappers, find-package and FetchContent declarations.
- The whole tracked-path inventory does not claim every tracked source is a CMake compilation input.

“Potentially reachable” means a path exists in the root syntax graph. **All branches are retained**: it does not mean all targets coexist, that Linux/Windows options work, or that configure/build/tests passed. A file not reached from root can be a deliberate standalone project, a template recipe, a dormant placeholder, or archived history. Target/source/link condition columns describe local file blocks. Parent directory conditions are recorded by the file route below and `root_entry_route_conditions` / `root_entry_route_via` in JSON; they must also be satisfied. A first route is a syntax witness, not proof that it executes.

## Build file inventory

| Exact tracked file | Root syntax reachability | Parent route / status | Commands |
| --- | --- | --- | --- |
| `CMakeLists.txt` | potentially_reachable_syntax | `no incoming root route` | 106 |
| `acl/CMakeLists.txt` | not_reached_by_root_static_edges | `no incoming root route` | 8 |
| `acl/policy/CMakeLists.txt` | not_reached_by_root_static_edges | `no incoming root route` | 2 |
| `acl/presets/CMakeLists.txt` | not_reached_by_root_static_edges | `no incoming root route` | 2 |
| `acl/revocation/CMakeLists.txt` | not_reached_by_root_static_edges | `no incoming root route` | 2 |
| `bench/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:75; entry guards: CMakeLists.txt:75 if(BUILD_BENCHMARKS); return(): bench/CMakeLists.txt:10` | 19 |
| `bench/anti_entropy/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:75 → bench/CMakeLists.txt:17; entry guards: CMakeLists.txt:75 if(BUILD_BENCHMARKS)` | 10 |
| `bench/gossip_throughput/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:75 → bench/CMakeLists.txt:16; entry guards: CMakeLists.txt:75 if(BUILD_BENCHMARKS)` | 10 |
| `bench/tcp_sessions/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:75 → bench/CMakeLists.txt:14; entry guards: CMakeLists.txt:75 if(BUILD_BENCHMARKS)` | 10 |
| `bench/udp_targets/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:75 → bench/CMakeLists.txt:15; entry guards: CMakeLists.txt:75 if(BUILD_BENCHMARKS)` | 10 |
| `cmake/CPackRpm.cmake` | potentially_reachable_syntax | `CMakeLists.txt:208` | 35 |
| `cmake/CompilerOptions.cmake` | potentially_reachable_syntax | `CMakeLists.txt:51` | 20 |
| `cmake/InstallRules.cmake` | potentially_reachable_syntax | `CMakeLists.txt:52` | 6 |
| `cmake/SMOConfig.cmake.in` | not_reached_by_root_static_edges | `package template input / generated-package recipe` | 4 |
| `cmake/TestScopes.cmake` | potentially_reachable_syntax | `CMakeLists.txt:53 → cmake/dependencies.cmake:75` | 7 |
| `cmake/dependencies.cmake` | potentially_reachable_syntax | `CMakeLists.txt:53` | 39 |
| `cmd/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:68` | 5 |
| `cmd/smo-admin/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:68 → cmd/CMakeLists.txt:4` | 9 |
| `cmd/smo-cli/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:68 → cmd/CMakeLists.txt:1` | 9 |
| `cmd/smo-debug/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:68 → cmd/CMakeLists.txt:5` | 5 |
| `cmd/smo-node/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:68 → cmd/CMakeLists.txt:3` | 10 |
| `cmd/smo/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:68 → cmd/CMakeLists.txt:2` | 10 |
| `compiler/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:64` | 12 |
| `compiler/ast/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:64 → compiler/CMakeLists.txt:10` | 2 |
| `compiler/graph/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:64 → compiler/CMakeLists.txt:15` | 2 |
| `compiler/optimizer/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:64 → compiler/CMakeLists.txt:14` | 2 |
| `compiler/parser/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:64 → compiler/CMakeLists.txt:12` | 2 |
| `compiler/planner/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:64 → compiler/CMakeLists.txt:13` | 2 |
| `compiler/smir/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:64 → compiler/CMakeLists.txt:11` | 2 |
| `compiler/validator/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:64 → compiler/CMakeLists.txt:16` | 2 |
| `contract/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:61` | 6 |
| `contract/factory/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:61 → contract/CMakeLists.txt:13` | 2 |
| `contract/kernel/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:61 → contract/CMakeLists.txt:14` | 2 |
| `contract/registry/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:61 → contract/CMakeLists.txt:12` | 2 |
| `core/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58` | 38 |
| `core/acl/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:46` | 10 |
| `core/authority/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:38` | 3 |
| `core/bootstrap/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:42` | 2 |
| `core/capability/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:22` | 1 |
| `core/cbor/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:48` | 2 |
| `core/certificate/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:29` | 2 |
| `core/consensus/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:45` | 2 |
| `core/contract/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:21` | 2 |
| `core/crypto/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:26` | 11 |
| `core/discovery/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:32` | 2 |
| `core/enroll/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:37` | 2 |
| `core/errors/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:25` | 1 |
| `core/federation/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:49` | 23 |
| `core/fsm/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:30` | 2 |
| `core/genesis/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:40` | 3 |
| `core/governance/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:33` | 2 |
| `core/identity/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:28` | 2 |
| `core/intent/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:19` | 1 |
| `core/join/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:44` | 1 |
| `core/mesh/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:39` | 2 |
| `core/network/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:36` | 2 |
| `core/observability/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:47` | 6 |
| `core/opcode/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:20` | 2 |
| `core/recovery/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:41` | 2 |
| `core/runtime/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:43` | 6 |
| `core/runtime/engine/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:56` | 64 |
| `core/runtime/engine/SmoRuntimeEngineConfig.cmake.in` | not_reached_by_root_static_edges | `package template input / generated-package recipe` | 4 |
| `core/select/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:35` | 2 |
| `core/session/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:23` | 2 |
| `core/state/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:24` | 1 |
| `core/storage/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:27` | 3 |
| `core/transport/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:31` | 2 |
| `core/transport/portable/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:57` | 36 |
| `core/trust/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:58 → core/CMakeLists.txt:34` | 2 |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt` | not_reached_by_root_static_edges | `project() exists; standalone/archived entry, not root-reached` | 81 |
| `examples/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:70` | 4 |
| `protocol/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:59` | 10 |
| `protocol/encryption/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:59 → protocol/CMakeLists.txt:14` | 3 |
| `protocol/packet/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:59 → protocol/CMakeLists.txt:11` | 3 |
| `protocol/replay/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:59 → protocol/CMakeLists.txt:15` | 3 |
| `protocol/schema/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:59 → protocol/CMakeLists.txt:12` | 3 |
| `protocol/signing/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:59 → protocol/CMakeLists.txt:13` | 3 |
| `providers/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:66` | 6 |
| `providers/blake3_provider/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:66 → providers/CMakeLists.txt:1` | 5 |
| `providers/suite1_classical/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:66 → providers/CMakeLists.txt:2` | 4 |
| `providers/suite2_modern/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:66 → providers/CMakeLists.txt:3` | 4 |
| `providers/suite3_purepqc/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:66 → providers/CMakeLists.txt:5; entry guards: providers/CMakeLists.txt:5 if(WITH_PQC)` | 4 |
| `runtime/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:69` | 4 |
| `runtime/audit/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:69 → runtime/CMakeLists.txt:6` | 2 |
| `runtime/fsm/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:69 → runtime/CMakeLists.txt:5` | 2 |
| `runtime/fsm/consensus_fsm/CMakeLists.txt` | not_reached_by_root_static_edges | `no incoming root route` | 2 |
| `runtime/fsm/mesh_fsm/CMakeLists.txt` | not_reached_by_root_static_edges | `no incoming root route` | 2 |
| `runtime/fsm/node_fsm/CMakeLists.txt` | not_reached_by_root_static_edges | `no incoming root route` | 2 |
| `runtime/fsm/transitions/CMakeLists.txt` | not_reached_by_root_static_edges | `no incoming root route` | 2 |
| `runtime/recovery/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:69 → runtime/CMakeLists.txt:7` | 2 |
| `runtime/scheduler/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:69 → runtime/CMakeLists.txt:3` | 2 |
| `runtime/workerpool/CMakeLists.txt` | not_reached_by_root_static_edges | `no incoming root route` | 2 |
| `sdk/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:65` | 5 |
| `sdk/client/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:65 → sdk/CMakeLists.txt:8` | 2 |
| `sdk/plugin/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:65 → sdk/CMakeLists.txt:9` | 2 |
| `storage/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:60` | 11 |
| `storage/audit_store/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:60 → storage/CMakeLists.txt:13` | 3 |
| `storage/dag_store/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:60 → storage/CMakeLists.txt:14` | 3 |
| `storage/node_store/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:60 → storage/CMakeLists.txt:15` | 3 |
| `storage/policy_store/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:60 → storage/CMakeLists.txt:16` | 2 |
| `storage/session_store/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:60 → storage/CMakeLists.txt:11` | 3 |
| `storage/trust_store/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:60 → storage/CMakeLists.txt:12` | 3 |
| `tests/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:71` | 201 |
| `tests/adversarial/CMakeLists.txt` | not_reached_by_root_static_edges | `no incoming root route` | 2 |
| `tests/chaos/CMakeLists.txt` | not_reached_by_root_static_edges | `no incoming root route` | 2 |
| `tests/integration/CMakeLists.txt` | not_reached_by_root_static_edges | `no incoming root route` | 2 |
| `tests/integration/observability_component/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:71 → tests/CMakeLists.txt:49` | 23 |
| `tests/integration/runtime_package_consumer/CMakeLists.txt` | not_reached_by_root_static_edges | `project() exists; standalone/archived entry, not root-reached` | 9 |
| `tests/mesh/CMakeLists.txt` | not_reached_by_root_static_edges | `no incoming root route` | 2 |
| `tests/replay/CMakeLists.txt` | not_reached_by_root_static_edges | `no incoming root route` | 2 |
| `third_party/blake3/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:28` | 11 |
| `third_party/liboqs/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:31; entry guards: CMakeLists.txt:31 if(WITH_PQC)` | 9 |
| `third_party/monocypher/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:29` | 6 |
| `third_party/sqlite3/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:27` | 6 |
| `tooling/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:67` | 8 |
| `tooling/audit-viewer/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:67 → tooling/CMakeLists.txt:10` | 2 |
| `tooling/metrics/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:67 → tooling/CMakeLists.txt:8` | 2 |
| `tooling/platform/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:67 → tooling/CMakeLists.txt:1` | 57 |
| `tooling/profiling/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:67 → tooling/CMakeLists.txt:9` | 2 |
| `tooling/tracing/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:67 → tooling/CMakeLists.txt:7` | 2 |
| `transport/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:62` | 10 |
| `transport/framing/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:62 → transport/CMakeLists.txt:13` | 3 |
| `transport/quic/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:62 → transport/CMakeLists.txt:11` | 2 |
| `transport/relay/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:62 → transport/CMakeLists.txt:12` | 2 |
| `transport/serialization/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:62 → transport/CMakeLists.txt:14` | 2 |
| `transport/tcp/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:62 → transport/CMakeLists.txt:10` | 1 |
| `trust/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:63` | 9 |
| `trust/decay/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:63 → trust/CMakeLists.txt:11` | 2 |
| `trust/exchange/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:63 → trust/CMakeLists.txt:13` | 2 |
| `trust/scoring/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:63 → trust/CMakeLists.txt:10` | 2 |
| `trust/store/CMakeLists.txt` | potentially_reachable_syntax | `CMakeLists.txt:63 → trust/CMakeLists.txt:12` | 2 |

## Control flow and helper definitions

| Exact source | Command / branch | Enclosing local context |
| --- | --- | --- |
| `CMakeLists.txt:12` | `if(WITH_PQC)` | `unconditional in file` |
| `CMakeLists.txt:22` | `if(NOT CMAKE_BUILD_TYPE)` | `unconditional in file` |
| `CMakeLists.txt:30` | `if(WITH_PQC)` | `unconditional in file` |
| `CMakeLists.txt:74` | `if(BUILD_BENCHMARKS)` | `unconditional in file` |
| `CMakeLists.txt:92` | `if(WITH_PQC)` | `unconditional in file` |
| `CMakeLists.txt:132` | `if(WITH_PQC)` | `unconditional in file` |
| `bench/CMakeLists.txt:8` | `if(NOT BUILD_BENCHMARKS)` | `unconditional in file` |
| `bench/CMakeLists.txt:10` | `return()` | `if(NOT BUILD_BENCHMARKS)` |
| `bench/CMakeLists.txt:30` | `if(WITH_PQC)` | `unconditional in file` |
| `bench/anti_entropy/CMakeLists.txt:16` | `if(WITH_PQC)` | `unconditional in file` |
| `bench/gossip_throughput/CMakeLists.txt:16` | `if(WITH_PQC)` | `unconditional in file` |
| `bench/tcp_sessions/CMakeLists.txt:16` | `if(WITH_PQC)` | `unconditional in file` |
| `bench/udp_targets/CMakeLists.txt:16` | `if(WITH_PQC)` | `unconditional in file` |
| `cmake/CPackRpm.cmake:29` | `if(CMAKE_SYSTEM_PROCESSOR STREQUAL x86_64)` | `unconditional in file` |
| `cmake/CPackRpm.cmake:31` | `elseif(CMAKE_SYSTEM_PROCESSOR STREQUAL aarch64)` | `elseif(CMAKE_SYSTEM_PROCESSOR STREQUAL aarch64) [previous: if(CMAKE_SYSTEM_PROCESSOR STREQUAL x86_64), elseif(CMAKE_SYSTEM_PROCESSOR STREQUAL aarch64)]` |
| `cmake/CPackRpm.cmake:33` | `else()` | `else() [previous: if(CMAKE_SYSTEM_PROCESSOR STREQUAL x86_64), elseif(CMAKE_SYSTEM_PROCESSOR STREQUAL aarch64)]` |
| `cmake/CPackRpm.cmake:50` | `if(CMAKE_BUILD_TYPE MATCHES ^(Debug\|RelWithDebInfo)$)` | `unconditional in file` |
| `cmake/CPackRpm.cmake:54` | `else()` | `else() [previous: if(CMAKE_BUILD_TYPE MATCHES ^(Debug\|RelWithDebInfo)$)]` |
| `cmake/CompilerOptions.cmake:2` | `function(smo_set_warnings target)` | `unconditional in file` |
| `cmake/CompilerOptions.cmake:3` | `if(MSVC)` | `function(smo_set_warnings target)` |
| `cmake/CompilerOptions.cmake:5` | `else()` | `function(smo_set_warnings target); else() [previous: if(MSVC)]` |
| `cmake/CompilerOptions.cmake:20` | `function(smo_set_optimisation target)` | `unconditional in file` |
| `cmake/CompilerOptions.cmake:21` | `if(CMAKE_BUILD_TYPE STREQUAL Release)` | `function(smo_set_optimisation target)` |
| `cmake/CompilerOptions.cmake:27` | `elseif(CMAKE_BUILD_TYPE STREQUAL RelWithDebInfo)` | `function(smo_set_optimisation target); elseif(CMAKE_BUILD_TYPE STREQUAL RelWithDebInfo) [previous: if(CMAKE_BUILD_TYPE STREQUAL Release), elseif(CMAKE_BUILD_TYPE STREQUAL RelWithDebInfo)]` |
| `cmake/CompilerOptions.cmake:29` | `elseif(CMAKE_BUILD_TYPE STREQUAL Debug)` | `function(smo_set_optimisation target); elseif(CMAKE_BUILD_TYPE STREQUAL Debug) [previous: if(CMAKE_BUILD_TYPE STREQUAL Release), elseif(CMAKE_BUILD_TYPE STREQUAL RelWithDebInfo)]` |
| `cmake/CompilerOptions.cmake:36` | `function(smo_link_dependencies target)` | `unconditional in file` |
| `cmake/InstallRules.cmake:2` | `function(smo_install_library target directory)` | `unconditional in file` |
| `cmake/InstallRules.cmake:11` | `function(smo_install_binary target)` | `unconditional in file` |
| `cmake/TestScopes.cmake:4` | `function(smo_label_upstream_tests directory)` | `unconditional in file` |
| `cmake/TestScopes.cmake:7` | `foreach(test_subdirectory IN LISTS test_subdirectories)` | `function(smo_label_upstream_tests directory)` |
| `cmake/dependencies.cmake:77` | `if(WITH_PQC)` | `unconditional in file` |
| `cmake/dependencies.cmake:80` | `foreach(smo_test_dependency IN LISTS smo_test_dependencies)` | `unconditional in file` |
| `cmake/dependencies.cmake:83` | `if(smo_test_populated)` | `foreach(smo_test_dependency IN LISTS smo_test_dependencies)` |
| `cmd/smo-admin/CMakeLists.txt:3` | `if(WITH_PQC)` | `unconditional in file` |
| `cmd/smo-cli/CMakeLists.txt:3` | `if(WITH_PQC)` | `unconditional in file` |
| `cmd/smo-node/CMakeLists.txt:3` | `if(WITH_PQC)` | `unconditional in file` |
| `cmd/smo/CMakeLists.txt:4` | `if(WITH_PQC)` | `unconditional in file` |
| `core/acl/CMakeLists.txt:6` | `if(NOT yaml-cpp_FOUND)` | `unconditional in file` |
| `core/crypto/CMakeLists.txt:18` | `if(WITH_PQC)` | `unconditional in file` |
| `core/crypto/CMakeLists.txt:41` | `if(WITH_PQC)` | `unconditional in file` |
| `core/runtime/engine/CMakeLists.txt:4` | `if(CMAKE_SOURCE_DIR STREQUAL CMAKE_CURRENT_SOURCE_DIR)` | `unconditional in file` |
| `core/runtime/engine/CMakeLists.txt:35` | `foreach(role foundation telemetry runtime_engine listener_bindings)` | `unconditional in file` |
| `core/runtime/engine/CMakeLists.txt:46` | `if(MSVC)` | `foreach(role foundation telemetry runtime_engine listener_bindings)` |
| `core/runtime/engine/CMakeLists.txt:48` | `else()` | `foreach(role foundation telemetry runtime_engine listener_bindings); else() [previous: if(MSVC)]` |
| `core/runtime/engine/CMakeLists.txt:51` | `if(NOT TARGET smo::${role})` | `foreach(role foundation telemetry runtime_engine listener_bindings)` |
| `core/runtime/engine/CMakeLists.txt:89` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` | `unconditional in file` |
| `core/runtime/engine/CMakeLists.txt:116` | `if(SMO_RUNTIME_ENGINE_STANDALONE)` | `unconditional in file` |
| `core/runtime/engine/CMakeLists.txt:119` | `if(BUILD_TESTING)` | `if(SMO_RUNTIME_ENGINE_STANDALONE)` |
| `core/transport/portable/CMakeLists.txt:4` | `if(CMAKE_SOURCE_DIR STREQUAL CMAKE_CURRENT_SOURCE_DIR)` | `unconditional in file` |
| `core/transport/portable/CMakeLists.txt:11` | `if(NOT TARGET smo_foundation)` | `unconditional in file` |
| `core/transport/portable/CMakeLists.txt:32` | `if(WIN32)` | `unconditional in file` |
| `core/transport/portable/CMakeLists.txt:35` | `if(MSVC)` | `unconditional in file` |
| `core/transport/portable/CMakeLists.txt:37` | `else()` | `else() [previous: if(MSVC)]` |
| `core/transport/portable/CMakeLists.txt:44` | `if(SMO_TCP_STANDALONE AND BUILD_TESTING)` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:12` | `if(CMAKE_SYSTEM_PROCESSOR MATCHES x86_64\|AMD64)` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:15` | `elseif(CMAKE_SYSTEM_PROCESSOR MATCHES aarch64\|arm64\|armv8)` | `elseif(CMAKE_SYSTEM_PROCESSOR MATCHES aarch64\|arm64\|armv8) [previous: if(CMAKE_SYSTEM_PROCESSOR MATCHES x86_64\|AMD64), elseif(CMAKE_SYSTEM_PROCESSOR MATCHES aarch64\|arm64\|armv8)]` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:18` | `else()` | `else() [previous: if(CMAKE_SYSTEM_PROCESSOR MATCHES x86_64\|AMD64), elseif(CMAKE_SYSTEM_PROCESSOR MATCHES aarch64\|arm64\|armv8)]` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:42` | `if(NOT LIBOQS_LIB OR NOT LIBOQS_INCLUDE)` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:45` | `if(DEFINED ENV{LIBOQS_PATH})` | `if(NOT LIBOQS_LIB OR NOT LIBOQS_INCLUDE)` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:47` | `else()` | `if(NOT LIBOQS_LIB OR NOT LIBOQS_INCLUDE); else() [previous: if(DEFINED ENV{LIBOQS_PATH})]` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:59` | `if(NOT LIBOQS_LIB OR NOT LIBOQS_INCLUDE)` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:61` | `else()` | `else() [previous: if(NOT LIBOQS_LIB OR NOT LIBOQS_INCLUDE)]` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:73` | `if(NOT MINIUPNP_LIB OR NOT MINIUPNP_INCLUDE)` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:77` | `else()` | `else() [previous: if(NOT MINIUPNP_LIB OR NOT MINIUPNP_INCLUDE)]` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:100` | `if(NOT CMAKE_BUILD_TYPE)` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:104` | `if(CMAKE_BUILD_TYPE STREQUAL Release)` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:107` | `else()` | `else() [previous: if(CMAKE_BUILD_TYPE STREQUAL Release)]` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:157` | `if(MINIUPNP_INCLUDE)` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:159` | `else()` | `else() [previous: if(MINIUPNP_INCLUDE)]` |
| `providers/CMakeLists.txt:4` | `if(WITH_PQC)` | `unconditional in file` |
| `tests/CMakeLists.txt:26` | `if(WITH_PQC)` | `unconditional in file` |
| `tests/CMakeLists.txt:403` | `if(WITH_PQC)` | `unconditional in file` |
| `tests/integration/observability_component/CMakeLists.txt:4` | `if(CMAKE_SOURCE_DIR STREQUAL CMAKE_CURRENT_SOURCE_DIR)` | `unconditional in file` |
| `tests/integration/observability_component/CMakeLists.txt:12` | `if(NOT TARGET smo_telemetry)` | `unconditional in file` |
| `tests/integration/observability_component/CMakeLists.txt:16` | `if(NOT TARGET smo_observability)` | `unconditional in file` |
| `tests/integration/observability_component/CMakeLists.txt:22` | `if(SMO_OBSERVABILITY_COMPONENT_STANDALONE AND (TARGET smo_core OR TARGET smo_runtime))` | `unconditional in file` |
| `third_party/blake3/CMakeLists.txt:10` | `if(CMAKE_SYSTEM_PROCESSOR MATCHES aarch64\|ARM64)` | `unconditional in file` |
| `third_party/blake3/CMakeLists.txt:17` | `if(CMAKE_SYSTEM_PROCESSOR MATCHES x86_64\|AMD64)` | `unconditional in file` |
| `third_party/monocypher/CMakeLists.txt:9` | `if(CMAKE_C_COMPILER_ID MATCHES GNU\|Clang)` | `unconditional in file` |
| `third_party/sqlite3/CMakeLists.txt:12` | `if(CMAKE_BUILD_TYPE STREQUAL Release)` | `unconditional in file` |
| `tooling/platform/CMakeLists.txt:6` | `if(CMAKE_SOURCE_DIR STREQUAL CMAKE_CURRENT_SOURCE_DIR)` | `unconditional in file` |
| `tooling/platform/CMakeLists.txt:19` | `foreach(helper IN ITEMS smo_clipboard smo_line_editor)` | `unconditional in file` |
| `tooling/platform/CMakeLists.txt:26` | `if(MSVC)` | `foreach(helper IN ITEMS smo_clipboard smo_line_editor)` |
| `tooling/platform/CMakeLists.txt:28` | `else()` | `foreach(helper IN ITEMS smo_clipboard smo_line_editor); else() [previous: if(MSVC)]` |
| `tooling/platform/CMakeLists.txt:31` | `if(SMO_HELPERS_SANITIZERS)` | `foreach(helper IN ITEMS smo_clipboard smo_line_editor)` |
| `tooling/platform/CMakeLists.txt:32` | `if(WIN32 OR MSVC)` | `foreach(helper IN ITEMS smo_clipboard smo_line_editor); if(SMO_HELPERS_SANITIZERS)` |
| `tooling/platform/CMakeLists.txt:41` | `if(WIN32)` | `unconditional in file` |
| `tooling/platform/CMakeLists.txt:44` | `if(CMAKE_SYSTEM_NAME STREQUAL Linux AND SMO_HELPERS_WITH_X11)` | `unconditional in file` |
| `tooling/platform/CMakeLists.txt:46` | `if(SMO_X11_INCLUDE_DIR)` | `if(CMAKE_SYSTEM_NAME STREQUAL Linux AND SMO_HELPERS_WITH_X11)` |
| `tooling/platform/CMakeLists.txt:50` | `else()` | `if(CMAKE_SYSTEM_NAME STREQUAL Linux AND SMO_HELPERS_WITH_X11); else() [previous: if(SMO_X11_INCLUDE_DIR)]` |
| `tooling/platform/CMakeLists.txt:55` | `if(SMO_HELPERS_BUILD_TESTS)` | `unconditional in file` |
| `tooling/platform/CMakeLists.txt:56` | `foreach(component IN ITEMS clipboard line_editor)` | `if(SMO_HELPERS_BUILD_TESTS)` |
| `tooling/platform/CMakeLists.txt:60` | `if(MSVC)` | `if(SMO_HELPERS_BUILD_TESTS); foreach(component IN ITEMS clipboard line_editor)` |
| `tooling/platform/CMakeLists.txt:63` | `if(SMO_HELPERS_SANITIZERS)` | `if(SMO_HELPERS_BUILD_TESTS); foreach(component IN ITEMS clipboard line_editor)` |
| `cmake/SMOConfig.cmake.in` | template placeholders: `@PACKAGE_CMAKE_INSTALL_INCLUDEDIR@`, `@PACKAGE_CMAKE_INSTALL_LIBDIR@`, `@PACKAGE_INIT@` | generated package recipe |
| `core/runtime/engine/SmoRuntimeEngineConfig.cmake.in` | template placeholders: `@PACKAGE_INIT@` | generated package recipe |

## Directory and include edges

| Source | Command edge | Destination | Conditions |
| --- | --- | --- |
| `CMakeLists.txt:27` | `add_subdirectory` `third_party/sqlite3` | `third_party/sqlite3/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:28` | `add_subdirectory` `third_party/blake3` | `third_party/blake3/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:29` | `add_subdirectory` `third_party/monocypher` | `third_party/monocypher/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:31` | `add_subdirectory` `third_party/liboqs` | `third_party/liboqs/CMakeLists.txt` | `if(WITH_PQC)` |
| `CMakeLists.txt:56` | `add_subdirectory` `core/runtime/engine` | `core/runtime/engine/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:57` | `add_subdirectory` `core/transport/portable` | `core/transport/portable/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:58` | `add_subdirectory` `core` | `core/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:59` | `add_subdirectory` `protocol` | `protocol/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:60` | `add_subdirectory` `storage` | `storage/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:61` | `add_subdirectory` `contract` | `contract/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:62` | `add_subdirectory` `transport` | `transport/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:63` | `add_subdirectory` `trust` | `trust/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:64` | `add_subdirectory` `compiler` | `compiler/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:65` | `add_subdirectory` `sdk` | `sdk/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:66` | `add_subdirectory` `providers` | `providers/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:67` | `add_subdirectory` `tooling` | `tooling/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:68` | `add_subdirectory` `cmd` | `cmd/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:69` | `add_subdirectory` `runtime` | `runtime/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:70` | `add_subdirectory` `examples` | `examples/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:71` | `add_subdirectory` `tests` | `tests/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:75` | `add_subdirectory` `bench` | `bench/CMakeLists.txt` | `if(BUILD_BENCHMARKS)` |
| `acl/CMakeLists.txt:10` | `add_subdirectory` `policy` | `acl/policy/CMakeLists.txt` | `unconditional in file` |
| `acl/CMakeLists.txt:11` | `add_subdirectory` `presets` | `acl/presets/CMakeLists.txt` | `unconditional in file` |
| `acl/CMakeLists.txt:12` | `add_subdirectory` `revocation` | `acl/revocation/CMakeLists.txt` | `unconditional in file` |
| `bench/CMakeLists.txt:14` | `add_subdirectory` `tcp_sessions` | `bench/tcp_sessions/CMakeLists.txt` | `unconditional in file` |
| `bench/CMakeLists.txt:15` | `add_subdirectory` `udp_targets` | `bench/udp_targets/CMakeLists.txt` | `unconditional in file` |
| `bench/CMakeLists.txt:16` | `add_subdirectory` `gossip_throughput` | `bench/gossip_throughput/CMakeLists.txt` | `unconditional in file` |
| `bench/CMakeLists.txt:17` | `add_subdirectory` `anti_entropy` | `bench/anti_entropy/CMakeLists.txt` | `unconditional in file` |
| `cmd/CMakeLists.txt:1` | `add_subdirectory` `smo-cli` | `cmd/smo-cli/CMakeLists.txt` | `unconditional in file` |
| `cmd/CMakeLists.txt:2` | `add_subdirectory` `smo` | `cmd/smo/CMakeLists.txt` | `unconditional in file` |
| `cmd/CMakeLists.txt:3` | `add_subdirectory` `smo-node` | `cmd/smo-node/CMakeLists.txt` | `unconditional in file` |
| `cmd/CMakeLists.txt:4` | `add_subdirectory` `smo-admin` | `cmd/smo-admin/CMakeLists.txt` | `unconditional in file` |
| `cmd/CMakeLists.txt:5` | `add_subdirectory` `smo-debug` | `cmd/smo-debug/CMakeLists.txt` | `unconditional in file` |
| `compiler/CMakeLists.txt:10` | `add_subdirectory` `ast` | `compiler/ast/CMakeLists.txt` | `unconditional in file` |
| `compiler/CMakeLists.txt:11` | `add_subdirectory` `smir` | `compiler/smir/CMakeLists.txt` | `unconditional in file` |
| `compiler/CMakeLists.txt:12` | `add_subdirectory` `parser` | `compiler/parser/CMakeLists.txt` | `unconditional in file` |
| `compiler/CMakeLists.txt:13` | `add_subdirectory` `planner` | `compiler/planner/CMakeLists.txt` | `unconditional in file` |
| `compiler/CMakeLists.txt:14` | `add_subdirectory` `optimizer` | `compiler/optimizer/CMakeLists.txt` | `unconditional in file` |
| `compiler/CMakeLists.txt:15` | `add_subdirectory` `graph` | `compiler/graph/CMakeLists.txt` | `unconditional in file` |
| `compiler/CMakeLists.txt:16` | `add_subdirectory` `validator` | `compiler/validator/CMakeLists.txt` | `unconditional in file` |
| `contract/CMakeLists.txt:12` | `add_subdirectory` `registry` | `contract/registry/CMakeLists.txt` | `unconditional in file` |
| `contract/CMakeLists.txt:13` | `add_subdirectory` `factory` | `contract/factory/CMakeLists.txt` | `unconditional in file` |
| `contract/CMakeLists.txt:14` | `add_subdirectory` `kernel` | `contract/kernel/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:19` | `add_subdirectory` `intent` | `core/intent/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:20` | `add_subdirectory` `opcode` | `core/opcode/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:21` | `add_subdirectory` `contract` | `core/contract/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:22` | `add_subdirectory` `capability` | `core/capability/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:23` | `add_subdirectory` `session` | `core/session/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:24` | `add_subdirectory` `state` | `core/state/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:25` | `add_subdirectory` `errors` | `core/errors/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:26` | `add_subdirectory` `crypto` | `core/crypto/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:27` | `add_subdirectory` `storage` | `core/storage/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:28` | `add_subdirectory` `identity` | `core/identity/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:29` | `add_subdirectory` `certificate` | `core/certificate/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:30` | `add_subdirectory` `fsm` | `core/fsm/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:31` | `add_subdirectory` `transport` | `core/transport/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:32` | `add_subdirectory` `discovery` | `core/discovery/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:33` | `add_subdirectory` `governance` | `core/governance/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:34` | `add_subdirectory` `trust` | `core/trust/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:35` | `add_subdirectory` `select` | `core/select/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:36` | `add_subdirectory` `network` | `core/network/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:37` | `add_subdirectory` `enroll` | `core/enroll/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:38` | `add_subdirectory` `authority` | `core/authority/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:39` | `add_subdirectory` `mesh` | `core/mesh/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:40` | `add_subdirectory` `genesis` | `core/genesis/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:41` | `add_subdirectory` `recovery` | `core/recovery/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:42` | `add_subdirectory` `bootstrap` | `core/bootstrap/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:43` | `add_subdirectory` `runtime` | `core/runtime/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:44` | `add_subdirectory` `join` | `core/join/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:45` | `add_subdirectory` `consensus` | `core/consensus/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:46` | `add_subdirectory` `acl` | `core/acl/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:47` | `add_subdirectory` `observability` | `core/observability/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:48` | `add_subdirectory` `cbor` | `core/cbor/CMakeLists.txt` | `unconditional in file` |
| `core/CMakeLists.txt:49` | `add_subdirectory` `federation` | `core/federation/CMakeLists.txt` | `unconditional in file` |
| `core/transport/portable/CMakeLists.txt:12` | `add_subdirectory` `${SMO_TCP_ROOT}/core/runtime/engine` | `core/runtime/engine/CMakeLists.txt` | `if(NOT TARGET smo_foundation)` |
| `protocol/CMakeLists.txt:11` | `add_subdirectory` `packet` | `protocol/packet/CMakeLists.txt` | `unconditional in file` |
| `protocol/CMakeLists.txt:12` | `add_subdirectory` `schema` | `protocol/schema/CMakeLists.txt` | `unconditional in file` |
| `protocol/CMakeLists.txt:13` | `add_subdirectory` `signing` | `protocol/signing/CMakeLists.txt` | `unconditional in file` |
| `protocol/CMakeLists.txt:14` | `add_subdirectory` `encryption` | `protocol/encryption/CMakeLists.txt` | `unconditional in file` |
| `protocol/CMakeLists.txt:15` | `add_subdirectory` `replay` | `protocol/replay/CMakeLists.txt` | `unconditional in file` |
| `providers/CMakeLists.txt:1` | `add_subdirectory` `blake3_provider` | `providers/blake3_provider/CMakeLists.txt` | `unconditional in file` |
| `providers/CMakeLists.txt:2` | `add_subdirectory` `suite1_classical` | `providers/suite1_classical/CMakeLists.txt` | `unconditional in file` |
| `providers/CMakeLists.txt:3` | `add_subdirectory` `suite2_modern` | `providers/suite2_modern/CMakeLists.txt` | `unconditional in file` |
| `providers/CMakeLists.txt:5` | `add_subdirectory` `suite3_purepqc` | `providers/suite3_purepqc/CMakeLists.txt` | `if(WITH_PQC)` |
| `runtime/CMakeLists.txt:3` | `add_subdirectory` `scheduler` | `runtime/scheduler/CMakeLists.txt` | `unconditional in file` |
| `runtime/CMakeLists.txt:5` | `add_subdirectory` `fsm` | `runtime/fsm/CMakeLists.txt` | `unconditional in file` |
| `runtime/CMakeLists.txt:6` | `add_subdirectory` `audit` | `runtime/audit/CMakeLists.txt` | `unconditional in file` |
| `runtime/CMakeLists.txt:7` | `add_subdirectory` `recovery` | `runtime/recovery/CMakeLists.txt` | `unconditional in file` |
| `sdk/CMakeLists.txt:8` | `add_subdirectory` `client` | `sdk/client/CMakeLists.txt` | `unconditional in file` |
| `sdk/CMakeLists.txt:9` | `add_subdirectory` `plugin` | `sdk/plugin/CMakeLists.txt` | `unconditional in file` |
| `storage/CMakeLists.txt:11` | `add_subdirectory` `session_store` | `storage/session_store/CMakeLists.txt` | `unconditional in file` |
| `storage/CMakeLists.txt:12` | `add_subdirectory` `trust_store` | `storage/trust_store/CMakeLists.txt` | `unconditional in file` |
| `storage/CMakeLists.txt:13` | `add_subdirectory` `audit_store` | `storage/audit_store/CMakeLists.txt` | `unconditional in file` |
| `storage/CMakeLists.txt:14` | `add_subdirectory` `dag_store` | `storage/dag_store/CMakeLists.txt` | `unconditional in file` |
| `storage/CMakeLists.txt:15` | `add_subdirectory` `node_store` | `storage/node_store/CMakeLists.txt` | `unconditional in file` |
| `storage/CMakeLists.txt:16` | `add_subdirectory` `policy_store` | `storage/policy_store/CMakeLists.txt` | `unconditional in file` |
| `tests/CMakeLists.txt:49` | `add_subdirectory` `integration/observability_component` | `tests/integration/observability_component/CMakeLists.txt` | `unconditional in file` |
| `tests/integration/observability_component/CMakeLists.txt:13` | `add_subdirectory` `${SMO_OBSERVABILITY_COMPONENT_ROOT}/core/runtime/engine` | `core/runtime/engine/CMakeLists.txt` | `if(NOT TARGET smo_telemetry)` |
| `tests/integration/observability_component/CMakeLists.txt:17` | `add_subdirectory` `${SMO_OBSERVABILITY_COMPONENT_ROOT}/core/observability` | `core/observability/CMakeLists.txt` | `if(NOT TARGET smo_observability)` |
| `tooling/CMakeLists.txt:1` | `add_subdirectory` `platform` | `tooling/platform/CMakeLists.txt` | `unconditional in file` |
| `tooling/CMakeLists.txt:7` | `add_subdirectory` `tracing` | `tooling/tracing/CMakeLists.txt` | `unconditional in file` |
| `tooling/CMakeLists.txt:8` | `add_subdirectory` `metrics` | `tooling/metrics/CMakeLists.txt` | `unconditional in file` |
| `tooling/CMakeLists.txt:9` | `add_subdirectory` `profiling` | `tooling/profiling/CMakeLists.txt` | `unconditional in file` |
| `tooling/CMakeLists.txt:10` | `add_subdirectory` `audit-viewer` | `tooling/audit-viewer/CMakeLists.txt` | `unconditional in file` |
| `transport/CMakeLists.txt:10` | `add_subdirectory` `tcp` | `transport/tcp/CMakeLists.txt` | `unconditional in file` |
| `transport/CMakeLists.txt:11` | `add_subdirectory` `quic` | `transport/quic/CMakeLists.txt` | `unconditional in file` |
| `transport/CMakeLists.txt:12` | `add_subdirectory` `relay` | `transport/relay/CMakeLists.txt` | `unconditional in file` |
| `transport/CMakeLists.txt:13` | `add_subdirectory` `framing` | `transport/framing/CMakeLists.txt` | `unconditional in file` |
| `transport/CMakeLists.txt:14` | `add_subdirectory` `serialization` | `transport/serialization/CMakeLists.txt` | `unconditional in file` |
| `trust/CMakeLists.txt:10` | `add_subdirectory` `scoring` | `trust/scoring/CMakeLists.txt` | `unconditional in file` |
| `trust/CMakeLists.txt:11` | `add_subdirectory` `decay` | `trust/decay/CMakeLists.txt` | `unconditional in file` |
| `trust/CMakeLists.txt:12` | `add_subdirectory` `store` | `trust/store/CMakeLists.txt` | `unconditional in file` |
| `trust/CMakeLists.txt:13` | `add_subdirectory` `exchange` | `trust/exchange/CMakeLists.txt` | `unconditional in file` |
| `CMakeLists.txt:41` | `include` `FetchContent` | `external_module_generated_or_unresolved` | `unconditional in file` |
| `CMakeLists.txt:51` | `include` `CompilerOptions` | `cmake/CompilerOptions.cmake` | `unconditional in file` |
| `CMakeLists.txt:52` | `include` `InstallRules` | `cmake/InstallRules.cmake` | `unconditional in file` |
| `CMakeLists.txt:53` | `include` `dependencies` | `cmake/dependencies.cmake` | `unconditional in file` |
| `CMakeLists.txt:178` | `include` `CMakePackageConfigHelpers` | `external_module_generated_or_unresolved` | `unconditional in file` |
| `CMakeLists.txt:208` | `include` `cmake/CPackRpm.cmake` | `cmake/CPackRpm.cmake` | `unconditional in file` |
| `CMakeLists.txt:211` | `include` `CPack` | `external_module_generated_or_unresolved` | `unconditional in file` |
| `cmake/SMOConfig.cmake.in:6` | `include` `${CMAKE_CURRENT_LIST_DIR}/SMO.cmake` | `external_module_generated_or_unresolved` | `unconditional in file` |
| `cmake/dependencies.cmake:1` | `include` `FetchContent` | `external_module_generated_or_unresolved` | `unconditional in file` |
| `cmake/dependencies.cmake:75` | `include` `${CMAKE_CURRENT_LIST_DIR}/TestScopes.cmake` | `cmake/TestScopes.cmake` | `unconditional in file` |
| `core/acl/CMakeLists.txt:7` | `include` `FetchContent` | `external_module_generated_or_unresolved` | `if(NOT yaml-cpp_FOUND)` |
| `core/runtime/engine/CMakeLists.txt:7` | `include` `CTest` | `external_module_generated_or_unresolved` | `if(CMAKE_SOURCE_DIR STREQUAL CMAKE_CURRENT_SOURCE_DIR)` |
| `core/runtime/engine/CMakeLists.txt:12` | `include` `GNUInstallDirs` | `external_module_generated_or_unresolved` | `unconditional in file` |
| `core/runtime/engine/CMakeLists.txt:13` | `include` `CMakePackageConfigHelpers` | `external_module_generated_or_unresolved` | `unconditional in file` |
| `core/runtime/engine/SmoRuntimeEngineConfig.cmake.in:4` | `include` `CMakeFindDependencyMacro` | `external_module_generated_or_unresolved` | `unconditional in file` |
| `core/runtime/engine/SmoRuntimeEngineConfig.cmake.in:6` | `include` `${CMAKE_CURRENT_LIST_DIR}/SmoRuntimeEngineTargets.cmake` | `external_module_generated_or_unresolved` | `unconditional in file` |
| `core/transport/portable/CMakeLists.txt:7` | `include` `CTest` | `external_module_generated_or_unresolved` | `if(CMAKE_SOURCE_DIR STREQUAL CMAKE_CURRENT_SOURCE_DIR)` |
| `tests/integration/observability_component/CMakeLists.txt:7` | `include` `CTest` | `external_module_generated_or_unresolved` | `if(CMAKE_SOURCE_DIR STREQUAL CMAKE_CURRENT_SOURCE_DIR)` |
| `third_party/liboqs/CMakeLists.txt:10` | `include` `FetchContent` | `external_module_generated_or_unresolved` | `unconditional in file` |

## Targets, source ownership and link visibility

Each declaration keeps its guard and source line. Repeated names can be separate root/standalone configurations or dormant duplicate definitions. Sources listed as INTERFACE describe consumers; they are not automatically compiled into the named target. Definitions inside helper functions remain symbolic unless an actual direct invocation is separately recorded.

### `${target}`

Reference-only target key; no tracked literal declaration at this key (may be external or dynamically bound).


| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `cmake/CompilerOptions.cmake:37` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_protocol` | `cmake/CompilerOptions.cmake:37` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_trust` | `cmake/CompilerOptions.cmake:37` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_acl` | `cmake/CompilerOptions.cmake:37` | `function(smo_link_dependencies target)` |
| PRIVATE | `fmt::fmt` | `cmake/CompilerOptions.cmake:37` | `function(smo_link_dependencies target)` |
| PRIVATE | `spdlog::spdlog` | `cmake/CompilerOptions.cmake:37` | `function(smo_link_dependencies target)` |

### `anti_entropy_benchmark`

- EXECUTABLE declaration `bench/anti_entropy/CMakeLists.txt:6`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `bench/anti_entropy/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_protocol` | `bench/anti_entropy/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_transport` | `bench/anti_entropy/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_storage` | `bench/anti_entropy/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `bench/anti_entropy/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_suite2_modern` | `bench/anti_entropy/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `benchmark::benchmark_main` | `bench/anti_entropy/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `bench/anti_entropy/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_suite3_purepqc` | `bench/anti_entropy/CMakeLists.txt:17` | `if(WITH_PQC)` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `bench/anti_entropy/anti_entropy.cpp` | `bench/anti_entropy/CMakeLists.txt:6` | `unconditional in file` |

### `gossip_benchmark`

- EXECUTABLE declaration `bench/gossip_throughput/CMakeLists.txt:6`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `bench/gossip_throughput/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_protocol` | `bench/gossip_throughput/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_transport` | `bench/gossip_throughput/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `bench/gossip_throughput/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_suite2_modern` | `bench/gossip_throughput/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `benchmark::benchmark_main` | `bench/gossip_throughput/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `bench/gossip_throughput/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_suite3_purepqc` | `bench/gossip_throughput/CMakeLists.txt:17` | `if(WITH_PQC)` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `bench/gossip_throughput/gossip_throughput.cpp` | `bench/gossip_throughput/CMakeLists.txt:6` | `unconditional in file` |

### `run_all_benchmarks`

- CUSTOM declaration `bench/CMakeLists.txt:38`; `unconditional in file`.

### `runtime_package_consumer`

- EXECUTABLE declaration `tests/integration/runtime_package_consumer/CMakeLists.txt:5`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo::runtime_engine` | `tests/integration/runtime_package_consumer/CMakeLists.txt:7` | `unconditional in file` |
| PRIVATE | `smo::listener_bindings` | `tests/integration/runtime_package_consumer/CMakeLists.txt:7` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/integration/runtime_package_consumer/main.cpp` | `tests/integration/runtime_package_consumer/CMakeLists.txt:5` | `unconditional in file` |

### `shellmap_bin`

- EXECUTABLE declaration `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:119`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `${LIBOQS_LIB}` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:133` | `unconditional in file` |
| PRIVATE | `${OPENSSL_CRYPTO_LIBRARY}` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:133` | `unconditional in file` |
| PRIVATE | `${OPENSSL_SSL_LIBRARY}` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:133` | `unconditional in file` |
| PRIVATE | `${MINIUPNP_LIB}` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:133` | `unconditional in file` |
| PRIVATE | `dl` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:133` | `unconditional in file` |
| PRIVATE | `pthread` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:133` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `docs/archive/reference/OLD_SHELLMAP/main.cpp` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:119` | `unconditional in file` |
| PRIVATE | `docs/archive/reference/OLD_SHELLMAP/src/ProtocolManager.cpp` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:119` | `unconditional in file` |
| PRIVATE | `docs/archive/reference/OLD_SHELLMAP/src/SessionManager.cpp` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:119` | `unconditional in file` |
| PRIVATE | `docs/archive/reference/OLD_SHELLMAP/src/VerificationManager.cpp` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:119` | `unconditional in file` |
| PRIVATE | `docs/archive/reference/OLD_SHELLMAP/src/RelayManager.cpp` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:119` | `unconditional in file` |
| PRIVATE | `docs/archive/reference/OLD_SHELLMAP/src/Web3Manager.cpp` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:119` | `unconditional in file` |
| PRIVATE | `docs/archive/reference/OLD_SHELLMAP/src/CommandHandler.cpp` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:119` | `unconditional in file` |

### `smo`

- EXECUTABLE declaration `cmd/smo/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_sdk` | `cmd/smo/CMakeLists.txt:3` | `unconditional in file` |
| PRIVATE | `smo_genesis` | `cmd/smo/CMakeLists.txt:3` | `unconditional in file` |
| PRIVATE | `smo_tooling` | `cmd/smo/CMakeLists.txt:3` | `unconditional in file` |
| PRIVATE | `smo_line_editor` | `cmd/smo/CMakeLists.txt:3` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `cmd/smo/CMakeLists.txt:3` | `unconditional in file` |
| PRIVATE | `smo_suite2_modern` | `cmd/smo/CMakeLists.txt:3` | `unconditional in file` |
| PRIVATE | `smo_suite3_purepqc` | `cmd/smo/CMakeLists.txt:5` | `if(WITH_PQC)` |
| PRIVATE | `smo_core` | `cmake/CompilerOptions.cmake:37` via `cmd/smo/CMakeLists.txt:9` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_protocol` | `cmake/CompilerOptions.cmake:37` via `cmd/smo/CMakeLists.txt:9` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_trust` | `cmake/CompilerOptions.cmake:37` via `cmd/smo/CMakeLists.txt:9` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_acl` | `cmake/CompilerOptions.cmake:37` via `cmd/smo/CMakeLists.txt:9` | `function(smo_link_dependencies target)` |
| PRIVATE | `fmt::fmt` | `cmake/CompilerOptions.cmake:37` via `cmd/smo/CMakeLists.txt:9` | `function(smo_link_dependencies target)` |
| PRIVATE | `spdlog::spdlog` | `cmake/CompilerOptions.cmake:37` via `cmd/smo/CMakeLists.txt:9` | `function(smo_link_dependencies target)` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `cmd/smo/main.cpp` | `cmd/smo/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `cmd/smo-cli/cli_application.cpp` | `cmd/smo/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `cmd/smo-cli/cli_context.cpp` | `cmd/smo/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `cmd/smo-cli/intent_parser.cpp` | `cmd/smo/CMakeLists.txt:1` | `unconditional in file` |

### `smo-admin`

- EXECUTABLE declaration `cmd/smo-admin/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_sdk` | `cmd/smo-admin/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_tooling` | `cmd/smo-admin/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_core` | `cmd/smo-admin/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_genesis` | `cmd/smo-admin/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `cmd/smo-admin/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_suite2_modern` | `cmd/smo-admin/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_suite3_purepqc` | `cmd/smo-admin/CMakeLists.txt:4` | `if(WITH_PQC)` |
| PRIVATE | `smo_core` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-admin/CMakeLists.txt:8` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_protocol` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-admin/CMakeLists.txt:8` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_trust` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-admin/CMakeLists.txt:8` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_acl` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-admin/CMakeLists.txt:8` | `function(smo_link_dependencies target)` |
| PRIVATE | `fmt::fmt` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-admin/CMakeLists.txt:8` | `function(smo_link_dependencies target)` |
| PRIVATE | `spdlog::spdlog` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-admin/CMakeLists.txt:8` | `function(smo_link_dependencies target)` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `cmd/smo-admin/main.cpp` | `cmd/smo-admin/CMakeLists.txt:1` | `unconditional in file` |

### `smo-cli`

- EXECUTABLE declaration `cmd/smo-cli/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_sdk` | `cmd/smo-cli/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_genesis` | `cmd/smo-cli/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_tooling` | `cmd/smo-cli/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_line_editor` | `cmd/smo-cli/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `cmd/smo-cli/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_suite2_modern` | `cmd/smo-cli/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_suite3_purepqc` | `cmd/smo-cli/CMakeLists.txt:4` | `if(WITH_PQC)` |
| PRIVATE | `smo_core` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-cli/CMakeLists.txt:8` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_protocol` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-cli/CMakeLists.txt:8` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_trust` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-cli/CMakeLists.txt:8` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_acl` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-cli/CMakeLists.txt:8` | `function(smo_link_dependencies target)` |
| PRIVATE | `fmt::fmt` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-cli/CMakeLists.txt:8` | `function(smo_link_dependencies target)` |
| PRIVATE | `spdlog::spdlog` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-cli/CMakeLists.txt:8` | `function(smo_link_dependencies target)` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `cmd/smo-cli/main.cpp` | `cmd/smo-cli/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `cmd/smo-cli/cli_application.cpp` | `cmd/smo-cli/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `cmd/smo-cli/cli_context.cpp` | `cmd/smo-cli/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `cmd/smo-cli/intent_parser.cpp` | `cmd/smo-cli/CMakeLists.txt:1` | `unconditional in file` |

### `smo-debug`

- EXECUTABLE declaration `cmd/smo-debug/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_tooling` | `cmd/smo-debug/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_core` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-debug/CMakeLists.txt:5` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_protocol` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-debug/CMakeLists.txt:5` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_trust` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-debug/CMakeLists.txt:5` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_acl` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-debug/CMakeLists.txt:5` | `function(smo_link_dependencies target)` |
| PRIVATE | `fmt::fmt` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-debug/CMakeLists.txt:5` | `function(smo_link_dependencies target)` |
| PRIVATE | `spdlog::spdlog` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-debug/CMakeLists.txt:5` | `function(smo_link_dependencies target)` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `cmd/smo-debug/main.cpp` | `cmd/smo-debug/CMakeLists.txt:1` | `unconditional in file` |

### `smo-node`

- EXECUTABLE declaration `cmd/smo-node/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_runtime` | `cmd/smo-node/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_core` | `cmd/smo-node/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_storage` | `cmd/smo-node/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_contract` | `cmd/smo-node/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_tooling` | `cmd/smo-node/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `cmd/smo-node/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_suite2_modern` | `cmd/smo-node/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `smo_suite3_purepqc` | `cmd/smo-node/CMakeLists.txt:4` | `if(WITH_PQC)` |
| PRIVATE | `smo_core` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-node/CMakeLists.txt:8` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_protocol` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-node/CMakeLists.txt:8` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_trust` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-node/CMakeLists.txt:8` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_acl` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-node/CMakeLists.txt:8` | `function(smo_link_dependencies target)` |
| PRIVATE | `fmt::fmt` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-node/CMakeLists.txt:8` | `function(smo_link_dependencies target)` |
| PRIVATE | `spdlog::spdlog` | `cmake/CompilerOptions.cmake:37` via `cmd/smo-node/CMakeLists.txt:8` | `function(smo_link_dependencies target)` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `cmd/smo-node/main.cpp` | `cmd/smo-node/CMakeLists.txt:1` | `unconditional in file` |

### `smo-runtime-embedding`

- EXECUTABLE declaration `core/runtime/engine/CMakeLists.txt:117`; `if(SMO_RUNTIME_ENGINE_STANDALONE)`.
- EXECUTABLE declaration `examples/CMakeLists.txt:3`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo::runtime_engine` | `core/runtime/engine/CMakeLists.txt:118` | `if(SMO_RUNTIME_ENGINE_STANDALONE)` |
| PRIVATE | `smo::runtime_engine` | `examples/CMakeLists.txt:4` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `examples/runtime_embedding.cpp` | `core/runtime/engine/CMakeLists.txt:117` | `if(SMO_RUNTIME_ENGINE_STANDALONE)` |
| PRIVATE | `examples/runtime_embedding.cpp` | `examples/CMakeLists.txt:3` | `unconditional in file` |

### `smo::acl`

- ALIAS declaration `CMakeLists.txt:84`; `unconditional in file`; ALIAS → `smo_acl`.

### `smo::blake3`

- ALIAS declaration `CMakeLists.txt:89`; `unconditional in file`; ALIAS → `smo_blake3`.

### `smo::blake3_provider`

- ALIAS declaration `CMakeLists.txt:90`; `unconditional in file`; ALIAS → `smo_blake3_provider`.

### `smo::compiler`

- ALIAS declaration `CMakeLists.txt:85`; `unconditional in file`; ALIAS → `smo_compiler`.

### `smo::core`

- ALIAS declaration `CMakeLists.txt:79`; `unconditional in file`; ALIAS → `smo_core`.

### `smo::federation`

- ALIAS declaration `CMakeLists.txt:87`; `unconditional in file`; ALIAS → `smo_federation`.

### `smo::foundation`

- ALIAS declaration `core/runtime/engine/CMakeLists.txt:52`; `foreach(role foundation telemetry runtime_engine listener_bindings); if(NOT TARGET smo::${role})`; ALIAS → `smo_foundation`.

### `smo::liboqs`

- ALIAS declaration `CMakeLists.txt:93`; `if(WITH_PQC)`; ALIAS → `oqs`.

### `smo::listener_bindings`

- ALIAS declaration `core/runtime/engine/CMakeLists.txt:52`; `foreach(role foundation telemetry runtime_engine listener_bindings); if(NOT TARGET smo::${role})`; ALIAS → `smo_listener_bindings`.

### `smo::monocypher`

- ALIAS declaration `CMakeLists.txt:91`; `unconditional in file`; ALIAS → `smo_monocypher`.

### `smo::protocol`

- ALIAS declaration `CMakeLists.txt:80`; `unconditional in file`; ALIAS → `smo_protocol`.

### `smo::runtime`

- ALIAS declaration `CMakeLists.txt:86`; `unconditional in file`; ALIAS → `smo_runtime`.

### `smo::runtime_engine`

- ALIAS declaration `core/runtime/engine/CMakeLists.txt:52`; `foreach(role foundation telemetry runtime_engine listener_bindings); if(NOT TARGET smo::${role})`; ALIAS → `smo_runtime_engine`.

### `smo::sdk`

- ALIAS declaration `CMakeLists.txt:88`; `unconditional in file`; ALIAS → `smo_sdk`.

### `smo::storage`

- ALIAS declaration `CMakeLists.txt:81`; `unconditional in file`; ALIAS → `smo_storage`.

### `smo::suite1_classical`

- ALIAS declaration `CMakeLists.txt:96`; `unconditional in file`; ALIAS → `smo_suite1_classical`.

### `smo::suite2_modern`

- ALIAS declaration `CMakeLists.txt:97`; `unconditional in file`; ALIAS → `smo_suite2_modern`.

### `smo::suite3_purepqc`

- ALIAS declaration `CMakeLists.txt:94`; `if(WITH_PQC)`; ALIAS → `smo_suite3_purepqc`.

### `smo::tcp_transport`

- ALIAS declaration `core/transport/portable/CMakeLists.txt:23`; `unconditional in file`; ALIAS → `smo_tcp_transport`.

### `smo::telemetry`

- ALIAS declaration `core/runtime/engine/CMakeLists.txt:52`; `foreach(role foundation telemetry runtime_engine listener_bindings); if(NOT TARGET smo::${role})`; ALIAS → `smo_telemetry`.

### `smo::tooling`

- ALIAS declaration `CMakeLists.txt:98`; `unconditional in file`; ALIAS → `smo_tooling`.

### `smo::transport`

- ALIAS declaration `CMakeLists.txt:82`; `unconditional in file`; ALIAS → `smo_transport`.

### `smo::trust`

- ALIAS declaration `CMakeLists.txt:83`; `unconditional in file`; ALIAS → `smo_trust`.

### `smo_acl`

- STATIC declaration `acl/CMakeLists.txt:1`; `unconditional in file`.
- DEFAULT_LIBRARY_TYPE declaration `core/acl/CMakeLists.txt:16`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `smo_core` | `acl/CMakeLists.txt:6` | `unconditional in file` |
| PUBLIC | `smo_core` | `core/acl/CMakeLists.txt:25` | `unconditional in file` |
| PUBLIC | `yaml-cpp` | `core/acl/CMakeLists.txt:25` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `core/acl/policy_engine.cpp` | `core/acl/CMakeLists.txt:16` | `unconditional in file` |

### `smo_acl_policy`

- INTERFACE declaration `acl/policy/CMakeLists.txt:1`; `unconditional in file`.

### `smo_acl_presets`

- INTERFACE declaration `acl/presets/CMakeLists.txt:1`; `unconditional in file`.

### `smo_acl_revocation`

- INTERFACE declaration `acl/revocation/CMakeLists.txt:1`; `unconditional in file`.

### `smo_benchmark_tests`

- EXECUTABLE declaration `bench/CMakeLists.txt:20`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `bench/CMakeLists.txt:23` | `unconditional in file` |
| PRIVATE | `smo_protocol` | `bench/CMakeLists.txt:23` | `unconditional in file` |
| PRIVATE | `smo_transport` | `bench/CMakeLists.txt:23` | `unconditional in file` |
| PRIVATE | `smo_storage` | `bench/CMakeLists.txt:23` | `unconditional in file` |
| PRIVATE | `smo_trust` | `bench/CMakeLists.txt:23` | `unconditional in file` |
| PRIVATE | `smo_acl` | `bench/CMakeLists.txt:23` | `unconditional in file` |
| PRIVATE | `smo_contract` | `bench/CMakeLists.txt:23` | `unconditional in file` |
| PRIVATE | `smo_runtime` | `bench/CMakeLists.txt:23` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `bench/CMakeLists.txt:23` | `unconditional in file` |
| PRIVATE | `smo_suite2_modern` | `bench/CMakeLists.txt:23` | `unconditional in file` |
| PRIVATE | `Catch2::Catch2WithMain` | `bench/CMakeLists.txt:23` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `bench/CMakeLists.txt:23` | `unconditional in file` |
| PRIVATE | `smo_suite3_purepqc` | `bench/CMakeLists.txt:31` | `if(WITH_PQC)` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `bench/tests/benchmark_validation.cpp` | `bench/CMakeLists.txt:20` | `unconditional in file` |

### `smo_blake3`

- STATIC declaration `third_party/blake3/CMakeLists.txt:2`; `unconditional in file`.

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `third_party/blake3/blake3.c` | `third_party/blake3/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `third_party/blake3/blake3_dispatch.c` | `third_party/blake3/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `third_party/blake3/blake3_portable.c` | `third_party/blake3/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `third_party/blake3/blake3_neon.c` | `third_party/blake3/CMakeLists.txt:11` | `if(CMAKE_SYSTEM_PROCESSOR MATCHES aarch64\|ARM64)` |
| PRIVATE | `third_party/blake3/blake3_sse2.c` | `third_party/blake3/CMakeLists.txt:18` | `if(CMAKE_SYSTEM_PROCESSOR MATCHES x86_64\|AMD64)` |
| PRIVATE | `third_party/blake3/blake3_sse41.c` | `third_party/blake3/CMakeLists.txt:18` | `if(CMAKE_SYSTEM_PROCESSOR MATCHES x86_64\|AMD64)` |
| PRIVATE | `third_party/blake3/blake3_avx2.c` | `third_party/blake3/CMakeLists.txt:18` | `if(CMAKE_SYSTEM_PROCESSOR MATCHES x86_64\|AMD64)` |
| PRIVATE | `third_party/blake3/blake3_avx512.c` | `third_party/blake3/CMakeLists.txt:18` | `if(CMAKE_SYSTEM_PROCESSOR MATCHES x86_64\|AMD64)` |
| PRIVATE | `third_party/blake3/blake3_sse2_x86-64_unix.S` | `third_party/blake3/CMakeLists.txt:18` | `if(CMAKE_SYSTEM_PROCESSOR MATCHES x86_64\|AMD64)` |
| PRIVATE | `third_party/blake3/blake3_sse41_x86-64_unix.S` | `third_party/blake3/CMakeLists.txt:18` | `if(CMAKE_SYSTEM_PROCESSOR MATCHES x86_64\|AMD64)` |
| PRIVATE | `third_party/blake3/blake3_avx2_x86-64_unix.S` | `third_party/blake3/CMakeLists.txt:18` | `if(CMAKE_SYSTEM_PROCESSOR MATCHES x86_64\|AMD64)` |
| PRIVATE | `third_party/blake3/blake3_avx512_x86-64_unix.S` | `third_party/blake3/CMakeLists.txt:18` | `if(CMAKE_SYSTEM_PROCESSOR MATCHES x86_64\|AMD64)` |

### `smo_blake3_provider`

- STATIC declaration `providers/blake3_provider/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `smo_core` | `providers/blake3_provider/CMakeLists.txt:8` | `unconditional in file` |
| PRIVATE | `smo_blake3` | `providers/blake3_provider/CMakeLists.txt:9` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `providers/blake3_provider/blake3_provider.cpp` | `providers/blake3_provider/CMakeLists.txt:1` | `unconditional in file` |

### `smo_clipboard`

- STATIC declaration `tooling/platform/CMakeLists.txt:17`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `Threads::Threads` | `tooling/platform/CMakeLists.txt:40` | `unconditional in file` |
| PRIVATE | `${CMAKE_DL_LIBS}` | `tooling/platform/CMakeLists.txt:40` | `unconditional in file` |
| PRIVATE | `user32` | `tooling/platform/CMakeLists.txt:42` | `if(WIN32)` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tooling/platform/clipboard.cpp` | `tooling/platform/CMakeLists.txt:17` | `unconditional in file` |

### `smo_compiler`

- STATIC declaration `compiler/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `smo_core` | `compiler/CMakeLists.txt:6` | `unconditional in file` |
| PUBLIC | `simdjson::simdjson` | `compiler/CMakeLists.txt:6` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `compiler/ast/ast.cpp` | `compiler/ast/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler/ast/ast.hpp>` [not tracked / generated / unresolved] | `compiler/ast/CMakeLists.txt:5` | `unconditional in file` |
| PRIVATE | `compiler/graph/builder.cpp` | `compiler/graph/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler/graph/graph.h>` [not tracked / generated / unresolved] | `compiler/graph/CMakeLists.txt:5` | `unconditional in file` |
| INTERFACE | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler/graph/builder.hpp>` [not tracked / generated / unresolved] | `compiler/graph/CMakeLists.txt:5` | `unconditional in file` |
| PRIVATE | `compiler/optimizer/optimizer.cpp` | `compiler/optimizer/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler/optimizer/optimizer.hpp>` [not tracked / generated / unresolved] | `compiler/optimizer/CMakeLists.txt:5` | `unconditional in file` |
| PRIVATE | `compiler/parser/parser.cpp` | `compiler/parser/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler/parser/parser.hpp>` [not tracked / generated / unresolved] | `compiler/parser/CMakeLists.txt:5` | `unconditional in file` |
| PRIVATE | `compiler/planner/planner.cpp` | `compiler/planner/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler/planner/planner.hpp>` [not tracked / generated / unresolved] | `compiler/planner/CMakeLists.txt:5` | `unconditional in file` |
| PRIVATE | `compiler/smir/smir.cpp` | `compiler/smir/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler/smir/smir.hpp>` [not tracked / generated / unresolved] | `compiler/smir/CMakeLists.txt:5` | `unconditional in file` |
| PRIVATE | `compiler/validator/semantic.cpp` | `compiler/validator/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `compiler/validator/final.cpp` | `compiler/validator/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler/validator/semantic.hpp>` [not tracked / generated / unresolved] | `compiler/validator/CMakeLists.txt:6` | `unconditional in file` |
| INTERFACE | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler/validator/final.hpp>` [not tracked / generated / unresolved] | `compiler/validator/CMakeLists.txt:6` | `unconditional in file` |

### `smo_contract`

- STATIC declaration `contract/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `smo_core` | `contract/CMakeLists.txt:6` | `unconditional in file` |
| PUBLIC | `smo_storage` | `contract/CMakeLists.txt:6` | `unconditional in file` |
| PUBLIC | `smo_blake3_provider` | `contract/CMakeLists.txt:6` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `contract/factory/contract_factory.cpp` | `contract/factory/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `contract/factory/contract_factory.hpp` | `contract/factory/CMakeLists.txt:5` | `unconditional in file` |
| PRIVATE | `contract/kernel/kernel_contracts.cpp` | `contract/kernel/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `contract/kernel/kernel_contracts.hpp` | `contract/kernel/CMakeLists.txt:5` | `unconditional in file` |
| PRIVATE | `contract/registry/contract_registry.cpp` | `contract/registry/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `contract/registry/native.cpp` | `contract/registry/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `contract/registry/contract_registry.hpp` | `contract/registry/CMakeLists.txt:6` | `unconditional in file` |
| INTERFACE | `contract/registry/native.hpp` | `contract/registry/CMakeLists.txt:6` | `unconditional in file` |

### `smo_core`

- STATIC declaration `core/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `fmt::fmt` | `core/CMakeLists.txt:13` | `unconditional in file` |
| PUBLIC | `smo::foundation` | `core/CMakeLists.txt:14` | `unconditional in file` |
| PUBLIC | `smo::telemetry` | `core/CMakeLists.txt:14` | `unconditional in file` |
| PUBLIC | `smo::listener_bindings` | `core/CMakeLists.txt:14` | `unconditional in file` |
| PUBLIC | `smo::tcp_transport` | `core/CMakeLists.txt:15` | `unconditional in file` |
| PUBLIC | `smo_blake3_provider` | `core/CMakeLists.txt:16` | `unconditional in file` |
| PUBLIC | `smo_sqlite3` | `core/authority/CMakeLists.txt:13` | `unconditional in file` |
| PUBLIC | `smo_monocypher` | `core/crypto/CMakeLists.txt:38` | `unconditional in file` |
| PUBLIC | `OpenSSL::Crypto` | `core/crypto/CMakeLists.txt:40` | `unconditional in file` |
| PUBLIC | `oqs` | `core/crypto/CMakeLists.txt:42` | `if(WITH_PQC)` |
| PUBLIC | `smo_sqlite3` | `core/storage/CMakeLists.txt:16` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `core/runtime/span.hpp` | `core/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/runtime/telemetry.hpp` | `core/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/authority/registry.cpp` | `core/authority/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/authority/authority.cpp` | `core/authority/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/authority/enroll_server.cpp` | `core/authority/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/authority/authority_store.cpp` | `core/authority/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `core/authority/registry.hpp` | `core/authority/CMakeLists.txt:7` | `unconditional in file` |
| INTERFACE | `core/authority/authority.hpp` | `core/authority/CMakeLists.txt:7` | `unconditional in file` |
| INTERFACE | `core/authority/enroll_server.hpp` | `core/authority/CMakeLists.txt:7` | `unconditional in file` |
| INTERFACE | `core/authority/authority_store.hpp` | `core/authority/CMakeLists.txt:7` | `unconditional in file` |
| PRIVATE | `core/bootstrap/cbor.cpp` | `core/bootstrap/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/bootstrap/bootstrap_snapshot.cpp` | `core/bootstrap/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/bootstrap/bootstrap_protocol.cpp` | `core/bootstrap/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/bootstrap/bootstrap_service.cpp` | `core/bootstrap/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/bootstrap/bootstrap_client.cpp` | `core/bootstrap/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `core/bootstrap/cbor.hpp` | `core/bootstrap/CMakeLists.txt:8` | `unconditional in file` |
| INTERFACE | `core/bootstrap/bootstrap_snapshot.hpp` | `core/bootstrap/CMakeLists.txt:8` | `unconditional in file` |
| INTERFACE | `core/bootstrap/bootstrap_protocol.hpp` | `core/bootstrap/CMakeLists.txt:8` | `unconditional in file` |
| INTERFACE | `core/bootstrap/bootstrap_service.hpp` | `core/bootstrap/CMakeLists.txt:8` | `unconditional in file` |
| INTERFACE | `core/bootstrap/bootstrap_client.hpp` | `core/bootstrap/CMakeLists.txt:8` | `unconditional in file` |
| INTERFACE | `core/capability/capability.h` | `core/capability/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/cbor/context_value.cpp` | `core/cbor/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `core/cbor/context_value.hpp` | `core/cbor/CMakeLists.txt:5` | `unconditional in file` |
| PRIVATE | `core/certificate/certificate.cpp` | `core/certificate/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `core/certificate/certificate.hpp` | `core/certificate/CMakeLists.txt:5` | `unconditional in file` |
| PRIVATE | `core/consensus/raft_log.cpp` | `core/consensus/CMakeLists.txt:2` | `unconditional in file` |
| INTERFACE | `core/consensus/raft_log.hpp` | `core/consensus/CMakeLists.txt:5` | `unconditional in file` |
| PRIVATE | `core/contract/contract_id.cpp` | `core/contract/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/contract/contract_definition.cpp` | `core/contract/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/contract/contract_abi.cpp` | `core/contract/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `core/contract/contract_id.hpp` | `core/contract/CMakeLists.txt:7` | `unconditional in file` |
| INTERFACE | `core/contract/contract_definition.hpp` | `core/contract/CMakeLists.txt:7` | `unconditional in file` |
| INTERFACE | `core/contract/contract_abi.hpp` | `core/contract/CMakeLists.txt:7` | `unconditional in file` |
| INTERFACE | `core/contract/contract_interface.hpp` | `core/contract/CMakeLists.txt:7` | `unconditional in file` |
| PRIVATE | `core/crypto/registry.cpp` | `core/crypto/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/crypto/hash_provider.cpp` | `core/crypto/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/crypto/hash/sha256.cpp` | `core/crypto/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/crypto/secure/zeroize.cpp` | `core/crypto/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/crypto/secure/secure_compare.cpp` | `core/crypto/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/crypto/random/getrandom.cpp` | `core/crypto/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/crypto/kdf/hkdf.cpp` | `core/crypto/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/crypto/kdf/argon2id.cpp` | `core/crypto/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/crypto/signer/ed25519_provider.cpp` | `core/crypto/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/crypto/kem/x25519_provider.cpp` | `core/crypto/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/crypto/aead/xchacha20_provider.cpp` | `core/crypto/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/crypto/aead/aes256_gcm_provider.cpp` | `core/crypto/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/crypto/recovery_crypto.cpp` | `core/crypto/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/crypto/shamir.cpp` | `core/crypto/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/crypto/signer/mldsa_provider.cpp` | `core/crypto/CMakeLists.txt:19` | `if(WITH_PQC)` |
| PRIVATE | `core/crypto/kem/mlkem_provider.cpp` | `core/crypto/CMakeLists.txt:19` | `if(WITH_PQC)` |
| INTERFACE | `core/crypto/fwd.hpp` | `core/crypto/CMakeLists.txt:25` | `unconditional in file` |
| INTERFACE | `core/crypto/suite.hpp` | `core/crypto/CMakeLists.txt:25` | `unconditional in file` |
| INTERFACE | `core/crypto/impl.hpp` | `core/crypto/CMakeLists.txt:25` | `unconditional in file` |
| INTERFACE | `core/crypto/registry.hpp` | `core/crypto/CMakeLists.txt:25` | `unconditional in file` |
| INTERFACE | `core/crypto/hash_provider.hpp` | `core/crypto/CMakeLists.txt:25` | `unconditional in file` |
| INTERFACE | `core/crypto/kdf/argon2id.hpp` | `core/crypto/CMakeLists.txt:25` | `unconditional in file` |
| INTERFACE | `core/crypto/aead/aes256_gcm_provider.hpp` | `core/crypto/CMakeLists.txt:25` | `unconditional in file` |
| INTERFACE | `core/crypto/recovery_crypto.hpp` | `core/crypto/CMakeLists.txt:25` | `unconditional in file` |
| INTERFACE | `core/crypto/shamir.hpp` | `core/crypto/CMakeLists.txt:25` | `unconditional in file` |
| PRIVATE | `core/discovery/discovery.cpp` | `core/discovery/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/discovery/gossip.cpp` | `core/discovery/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/discovery/peer_store.cpp` | `core/discovery/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/discovery/seed_store.cpp` | `core/discovery/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `core/discovery/discovery.hpp` | `core/discovery/CMakeLists.txt:8` | `unconditional in file` |
| INTERFACE | `core/discovery/gossip.hpp` | `core/discovery/CMakeLists.txt:8` | `unconditional in file` |
| INTERFACE | `core/discovery/peer_store.hpp` | `core/discovery/CMakeLists.txt:8` | `unconditional in file` |
| INTERFACE | `core/discovery/seed_store.hpp` | `core/discovery/CMakeLists.txt:8` | `unconditional in file` |
| PRIVATE | `core/enroll/join_token.cpp` | `core/enroll/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/enroll/auto_enroll.cpp` | `core/enroll/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `core/enroll/join_token.hpp` | `core/enroll/CMakeLists.txt:6` | `unconditional in file` |
| INTERFACE | `core/enroll/auto_enroll.hpp` | `core/enroll/CMakeLists.txt:6` | `unconditional in file` |
| INTERFACE | `core/errors/error.hpp` | `core/errors/CMakeLists.txt:3` | `unconditional in file` |
| INTERFACE | `core/errors/errors.h` | `core/errors/CMakeLists.txt:3` | `unconditional in file` |
| PRIVATE | `core/fsm/fsm.cpp` | `core/fsm/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/fsm/node_lifecycle_fsm.cpp` | `core/fsm/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `core/fsm/fsm.hpp` | `core/fsm/CMakeLists.txt:6` | `unconditional in file` |
| INTERFACE | `core/fsm/node_lifecycle_fsm.hpp` | `core/fsm/CMakeLists.txt:6` | `unconditional in file` |
| PRIVATE | `core/governance/governance.cpp` | `core/governance/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `core/governance/governance.hpp` | `core/governance/CMakeLists.txt:5` | `unconditional in file` |
| PRIVATE | `core/identity/identity.cpp` | `core/identity/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `core/identity/identity.hpp` | `core/identity/CMakeLists.txt:5` | `unconditional in file` |
| INTERFACE | `core/intent/intent.h` | `core/intent/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/join/join_protocol.cpp` | `core/join/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/join/join_service.cpp` | `core/join/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/mesh/mesh_manager.cpp` | `core/mesh/CMakeLists.txt:4` | `unconditional in file` |
| PRIVATE | `core/mesh/mesh_fsm.cpp` | `core/mesh/CMakeLists.txt:4` | `unconditional in file` |
| INTERFACE | `core/mesh/mesh_manager.hpp` | `core/mesh/CMakeLists.txt:9` | `unconditional in file` |
| INTERFACE | `core/mesh/mesh_fsm.hpp` | `core/mesh/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/udp/udp_transport.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/udp/heartbeat_service.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/sync/membership_sync.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/sync/sync_service.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/sync/sync_backend.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/sync/version_vector.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/sync/merkle_tree.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/sync/anti_entropy.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/interface.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/public_ip.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/port_check.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/dns.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/nat_detect.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/packet_dispatcher.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/connection_manager.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/udp_server.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/stun/stun_client.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/relay/relay_service.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/ice/ice_candidate.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| PRIVATE | `core/network/turn/turn_client.cpp` | `core/network/CMakeLists.txt:9` | `unconditional in file` |
| INTERFACE | `core/network/udp/udp_transport.hpp` | `core/network/CMakeLists.txt:32` | `unconditional in file` |
| INTERFACE | `core/network/udp/heartbeat_service.hpp` | `core/network/CMakeLists.txt:32` | `unconditional in file` |
| INTERFACE | `core/network/tcp/listener.hpp` | `core/network/CMakeLists.txt:32` | `unconditional in file` |
| INTERFACE | `core/network/tcp/connector.hpp` | `core/network/CMakeLists.txt:32` | `unconditional in file` |
| INTERFACE | `core/network/tcp/session.hpp` | `core/network/CMakeLists.txt:32` | `unconditional in file` |
| INTERFACE | `core/network/udp/heartbeat.hpp` | `core/network/CMakeLists.txt:32` | `unconditional in file` |
| INTERFACE | `core/network/udp/gossip.hpp` | `core/network/CMakeLists.txt:32` | `unconditional in file` |
| INTERFACE | `core/network/bootstrap/seed_resolver.hpp` | `core/network/CMakeLists.txt:32` | `unconditional in file` |
| INTERFACE | `core/network/bootstrap/peer_cache.hpp` | `core/network/CMakeLists.txt:32` | `unconditional in file` |
| INTERFACE | `core/network/transport/selector.hpp` | `core/network/CMakeLists.txt:32` | `unconditional in file` |
| INTERFACE | `core/network/transport/dispatcher.hpp` | `core/network/CMakeLists.txt:32` | `unconditional in file` |
| INTERFACE | `core/network/sync/membership_sync.hpp` | `core/network/CMakeLists.txt:32` | `unconditional in file` |
| INTERFACE | `core/network/sync/sync_service.hpp` | `core/network/CMakeLists.txt:32` | `unconditional in file` |
| INTERFACE | `core/network/stun/stun_client.hpp` | `core/network/CMakeLists.txt:32` | `unconditional in file` |
| INTERFACE | `core/network/relay/relay_service.hpp` | `core/network/CMakeLists.txt:32` | `unconditional in file` |
| INTERFACE | `core/network/ice/ice_candidate.hpp` | `core/network/CMakeLists.txt:32` | `unconditional in file` |
| PRIVATE | `core/opcode/opcode_registry.cpp` | `core/opcode/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `core/opcode/opcode.h` | `core/opcode/CMakeLists.txt:5` | `unconditional in file` |
| INTERFACE | `core/opcode/opcode_registry.hpp` | `core/opcode/CMakeLists.txt:5` | `unconditional in file` |
| PRIVATE | `core/recovery/crl.cpp` | `core/recovery/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `core/recovery/crl.hpp` | `core/recovery/CMakeLists.txt:5` | `unconditional in file` |
| PRIVATE | `core/select/selector.cpp` | `core/select/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/select/query_parser.cpp` | `core/select/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `core/select/selector.hpp` | `core/select/CMakeLists.txt:6` | `unconditional in file` |
| INTERFACE | `core/select/query_parser.hpp` | `core/select/CMakeLists.txt:6` | `unconditional in file` |
| PRIVATE | `core/session/session.cpp` | `core/session/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/session/session_id.cpp` | `core/session/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/session/session_crypto_context.cpp` | `core/session/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/session/session_security.cpp` | `core/session/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/session/channel.cpp` | `core/session/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `core/session/session.hpp` | `core/session/CMakeLists.txt:9` | `unconditional in file` |
| INTERFACE | `core/session/session_id.hpp` | `core/session/CMakeLists.txt:9` | `unconditional in file` |
| INTERFACE | `core/session/session_crypto_context.hpp` | `core/session/CMakeLists.txt:9` | `unconditional in file` |
| INTERFACE | `core/session/session_security.hpp` | `core/session/CMakeLists.txt:9` | `unconditional in file` |
| INTERFACE | `core/session/channel.hpp` | `core/session/CMakeLists.txt:9` | `unconditional in file` |
| INTERFACE | `core/state/state.h` | `core/state/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/storage/database.cpp` | `core/storage/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/storage/migration.cpp` | `core/storage/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/storage/sqlite_store.cpp` | `core/storage/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/storage/manifest_store.cpp` | `core/storage/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `core/storage/store_id.hpp` | `core/storage/CMakeLists.txt:8` | `unconditional in file` |
| INTERFACE | `core/storage/database.hpp` | `core/storage/CMakeLists.txt:8` | `unconditional in file` |
| INTERFACE | `core/storage/migration.hpp` | `core/storage/CMakeLists.txt:8` | `unconditional in file` |
| INTERFACE | `core/storage/sqlite_store.hpp` | `core/storage/CMakeLists.txt:8` | `unconditional in file` |
| INTERFACE | `core/storage/manifest_store.hpp` | `core/storage/CMakeLists.txt:8` | `unconditional in file` |
| PRIVATE | `core/transport/secure_session.cpp` | `core/transport/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `core/transport/transport.hpp` | `core/transport/CMakeLists.txt:5` | `unconditional in file` |
| INTERFACE | `core/transport/framing.hpp` | `core/transport/CMakeLists.txt:5` | `unconditional in file` |
| INTERFACE | `core/transport/tcp_transport.hpp` | `core/transport/CMakeLists.txt:5` | `unconditional in file` |
| INTERFACE | `core/transport/socket_platform.hpp` | `core/transport/CMakeLists.txt:5` | `unconditional in file` |
| INTERFACE | `core/transport/secure_session.hpp` | `core/transport/CMakeLists.txt:5` | `unconditional in file` |
| PRIVATE | `core/trust/trust.cpp` | `core/trust/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/trust/witness.cpp` | `core/trust/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `core/trust/trust.hpp` | `core/trust/CMakeLists.txt:6` | `unconditional in file` |
| INTERFACE | `core/trust/witness.hpp` | `core/trust/CMakeLists.txt:6` | `unconditional in file` |

### `smo_federation`

- DEFAULT_LIBRARY_TYPE declaration `core/federation/CMakeLists.txt:6`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `core/federation/CMakeLists.txt:21` | `unconditional in file` |
| PRIVATE | `smo_acl` | `core/federation/CMakeLists.txt:21` | `unconditional in file` |
| PRIVATE | `smo_contract` | `core/federation/CMakeLists.txt:21` | `unconditional in file` |
| PRIVATE | `smo_storage` | `core/federation/CMakeLists.txt:21` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `core/federation/CMakeLists.txt:21` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `core/federation/gateway.cpp` | `core/federation/CMakeLists.txt:6` | `unconditional in file` |
| PRIVATE | `core/federation/federation_handshake.cpp` | `core/federation/CMakeLists.txt:6` | `unconditional in file` |
| PRIVATE | `core/federation/policy_federation.cpp` | `core/federation/CMakeLists.txt:6` | `unconditional in file` |
| PRIVATE | `core/federation/cross_mesh_router.cpp` | `core/federation/CMakeLists.txt:6` | `unconditional in file` |

### `smo_foundation`

- STATIC declaration `core/runtime/engine/CMakeLists.txt:17`; `unconditional in file`.

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `core/errors/error.cpp` | `core/runtime/engine/CMakeLists.txt:17` | `unconditional in file` |

### `smo_fsm_consensus_fsm`

- INTERFACE declaration `runtime/fsm/consensus_fsm/CMakeLists.txt:1`; `unconditional in file`.

### `smo_fsm_mesh_fsm`

- INTERFACE declaration `runtime/fsm/mesh_fsm/CMakeLists.txt:1`; `unconditional in file`.

### `smo_fsm_node_fsm`

- INTERFACE declaration `runtime/fsm/node_fsm/CMakeLists.txt:1`; `unconditional in file`.

### `smo_fsm_transitions`

- INTERFACE declaration `runtime/fsm/transitions/CMakeLists.txt:1`; `unconditional in file`.

### `smo_genesis`

- STATIC declaration `core/genesis/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `smo_core` | `core/genesis/CMakeLists.txt:10` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `core/genesis/genesis_manifest.cpp` | `core/genesis/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/genesis/bootstrap_slot.cpp` | `core/genesis/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/genesis/recovery_package.cpp` | `core/genesis/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/genesis/root_session.cpp` | `core/genesis/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/genesis/genesis.cpp` | `core/genesis/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/genesis/recovery_engine.cpp` | `core/genesis/CMakeLists.txt:1` | `unconditional in file` |

### `smo_line_editor`

- STATIC declaration `tooling/platform/CMakeLists.txt:18`; `unconditional in file`.

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tooling/platform/line_editor.cpp` | `tooling/platform/CMakeLists.txt:18` | `unconditional in file` |

### `smo_listener_bindings`

- STATIC declaration `core/runtime/engine/CMakeLists.txt:29`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `smo_foundation` | `core/runtime/engine/CMakeLists.txt:33` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `core/network/listener_bindings.cpp` | `core/runtime/engine/CMakeLists.txt:29` | `unconditional in file` |

### `smo_monocypher`

- STATIC declaration `third_party/monocypher/CMakeLists.txt:1`; `unconditional in file`.

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `third_party/monocypher/monocypher.c` | `third_party/monocypher/CMakeLists.txt:1` | `unconditional in file` |

### `smo_observability`

- STATIC declaration `core/observability/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `smo::telemetry` | `core/observability/CMakeLists.txt:12` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `core/observability/http_server.cpp` | `core/observability/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/observability/metrics_server.cpp` | `core/observability/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `core/observability/otlp_exporter.cpp` | `core/observability/CMakeLists.txt:1` | `unconditional in file` |

### `smo_pct`

- EXECUTABLE declaration `tests/CMakeLists.txt:395`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_runtime` | `tests/CMakeLists.txt:398` | `unconditional in file` |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:398` | `unconditional in file` |
| PRIVATE | `smo_contract` | `tests/CMakeLists.txt:398` | `unconditional in file` |
| PRIVATE | `smo_protocol` | `tests/CMakeLists.txt:398` | `unconditional in file` |
| PRIVATE | `smo_storage` | `tests/CMakeLists.txt:398` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `tests/CMakeLists.txt:398` | `unconditional in file` |
| PRIVATE | `smo_suite2_modern` | `tests/CMakeLists.txt:398` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:398` | `unconditional in file` |
| PRIVATE | `smo_suite3_purepqc` | `tests/CMakeLists.txt:404` | `if(WITH_PQC)` |
| PRIVATE | `smo_core` | `cmake/CompilerOptions.cmake:37` via `tests/CMakeLists.txt:409` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_protocol` | `cmake/CompilerOptions.cmake:37` via `tests/CMakeLists.txt:409` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_trust` | `cmake/CompilerOptions.cmake:37` via `tests/CMakeLists.txt:409` | `function(smo_link_dependencies target)` |
| PRIVATE | `smo_acl` | `cmake/CompilerOptions.cmake:37` via `tests/CMakeLists.txt:409` | `function(smo_link_dependencies target)` |
| PRIVATE | `fmt::fmt` | `cmake/CompilerOptions.cmake:37` via `tests/CMakeLists.txt:409` | `function(smo_link_dependencies target)` |
| PRIVATE | `spdlog::spdlog` | `cmake/CompilerOptions.cmake:37` via `tests/CMakeLists.txt:409` | `function(smo_link_dependencies target)` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/protocol/test_pct.cpp` | `tests/CMakeLists.txt:395` | `unconditional in file` |

### `smo_protocol`

- STATIC declaration `protocol/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `smo_core` | `protocol/CMakeLists.txt:7` | `unconditional in file` |
| PUBLIC | `simdjson::simdjson` | `protocol/CMakeLists.txt:7` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `protocol/encryption/encryption.cpp` | `protocol/encryption/CMakeLists.txt:4` | `unconditional in file` |
| PRIVATE | `protocol/packet/packet.cpp` | `protocol/packet/CMakeLists.txt:4` | `unconditional in file` |
| PRIVATE | `protocol/packet/packet_route.cpp` | `protocol/packet/CMakeLists.txt:4` | `unconditional in file` |
| PRIVATE | `protocol/packet/packet_crypto.cpp` | `protocol/packet/CMakeLists.txt:4` | `unconditional in file` |
| PRIVATE | `protocol/replay/replay.cpp` | `protocol/replay/CMakeLists.txt:4` | `unconditional in file` |
| PRIVATE | `protocol/schema/schema.cpp` | `protocol/schema/CMakeLists.txt:4` | `unconditional in file` |
| PRIVATE | `protocol/signing/signing.cpp` | `protocol/signing/CMakeLists.txt:4` | `unconditional in file` |

### `smo_protocol_encryption`

- INTERFACE declaration `protocol/encryption/CMakeLists.txt:1`; `unconditional in file`.

### `smo_protocol_packet`

- INTERFACE declaration `protocol/packet/CMakeLists.txt:1`; `unconditional in file`.

### `smo_protocol_replay`

- INTERFACE declaration `protocol/replay/CMakeLists.txt:1`; `unconditional in file`.

### `smo_protocol_schema`

- INTERFACE declaration `protocol/schema/CMakeLists.txt:1`; `unconditional in file`.

### `smo_protocol_signing`

- INTERFACE declaration `protocol/signing/CMakeLists.txt:1`; `unconditional in file`.

### `smo_runtime`

- STATIC declaration `core/runtime/CMakeLists.txt:2`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `smo::runtime_engine` | `core/runtime/CMakeLists.txt:42` | `unconditional in file` |
| PUBLIC | `smo_core` | `core/runtime/CMakeLists.txt:42` | `unconditional in file` |
| PUBLIC | `smo_storage` | `core/runtime/CMakeLists.txt:42` | `unconditional in file` |
| PUBLIC | `smo_contract` | `core/runtime/CMakeLists.txt:42` | `unconditional in file` |
| PUBLIC | `smo_acl` | `core/runtime/CMakeLists.txt:42` | `unconditional in file` |
| PUBLIC | `smo_observability` | `core/runtime/CMakeLists.txt:42` | `unconditional in file` |
| PUBLIC | `smo_genesis` | `core/runtime/CMakeLists.txt:42` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `core/runtime/action_executor.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/middleware_pipeline.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/policy_middleware.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/middleware.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/plan_executor.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/contract_registry.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/structured_logger.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/event_registry_service.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/authority_mesh_service.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/contract_registry_service.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/event_store.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/history.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/execution_engine.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/scheduler.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/contracts/join_contract.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/contracts/bootstrap_contract.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/contracts/governance_contract.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/contracts/recovery_contract.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/contracts/file_contract.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/contracts/process_contract.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/contracts/deployment_contract.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/contracts/trust_contract.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/node_runtime.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/bootstrap/bootstrap_protocol.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/protocol_service.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/sync_delta_service.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/telemetry_service.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/session_manager_service.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/recovery_trust_service.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `core/runtime/governance_middleware_service.cpp` | `core/runtime/CMakeLists.txt:2` | `unconditional in file` |
| PRIVATE | `runtime/workerpool/workerpool.cpp` | `runtime/workerpool/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `runtime/workerpool/workerpool.hpp` | `runtime/workerpool/CMakeLists.txt:5` | `unconditional in file` |

### `smo_runtime_audit`

- INTERFACE declaration `runtime/audit/CMakeLists.txt:1`; `unconditional in file`.

### `smo_runtime_engine`

- STATIC declaration `core/runtime/engine/CMakeLists.txt:19`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `smo_foundation` | `core/runtime/engine/CMakeLists.txt:32` | `unconditional in file` |
| PUBLIC | `smo_telemetry` | `core/runtime/engine/CMakeLists.txt:32` | `unconditional in file` |
| PUBLIC | `Threads::Threads` | `core/runtime/engine/CMakeLists.txt:32` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `core/runtime/event_bus.cpp` | `core/runtime/engine/CMakeLists.txt:19` | `unconditional in file` |
| PRIVATE | `core/runtime/dispatcher.cpp` | `core/runtime/engine/CMakeLists.txt:19` | `unconditional in file` |
| PRIVATE | `core/runtime/output_manager.cpp` | `core/runtime/engine/CMakeLists.txt:19` | `unconditional in file` |
| PRIVATE | `core/runtime/runtime_kernel.cpp` | `core/runtime/engine/CMakeLists.txt:19` | `unconditional in file` |
| PRIVATE | `core/runtime/runtime_bridge.cpp` | `core/runtime/engine/CMakeLists.txt:19` | `unconditional in file` |
| PRIVATE | `core/runtime/runtime_kernel_service.cpp` | `core/runtime/engine/CMakeLists.txt:19` | `unconditional in file` |
| PRIVATE | `core/runtime/runtime_context.cpp` | `core/runtime/engine/CMakeLists.txt:19` | `unconditional in file` |
| PRIVATE | `runtime/workerpool/workerpool.cpp` | `core/runtime/engine/CMakeLists.txt:19` | `unconditional in file` |

### `smo_runtime_fsm`

- INTERFACE declaration `runtime/fsm/CMakeLists.txt:1`; `unconditional in file`.

### `smo_runtime_recovery`

- INTERFACE declaration `runtime/recovery/CMakeLists.txt:1`; `unconditional in file`.

### `smo_runtime_scheduler`

- INTERFACE declaration `runtime/scheduler/CMakeLists.txt:1`; `unconditional in file`.

### `smo_sdk`

- INTERFACE declaration `sdk/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| INTERFACE | `smo_core` | `sdk/CMakeLists.txt:6` | `unconditional in file` |
| INTERFACE | `smo_protocol` | `sdk/CMakeLists.txt:6` | `unconditional in file` |
| INTERFACE | `smo_transport` | `sdk/CMakeLists.txt:6` | `unconditional in file` |

### `smo_sdk_client`

- INTERFACE declaration `sdk/client/CMakeLists.txt:1`; `unconditional in file`.

### `smo_sdk_plugin`

- INTERFACE declaration `sdk/plugin/CMakeLists.txt:1`; `unconditional in file`.

### `smo_sqlite3`

- STATIC declaration `third_party/sqlite3/CMakeLists.txt:1`; `unconditional in file`.

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `third_party/sqlite3/sqlite3.c` | `third_party/sqlite3/CMakeLists.txt:1` | `unconditional in file` |

### `smo_storage`

- STATIC declaration `storage/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `smo_core` | `storage/CMakeLists.txt:7` | `unconditional in file` |
| PUBLIC | `smo_protocol` | `storage/CMakeLists.txt:7` | `unconditional in file` |
| PUBLIC | `simdjson::simdjson` | `storage/CMakeLists.txt:7` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `storage/audit_store/audit_store.cpp` | `storage/audit_store/CMakeLists.txt:4` | `unconditional in file` |
| PRIVATE | `storage/dag_store/dag_store.cpp` | `storage/dag_store/CMakeLists.txt:4` | `unconditional in file` |
| PRIVATE | `storage/node_store/node_store.cpp` | `storage/node_store/CMakeLists.txt:4` | `unconditional in file` |
| PRIVATE | `storage/policy_store/policy_store.cpp` | `storage/policy_store/CMakeLists.txt:1` | `unconditional in file` |
| INTERFACE | `storage/policy_store/policy_store.h` | `storage/policy_store/CMakeLists.txt:5` | `unconditional in file` |
| PRIVATE | `storage/session_store/session_store.cpp` | `storage/session_store/CMakeLists.txt:4` | `unconditional in file` |
| PRIVATE | `storage/trust_store/trust_store.cpp` | `storage/trust_store/CMakeLists.txt:4` | `unconditional in file` |

### `smo_storage_audit_store`

- INTERFACE declaration `storage/audit_store/CMakeLists.txt:1`; `unconditional in file`.

### `smo_storage_dag_store`

- INTERFACE declaration `storage/dag_store/CMakeLists.txt:1`; `unconditional in file`.

### `smo_storage_node_store`

- INTERFACE declaration `storage/node_store/CMakeLists.txt:1`; `unconditional in file`.

### `smo_storage_session_store`

- INTERFACE declaration `storage/session_store/CMakeLists.txt:1`; `unconditional in file`.

### `smo_storage_trust_store`

- INTERFACE declaration `storage/trust_store/CMakeLists.txt:1`; `unconditional in file`.

### `smo_suite1_classical`

- STATIC declaration `providers/suite1_classical/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `smo_core` | `providers/suite1_classical/CMakeLists.txt:5` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `providers/suite1_classical/suite1_classical_provider.cpp` | `providers/suite1_classical/CMakeLists.txt:1` | `unconditional in file` |

### `smo_suite2_modern`

- STATIC declaration `providers/suite2_modern/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `smo_core` | `providers/suite2_modern/CMakeLists.txt:5` | `unconditional in file` |
| PUBLIC | `smo_blake3_provider` | `providers/suite2_modern/CMakeLists.txt:5` | `unconditional in file` |
| PUBLIC | `smo_monocypher` | `providers/suite2_modern/CMakeLists.txt:5` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `providers/suite2_modern/suite2_modern_provider.cpp` | `providers/suite2_modern/CMakeLists.txt:1` | `unconditional in file` |

### `smo_suite3_purepqc`

- STATIC declaration `providers/suite3_purepqc/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `smo_core` | `providers/suite3_purepqc/CMakeLists.txt:5` | `unconditional in file` |
| PUBLIC | `smo_blake3_provider` | `providers/suite3_purepqc/CMakeLists.txt:5` | `unconditional in file` |
| PUBLIC | `oqs` | `providers/suite3_purepqc/CMakeLists.txt:5` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `providers/suite3_purepqc/suite3_purepqc_provider.cpp` | `providers/suite3_purepqc/CMakeLists.txt:1` | `unconditional in file` |

### `smo_tcp_transport`

- STATIC declaration `core/transport/portable/CMakeLists.txt:17`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `smo::foundation` | `core/transport/portable/CMakeLists.txt:31` | `unconditional in file` |
| PUBLIC | `ws2_32` | `core/transport/portable/CMakeLists.txt:33` | `if(WIN32)` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `core/transport/transport.cpp` | `core/transport/portable/CMakeLists.txt:17` | `unconditional in file` |
| PRIVATE | `core/transport/framing.cpp` | `core/transport/portable/CMakeLists.txt:17` | `unconditional in file` |
| PRIVATE | `core/transport/tcp_transport.cpp` | `core/transport/portable/CMakeLists.txt:17` | `unconditional in file` |
| PRIVATE | `core/transport/socket_platform.cpp` | `core/transport/portable/CMakeLists.txt:17` | `unconditional in file` |

### `smo_telemetry`

- STATIC declaration `core/runtime/engine/CMakeLists.txt:18`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `smo_foundation` | `core/runtime/engine/CMakeLists.txt:31` | `unconditional in file` |
| PUBLIC | `Threads::Threads` | `core/runtime/engine/CMakeLists.txt:31` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `core/runtime/telemetry.cpp` | `core/runtime/engine/CMakeLists.txt:18` | `unconditional in file` |

### `smo_test_authority_key_handling`

- EXECUTABLE declaration `tests/CMakeLists.txt:241`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:244` | `unconditional in file` |
| PRIVATE | `smo_genesis` | `tests/CMakeLists.txt:244` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `tests/CMakeLists.txt:244` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:244` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/authority/test_authority_key_handling.cpp` | `tests/CMakeLists.txt:241` | `unconditional in file` |

### `smo_test_certificate`

- EXECUTABLE declaration `tests/CMakeLists.txt:219`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:222` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:222` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/certificate/test_certificate.cpp` | `tests/CMakeLists.txt:219` | `unconditional in file` |

### `smo_test_clipboard`

- EXECUTABLE declaration `tooling/platform/CMakeLists.txt:57`; `if(SMO_HELPERS_BUILD_TESTS); foreach(component IN ITEMS clipboard line_editor)`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_${component}` → `smo_clipboard` | `tooling/platform/CMakeLists.txt:59` | `if(SMO_HELPERS_BUILD_TESTS); foreach(component IN ITEMS clipboard line_editor)` |
| PRIVATE | `Threads::Threads` | `tooling/platform/CMakeLists.txt:59` | `if(SMO_HELPERS_BUILD_TESTS); foreach(component IN ITEMS clipboard line_editor)` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/tooling/test_clipboard.cpp` | `tooling/platform/CMakeLists.txt:57` | `if(SMO_HELPERS_BUILD_TESTS); foreach(component IN ITEMS clipboard line_editor)` |

### `smo_test_contract`

- EXECUTABLE declaration `tests/CMakeLists.txt:384`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:387` | `unconditional in file` |
| PRIVATE | `smo_contract` | `tests/CMakeLists.txt:387` | `unconditional in file` |
| PRIVATE | `smo_blake3_provider` | `tests/CMakeLists.txt:387` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:387` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/contract/test_contract.cpp` | `tests/CMakeLists.txt:384` | `unconditional in file` |

### `smo_test_crypto`

- EXECUTABLE declaration `tests/CMakeLists.txt:274`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:277` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:277` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/crypto/test_crypto.cpp` | `tests/CMakeLists.txt:274` | `unconditional in file` |

### `smo_test_discovery`

- EXECUTABLE declaration `tests/CMakeLists.txt:118`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:121` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:121` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/discovery/test_discovery.cpp` | `tests/CMakeLists.txt:118` | `unconditional in file` |

### `smo_test_error`

- EXECUTABLE declaration `core/runtime/engine/CMakeLists.txt:121`; `if(SMO_RUNTIME_ENGINE_STANDALONE); if(BUILD_TESTING)`.
- EXECUTABLE declaration `tests/CMakeLists.txt:307`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo::foundation` | `core/runtime/engine/CMakeLists.txt:122` | `if(SMO_RUNTIME_ENGINE_STANDALONE); if(BUILD_TESTING)` |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:310` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:310` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/errors/test_error.cpp` | `core/runtime/engine/CMakeLists.txt:121` | `if(SMO_RUNTIME_ENGINE_STANDALONE); if(BUILD_TESTING)` |
| PRIVATE | `tests/unit/core/errors/test_error.cpp` | `tests/CMakeLists.txt:307` | `unconditional in file` |

### `smo_test_event_store`

- EXECUTABLE declaration `tests/CMakeLists.txt:318`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_runtime` | `tests/CMakeLists.txt:321` | `unconditional in file` |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:321` | `unconditional in file` |
| PRIVATE | `smo_storage` | `tests/CMakeLists.txt:321` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:321` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/runtime/test_event_store.cpp` | `tests/CMakeLists.txt:318` | `unconditional in file` |

### `smo_test_execution_engine`

- EXECUTABLE declaration `tests/CMakeLists.txt:351`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_runtime` | `tests/CMakeLists.txt:354` | `unconditional in file` |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:354` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:354` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/runtime/test_execution_engine.cpp` | `tests/CMakeLists.txt:351` | `unconditional in file` |

### `smo_test_federation_gateway`

- EXECUTABLE declaration `core/federation/CMakeLists.txt:42`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_federation` | `core/federation/CMakeLists.txt:45` | `unconditional in file` |
| PRIVATE | `smo_core` | `core/federation/CMakeLists.txt:45` | `unconditional in file` |
| PRIVATE | `smo_acl` | `core/federation/CMakeLists.txt:45` | `unconditional in file` |
| PRIVATE | `smo_contract` | `core/federation/CMakeLists.txt:45` | `unconditional in file` |
| PRIVATE | `smo_storage` | `core/federation/CMakeLists.txt:45` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `core/federation/CMakeLists.txt:45` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `core/federation/CMakeLists.txt:45` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `../../../tests/unit/core/federation/test_gateway.cpp` [not tracked / generated / unresolved] | `core/federation/CMakeLists.txt:42` | `unconditional in file` |

### `smo_test_federation_handshake`

- EXECUTABLE declaration `core/federation/CMakeLists.txt:58`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_federation` | `core/federation/CMakeLists.txt:61` | `unconditional in file` |
| PRIVATE | `smo_core` | `core/federation/CMakeLists.txt:61` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `core/federation/CMakeLists.txt:61` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `core/federation/CMakeLists.txt:61` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `../../../tests/unit/core/federation/test_federation_handshake.cpp` [not tracked / generated / unresolved] | `core/federation/CMakeLists.txt:58` | `unconditional in file` |

### `smo_test_federation_policy`

- EXECUTABLE declaration `core/federation/CMakeLists.txt:71`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_federation` | `core/federation/CMakeLists.txt:74` | `unconditional in file` |
| PRIVATE | `smo_core` | `core/federation/CMakeLists.txt:74` | `unconditional in file` |
| PRIVATE | `smo_acl` | `core/federation/CMakeLists.txt:74` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `core/federation/CMakeLists.txt:74` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `core/federation/CMakeLists.txt:74` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `../../../tests/unit/core/federation/test_policy_federation.cpp` [not tracked / generated / unresolved] | `core/federation/CMakeLists.txt:71` | `unconditional in file` |

### `smo_test_fsm`

- EXECUTABLE declaration `tests/CMakeLists.txt:197`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:200` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:200` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/fsm/test_fsm.cpp` | `tests/CMakeLists.txt:197` | `unconditional in file` |

### `smo_test_governance`

- EXECUTABLE declaration `tests/CMakeLists.txt:107`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:110` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `tests/CMakeLists.txt:110` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:110` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/governance/test_governance.cpp` | `tests/CMakeLists.txt:107` | `unconditional in file` |

### `smo_test_history`

- EXECUTABLE declaration `tests/CMakeLists.txt:340`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_runtime` | `tests/CMakeLists.txt:343` | `unconditional in file` |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:343` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:343` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/runtime/test_history.cpp` | `tests/CMakeLists.txt:340` | `unconditional in file` |

### `smo_test_identity`

- EXECUTABLE declaration `tests/CMakeLists.txt:230`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:233` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:233` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/identity/test_identity.cpp` | `tests/CMakeLists.txt:230` | `unconditional in file` |

### `smo_test_line_editor`

- EXECUTABLE declaration `tooling/platform/CMakeLists.txt:57`; `if(SMO_HELPERS_BUILD_TESTS); foreach(component IN ITEMS clipboard line_editor)`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_${component}` → `smo_line_editor` | `tooling/platform/CMakeLists.txt:59` | `if(SMO_HELPERS_BUILD_TESTS); foreach(component IN ITEMS clipboard line_editor)` |
| PRIVATE | `Threads::Threads` | `tooling/platform/CMakeLists.txt:59` | `if(SMO_HELPERS_BUILD_TESTS); foreach(component IN ITEMS clipboard line_editor)` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/tooling/test_line_editor.cpp` | `tooling/platform/CMakeLists.txt:57` | `if(SMO_HELPERS_BUILD_TESTS); foreach(component IN ITEMS clipboard line_editor)` |

### `smo_test_listener_bindings`

- EXECUTABLE declaration `core/runtime/engine/CMakeLists.txt:135`; `if(SMO_RUNTIME_ENGINE_STANDALONE); if(BUILD_TESTING)`.
- EXECUTABLE declaration `tests/CMakeLists.txt:11`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo::listener_bindings` | `core/runtime/engine/CMakeLists.txt:137` | `if(SMO_RUNTIME_ENGINE_STANDALONE); if(BUILD_TESTING)` |
| PRIVATE | `smo::listener_bindings` | `tests/CMakeLists.txt:12` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/network/test_listener_bindings.cpp` | `core/runtime/engine/CMakeLists.txt:135` | `if(SMO_RUNTIME_ENGINE_STANDALONE); if(BUILD_TESTING)` |
| PRIVATE | `tests/unit/core/network/test_listener_bindings.cpp` | `tests/CMakeLists.txt:11` | `unconditional in file` |

### `smo_test_mesh_fsm`

- EXECUTABLE declaration `tests/CMakeLists.txt:208`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:211` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:211` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/mesh/test_mesh_fsm.cpp` | `tests/CMakeLists.txt:208` | `unconditional in file` |

### `smo_test_negative`

- EXECUTABLE declaration `tests/CMakeLists.txt:85`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:88` | `unconditional in file` |
| PRIVATE | `smo_protocol` | `tests/CMakeLists.txt:88` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `tests/CMakeLists.txt:88` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:88` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/protocol/test_negative.cpp` | `tests/CMakeLists.txt:85` | `unconditional in file` |

### `smo_test_next_actions`

- EXECUTABLE declaration `tests/CMakeLists.txt:373`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_runtime` | `tests/CMakeLists.txt:376` | `unconditional in file` |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:376` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:376` | `unconditional in file` |
| PRIVATE | `gtest` | `tests/CMakeLists.txt:376` | `unconditional in file` |
| PRIVATE | `gtest_main` | `tests/CMakeLists.txt:376` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/runtime/test_next_actions.cpp` | `tests/CMakeLists.txt:373` | `unconditional in file` |

### `smo_test_node_runtime_lifecycle`

- EXECUTABLE declaration `tests/CMakeLists.txt:23`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_runtime` | `tests/CMakeLists.txt:24` | `unconditional in file` |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:24` | `unconditional in file` |
| PRIVATE | `smo_tooling` | `tests/CMakeLists.txt:24` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `tests/CMakeLists.txt:24` | `unconditional in file` |
| PRIVATE | `smo_suite2_modern` | `tests/CMakeLists.txt:24` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:24` | `unconditional in file` |
| PRIVATE | `smo_suite3_purepqc` | `tests/CMakeLists.txt:27` | `if(WITH_PQC)` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/runtime/test_node_runtime_lifecycle.cpp` | `tests/CMakeLists.txt:23` | `unconditional in file` |

### `smo_test_observability_component`

- EXECUTABLE declaration `tests/integration/observability_component/CMakeLists.txt:26`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_observability` | `tests/integration/observability_component/CMakeLists.txt:27` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/integration/observability_component/main.cpp` | `tests/integration/observability_component/CMakeLists.txt:26` | `unconditional in file` |

### `smo_test_p0_s6_e2e`

- EXECUTABLE declaration `tests/CMakeLists.txt:173`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:176` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `tests/CMakeLists.txt:176` | `unconditional in file` |
| PRIVATE | `smo_blake3_provider` | `tests/CMakeLists.txt:176` | `unconditional in file` |
| PRIVATE | `smo_protocol` | `tests/CMakeLists.txt:176` | `unconditional in file` |
| PRIVATE | `smo_storage` | `tests/CMakeLists.txt:176` | `unconditional in file` |
| PRIVATE | `smo_contract` | `tests/CMakeLists.txt:176` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:176` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/transport/test_p0_s6_e2e.cpp` | `tests/CMakeLists.txt:173` | `unconditional in file` |

### `smo_test_packet_crypto`

- EXECUTABLE declaration `tests/CMakeLists.txt:63`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:66` | `unconditional in file` |
| PRIVATE | `smo_protocol` | `tests/CMakeLists.txt:66` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:66` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/protocol/test_packet_crypto.cpp` | `tests/CMakeLists.txt:63` | `unconditional in file` |

### `smo_test_protocol`

- EXECUTABLE declaration `tests/CMakeLists.txt:52`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:55` | `unconditional in file` |
| PRIVATE | `smo_protocol` | `tests/CMakeLists.txt:55` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:55` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/protocol/test_protocol.cpp` | `tests/CMakeLists.txt:52` | `unconditional in file` |

### `smo_test_recovery_package`

- EXECUTABLE declaration `tests/CMakeLists.txt:285`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_genesis` | `tests/CMakeLists.txt:288` | `unconditional in file` |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:288` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:288` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/genesis/test_recovery_package.cpp` | `tests/CMakeLists.txt:285` | `unconditional in file` |

### `smo_test_replay`

- EXECUTABLE declaration `tests/CMakeLists.txt:74`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:77` | `unconditional in file` |
| PRIVATE | `smo_protocol` | `tests/CMakeLists.txt:77` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `tests/CMakeLists.txt:77` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:77` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/protocol/test_replay_enforcement.cpp` | `tests/CMakeLists.txt:74` | `unconditional in file` |

### `smo_test_runtime_composition`

- EXECUTABLE declaration `core/runtime/engine/CMakeLists.txt:125`; `if(SMO_RUNTIME_ENGINE_STANDALONE); if(BUILD_TESTING)`.
- EXECUTABLE declaration `tests/CMakeLists.txt:3`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo::runtime_engine` | `core/runtime/engine/CMakeLists.txt:127` | `if(SMO_RUNTIME_ENGINE_STANDALONE); if(BUILD_TESTING)` |
| PRIVATE | `smo::runtime_engine` | `tests/CMakeLists.txt:6` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/runtime/test_runtime_kernel_service.cpp` | `core/runtime/engine/CMakeLists.txt:125` | `if(SMO_RUNTIME_ENGINE_STANDALONE); if(BUILD_TESTING)` |
| PRIVATE | `tests/unit/core/runtime/test_runtime_kernel_service.cpp` | `tests/CMakeLists.txt:3` | `unconditional in file` |

### `smo_test_runtime_context`

- EXECUTABLE declaration `tests/CMakeLists.txt:329`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_runtime` | `tests/CMakeLists.txt:332` | `unconditional in file` |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:332` | `unconditional in file` |
| PRIVATE | `smo_acl` | `tests/CMakeLists.txt:332` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:332` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/runtime/test_runtime_context.cpp` | `tests/CMakeLists.txt:329` | `unconditional in file` |

### `smo_test_scheduler`

- EXECUTABLE declaration `tests/CMakeLists.txt:362`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_runtime` | `tests/CMakeLists.txt:365` | `unconditional in file` |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:365` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:365` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/runtime/test_scheduler.cpp` | `tests/CMakeLists.txt:362` | `unconditional in file` |

### `smo_test_secure_session`

- EXECUTABLE declaration `tests/CMakeLists.txt:162`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:165` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `tests/CMakeLists.txt:165` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:165` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/transport/test_secure_session.cpp` | `tests/CMakeLists.txt:162` | `unconditional in file` |

### `smo_test_session`

- EXECUTABLE declaration `tests/CMakeLists.txt:129`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:132` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:132` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/session/test_session.cpp` | `tests/CMakeLists.txt:129` | `unconditional in file` |

### `smo_test_session_security`

- EXECUTABLE declaration `tests/CMakeLists.txt:140`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:143` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:143` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/session/test_session_security.cpp` | `tests/CMakeLists.txt:140` | `unconditional in file` |

### `smo_test_shamir`

- EXECUTABLE declaration `tests/CMakeLists.txt:296`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_genesis` | `tests/CMakeLists.txt:299` | `unconditional in file` |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:299` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:299` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/crypto/test_shamir.cpp` | `tests/CMakeLists.txt:296` | `unconditional in file` |

### `smo_test_storage`

- EXECUTABLE declaration `tests/CMakeLists.txt:263`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:266` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:266` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/storage/test_storage.cpp` | `tests/CMakeLists.txt:263` | `unconditional in file` |

### `smo_test_storage_stores`

- EXECUTABLE declaration `tests/CMakeLists.txt:252`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:255` | `unconditional in file` |
| PRIVATE | `smo_protocol` | `tests/CMakeLists.txt:255` | `unconditional in file` |
| PRIVATE | `smo_storage` | `tests/CMakeLists.txt:255` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:255` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/storage/test_storage_stores.cpp` | `tests/CMakeLists.txt:252` | `unconditional in file` |

### `smo_test_tcp_portability`

- EXECUTABLE declaration `core/transport/portable/CMakeLists.txt:47`; `if(SMO_TCP_STANDALONE AND BUILD_TESTING)`.
- EXECUTABLE declaration `tests/CMakeLists.txt:38`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo::tcp_transport` | `core/transport/portable/CMakeLists.txt:49` | `if(SMO_TCP_STANDALONE AND BUILD_TESTING)` |
| PRIVATE | `Threads::Threads` | `core/transport/portable/CMakeLists.txt:49` | `if(SMO_TCP_STANDALONE AND BUILD_TESTING)` |
| PRIVATE | `smo::tcp_transport` | `tests/CMakeLists.txt:40` | `unconditional in file` |
| PRIVATE | `Threads::Threads` | `tests/CMakeLists.txt:40` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/transport/test_tcp_portability.cpp` | `core/transport/portable/CMakeLists.txt:47` | `if(SMO_TCP_STANDALONE AND BUILD_TESTING)` |
| PRIVATE | `tests/unit/core/transport/test_tcp_portability.cpp` | `tests/CMakeLists.txt:38` | `unconditional in file` |

### `smo_test_telemetry_health`

- EXECUTABLE declaration `core/runtime/engine/CMakeLists.txt:130`; `if(SMO_RUNTIME_ENGINE_STANDALONE); if(BUILD_TESTING)`.
- EXECUTABLE declaration `tests/CMakeLists.txt:17`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo::telemetry` | `core/runtime/engine/CMakeLists.txt:132` | `if(SMO_RUNTIME_ENGINE_STANDALONE); if(BUILD_TESTING)` |
| PRIVATE | `smo::telemetry` | `tests/CMakeLists.txt:18` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/runtime/test_telemetry_health.cpp` | `core/runtime/engine/CMakeLists.txt:130` | `if(SMO_RUNTIME_ENGINE_STANDALONE); if(BUILD_TESTING)` |
| PRIVATE | `tests/unit/core/runtime/test_telemetry_health.cpp` | `tests/CMakeLists.txt:17` | `unconditional in file` |

### `smo_test_transport`

- EXECUTABLE declaration `tests/CMakeLists.txt:151`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:154` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:154` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/transport/test_transport.cpp` | `tests/CMakeLists.txt:151` | `unconditional in file` |

### `smo_test_transport_hl`

- EXECUTABLE declaration `tests/CMakeLists.txt:186`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:189` | `unconditional in file` |
| PRIVATE | `smo_protocol` | `tests/CMakeLists.txt:189` | `unconditional in file` |
| PRIVATE | `smo_transport` | `tests/CMakeLists.txt:189` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:189` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/transport/test_transport_highlevel.cpp` | `tests/CMakeLists.txt:186` | `unconditional in file` |

### `smo_test_trust`

- EXECUTABLE declaration `tests/CMakeLists.txt:96`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `tests/CMakeLists.txt:99` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `tests/CMakeLists.txt:99` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `tests/unit/core/trust/test_trust.cpp` | `tests/CMakeLists.txt:96` | `unconditional in file` |

### `smo_tests_adversarial`

- INTERFACE declaration `tests/adversarial/CMakeLists.txt:1`; `unconditional in file`.

### `smo_tests_chaos`

- INTERFACE declaration `tests/chaos/CMakeLists.txt:1`; `unconditional in file`.

### `smo_tests_integration`

- INTERFACE declaration `tests/integration/CMakeLists.txt:1`; `unconditional in file`.

### `smo_tests_mesh`

- INTERFACE declaration `tests/mesh/CMakeLists.txt:1`; `unconditional in file`.

### `smo_tests_replay`

- INTERFACE declaration `tests/replay/CMakeLists.txt:1`; `unconditional in file`.

### `smo_tooling`

- INTERFACE declaration `tooling/CMakeLists.txt:3`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| INTERFACE | `smo_clipboard` | `tooling/CMakeLists.txt:5` | `unconditional in file` |

### `smo_tooling_audit-viewer`

- INTERFACE declaration `tooling/audit-viewer/CMakeLists.txt:1`; `unconditional in file`.

### `smo_tooling_metrics`

- INTERFACE declaration `tooling/metrics/CMakeLists.txt:1`; `unconditional in file`.

### `smo_tooling_profiling`

- INTERFACE declaration `tooling/profiling/CMakeLists.txt:1`; `unconditional in file`.

### `smo_tooling_tracing`

- INTERFACE declaration `tooling/tracing/CMakeLists.txt:1`; `unconditional in file`.

### `smo_transport`

- STATIC declaration `transport/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `smo_core` | `transport/CMakeLists.txt:6` | `unconditional in file` |
| PUBLIC | `smo_protocol` | `transport/CMakeLists.txt:6` | `unconditional in file` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `transport/framing/framing.cpp` | `transport/framing/CMakeLists.txt:4` | `unconditional in file` |
| PRIVATE | `transport/tcp/tcp_transport.h` | `transport/tcp/CMakeLists.txt:1` | `unconditional in file` |
| PRIVATE | `transport/tcp/tcp_transport.cpp` | `transport/tcp/CMakeLists.txt:1` | `unconditional in file` |

### `smo_transport_framing`

- INTERFACE declaration `transport/framing/CMakeLists.txt:1`; `unconditional in file`.

### `smo_transport_quic`

- INTERFACE declaration `transport/quic/CMakeLists.txt:1`; `unconditional in file`.

### `smo_transport_relay`

- INTERFACE declaration `transport/relay/CMakeLists.txt:1`; `unconditional in file`.

### `smo_transport_serialization`

- INTERFACE declaration `transport/serialization/CMakeLists.txt:1`; `unconditional in file`.

### `smo_trust`

- STATIC declaration `trust/CMakeLists.txt:1`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PUBLIC | `smo_core` | `trust/CMakeLists.txt:6` | `unconditional in file` |
| PUBLIC | `smo_storage` | `trust/CMakeLists.txt:6` | `unconditional in file` |

### `smo_trust_decay`

- INTERFACE declaration `trust/decay/CMakeLists.txt:1`; `unconditional in file`.

### `smo_trust_exchange`

- INTERFACE declaration `trust/exchange/CMakeLists.txt:1`; `unconditional in file`.

### `smo_trust_scoring`

- INTERFACE declaration `trust/scoring/CMakeLists.txt:1`; `unconditional in file`.

### `smo_trust_store`

- INTERFACE declaration `trust/store/CMakeLists.txt:1`; `unconditional in file`.

### `tcp_sessions_benchmark`

- EXECUTABLE declaration `bench/tcp_sessions/CMakeLists.txt:6`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `bench/tcp_sessions/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_transport` | `bench/tcp_sessions/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_protocol` | `bench/tcp_sessions/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `bench/tcp_sessions/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_suite2_modern` | `bench/tcp_sessions/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `benchmark::benchmark_main` | `bench/tcp_sessions/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `bench/tcp_sessions/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_suite3_purepqc` | `bench/tcp_sessions/CMakeLists.txt:17` | `if(WITH_PQC)` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `bench/tcp_sessions/tcp_sessions.cpp` | `bench/tcp_sessions/CMakeLists.txt:6` | `unconditional in file` |

### `udp_targets_benchmark`

- EXECUTABLE declaration `bench/udp_targets/CMakeLists.txt:6`; `unconditional in file`.

| Visibility | Dependency token → literal expansion | Source | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `smo_core` | `bench/udp_targets/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_transport` | `bench/udp_targets/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_protocol` | `bench/udp_targets/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_suite1_classical` | `bench/udp_targets/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_suite2_modern` | `bench/udp_targets/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `benchmark::benchmark_main` | `bench/udp_targets/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `fmt::fmt` | `bench/udp_targets/CMakeLists.txt:10` | `unconditional in file` |
| PRIVATE | `smo_suite3_purepqc` | `bench/udp_targets/CMakeLists.txt:17` | `if(WITH_PQC)` |

| Source visibility | Exact source owner path / unresolved token | Source declaration | Conditions |
| --- | --- | --- | --- |
| PRIVATE | `bench/udp_targets/udp_targets.cpp` | `bench/udp_targets/CMakeLists.txt:6` | `unconditional in file` |

## Options, dependencies, package/install integration

| Command | Source | Exact arguments | Conditions |
| --- | --- | --- | --- |
| `option` | `CMakeLists.txt:11` | `WITH_PQC Build post-quantum crypto suites (ML-DSA, ML-KEM via liboqs) ON` | `unconditional in file` |
| `option` | `bench/CMakeLists.txt:6` | `BUILD_BENCHMARKS Build benchmark targets OFF` | `unconditional in file` |
| `option` | `tooling/platform/CMakeLists.txt:11` | `SMO_HELPERS_BUILD_TESTS Build standalone platform helper behavior tests ON` | `unconditional in file` |
| `option` | `tooling/platform/CMakeLists.txt:12` | `SMO_HELPERS_WITH_X11 Enable the optional Linux X11 clipboard backend ON` | `unconditional in file` |
| `option` | `tooling/platform/CMakeLists.txt:13` | `SMO_HELPERS_SANITIZERS Instrument helper tests with ASan and UBSan OFF` | `unconditional in file` |
| `project` | `CMakeLists.txt:2` | `smo VERSION 0.0.5 DESCRIPTION Secure Mesh Operation — capability-scoped distributed execution runtime LANGUAGES C CXX ASM` | `unconditional in file` |
| `find_package` | `CMakeLists.txt:38` | `OpenSSL 3 REQUIRED COMPONENTS Crypto` | `unconditional in file` |
| `fetchcontent_declare` | `CMakeLists.txt:42` | `yaml-cpp GIT_REPOSITORY https://github.com/jbeder/yaml-cpp.git GIT_TAG yaml-cpp-0.7.0` | `unconditional in file` |
| `fetchcontent_makeavailable` | `CMakeLists.txt:47` | `yaml-cpp` | `unconditional in file` |
| `install` | `CMakeLists.txt:101` | `DIRECTORY core/ protocol/ storage/ contract/ transport/ trust/ compiler/ sdk/ tooling/ providers/ DESTINATION include/smo FILES_MATCHING PATTERN *.hpp PATTERN *.h PATTERN test* EXCLUDE PATTERN *_test* EXCLUDE` | `unconditional in file` |
| `install` | `CMakeLists.txt:122` | `TARGETS smo_core smo_protocol smo_transport smo_trust smo_acl smo_storage smo_contract smo_compiler smo_runtime smo_federation smo_blake3_provider smo_blake3 smo_monocypher smo_clipboard smo_line_editor smo_suite1_classical smo_suite2_modern ARCHIVE DESTINATION lib LIBRARY DESTINATION lib RUNTIME DESTINATION bin` | `unconditional in file` |
| `install` | `CMakeLists.txt:133` | `TARGETS smo_suite3_purepqc ARCHIVE DESTINATION lib LIBRARY DESTINATION lib` | `if(WITH_PQC)` |
| `install` | `CMakeLists.txt:142` | `TARGETS ${SMO_EXPORT_TARGETS} EXPORT SMO RUNTIME DESTINATION bin` | `unconditional in file` |
| `install` | `CMakeLists.txt:147` | `EXPORT SMO DESTINATION lib/cmake/smo NAMESPACE smo::` | `unconditional in file` |
| `install` | `CMakeLists.txt:153` | `FILES LICENSE NOTICE THIRD_PARTY_NOTICES.md DESTINATION share/licenses/smo` | `unconditional in file` |
| `install` | `CMakeLists.txt:156` | `DIRECTORY third_party/licenses/ DESTINATION share/licenses/smo/third_party` | `unconditional in file` |
| `install` | `CMakeLists.txt:159` | `FILES third_party/dependencies.json DESTINATION share/licenses/smo/third_party` | `unconditional in file` |
| `file` | `CMakeLists.txt:165` | `READ ${CMAKE_SOURCE_DIR}/scripts/smo-node.service SMO_SERVICE_UNIT` | `unconditional in file` |
| `file` | `CMakeLists.txt:168` | `WRITE ${CMAKE_BINARY_DIR}/smo-node.service ${SMO_SERVICE_UNIT}` | `unconditional in file` |
| `install` | `CMakeLists.txt:169` | `FILES ${CMAKE_BINARY_DIR}/smo-node.service DESTINATION lib/systemd/system PERMISSIONS OWNER_READ GROUP_READ WORLD_READ` | `unconditional in file` |
| `install` | `CMakeLists.txt:174` | `DIRECTORY DESTINATION /etc/smo` | `unconditional in file` |
| `install` | `CMakeLists.txt:175` | `DIRECTORY DESTINATION /var/lib/smo` | `unconditional in file` |
| `install` | `CMakeLists.txt:176` | `DIRECTORY DESTINATION /var/lib/smo-mesh` | `unconditional in file` |
| `configure_package_config_file` | `CMakeLists.txt:179` | `${CMAKE_SOURCE_DIR}/cmake/SMOConfig.cmake.in ${CMAKE_BINARY_DIR}/SMOConfig.cmake INSTALL_DESTINATION lib/cmake/smo PATH_VARS CMAKE_INSTALL_INCLUDEDIR` | `unconditional in file` |
| `install` | `CMakeLists.txt:185` | `FILES ${CMAKE_BINARY_DIR}/SMOConfig.cmake DESTINATION lib/cmake/smo` | `unconditional in file` |
| `project` | `bench/anti_entropy/CMakeLists.txt:4` | `anti_entropy_benchmark LANGUAGES CXX` | `unconditional in file` |
| `project` | `bench/gossip_throughput/CMakeLists.txt:4` | `gossip_benchmark LANGUAGES CXX` | `unconditional in file` |
| `project` | `bench/tcp_sessions/CMakeLists.txt:4` | `tcp_sessions_benchmark LANGUAGES CXX` | `unconditional in file` |
| `project` | `bench/udp_targets/CMakeLists.txt:4` | `udp_targets_benchmark LANGUAGES CXX` | `unconditional in file` |
| `install` | `cmake/InstallRules.cmake:3` | `TARGETS ${target} ARCHIVE DESTINATION lib LIBRARY DESTINATION lib RUNTIME DESTINATION bin` | `function(smo_install_library target directory)` |
| `install` | `cmake/InstallRules.cmake:12` | `TARGETS ${target} RUNTIME DESTINATION bin` | `function(smo_install_binary target)` |
| `fetchcontent_declare` | `cmake/dependencies.cmake:4` | `gtest GIT_REPOSITORY https://github.com/google/googletest.git GIT_TAG v1.14.0 GIT_SHALLOW TRUE` | `unconditional in file` |
| `fetchcontent_makeavailable` | `cmake/dependencies.cmake:13` | `gtest` | `unconditional in file` |
| `fetchcontent_declare` | `cmake/dependencies.cmake:16` | `fmt GIT_REPOSITORY https://github.com/fmtlib/fmt.git GIT_TAG 11.0.2 GIT_SHALLOW TRUE` | `unconditional in file` |
| `fetchcontent_makeavailable` | `cmake/dependencies.cmake:23` | `fmt` | `unconditional in file` |
| `fetchcontent_declare` | `cmake/dependencies.cmake:26` | `spdlog GIT_REPOSITORY https://github.com/gabime/spdlog.git GIT_TAG v1.14.1 GIT_SHALLOW TRUE` | `unconditional in file` |
| `fetchcontent_makeavailable` | `cmake/dependencies.cmake:33` | `spdlog` | `unconditional in file` |
| `fetchcontent_declare` | `cmake/dependencies.cmake:36` | `simdjson GIT_REPOSITORY https://github.com/simdjson/simdjson.git GIT_TAG v3.10.1 GIT_SHALLOW TRUE` | `unconditional in file` |
| `fetchcontent_makeavailable` | `cmake/dependencies.cmake:43` | `simdjson` | `unconditional in file` |
| `fetchcontent_declare` | `cmake/dependencies.cmake:49` | `benchmark GIT_REPOSITORY https://github.com/google/benchmark.git GIT_TAG v1.8.3 GIT_SHALLOW TRUE` | `unconditional in file` |
| `fetchcontent_makeavailable` | `cmake/dependencies.cmake:58` | `benchmark` | `unconditional in file` |
| `fetchcontent_declare` | `cmake/dependencies.cmake:61` | `Catch2 GIT_REPOSITORY https://github.com/catchorg/Catch2.git GIT_TAG v3.5.3 GIT_SHALLOW TRUE` | `unconditional in file` |
| `fetchcontent_makeavailable` | `cmake/dependencies.cmake:70` | `Catch2` | `unconditional in file` |
| `find_package` | `core/acl/CMakeLists.txt:5` | `yaml-cpp QUIET` | `unconditional in file` |
| `fetchcontent_declare` | `core/acl/CMakeLists.txt:8` | `yaml-cpp GIT_REPOSITORY https://github.com/jbeder/yaml-cpp.git GIT_TAG yaml-cpp-0.7.0` | `if(NOT yaml-cpp_FOUND)` |
| `fetchcontent_makeavailable` | `core/acl/CMakeLists.txt:13` | `yaml-cpp` | `if(NOT yaml-cpp_FOUND)` |
| `install` | `core/federation/CMakeLists.txt:33` | `FILES gateway.hpp federation_handshake.hpp policy_federation.hpp cross_mesh_router.hpp DESTINATION include/smo/federation` | `unconditional in file` |
| `install` | `core/observability/CMakeLists.txt:18` | `TARGETS smo_observability ARCHIVE DESTINATION lib LIBRARY DESTINATION lib RUNTIME DESTINATION bin` | `unconditional in file` |
| `install` | `core/observability/CMakeLists.txt:24` | `DIRECTORY . DESTINATION include/smo/observability FILES_MATCHING PATTERN *.hpp` | `unconditional in file` |
| `install` | `core/runtime/CMakeLists.txt:63` | `TARGETS smo_runtime ARCHIVE DESTINATION lib LIBRARY DESTINATION lib RUNTIME DESTINATION bin` | `unconditional in file` |
| `install` | `core/runtime/CMakeLists.txt:69` | `DIRECTORY . DESTINATION include/smo/runtime FILES_MATCHING PATTERN *.hpp` | `unconditional in file` |
| `project` | `core/runtime/engine/CMakeLists.txt:5` | `SmoRuntimeEngine VERSION 0.0.5 LANGUAGES CXX` | `if(CMAKE_SOURCE_DIR STREQUAL CMAKE_CURRENT_SOURCE_DIR)` |
| `find_package` | `core/runtime/engine/CMakeLists.txt:11` | `Threads REQUIRED` | `unconditional in file` |
| `set_target_properties` | `core/runtime/engine/CMakeLists.txt:37` | `${target} PROPERTIES EXPORT_NAME ${role} POSITION_INDEPENDENT_CODE ON CXX_EXTENSIONS OFF` | `foreach(role foundation telemetry runtime_engine listener_bindings)` |
| `set_target_properties` | `core/runtime/engine/CMakeLists.txt:37` | `${target} PROPERTIES EXPORT_NAME ${role} POSITION_INDEPENDENT_CODE ON CXX_EXTENSIONS OFF` | `foreach(role foundation telemetry runtime_engine listener_bindings)` |
| `set_target_properties` | `core/runtime/engine/CMakeLists.txt:37` | `${target} PROPERTIES EXPORT_NAME ${role} POSITION_INDEPENDENT_CODE ON CXX_EXTENSIONS OFF` | `foreach(role foundation telemetry runtime_engine listener_bindings)` |
| `set_target_properties` | `core/runtime/engine/CMakeLists.txt:37` | `${target} PROPERTIES EXPORT_NAME ${role} POSITION_INDEPENDENT_CODE ON CXX_EXTENSIONS OFF` | `foreach(role foundation telemetry runtime_engine listener_bindings)` |
| `install` | `core/runtime/engine/CMakeLists.txt:56` | `TARGETS smo_foundation smo_telemetry smo_runtime_engine smo_listener_bindings EXPORT SmoRuntimeEngineTargets ARCHIVE DESTINATION ${CMAKE_INSTALL_LIBDIR} LIBRARY DESTINATION ${CMAKE_INSTALL_LIBDIR} RUNTIME DESTINATION ${CMAKE_INSTALL_BINDIR}` | `unconditional in file` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `install` | `core/runtime/engine/CMakeLists.txt:91` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/${header} DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `configure_package_config_file` | `core/runtime/engine/CMakeLists.txt:95` | `${CMAKE_CURRENT_SOURCE_DIR}/SmoRuntimeEngineConfig.cmake.in ${CMAKE_CURRENT_BINARY_DIR}/SmoRuntimeEngineConfig.cmake INSTALL_DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/SmoRuntimeEngine` | `unconditional in file` |
| `install` | `core/runtime/engine/CMakeLists.txt:105` | `EXPORT SmoRuntimeEngineTargets NAMESPACE smo:: DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/SmoRuntimeEngine` | `unconditional in file` |
| `install` | `core/runtime/engine/CMakeLists.txt:107` | `FILES ${CMAKE_CURRENT_BINARY_DIR}/SmoRuntimeEngineConfig.cmake ${CMAKE_CURRENT_BINARY_DIR}/SmoRuntimeEngineConfigVersion.cmake DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/SmoRuntimeEngine` | `unconditional in file` |
| `install` | `core/runtime/engine/CMakeLists.txt:112` | `FILES ${SMO_RUNTIME_ENGINE_ROOT}/LICENSE ${SMO_RUNTIME_ENGINE_ROOT}/NOTICE DESTINATION ${CMAKE_INSTALL_DATAROOTDIR}/licenses/SmoRuntimeEngine` | `unconditional in file` |
| `find_package` | `core/runtime/engine/CMakeLists.txt:120` | `Python3 3.8 REQUIRED COMPONENTS Interpreter` | `if(SMO_RUNTIME_ENGINE_STANDALONE); if(BUILD_TESTING)` |
| `project` | `core/transport/portable/CMakeLists.txt:5` | `SmoTcpTransport LANGUAGES CXX` | `if(CMAKE_SOURCE_DIR STREQUAL CMAKE_CURRENT_SOURCE_DIR)` |
| `set_target_properties` | `core/transport/portable/CMakeLists.txt:25` | `smo_tcp_transport PROPERTIES CXX_EXTENSIONS OFF POSITION_INDEPENDENT_CODE ON` | `unconditional in file` |
| `install` | `core/transport/portable/CMakeLists.txt:40` | `TARGETS smo_tcp_transport ARCHIVE DESTINATION lib` | `unconditional in file` |
| `install` | `core/transport/portable/CMakeLists.txt:41` | `FILES ${SMO_TCP_ROOT}/core/transport/tcp_transport.hpp DESTINATION include/smo/core/transport` | `unconditional in file` |
| `find_package` | `core/transport/portable/CMakeLists.txt:45` | `Threads REQUIRED` | `if(SMO_TCP_STANDALONE AND BUILD_TESTING)` |
| `find_package` | `core/transport/portable/CMakeLists.txt:46` | `Python3 3.8 REQUIRED COMPONENTS Interpreter` | `if(SMO_TCP_STANDALONE AND BUILD_TESTING)` |
| `project` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:2` | `ShellMap` | `unconditional in file` |
| `find_package` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:28` | `OpenSSL REQUIRED` | `unconditional in file` |
| `find_library` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:38` | `LIBOQS_LIB NAMES oqs` | `unconditional in file` |
| `find_path` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:39` | `LIBOQS_INCLUDE NAMES oqs/oqs.h` | `unconditional in file` |
| `find_library` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:51` | `LIBOQS_LIB NAMES oqs PATHS ${LIBOQS_SEARCH_PATH}/build/lib NO_DEFAULT_PATH` | `if(NOT LIBOQS_LIB OR NOT LIBOQS_INCLUDE)` |
| `find_path` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:54` | `LIBOQS_INCLUDE NAMES oqs/oqs.h PATHS ${LIBOQS_SEARCH_PATH}/build/include NO_DEFAULT_PATH` | `if(NOT LIBOQS_LIB OR NOT LIBOQS_INCLUDE)` |
| `find_library` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:70` | `MINIUPNP_LIB NAMES miniupnpc` | `unconditional in file` |
| `find_path` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:71` | `MINIUPNP_INCLUDE NAMES miniupnpc/miniupnpc.h upnpc.h` | `unconditional in file` |
| `install` | `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:172` | `TARGETS shellmap_bin DESTINATION bin` | `unconditional in file` |
| `set_target_properties` | `providers/suite1_classical/CMakeLists.txt:8` | `smo_suite1_classical PROPERTIES POSITION_INDEPENDENT_CODE ON` | `unconditional in file` |
| `set_target_properties` | `providers/suite2_modern/CMakeLists.txt:8` | `smo_suite2_modern PROPERTIES POSITION_INDEPENDENT_CODE ON` | `unconditional in file` |
| `set_target_properties` | `providers/suite3_purepqc/CMakeLists.txt:8` | `smo_suite3_purepqc PROPERTIES POSITION_INDEPENDENT_CODE ON` | `unconditional in file` |
| `find_package` | `tests/CMakeLists.txt:33` | `Python3 3.8 REQUIRED COMPONENTS Interpreter` | `unconditional in file` |
| `find_package` | `tests/CMakeLists.txt:39` | `Threads REQUIRED` | `unconditional in file` |
| `project` | `tests/integration/observability_component/CMakeLists.txt:5` | `SmoObservabilityComponent LANGUAGES CXX` | `if(CMAKE_SOURCE_DIR STREQUAL CMAKE_CURRENT_SOURCE_DIR)` |
| `set_target_properties` | `tests/integration/observability_component/CMakeLists.txt:29` | `smo_test_observability_component PROPERTIES CXX_EXTENSIONS OFF` | `unconditional in file` |
| `project` | `tests/integration/runtime_package_consumer/CMakeLists.txt:2` | `SmoRuntimePackageConsumer LANGUAGES CXX` | `unconditional in file` |
| `find_package` | `tests/integration/runtime_package_consumer/CMakeLists.txt:4` | `SmoRuntimeEngine CONFIG REQUIRED` | `unconditional in file` |
| `set_target_properties` | `tests/integration/runtime_package_consumer/CMakeLists.txt:6` | `runtime_package_consumer PROPERTIES CXX_EXTENSIONS OFF` | `unconditional in file` |
| `set_target_properties` | `third_party/blake3/CMakeLists.txt:8` | `smo_blake3 PROPERTIES POSITION_INDEPENDENT_CODE ON` | `unconditional in file` |
| `set_source_files_properties` | `third_party/blake3/CMakeLists.txt:31` | `${CMAKE_CURRENT_SOURCE_DIR}/blake3_avx512.c PROPERTIES COMPILE_FLAGS -mavx512f -mavx512vl` | `if(CMAKE_SYSTEM_PROCESSOR MATCHES x86_64\|AMD64)` |
| `fetchcontent_declare` | `third_party/liboqs/CMakeLists.txt:19` | `liboqs GIT_REPOSITORY https://github.com/open-quantum-safe/liboqs.git GIT_TAG 0.16.0 GIT_SHALLOW TRUE GIT_PROGRESS FALSE` | `unconditional in file` |
| `fetchcontent_makeavailable` | `third_party/liboqs/CMakeLists.txt:27` | `liboqs` | `unconditional in file` |
| `set_target_properties` | `third_party/monocypher/CMakeLists.txt:6` | `smo_monocypher PROPERTIES POSITION_INDEPENDENT_CODE ON` | `unconditional in file` |
| `project` | `tooling/platform/CMakeLists.txt:7` | `smo_platform_helpers LANGUAGES CXX` | `if(CMAKE_SOURCE_DIR STREQUAL CMAKE_CURRENT_SOURCE_DIR)` |
| `find_package` | `tooling/platform/CMakeLists.txt:15` | `Threads REQUIRED` | `unconditional in file` |
| `set_target_properties` | `tooling/platform/CMakeLists.txt:21` | `${helper} PROPERTIES CXX_EXTENSIONS OFF` | `foreach(helper IN ITEMS smo_clipboard smo_line_editor)` |
| `set_target_properties` | `tooling/platform/CMakeLists.txt:21` | `${helper} PROPERTIES CXX_EXTENSIONS OFF` | `foreach(helper IN ITEMS smo_clipboard smo_line_editor)` |
| `find_path` | `tooling/platform/CMakeLists.txt:45` | `SMO_X11_INCLUDE_DIR X11/Xlib.h` | `if(CMAKE_SYSTEM_NAME STREQUAL Linux AND SMO_HELPERS_WITH_X11)` |

## Unresolved text and generator expressions

This is deliberately explicit. No `${...}`, environment/cache lookup or `$<...>` below is treated as a resolved dependency/configuration. Whole command bodies and expanded-argument records remain in JSON.

| Source | Command | Raw token | Residual expansion | Conditions |
| --- | --- | --- | --- | --- |
| `CMakeLists.txt:166` | `string` | `${CMAKE_INSTALL_PREFIX}/bin/smo-node` | `${CMAKE_INSTALL_PREFIX}/bin/smo-node` | `unconditional in file` |
| `CMakeLists.txt:166` | `string` | `${SMO_SERVICE_UNIT}` | `${SMO_SERVICE_UNIT}` | `unconditional in file` |
| `CMakeLists.txt:168` | `file` | `${CMAKE_BINARY_DIR}/smo-node.service` | `${CMAKE_BINARY_DIR}/smo-node.service` | `unconditional in file` |
| `CMakeLists.txt:168` | `file` | `${SMO_SERVICE_UNIT}` | `${SMO_SERVICE_UNIT}` | `unconditional in file` |
| `CMakeLists.txt:169` | `install` | `${CMAKE_BINARY_DIR}/smo-node.service` | `${CMAKE_BINARY_DIR}/smo-node.service` | `unconditional in file` |
| `CMakeLists.txt:179` | `configure_package_config_file` | `${CMAKE_BINARY_DIR}/SMOConfig.cmake` | `${CMAKE_BINARY_DIR}/SMOConfig.cmake` | `unconditional in file` |
| `CMakeLists.txt:185` | `install` | `${CMAKE_BINARY_DIR}/SMOConfig.cmake` | `${CMAKE_BINARY_DIR}/SMOConfig.cmake` | `unconditional in file` |
| `CMakeLists.txt:192` | `set` | `${PROJECT_VERSION}` | `${PROJECT_VERSION}` | `unconditional in file` |
| `CMakeLists.txt:197` | `set` | `${CPACK_PACKAGE_NAME}-${CPACK_PACKAGE_VERSION}-${CMAKE_SYSTEM_PROCESSOR}` | `smo-${PROJECT_VERSION}-${CMAKE_SYSTEM_PROCESSOR}` | `unconditional in file` |
| `acl/CMakeLists.txt:2` | `target_include_directories` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/acl>` | `unconditional in file` |
| `acl/CMakeLists.txt:2` | `target_include_directories` | `$<INSTALL_INTERFACE:include/smo>` | `$<INSTALL_INTERFACE:include/smo>` | `unconditional in file` |
| `bench/CMakeLists.txt:38` | `add_custom_target` | `${CMAKE_COMMAND}` | `${CMAKE_COMMAND}` | `unconditional in file` |
| `bench/CMakeLists.txt:38` | `add_custom_target` | `${CMAKE_CURRENT_BINARY_DIR}/tcp_sessions/tcp_sessions_benchmark` | `${CMAKE_CURRENT_BINARY_DIR}/tcp_sessions/tcp_sessions_benchmark` | `unconditional in file` |
| `bench/CMakeLists.txt:38` | `add_custom_target` | `--benchmark_out=${CMAKE_CURRENT_BINARY_DIR}/tcp_sessions.json` | `--benchmark_out=${CMAKE_CURRENT_BINARY_DIR}/tcp_sessions.json` | `unconditional in file` |
| `bench/CMakeLists.txt:38` | `add_custom_target` | `${CMAKE_CURRENT_BINARY_DIR}/udp_targets/udp_targets_benchmark` | `${CMAKE_CURRENT_BINARY_DIR}/udp_targets/udp_targets_benchmark` | `unconditional in file` |
| `bench/CMakeLists.txt:38` | `add_custom_target` | `--benchmark_out=${CMAKE_CURRENT_BINARY_DIR}/udp_targets.json` | `--benchmark_out=${CMAKE_CURRENT_BINARY_DIR}/udp_targets.json` | `unconditional in file` |
| `bench/CMakeLists.txt:38` | `add_custom_target` | `${CMAKE_CURRENT_BINARY_DIR}/gossip_throughput/gossip_benchmark` | `${CMAKE_CURRENT_BINARY_DIR}/gossip_throughput/gossip_benchmark` | `unconditional in file` |
| `bench/CMakeLists.txt:38` | `add_custom_target` | `--benchmark_out=${CMAKE_CURRENT_BINARY_DIR}/gossip.json` | `--benchmark_out=${CMAKE_CURRENT_BINARY_DIR}/gossip.json` | `unconditional in file` |
| `bench/CMakeLists.txt:38` | `add_custom_target` | `${CMAKE_CURRENT_BINARY_DIR}/anti_entropy/anti_entropy_benchmark` | `${CMAKE_CURRENT_BINARY_DIR}/anti_entropy/anti_entropy_benchmark` | `unconditional in file` |
| `bench/CMakeLists.txt:38` | `add_custom_target` | `--benchmark_out=${CMAKE_CURRENT_BINARY_DIR}/anti_entropy.json` | `--benchmark_out=${CMAKE_CURRENT_BINARY_DIR}/anti_entropy.json` | `unconditional in file` |
| `bench/CMakeLists.txt:38` | `add_custom_target` | `${CMAKE_CURRENT_BINARY_DIR}` | `${CMAKE_CURRENT_BINARY_DIR}` | `unconditional in file` |
| `cmake/CPackRpm.cmake:5` | `set` | `${CPACK_PACKAGE_NAME}` | `${CPACK_PACKAGE_NAME}` | `unconditional in file` |
| `cmake/CPackRpm.cmake:6` | `set` | `${CPACK_PACKAGE_VERSION}` | `${CPACK_PACKAGE_VERSION}` | `unconditional in file` |
| `cmake/CPackRpm.cmake:8` | `set` | `${CPACK_PACKAGE_DESCRIPTION_SUMMARY}` | `${CPACK_PACKAGE_DESCRIPTION_SUMMARY}` | `unconditional in file` |
| `cmake/CPackRpm.cmake:11` | `set` | `${CPACK_PACKAGE_VENDOR}` | `${CPACK_PACKAGE_VENDOR}` | `unconditional in file` |
| `cmake/CPackRpm.cmake:12` | `set` | `${CPACK_PACKAGE_HOMEPAGE_URL}` | `${CPACK_PACKAGE_HOMEPAGE_URL}` | `unconditional in file` |
| `cmake/CPackRpm.cmake:15` | `set` | `${CPACK_PACKAGE_NAME}-${CPACK_PACKAGE_VERSION}-${CPACK_RPM_PACKAGE_RELEASE}.${CMAKE_SYSTEM_PROCESSOR}.rpm` | `${CPACK_PACKAGE_NAME}-${CPACK_PACKAGE_VERSION}-${CPACK_RPM_PACKAGE_RELEASE}.${CMAKE_SYSTEM_PROCESSOR}.rpm` | `unconditional in file` |
| `cmake/CPackRpm.cmake:34` | `set` | `${CMAKE_SYSTEM_PROCESSOR}` | `${CMAKE_SYSTEM_PROCESSOR}` | `else() [previous: if(CMAKE_SYSTEM_PROCESSOR STREQUAL x86_64), elseif(CMAKE_SYSTEM_PROCESSOR STREQUAL aarch64)]` |
| `cmake/CPackRpm.cmake:44` | `set` | `${CPACK_PACKAGE_CONTACT}` | `${CPACK_PACKAGE_CONTACT}` | `unconditional in file` |
| `cmake/CompilerOptions.cmake:4` | `target_compile_options` | `${target}` | `${target}` | `function(smo_set_warnings target); if(MSVC) [previous: if(MSVC)]` |
| `cmake/CompilerOptions.cmake:6` | `target_compile_options` | `${target}` | `${target}` | `function(smo_set_warnings target); else() [previous: if(MSVC)]` |
| `cmake/CompilerOptions.cmake:22` | `target_compile_options` | `${target}` | `${target}` | `function(smo_set_optimisation target); if(CMAKE_BUILD_TYPE STREQUAL Release) [previous: if(CMAKE_BUILD_TYPE STREQUAL Release), elseif(CMAKE_BUILD_TYPE STREQUAL RelWithDebInfo)]` |
| `cmake/CompilerOptions.cmake:28` | `target_compile_options` | `${target}` | `${target}` | `function(smo_set_optimisation target); elseif(CMAKE_BUILD_TYPE STREQUAL RelWithDebInfo) [previous: if(CMAKE_BUILD_TYPE STREQUAL Release), elseif(CMAKE_BUILD_TYPE STREQUAL RelWithDebInfo)]` |
| `cmake/CompilerOptions.cmake:30` | `target_compile_options` | `${target}` | `${target}` | `function(smo_set_optimisation target); elseif(CMAKE_BUILD_TYPE STREQUAL Debug) [previous: if(CMAKE_BUILD_TYPE STREQUAL Release), elseif(CMAKE_BUILD_TYPE STREQUAL RelWithDebInfo)]` |
| `cmake/CompilerOptions.cmake:31` | `target_link_options` | `${target}` | `${target}` | `function(smo_set_optimisation target); elseif(CMAKE_BUILD_TYPE STREQUAL Debug) [previous: if(CMAKE_BUILD_TYPE STREQUAL Release), elseif(CMAKE_BUILD_TYPE STREQUAL RelWithDebInfo)]` |
| `cmake/CompilerOptions.cmake:37` | `target_link_libraries` | `${target}` | `${target}` | `function(smo_link_dependencies target)` |
| `cmake/InstallRules.cmake:3` | `install` | `${target}` | `${target}` | `function(smo_install_library target directory)` |
| `cmake/InstallRules.cmake:12` | `install` | `${target}` | `${target}` | `function(smo_install_binary target)` |
| `cmake/SMOConfig.cmake.in:3` | `set_and_check` | `@PACKAGE_CMAKE_INSTALL_INCLUDEDIR@` | `@PACKAGE_CMAKE_INSTALL_INCLUDEDIR@` | `unconditional in file` |
| `cmake/SMOConfig.cmake.in:4` | `set_and_check` | `@PACKAGE_CMAKE_INSTALL_LIBDIR@` | `@PACKAGE_CMAKE_INSTALL_LIBDIR@` | `unconditional in file` |
| `cmake/TestScopes.cmake:5` | `set_property` | `${directory}` | `${directory}` | `function(smo_label_upstream_tests directory)` |
| `cmake/TestScopes.cmake:6` | `get_property` | `${directory}` | `${directory}` | `function(smo_label_upstream_tests directory)` |
| `cmake/TestScopes.cmake:8` | `smo_label_upstream_tests` | `${test_subdirectory}` | `${test_subdirectories}` | `function(smo_label_upstream_tests directory); foreach(test_subdirectory IN LISTS test_subdirectories)` |
| `cmake/dependencies.cmake:84` | `smo_label_upstream_tests` | `${smo_test_source}` | `${smo_test_source}` | `foreach(smo_test_dependency IN LISTS smo_test_dependencies); if(smo_test_populated)` |
| `cmake/TestScopes.cmake:5` via `cmake/dependencies.cmake:84` | `set_property` | `${directory}` | `${smo_test_source}` | `foreach(smo_test_dependency IN LISTS smo_test_dependencies); if(smo_test_populated); function(smo_label_upstream_tests directory)` |
| `cmake/TestScopes.cmake:6` via `cmake/dependencies.cmake:84` | `get_property` | `${directory}` | `${smo_test_source}` | `foreach(smo_test_dependency IN LISTS smo_test_dependencies); if(smo_test_populated); function(smo_label_upstream_tests directory)` |
| `cmake/TestScopes.cmake:8` via `cmake/dependencies.cmake:84` | `smo_label_upstream_tests` | `${test_subdirectory}` | `${test_subdirectories}` | `foreach(smo_test_dependency IN LISTS smo_test_dependencies); if(smo_test_populated); function(smo_label_upstream_tests directory); foreach(test_subdirectory IN LISTS test_subdirectories)` |
| `cmd/smo-node/CMakeLists.txt:14` | `target_compile_definitions` | `SMO_VERSION=\"${PROJECT_VERSION}\")` | `SMO_VERSION=\"${PROJECT_VERSION}\")` | `unconditional in file` |
| `compiler/CMakeLists.txt:2` | `target_include_directories` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler>` | `unconditional in file` |
| `compiler/CMakeLists.txt:2` | `target_include_directories` | `$<INSTALL_INTERFACE:include/smo>` | `$<INSTALL_INTERFACE:include/smo>` | `unconditional in file` |
| `compiler/ast/CMakeLists.txt:5` | `target_sources` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/ast.hpp>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler/ast/ast.hpp>` | `unconditional in file` |
| `compiler/graph/CMakeLists.txt:5` | `target_sources` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/graph.h>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler/graph/graph.h>` | `unconditional in file` |
| `compiler/graph/CMakeLists.txt:5` | `target_sources` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/builder.hpp>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler/graph/builder.hpp>` | `unconditional in file` |
| `compiler/optimizer/CMakeLists.txt:5` | `target_sources` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/optimizer.hpp>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler/optimizer/optimizer.hpp>` | `unconditional in file` |
| `compiler/parser/CMakeLists.txt:5` | `target_sources` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/parser.hpp>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler/parser/parser.hpp>` | `unconditional in file` |
| `compiler/planner/CMakeLists.txt:5` | `target_sources` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/planner.hpp>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler/planner/planner.hpp>` | `unconditional in file` |
| `compiler/smir/CMakeLists.txt:5` | `target_sources` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/smir.hpp>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler/smir/smir.hpp>` | `unconditional in file` |
| `compiler/validator/CMakeLists.txt:6` | `target_sources` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/semantic.hpp>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler/validator/semantic.hpp>` | `unconditional in file` |
| `compiler/validator/CMakeLists.txt:6` | `target_sources` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/final.hpp>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/compiler/validator/final.hpp>` | `unconditional in file` |
| `contract/CMakeLists.txt:2` | `target_include_directories` | `$<BUILD_INTERFACE:${CMAKE_SOURCE_DIR}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__>` | `unconditional in file` |
| `contract/CMakeLists.txt:2` | `target_include_directories` | `$<INSTALL_INTERFACE:include/smo>` | `$<INSTALL_INTERFACE:include/smo>` | `unconditional in file` |
| `core/CMakeLists.txt:5` | `target_include_directories` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/core>` | `unconditional in file` |
| `core/CMakeLists.txt:5` | `target_include_directories` | `$<BUILD_INTERFACE:${CMAKE_SOURCE_DIR}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__>` | `unconditional in file` |
| `core/CMakeLists.txt:5` | `target_include_directories` | `$<INSTALL_INTERFACE:include/smo>` | `$<INSTALL_INTERFACE:include/smo>` | `unconditional in file` |
| `core/acl/CMakeLists.txt:20` | `target_include_directories` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/core/acl>` | `unconditional in file` |
| `core/acl/CMakeLists.txt:20` | `target_include_directories` | `$<INSTALL_INTERFACE:include/smo/acl>` | `$<INSTALL_INTERFACE:include/smo/acl>` | `unconditional in file` |
| `core/federation/CMakeLists.txt:13` | `target_include_directories` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/core/federation>` | `unconditional in file` |
| `core/federation/CMakeLists.txt:13` | `target_include_directories` | `$<INSTALL_INTERFACE:include/smo>` | `$<INSTALL_INTERFACE:include/smo>` | `unconditional in file` |
| `core/observability/CMakeLists.txt:7` | `target_include_directories` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/core/observability>` | `unconditional in file` |
| `core/observability/CMakeLists.txt:7` | `target_include_directories` | `$<INSTALL_INTERFACE:include/smo/observability>` | `$<INSTALL_INTERFACE:include/smo/observability>` | `unconditional in file` |
| `core/runtime/CMakeLists.txt:37` | `target_include_directories` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/core/runtime>` | `unconditional in file` |
| `core/runtime/CMakeLists.txt:37` | `target_include_directories` | `$<INSTALL_INTERFACE:include/smo/runtime>` | `$<INSTALL_INTERFACE:include/smo/runtime>` | `unconditional in file` |
| `core/runtime/engine/CMakeLists.txt:40` | `target_include_directories` | `$<BUILD_INTERFACE:${SMO_RUNTIME_ENGINE_ROOT}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__>` | `foreach(role foundation telemetry runtime_engine listener_bindings)` |
| `core/runtime/engine/CMakeLists.txt:40` | `target_include_directories` | `$<BUILD_INTERFACE:${SMO_RUNTIME_ENGINE_ROOT}/core>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/core>` | `foreach(role foundation telemetry runtime_engine listener_bindings)` |
| `core/runtime/engine/CMakeLists.txt:40` | `target_include_directories` | `$<INSTALL_INTERFACE:${CMAKE_INSTALL_INCLUDEDIR}/smo>` | `$<INSTALL_INTERFACE:${CMAKE_INSTALL_INCLUDEDIR}/smo>` | `foreach(role foundation telemetry runtime_engine listener_bindings)` |
| `core/runtime/engine/CMakeLists.txt:40` | `target_include_directories` | `$<INSTALL_INTERFACE:${CMAKE_INSTALL_INCLUDEDIR}/smo/core>` | `$<INSTALL_INTERFACE:${CMAKE_INSTALL_INCLUDEDIR}/smo/core>` | `foreach(role foundation telemetry runtime_engine listener_bindings)` |
| `core/runtime/engine/CMakeLists.txt:56` | `install` | `${CMAKE_INSTALL_LIBDIR}` | `${CMAKE_INSTALL_LIBDIR}` | `unconditional in file` |
| `core/runtime/engine/CMakeLists.txt:56` | `install` | `${CMAKE_INSTALL_BINDIR}` | `${CMAKE_INSTALL_BINDIR}` | `unconditional in file` |
| `core/runtime/engine/CMakeLists.txt:91` | `install` | `${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `${CMAKE_INSTALL_INCLUDEDIR}/smo/${directory}` | `foreach(header IN LISTS SMO_RUNTIME_ENGINE_PUBLIC_HEADERS)` |
| `core/runtime/engine/CMakeLists.txt:95` | `configure_package_config_file` | `${CMAKE_CURRENT_BINARY_DIR}/SmoRuntimeEngineConfig.cmake` | `${CMAKE_CURRENT_BINARY_DIR}/SmoRuntimeEngineConfig.cmake` | `unconditional in file` |
| `core/runtime/engine/CMakeLists.txt:95` | `configure_package_config_file` | `${CMAKE_INSTALL_LIBDIR}/cmake/SmoRuntimeEngine` | `${CMAKE_INSTALL_LIBDIR}/cmake/SmoRuntimeEngine` | `unconditional in file` |
| `core/runtime/engine/CMakeLists.txt:100` | `write_basic_package_version_file` | `${CMAKE_CURRENT_BINARY_DIR}/SmoRuntimeEngineConfigVersion.cmake` | `${CMAKE_CURRENT_BINARY_DIR}/SmoRuntimeEngineConfigVersion.cmake` | `unconditional in file` |
| `core/runtime/engine/CMakeLists.txt:105` | `install` | `${CMAKE_INSTALL_LIBDIR}/cmake/SmoRuntimeEngine` | `${CMAKE_INSTALL_LIBDIR}/cmake/SmoRuntimeEngine` | `unconditional in file` |
| `core/runtime/engine/CMakeLists.txt:107` | `install` | `${CMAKE_CURRENT_BINARY_DIR}/SmoRuntimeEngineConfig.cmake` | `${CMAKE_CURRENT_BINARY_DIR}/SmoRuntimeEngineConfig.cmake` | `unconditional in file` |
| `core/runtime/engine/CMakeLists.txt:107` | `install` | `${CMAKE_CURRENT_BINARY_DIR}/SmoRuntimeEngineConfigVersion.cmake` | `${CMAKE_CURRENT_BINARY_DIR}/SmoRuntimeEngineConfigVersion.cmake` | `unconditional in file` |
| `core/runtime/engine/CMakeLists.txt:107` | `install` | `${CMAKE_INSTALL_LIBDIR}/cmake/SmoRuntimeEngine` | `${CMAKE_INSTALL_LIBDIR}/cmake/SmoRuntimeEngine` | `unconditional in file` |
| `core/runtime/engine/CMakeLists.txt:112` | `install` | `${CMAKE_INSTALL_DATAROOTDIR}/licenses/SmoRuntimeEngine` | `${CMAKE_INSTALL_DATAROOTDIR}/licenses/SmoRuntimeEngine` | `unconditional in file` |
| `core/runtime/engine/CMakeLists.txt:140` | `add_test` | `${Python3_EXECUTABLE}` | `${Python3_EXECUTABLE}` | `if(SMO_RUNTIME_ENGINE_STANDALONE); if(BUILD_TESTING)` |
| `core/runtime/engine/CMakeLists.txt:140` | `add_test` | `$<TARGET_FILE:smo-runtime-embedding>` | `$<TARGET_FILE:smo-runtime-embedding>` | `if(SMO_RUNTIME_ENGINE_STANDALONE); if(BUILD_TESTING)` |
| `core/transport/portable/CMakeLists.txt:12` | `add_subdirectory` | `${CMAKE_CURRENT_BINARY_DIR}/engine` | `${CMAKE_CURRENT_BINARY_DIR}/engine` | `if(NOT TARGET smo_foundation)` |
| `core/transport/portable/CMakeLists.txt:26` | `target_include_directories` | `$<BUILD_INTERFACE:${SMO_TCP_ROOT}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__>` | `unconditional in file` |
| `core/transport/portable/CMakeLists.txt:26` | `target_include_directories` | `$<BUILD_INTERFACE:${SMO_TCP_ROOT}/core>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/core>` | `unconditional in file` |
| `core/transport/portable/CMakeLists.txt:26` | `target_include_directories` | `$<INSTALL_INTERFACE:include/smo>` | `$<INSTALL_INTERFACE:include/smo>` | `unconditional in file` |
| `core/transport/portable/CMakeLists.txt:51` | `add_test` | `${Python3_EXECUTABLE}` | `${Python3_EXECUTABLE}` | `if(SMO_TCP_STANDALONE AND BUILD_TESTING)` |
| `core/transport/portable/CMakeLists.txt:51` | `add_test` | `$<TARGET_FILE:smo_test_tcp_portability>` | `$<TARGET_FILE:smo_test_tcp_portability>` | `if(SMO_TCP_STANDALONE AND BUILD_TESTING)` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:22` | `message` | `Building for: ${CMAKE_SYSTEM_NAME} (${ARCH})` | `Building for: ${CMAKE_SYSTEM_NAME} (${ARCH})` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:29` | `message` | `OpenSSL found: ${OPENSSL_INCLUDE_DIR}` | `OpenSSL found: ${OPENSSL_INCLUDE_DIR}` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:30` | `message` | `OpenSSL crypto lib: ${OPENSSL_CRYPTO_LIBRARY}` | `OpenSSL crypto lib: ${OPENSSL_CRYPTO_LIBRARY}` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:31` | `message` | `OpenSSL SSL lib: ${OPENSSL_SSL_LIBRARY}` | `OpenSSL SSL lib: ${OPENSSL_SSL_LIBRARY}` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:46` | `set` | `$ENV{LIBOQS_PATH}` | `$ENV{LIBOQS_PATH}` | `if(NOT LIBOQS_LIB OR NOT LIBOQS_INCLUDE); if(DEFINED ENV{LIBOQS_PATH}) [previous: if(DEFINED ENV{LIBOQS_PATH})]` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:48` | `set` | `$ENV{HOME}/liboqs` | `$ENV{HOME}/liboqs` | `if(NOT LIBOQS_LIB OR NOT LIBOQS_INCLUDE); else() [previous: if(DEFINED ENV{LIBOQS_PATH})]` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:51` | `find_library` | `${LIBOQS_SEARCH_PATH}/build/lib` | `${LIBOQS_SEARCH_PATH}/build/lib` | `if(NOT LIBOQS_LIB OR NOT LIBOQS_INCLUDE)` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:54` | `find_path` | `${LIBOQS_SEARCH_PATH}/build/include` | `${LIBOQS_SEARCH_PATH}/build/include` | `if(NOT LIBOQS_LIB OR NOT LIBOQS_INCLUDE)` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:62` | `message` | `LibOQS found: ${LIBOQS_LIB}` | `LibOQS found: ${LIBOQS_LIB}` | `else() [previous: if(NOT LIBOQS_LIB OR NOT LIBOQS_INCLUDE)]` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:63` | `message` | `LibOQS include: ${LIBOQS_INCLUDE}` | `LibOQS include: ${LIBOQS_INCLUDE}` | `else() [previous: if(NOT LIBOQS_LIB OR NOT LIBOQS_INCLUDE)]` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:78` | `message` | `MiniUPnP found: ${MINIUPNP_LIB}` | `MiniUPnP found: ${MINIUPNP_LIB}` | `else() [previous: if(NOT MINIUPNP_LIB OR NOT MINIUPNP_INCLUDE)]` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:85` | `include_directories` | `${OPENSSL_INCLUDE_DIR}` | `${OPENSSL_INCLUDE_DIR}` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:85` | `include_directories` | `${LIBOQS_INCLUDE}` | `${LIBOQS_INCLUDE}` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:85` | `include_directories` | `${MINIUPNP_INCLUDE}` | `${MINIUPNP_INCLUDE}` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:97` | `set` | `${CMAKE_CXX_FLAGS} -Wall -Wextra -Wpedantic` | `${CMAKE_CXX_FLAGS} -Wall -Wextra -Wpedantic -Wall -Wextra -Wpedantic` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:113` | `set` | `${CMAKE_EXE_LINKER_FLAGS} -static-libgcc -static-libstdc++` | `${CMAKE_EXE_LINKER_FLAGS} -static-libgcc -static-libstdc++ -static-libgcc -static-libstdc++` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:133` | `target_link_libraries` | `${LIBOQS_LIB}` | `${LIBOQS_LIB}` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:133` | `target_link_libraries` | `${OPENSSL_CRYPTO_LIBRARY}` | `${OPENSSL_CRYPTO_LIBRARY}` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:133` | `target_link_libraries` | `${OPENSSL_SSL_LIBRARY}` | `${OPENSSL_SSL_LIBRARY}` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:133` | `target_link_libraries` | `${MINIUPNP_LIB}` | `${MINIUPNP_LIB}` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:150` | `message` | `Architecture: ${ARCH}` | `Architecture: ${ARCH}` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:151` | `message` | `Build Type: ${CMAKE_BUILD_TYPE}` | `Build Type: ${CMAKE_BUILD_TYPE}` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:155` | `message` | `  - OpenSSL: ${OPENSSL_INCLUDE_DIR}` | `  - OpenSSL: ${OPENSSL_INCLUDE_DIR}` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:156` | `message` | `  - LibOQS: ${LIBOQS_INCLUDE}` | `  - LibOQS: ${LIBOQS_INCLUDE}` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:158` | `message` | `  - MiniUPnP: ${MINIUPNP_INCLUDE}` | `  - MiniUPnP: ${MINIUPNP_INCLUDE}` | `if(MINIUPNP_INCLUDE) [previous: if(MINIUPNP_INCLUDE)]` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:163` | `message` | `Compiler: ${CMAKE_CXX_COMPILER}` | `Compiler: ${CMAKE_CXX_COMPILER}` | `unconditional in file` |
| `docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt:164` | `message` | `Flags: ${CMAKE_CXX_FLAGS}` | `Flags: ${CMAKE_CXX_FLAGS} -Wall -Wextra -Wpedantic` | `unconditional in file` |
| `protocol/CMakeLists.txt:2` | `target_include_directories` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/protocol>` | `unconditional in file` |
| `protocol/CMakeLists.txt:2` | `target_include_directories` | `$<BUILD_INTERFACE:${CMAKE_SOURCE_DIR}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__>` | `unconditional in file` |
| `protocol/CMakeLists.txt:2` | `target_include_directories` | `$<INSTALL_INTERFACE:include/smo>` | `$<INSTALL_INTERFACE:include/smo>` | `unconditional in file` |
| `providers/blake3_provider/CMakeLists.txt:4` | `target_include_directories` | `$<BUILD_INTERFACE:${CMAKE_SOURCE_DIR}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__>` | `unconditional in file` |
| `providers/blake3_provider/CMakeLists.txt:4` | `target_include_directories` | `$<INSTALL_INTERFACE:include/smo>` | `$<INSTALL_INTERFACE:include/smo>` | `unconditional in file` |
| `sdk/CMakeLists.txt:2` | `target_include_directories` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/sdk>` | `unconditional in file` |
| `sdk/CMakeLists.txt:2` | `target_include_directories` | `$<INSTALL_INTERFACE:include/smo>` | `$<INSTALL_INTERFACE:include/smo>` | `unconditional in file` |
| `storage/CMakeLists.txt:2` | `target_include_directories` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/storage>` | `unconditional in file` |
| `storage/CMakeLists.txt:2` | `target_include_directories` | `$<BUILD_INTERFACE:${CMAKE_SOURCE_DIR}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__>` | `unconditional in file` |
| `storage/CMakeLists.txt:2` | `target_include_directories` | `$<INSTALL_INTERFACE:include/smo>` | `$<INSTALL_INTERFACE:include/smo>` | `unconditional in file` |
| `tests/CMakeLists.txt:34` | `add_test` | `${Python3_EXECUTABLE}` | `${Python3_EXECUTABLE}` | `unconditional in file` |
| `tests/CMakeLists.txt:34` | `add_test` | `$<TARGET_FILE:smo-runtime-embedding>` | `$<TARGET_FILE:smo-runtime-embedding>` | `unconditional in file` |
| `tests/CMakeLists.txt:44` | `add_test` | `${Python3_EXECUTABLE}` | `${Python3_EXECUTABLE}` | `unconditional in file` |
| `tests/CMakeLists.txt:44` | `add_test` | `$<TARGET_FILE:smo_test_tcp_portability>` | `$<TARGET_FILE:smo_test_tcp_portability>` | `unconditional in file` |
| `tests/integration/observability_component/CMakeLists.txt:13` | `add_subdirectory` | `${CMAKE_CURRENT_BINARY_DIR}/engine` | `${CMAKE_CURRENT_BINARY_DIR}/engine` | `if(NOT TARGET smo_telemetry)` |
| `tests/integration/observability_component/CMakeLists.txt:17` | `add_subdirectory` | `${CMAKE_CURRENT_BINARY_DIR}/observability` | `${CMAKE_CURRENT_BINARY_DIR}/observability` | `if(NOT TARGET smo_observability)` |
| `third_party/liboqs/CMakeLists.txt:30` | `target_include_directories` | `$<BUILD_INTERFACE:${liboqs_BINARY_DIR}/include>` | `$<BUILD_INTERFACE:${liboqs_BINARY_DIR}/include>` | `unconditional in file` |
| `third_party/liboqs/CMakeLists.txt:30` | `target_include_directories` | `$<INSTALL_INTERFACE:include>` | `$<INSTALL_INTERFACE:include>` | `unconditional in file` |
| `tooling/platform/CMakeLists.txt:40` | `target_link_libraries` | `${CMAKE_DL_LIBS}` | `${CMAKE_DL_LIBS}` | `unconditional in file` |
| `tooling/platform/CMakeLists.txt:47` | `target_include_directories` | `${SMO_X11_INCLUDE_DIR}` | `${SMO_X11_INCLUDE_DIR}` | `if(CMAKE_SYSTEM_NAME STREQUAL Linux AND SMO_HELPERS_WITH_X11); if(SMO_X11_INCLUDE_DIR) [previous: if(SMO_X11_INCLUDE_DIR)]` |
| `transport/CMakeLists.txt:2` | `target_include_directories` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/transport>` | `unconditional in file` |
| `transport/CMakeLists.txt:2` | `target_include_directories` | `$<INSTALL_INTERFACE:include/smo>` | `$<INSTALL_INTERFACE:include/smo>` | `unconditional in file` |
| `trust/CMakeLists.txt:2` | `target_include_directories` | `$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}>` | `$<BUILD_INTERFACE:/__SMO_ROOT__/trust>` | `unconditional in file` |
| `trust/CMakeLists.txt:2` | `target_include_directories` | `$<INSTALL_INTERFACE:include/smo>` | `$<INSTALL_INTERFACE:include/smo>` | `unconditional in file` |

## Reproducibility

The generator used for this snapshot lives outside the repository at `D:/LIB/smoframework/uml-atlas/build_cmake_map.py`. It reads pinned Git blobs and writes only the three atlas outputs. It performs no configure, download, build, runtime test or remote connection. Validate PlantUML rendering separately; parsing/rendering proves the document format, not build correctness.

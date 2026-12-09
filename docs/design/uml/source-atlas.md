# Source atlas — toàn bộ đường dẫn và C++ syntax

Baseline `667c5c0d98ad5788d226b951abf61a0b30102562`. Tự động trích từ Git tree, không dùng WIP. Xem [UML atlas](../codebase-uml-atlas.md).

**Đây là cấu trúc source, không phải C++ semantic binding, build reachability hoặc runtime call graph đã kiểm chứng.**

| Phạm vi | Số lượng |
| --- | ---: |
| trackedPaths | 972 |
| currentCppInputs | 504 |
| includeDirectives | 3408 |
| includeCandidates | 1374 |
| namedTypeDefinitions | 833 |
| functionDefinitions | 4114 |
| filesWithParseErrors | 46 |

Mọi tracked path có đúng một record trong `source-atlas.json`, gồm archive/vendor/test/docs.
Archive chỉ inventory; vendor có literal includes, không dựng class-body UML. Class/function AST của project/test có parse errors riêng; không đánh đồng parse với compile.
Include chỉ resolve candidate ở source-relative hoặc repo-root; include-dir/genexpr/macro/conditional chưa resolve được nằm trong JSON, không đoán bằng basename.

[Package include diagram](/diagrams/uml/source-packages.svg) · [PlantUML source](./source-packages.puml)

## Mục lục module

| Thư mục source | File C/C++ | Named types |
| --- | ---: | ---: |
| `acl` | 1 | 2 |
| `acl/presets` | 1 | 0 |
| `bench` | 1 | 0 |
| `bench/anti_entropy` | 1 | 3 |
| `bench/gossip_throughput` | 1 | 0 |
| `bench/tcp_sessions` | 1 | 0 |
| `bench/udp_targets` | 1 | 0 |
| `cmd/smo` | 2 | 0 |
| `cmd/smo-admin` | 1 | 0 |
| `cmd/smo-cli` | 7 | 16 |
| `cmd/smo-debug` | 1 | 0 |
| `cmd/smo-node` | 1 | 0 |
| `compiler` | 3 | 3 |
| `compiler/ast` | 2 | 3 |
| `compiler/graph` | 3 | 3 |
| `compiler/optimizer` | 2 | 1 |
| `compiler/parser` | 2 | 1 |
| `compiler/planner` | 2 | 2 |
| `compiler/smir` | 2 | 6 |
| `compiler/validator` | 4 | 3 |
| `contract/factory` | 2 | 1 |
| `contract/kernel` | 2 | 7 |
| `contract/registry` | 4 | 1 |
| `core` | 1 | 1 |
| `core/acl` | 2 | 10 |
| `core/authority` | 8 | 20 |
| `core/bootstrap` | 11 | 10 |
| `core/capability` | 1 | 1 |
| `core/cbor` | 2 | 8 |
| `core/certificate` | 2 | 5 |
| `core/consensus` | 2 | 7 |
| `core/contract` | 17 | 100 |
| `core/crypto` | 36 | 29 |
| `core/discovery` | 8 | 24 |
| `core/enroll` | 4 | 5 |
| `core/errors` | 3 | 12 |
| `core/federation` | 8 | 26 |
| `core/fsm` | 4 | 8 |
| `core/genesis` | 12 | 32 |
| `core/governance` | 2 | 14 |
| `core/identity` | 2 | 4 |
| `core/intent` | 1 | 2 |
| `core/join` | 4 | 10 |
| `core/mesh` | 6 | 12 |
| `core/network` | 56 | 63 |
| `core/observability` | 6 | 8 |
| `core/opcode` | 3 | 5 |
| `core/recovery` | 2 | 4 |
| `core/runtime` | 96 | 182 |
| `core/select` | 4 | 11 |
| `core/session` | 11 | 17 |
| `core/state` | 1 | 2 |
| `core/storage` | 12 | 16 |
| `core/transport` | 10 | 15 |
| `core/trust` | 4 | 10 |
| `examples` | 1 | 1 |
| `protocol/encryption` | 2 | 2 |
| `protocol/packet` | 6 | 3 |
| `protocol/replay` | 2 | 3 |
| `protocol/schema` | 2 | 2 |
| `protocol/signing` | 2 | 3 |
| `providers/blake3_provider` | 2 | 1 |
| `providers/suite1_classical` | 2 | 0 |
| `providers/suite2_modern` | 2 | 0 |
| `providers/suite3_purepqc` | 2 | 0 |
| `runtime/fsm` | 1 | 2 |
| `runtime/workerpool` | 2 | 2 |
| `sdk/client` | 1 | 1 |
| `sdk/plugin` | 1 | 2 |
| `storage` | 1 | 1 |
| `storage/audit_store` | 2 | 2 |
| `storage/dag_store` | 2 | 2 |
| `storage/node_store` | 2 | 3 |
| `storage/policy_store` | 2 | 2 |
| `storage/session_store` | 2 | 1 |
| `storage/trust_store` | 2 | 2 |
| `tests` | 45 | 47 |
| `tests/integration/observability_component` | 1 | 0 |
| `tests/integration/runtime_package_consumer` | 1 | 1 |
| `third_party/blake3` | 10 | 0 |
| `third_party/monocypher` | 2 | 0 |
| `third_party/sqlite3` | 3 | 0 |
| `tooling` | 1 | 0 |
| `tooling/platform` | 5 | 17 |
| `transport` | 1 | 2 |
| `transport/framing` | 2 | 1 |
| `transport/serialization` | 1 | 0 |
| `transport/tcp` | 2 | 3 |
| `trust` | 1 | 2 |

## Toàn bộ sơ đồ source/file và class syntax

| Module | Loại | SVG | PlantUML |
| --- | --- | --- | --- |
| `acl` | file/include | [source-files-acl-01](/diagrams/uml/source-files-acl-01.svg) | [source](./source-files-acl-01.puml) |
| `acl` | class syntax | [source-types-acl-01](/diagrams/uml/source-types-acl-01.svg) | [source](./source-types-acl-01.puml) |
| `acl/presets` | file/include | [source-files-acl-presets-01](/diagrams/uml/source-files-acl-presets-01.svg) | [source](./source-files-acl-presets-01.puml) |
| `bench` | file/include | [source-files-bench-01](/diagrams/uml/source-files-bench-01.svg) | [source](./source-files-bench-01.puml) |
| `bench/anti_entropy` | file/include | [source-files-bench-anti-entropy-01](/diagrams/uml/source-files-bench-anti-entropy-01.svg) | [source](./source-files-bench-anti-entropy-01.puml) |
| `bench/anti_entropy` | class syntax | [source-types-bench-anti-entropy-01](/diagrams/uml/source-types-bench-anti-entropy-01.svg) | [source](./source-types-bench-anti-entropy-01.puml) |
| `bench/gossip_throughput` | file/include | [source-files-bench-gossip-throughput-01](/diagrams/uml/source-files-bench-gossip-throughput-01.svg) | [source](./source-files-bench-gossip-throughput-01.puml) |
| `bench/tcp_sessions` | file/include | [source-files-bench-tcp-sessions-01](/diagrams/uml/source-files-bench-tcp-sessions-01.svg) | [source](./source-files-bench-tcp-sessions-01.puml) |
| `bench/udp_targets` | file/include | [source-files-bench-udp-targets-01](/diagrams/uml/source-files-bench-udp-targets-01.svg) | [source](./source-files-bench-udp-targets-01.puml) |
| `cmd/smo` | file/include | [source-files-cmd-smo-01](/diagrams/uml/source-files-cmd-smo-01.svg) | [source](./source-files-cmd-smo-01.puml) |
| `cmd/smo-admin` | file/include | [source-files-cmd-smo-admin-01](/diagrams/uml/source-files-cmd-smo-admin-01.svg) | [source](./source-files-cmd-smo-admin-01.puml) |
| `cmd/smo-cli` | file/include | [source-files-cmd-smo-cli-01](/diagrams/uml/source-files-cmd-smo-cli-01.svg) | [source](./source-files-cmd-smo-cli-01.puml) |
| `cmd/smo-cli` | class syntax | [source-types-cmd-smo-cli-01](/diagrams/uml/source-types-cmd-smo-cli-01.svg) | [source](./source-types-cmd-smo-cli-01.puml) |
| `cmd/smo-cli` | class syntax | [source-types-cmd-smo-cli-02](/diagrams/uml/source-types-cmd-smo-cli-02.svg) | [source](./source-types-cmd-smo-cli-02.puml) |
| `cmd/smo-cli` | class syntax | [source-types-cmd-smo-cli-03](/diagrams/uml/source-types-cmd-smo-cli-03.svg) | [source](./source-types-cmd-smo-cli-03.puml) |
| `cmd/smo-debug` | file/include | [source-files-cmd-smo-debug-01](/diagrams/uml/source-files-cmd-smo-debug-01.svg) | [source](./source-files-cmd-smo-debug-01.puml) |
| `cmd/smo-node` | file/include | [source-files-cmd-smo-node-01](/diagrams/uml/source-files-cmd-smo-node-01.svg) | [source](./source-files-cmd-smo-node-01.puml) |
| `compiler` | file/include | [source-files-compiler-01](/diagrams/uml/source-files-compiler-01.svg) | [source](./source-files-compiler-01.puml) |
| `compiler` | class syntax | [source-types-compiler-01](/diagrams/uml/source-types-compiler-01.svg) | [source](./source-types-compiler-01.puml) |
| `compiler/ast` | file/include | [source-files-compiler-ast-01](/diagrams/uml/source-files-compiler-ast-01.svg) | [source](./source-files-compiler-ast-01.puml) |
| `compiler/ast` | class syntax | [source-types-compiler-ast-01](/diagrams/uml/source-types-compiler-ast-01.svg) | [source](./source-types-compiler-ast-01.puml) |
| `compiler/graph` | file/include | [source-files-compiler-graph-01](/diagrams/uml/source-files-compiler-graph-01.svg) | [source](./source-files-compiler-graph-01.puml) |
| `compiler/graph` | class syntax | [source-types-compiler-graph-01](/diagrams/uml/source-types-compiler-graph-01.svg) | [source](./source-types-compiler-graph-01.puml) |
| `compiler/optimizer` | file/include | [source-files-compiler-optimizer-01](/diagrams/uml/source-files-compiler-optimizer-01.svg) | [source](./source-files-compiler-optimizer-01.puml) |
| `compiler/optimizer` | class syntax | [source-types-compiler-optimizer-01](/diagrams/uml/source-types-compiler-optimizer-01.svg) | [source](./source-types-compiler-optimizer-01.puml) |
| `compiler/parser` | file/include | [source-files-compiler-parser-01](/diagrams/uml/source-files-compiler-parser-01.svg) | [source](./source-files-compiler-parser-01.puml) |
| `compiler/parser` | class syntax | [source-types-compiler-parser-01](/diagrams/uml/source-types-compiler-parser-01.svg) | [source](./source-types-compiler-parser-01.puml) |
| `compiler/planner` | file/include | [source-files-compiler-planner-01](/diagrams/uml/source-files-compiler-planner-01.svg) | [source](./source-files-compiler-planner-01.puml) |
| `compiler/planner` | class syntax | [source-types-compiler-planner-01](/diagrams/uml/source-types-compiler-planner-01.svg) | [source](./source-types-compiler-planner-01.puml) |
| `compiler/smir` | file/include | [source-files-compiler-smir-01](/diagrams/uml/source-files-compiler-smir-01.svg) | [source](./source-files-compiler-smir-01.puml) |
| `compiler/smir` | class syntax | [source-types-compiler-smir-01](/diagrams/uml/source-types-compiler-smir-01.svg) | [source](./source-types-compiler-smir-01.puml) |
| `compiler/validator` | file/include | [source-files-compiler-validator-01](/diagrams/uml/source-files-compiler-validator-01.svg) | [source](./source-files-compiler-validator-01.puml) |
| `compiler/validator` | class syntax | [source-types-compiler-validator-01](/diagrams/uml/source-types-compiler-validator-01.svg) | [source](./source-types-compiler-validator-01.puml) |
| `contract/factory` | file/include | [source-files-contract-factory-01](/diagrams/uml/source-files-contract-factory-01.svg) | [source](./source-files-contract-factory-01.puml) |
| `contract/factory` | class syntax | [source-types-contract-factory-01](/diagrams/uml/source-types-contract-factory-01.svg) | [source](./source-types-contract-factory-01.puml) |
| `contract/kernel` | file/include | [source-files-contract-kernel-01](/diagrams/uml/source-files-contract-kernel-01.svg) | [source](./source-files-contract-kernel-01.puml) |
| `contract/kernel` | class syntax | [source-types-contract-kernel-01](/diagrams/uml/source-types-contract-kernel-01.svg) | [source](./source-types-contract-kernel-01.puml) |
| `contract/kernel` | class syntax | [source-types-contract-kernel-02](/diagrams/uml/source-types-contract-kernel-02.svg) | [source](./source-types-contract-kernel-02.puml) |
| `contract/registry` | file/include | [source-files-contract-registry-01](/diagrams/uml/source-files-contract-registry-01.svg) | [source](./source-files-contract-registry-01.puml) |
| `contract/registry` | class syntax | [source-types-contract-registry-01](/diagrams/uml/source-types-contract-registry-01.svg) | [source](./source-types-contract-registry-01.puml) |
| `core` | file/include | [source-files-core-01](/diagrams/uml/source-files-core-01.svg) | [source](./source-files-core-01.puml) |
| `core` | class syntax | [source-types-core-01](/diagrams/uml/source-types-core-01.svg) | [source](./source-types-core-01.puml) |
| `core/acl` | file/include | [source-files-core-acl-01](/diagrams/uml/source-files-core-acl-01.svg) | [source](./source-files-core-acl-01.puml) |
| `core/acl` | class syntax | [source-types-core-acl-01](/diagrams/uml/source-types-core-acl-01.svg) | [source](./source-types-core-acl-01.puml) |
| `core/acl` | class syntax | [source-types-core-acl-02](/diagrams/uml/source-types-core-acl-02.svg) | [source](./source-types-core-acl-02.puml) |
| `core/authority` | file/include | [source-files-core-authority-01](/diagrams/uml/source-files-core-authority-01.svg) | [source](./source-files-core-authority-01.puml) |
| `core/authority` | class syntax | [source-types-core-authority-01](/diagrams/uml/source-types-core-authority-01.svg) | [source](./source-types-core-authority-01.puml) |
| `core/authority` | class syntax | [source-types-core-authority-02](/diagrams/uml/source-types-core-authority-02.svg) | [source](./source-types-core-authority-02.puml) |
| `core/authority` | class syntax | [source-types-core-authority-03](/diagrams/uml/source-types-core-authority-03.svg) | [source](./source-types-core-authority-03.puml) |
| `core/authority` | class syntax | [source-types-core-authority-04](/diagrams/uml/source-types-core-authority-04.svg) | [source](./source-types-core-authority-04.puml) |
| `core/bootstrap` | file/include | [source-files-core-bootstrap-01](/diagrams/uml/source-files-core-bootstrap-01.svg) | [source](./source-files-core-bootstrap-01.puml) |
| `core/bootstrap` | class syntax | [source-types-core-bootstrap-01](/diagrams/uml/source-types-core-bootstrap-01.svg) | [source](./source-types-core-bootstrap-01.puml) |
| `core/bootstrap` | class syntax | [source-types-core-bootstrap-02](/diagrams/uml/source-types-core-bootstrap-02.svg) | [source](./source-types-core-bootstrap-02.puml) |
| `core/capability` | file/include | [source-files-core-capability-01](/diagrams/uml/source-files-core-capability-01.svg) | [source](./source-files-core-capability-01.puml) |
| `core/capability` | class syntax | [source-types-core-capability-01](/diagrams/uml/source-types-core-capability-01.svg) | [source](./source-types-core-capability-01.puml) |
| `core/cbor` | file/include | [source-files-core-cbor-01](/diagrams/uml/source-files-core-cbor-01.svg) | [source](./source-files-core-cbor-01.puml) |
| `core/cbor` | class syntax | [source-types-core-cbor-01](/diagrams/uml/source-types-core-cbor-01.svg) | [source](./source-types-core-cbor-01.puml) |
| `core/cbor` | class syntax | [source-types-core-cbor-02](/diagrams/uml/source-types-core-cbor-02.svg) | [source](./source-types-core-cbor-02.puml) |
| `core/certificate` | file/include | [source-files-core-certificate-01](/diagrams/uml/source-files-core-certificate-01.svg) | [source](./source-files-core-certificate-01.puml) |
| `core/certificate` | class syntax | [source-types-core-certificate-01](/diagrams/uml/source-types-core-certificate-01.svg) | [source](./source-types-core-certificate-01.puml) |
| `core/consensus` | file/include | [source-files-core-consensus-01](/diagrams/uml/source-files-core-consensus-01.svg) | [source](./source-files-core-consensus-01.puml) |
| `core/consensus` | class syntax | [source-types-core-consensus-01](/diagrams/uml/source-types-core-consensus-01.svg) | [source](./source-types-core-consensus-01.puml) |
| `core/consensus` | class syntax | [source-types-core-consensus-02](/diagrams/uml/source-types-core-consensus-02.svg) | [source](./source-types-core-consensus-02.puml) |
| `core/contract` | file/include | [source-files-core-contract-01](/diagrams/uml/source-files-core-contract-01.svg) | [source](./source-files-core-contract-01.puml) |
| `core/contract` | class syntax | [source-types-core-contract-01](/diagrams/uml/source-types-core-contract-01.svg) | [source](./source-types-core-contract-01.puml) |
| `core/contract` | class syntax | [source-types-core-contract-02](/diagrams/uml/source-types-core-contract-02.svg) | [source](./source-types-core-contract-02.puml) |
| `core/contract` | class syntax | [source-types-core-contract-03](/diagrams/uml/source-types-core-contract-03.svg) | [source](./source-types-core-contract-03.puml) |
| `core/contract` | class syntax | [source-types-core-contract-04](/diagrams/uml/source-types-core-contract-04.svg) | [source](./source-types-core-contract-04.puml) |
| `core/contract` | class syntax | [source-types-core-contract-05](/diagrams/uml/source-types-core-contract-05.svg) | [source](./source-types-core-contract-05.puml) |
| `core/contract` | class syntax | [source-types-core-contract-06](/diagrams/uml/source-types-core-contract-06.svg) | [source](./source-types-core-contract-06.puml) |
| `core/contract` | class syntax | [source-types-core-contract-07](/diagrams/uml/source-types-core-contract-07.svg) | [source](./source-types-core-contract-07.puml) |
| `core/contract` | class syntax | [source-types-core-contract-08](/diagrams/uml/source-types-core-contract-08.svg) | [source](./source-types-core-contract-08.puml) |
| `core/contract` | class syntax | [source-types-core-contract-09](/diagrams/uml/source-types-core-contract-09.svg) | [source](./source-types-core-contract-09.puml) |
| `core/contract` | class syntax | [source-types-core-contract-10](/diagrams/uml/source-types-core-contract-10.svg) | [source](./source-types-core-contract-10.puml) |
| `core/contract` | class syntax | [source-types-core-contract-11](/diagrams/uml/source-types-core-contract-11.svg) | [source](./source-types-core-contract-11.puml) |
| `core/contract` | class syntax | [source-types-core-contract-12](/diagrams/uml/source-types-core-contract-12.svg) | [source](./source-types-core-contract-12.puml) |
| `core/contract` | class syntax | [source-types-core-contract-13](/diagrams/uml/source-types-core-contract-13.svg) | [source](./source-types-core-contract-13.puml) |
| `core/contract` | class syntax | [source-types-core-contract-14](/diagrams/uml/source-types-core-contract-14.svg) | [source](./source-types-core-contract-14.puml) |
| `core/contract` | class syntax | [source-types-core-contract-15](/diagrams/uml/source-types-core-contract-15.svg) | [source](./source-types-core-contract-15.puml) |
| `core/contract` | class syntax | [source-types-core-contract-16](/diagrams/uml/source-types-core-contract-16.svg) | [source](./source-types-core-contract-16.puml) |
| `core/contract` | class syntax | [source-types-core-contract-17](/diagrams/uml/source-types-core-contract-17.svg) | [source](./source-types-core-contract-17.puml) |
| `core/crypto` | file/include | [source-files-core-crypto-01](/diagrams/uml/source-files-core-crypto-01.svg) | [source](./source-files-core-crypto-01.puml) |
| `core/crypto` | file/include | [source-files-core-crypto-02](/diagrams/uml/source-files-core-crypto-02.svg) | [source](./source-files-core-crypto-02.puml) |
| `core/crypto` | class syntax | [source-types-core-crypto-01](/diagrams/uml/source-types-core-crypto-01.svg) | [source](./source-types-core-crypto-01.puml) |
| `core/crypto` | class syntax | [source-types-core-crypto-02](/diagrams/uml/source-types-core-crypto-02.svg) | [source](./source-types-core-crypto-02.puml) |
| `core/crypto` | class syntax | [source-types-core-crypto-03](/diagrams/uml/source-types-core-crypto-03.svg) | [source](./source-types-core-crypto-03.puml) |
| `core/crypto` | class syntax | [source-types-core-crypto-04](/diagrams/uml/source-types-core-crypto-04.svg) | [source](./source-types-core-crypto-04.puml) |
| `core/crypto` | class syntax | [source-types-core-crypto-05](/diagrams/uml/source-types-core-crypto-05.svg) | [source](./source-types-core-crypto-05.puml) |
| `core/discovery` | file/include | [source-files-core-discovery-01](/diagrams/uml/source-files-core-discovery-01.svg) | [source](./source-files-core-discovery-01.puml) |
| `core/discovery` | class syntax | [source-types-core-discovery-01](/diagrams/uml/source-types-core-discovery-01.svg) | [source](./source-types-core-discovery-01.puml) |
| `core/discovery` | class syntax | [source-types-core-discovery-02](/diagrams/uml/source-types-core-discovery-02.svg) | [source](./source-types-core-discovery-02.puml) |
| `core/discovery` | class syntax | [source-types-core-discovery-03](/diagrams/uml/source-types-core-discovery-03.svg) | [source](./source-types-core-discovery-03.puml) |
| `core/discovery` | class syntax | [source-types-core-discovery-04](/diagrams/uml/source-types-core-discovery-04.svg) | [source](./source-types-core-discovery-04.puml) |
| `core/enroll` | file/include | [source-files-core-enroll-01](/diagrams/uml/source-files-core-enroll-01.svg) | [source](./source-files-core-enroll-01.puml) |
| `core/enroll` | class syntax | [source-types-core-enroll-01](/diagrams/uml/source-types-core-enroll-01.svg) | [source](./source-types-core-enroll-01.puml) |
| `core/errors` | file/include | [source-files-core-errors-01](/diagrams/uml/source-files-core-errors-01.svg) | [source](./source-files-core-errors-01.puml) |
| `core/errors` | class syntax | [source-types-core-errors-01](/diagrams/uml/source-types-core-errors-01.svg) | [source](./source-types-core-errors-01.puml) |
| `core/errors` | class syntax | [source-types-core-errors-02](/diagrams/uml/source-types-core-errors-02.svg) | [source](./source-types-core-errors-02.puml) |
| `core/federation` | file/include | [source-files-core-federation-01](/diagrams/uml/source-files-core-federation-01.svg) | [source](./source-files-core-federation-01.puml) |
| `core/federation` | class syntax | [source-types-core-federation-01](/diagrams/uml/source-types-core-federation-01.svg) | [source](./source-types-core-federation-01.puml) |
| `core/federation` | class syntax | [source-types-core-federation-02](/diagrams/uml/source-types-core-federation-02.svg) | [source](./source-types-core-federation-02.puml) |
| `core/federation` | class syntax | [source-types-core-federation-03](/diagrams/uml/source-types-core-federation-03.svg) | [source](./source-types-core-federation-03.puml) |
| `core/federation` | class syntax | [source-types-core-federation-04](/diagrams/uml/source-types-core-federation-04.svg) | [source](./source-types-core-federation-04.puml) |
| `core/federation` | class syntax | [source-types-core-federation-05](/diagrams/uml/source-types-core-federation-05.svg) | [source](./source-types-core-federation-05.puml) |
| `core/fsm` | file/include | [source-files-core-fsm-01](/diagrams/uml/source-files-core-fsm-01.svg) | [source](./source-files-core-fsm-01.puml) |
| `core/fsm` | class syntax | [source-types-core-fsm-01](/diagrams/uml/source-types-core-fsm-01.svg) | [source](./source-types-core-fsm-01.puml) |
| `core/fsm` | class syntax | [source-types-core-fsm-02](/diagrams/uml/source-types-core-fsm-02.svg) | [source](./source-types-core-fsm-02.puml) |
| `core/genesis` | file/include | [source-files-core-genesis-01](/diagrams/uml/source-files-core-genesis-01.svg) | [source](./source-files-core-genesis-01.puml) |
| `core/genesis` | class syntax | [source-types-core-genesis-01](/diagrams/uml/source-types-core-genesis-01.svg) | [source](./source-types-core-genesis-01.puml) |
| `core/genesis` | class syntax | [source-types-core-genesis-02](/diagrams/uml/source-types-core-genesis-02.svg) | [source](./source-types-core-genesis-02.puml) |
| `core/genesis` | class syntax | [source-types-core-genesis-03](/diagrams/uml/source-types-core-genesis-03.svg) | [source](./source-types-core-genesis-03.puml) |
| `core/genesis` | class syntax | [source-types-core-genesis-04](/diagrams/uml/source-types-core-genesis-04.svg) | [source](./source-types-core-genesis-04.puml) |
| `core/genesis` | class syntax | [source-types-core-genesis-05](/diagrams/uml/source-types-core-genesis-05.svg) | [source](./source-types-core-genesis-05.puml) |
| `core/genesis` | class syntax | [source-types-core-genesis-06](/diagrams/uml/source-types-core-genesis-06.svg) | [source](./source-types-core-genesis-06.puml) |
| `core/governance` | file/include | [source-files-core-governance-01](/diagrams/uml/source-files-core-governance-01.svg) | [source](./source-files-core-governance-01.puml) |
| `core/governance` | class syntax | [source-types-core-governance-01](/diagrams/uml/source-types-core-governance-01.svg) | [source](./source-types-core-governance-01.puml) |
| `core/governance` | class syntax | [source-types-core-governance-02](/diagrams/uml/source-types-core-governance-02.svg) | [source](./source-types-core-governance-02.puml) |
| `core/governance` | class syntax | [source-types-core-governance-03](/diagrams/uml/source-types-core-governance-03.svg) | [source](./source-types-core-governance-03.puml) |
| `core/identity` | file/include | [source-files-core-identity-01](/diagrams/uml/source-files-core-identity-01.svg) | [source](./source-files-core-identity-01.puml) |
| `core/identity` | class syntax | [source-types-core-identity-01](/diagrams/uml/source-types-core-identity-01.svg) | [source](./source-types-core-identity-01.puml) |
| `core/intent` | file/include | [source-files-core-intent-01](/diagrams/uml/source-files-core-intent-01.svg) | [source](./source-files-core-intent-01.puml) |
| `core/intent` | class syntax | [source-types-core-intent-01](/diagrams/uml/source-types-core-intent-01.svg) | [source](./source-types-core-intent-01.puml) |
| `core/join` | file/include | [source-files-core-join-01](/diagrams/uml/source-files-core-join-01.svg) | [source](./source-files-core-join-01.puml) |
| `core/join` | class syntax | [source-types-core-join-01](/diagrams/uml/source-types-core-join-01.svg) | [source](./source-types-core-join-01.puml) |
| `core/join` | class syntax | [source-types-core-join-02](/diagrams/uml/source-types-core-join-02.svg) | [source](./source-types-core-join-02.puml) |
| `core/mesh` | file/include | [source-files-core-mesh-01](/diagrams/uml/source-files-core-mesh-01.svg) | [source](./source-files-core-mesh-01.puml) |
| `core/mesh` | class syntax | [source-types-core-mesh-01](/diagrams/uml/source-types-core-mesh-01.svg) | [source](./source-types-core-mesh-01.puml) |
| `core/mesh` | class syntax | [source-types-core-mesh-02](/diagrams/uml/source-types-core-mesh-02.svg) | [source](./source-types-core-mesh-02.puml) |
| `core/network` | file/include | [source-files-core-network-01](/diagrams/uml/source-files-core-network-01.svg) | [source](./source-files-core-network-01.puml) |
| `core/network` | file/include | [source-files-core-network-02](/diagrams/uml/source-files-core-network-02.svg) | [source](./source-files-core-network-02.puml) |
| `core/network` | file/include | [source-files-core-network-03](/diagrams/uml/source-files-core-network-03.svg) | [source](./source-files-core-network-03.puml) |
| `core/network` | file/include | [source-files-core-network-04](/diagrams/uml/source-files-core-network-04.svg) | [source](./source-files-core-network-04.puml) |
| `core/network` | class syntax | [source-types-core-network-01](/diagrams/uml/source-types-core-network-01.svg) | [source](./source-types-core-network-01.puml) |
| `core/network` | class syntax | [source-types-core-network-02](/diagrams/uml/source-types-core-network-02.svg) | [source](./source-types-core-network-02.puml) |
| `core/network` | class syntax | [source-types-core-network-03](/diagrams/uml/source-types-core-network-03.svg) | [source](./source-types-core-network-03.puml) |
| `core/network` | class syntax | [source-types-core-network-04](/diagrams/uml/source-types-core-network-04.svg) | [source](./source-types-core-network-04.puml) |
| `core/network` | class syntax | [source-types-core-network-05](/diagrams/uml/source-types-core-network-05.svg) | [source](./source-types-core-network-05.puml) |
| `core/network` | class syntax | [source-types-core-network-06](/diagrams/uml/source-types-core-network-06.svg) | [source](./source-types-core-network-06.puml) |
| `core/network` | class syntax | [source-types-core-network-07](/diagrams/uml/source-types-core-network-07.svg) | [source](./source-types-core-network-07.puml) |
| `core/network` | class syntax | [source-types-core-network-08](/diagrams/uml/source-types-core-network-08.svg) | [source](./source-types-core-network-08.puml) |
| `core/network` | class syntax | [source-types-core-network-09](/diagrams/uml/source-types-core-network-09.svg) | [source](./source-types-core-network-09.puml) |
| `core/network` | class syntax | [source-types-core-network-10](/diagrams/uml/source-types-core-network-10.svg) | [source](./source-types-core-network-10.puml) |
| `core/network` | class syntax | [source-types-core-network-11](/diagrams/uml/source-types-core-network-11.svg) | [source](./source-types-core-network-11.puml) |
| `core/observability` | file/include | [source-files-core-observability-01](/diagrams/uml/source-files-core-observability-01.svg) | [source](./source-files-core-observability-01.puml) |
| `core/observability` | class syntax | [source-types-core-observability-01](/diagrams/uml/source-types-core-observability-01.svg) | [source](./source-types-core-observability-01.puml) |
| `core/observability` | class syntax | [source-types-core-observability-02](/diagrams/uml/source-types-core-observability-02.svg) | [source](./source-types-core-observability-02.puml) |
| `core/opcode` | file/include | [source-files-core-opcode-01](/diagrams/uml/source-files-core-opcode-01.svg) | [source](./source-files-core-opcode-01.puml) |
| `core/opcode` | class syntax | [source-types-core-opcode-01](/diagrams/uml/source-types-core-opcode-01.svg) | [source](./source-types-core-opcode-01.puml) |
| `core/recovery` | file/include | [source-files-core-recovery-01](/diagrams/uml/source-files-core-recovery-01.svg) | [source](./source-files-core-recovery-01.puml) |
| `core/recovery` | class syntax | [source-types-core-recovery-01](/diagrams/uml/source-types-core-recovery-01.svg) | [source](./source-types-core-recovery-01.puml) |
| `core/runtime` | file/include | [source-files-core-runtime-01](/diagrams/uml/source-files-core-runtime-01.svg) | [source](./source-files-core-runtime-01.puml) |
| `core/runtime` | file/include | [source-files-core-runtime-02](/diagrams/uml/source-files-core-runtime-02.svg) | [source](./source-files-core-runtime-02.puml) |
| `core/runtime` | file/include | [source-files-core-runtime-03](/diagrams/uml/source-files-core-runtime-03.svg) | [source](./source-files-core-runtime-03.puml) |
| `core/runtime` | file/include | [source-files-core-runtime-04](/diagrams/uml/source-files-core-runtime-04.svg) | [source](./source-files-core-runtime-04.puml) |
| `core/runtime` | file/include | [source-files-core-runtime-05](/diagrams/uml/source-files-core-runtime-05.svg) | [source](./source-files-core-runtime-05.puml) |
| `core/runtime` | file/include | [source-files-core-runtime-06](/diagrams/uml/source-files-core-runtime-06.svg) | [source](./source-files-core-runtime-06.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-01](/diagrams/uml/source-types-core-runtime-01.svg) | [source](./source-types-core-runtime-01.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-02](/diagrams/uml/source-types-core-runtime-02.svg) | [source](./source-types-core-runtime-02.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-03](/diagrams/uml/source-types-core-runtime-03.svg) | [source](./source-types-core-runtime-03.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-04](/diagrams/uml/source-types-core-runtime-04.svg) | [source](./source-types-core-runtime-04.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-05](/diagrams/uml/source-types-core-runtime-05.svg) | [source](./source-types-core-runtime-05.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-06](/diagrams/uml/source-types-core-runtime-06.svg) | [source](./source-types-core-runtime-06.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-07](/diagrams/uml/source-types-core-runtime-07.svg) | [source](./source-types-core-runtime-07.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-08](/diagrams/uml/source-types-core-runtime-08.svg) | [source](./source-types-core-runtime-08.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-09](/diagrams/uml/source-types-core-runtime-09.svg) | [source](./source-types-core-runtime-09.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-10](/diagrams/uml/source-types-core-runtime-10.svg) | [source](./source-types-core-runtime-10.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-11](/diagrams/uml/source-types-core-runtime-11.svg) | [source](./source-types-core-runtime-11.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-12](/diagrams/uml/source-types-core-runtime-12.svg) | [source](./source-types-core-runtime-12.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-13](/diagrams/uml/source-types-core-runtime-13.svg) | [source](./source-types-core-runtime-13.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-14](/diagrams/uml/source-types-core-runtime-14.svg) | [source](./source-types-core-runtime-14.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-15](/diagrams/uml/source-types-core-runtime-15.svg) | [source](./source-types-core-runtime-15.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-16](/diagrams/uml/source-types-core-runtime-16.svg) | [source](./source-types-core-runtime-16.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-17](/diagrams/uml/source-types-core-runtime-17.svg) | [source](./source-types-core-runtime-17.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-18](/diagrams/uml/source-types-core-runtime-18.svg) | [source](./source-types-core-runtime-18.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-19](/diagrams/uml/source-types-core-runtime-19.svg) | [source](./source-types-core-runtime-19.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-20](/diagrams/uml/source-types-core-runtime-20.svg) | [source](./source-types-core-runtime-20.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-21](/diagrams/uml/source-types-core-runtime-21.svg) | [source](./source-types-core-runtime-21.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-22](/diagrams/uml/source-types-core-runtime-22.svg) | [source](./source-types-core-runtime-22.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-23](/diagrams/uml/source-types-core-runtime-23.svg) | [source](./source-types-core-runtime-23.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-24](/diagrams/uml/source-types-core-runtime-24.svg) | [source](./source-types-core-runtime-24.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-25](/diagrams/uml/source-types-core-runtime-25.svg) | [source](./source-types-core-runtime-25.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-26](/diagrams/uml/source-types-core-runtime-26.svg) | [source](./source-types-core-runtime-26.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-27](/diagrams/uml/source-types-core-runtime-27.svg) | [source](./source-types-core-runtime-27.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-28](/diagrams/uml/source-types-core-runtime-28.svg) | [source](./source-types-core-runtime-28.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-29](/diagrams/uml/source-types-core-runtime-29.svg) | [source](./source-types-core-runtime-29.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-30](/diagrams/uml/source-types-core-runtime-30.svg) | [source](./source-types-core-runtime-30.puml) |
| `core/runtime` | class syntax | [source-types-core-runtime-31](/diagrams/uml/source-types-core-runtime-31.svg) | [source](./source-types-core-runtime-31.puml) |
| `core/select` | file/include | [source-files-core-select-01](/diagrams/uml/source-files-core-select-01.svg) | [source](./source-files-core-select-01.puml) |
| `core/select` | class syntax | [source-types-core-select-01](/diagrams/uml/source-types-core-select-01.svg) | [source](./source-types-core-select-01.puml) |
| `core/select` | class syntax | [source-types-core-select-02](/diagrams/uml/source-types-core-select-02.svg) | [source](./source-types-core-select-02.puml) |
| `core/session` | file/include | [source-files-core-session-01](/diagrams/uml/source-files-core-session-01.svg) | [source](./source-files-core-session-01.puml) |
| `core/session` | class syntax | [source-types-core-session-01](/diagrams/uml/source-types-core-session-01.svg) | [source](./source-types-core-session-01.puml) |
| `core/session` | class syntax | [source-types-core-session-02](/diagrams/uml/source-types-core-session-02.svg) | [source](./source-types-core-session-02.puml) |
| `core/session` | class syntax | [source-types-core-session-03](/diagrams/uml/source-types-core-session-03.svg) | [source](./source-types-core-session-03.puml) |
| `core/state` | file/include | [source-files-core-state-01](/diagrams/uml/source-files-core-state-01.svg) | [source](./source-files-core-state-01.puml) |
| `core/state` | class syntax | [source-types-core-state-01](/diagrams/uml/source-types-core-state-01.svg) | [source](./source-types-core-state-01.puml) |
| `core/storage` | file/include | [source-files-core-storage-01](/diagrams/uml/source-files-core-storage-01.svg) | [source](./source-files-core-storage-01.puml) |
| `core/storage` | class syntax | [source-types-core-storage-01](/diagrams/uml/source-types-core-storage-01.svg) | [source](./source-types-core-storage-01.puml) |
| `core/storage` | class syntax | [source-types-core-storage-02](/diagrams/uml/source-types-core-storage-02.svg) | [source](./source-types-core-storage-02.puml) |
| `core/storage` | class syntax | [source-types-core-storage-03](/diagrams/uml/source-types-core-storage-03.svg) | [source](./source-types-core-storage-03.puml) |
| `core/transport` | file/include | [source-files-core-transport-01](/diagrams/uml/source-files-core-transport-01.svg) | [source](./source-files-core-transport-01.puml) |
| `core/transport` | class syntax | [source-types-core-transport-01](/diagrams/uml/source-types-core-transport-01.svg) | [source](./source-types-core-transport-01.puml) |
| `core/transport` | class syntax | [source-types-core-transport-02](/diagrams/uml/source-types-core-transport-02.svg) | [source](./source-types-core-transport-02.puml) |
| `core/transport` | class syntax | [source-types-core-transport-03](/diagrams/uml/source-types-core-transport-03.svg) | [source](./source-types-core-transport-03.puml) |
| `core/trust` | file/include | [source-files-core-trust-01](/diagrams/uml/source-files-core-trust-01.svg) | [source](./source-files-core-trust-01.puml) |
| `core/trust` | class syntax | [source-types-core-trust-01](/diagrams/uml/source-types-core-trust-01.svg) | [source](./source-types-core-trust-01.puml) |
| `core/trust` | class syntax | [source-types-core-trust-02](/diagrams/uml/source-types-core-trust-02.svg) | [source](./source-types-core-trust-02.puml) |
| `examples` | file/include | [source-files-examples-01](/diagrams/uml/source-files-examples-01.svg) | [source](./source-files-examples-01.puml) |
| `examples` | class syntax | [source-types-examples-01](/diagrams/uml/source-types-examples-01.svg) | [source](./source-types-examples-01.puml) |
| `protocol/encryption` | file/include | [source-files-protocol-encryption-01](/diagrams/uml/source-files-protocol-encryption-01.svg) | [source](./source-files-protocol-encryption-01.puml) |
| `protocol/encryption` | class syntax | [source-types-protocol-encryption-01](/diagrams/uml/source-types-protocol-encryption-01.svg) | [source](./source-types-protocol-encryption-01.puml) |
| `protocol/packet` | file/include | [source-files-protocol-packet-01](/diagrams/uml/source-files-protocol-packet-01.svg) | [source](./source-files-protocol-packet-01.puml) |
| `protocol/packet` | class syntax | [source-types-protocol-packet-01](/diagrams/uml/source-types-protocol-packet-01.svg) | [source](./source-types-protocol-packet-01.puml) |
| `protocol/replay` | file/include | [source-files-protocol-replay-01](/diagrams/uml/source-files-protocol-replay-01.svg) | [source](./source-files-protocol-replay-01.puml) |
| `protocol/replay` | class syntax | [source-types-protocol-replay-01](/diagrams/uml/source-types-protocol-replay-01.svg) | [source](./source-types-protocol-replay-01.puml) |
| `protocol/schema` | file/include | [source-files-protocol-schema-01](/diagrams/uml/source-files-protocol-schema-01.svg) | [source](./source-files-protocol-schema-01.puml) |
| `protocol/schema` | class syntax | [source-types-protocol-schema-01](/diagrams/uml/source-types-protocol-schema-01.svg) | [source](./source-types-protocol-schema-01.puml) |
| `protocol/signing` | file/include | [source-files-protocol-signing-01](/diagrams/uml/source-files-protocol-signing-01.svg) | [source](./source-files-protocol-signing-01.puml) |
| `protocol/signing` | class syntax | [source-types-protocol-signing-01](/diagrams/uml/source-types-protocol-signing-01.svg) | [source](./source-types-protocol-signing-01.puml) |
| `providers/blake3_provider` | file/include | [source-files-providers-blake3-provider-01](/diagrams/uml/source-files-providers-blake3-provider-01.svg) | [source](./source-files-providers-blake3-provider-01.puml) |
| `providers/blake3_provider` | class syntax | [source-types-providers-blake3-provider-01](/diagrams/uml/source-types-providers-blake3-provider-01.svg) | [source](./source-types-providers-blake3-provider-01.puml) |
| `providers/suite1_classical` | file/include | [source-files-providers-suite1-classical-01](/diagrams/uml/source-files-providers-suite1-classical-01.svg) | [source](./source-files-providers-suite1-classical-01.puml) |
| `providers/suite2_modern` | file/include | [source-files-providers-suite2-modern-01](/diagrams/uml/source-files-providers-suite2-modern-01.svg) | [source](./source-files-providers-suite2-modern-01.puml) |
| `providers/suite3_purepqc` | file/include | [source-files-providers-suite3-purepqc-01](/diagrams/uml/source-files-providers-suite3-purepqc-01.svg) | [source](./source-files-providers-suite3-purepqc-01.puml) |
| `runtime/fsm` | file/include | [source-files-runtime-fsm-01](/diagrams/uml/source-files-runtime-fsm-01.svg) | [source](./source-files-runtime-fsm-01.puml) |
| `runtime/fsm` | class syntax | [source-types-runtime-fsm-01](/diagrams/uml/source-types-runtime-fsm-01.svg) | [source](./source-types-runtime-fsm-01.puml) |
| `runtime/workerpool` | file/include | [source-files-runtime-workerpool-01](/diagrams/uml/source-files-runtime-workerpool-01.svg) | [source](./source-files-runtime-workerpool-01.puml) |
| `runtime/workerpool` | class syntax | [source-types-runtime-workerpool-01](/diagrams/uml/source-types-runtime-workerpool-01.svg) | [source](./source-types-runtime-workerpool-01.puml) |
| `sdk/client` | file/include | [source-files-sdk-client-01](/diagrams/uml/source-files-sdk-client-01.svg) | [source](./source-files-sdk-client-01.puml) |
| `sdk/client` | class syntax | [source-types-sdk-client-01](/diagrams/uml/source-types-sdk-client-01.svg) | [source](./source-types-sdk-client-01.puml) |
| `sdk/plugin` | file/include | [source-files-sdk-plugin-01](/diagrams/uml/source-files-sdk-plugin-01.svg) | [source](./source-files-sdk-plugin-01.puml) |
| `sdk/plugin` | class syntax | [source-types-sdk-plugin-01](/diagrams/uml/source-types-sdk-plugin-01.svg) | [source](./source-types-sdk-plugin-01.puml) |
| `storage` | file/include | [source-files-storage-01](/diagrams/uml/source-files-storage-01.svg) | [source](./source-files-storage-01.puml) |
| `storage` | class syntax | [source-types-storage-01](/diagrams/uml/source-types-storage-01.svg) | [source](./source-types-storage-01.puml) |
| `storage/audit_store` | file/include | [source-files-storage-audit-store-01](/diagrams/uml/source-files-storage-audit-store-01.svg) | [source](./source-files-storage-audit-store-01.puml) |
| `storage/audit_store` | class syntax | [source-types-storage-audit-store-01](/diagrams/uml/source-types-storage-audit-store-01.svg) | [source](./source-types-storage-audit-store-01.puml) |
| `storage/dag_store` | file/include | [source-files-storage-dag-store-01](/diagrams/uml/source-files-storage-dag-store-01.svg) | [source](./source-files-storage-dag-store-01.puml) |
| `storage/dag_store` | class syntax | [source-types-storage-dag-store-01](/diagrams/uml/source-types-storage-dag-store-01.svg) | [source](./source-types-storage-dag-store-01.puml) |
| `storage/node_store` | file/include | [source-files-storage-node-store-01](/diagrams/uml/source-files-storage-node-store-01.svg) | [source](./source-files-storage-node-store-01.puml) |
| `storage/node_store` | class syntax | [source-types-storage-node-store-01](/diagrams/uml/source-types-storage-node-store-01.svg) | [source](./source-types-storage-node-store-01.puml) |
| `storage/policy_store` | file/include | [source-files-storage-policy-store-01](/diagrams/uml/source-files-storage-policy-store-01.svg) | [source](./source-files-storage-policy-store-01.puml) |
| `storage/policy_store` | class syntax | [source-types-storage-policy-store-01](/diagrams/uml/source-types-storage-policy-store-01.svg) | [source](./source-types-storage-policy-store-01.puml) |
| `storage/session_store` | file/include | [source-files-storage-session-store-01](/diagrams/uml/source-files-storage-session-store-01.svg) | [source](./source-files-storage-session-store-01.puml) |
| `storage/session_store` | class syntax | [source-types-storage-session-store-01](/diagrams/uml/source-types-storage-session-store-01.svg) | [source](./source-types-storage-session-store-01.puml) |
| `storage/trust_store` | file/include | [source-files-storage-trust-store-01](/diagrams/uml/source-files-storage-trust-store-01.svg) | [source](./source-files-storage-trust-store-01.puml) |
| `storage/trust_store` | class syntax | [source-types-storage-trust-store-01](/diagrams/uml/source-types-storage-trust-store-01.svg) | [source](./source-types-storage-trust-store-01.puml) |
| `tests` | file/include | [source-files-tests-01](/diagrams/uml/source-files-tests-01.svg) | [source](./source-files-tests-01.puml) |
| `tests` | file/include | [source-files-tests-02](/diagrams/uml/source-files-tests-02.svg) | [source](./source-files-tests-02.puml) |
| `tests` | file/include | [source-files-tests-03](/diagrams/uml/source-files-tests-03.svg) | [source](./source-files-tests-03.puml) |
| `tests` | class syntax | [source-types-tests-01](/diagrams/uml/source-types-tests-01.svg) | [source](./source-types-tests-01.puml) |
| `tests` | class syntax | [source-types-tests-02](/diagrams/uml/source-types-tests-02.svg) | [source](./source-types-tests-02.puml) |
| `tests` | class syntax | [source-types-tests-03](/diagrams/uml/source-types-tests-03.svg) | [source](./source-types-tests-03.puml) |
| `tests` | class syntax | [source-types-tests-04](/diagrams/uml/source-types-tests-04.svg) | [source](./source-types-tests-04.puml) |
| `tests` | class syntax | [source-types-tests-05](/diagrams/uml/source-types-tests-05.svg) | [source](./source-types-tests-05.puml) |
| `tests` | class syntax | [source-types-tests-06](/diagrams/uml/source-types-tests-06.svg) | [source](./source-types-tests-06.puml) |
| `tests` | class syntax | [source-types-tests-07](/diagrams/uml/source-types-tests-07.svg) | [source](./source-types-tests-07.puml) |
| `tests` | class syntax | [source-types-tests-08](/diagrams/uml/source-types-tests-08.svg) | [source](./source-types-tests-08.puml) |
| `tests/integration/observability_component` | file/include | [source-files-tests-integration-observability-component-01](/diagrams/uml/source-files-tests-integration-observability-component-01.svg) | [source](./source-files-tests-integration-observability-component-01.puml) |
| `tests/integration/runtime_package_consumer` | file/include | [source-files-tests-integration-runtime-package-consumer-01](/diagrams/uml/source-files-tests-integration-runtime-package-consumer-01.svg) | [source](./source-files-tests-integration-runtime-package-consumer-01.puml) |
| `tests/integration/runtime_package_consumer` | class syntax | [source-types-tests-integration-runtime-package-consumer-01](/diagrams/uml/source-types-tests-integration-runtime-package-consumer-01.svg) | [source](./source-types-tests-integration-runtime-package-consumer-01.puml) |
| `third_party/blake3` | file/include | [source-files-third-party-blake3-01](/diagrams/uml/source-files-third-party-blake3-01.svg) | [source](./source-files-third-party-blake3-01.puml) |
| `third_party/monocypher` | file/include | [source-files-third-party-monocypher-01](/diagrams/uml/source-files-third-party-monocypher-01.svg) | [source](./source-files-third-party-monocypher-01.puml) |
| `third_party/sqlite3` | file/include | [source-files-third-party-sqlite3-01](/diagrams/uml/source-files-third-party-sqlite3-01.svg) | [source](./source-files-third-party-sqlite3-01.puml) |
| `tooling` | file/include | [source-files-tooling-01](/diagrams/uml/source-files-tooling-01.svg) | [source](./source-files-tooling-01.puml) |
| `tooling/platform` | file/include | [source-files-tooling-platform-01](/diagrams/uml/source-files-tooling-platform-01.svg) | [source](./source-files-tooling-platform-01.puml) |
| `tooling/platform` | class syntax | [source-types-tooling-platform-01](/diagrams/uml/source-types-tooling-platform-01.svg) | [source](./source-types-tooling-platform-01.puml) |
| `tooling/platform` | class syntax | [source-types-tooling-platform-02](/diagrams/uml/source-types-tooling-platform-02.svg) | [source](./source-types-tooling-platform-02.puml) |
| `tooling/platform` | class syntax | [source-types-tooling-platform-03](/diagrams/uml/source-types-tooling-platform-03.svg) | [source](./source-types-tooling-platform-03.puml) |
| `transport` | file/include | [source-files-transport-01](/diagrams/uml/source-files-transport-01.svg) | [source](./source-files-transport-01.puml) |
| `transport` | class syntax | [source-types-transport-01](/diagrams/uml/source-types-transport-01.svg) | [source](./source-types-transport-01.puml) |
| `transport/framing` | file/include | [source-files-transport-framing-01](/diagrams/uml/source-files-transport-framing-01.svg) | [source](./source-files-transport-framing-01.puml) |
| `transport/framing` | class syntax | [source-types-transport-framing-01](/diagrams/uml/source-types-transport-framing-01.svg) | [source](./source-types-transport-framing-01.puml) |
| `transport/serialization` | file/include | [source-files-transport-serialization-01](/diagrams/uml/source-files-transport-serialization-01.svg) | [source](./source-files-transport-serialization-01.puml) |
| `transport/tcp` | file/include | [source-files-transport-tcp-01](/diagrams/uml/source-files-transport-tcp-01.svg) | [source](./source-files-transport-tcp-01.puml) |
| `transport/tcp` | class syntax | [source-types-transport-tcp-01](/diagrams/uml/source-types-transport-tcp-01.svg) | [source](./source-types-transport-tcp-01.puml) |
| `trust` | file/include | [source-files-trust-01](/diagrams/uml/source-files-trust-01.svg) | [source](./source-files-trust-01.puml) |
| `trust` | class syntax | [source-types-trust-01](/diagrams/uml/source-types-trust-01.svg) | [source](./source-types-trust-01.puml) |

## Các class/type cùng qualified name

Không tự kết luận conflict: có thể thuộc template/configuration khác nhau. JSON giữ path/line cho từng definition.

| Qualified name | Nguồn |
| --- | --- |
| `KeyPair` | `tests/unit/core/transport/test_p0_s6_e2e.cpp:74`; `tests/unit/core/transport/test_secure_session.cpp:65` |
| `SessionPair` | `tests/unit/core/transport/test_p0_s6_e2e.cpp:121`; `tests/unit/core/transport/test_secure_session.cpp:113` |
| `TempDir` | `tests/unit/core/runtime/test_event_store.cpp:111`; `tests/unit/core/runtime/test_history.cpp:91`; `tests/unit/core/storage/test_storage.cpp:62`; `tests/unit/storage/test_storage_stores.cpp:70` |
| `Test` | `tests/unit/core/network/test_listener_bindings.cpp:259`; `tests/unit/core/runtime/test_node_runtime_lifecycle.cpp:278`; `tests/unit/core/runtime/test_telemetry_health.cpp:144` |
| `TestCase` | `tests/unit/core/crypto/test_shamir.cpp:54`; `tests/unit/protocol/test_protocol.cpp:248` |
| `smo::AuditStore` | `core/storage/audit_store.hpp:75`; `storage/audit_store/audit_store.h:17` |
| `smo::ContractDefinition` | `core/contract/contract_definition.hpp:29`; `core/contract/registry.hpp:19` |
| `smo::ContractRegistry` | `contract/registry/contract_registry.hpp:14`; `core/contract/registry.hpp:80` |
| `smo::ExecutionContext` | `cmd/smo-cli/cli_context.hpp:39`; `core/contract/contract_interface.hpp:18`; `core/runtime/execution_engine.hpp:25` |
| `smo::ExecutionResult` | `core/contract/contract_interface.hpp:29`; `core/runtime/execution_engine.hpp:38` |
| `smo::Intent` | `cmd/smo-cli/intent_parser.hpp:48`; `core/intent/intent.h:16` |
| `smo::Session` | `core/session/session.h:11`; `core/session/session.hpp:81` |
| `smo::TrustComponents` | `core/trust/trust.hpp:56`; `trust/trust.h:12` |
| `smo::TrustConfig` | `core/trust/trust.hpp:71`; `trust/trust.h:23` |
| `smo::network::udp::HeartbeatService` | `core/network/udp/heartbeat.hpp:26`; `core/network/udp/heartbeat_service.hpp:19` |
| `smo::runtime::MockAuditService` | `tests/unit/core/runtime/test_next_actions.cpp:33`; `tests/unit/core/runtime/test_runtime_context.cpp:115` |
| `smo::runtime::PolicyMiddleware` | `core/runtime/middleware.hpp:40`; `core/runtime/policy_middleware.hpp:21` |

## File có parse errors / missing syntax

Có thể do macro/preprocessor/grammar hoặc code thực; không suy lỗi compile từ số này.

| Source | Số vị trí |
| --- | ---: |
| `bench/tests/benchmark_validation.cpp` | 0 |
| `core/contract/native/workflow_contracts.cpp` | 1 |
| `core/crypto/signer_context.hpp` | 2 |
| `core/discovery/peer_store.hpp` | 1 |
| `core/governance/governance.hpp` | 1 |
| `core/join/join_service.hpp` | 1 |
| `core/mesh/mesh_manager.hpp` | 1 |
| `core/network/port_check.cpp` | 1 |
| `core/network/relay/relay_service.hpp` | 1 |
| `core/network/sync/sync_service.hpp` | 1 |
| `core/network/udp/heartbeat.hpp` | 1 |
| `core/runtime/history.hpp` | 1 |
| `core/runtime/runtime_types.hpp` | 4 |
| `core/runtime/scheduler.hpp` | 1 |
| `tests/unit/core/authority/test_authority_key_handling.cpp` | 0 |
| `tests/unit/core/certificate/test_certificate.cpp` | 0 |
| `tests/unit/core/discovery/test_discovery.cpp` | 0 |
| `tests/unit/core/errors/test_error.cpp` | 21 |
| `tests/unit/core/federation/test_cross_mesh_e2e.cpp` | 0 |
| `tests/unit/core/federation/test_cross_mesh_router.cpp` | 0 |
| `tests/unit/core/federation/test_federation_handshake.cpp` | 0 |
| `tests/unit/core/federation/test_gateway.cpp` | 0 |
| `tests/unit/core/federation/test_policy_federation.cpp` | 0 |
| `tests/unit/core/fsm/test_fsm.cpp` | 0 |
| `tests/unit/core/governance/test_governance.cpp` | 0 |
| `tests/unit/core/identity/test_identity.cpp` | 0 |
| `tests/unit/core/mesh/test_mesh_fsm.cpp` | 0 |
| `tests/unit/core/runtime/test_event_store.cpp` | 0 |
| `tests/unit/core/runtime/test_execution_engine.cpp` | 0 |
| `tests/unit/core/runtime/test_history.cpp` | 0 |
| `tests/unit/core/runtime/test_runtime_context.cpp` | 0 |
| `tests/unit/core/runtime/test_scheduler.cpp` | 0 |
| `tests/unit/core/session/test_session.cpp` | 0 |
| `tests/unit/core/session/test_session_security.cpp` | 0 |
| `tests/unit/core/storage/test_storage.cpp` | 0 |
| `tests/unit/core/transport/test_p0_s6_e2e.cpp` | 0 |
| `tests/unit/core/transport/test_secure_session.cpp` | 0 |
| `tests/unit/core/transport/test_transport.cpp` | 0 |
| `tests/unit/core/trust/test_trust.cpp` | 0 |
| `tests/unit/protocol/test_packet_crypto.cpp` | 0 |
| `tests/unit/protocol/test_pct.cpp` | 0 |
| `tests/unit/protocol/test_protocol.cpp` | 0 |
| `tests/unit/storage/test_storage_stores.cpp` | 0 |
| `tests/unit/transport/test_transport_highlevel.cpp` | 0 |
| `tooling/platform/clipboard.cpp` | 0 |
| `tooling/platform/line_editor.hpp` | 2 |

## Toàn bộ tracked paths

| Path | Phạm vi | Phân tích |
| --- | --- | --- |
| [.clang-format](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.clang-format) | project | path inventory only; no current C++ syntax extraction |
| [.clang-tidy](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.clang-tidy) | project | path inventory only; no current C++ syntax extraction |
| [.gitattributes](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.gitattributes) | project | path inventory only; no current C++ syntax extraction |
| [.github/DISCUSSION_TEMPLATE/general.yml](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.github/DISCUSSION_TEMPLATE/general.yml) | project | path inventory only; no current C++ syntax extraction |
| [.github/DISCUSSION_TEMPLATE/ideas.yml](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.github/DISCUSSION_TEMPLATE/ideas.yml) | project | path inventory only; no current C++ syntax extraction |
| [.github/DISCUSSION_TEMPLATE/q-a.yml](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.github/DISCUSSION_TEMPLATE/q-a.yml) | project | path inventory only; no current C++ syntax extraction |
| [.github/FUNDING.yml](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.github/FUNDING.yml) | project | path inventory only; no current C++ syntax extraction |
| [.github/ISSUE_TEMPLATE/bug_report.yml](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.github/ISSUE_TEMPLATE/bug_report.yml) | project | path inventory only; no current C++ syntax extraction |
| [.github/ISSUE_TEMPLATE/config.yml](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.github/ISSUE_TEMPLATE/config.yml) | project | path inventory only; no current C++ syntax extraction |
| [.github/ISSUE_TEMPLATE/feature_request.yml](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.github/ISSUE_TEMPLATE/feature_request.yml) | project | path inventory only; no current C++ syntax extraction |
| [.github/pull_request_template.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.github/pull_request_template.md) | project | path inventory only; no current C++ syntax extraction |
| [.github/workflows/benchmark.yml](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.github/workflows/benchmark.yml) | project | path inventory only; no current C++ syntax extraction |
| [.github/workflows/ci.yml](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.github/workflows/ci.yml) | project | path inventory only; no current C++ syntax extraction |
| [.github/workflows/docker.yml](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.github/workflows/docker.yml) | project | path inventory only; no current C++ syntax extraction |
| [.github/workflows/docs.yml](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.github/workflows/docs.yml) | project | path inventory only; no current C++ syntax extraction |
| [.github/workflows/platform-helpers.yml](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.github/workflows/platform-helpers.yml) | project | path inventory only; no current C++ syntax extraction |
| [.github/workflows/rpm-publish.yml](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.github/workflows/rpm-publish.yml) | project | path inventory only; no current C++ syntax extraction |
| [.github/workflows/rpm-test.yml](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.github/workflows/rpm-test.yml) | project | path inventory only; no current C++ syntax extraction |
| [.github/workflows/runtime-engine.yml](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.github/workflows/runtime-engine.yml) | project | path inventory only; no current C++ syntax extraction |
| [.gitignore](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/.gitignore) | project | path inventory only; no current C++ syntax extraction |
| [AUTHORS](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/AUTHORS) | project | path inventory only; no current C++ syntax extraction |
| [CHANGELOG.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/CHANGELOG.md) | project | path inventory only; no current C++ syntax extraction |
| [CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [CONTRIBUTING.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/CONTRIBUTING.md) | project | path inventory only; no current C++ syntax extraction |
| [Dockerfile](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/Dockerfile) | project | path inventory only; no current C++ syntax extraction |
| [LICENSE](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/LICENSE) | project | path inventory only; no current C++ syntax extraction |
| [Makefile](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/Makefile) | project | path inventory only; no current C++ syntax extraction |
| [NOTICE](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/NOTICE) | project | path inventory only; no current C++ syntax extraction |
| [README.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/README.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0001-contract.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0001-contract.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0002-capability.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0002-capability.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0003-witness.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0003-witness.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0004-trust.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0004-trust.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0005-dag.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0005-dag.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0006-mesh-identity-certificate.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0006-mesh-identity-certificate.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0007-enrollment-protocol.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0007-enrollment-protocol.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0008-error-model.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0008-error-model.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0009-crypto-provider.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0009-crypto-provider.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0010-storage-backend.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0010-storage-backend.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0011-thread-async-model.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0011-thread-async-model.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0012-identity-certificate-api.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0012-identity-certificate-api.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0013-transport-abstraction.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0013-transport-abstraction.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0014-session-lifecycle.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0014-session-lifecycle.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0015-discovery-engine.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0015-discovery-engine.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0016-governance-protocol.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0016-governance-protocol.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0017-trust-engine.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0017-trust-engine.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0018-mesh-manifest.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0018-mesh-manifest.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0019-packet-layout.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0019-packet-layout.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0020-opcode-registry.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0020-opcode-registry.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0021-fsm-rules.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0021-fsm-rules.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0022-storage-schema.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0022-storage-schema.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0023-contract-architecture.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0023-contract-architecture.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0024-crypto-suite-freeze.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0024-crypto-suite-freeze.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0025-contract-runtime.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0025-contract-runtime.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0026-contract-abi.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0026-contract-abi.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0027-network-layer.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0027-network-layer.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0028-contract-runtime.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0028-contract-runtime.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0029-policy-engine.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0029-policy-engine.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0030-native-contracts.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0030-native-contracts.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0031-mesh-manager.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0031-mesh-manager.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0032-context-cli.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0032-context-cli.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0032-zero-touch-enrollment.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0032-zero-touch-enrollment.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0033-mesh-genesis-governance.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0033-mesh-genesis-governance.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0034-bootstrap-protocol.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0034-bootstrap-protocol.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0035-runtime-architecture.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0035-runtime-architecture.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0036-contract-abi-freeze.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0036-contract-abi-freeze.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0037-runtime-service-injection.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0037-runtime-service-injection.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0038-execution-state-machine.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0038-execution-state-machine.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0039-nextaction-model.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0039-nextaction-model.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0040-contract-lifecycle-metadata-capabilities.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0040-contract-lifecycle-metadata-capabilities.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0041-runtime-bridge.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0041-runtime-bridge.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0042-session-channel-model.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0042-session-channel-model.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0043-serialization-layer.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0043-serialization-layer.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0044-runtime-scheduler.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0044-runtime-scheduler.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0045-core-composition-and-embedding-boundaries.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0045-core-composition-and-embedding-boundaries.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/0046-engine-integrity-and-automatic-fault-management.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/0046-engine-integrity-and-automatic-fault-management.md) | project | path inventory only; no current C++ syntax extraction |
| [RFC/README.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/RFC/README.md) | project | path inventory only; no current C++ syntax extraction |
| [SECURITY.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/SECURITY.md) | project | path inventory only; no current C++ syntax extraction |
| [THIRD_PARTY_NOTICES.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/THIRD_PARTY_NOTICES.md) | project | path inventory only; no current C++ syntax extraction |
| [acl/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/acl/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [acl/README.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/acl/README.md) | project | path inventory only; no current C++ syntax extraction |
| [acl/acl.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/acl/acl.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [acl/policy/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/acl/policy/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [acl/policy/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/acl/policy/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [acl/presets/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/acl/presets/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [acl/presets/presets.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/acl/presets/presets.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [acl/revocation/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/acl/revocation/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [acl/revocation/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/acl/revocation/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [bench/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/bench/CMakeLists.txt) | benchmarks | path inventory only; no current C++ syntax extraction |
| [bench/anti_entropy/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/bench/anti_entropy/CMakeLists.txt) | benchmarks | path inventory only; no current C++ syntax extraction |
| [bench/anti_entropy/anti_entropy.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/bench/anti_entropy/anti_entropy.cpp) | benchmarks | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [bench/baseline/provenance.json](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/bench/baseline/provenance.json) | benchmarks | path inventory only; no current C++ syntax extraction |
| [bench/gossip_throughput/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/bench/gossip_throughput/CMakeLists.txt) | benchmarks | path inventory only; no current C++ syntax extraction |
| [bench/gossip_throughput/gossip_throughput.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/bench/gossip_throughput/gossip_throughput.cpp) | benchmarks | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [bench/regression-contract.json](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/bench/regression-contract.json) | benchmarks | path inventory only; no current C++ syntax extraction |
| [bench/tcp_sessions/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/bench/tcp_sessions/CMakeLists.txt) | benchmarks | path inventory only; no current C++ syntax extraction |
| [bench/tcp_sessions/tcp_sessions.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/bench/tcp_sessions/tcp_sessions.cpp) | benchmarks | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [bench/tests/benchmark_validation.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/bench/tests/benchmark_validation.cpp) | benchmarks | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [bench/udp_targets/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/bench/udp_targets/CMakeLists.txt) | benchmarks | path inventory only; no current C++ syntax extraction |
| [bench/udp_targets/udp_targets.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/bench/udp_targets/udp_targets.cpp) | benchmarks | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [cmake/CPackRpm.cmake](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmake/CPackRpm.cmake) | project | path inventory only; no current C++ syntax extraction |
| [cmake/CompilerOptions.cmake](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmake/CompilerOptions.cmake) | project | path inventory only; no current C++ syntax extraction |
| [cmake/InstallRules.cmake](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmake/InstallRules.cmake) | project | path inventory only; no current C++ syntax extraction |
| [cmake/SMOConfig.cmake.in](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmake/SMOConfig.cmake.in) | project | path inventory only; no current C++ syntax extraction |
| [cmake/TestScopes.cmake](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmake/TestScopes.cmake) | project | path inventory only; no current C++ syntax extraction |
| [cmake/dependencies.cmake](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmake/dependencies.cmake) | project | path inventory only; no current C++ syntax extraction |
| [cmd/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmd/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [cmd/smo-admin/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmd/smo-admin/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [cmd/smo-admin/main.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmd/smo-admin/main.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [cmd/smo-cli/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmd/smo-cli/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [cmd/smo-cli/cli_application.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmd/smo-cli/cli_application.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [cmd/smo-cli/cli_application.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmd/smo-cli/cli_application.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [cmd/smo-cli/cli_context.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmd/smo-cli/cli_context.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [cmd/smo-cli/cli_context.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmd/smo-cli/cli_context.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [cmd/smo-cli/intent_parser.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmd/smo-cli/intent_parser.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [cmd/smo-cli/intent_parser.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmd/smo-cli/intent_parser.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [cmd/smo-cli/main.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmd/smo-cli/main.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [cmd/smo-debug/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmd/smo-debug/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [cmd/smo-debug/main.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmd/smo-debug/main.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [cmd/smo-node/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmd/smo-node/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [cmd/smo-node/main.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmd/smo-node/main.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [cmd/smo/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmd/smo/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [cmd/smo/main.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmd/smo/main.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [cmd/smo/main.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/cmd/smo/main.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [compiler/README.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/README.md) | project | path inventory only; no current C++ syntax extraction |
| [compiler/ast/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/ast/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [compiler/ast/ast.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/ast/ast.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/ast/ast.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/ast/ast.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/compiler.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/compiler.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/compiler.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/compiler.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/graph/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/graph/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [compiler/graph/builder.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/graph/builder.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/graph/builder.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/graph/builder.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/graph/graph.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/graph/graph.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/optimizer/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/optimizer/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [compiler/optimizer/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/optimizer/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [compiler/optimizer/optimizer.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/optimizer/optimizer.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/optimizer/optimizer.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/optimizer/optimizer.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/parser/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/parser/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [compiler/parser/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/parser/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [compiler/parser/parser.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/parser/parser.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/parser/parser.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/parser/parser.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/planner/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/planner/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [compiler/planner/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/planner/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [compiler/planner/planner.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/planner/planner.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/planner/planner.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/planner/planner.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/smir/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/smir/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [compiler/smir/smir.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/smir/smir.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/smir/smir.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/smir/smir.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/validator/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/validator/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [compiler/validator/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/validator/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [compiler/validator/final.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/validator/final.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/validator/final.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/validator/final.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/validator/semantic.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/validator/semantic.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/validator/semantic.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/validator/semantic.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [compiler/wasm/wasm_emitter.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/compiler/wasm/wasm_emitter.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [contract/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/contract/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [contract/factory/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/contract/factory/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [contract/factory/contract_factory.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/contract/factory/contract_factory.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [contract/factory/contract_factory.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/contract/factory/contract_factory.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [contract/kernel/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/contract/kernel/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [contract/kernel/kernel_contracts.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/contract/kernel/kernel_contracts.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [contract/kernel/kernel_contracts.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/contract/kernel/kernel_contracts.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [contract/registry/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/contract/registry/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [contract/registry/contract_registry.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/contract/registry/contract_registry.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [contract/registry/contract_registry.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/contract/registry/contract_registry.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [contract/registry/native.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/contract/registry/native.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [contract/registry/native.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/contract/registry/native.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/README.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/README.md) | project | path inventory only; no current C++ syntax extraction |
| [core/acl/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/acl/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/acl/policy_engine.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/acl/policy_engine.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/acl/policy_engine.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/acl/policy_engine.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/authority/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/authority/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/authority/authority.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/authority/authority.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/authority/authority.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/authority/authority.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/authority/authority_store.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/authority/authority_store.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/authority/authority_store.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/authority/authority_store.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/authority/enroll_server.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/authority/enroll_server.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/authority/enroll_server.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/authority/enroll_server.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/authority/registry.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/authority/registry.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/authority/registry.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/authority/registry.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/bootstrap/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/bootstrap/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/bootstrap/bootstrap_client.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/bootstrap/bootstrap_client.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/bootstrap/bootstrap_client.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/bootstrap/bootstrap_client.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/bootstrap/bootstrap_protocol.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/bootstrap/bootstrap_protocol.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/bootstrap/bootstrap_protocol.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/bootstrap/bootstrap_protocol.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/bootstrap/bootstrap_protocol_inline.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/bootstrap/bootstrap_protocol_inline.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/bootstrap/bootstrap_service.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/bootstrap/bootstrap_service.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/bootstrap/bootstrap_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/bootstrap/bootstrap_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/bootstrap/bootstrap_snapshot.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/bootstrap/bootstrap_snapshot.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/bootstrap/bootstrap_snapshot.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/bootstrap/bootstrap_snapshot.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/bootstrap/cbor.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/bootstrap/cbor.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/bootstrap/cbor.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/bootstrap/cbor.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/capability/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/capability/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/capability/capability.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/capability/capability.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/cbor/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/cbor/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/cbor/context_value.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/cbor/context_value.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/cbor/context_value.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/cbor/context_value.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/certificate/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/certificate/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/certificate/certificate.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/certificate/certificate.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/certificate/certificate.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/certificate/certificate.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/consensus/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/consensus/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/consensus/raft_log.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/consensus/raft_log.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/consensus/raft_log.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/consensus/raft_log.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/contract/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/contract/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/contract/contract.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/contract/contract.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/contract/contract_abi.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/contract/contract_abi.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/contract/contract_abi.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/contract/contract_abi.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/contract/contract_definition.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/contract/contract_definition.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/contract/contract_definition.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/contract/contract_definition.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/contract/contract_id.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/contract/contract_id.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/contract/contract_id.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/contract/contract_id.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/contract/contract_interface.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/contract/contract_interface.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/contract/native/fs_contracts.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/contract/native/fs_contracts.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/contract/native/fs_contracts.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/contract/native/fs_contracts.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/contract/native/process_contracts.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/contract/native/process_contracts.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/contract/native/transfer_contracts.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/contract/native/transfer_contracts.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/contract/native/transfer_contracts.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/contract/native/transfer_contracts.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/contract/native/workflow_contracts.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/contract/native/workflow_contracts.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/contract/native/workflow_contracts.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/contract/native/workflow_contracts.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/contract/registry.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/contract/registry.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/contract/registry.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/contract/registry.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/crypto/aead/aes256_gcm_provider.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/aead/aes256_gcm_provider.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/aead/aes256_gcm_provider.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/aead/aes256_gcm_provider.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/aead/xchacha20_provider.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/aead/xchacha20_provider.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/aead/xchacha20_provider.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/aead/xchacha20_provider.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/fwd.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/fwd.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/hash/sha256.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/hash/sha256.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/hash/sha256.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/hash/sha256.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/hash_provider.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/hash_provider.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/hash_provider.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/hash_provider.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/impl.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/impl.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/kdf/argon2id.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/kdf/argon2id.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/kdf/argon2id.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/kdf/argon2id.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/kdf/hkdf.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/kdf/hkdf.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/kdf/hkdf.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/kdf/hkdf.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/kem/mlkem_provider.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/kem/mlkem_provider.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/kem/mlkem_provider.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/kem/mlkem_provider.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/kem/x25519_provider.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/kem/x25519_provider.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/kem/x25519_provider.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/kem/x25519_provider.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/random/getrandom.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/random/getrandom.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/random/getrandom.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/random/getrandom.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/recovery_crypto.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/recovery_crypto.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/recovery_crypto.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/recovery_crypto.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/registry.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/registry.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/registry.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/registry.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/secure/secure_compare.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/secure/secure_compare.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/secure/secure_compare.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/secure/secure_compare.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/secure/zeroize.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/secure/zeroize.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/secure/zeroize.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/secure/zeroize.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/shamir.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/shamir.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/shamir.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/shamir.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/signer/ed25519_provider.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/signer/ed25519_provider.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/signer/ed25519_provider.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/signer/ed25519_provider.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/signer/mldsa_provider.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/signer/mldsa_provider.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/signer/mldsa_provider.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/signer/mldsa_provider.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/signer_context.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/signer_context.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/crypto/suite.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/crypto/suite.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/discovery/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/discovery/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/discovery/discovery.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/discovery/discovery.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/discovery/discovery.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/discovery/discovery.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/discovery/gossip.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/discovery/gossip.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/discovery/gossip.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/discovery/gossip.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/discovery/peer_store.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/discovery/peer_store.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/discovery/peer_store.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/discovery/peer_store.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/discovery/seed_store.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/discovery/seed_store.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/discovery/seed_store.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/discovery/seed_store.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/enroll/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/enroll/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/enroll/auto_enroll.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/enroll/auto_enroll.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/enroll/auto_enroll.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/enroll/auto_enroll.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/enroll/join_token.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/enroll/join_token.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/enroll/join_token.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/enroll/join_token.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/errors/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/errors/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/errors/error.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/errors/error.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/errors/error.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/errors/error.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/errors/error_codes.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/errors/error_codes.md) | project | path inventory only; no current C++ syntax extraction |
| [core/errors/errors.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/errors/errors.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/federation/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/federation/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/federation/cross_mesh_router.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/federation/cross_mesh_router.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/federation/cross_mesh_router.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/federation/cross_mesh_router.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/federation/federation_handshake.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/federation/federation_handshake.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/federation/federation_handshake.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/federation/federation_handshake.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/federation/gateway.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/federation/gateway.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/federation/gateway.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/federation/gateway.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/federation/policy_federation.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/federation/policy_federation.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/federation/policy_federation.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/federation/policy_federation.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/fsm/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/fsm/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/fsm/fsm.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/fsm/fsm.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/fsm/fsm.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/fsm/fsm.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/fsm/node_lifecycle_fsm.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/fsm/node_lifecycle_fsm.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/fsm/node_lifecycle_fsm.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/fsm/node_lifecycle_fsm.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/genesis/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/genesis/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/genesis/bootstrap_slot.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/genesis/bootstrap_slot.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/genesis/bootstrap_slot.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/genesis/bootstrap_slot.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/genesis/genesis.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/genesis/genesis.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/genesis/genesis.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/genesis/genesis.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/genesis/genesis_manifest.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/genesis/genesis_manifest.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/genesis/genesis_manifest.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/genesis/genesis_manifest.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/genesis/recovery_engine.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/genesis/recovery_engine.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/genesis/recovery_engine.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/genesis/recovery_engine.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/genesis/recovery_package.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/genesis/recovery_package.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/genesis/recovery_package.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/genesis/recovery_package.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/genesis/root_session.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/genesis/root_session.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/genesis/root_session.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/genesis/root_session.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/governance/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/governance/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/governance/governance.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/governance/governance.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/governance/governance.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/governance/governance.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/identity/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/identity/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/identity/identity.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/identity/identity.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/identity/identity.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/identity/identity.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/intent/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/intent/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/intent/intent.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/intent/intent.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/join/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/join/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/join/join_protocol.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/join/join_protocol.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/join/join_protocol.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/join/join_protocol.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/join/join_service.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/join/join_service.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/join/join_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/join/join_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/mesh/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/mesh/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/mesh/mesh_fsm.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/mesh/mesh_fsm.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/mesh/mesh_fsm.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/mesh/mesh_fsm.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/mesh/mesh_manager.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/mesh/mesh_manager.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/mesh/mesh_manager.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/mesh/mesh_manager.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/mesh/mesh_resolver.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/mesh/mesh_resolver.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/mesh/mesh_state.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/mesh/mesh_state.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/network/bootstrap/peer_cache.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/bootstrap/peer_cache.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/bootstrap/seed_resolver.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/bootstrap/seed_resolver.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/connection_manager.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/connection_manager.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/connection_manager.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/connection_manager.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/dns.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/dns.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/dns.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/dns.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/ice/ice_candidate.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/ice/ice_candidate.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/ice/ice_candidate.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/ice/ice_candidate.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/interface.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/interface.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/interface.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/interface.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/listener_bindings.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/listener_bindings.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/listener_bindings.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/listener_bindings.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/nat_detect.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/nat_detect.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/nat_detect.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/nat_detect.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/packet_dispatcher.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/packet_dispatcher.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/packet_dispatcher.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/packet_dispatcher.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/port_check.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/port_check.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/port_check.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/port_check.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/public_ip.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/public_ip.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/public_ip.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/public_ip.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/raw_protocol_handler.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/raw_protocol_handler.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/relay/relay_service.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/relay/relay_service.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/relay/relay_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/relay/relay_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/stun/stun_client.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/stun/stun_client.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/stun/stun_client.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/stun/stun_client.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/sync/anti_entropy.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/sync/anti_entropy.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/sync/anti_entropy.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/sync/anti_entropy.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/sync/membership_sync.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/sync/membership_sync.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/sync/membership_sync.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/sync/membership_sync.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/sync/merkle_tree.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/sync/merkle_tree.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/sync/merkle_tree.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/sync/merkle_tree.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/sync/sync_backend.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/sync/sync_backend.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/sync/sync_backend.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/sync/sync_backend.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/sync/sync_errors.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/sync/sync_errors.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/sync/sync_service.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/sync/sync_service.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/sync/sync_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/sync/sync_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/sync/version_vector.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/sync/version_vector.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/sync/version_vector.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/sync/version_vector.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/tcp/connector.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/tcp/connector.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/tcp/listener.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/tcp/listener.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/tcp/session.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/tcp/session.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/transport/address_resolver.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/transport/address_resolver.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/transport/dispatcher.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/transport/dispatcher.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/transport/selector.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/transport/selector.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/turn/turn_client.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/turn/turn_client.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/turn/turn_client.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/turn/turn_client.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/udp/discovery.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/udp/discovery.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/udp/gossip.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/udp/gossip.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/udp/heartbeat.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/udp/heartbeat.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/udp/heartbeat.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/udp/heartbeat.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/udp/heartbeat_service.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/udp/heartbeat_service.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/udp/heartbeat_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/udp/heartbeat_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/udp/udp_transport.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/udp/udp_transport.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/udp/udp_transport.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/udp/udp_transport.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/udp_server.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/udp_server.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/network/udp_server.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/network/udp_server.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/observability/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/observability/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/observability/http_server.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/observability/http_server.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/observability/http_server.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/observability/http_server.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/observability/metrics_server.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/observability/metrics_server.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/observability/metrics_server.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/observability/metrics_server.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/observability/otlp_exporter.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/observability/otlp_exporter.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/observability/otlp_exporter.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/observability/otlp_exporter.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/opcode/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/opcode/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/opcode/opcode.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/opcode/opcode.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/opcode/opcode_registry.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/opcode/opcode_registry.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/opcode/opcode_registry.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/opcode/opcode_registry.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/recovery/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/recovery/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/recovery/crl.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/recovery/crl.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/recovery/crl.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/recovery/crl.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/runtime/action_executor.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/action_executor.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/action_executor.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/action_executor.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/authority_mesh_service.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/authority_mesh_service.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/authority_mesh_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/authority_mesh_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contract_interface.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contract_interface.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contract_registry.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contract_registry.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contract_registry.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contract_registry.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contract_registry_service.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contract_registry_service.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contract_registry_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contract_registry_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contracts/bootstrap_contract.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contracts/bootstrap_contract.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contracts/bootstrap_contract.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contracts/bootstrap_contract.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contracts/deployment_contract.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contracts/deployment_contract.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contracts/deployment_contract.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contracts/deployment_contract.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contracts/echo_contract.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contracts/echo_contract.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contracts/file_contract.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contracts/file_contract.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contracts/file_contract.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contracts/file_contract.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contracts/governance_contract.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contracts/governance_contract.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contracts/governance_contract.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contracts/governance_contract.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contracts/join_contract.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contracts/join_contract.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contracts/join_contract.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contracts/join_contract.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contracts/process_contract.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contracts/process_contract.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contracts/process_contract.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contracts/process_contract.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contracts/recovery_contract.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contracts/recovery_contract.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contracts/recovery_contract.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contracts/recovery_contract.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contracts/trust_contract.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contracts/trust_contract.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/contracts/trust_contract.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/contracts/trust_contract.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/dispatcher.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/dispatcher.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/dispatcher.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/dispatcher.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/engine/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/engine/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/runtime/engine/SmoRuntimeEngineConfig.cmake.in](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/engine/SmoRuntimeEngineConfig.cmake.in) | project | path inventory only; no current C++ syntax extraction |
| [core/runtime/event_bus.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/event_bus.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/event_bus.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/event_bus.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/event_registry_service.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/event_registry_service.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/event_registry_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/event_registry_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/event_store.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/event_store.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/event_store.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/event_store.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/execution_engine.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/execution_engine.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/execution_engine.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/execution_engine.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/governance_middleware_service.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/governance_middleware_service.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/governance_middleware_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/governance_middleware_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/history.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/history.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/history.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/history.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/middleware.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/middleware.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/middleware.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/middleware.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/middleware_pipeline.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/middleware_pipeline.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/middleware_pipeline.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/middleware_pipeline.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/node_runtime.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/node_runtime.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/node_runtime.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/node_runtime.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/output_manager.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/output_manager.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/output_manager.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/output_manager.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/plan_executor.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/plan_executor.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/plan_executor.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/plan_executor.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/policy_middleware.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/policy_middleware.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/policy_middleware.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/policy_middleware.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/protocol_service.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/protocol_service.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/protocol_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/protocol_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/recovery_trust_service.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/recovery_trust_service.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/recovery_trust_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/recovery_trust_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/runtime_bridge.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/runtime_bridge.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/runtime_bridge.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/runtime_bridge.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/runtime_context.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/runtime_context.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/runtime_context.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/runtime_context.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/runtime_kernel.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/runtime_kernel.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/runtime_kernel.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/runtime_kernel.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/runtime_kernel_service.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/runtime_kernel_service.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/runtime_kernel_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/runtime_kernel_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/runtime_request.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/runtime_request.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/runtime_types.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/runtime_types.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/scheduler.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/scheduler.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/scheduler.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/scheduler.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/service_registry.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/service_registry.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/services/audit_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/services/audit_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/services/clock_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/services/clock_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/services/crypto_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/services/crypto_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/services/file_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/services/file_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/services/history_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/services/history_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/services/identity_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/services/identity_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/services/logger_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/services/logger_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/services/metrics_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/services/metrics_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/services/network_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/services/network_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/services/random_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/services/random_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/services/scheduler_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/services/scheduler_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/services/storage_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/services/storage_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/services/transport_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/services/transport_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/services/vault_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/services/vault_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/session_manager_service.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/session_manager_service.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/session_manager_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/session_manager_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/span.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/span.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/structured_logger.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/structured_logger.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/structured_logger.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/structured_logger.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/sync_delta_service.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/sync_delta_service.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/sync_delta_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/sync_delta_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/telemetry.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/telemetry.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/telemetry.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/telemetry.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/telemetry_service.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/telemetry_service.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/telemetry_service.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/telemetry_service.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/wasm/wasm_host_functions.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/wasm/wasm_host_functions.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/runtime/wasm/wasm_runtime.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/runtime/wasm/wasm_runtime.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/select/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/select/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/select/query_parser.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/select/query_parser.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/select/query_parser.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/select/query_parser.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/select/selector.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/select/selector.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/select/selector.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/select/selector.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/session/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/session/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/session/channel.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/session/channel.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/session/channel.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/session/channel.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/session/session.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/session/session.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/session/session.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/session/session.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/session/session.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/session/session.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/session/session_crypto_context.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/session/session_crypto_context.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/session/session_crypto_context.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/session/session_crypto_context.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/session/session_id.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/session/session_id.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/session/session_id.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/session/session_id.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/session/session_security.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/session/session_security.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/session/session_security.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/session/session_security.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/state/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/state/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/state/state.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/state/state.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/storage/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/storage/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/storage/audit_store.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/storage/audit_store.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/storage/audit_store.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/storage/audit_store.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/storage/database.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/storage/database.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/storage/database.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/storage/database.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/storage/manifest_store.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/storage/manifest_store.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/storage/manifest_store.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/storage/manifest_store.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/storage/migration.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/storage/migration.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/storage/migration.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/storage/migration.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/storage/schemas.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/storage/schemas.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/storage/sqlite_store.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/storage/sqlite_store.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/storage/sqlite_store.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/storage/sqlite_store.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/storage/store_id.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/storage/store_id.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/transport/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/transport/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/transport/framing.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/transport/framing.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/transport/framing.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/transport/framing.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/transport/portable/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/transport/portable/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/transport/secure_session.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/transport/secure_session.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/transport/secure_session.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/transport/secure_session.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/transport/socket_platform.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/transport/socket_platform.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/transport/socket_platform.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/transport/socket_platform.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/transport/tcp_transport.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/transport/tcp_transport.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/transport/tcp_transport.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/transport/tcp_transport.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/transport/transport.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/transport/transport.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/transport/transport.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/transport/transport.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/trust/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/trust/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [core/trust/trust.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/trust/trust.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/trust/trust.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/trust/trust.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/trust/witness.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/trust/witness.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/trust/witness.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/trust/witness.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [core/types.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/core/types.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [deployments/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/deployments/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [deployments/demo/Dockerfile](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/deployments/demo/Dockerfile) | project | path inventory only; no current C++ syntax extraction |
| [deployments/demo/docker-compose.yml](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/deployments/demo/docker-compose.yml) | project | path inventory only; no current C++ syntax extraction |
| [deployments/demo/scripts/demo.sh](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/deployments/demo/scripts/demo.sh) | project | path inventory only; no current C++ syntax extraction |
| [deployments/demo/scripts/entrypoint.sh](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/deployments/demo/scripts/entrypoint.sh) | project | path inventory only; no current C++ syntax extraction |
| [deployments/demo/scripts/test-e2e.sh](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/deployments/demo/scripts/test-e2e.sh) | project | path inventory only; no current C++ syntax extraction |
| [docker-compose.yml](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docker-compose.yml) | project | path inventory only; no current C++ syntax extraction |
| [docs/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/.gitkeep) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/.vitepress/config.mjs](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/.vitepress/config.mjs) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/.vitepress/theme/DocumentationLibrary.vue](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/.vitepress/theme/DocumentationLibrary.vue) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/.vitepress/theme/MeshHero.vue](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/.vitepress/theme/MeshHero.vue) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/.vitepress/theme/index.mjs](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/.vitepress/theme/index.mjs) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/.vitepress/theme/style.css](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/.vitepress/theme/style.css) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/.vitepress/theme/useHorizontalScroll.mjs](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/.vitepress/theme/useHorizontalScroll.mjs) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/api/index.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/api/index.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/archive/README.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/README.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/architecture/ARCHITECTURE.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/architecture/ARCHITECTURE.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/architecture/ARCHITECTURE_SUMMARY.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/architecture/ARCHITECTURE_SUMMARY.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/architecture/MASTER_SYSTEM_MAP.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/architecture/MASTER_SYSTEM_MAP.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/architecture/analysis/GOD_OBJECT_ANALYSIS.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/architecture/analysis/GOD_OBJECT_ANALYSIS.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/architecture/analysis/GOD_OBJECT_ANALYSIS_FULL.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/architecture/analysis/GOD_OBJECT_ANALYSIS_FULL.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/architecture/analysis/GOD_OBJECT_CLEANUP_PLAN.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/architecture/analysis/GOD_OBJECT_CLEANUP_PLAN.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0033_CLI_THREE_MODE_ARCHITECTURE.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0033_CLI_THREE_MODE_ARCHITECTURE.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0034_UX_MESH_CONTEXT.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0034_UX_MESH_CONTEXT.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0035_PKI_GOVERNANCE.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0035_PKI_GOVERNANCE.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0036_JOIN_TOKEN_BOOTSTRAP.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0036_JOIN_TOKEN_BOOTSTRAP.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0037_WIRING_BRIDGE.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0037_WIRING_BRIDGE.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0039_Mesh_Lifecycle_Complete.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0039_Mesh_Lifecycle_Complete.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0040_Release_0.0.1_Plan.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0040_Release_0.0.1_Plan.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0041_v0.0.2_Plan.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0041_v0.0.2_Plan.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0042_v0.0.3_Plan.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0042_v0.0.3_Plan.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0043_v0.0.2_Execution.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0043_v0.0.2_Execution.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0044_ClangTidy_Build_Integration.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0044_ClangTidy_Build_Integration.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0045_v0.0.3_3Node_Mesh_Scenario.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0045_v0.0.3_3Node_Mesh_Scenario.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0045_v0.0.3_Implementation_Plan.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0045_v0.0.3_Implementation_Plan.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0046_RFC_Compliance_Audit_Hardening_Plan.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0046_RFC_Compliance_Audit_Hardening_Plan.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0047_Packet_Authentication_G3_Architecture.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0047_Packet_Authentication_G3_Architecture.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0048_Local_PQ_Handshake_Debug.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0048_Local_PQ_Handshake_Debug.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0049_Post_Refactor_Modularization_Audit.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0049_Post_Refactor_Modularization_Audit.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0050_v0.0.4_NAT_Traversal_Plan.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0050_v0.0.4_NAT_Traversal_Plan.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0051_v0.0.5_Research_Report.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0051_v0.0.5_Research_Report.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0052_v0.0.5_Implementation_Plan.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0052_v0.0.5_Implementation_Plan.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0053_v0.0.6_Research_Report.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0053_v0.0.6_Research_Report.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0054_v0.0.6_Implementation_Plan.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0054_v0.0.6_Implementation_Plan.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0055_v0.0.7_Research_Report.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0055_v0.0.7_Research_Report.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/discussions/DISCUSSION_0056_v0.0.7_Implementation_Plan.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/discussions/DISCUSSION_0056_v0.0.7_Implementation_Plan.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/manual/test_local_ab.sh](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/manual/test_local_ab.sh) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/manual/test_local_abc.sh](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/manual/test_local_abc.sh) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/migrations.json](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/migrations.json) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/planning/DECISIONS_NEEDED.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/planning/DECISIONS_NEEDED.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/planning/DEPLOYMENT_GUIDE.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/planning/DEPLOYMENT_GUIDE.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/planning/DISCUSSION_Protocol_Auth_Transport_NET.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/planning/DISCUSSION_Protocol_Auth_Transport_NET.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/planning/IMPLEMENT.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/planning/IMPLEMENT.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/planning/PLAN.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/planning/PLAN.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/planning/SPRINT-5.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/planning/SPRINT-5.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/planning/SPRINT_37_STATUS.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/planning/SPRINT_37_STATUS.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/planning/STABILITY.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/planning/STABILITY.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/.vscode/c_cpp_properties.json](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/.vscode/c_cpp_properties.json) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/ANALYSIS.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/ANALYSIS.md) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/ANALYSIS_FINAL_DETAILED.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/ANALYSIS_FINAL_DETAILED.md) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/ANALYSIS_INDEX.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/ANALYSIS_INDEX.md) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/CMakeLists.txt) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/CODEBASE_ANALYSIS_DETAILED.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/CODEBASE_ANALYSIS_DETAILED.md) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/FINAL_ANALYSIS_SUMMARY.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/FINAL_ANALYSIS_SUMMARY.md) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/FINDINGS_DETAILED.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/FINDINGS_DETAILED.txt) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/FINDINGS_SUMMARY.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/FINDINGS_SUMMARY.txt) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/FIXES_APPLIED.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/FIXES_APPLIED.txt) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/LOG_ANALYSIS_DETAILED.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/LOG_ANALYSIS_DETAILED.md) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/QUICK_FINDINGS.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/QUICK_FINDINGS.txt) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/QUICK_REFERENCE.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/QUICK_REFERENCE.txt) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/QUICK_REFERENCE_ISSUES.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/QUICK_REFERENCE_ISSUES.txt) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/README_ANALYSIS.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/README_ANALYSIS.md) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/README_REAL_WIRE.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/README_REAL_WIRE.md) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/REPORT.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/REPORT.md) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/configs/config.json](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/configs/config.json) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/headers/CommandHandler.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/headers/CommandHandler.hpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/headers/CryptoCore.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/headers/CryptoCore.hpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/headers/FileManager.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/headers/FileManager.hpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/headers/NetworkEngine.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/headers/NetworkEngine.hpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/headers/NodeInitializer.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/headers/NodeInitializer.hpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/headers/Protocol.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/headers/Protocol.hpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/headers/ProtocolManager.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/headers/ProtocolManager.hpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/headers/RelayManager.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/headers/RelayManager.hpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/headers/RoutingTable.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/headers/RoutingTable.hpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/headers/SecurityUtils.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/headers/SecurityUtils.hpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/headers/SessionManager.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/headers/SessionManager.hpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/headers/TerminalInput.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/headers/TerminalInput.hpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/headers/UPnPHelper.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/headers/UPnPHelper.hpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/headers/VerificationManager.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/headers/VerificationManager.hpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/headers/Web3Manager.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/headers/Web3Manager.hpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/headers/base64.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/headers/base64.hpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/headers/json.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/headers/json.hpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/main.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/main.cpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/main2.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/main2.cpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/nodes.json.bak](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/nodes.json.bak) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/shellmap/shared/largefile.bin](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/shellmap/shared/largefile.bin) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/shellmap/shared/test.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/shellmap/shared/test.txt) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/shellmap/shared/testfile.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/shellmap/shared/testfile.txt) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/shellmap/shared/welcome.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/shellmap/shared/welcome.txt) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/shellmap/system/config.json](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/shellmap/system/config.json) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/shellmap/system/falcon_priv.key](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/shellmap/system/falcon_priv.key) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/shellmap/system/falcon_pub.key](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/shellmap/system/falcon_pub.key) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/shellmap/system/kyber_priv.key](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/shellmap/system/kyber_priv.key) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/shellmap/system/kyber_pub.key](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/shellmap/system/kyber_pub.key) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/src/CommandHandler.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/src/CommandHandler.cpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/src/ProtocolManager.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/src/ProtocolManager.cpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/src/ProtocolManager.cpp.bak](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/src/ProtocolManager.cpp.bak) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/src/RelayManager.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/src/RelayManager.cpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/src/SessionManager.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/src/SessionManager.cpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/src/SessionManager.cpp.bak](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/src/SessionManager.cpp.bak) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/src/VerificationManager.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/src/VerificationManager.cpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/src/Web3Manager.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/src/Web3Manager.cpp) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/OLD_SHELLMAP/test_commands.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/OLD_SHELLMAP/test_commands.txt) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/reference/REFERENCE.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/reference/REFERENCE.md) | historical-reference | path inventory only; no current C++ syntax extraction |
| [docs/archive/specification/SPEC.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/archive/specification/SPEC.md) | archive | path inventory only; no current C++ syntax extraction |
| [docs/ascii-art-logo.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/ascii-art-logo.txt) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/decisions/0001-repository-organization.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/decisions/0001-repository-organization.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/decisions/0002-consistency-safety-and-verification.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/decisions/0002-consistency-safety-and-verification.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/design/afm-design-notes.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/design/afm-design-notes.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/design/mesh-execution-code-coverage.json](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/design/mesh-execution-code-coverage.json) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/design/mesh-execution-source-trace.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/design/mesh-execution-source-trace.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/design/process.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/design/process.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/design/rfc-register.json](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/design/rfc-register.json) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/design/rfcs.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/design/rfcs.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/design/specification.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/design/specification.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/development/benchmarks.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/development/benchmarks.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/development/documentation.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/development/documentation.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/development/platform-helpers.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/development/platform-helpers.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/development/repository-layout.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/development/repository-layout.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/development/setup.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/development/setup.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/development/testing.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/development/testing.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/development/workflow.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/development/workflow.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/guide/architecture.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/guide/architecture.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/history/index.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/history/index.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/index.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/index.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/library/index.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/library/index.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/package-lock.json](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/package-lock.json) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/package.json](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/package.json) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/project/audit-2026-11-29.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/project/audit-2026-11-29.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/project/ci-status.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/project/ci-status.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/project/community.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/project/community.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/project/core-wiring-investigation.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/project/core-wiring-investigation.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/project/crypto-agility.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/project/crypto-agility.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/project/helper-provenance.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/project/helper-provenance.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/project/history-evidence.json](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/project/history-evidence.json) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/project/quality-audit.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/project/quality-audit.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/project/roadmap.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/project/roadmap.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/project/status.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/project/status.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/project/support.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/project/support.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/project/third-party.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/project/third-party.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/project/timeline.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/project/timeline.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/project/versioning.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/project/versioning.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/public/icons/arrow-left.svg](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/public/icons/arrow-left.svg) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/public/icons/arrow-right.svg](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/public/icons/arrow-right.svg) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/public/logo.svg](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/public/logo.svg) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/public/missing-document-image.svg](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/public/missing-document-image.svg) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/templates/handoff.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/templates/handoff.md) | documentation | path inventory only; no current C++ syntax extraction |
| [docs/templates/rfc.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/docs/templates/rfc.md) | documentation | path inventory only; no current C++ syntax extraction |
| [examples/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/examples/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [examples/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/examples/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [examples/runtime_embedding.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/examples/runtime_embedding.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [packaging/rpm/changelog](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/packaging/rpm/changelog) | project | path inventory only; no current C++ syntax extraction |
| [packaging/rpm/smo.spec](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/packaging/rpm/smo.spec) | project | path inventory only; no current C++ syntax extraction |
| [plugins/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/plugins/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [protocol/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [protocol/README.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/README.md) | project | path inventory only; no current C++ syntax extraction |
| [protocol/encryption/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/encryption/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [protocol/encryption/encryption.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/encryption/encryption.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [protocol/encryption/encryption.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/encryption/encryption.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [protocol/packet/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/packet/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [protocol/packet/packet.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/packet/packet.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [protocol/packet/packet.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/packet/packet.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [protocol/packet/packet_crypto.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/packet/packet_crypto.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [protocol/packet/packet_crypto.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/packet/packet_crypto.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [protocol/packet/packet_route.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/packet/packet_route.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [protocol/packet/packet_route.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/packet/packet_route.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [protocol/replay/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/replay/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [protocol/replay/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/replay/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [protocol/replay/replay.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/replay/replay.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [protocol/replay/replay.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/replay/replay.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [protocol/schema/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/schema/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [protocol/schema/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/schema/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [protocol/schema/schema.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/schema/schema.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [protocol/schema/schema.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/schema/schema.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [protocol/signing/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/signing/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [protocol/signing/signing.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/signing/signing.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [protocol/signing/signing.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/protocol/signing/signing.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [providers/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/providers/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [providers/blake3_provider/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/providers/blake3_provider/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [providers/blake3_provider/blake3_provider.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/providers/blake3_provider/blake3_provider.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [providers/blake3_provider/blake3_provider.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/providers/blake3_provider/blake3_provider.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [providers/suite1_classical/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/providers/suite1_classical/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [providers/suite1_classical/suite1_classical_provider.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/providers/suite1_classical/suite1_classical_provider.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [providers/suite1_classical/suite1_classical_provider.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/providers/suite1_classical/suite1_classical_provider.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [providers/suite2_modern/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/providers/suite2_modern/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [providers/suite2_modern/suite2_modern_provider.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/providers/suite2_modern/suite2_modern_provider.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [providers/suite2_modern/suite2_modern_provider.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/providers/suite2_modern/suite2_modern_provider.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [providers/suite3_purepqc/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/providers/suite3_purepqc/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [providers/suite3_purepqc/suite3_purepqc_provider.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/providers/suite3_purepqc/suite3_purepqc_provider.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [providers/suite3_purepqc/suite3_purepqc_provider.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/providers/suite3_purepqc/suite3_purepqc_provider.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [runtime/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [runtime/README.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/README.md) | project | path inventory only; no current C++ syntax extraction |
| [runtime/audit/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/audit/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [runtime/audit/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/audit/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [runtime/fsm/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/fsm/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [runtime/fsm/consensus_fsm/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/fsm/consensus_fsm/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [runtime/fsm/consensus_fsm/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/fsm/consensus_fsm/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [runtime/fsm/fsm.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/fsm/fsm.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [runtime/fsm/mesh_fsm/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/fsm/mesh_fsm/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [runtime/fsm/mesh_fsm/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/fsm/mesh_fsm/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [runtime/fsm/node_fsm/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/fsm/node_fsm/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [runtime/fsm/node_fsm/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/fsm/node_fsm/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [runtime/fsm/transitions/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/fsm/transitions/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [runtime/fsm/transitions/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/fsm/transitions/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [runtime/recovery/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/recovery/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [runtime/recovery/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/recovery/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [runtime/scheduler/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/scheduler/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [runtime/scheduler/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/scheduler/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [runtime/workerpool/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/workerpool/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [runtime/workerpool/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/workerpool/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [runtime/workerpool/workerpool.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/workerpool/workerpool.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [runtime/workerpool/workerpool.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/runtime/workerpool/workerpool.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [scripts/build-doc-library.mjs](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/build-doc-library.mjs) | project | path inventory only; no current C++ syntax extraction |
| [scripts/chaos-test.sh](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/chaos-test.sh) | project | path inventory only; no current C++ syntax extraction |
| [scripts/check-benchmarks.py](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/check-benchmarks.py) | project | path inventory only; no current C++ syntax extraction |
| [scripts/check-community.mjs](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/check-community.mjs) | project | path inventory only; no current C++ syntax extraction |
| [scripts/check-doc-library.mjs](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/check-doc-library.mjs) | project | path inventory only; no current C++ syntax extraction |
| [scripts/check-doc-site.mjs](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/check-doc-site.mjs) | project | path inventory only; no current C++ syntax extraction |
| [scripts/check-repository.mjs](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/check-repository.mjs) | project | path inventory only; no current C++ syntax extraction |
| [scripts/collect-docs-licenses.mjs](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/collect-docs-licenses.mjs) | project | path inventory only; no current C++ syntax extraction |
| [scripts/deploy-cloud.sh](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/deploy-cloud.sh) | project | path inventory only; no current C++ syntax extraction |
| [scripts/deploy-local.sh](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/deploy-local.sh) | project | path inventory only; no current C++ syntax extraction |
| [scripts/deploy.sh](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/deploy.sh) | project | path inventory only; no current C++ syntax extraction |
| [scripts/openvpn/client.conf](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/openvpn/client.conf) | project | path inventory only; no current C++ syntax extraction |
| [scripts/openvpn/server.conf](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/openvpn/server.conf) | project | path inventory only; no current C++ syntax extraction |
| [scripts/rebuild-history.mjs](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/rebuild-history.mjs) | project | path inventory only; no current C++ syntax extraction |
| [scripts/record-benchmark-provenance.py](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/record-benchmark-provenance.py) | project | path inventory only; no current C++ syntax extraction |
| [scripts/run-ctest.py](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/run-ctest.py) | project | path inventory only; no current C++ syntax extraction |
| [scripts/setup-docs.ps1](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/setup-docs.ps1) | project | path inventory only; no current C++ syntax extraction |
| [scripts/setup-openvpn-pki.sh](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/setup-openvpn-pki.sh) | project | path inventory only; no current C++ syntax extraction |
| [scripts/smo-node.service](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/smo-node.service) | project | path inventory only; no current C++ syntax extraction |
| [scripts/tests/test_benchmark_provenance.py](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/tests/test_benchmark_provenance.py) | project | path inventory only; no current C++ syntax extraction |
| [scripts/tests/test_benchmarks.py](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/tests/test_benchmarks.py) | project | path inventory only; no current C++ syntax extraction |
| [scripts/tests/test_run_ctest.py](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/tests/test_run_ctest.py) | project | path inventory only; no current C++ syntax extraction |
| [scripts/update-rfc-register.mjs](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/scripts/update-rfc-register.mjs) | project | path inventory only; no current C++ syntax extraction |
| [sdk/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/sdk/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [sdk/README.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/sdk/README.md) | project | path inventory only; no current C++ syntax extraction |
| [sdk/client/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/sdk/client/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [sdk/client/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/sdk/client/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [sdk/client/client.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/sdk/client/client.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [sdk/plugin/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/sdk/plugin/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [sdk/plugin/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/sdk/plugin/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [sdk/plugin/plugin.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/sdk/plugin/plugin.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [storage/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [storage/README.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/README.md) | project | path inventory only; no current C++ syntax extraction |
| [storage/audit_store/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/audit_store/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [storage/audit_store/audit_store.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/audit_store/audit_store.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [storage/audit_store/audit_store.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/audit_store/audit_store.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [storage/dag_store/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/dag_store/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [storage/dag_store/dag_store.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/dag_store/dag_store.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [storage/dag_store/dag_store.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/dag_store/dag_store.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [storage/node_store/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/node_store/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [storage/node_store/node_store.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/node_store/node_store.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [storage/node_store/node_store.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/node_store/node_store.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [storage/policy_store/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/policy_store/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [storage/policy_store/policy_store.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/policy_store/policy_store.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [storage/policy_store/policy_store.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/policy_store/policy_store.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [storage/session_store/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/session_store/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [storage/session_store/session_store.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/session_store/session_store.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [storage/session_store/session_store.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/session_store/session_store.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [storage/storage.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/storage.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [storage/trust_store/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/trust_store/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [storage/trust_store/trust_store.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/trust_store/trust_store.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [storage/trust_store/trust_store.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/storage/trust_store/trust_store.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/CMakeLists.txt) | tests | path inventory only; no current C++ syntax extraction |
| [tests/adversarial/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/adversarial/.gitkeep) | tests | path inventory only; no current C++ syntax extraction |
| [tests/adversarial/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/adversarial/CMakeLists.txt) | tests | path inventory only; no current C++ syntax extraction |
| [tests/chaos/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/chaos/.gitkeep) | tests | path inventory only; no current C++ syntax extraction |
| [tests/chaos/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/chaos/CMakeLists.txt) | tests | path inventory only; no current C++ syntax extraction |
| [tests/ctest-scopes.json](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/ctest-scopes.json) | tests | path inventory only; no current C++ syntax extraction |
| [tests/integration/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/integration/.gitkeep) | tests | path inventory only; no current C++ syntax extraction |
| [tests/integration/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/integration/CMakeLists.txt) | tests | path inventory only; no current C++ syntax extraction |
| [tests/integration/observability_component/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/integration/observability_component/CMakeLists.txt) | tests | path inventory only; no current C++ syntax extraction |
| [tests/integration/observability_component/main.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/integration/observability_component/main.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/integration/runtime_package_consumer/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/integration/runtime_package_consumer/CMakeLists.txt) | tests | path inventory only; no current C++ syntax extraction |
| [tests/integration/runtime_package_consumer/main.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/integration/runtime_package_consumer/main.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/integration/smoke_test.sh](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/integration/smoke_test.sh) | tests | path inventory only; no current C++ syntax extraction |
| [tests/integration/test_runtime_embedding.py](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/integration/test_runtime_embedding.py) | tests | path inventory only; no current C++ syntax extraction |
| [tests/integration/test_tcp_portability.py](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/integration/test_tcp_portability.py) | tests | path inventory only; no current C++ syntax extraction |
| [tests/mesh/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/mesh/.gitkeep) | tests | path inventory only; no current C++ syntax extraction |
| [tests/mesh/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/mesh/CMakeLists.txt) | tests | path inventory only; no current C++ syntax extraction |
| [tests/replay/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/replay/.gitkeep) | tests | path inventory only; no current C++ syntax extraction |
| [tests/replay/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/replay/CMakeLists.txt) | tests | path inventory only; no current C++ syntax extraction |
| [tests/unit/core/authority/test_authority_key_handling.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/authority/test_authority_key_handling.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/certificate/test_certificate.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/certificate/test_certificate.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/contract/test_contract.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/contract/test_contract.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/crypto/test_crypto.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/crypto/test_crypto.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/crypto/test_shamir.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/crypto/test_shamir.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/discovery/test_discovery.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/discovery/test_discovery.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/errors/test_error.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/errors/test_error.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/federation/test_cross_mesh_e2e.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/federation/test_cross_mesh_e2e.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/federation/test_cross_mesh_router.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/federation/test_cross_mesh_router.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/federation/test_federation_handshake.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/federation/test_federation_handshake.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/federation/test_gateway.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/federation/test_gateway.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/federation/test_policy_federation.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/federation/test_policy_federation.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/fsm/test_fsm.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/fsm/test_fsm.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/genesis/test_recovery_package.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/genesis/test_recovery_package.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/governance/test_governance.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/governance/test_governance.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/identity/test_identity.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/identity/test_identity.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/mesh/test_mesh_fsm.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/mesh/test_mesh_fsm.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/network/test_listener_bindings.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/network/test_listener_bindings.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/runtime/test_event_store.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/runtime/test_event_store.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/runtime/test_execution_engine.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/runtime/test_execution_engine.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/runtime/test_history.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/runtime/test_history.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/runtime/test_next_actions.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/runtime/test_next_actions.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/runtime/test_node_runtime_lifecycle.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/runtime/test_node_runtime_lifecycle.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/runtime/test_runtime_context.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/runtime/test_runtime_context.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/runtime/test_runtime_kernel_service.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/runtime/test_runtime_kernel_service.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/runtime/test_scheduler.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/runtime/test_scheduler.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/runtime/test_telemetry_health.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/runtime/test_telemetry_health.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/session/test_session.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/session/test_session.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/session/test_session_security.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/session/test_session_security.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/storage/test_storage.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/storage/test_storage.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/transport/test_p0_s6_e2e.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/transport/test_p0_s6_e2e.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/transport/test_secure_session.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/transport/test_secure_session.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/transport/test_tcp_portability.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/transport/test_tcp_portability.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/transport/test_transport.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/transport/test_transport.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/core/trust/test_trust.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/core/trust/test_trust.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/protocol/test_negative.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/protocol/test_negative.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/protocol/test_packet_crypto.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/protocol/test_packet_crypto.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/protocol/test_pct.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/protocol/test_pct.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/protocol/test_protocol.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/protocol/test_protocol.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/protocol/test_replay_enforcement.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/protocol/test_replay_enforcement.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/storage/test_storage_stores.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/storage/test_storage_stores.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/tooling/test_clipboard.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/tooling/test_clipboard.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/tooling/test_line_editor.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/tooling/test_line_editor.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/transport/test_transport_highlevel.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/transport/test_transport_highlevel.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/unit/transport/test_transport_minimal.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/unit/transport/test_transport_minimal.cpp) | tests | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tests/wan/docker-compose.yml](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/wan/docker-compose.yml) | tests | path inventory only; no current C++ syntax extraction |
| [tests/wan/scripts/wan_test.sh](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tests/wan/scripts/wan_test.sh) | tests | path inventory only; no current C++ syntax extraction |
| [third_party/DEPS.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/DEPS.md) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/blake3/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/blake3/CMakeLists.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/blake3/README.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/blake3/README.md) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/blake3/blake3.c](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/blake3/blake3.c) | third-party-boundary | literal include extraction; vendor C/C++ type bodies not in project class atlas |
| [third_party/blake3/blake3.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/blake3/blake3.h) | third-party-boundary | literal include extraction; vendor C/C++ type bodies not in project class atlas |
| [third_party/blake3/blake3_avx2.c](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/blake3/blake3_avx2.c) | third-party-boundary | literal include extraction; vendor C/C++ type bodies not in project class atlas |
| [third_party/blake3/blake3_avx2_x86-64_unix.S](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/blake3/blake3_avx2_x86-64_unix.S) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/blake3/blake3_avx512.c](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/blake3/blake3_avx512.c) | third-party-boundary | literal include extraction; vendor C/C++ type bodies not in project class atlas |
| [third_party/blake3/blake3_avx512_x86-64_unix.S](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/blake3/blake3_avx512_x86-64_unix.S) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/blake3/blake3_dispatch.c](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/blake3/blake3_dispatch.c) | third-party-boundary | literal include extraction; vendor C/C++ type bodies not in project class atlas |
| [third_party/blake3/blake3_impl.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/blake3/blake3_impl.h) | third-party-boundary | literal include extraction; vendor C/C++ type bodies not in project class atlas |
| [third_party/blake3/blake3_neon.c](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/blake3/blake3_neon.c) | third-party-boundary | literal include extraction; vendor C/C++ type bodies not in project class atlas |
| [third_party/blake3/blake3_portable.c](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/blake3/blake3_portable.c) | third-party-boundary | literal include extraction; vendor C/C++ type bodies not in project class atlas |
| [third_party/blake3/blake3_sse2.c](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/blake3/blake3_sse2.c) | third-party-boundary | literal include extraction; vendor C/C++ type bodies not in project class atlas |
| [third_party/blake3/blake3_sse2_x86-64_unix.S](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/blake3/blake3_sse2_x86-64_unix.S) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/blake3/blake3_sse41.c](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/blake3/blake3_sse41.c) | third-party-boundary | literal include extraction; vendor C/C++ type bodies not in project class atlas |
| [third_party/blake3/blake3_sse41_x86-64_unix.S](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/blake3/blake3_sse41_x86-64_unix.S) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/dependencies.json](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/dependencies.json) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/liboqs/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/liboqs/CMakeLists.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/licenses/benchmark.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/licenses/benchmark.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/licenses/blake3.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/licenses/blake3.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/licenses/catch2.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/licenses/catch2.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/licenses/fmt.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/licenses/fmt.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/licenses/googletest.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/licenses/googletest.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/licenses/liboqs.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/licenses/liboqs.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/licenses/lucide.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/licenses/lucide.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/licenses/markdown-it.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/licenses/markdown-it.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/licenses/monocypher.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/licenses/monocypher.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/licenses/sanitize-html.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/licenses/sanitize-html.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/licenses/simdjson.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/licenses/simdjson.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/licenses/spdlog.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/licenses/spdlog.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/licenses/vitepress.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/licenses/vitepress.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/licenses/yaml-cpp.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/licenses/yaml-cpp.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/licenses/yaml.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/licenses/yaml.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/monocypher/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/monocypher/CMakeLists.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/monocypher/monocypher.c](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/monocypher/monocypher.c) | third-party-boundary | literal include extraction; vendor C/C++ type bodies not in project class atlas |
| [third_party/monocypher/monocypher.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/monocypher/monocypher.h) | third-party-boundary | literal include extraction; vendor C/C++ type bodies not in project class atlas |
| [third_party/sqlite3/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/sqlite3/CMakeLists.txt) | third-party-boundary | path inventory only; no current C++ syntax extraction |
| [third_party/sqlite3/sqlite3.c](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/sqlite3/sqlite3.c) | third-party-boundary | literal include extraction; vendor C/C++ type bodies not in project class atlas |
| [third_party/sqlite3/sqlite3.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/sqlite3/sqlite3.h) | third-party-boundary | literal include extraction; vendor C/C++ type bodies not in project class atlas |
| [third_party/sqlite3/sqlite3ext.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/third_party/sqlite3/sqlite3ext.h) | third-party-boundary | literal include extraction; vendor C/C++ type bodies not in project class atlas |
| [tooling/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tooling/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [tooling/README.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tooling/README.md) | project | path inventory only; no current C++ syntax extraction |
| [tooling/audit-viewer/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tooling/audit-viewer/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [tooling/audit-viewer/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tooling/audit-viewer/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [tooling/clipboard.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tooling/clipboard.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tooling/metrics/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tooling/metrics/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [tooling/metrics/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tooling/metrics/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [tooling/platform/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tooling/platform/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [tooling/platform/clipboard.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tooling/platform/clipboard.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tooling/platform/clipboard.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tooling/platform/clipboard.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tooling/platform/clipboard_detail.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tooling/platform/clipboard_detail.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tooling/platform/line_editor.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tooling/platform/line_editor.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tooling/platform/line_editor.hpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tooling/platform/line_editor.hpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [tooling/profiling/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tooling/profiling/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [tooling/profiling/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tooling/profiling/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [tooling/tracing/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tooling/tracing/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [tooling/tracing/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/tooling/tracing/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [transport/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/transport/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [transport/README.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/transport/README.md) | project | path inventory only; no current C++ syntax extraction |
| [transport/framing/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/transport/framing/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [transport/framing/framing.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/transport/framing/framing.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [transport/framing/framing.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/transport/framing/framing.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [transport/quic/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/transport/quic/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [transport/quic/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/transport/quic/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [transport/relay/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/transport/relay/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [transport/relay/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/transport/relay/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [transport/serialization/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/transport/serialization/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [transport/serialization/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/transport/serialization/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [transport/serialization/serialization.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/transport/serialization/serialization.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [transport/tcp/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/transport/tcp/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [transport/tcp/tcp_transport.cpp](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/transport/tcp/tcp_transport.cpp) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [transport/tcp/tcp_transport.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/transport/tcp/tcp_transport.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [transport/transport.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/transport/transport.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |
| [trust/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/trust/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [trust/README.md](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/trust/README.md) | project | path inventory only; no current C++ syntax extraction |
| [trust/decay/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/trust/decay/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [trust/decay/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/trust/decay/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [trust/exchange/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/trust/exchange/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [trust/exchange/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/trust/exchange/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [trust/scoring/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/trust/scoring/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [trust/scoring/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/trust/scoring/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [trust/store/.gitkeep](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/trust/store/.gitkeep) | project | path inventory only; no current C++ syntax extraction |
| [trust/store/CMakeLists.txt](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/trust/store/CMakeLists.txt) | project | path inventory only; no current C++ syntax extraction |
| [trust/trust.h](https://github.com/diofteso/smoframework/blob/667c5c0d98ad5788d226b951abf61a0b30102562/trust/trust.h) | project | C++ concrete syntax tree; no preprocessor/semantic/type resolution |

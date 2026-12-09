# UML sequence — đường gọi source hiện tại

- Source baseline: **`667c5c0d98ad5788d226b951abf61a0b30102562`**, 2026-12-04.
- Trạng thái: **source-grounded reconstruction**, không phải RFC mới, desired
  architecture hay log trace thu được khi chạy sản phẩm.
- Machine index: [sequence-map.json](./sequence-map.json).
- Ngữ cảnh: [bản đồ thực thi](../distributed-work-model.md) và
  [truy nguyên thiết kế/implementation](../mesh-execution-source-trace.md).

## Cách đọc

Mũi tên là lời gọi/nhánh có thân hàm hoặc call site được đọc trong source. `alt`,
`opt`, `loop` nêu điều kiện thực tế; không tự thêm peer reply, manager, adapter
hay consumer để nối đường đang thiếu. Một return Error kết thúc invocation đó;
phần normal path phía sau chỉ áp dụng nếu stage thành công. Các group nhận dữ
liệu riêng không chứng minh dữ liệu từ group gửi trước đó đã được nhận end-to-end.

Một lifeline được ghi rõ dormant/unconnected chỉ cho thấy surface có source;
không biểu diễn một consumer giả. Không có màu "đã xong toàn bộ" hay việc compile
được tự nâng thành behavior đúng. Tập source được ghim commit; không có runtime
test/SSH/Linux attempt mới để tạo các sequence này.

## Chín sequence

| Sequence source | Entry / producer được dựng | Nhánh và điểm dừng cần giữ |
| --- | --- | --- |
| [CLI](./sequence-cli.puml) | `smo-cli main` → `CLIApplication::initialize/run` → REPL hoặc `run_command` → `IntentParser` → `execute_intent` | Handler chọn local/network theo nghiệp vụ; `network_execute` đi TCP/version/SecureSession/packet codec. Không tự chuyển CLI Intent sang compiler |
| [Packet → middleware → runtime](./sequence-network-runtime.puml) | Secure hook → `PacketDispatcher` → `ContractRegistryService::make_runtime_handler` → `MiddlewarePipeline::process` → `RuntimeBridge::bridge` | Session/channel special handlers tách nhánh; error returns; output trực tiếp hoặc host NextAction handling. Middleware có lời gọi, chưa phải chứng nhận authorization đúng |
| [Kernel / plan đồng bộ](./sequence-runtime-plan.puml) | Native host hoặc bridge → `RuntimeKernel::execute` → `PlanResolver` → inline `PlanExecutor` → registered contract | Resolve hai lần; ready/dependency loop; retry/compensation/optional step; direct contract callback; output/actions/metrics bước cuối; placeholder audit/collect/dispatch stages |
| [Lifecycle daemon](./sequence-daemon-lifecycle.puml) | `initialize` → `start` → `run` → `shutdown` qua facade và Impl | Optional UDP, mandatory TCP, warning-only ancillary setup, seed fallback, phase guards, ordered stop; destructor chỉ dọn network rồi member RAII |
| [UDP/TCP main loop](./sequence-daemon-io.puml) | `UdpServer::recv_once` và `ConnectionManager::accept_once` với hooks do NodeRuntime cung cấp | Ping/Pong, gossip type 0x08, discovery fallback, TCP SecureSession hook, dispatch error logging, loop sleep; không thêm plain accept path từ comment cũ |
| [Membership / gossip](./sequence-membership-gossip.puml) | HELLO/WELCOME → local MembershipTable; GossipEngine fanout và receive callback → MembershipSync; PeerStore flush | Discovery emission có optional pointer riêng; chỉ thấy daemon gắn pointer cho GossipEngine. Local successful send không chứng minh peer apply; không suy mapping quorum |
| [Scheduled sync / anti-entropy](./sequence-sync-anti-entropy.puml) | `SyncService::tick` → registered delta callbacks; periodic `AntiEntropyService::tick` | Ghi đúng literal flag mask; routing/contracts callbacks stub, manifest receive chỉ log; empty daemon backend; anti-entropy dừng ở payload/log/counter, không vẽ repair ack giả |
| [Governance](./sequence-governance.puml) | Local CLI propose/list/status + local state file; hoặc registered GovernanceContract propose/vote/commit | Không thêm CLI vote/commit branch; daemon engine khác local temporary instance. Core commit state flag/events không tự chứng minh mọi domain effect/replication/atomic governance transition |
| [Observation / audit / history](./sequence-observation.puml) | Inner/host EmitEvent, local EventBus subscribers, optional EventStore/AuditService; telemetry + HTTP views | Plan/packet IDs khác nhau; duplicate effect risk; HistoryService không tự có producer/query consumer; CLI history là command history, trace là catalog events; OTLP thiếu production collector bridge |

## Các ranh giới source và bằng chứng

Những reference ở đây chỉ để kiểm tra body/call sequence, không đổi nghĩa RFC.
JSON ghi đầy đủ source ranges cho từng diagram, cùng Git blob IDs của các file.

| Phần | Source chính tại baseline |
| --- | --- |
| CLI / wire client | `cmd/smo-cli/main.cpp:16`, `cli_application.cpp:176`, `:201`, `:3259`; `cli_context.cpp:766` |
| Ordinary packet handler | `core/runtime/contract_registry_service.cpp:185`, `:233`, `:280`, `:287`, `:334` |
| Bridge và local result | `core/runtime/runtime_bridge.cpp:106`; `runtime_kernel.cpp:33`, `:321`, `:346`, `:429`; `runtime_types.hpp:689`, `:751` |
| Plan step / action processing | `core/runtime/plan_executor.hpp:41`, `:79`, `:232`; `action_executor.cpp:39`, `:55`, `:194` |
| Daemon lifecycle / I/O | `cmd/smo-node/main.cpp` daemon tail; `core/runtime/node_runtime.cpp:528`, `:543`, `:1037`, `:1084`, `:1354`, `:1382`, `:1592`, `:1642` |
| Gossip / membership / persistence | `core/discovery/discovery.cpp:887`, `:909`; `gossip.cpp:40`, `:81`, `:158`, `:253`; `core/network/sync/membership_sync.cpp:28`, `:265`; `peer_store.cpp:447` |
| Sync / anti-entropy | `core/network/sync/sync_service.cpp:26`; `core/runtime/sync_delta_service.cpp:26`; `core/network/sync/anti_entropy.cpp:29`; `node_runtime.cpp:255` |
| Governance | `cmd/smo-cli/cli_application.cpp:1751`; `core/runtime/contracts/governance_contract.cpp:49`; `core/governance/governance.cpp:302`, `:336`, `:410`, `:482` |
| Observation | `core/runtime/event_bus.cpp:5`; `event_registry_service.cpp:11`; `history.cpp:253`; `telemetry_service.cpp:20`; `core/observability/metrics_server.cpp:9`; `otlp_exporter.cpp:119` |

Các method/body được nhóm ở lifeline có tên nhiều thành phần chỉ để giảm chiều
rộng hình, không tạo ra class quản lý tổng mới. Một số nhánh lỗi rất lặp được
gộp dưới điều kiện và source range; không giả vờ đây là CFG đầy đủ mọi statement.

## Liên kết identity/result không được suy thêm

- Bridge hiện tạo request từ contract route + payload method/arguments. Field
  tồn tại không chứng minh mesh/certificate/session/requester lineage đã được nối.
- Kernel dùng execution counter cục bộ; PlanContext có request/plan/execution
  carriers. Không đổi chúng thành hash ID phân tán hoặc Scheduler Job.
- Host event adapter dùng packet intent ID làm execution reference và packet
  session ID làm correlation/trace reference; inner event source dùng execution
  string của plan. Sơ đồ giữ sự khác nhau này thay vì gộp thành một ID chung.
- ContractResult business Error dạng value khác `Result<T>` failure. Last-step
  output/actions/metrics và raw response không tự là aggregate của toàn plan/mesh.
- Bridge tạo string-map arguments, trong khi một số governance method đòi typed
  Bytes/int64 và requester. Sequence giữ các nhánh denied/validation; không tự
  thêm conversion để nói CLI đã gọi thành công mọi method ở phía sau.
- Local store transaction, event publication, telemetry export, gossip và
  governance commit là các miền khác nhau; không có log ledger toàn mạng mới.

## Phạm vi chưa mở rộng ở bộ sequence này

Chưa expand mọi handler nghiệp vụ CLI, toàn bộ enrollment/recovery/genesis,
handshake/certificate/policy correctness, channel streaming protocol nội bộ,
async/concurrency/cancellation internals, WASM/plugin loading hay full compiler
pipeline. Session/channel special delegation và service setup có ghi đường vào,
nhưng không giả vờ đã kiểm chứng toàn bộ protocol phía sau.

Những phần đó không vì thiếu hình mà được coi là không tồn tại hoặc sai. Global
source/build/class inventory thuộc bản đồ riêng; bộ này tập trung các producer/
consumer liên module đã được chọn. Không có thay đổi production code, không tiếp
tục các WIP test, không cấp API hay danh tính/account model mới.

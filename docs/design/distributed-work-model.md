# Bản đồ công việc phân tán và tính nhất quán tích hợp

- Ngày: **2026-12-04**. Trạng thái: **phục dựng để thảo luận, chưa phải RFC mới**.
- Nguồn: [báo cáo truy nguyên](./mesh-execution-source-trace.md), các RFC và source
  được dẫn bên dưới. Baseline source `ef678bb`; đối chiếu tại `667c5c0` không có
  thay đổi production dirs liên quan. Không có thử nghiệm runtime mới.
- Mục đích: chỉ rõ nghĩa, quan hệ, phần có consumer và phần chưa nối; không đổi
  nghĩa để tiện R0, không tự thêm Job/JobManager/adapter vào sơ đồ cho liền mạch.

## Đọc bản đồ

![Thiết kế có nguồn, đường chạy thực tế và các điểm chưa nối của SMO](/diagrams/distributed-execution-map.svg)

[Mở sơ đồ riêng để phóng lớn](/diagrams/distributed-execution-map.svg).
Sơ đồ là ảnh chụp source/design ở baseline, không phải cam kết mọi luồng đã chạy.

| Ký hiệu | Nghĩa |
| --- | --- |
| Nguồn thiết kế | RFC/discussion nói đến quan hệ; trạng thái/phạm vi tài liệu vẫn cần đọc |
| Có đường gọi | Producer/consumer được thấy trong source product; chưa tự chứng minh behavior đúng |
| Đã kiểm chứng giới hạn | Có consumer/test tại SHA và phạm vi cụ thể; không nâng thành chứng nhận toàn sản phẩm |
| Chưa nối / xung đột | Thiếu mapping, thiếu consumer hoặc hai nghĩa chưa được hòa giải; không tự vẽ adapter thay vào |

**Nguyên tắc đã được maintainer làm rõ:** Node là máy; mesh là ngữ cảnh hợp tác
có certificate/năng lực. Không dựng IAM user/app. Mô hình cũ đã tính tới thực thi
phân tán, nhưng chưa có một đối tượng Job thống nhất được chứng minh xuyên suốt.
Không mặc định Job là Intent, ExecutionPlan, ExecutionID hay Scheduler Task.

## 1. Giữ nguyên nghĩa trước khi quyết định thay đổi

| Khái niệm | Nghĩa được nguồn mô tả | Phân biệt bắt buộc |
| --- | --- | --- |
| Node | Máy tham gia với identity của mình | Node yêu cầu khác vai trò node thực thi; app không thành account owner |
| Mesh / Membership Certificate | Phạm vi tham gia và chứng thực gắn Node public key với MeshID/capability/epoch | Certificate là căn cứ membership/quyền; không phải executable hay JobID |
| Session | Ngữ cảnh giữa Requester/Responder, effective capabilities được giới hạn từ peer certificate và local policy | SessionID không phải NodeID, IntentID hoặc ExecutionID |
| Intent | Điều muốn thực hiện: opcode, targets, parameters và điều kiện liên quan | Không phải reusable definition; CLI Intent và core Intent hiện là hai carrier khác nhau |
| ContractDefinition / ABI | Định nghĩa cách làm; schema input/output, requirements và compatibility | Definition/hash khác giá trị input/output của một lần gọi |
| Invocation / RuntimeRequest | Lần đưa yêu cầu vào runtime, với ngữ cảnh/metadata thực thi | Không tự đồng nhất một wire packet, một request, một logical work hay mọi execution |
| ExecutionPlan | IR runtime theo RFC 0035, gồm Step và dependency/input/output/rollback semantics | Chưa chứng minh bằng ExecutionGraph của compiler hoặc là object Job bao trùm |
| ExecutionGraph / DAG | Sản phẩm compiler theo RFC 0025, task nodes và dependency edges, immutable sau compile | Hình DAG giống nhau không chứng minh cùng type/identity với runtime plan |
| Step / compiler TaskNode | Đơn vị trong runtime plan / đơn vị trong compiled graph | Cần mapping; không mặc định một step là một target hay một lần thực thi mạng |
| Execution / attempt | Một lần thực thi theo từng model; Step có retry/attempt riêng | Chưa có chuẩn mapping distributed ExecutionID hash với ID uint64 cục bộ hoặc retry |
| Scheduler Task / Job | Đơn vị lập lịch; RFC 0044 Draft mô tả Job bao callable opaque | Không đủ để định nghĩa công việc phân tán toàn mesh |
| ContractResult / RuntimeResult | Kết quả ở ranh giới contract / runtime, có status/data/actions/metrics theo nguồn tương ứng | Không tự là toàn bộ kết quả nhiều node/nhiều step; không phải evidence commit toàn mạng |

Nguồn trọng tâm: discussion gốc [§7.1/§15.11](./mesh-execution-source-trace.md),
[RFC 0014](../../RFC/0014-session-lifecycle.md),
[0025](../../RFC/0025-contract-runtime.md), [0026](../../RFC/0026-contract-abi.md),
[0028](../../RFC/0028-contract-runtime.md), [0035](../../RFC/0035-runtime-architecture.md),
[0036](../../RFC/0036-contract-abi-freeze.md), [0038](../../RFC/0038-execution-state-machine.md),
[0044](../../RFC/0044-runtime-scheduler.md). Đây là các nghĩa được phục dựng, không
chọn một lịch sử superseded để mặc nhiên áp dụng cho mọi code hiện tại.

## 2. Mesh Certificate đi vào đâu?

Nguồn gốc phân biệt bốn lớp: **Node identity → mesh membership → capability →
session**. Một node có thể có nhiều membership; không có nghĩa chỉ một certificate
duy nhất cho mỗi mesh mãi mãi, vì còn renewal/replacement.

```text
Máy A / Node A                         Máy B / Node B
  certificate tham gia Mesh M           certificate tham gia Mesh M
  ngữ cảnh quyền của A                  ngữ cảnh quyền của B
             \                         /
          Session / quan hệ Requester–Responder
          (peer identity + peer certificate + scoped capabilities)
                           |
                yêu cầu thực thi trong Mesh M
                           |
          liên kết tiếp tới execution/result phải được trace
```

Đây là sơ đồ quan hệ membership, không phải wire handshake hay cam kết toàn bộ
hai chiều xác thực đã được chứng minh. Certificate của A không biến thành
certificate của B. B nhận yêu cầu không đồng nghĩa A có quyền sử dụng mọi năng
lực của B; quy tắc capability/local decision phải được giữ và đối chiếu nguồn.
Chưa đặt công thức mới kiểu giao bitset giữa hai certificate cho mọi nghiệp vụ.

Điểm có nguồn trực tiếp: RFC 0014 §2 nói session capabilities là subset của peer
Certificate capabilities theo local policy; RFC 0016 §1 giữ quyền quyết định
thực thi tại Responder. Code Session giữ peer NodeID/certificate; client và server
có certificate riêng trong cấu hình. Chi tiết nguồn ở [bảng implementation](./mesh-execution-source-trace.md).

Điểm chưa chứng minh: ngữ cảnh membership/mesh/session đó được bảo toàn qua mọi
Intent/RuntimeRequest/Plan/Execution/result hay không. Có field cùng tên không
chứng minh giá trị đã được truyền. Giải pháp có thể dùng association/reference
được xác minh; chưa quyết định phải nhét đầy certificate hoặc field mới vào mọi
object/message. App/source metadata cũng chưa được tự đặt thành một protocol.

## 3. Có hai chuỗi thiết kế, chưa có phép nối được chuẩn hóa

**Chuỗi compiler — RFC 0025, Accepted, supersedes 0023:**

```text
Intent + ContractDefinition (+ môi trường)
  -> compiler / AST / SMIR / validation / planning / Builder
  -> ExecutionGraph -> DAG task dispatch dưới Session -> ExecutionResult
```

RFC 0025 §Single Runtime Interface vẫn có `compile(intent, definition)` khi cache
miss; §Executor nhận `const ExecutionGraph&` cùng `Session`. Supersession không
xóa nghĩa Intent. Đường `Runtime::execute` và facade cũ đã được retire không vì
thế mà phải khôi phục lại class cũ; lịch sử API khác quyết định triển khai hiện tại.

**Chuỗi runtime — RFC 0035 và state/ABI bổ sung 0036–0038:**

```text
RuntimeRequest -> PlanResolver -> ExecutionPlan với các Step
  -> PlanExecutor / contract invocation -> ContractResult / RuntimeResult
  -> transition evidence / actions / output observations
```

RFC 0035 §4.1 nói mỗi request đi qua plan resolution. Điều đó không nói mọi
request bị từ chối vẫn sinh plan, hay một ý định phân tán chỉ có đúng một request.
RFC 0038 phân biệt Step state/attempt với Plan state. Chưa được suy mỗi retry tạo
một distributed ExecutionID mới.

**Khoảng trống:** ExecutionGraph → ExecutionPlan không có adapter/equivalence
được chứng minh. Chưa biết đây phải là lowering, hai tầng IR, hai model cần chọn
lại hay một lớp đã supersede lớp kia. Các phương án này là quyết định cần bàn,
không phải mũi tên đã tồn tại. Không thêm JobManager để che khoảng trống này.

## 4. Ma trận mapping: nguồn nói gì, code mang gì, còn thiếu gì

Trên network handler đã rà, registry adapter chạy middleware trước khi gọi
bridge ([source:249–280](https://github.com/diofteso/smoframework/blob/ef678bb31bfb00e031b0d675ff1acb5f7c9e2380/core/runtime/contract_registry_service.cpp#L249-L280)).
Sơ đồ có bước đó; sự hiện diện của middleware không chứng minh mọi kiểm tra
security/policy trong nó đúng, và không đồng nhất với đường gọi embedding.

| Ranh giới | Đã có trong nguồn / carrier hiện tại | Liên kết còn thiếu hoặc chưa chốt |
| --- | --- | --- |
| Node → membership/certificate → Session | RFC 0006/0014; Certificate và domain Session có peer identity/certificate | Quan hệ complete secure-transport session/domain session và execution context chưa được chứng minh end-to-end |
| Intent → định nghĩa thao tác | RFC 0023 tách intent/definition; 0025 giữ resolution/compile. Core Intent và ContractID/ABI có code | CLI Intent khác core Intent; product path đã rà chưa gọi compiler facade |
| Intent → các node được chọn | targets/scope và selected-node model có nguồn; CLI có selector | Chưa chứng minh mapping hoàn chỉnh từ selection sang fan-out, từng request, actual executor và result. Không tự chốt số lượng request/execution |
| Packet → RuntimeRequest | PacketDispatcher/registry adapter/bridge có consumer thật; method/arguments đi vào contract | Correlation transport không tự là identity công việc; ngữ cảnh mesh-qualified initiator chưa nối thành metadata xuyên suốt được chứng minh |
| Request → local execution/plan | Kernel tạo local execution ID; resolver có plan/step và executor dùng chúng | Counter cục bộ không là distributed ID; default plan_id=contract string không chứng minh definition/run/plan đồng nhất |
| Compiler → Graph/TaskNode | Stage source được build; Builder có graph/task ID | graph.intent_id đang nhận ContractID; compiler plan và runtime plan khác type; facade/adapter chưa trên product path |
| Plan/Step/DAG task → Scheduler | Runtime có Step; compiler có TaskNode; Scheduler có Task/ScheduledTask; 0044 Draft có Job opaque | Dependency/step/attempt/target → scheduled item → worker result chưa có mapping thống nhất. Không gọi chung Task chỉ vì cùng tên |
| Execution → result/evidence | ContractResult, per-step states, OutputManager, event/history interfaces tồn tại | RuntimeResult lấy output/actions/metrics bước cuối; response nhánh thông thường gửi raw contract output, chưa là kết quả toàn kế hoạch/nhiều node |
| Execution → record/score | Record types và trust/selection/metrics có nguồn | Type/writer/query không chứng minh record được tạo; trust/node-ranking/resource cost không phải một job score thống nhất |

Các source/call site và 52-file blob manifest nằm trong
[báo cáo truy nguyên](./mesh-execution-source-trace.md). Không lặp lại bằng chứng
thành một bộ schema mới. Phạm vi này không đánh giá policy/auth correctness,
private security triage hoặc async/concurrency.

## 5. Quan sát cả công việc logic lẫn lần thực thi trên node: nghiên cứu, chưa chốt object

Maintainer yêu cầu làm rõ cái đã nghĩ tới, không đổi nghĩa Job thành object bao
trùm. Nguồn có các mảnh cho hai góc nhìn:

- **Yêu cầu/kế hoạch logic:** intent, targets, definition, dependency và aggregate
  result được mô tả ở các giai đoạn thiết kế.
- **Thực thi cụ thể:** node/request/execution/Step attempt, kết quả, lỗi và evidence
  tại nơi thực thi.

Discussion 0033 §7 nêu kết quả từng node cùng summary, nhưng tự ghi Draft.
RFC 0028 nói TraceID có thể liên kết nhiều execution, không nói nó là canonical
JobID. RFC 0035/0038 có plan và step state. Đây là căn cứ **nghiên cứu quan sát cả
hai cấp**, không chứng minh một cây Job/child-execution và cardinality đã chuẩn.

Hai phương án còn mở:

| Phương án | Chỉ đủ căn cứ chọn khi |
| --- | --- |
| Execution view tổng hợp các đối tượng hiện hữu | Mapping đủ để truy yêu cầu → phần việc → attempt/result mà không cần một owner/lifecycle mới |
| First-class logical work item | Có yêu cầu/nguồn và quyết định cho lifecycle/identity/phạm vi độc lập mà các đối tượng hiện hữu không biểu diễn được |

Chưa chọn phương án; không có class/schema/ID mới, không tự thêm manager. Shared
logical plan với DAG riêng cho từng nền tảng cũng chỉ là phương án hòa giải
0005/0023/0025, chưa phải ý nghĩa cũ được xác nhận.

## 6. Bản đồ chất lượng tích hợp: giữ, nối lại, hay cần quyết định?

| Phần | Bằng chứng có thể dựa vào | Nhận định hữu hạn, chưa phải lệnh rewrite/delete |
| --- | --- | --- |
| Portable runtime package, listener owner, TCP seam | Có nguồn dùng chung, consumer install/find_package và native component CI ghi tại [CI evidence](../project/ci-status.md) | Có phần đã kiểm chứng để giữ làm baseline; không đồng nghĩa toàn engine/protocol đúng |
| Canonical kernel service, contract registration, local PlanExecutor/typed input | Có product consumer; từng phần có characterization/probe trước đây | Giữ behavior thực làm mốc; làm rõ metadata, input/output và action ownership tại ranh giới |
| Compiler stages | Có source/build và bằng chứng stage/probe đã ghi | Chưa phải compiler→product integration; không vứt mọi stage chỉ vì facade chưa nối |
| Scheduler, action/result/event/history associations | Source/probe trước đã ghi nhận bookkeeping, ID lệch, duplicate/lost effects hoặc thiếu producer | Không quảng bá submit là chạy xong, metric là sự thật hoặc declaration là feature. Tách từng boundary để quyết định sửa |
| Competing contexts, SDK Client declaration, ExecutionEngine chưa thấy caller, catalog Ready | Các surface có vai trò/phạm vi khác nhau; xem [source trace](./mesh-execution-source-trace.md) | Đánh dấu dormant/misleading/experimental trước; chưa tự hợp nhất type hoặc xóa API |
| Anti-entropy/Raft/ông kẹ | Sync/consensus/trust có nguồn và giới hạn rõ trong source trace | Không suy stub/interface thành repair/consensus hoàn chỉnh; không thay giải pháp gốc bằng manager mới |

Kết luận có thể nói lúc này: **module tồn tại hoặc compile được chưa chứng minh
integration integrity**. Có nhiều đứt nối đáng sửa, nhưng chưa có bằng chứng mọi
module phải bỏ. Viết lại toàn bộ, tái cấu trúc composition hay retire từng surface
là các quyết định riêng cần acceptance/compatibility/evidence, chưa được làm trong
đợt docs này. "Giữ" ở bảng trên nghĩa là có điểm tựa thực, không phải bỏ qua gap.

## 7. Những điểm phải bàn trước khi code

| Mã thảo luận | Cần quyết định | Không được tự giải bằng |
| --- | --- | --- |
| M01 | Công việc logic chỉ là view hay cần identity/lifecycle riêng? | Lấy Scheduler Job.id làm Job toàn mesh |
| M02 | Mapping Intent/request/distributed execution/local attempt/plan/step/correlation, và namespace theo mesh | Cho các ID bằng cùng string hoặc tự đổi preimage/hash |
| M03 | Quan hệ ExecutionGraph0025 với ExecutionPlan0035; shared plan/local DAG; parameter/cache identity | Vẽ adapter chưa có hoặc tự chọn một RFC làm thắng |
| M04 | Certificate/session/context của initiator và responder được bảo toàn ở ranh giới nào | Copy field tự khai hay thêm user/app account |
| M05 | Fan-out, per-node acceptance, dependency/retry/replan và partial completion được liên kết ra sao | Giả định 1 Intent=1 Request=1 Execution hoặc số node bằng số task |
| M06 | Result đầy đủ, step/target/attempt evidence và host NextAction effects có owner nào | Chỉ trả bước cuối hoặc bỏ external handler làm mất hiệu ứng thật |
| M07 | Witness/đồng thuận kết quả/governance/sync cần agreement gì theo từng miền | Quorum cho mọi job/log hoặc nói không có consensus ở đâu cả |

Các mã M là câu hỏi trong bản thảo này, không cấp ID protocol hay tạo backlog
cạnh tranh. [Gap register](../project/quality-audit.md) tiếp tục quản lý gap.
Khi có quyết định, ghi maintainer decision và lý do, sau đó amendment RFC phù hợp
với migration/acceptance; chưa sửa RFC hay production source ở bước phục dựng.

## Phạm vi lần này

Hai subagent tái sử dụng đợt truy nguyên trước, đọc lại RFC 0025/0026/0038 và các
carrier certificate/session/entrypoint để dựng semantic mapping. Điều phối đọc
đối chiếu nguồn trọng tâm, source matrix và các CI scope đã ghi; không chạy lại
runtime, không SSH/Linux, không đổi code hoặc tiếp tục WIP test. Không gọi đây là
kiểm chứng toàn codebase. Các report/manifest nguồn và hạn chế chi tiết ở trang
source trace; sơ đồ chỉ tổng hợp các kết luận có giới hạn đó. Một reviewer độc
lập kiểm tra sự trung thành nguồn/legend và phát hiện bước middleware bị thiếu
trên hình; đã bổ sung trước khi công bố. Hình SVG được render để kiểm tra bố cục.

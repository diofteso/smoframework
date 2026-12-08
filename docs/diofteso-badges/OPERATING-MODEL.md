# Mô hình hoạt động và định vị DiOfTeSo

Định vị thống nhất ngày 08/12/2026: **DiOfTeSo là nhóm nghiên cứu và phát triển công nghệ bảo mật độc lập, hoạt động dưới một thương hiệu chung. SMO là sản phẩm đang phát triển; chương trình badge là một nhánh dịch vụ.**

## Định vị thương hiệu

Tên công khai là **DiOfTeSo**, viết đầy đủ **Distributed Offensive Technology Solutions**. Dùng tên này thống nhất trên website, GitHub, sản phẩm, dịch vụ và tài nguyên nhận diện. D.O.T Solutions là tên cũ, chỉ dùng khi cần giải thích lịch sử tên gọi.

Mô tả tiếng Anh:

> DiOfTeSo is an independent security research and engineering collective.

Mô tả tiếng Việt:

> DiOfTeSo là nhóm nghiên cứu, phát triển công nghệ và cung cấp dịch vụ bảo mật độc lập.

Thương hiệu chung bao quát công việc nghiên cứu, sản phẩm và dịch vụ của các thành viên. Giới thiệu đội ngũ theo những người thực sự tham gia và công việc họ đảm nhận.

## Sản phẩm và dịch vụ

| Phạm vi | Vai trò trong DiOfTeSo | Cách thể hiện trên website |
| --- | --- | --- |
| Nghiên cứu và phát triển | Xây dựng công nghệ, phần mềm nguồn mở và công cụ kỹ thuật | Giới thiệu hướng nghiên cứu, repository, tài liệu và kết quả có thể xem được |
| Sản phẩm | **SMO - Secure Mesh Operation** là sản phẩm đang phát triển của DiOfTeSo | Có trang sản phẩm riêng với mô tả, trạng thái phát triển, tài liệu và liên kết mã nguồn |
| Dịch vụ bảo mật | Đánh giá bảo mật, pentest, hardening, tư vấn và hỗ trợ kỹ thuật theo phạm vi từng công việc | Trình bày công việc nhận thực hiện, đầu ra và cách liên hệ |
| Chương trình badge | **Một nhánh thuộc dịch vụ**, ghi nhận việc kiểm tra, hỗ trợ hoặc hợp tác có hồ sơ | Có trang giới thiệu chương trình và trang tra cứu từng huy hiệu khi hệ thống cấp được triển khai |

SMO thể hiện năng lực phát triển sản phẩm và kỹ thuật hệ thống của DiOfTeSo. Dịch vụ giải quyết nhu cầu của khách hàng theo từng phạm vi công việc. Chương trình badge cung cấp cách công khai và tra cứu những phạm vi đã được ghi nhận.

## Vị trí của SMO

SMO là sản phẩm phần mềm của DiOfTeSo, tập trung vào các hoạt động mesh và thực thi phân tán theo phạm vi capability. Codebase C++20 hiện có ứng dụng CLI, các thành phần runtime, mạng, danh tính, nhà cung cấp mật mã và lưu trữ.

SMO đang được phát triển. Nội dung công khai về khả năng, nền tảng hỗ trợ và bản phát hành phải theo [README của sản phẩm](../../README.md), [trạng thái dự án](../project/status.md) và các mốc đã được xác nhận. Phần giới thiệu DiOfTeSo cần đặt SMO trong mục sản phẩm, với liên kết dẫn về các nguồn này.

## Nhánh dịch vụ huy hiệu

Chương trình dự kiến sử dụng ba nhãn ngắn, tương ứng với ba phạm vi:

| Nhãn | Nội dung được ghi nhận |
| --- | --- |
| **Verified** | Đã thực hiện kiểm tra hoặc xác minh theo tiêu chí và phạm vi được công bố |
| **Protected** | Đang có hoạt động hỗ trợ bảo mật theo phạm vi đã thống nhất |
| **Collab** | Có hoạt động hợp tác hoặc tham gia dự án được ghi nhận |

Tài nguyên đồ họa và hiệu ứng lật đã có trong [bộ khiên v1.0.0](./shield-v1.0.0/README.txt). Quy trình cấp và cổng tra cứu là phần dịch vụ cần triển khai tiếp.

Luồng dịch vụ: tiếp nhận yêu cầu, xác minh quyền quản lý đối tượng liên quan, duyệt phạm vi và hồ sơ, cấp mã huy hiệu, rồi cập nhật tình trạng khi phạm vi thay đổi.

Trang xác minh công khai của mỗi huy hiệu cần thể hiện tên miền hoặc dự án được cấp, loại huy hiệu, nội dung đã kiểm tra hoặc hỗ trợ, ngày cập nhật và trạng thái hiệu lực. Badge dẫn về bản ghi này. Nếu bổ sung certificate, nội dung của certificate cũng gắn với đối tượng và phạm vi công việc tương ứng.

## Cấu trúc website DiOfTeSo

Điều hướng chính: **Home, Products, Services, About, Contact**.

| Khu vực | Nội dung ưu tiên |
| --- | --- |
| Home | Giới thiệu DiOfTeSo ở cấp đội ngũ; dẫn tới sản phẩm SMO và các dịch vụ |
| Products | SMO là sản phẩm hiện tại; thông tin phát triển và liên kết repository, tài liệu |
| Services | Các công việc bảo mật và kỹ thuật; chương trình badge nằm trong khu vực này |
| About | Đội ngũ, hướng nghiên cứu, cách làm việc và đóng góp thực tế |
| Contact | Kênh liên hệ công khai và cách gửi yêu cầu công việc |
| Trang xác minh | Tra cứu bản ghi huy hiệu, truy cập từ badge hoặc mục dịch vụ |

Trang chủ cần thể hiện được cả phát triển sản phẩm và dịch vụ của đội. Các nội dung chứng chỉ ghi đúng người sở hữu và có liên kết xác minh khi công bố. Các ví dụ dự án và hợp tác ghi rõ vai trò thực tế của DiOfTeSo.

## Nội dung và nhận diện khi triển khai

- Dùng [quy chuẩn nhận diện](./BRAND-GUIDELINES.md) và [CSS tokens](./brand-tokens.css) cho màu, chất liệu và bố cục.
- Dùng [bản giới thiệu GitHub](./GITHUB-PROFILE.md) và [bio ngắn](./GITHUB-BIO.txt) làm cơ sở cho thông điệp công khai.
- Giữ thông điệp cốt lõi: **DiOfTeSo là thương hiệu chung; SMO là sản phẩm; badge là một nhánh dịch vụ.**
- Mô tả chương trình badge là đang xây dựng cho đến khi quy trình cấp và tra cứu thực sự vận hành.

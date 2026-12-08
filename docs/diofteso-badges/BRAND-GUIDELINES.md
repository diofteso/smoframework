# Quy chuẩn nhận diện DiOfTeSo

DiOfTeSo sử dụng nền sáng, gradient pastel mờ, nét kim loại bạc và đường mạch điện mảnh. Website DiOfTeSo, trang xác minh và các badge dùng chung ngôn ngữ thiết kế này.

Định vị và cấu trúc website theo [Mô hình hoạt động DiOfTeSo](./OPERATING-MODEL.md): DiOfTeSo là nhóm nghiên cứu và phát triển công nghệ bảo mật độc lập; **SMO là sản phẩm, chương trình badge là một nhánh dịch vụ**.

Cấp và hỗ trợ song song **badge vuông (bản ngang v1.1.0)** và **badge khiên (shield-v1.0.0)**, ưu tiên ngang nhau. Cả hai định dạng có cùng ba nhãn dịch vụ Verified, Protected, Collab và dùng chung bản ghi xác minh cho mỗi lần cấp.

Bản chuẩn ngày **07/12/2026** là bộ badge **v1.1.0**. Các thông số badge dưới đây lấy từ bản đã chốt. Phần giao diện website là cấu hình khởi đầu khi triển khai web mới; giữ các đặc điểm nhận diện khi điều chỉnh theo nội dung và thiết bị.

![Ba mẫu badge DiOfTeSo ở kích thước gốc và kích thước footer](./v1.1.0/comparison.png)

## Tên và logo

Viết đúng **DiOfTeSo**, giữ nguyên chữ hoa và chữ thường. Tên đầy đủ là **Distributed Offensive Technology Solutions**.

Dùng hình học vector từ [logo gốc](./design/original-logo.svg). Trong bộ badge, chất kim loại và ánh sáng nằm bên trong nét logo. Logo đứng trực tiếp trên nền, không có ô vuông riêng, bệ phía dưới hoặc bóng đổ bên ngoài.

Giữ tỷ lệ logo khi thay đổi kích thước. Trong badge, chiều cao phần hình nhìn thấy bằng chiều cao cả cụm nhãn và chữ DiOfTeSo. Dấu **X** nhỏ nằm giữa logo và cụm chữ, mép dưới ngang chân logo và chữ DiOfTeSo. Căn giữa toàn bộ nội dung theo hình nhìn thấy, giữ khoảng trống trái và phải cân nhau.

## Màu sắc

### Màu cơ bản

| Thành phần | Màu | Cách dùng |
| --- | --- | --- |
| Nền chính | `#FFFFFF` | Nền badge và bề mặt nội dung chính |
| Nền phụ | `#F8FAFC` | Phân vùng nội dung trên web |
| Chữ chính | `#222B3C` | Tên DiOfTeSo, tiêu đề, nút chính |
| Chữ phụ trên web | `#526176` | Nội dung phụ, nhãn biểu mẫu |
| Nhãn trong badge | `#7B8798` | Dòng Protected by, Verified by hoặc Collab with |
| Dấu X | `#A7B1C2` | Dấu ngăn trong badge |
| Viền giao diện | `#E2E8F0` | Thẻ nội dung, ô nhập liệu, đường phân vùng |
| Nền tối phụ | `#020617` | Footer hoặc vùng giới thiệu badge trên nền tối |

Màu pastel và kim loại dùng để trang trí. Nội dung dài và thông tin trạng thái dùng màu chữ rõ trên nền, không tô gradient lên cả đoạn văn.

### Nền pastel của badge

Ba radial gradient phủ trên nền trắng, tạo cảm giác màu đã được làm mờ. Đây là thông số ở kích thước gốc 280 × 72 px:

| Lớp | Tâm | Bán kính | Màu đầu | Điểm chuyển | Điểm cuối |
| --- | --- | --- | --- | --- | --- |
| Tím | 12% / 5% | 85% | `#BDA8EC`, opacity 0.32 | 52%: `#D5C8F5`, opacity 0.10 | 100%: trong suốt |
| Xanh | 51% / 110% | 85% | `#9FD9E8`, opacity 0.30 | 58%: `#C7EAF1`, opacity 0.09 | 100%: trong suốt |
| Đào | 105% / 18% | 75% | `#F2BAA8`, opacity 0.28 | 58%: `#F9DBCC`, opacity 0.075 | 100%: trong suốt |

Trên web, dùng cùng các màu này cho một vài vùng nhận diện như hero hoặc phần giới thiệu. Giữ vùng đọc nội dung và biểu mẫu thoáng, tránh đặt mảng màu đậm sát tiêu đề.

### Chất kim loại

Gradient nét logo dùng các điểm màu sau, theo thứ tự:

| Vị trí | Màu |
| --- | --- |
| 0% | `#34465F` |
| 25% | `#71839A` |
| 44% | `#D3DCE5` |
| 51% | `#97A7BB` |
| 70% | `#3C4C64` |
| 100% | `#71869D` |

Viền bạc có điểm sáng trắng và sắc xám xanh. Các màu chính của vòng sáng là `#64758D`, `#AEBDCE` và `#FFFFFF`. Giữ kim loại đủ tương phản để logo vẫn rõ khi vệt sáng đi qua.

## Chữ và kích thước

Trong badge gốc, chữ DiOfTeSo dùng **Segoe UI Bold 28 px**. Nhãn dùng **Segoe UI Semibold 8.3 px**, giãn chữ **1.05 px**; chiều cao nhìn thấy của các nhãn được chuẩn hóa bằng nhau. Các file SVG xuất sẵn đã chuyển chữ thành đường vector nên không phụ thuộc font trên máy người xem.

Website dùng font sans serif hỗ trợ tiếng Việt. Font stack khởi đầu: `"Segoe UI", ui-sans-serif, system-ui, sans-serif`. Nội dung mặc định 16 px, line-height 1.6; tiêu đề dùng độ đậm 600-700. Giữ đúng chính tả DiOfTeSo khi dùng chữ thường trong nội dung giao diện.

| Thông số badge | Giá trị chuẩn |
| --- | --- |
| Kích thước vector gốc | 280 × 72 px |
| Tỷ lệ | 35:9 |
| Kích thước footer mặc định | 175 × 45 px |
| Bo góc | 2 px tại kích thước gốc |
| Viền ngoài | 2 px tại kích thước gốc |
| Nét mạch điện | 0.5 px tại kích thước gốc |
| Màu mạch trên | `#8D81B3`, opacity 0.30 |
| Màu mạch dưới | `#5E9EAE`, opacity 0.30 |

Thu phóng toàn bộ SVG theo tỷ lệ, kể cả viền và các nét bên trong. Dùng 175 × 45 px ở footer; khi không đủ chỗ, chuyển badge xuống hàng riêng trước khi thu nhỏ thêm. Bản PNG 3× là ảnh tĩnh thay thế.

## Mạch điện và chuyển động

Mạch điện nằm quanh mép, gồm nét mảnh, góc gấp và các đầu nối nhỏ. Dải phía dưới lật ngang so với bố cục ban đầu để hai dải trên và dưới so le, ngược hướng. Chừa khoảng trống quanh logo và chữ.

Viền có đúng **hai vệt sáng**, cách nhau nửa vòng, chạy cùng chiều với chu kỳ **6 giây/vòng**. Ánh sáng bên trong logo có chu kỳ **12 giây** và được giới hạn theo nét logo. Giữ nhãn, tên DiOfTeSo, dấu X và mạch điện đứng yên.

Khi thiết bị bật `prefers-reduced-motion: reduce`, hiển thị bản kim loại tĩnh. Trên website mới, dành chuyển động trang trí cho vùng nhận diện; biểu mẫu và vùng đọc thông tin giữ ổn định. Hover và focus không làm thay đổi kích thước hoặc vị trí nội dung.

## Ba loại badge

| Nhãn | File SVG | Vai trò | Trang đích |
| --- | --- | --- | --- |
| Protected by | `diofteso-protected.svg` | DiOfTeSo phụ trách bảo vệ hoặc vận hành bảo mật trong phạm vi dịch vụ | Thông tin dịch vụ bảo mật của website đó |
| Verified by | `diofteso-verified.svg` | Website hoặc chủ thể đã được kiểm tra theo phạm vi công bố | Bản ghi xác minh của domain đó |
| Collab with | `diofteso-collab.svg` | Hợp tác hoặc cùng triển khai | Thông tin hợp tác giữa hai bên |

Trang xác minh khi triển khai cần thể hiện domain, chủ thể được xác minh, nội dung đã kiểm tra, ngày cập nhật và trạng thái còn hiệu lực, hết hiệu lực hoặc bị thu hồi. Website chưa có bản ghi được hiển thị là chưa xác minh. Phạm vi xác minh phải rõ để người xem hiểu badge xác nhận điều gì.

Các file hiện có là mẫu thiết kế dùng lại. Chỉ gắn Verified by cho một website sau khi thực hiện quy trình xác minh tương ứng. Badge không thay thế hồ sơ kiểm tra hoặc nội dung công bố trên trang đích.

## Bố cục website DiOfTeSo

Nền sáng là giao diện mặc định. Dùng khoảng trắng để phân cấp nội dung, kết hợp thẻ có viền mảnh và góc bo nhỏ. Kim loại, màu pastel và mạch điện xuất hiện ở các vùng nhận diện thay vì phủ kín toàn bộ trang.

Cấu hình khởi đầu cho website mới:

| Thành phần | Cách triển khai |
| --- | --- |
| Khung nội dung | Tối đa khoảng 1200 px; lề ngang 24 px trên desktop, 16 px trên mobile |
| Khoảng cách | Theo bước 4 px; khoảng cách giữa các nhóm nội dung rõ hơn khoảng cách trong cùng nhóm |
| Hero | Logo và tiêu đề rõ, nền pastel nhẹ, một lời kêu gọi hành động chính |
| Nút chính | Nền graphite `#222B3C`, chữ trắng; viền focus rõ khi dùng bàn phím |
| Thẻ và biểu mẫu | Nền trắng, viền `#E2E8F0`, bo góc 4-8 px, nhãn ngắn và trực tiếp |
| Trang xác minh | Ưu tiên domain, trạng thái và phạm vi xác minh; dùng chữ kèm màu trạng thái |
| Footer | Badge nhỏ ở phía phải trên desktop; xuống hàng và căn giữa trên mobile |
| Màn hình nhỏ | Các cột xếp dọc, chữ và logo giữ tỷ lệ, không tràn ngang |

Giữ hiệu ứng nền nhẹ để chữ dễ đọc. Kiểm tra độ tương phản, focus bàn phím và chế độ giảm chuyển động khi triển khai. Nội dung giới thiệu nêu rõ đội ngũ, dịch vụ và kết quả thực tế; thông tin chứng chỉ gắn với thành viên sở hữu và liên kết xác minh khi công bố.

## Tài nguyên và cách triển khai

- [Bộ SVG và hướng dẫn nhúng hiện tại](./v1.1.0/README.txt).
- [Component React có ba biến thể](./v1.1.0/DiOfTeSoBadge.tsx).
- [Bản Protected by đã chốt](./v1.0.0/diofteso-protected.svg).
- [Các biến CSS dùng làm điểm khởi đầu](./brand-tokens.css).
- [Nguồn tạo thiết kế kim loại](./design/create-chrome.cjs).
- [Công cụ tạo ba biến thể](./v1.1.0/create-variants.cjs).

Khi bắt đầu website DiOfTeSo, đọc quy chuẩn này, dùng tài nguyên từ `v1.1.0/` và lấy `brand-tokens.css` làm bộ biến giao diện khởi đầu. CSS nền web là cách diễn giải cùng phong cách; SVG xuất sẵn vẫn là bản chuẩn cho badge.

Thay đổi nhận diện được lưu thành phiên bản mới kèm ảnh so sánh. Giữ bản chốt cũ để những website đã nhúng vẫn có tài nguyên sử dụng ổn định.

## Bộ khiên lật

Bộ `shield-v1.0.0` dùng kích thước khuyến nghị **128 × 128 px**. Ba mặt trước ghi ngắn gọn **Verified**, **Protected**, **Collab**, không thêm “by” hoặc “with”. Cả ba dùng chung mặt sau chỉ có mỏ neo lớn. Mặc định hiển thị mặt sau; hover, bàn phím hoặc chạm để lật ra mặt trước.

Viền hai mặt giữ cùng màu kim loại của mẫu khiên. Nền dùng các gradient tím-xanh-đào từ badge chữ nhật, trên nền trắng đặc; chỉ vùng ngoài khiên trong suốt. Mỏ neo ở mặt trên dùng hai trục phối cảnh suy từ cạnh khiên, với góc `atan(74/108)`. Hai dải chữ giữ phép chiếu theo từng mặt nghiêng.

Dùng bốn SVG cùng `shield.css` và `shield.js`; cấu trúc nhúng riêng nằm trong `shield-v1.0.0/embed-verified.html`, `embed-protected.html` và `embed-collab.html`. Trang mẫu là `shield-v1.0.0/preview.html`. Chữ SVG được chuyển thành vector và lớp hiệu ứng tôn trọng `prefers-reduced-motion`.

Bộ khiên v1.0.0 đã chốt ngày **08/12/2026**. Các SVG/PNG là tài nguyên chuẩn độc lập. `build.cjs` chỉ tạo ví dụ HTML và bảng SHA-256; giữ nguyên hình ảnh đã chốt.

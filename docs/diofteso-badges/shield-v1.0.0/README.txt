DiOfTeSo Shield Badges — v1.0.0
Kích thước khuyến nghị: 128 × 128 px

BA MẶT TRƯỚC, MỘT MẶT SAU CHUNG
  diofteso-shield-verified.svg
  diofteso-shield-protected.svg
  diofteso-shield-collab.svg
  diofteso-shield-back.svg

Mặc định hiện mặt sau. Hover để lật ra mặt trước; rời chuột để lật lại.
Chạm/click để giữ mặt trước, chạm lần nữa để trở lại. Dùng Tab và Enter/Space trên bàn phím.

DÙNG TRÊN WEBSITE KHÁC
1. Copy thư mục này vào website, ví dụ /assets/diofteso-shield/.
2. Chọn mẫu HTML trong embed-verified.html, embed-protected.html hoặc embed-collab.html.
3. Đổi href/src trong mẫu thành đường dẫn thư mục vừa copy. Nạp shield.css và shield.js một lần cho cả trang.
4. Nếu chỉ dùng một badge, các file cần thiết là mặt trước đã chọn, mặt sau chung, shield.css và shield.js. PNG, trang mẫu và công cụ kiểm tra là tùy chọn.

Đổi cỡ bằng style="--diofteso-size:128px" trên nút huy hiệu.
Nếu thêm badge bằng JavaScript sau khi trang đã tải, gọi window.DiOfTeSoShields.init().
Mẫu cả ba badge nằm trong embed.html; mở preview.html để xem thử.

TÀI NGUYÊN
- SVG độc lập, chữ đã chuyển thành vector; không tải font hay thư viện bên ngoài.
- Phần trong khiên có nền trắng đặc; ngoài khiên trong suốt.
- Ánh bạc của logo/chữ nằm trong SVG. Hiệu ứng lật dùng HTML + CSS; shield.js hỗ trợ thao tác chạm và bàn phím.
- Tôn trọng prefers-reduced-motion.
- PNG @128 dùng ở 128 × 128 px; PNG @3x có kích thước 648 × 648 px.

BẢN ĐÃ CHỐT
Mặt trước giữ phối cảnh theo các cạnh khiên. Màu gốc ở dải trái tăng alpha ×3, dải phải ×2.
Mặt sau chung giữ thiết kế mỏ neo đã chốt, dùng cùng kiểu viền kim loại với mặt trước.
Giữ riêng phiên bản này khi phát triển mẫu khác để các website đã nhúng có tài nguyên ổn định.

CÔNG CỤ ĐI KÈM
Chạy node build.cjs để tạo lại các ví dụ HTML và SHA256SUMS; lệnh này không thay đổi SVG/PNG.
Không cần npm install. Các SVG/PNG trong thư mục là tài nguyên đã chốt và có thể dùng trực tiếp.

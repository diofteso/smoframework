DiOfTeSo Badge v1.0.0 — Bản chốt ngày 07/12/2026

Bản độc lập để tái sử dụng trên nhiều website.
Thiết kế: logo kim loại, dấu X căn chân chữ, nền pastel và mạch điện so le,
viền 2px với hai vệt sáng. Kích thước gốc 280 × 72; dùng ở footer 175 × 45.

NHÚNG HTML
1. Chép diofteso-protected.svg vào thư mục public/badges của website.
2. Copy nội dung embed.html vào vị trí muốn hiển thị.
3. Đổi đường dẫn src nếu website dùng thư mục hoặc đường dẫn gốc khác.

REACT / NEXT.JS / VITE
1. Chép SVG vào public/badges/diofteso-protected.svg.
2. Chép DiOfTeSoBadge.tsx vào thư mục component.
3. import { DiOfTeSoBadge } from './DiOfTeSoBadge';
4. Dùng <DiOfTeSoBadge />.
   Có thể đổi kích thước: <DiOfTeSoBadge width={175} />.
   Có thể đổi đường dẫn: <DiOfTeSoBadge src="/duong-dan/badge.svg" />.
Component không cần Tailwind hoặc thư viện giao diện khác.

SVG chứa sẵn vector, chữ và hiệu ứng; không tải font, script hay tài nguyên bên ngoài.
Animation tôn trọng thiết lập giảm chuyển động của thiết bị.
PNG là bản tĩnh nếu nơi nhúng không hỗ trợ SVG động.
Mở preview.html để xem badge ở đúng kích thước footer trên nền sáng và tối.

Trang liên kết: https://github.com/diofteso

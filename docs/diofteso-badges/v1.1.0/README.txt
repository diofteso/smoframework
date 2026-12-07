DiOfTeSo Badge Collection v1.1.0

Ba mẫu cùng thiết kế: Protected by, Verified by, Collab with.
Kích thước gốc 280 × 72 px, kích thước footer đề xuất 175 × 45 px.
Chữ được chuyển thành vector; không cần font, JavaScript hay tài nguyên ngoài.
SVG có hiệu ứng và hỗ trợ giảm chuyển động; PNG là bản tĩnh 3×.

Mở preview.html để so sánh cả ba mẫu ở kích thước gốc và kích thước footer.

HTML
Chép SVG muốn dùng vào public/badges. Ví dụ:
<a href="DUONG_DAN_TRANG_XAC_MINH" target="_blank" rel="noopener noreferrer">
  <img src="/badges/diofteso-verified.svg" width="175" height="45" alt="Verified by DiOfTeSo" loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto">
</a>
Đổi đường dẫn liên kết thành trang xác minh hoặc trang hợp tác của website.
Mẫu hợp tác dùng diofteso-collab.svg và alt="Collab with DiOfTeSo".

REACT
Chép ba SVG vào public/badges và DiOfTeSoBadge.tsx vào thư mục component.
import { DiOfTeSoBadge } from './DiOfTeSoBadge';
<DiOfTeSoBadge variant="verified" href="DUONG_DAN_TRANG_XAC_MINH" />
<DiOfTeSoBadge variant="collab" href="DUONG_DAN_TRANG_HOP_TAC" />
Tham số width đổi kích thước, src đổi đường dẫn ảnh. Không cần Tailwind.

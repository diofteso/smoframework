DiOfTeSo - Bộ thiết kế badge

Quy chuẩn nhận diện và hướng dẫn làm website DiOfTeSo:
  OPERATING-MODEL.md - định vị, sản phẩm SMO, nhánh dịch vụ badge và cấu trúc website.
  GITHUB-PROFILE.md - bản README giới thiệu tổ chức để copy sang .github/profile/README.md.
  GITHUB-BIO.txt - mô tả ngắn cho trang tổ chức GitHub.
  BRAND-GUIDELINES.md
  brand-tokens.css - bộ biến màu, chữ, kích thước và chuyển động khởi đầu cho web.

shield-v1.0.0/ Bộ khiên đã chốt: Verified, Protected, Collab - 128 × 128 px.
               Một mặt sau chung, hiệu ứng lật khi hover/chạm.
               Mở shield-v1.0.0/preview.html; dùng từng mẫu embed-*.html để copy sang website khác.
               Gói ZIP độc lập: releases/diofteso-shield-v1.0.0.zip.

v1.1.0/    Bộ hiện tại: Protected by, Verified by, Collab with.
            Mở v1.1.0/preview.html để xem SVG động ở kích thước gốc và 175 × 45 px.
            Dùng SVG/PNG và component React đi kèm để nhúng trên nhiều website.

v1.0.0/    Bản Protected by đã chốt, giữ riêng để tái sử dụng.
design/    Thư mục làm việc gốc, gồm logo SVG, outline chữ, các bản thử và công cụ tạo ảnh.

Chạy lại bộ hiện tại:
  npm ci
  npm run build

Generator đọc bản chốt v1.0.0, chỉ thay dòng nhãn cho hai biến thể mới.
Chữ đã chuyển thành vector, nên dựng lại SVG/PNG không phụ thuộc font hệ thống.
Muốn chỉnh chữ mới: create-labels.ps1 dùng Segoe UI trên Windows để tạo labels.json.
Các công cụ outline và dựng bản thử cũ nằm trong design/.

Mẫu nhúng và hướng dẫn chi tiết: v1.1.0/README.txt.

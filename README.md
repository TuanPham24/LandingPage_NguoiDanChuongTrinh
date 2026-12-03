# Landing Page — Khóa đào tạo Người dẫn chương trình Truyền hình

VTV Nam Bộ · VTV College. Dựng theo mẫu các landing page trước, tông xanh + đỏ + vàng theo poster.
Nội dung theo script "LandingPage_03_NguoiDanChuongTrinhTruyenHinh.docx" (S01–S13); ảnh lấy từ "PRO FILE MC.pdf" và poster.

## Chạy thử

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Sửa nội dung ở đâu

- `lib/content.ts`: toàn bộ chữ trên trang.
- `lib/content.ts` → `FORM_ID`: dán ID Google Form. Khi còn trống, nút đăng ký là nút gọi hotline.
- `lib/content.ts` → `thankYou`: nội dung S12, dán vào "Thông báo xác nhận" của Google Form.
- `public/images/`: `giang-vien/`, `thuc-hanh/`, `course/`, `brand/`.
- `app/layout.tsx`: tiêu đề tab, SEO, ảnh chia sẻ.

## Còn chờ

- Link Google Form.
- Tên miền: đặt biến môi trường `NEXT_PUBLIC_SITE_URL`.

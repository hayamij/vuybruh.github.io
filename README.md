# Vuyfoto — Nguyễn Hồng Thúy Vy Photography Portfolio

Portfolio nhiếp ảnh cá nhân của **Nguyễn Hồng Thúy Vy (Vuyfoto)** tại Sài Gòn (`@vuy_bruh` trên Instagram & Threads), xây dựng bằng **Astro + TypeScript** và tự động deploy lên **GitHub Pages**.

## Cấu trúc mã nguồn

```text
├── photo/                        # Ảnh gốc dung lượng lớn (giữ ở máy, không commit lên Git)
├── public/photos/                # Ảnh WebP tối ưu cho web (thumb + full), tự động sinh từ npm run photos
├── scripts/optimize-photos.mjs   # Script nén WebP đa kích cỡ & trích xuất EXIF tự động
├── src/
│   ├── data/
│   │   ├── site.ts               # Chỉnh tên, bio, ghi chú chụp ảnh & link mạng xã hội tại đây
│   │   ├── concepts.ts           # Chỉnh tên concept, thứ tự bộ ảnh & danh sách ảnh nổi bật tại đây
│   │   └── photos.generated.ts   # Tự động sinh khi chạy `npm run photos`
│   ├── components/               # Từng phần giao diện tách biệt (Hero, FeaturedReel, Archive, Lightbox...)
│   ├── scripts/                  # Hiệu ứng chuyển động theo thanh cuộn & bộ lọc / lightbox
│   ├── styles/                   # Hệ thống màu sắc, typography & bố cục (`tokens.css`, `global.css`)
│   └── pages/index.astro         # Trang chính
└── .github/workflows/deploy.yml  # Workflow tự động build & deploy GitHub Pages khi push lên `main`
```

## Cách cập nhật nội dung & thêm ảnh mới

1. **Thêm hoặc thay ảnh mới:**
   - Bỏ ảnh `.jpg` / `.png` vào thư mục `photo/` ở máy bạn.
   - Nếu là buổi chụp ngày mới, thêm ngày tương ứng vào `DATE_TO_CONCEPT` trong `scripts/optimize-photos.mjs` và thêm mô tả vào `src/data/concepts.ts`.
   - Chạy lệnh tối ưu ảnh:
     ```bash
     npm run photos
     ```
2. **Sửa giới thiệu, ghi chú chụp ảnh hoặc link mạng xã hội:**
   - Chỉnh trực tiếp file `src/data/site.ts`.
3. **Đổi ảnh mở đầu (Hero) hoặc 12 ảnh nổi bật (Featured Reel):**
   - Chỉnh `HERO_FRAMES` và `FEATURED_REEL` trong `src/data/concepts.ts`.
4. **Xem thử trên máy & đẩy lên web:**
   ```bash
   npm run dev
   ```
   Khi đã ưng ý, commit và `git push origin main` — GitHub Actions sẽ tự động build và cập nhật trang web trong khoảng 1 phút.

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro + TypeScript (static site compiled for GitHub Pages via GitHub Actions, with separated photo/content data files and a local script optimizing raw `photo/` assets into responsive WebP variants while keeping raw originals gitignored).

## Users

- **Primary visitors:** Young adults and students in Saigon (especially women, couples, and friend groups) discovering Vuyfoto via Threads or Instagram (`@vuy_bruh`) who want to browse real photography sets, feel the atmosphere of her shoots, and decide whether to reach out via DM.
- **Secondary visitors:** Friends, peers, and fellow photography enthusiasts viewing Nguyễn Hồng Thúy Vy's visual archive and personal style.
- **Situation & mindset:** Often camera-shy or unsure how to pose (*"ngại nhìn máy ảnh, hong biết diễn"*), looking for a photographer whose work feels natural, warm, unhurried, and approachable rather than stiff or overly staged.

## Product Purpose

Showcase Nguyễn Hồng Thúy Vy's photography portfolio (**Vuyfoto**) as an immersive visual experience where visitors immediately encounter featured frames upon arrival, explore diverse client concept shoots with smooth scroll-driven motion, and can effortlessly view full-resolution works and reach out on Instagram or Threads (`@vuy_bruh`).

Success means:
- The photography itself leads from the very first viewport and stays legible, fast-loading, and respectful of each frame's aspect ratio and color grading.
- Visitors immediately sense Vy's calm, candid *"Let it happen"* sensibility and can browse all curated concept shoots effortlessly on both desktop and mobile.
- Adding, reordering, or editing photos, concepts, and copy later requires only updating clean, well-organized data files and rerunning the image optimization script.

## Positioning

Unlike formal commercial photography studios with stiff posing packages, Vuyfoto specializes in candid, cinematic, film-tinted concept portraits in Saigon tailored for people who feel shy in front of a camera—working at student-friendly budgets (HSSV) on a Sony α7C II with natural light, curated Saigon spots, and zero pressure to "act."

## Operating Context

- **Discovery channel:** Shared from Threads and Instagram (`@vuy_bruh`).
- **Booking workflow:** Visitors browse the portfolio, note the concepts/vibes they resonate with, and message `@vuy_bruh` on Instagram or Threads to arrange a shoot.
- **Maintenance workflow:** Photographer drops new edited JPEGs into local `photo/`, runs the optimization script, and updates structured TypeScript/JSON catalog files before pushing to `hayamij/vuybruh.github.io` (GitHub Actions builds and deploys automatically to GitHub Pages).

## Capabilities and Constraints

- **Confirmed features:**
  - Immediate featured photography showcase upon landing, with smooth scroll-driven motion effects.
  - Browsable gallery of all 73 curated works from `photo/` organized by real concept shoots, with concept filtering and full-screen lightbox viewing (including keyboard navigation and real Sony α7C II EXIF metadata).
  - Photographer introduction & gentle shooting notes (Saigon location, photography-only without makeup/wardrobe rental, camera-shy friendly, student-friendly pricing, curated locations) sourced from `@vuy_bruh` Threads posts (Nov 6–Dec 11, 2026).
  - Direct links to Instagram (`https://www.instagram.com/vuy_bruh/`) and Threads (`https://www.threads.com/@vuy_bruh`).
- **Binding aesthetic constraints volunteered by user:**
  - Color spectrum from warm brown to forest green (woodland, wood, cozy atmosphere — *nâu tới xanh lá, rừng, gỗ, ấm cúng*).
  - Gentle, refined typography paired with photography.
  - Scroll-position-driven motion effects.
- **Language:** Bilingual Vietnamese & English (English artistic titles/labels paired with natural Vietnamese copy).
- **Technical constraints:**
  - Raw originals in `photo/` (~500 MB across 73 Sony α7C II JPEGs) stay local (`.gitignore`) while responsive WebP derivatives (thumbnails + full-view) are committed/built for fast GitHub Pages delivery.
  - Deployed to GitHub repository `hayamij/vuybruh.github.io` (GitHub Pages URL `https://hayamij.github.io/vuybruh.github.io/`), configurable via `astro.config.mjs`.
- **Undecided / not fabricated:** No phone number, email address, fixed price table, or client testimonials were provided and must not be invented.

## Brand Commitments

- **Name:** Nguyễn Hồng Thúy Vy — **Vuyfoto**
- **Tagline / Bio anchor:** *"Let it happen"*
- **Social handles:** `@vuy_bruh` (Instagram & Threads)
- **Voice:** Warm, gentle, unhurried, approachable, youthful without hype; speaks honestly about natural candid shooting for camera-shy subjects.

## Evidence on Hand

- `photo/` — 73 real edited photographs shot on Sony `ILCE-7CM2` (Sony α7C II) between Nov 8 and Dec 13, 2026 across 8 distinct shoots/concepts (using Sigma 24-70mm F2.8 DG DN Art, Sony FE 24-70mm F4 ZA OSS, Viltrox 85mm F1.8, and FE 28mm F2).
- Verified public Threads posts from `@vuy_bruh` (Nov 6 – Dec 11, 2026) establishing location (Saigon), gear (Sony α7C II), photography-only scope, camera-shy friendly direction, student-friendly positioning (HSSV), and shoots offered (solo female concepts, natural couples, graduation/kỷ yếu groups).
- **Absences not to fabricate:** No pricing numbers, no client quotes/testimonials, no studio street address, no email/phone number.

## Product Principles

1. **The frame leads:** Every layout decision serves the photograph first; chrome recedes so light, color grading, and emotion carry the room.
2. **Unhurried intimacy ("Let it happen"):** Motion and pacing should feel like sunlight shifting through leaves or turning pages in a wooden album—fluid, scroll-responsive, never frantic or flashy.
3. **Radical honesty:** Show only real photographs, real EXIF camera details, and real booking boundaries (Saigon, photography-only, DM `@vuy_bruh`).
4. **Effortless curation:** Keep photo catalog, featured sequence, and copy cleanly separated in typed data modules so adding a new concept takes minutes.

## Accessibility & Inclusion

- High contrast legible text across warm forest/wood surfaces (≥ 4.5:1 body, ≥ 3:1 large display).
- Full keyboard navigation for gallery filters and lightbox (Arrow keys, Escape, visible focus rings).
- Respect `prefers-reduced-motion: reduce` for all scroll-driven and transition animations.

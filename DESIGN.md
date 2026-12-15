---
name: Vuyfoto Photography Portfolio
description: Woodland Conservatory & Cedar Viewing Gallery for Nguyễn Hồng Thúy Vy (Vuyfoto)
colors:
  forest-deep: "#141e17"
  forest-canopy: "#1c2a20"
  forest-pine: "#2a4332"
  wood-walnut: "#271d16"
  wood-bark: "#453123"
  wood-cedar: "#7a5236"
  amber-sun: "#cf9a5a"
  amber-sun-hover: "#d9a76a"
  sage-mist: "#a9baa8"
  linen-bright: "#f4ede2"
  linen-soft: "#ded4c4"
  paper-warm: "#f4ede2"
  paper-tinted: "#eae0d0"
  paper-frame: "#e2d6c3"
  ink-espresso: "#231913"
  ink-moss: "#364538"
  ink-bark: "#5c4331"
  pine-action: "#294432"
  pine-action-hover: "#1e3325"
typography:
  display:
    fontFamily: "Spectral, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(2.65rem, 5.4vw, 5.25rem)"
    fontWeight: 300
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Spectral, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1.85rem, 3.2vw, 2.85rem)"
    fontWeight: 300
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  body:
    fontFamily: "'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  xs: "3px"
  sm: "6px"
  md: "12px"
  pill: "999px"
spacing:
  sm: "0.5rem"
  md: "1rem"
  lg: "2rem"
  xl: "4.5rem"
components:
  button-primary:
    backgroundColor: "{colors.amber-sun}"
    textColor: "{colors.forest-deep}"
    rounded: "{rounded.pill}"
    padding: "0.85rem 1.55rem"
  button-primary-hover:
    backgroundColor: "{colors.amber-sun-hover}"
  button-pine:
    backgroundColor: "{colors.pine-action}"
    textColor: "{colors.linen-bright}"
    rounded: "{rounded.pill}"
    padding: "0.85rem 1.55rem"
  button-pine-hover:
    backgroundColor: "{colors.pine-action-hover}"
  filter-pill:
    backgroundColor: "{colors.paper-tinted}"
    textColor: "{colors.ink-espresso}"
    rounded: "{rounded.pill}"
    padding: "0.52rem 1rem"
  filter-pill-active:
    backgroundColor: "{colors.pine-action}"
    textColor: "{colors.linen-bright}"
---

# Design System: Vuyfoto Photography Portfolio

## Overview

**Creative North Star: "Woodland Conservatory & Cedar Viewing Gallery"**

Vuyfoto's visual world is built like an unhurried afternoon walk through a shaded timber-and-glass woodland gallery: visitors enter inside deep mossy pine shadows and smoked walnut framing where Nguyễn Hồng Thúy Vy's sunlit photographs glow at full presence, then step out onto a warm unbleached linen gallery floor to browse all eight concept shoots without glare or clutter.

Every structural decision serves the photographs first. Rather than shipping a stark white stock grid or a cold pitch-black neon portfolio, the palette commits at full section scale across a continuous gradient of forest green, warm walnut wood, dappled amber sunlight, and sun-washed linen—directly echoing the halation, foliage, and cozy indoor light inside Vy's Sony α7C II frames.

**Key Characteristics:**
- Full-bleed color commitment transitioning from deep pine (`#141e17`) and smoked walnut (`#271d16`) to warm unbleached linen (`#f4ede2`) and cedar-tinted paper (`#eae0d0`).
- Delicate, low-contrast serif display typography (`Spectral` light & italic) paired with warm Vietnamese-native sans body (`Be Vietnam Pro`) and tabular monospace (`JetBrains Mono`) strictly for dates, frame indices, and real EXIF data.
- Orchestrated scroll-position motion: layered hero parallax, sticky horizontal featured filmstrip rail, opposing-column story parallax, and hairline reading progress—all honoring `prefers-reduced-motion: reduce`.
- True-ratio photographic presentation across portrait (`2:3`), landscape (`3:2`), and widescreen cinema (`2.08:1`) plates with zero arbitrary head cropping.

## Colors

A committed woodland-to-timber spectrum spanning shaded pine greens, roasted walnut browns, warm amber light, and sun-washed linen paper.

### Primary
- **Amber Sun** (`#cf9a5a`): Primary focal accent on dark woodland grounds—used for the primary hero action, italic display emphasis, active frame counters, hover borders, and keyboard focus rings.
- **Pine Action** (`#294432`, hover `#1e3325`): Primary interactive anchor on light linen surfaces—used for active concept filter pills, primary booking action, and section definition labels.

### Secondary
- **Wood Cedar** (`#7a5236`): Warm timber accent bridging green foliage and linen—used for section headings on light surfaces, hover plate borders, and scroll progress gradients.
- **Sage Mist** (`#a9baa8`): Botanical-tinted secondary text on deep forest surfaces (maintains ≥ 6:1 contrast against `#141e17`, replacing neutral grays).

### Neutral
- **Forest Deep** (`#141e17`) & **Forest Canopy** (`#1c2a20`): Primary dark viewing grounds for the Hero Stage, Story Band, Lightbox backdrop, and Footer colophon.
- **Wood Walnut** (`#271d16`) & **Wood Bark** (`#453123`): Warm dark timber ground for the scroll-driven Featured Reel, image loading frames, and themed scrollbars.
- **Paper Warm** (`#f4ede2`) & **Paper Tinted** (`#eae0d0`): Sunlit unbleached linen grounds for the 73-photo Concept Archive and Notes & Booking spread.
- **Ink Espresso** (`#231913`) & **Ink Moss** (`#364538`): Primary and secondary inks on light linen surfaces (both exceed 7.5:1 contrast).

### Named Rules
**The Tinted-Shadow Rule.** Never place pure `#000000`, pure `#ffffff`, or un-tinted neutral grays on any surface. Every neutral is tinted toward pine green or walnut brown so photographs sit inside cohesive woodland warmth.

## Typography

**Display Font:** `Spectral` (self-hosted via `@fontsource/spectral`, weights 300 & 400, roman & italic) — airy, literary, and unhurried with full Vietnamese diacritics.
**Body Font:** `Be Vietnam Pro` (self-hosted via `@fontsource/be-vietnam-pro`, weights 300, 400, 500) — crafted specifically for crisp Vietnamese legibility at compact and reading sizes.
**Label / Measurement Font:** `JetBrains Mono` (self-hosted via `@fontsource/jetbrains-mono`, weight 400) — reserved strictly for tabular frame counters, dates, and Sony α7C II EXIF strings.

### Hierarchy
- **Display** (`Spectral`, 300, `clamp(2.65rem, 5.4vw, 5.25rem)`, line-height `0.98`, tracking `-0.025em`): Hero identity (`Vuyfoto`) paired with italic tagline (`Let it happen`).
- **Headline** (`Spectral`, 300, `clamp(1.85rem, 3.2vw, 2.85rem)`, line-height `1.08`): Section titles across Featured Reel, Philosophy Band, Concept Archive, and Notes.
- **Title** (`Spectral`, 300 italic / 400, `1.08rem`–`1.25rem`): Filmstrip frame titles, Lightbox titles, and Note row labels.
- **Body** (`Be Vietnam Pro`, 300–400, `1rem`, line-height `1.65`–`1.78`, max measure `68ch`): Editorial intro copy, Saigon shooting notes, and concept descriptions.
- **Label / EXIF** (`JetBrains Mono`, 400, `0.75rem`, `tabular-nums`): Frame indices (`01 / 12`), shoot dates (`13.12.2026`), and EXIF camera/lens readouts.

### Named Rules
**The Quiet-Frame Rule.** Never place uppercase eyebrow/kicker labels or decorative section numbers (`01 / 02 / 03`) above headings. Let the heading and photograph carry the chapter directly.

## Layout

- **Max Container:** `1380px` centered with fluid edge gutters (`clamp(1.25rem, 3.6vw, 3.25rem)`).
- **Header Height:** Fixed `4.25rem` (`68px`) timber-glass bar that adapts automatically from deep forest to sunlit linen as the visitor crosses into the Concept Archive.
- **Asymmetric Hero Split:** `0.92fr / 1.28fr` desktop split placing three layered parallax photographic plates immediately in the first viewport; collapses gracefully below `1020px` with photography leading above copy.
- **Scroll-Driven Featured Corridor:** Dual-row opposing-velocity horizontal cinema ribbon translating vertical scroll progress into counter-directional glide (`Row 1` left, `Row 2` right) on viewports `>= 900px`, with native touch horizontal scroll-snap on mobile.
- **True-Ratio Archive Grid:** Responsive 3-column CSS Grid on desktop (`2` columns on mobile) with `align-items: start`, preserving every photograph's natural `aspect-ratio` cleanly across all eight concept filters.

## Elevation & Depth

Depth is expressed through warm, dark-tinted ambient shadows and tonal surface transitions rather than heavy outlines or decorative glass panels.

- **Shadow Vocabulary:**
  - `plate-dark`: `0 24px 56px rgba(9, 14, 10, 0.48), 0 4px 14px rgba(9, 14, 10, 0.28)` — grounds hero and filmstrip plates on dark woodland surfaces.
  - `plate-light`: `0 14px 36px rgba(35, 25, 19, 0.11), 0 2px 8px rgba(35, 25, 19, 0.06)` — gently lifts uncropped photographs off the warm linen floor.
  - `overlay`: `0 28px 72px rgba(10, 14, 11, 0.62)` — isolates the full-resolution photograph inside the Lightbox.

## Shapes

- **Photographic Plates:** Crisp subtle rounding (`3px` in dense archive masonry, `6px` on featured hero and filmstrip plates) with `1px` hairline borders (`rgba(244, 237, 226, 0.14)` on dark, `rgba(69, 49, 35, 0.16)` on light) shifting to `amber-sun` or `wood-cedar` on hover.
- **Controls & Navigation Pills:** Full pill geometry (`999px`) for primary buttons, concept filter chips, and Lightbox icon controls, keeping interactive targets clearly distinct from rectangular photographic frames.

## Components

- **Primary Button (`btn-primary`):** Warm amber sun fill (`#cf9a5a`) with deep forest ink (`#141e17`), full pill radius, `0.85rem 1.55rem` padding; lifts `1px` and brightens to `#d9a76a` on hover.
- **Pine Action Button (`btn-pine`):** Deep pine green fill (`#294432`) with warm linen ink (`#f4ede2`) for light surfaces; deepens to `#1e3325` on hover.
- **Concept Filter Pill (`filter-pill`):** Sticky horizontal strip over warm linen; inactive pills sit in cedar-tinted paper (`#eae0d0`) with espresso ink and tabular frame counts; active pill fills deep pine (`#294432`) with linen text.
- **Adaptive Header (`site-header`):** Transparent forest-tinted top bar at page top, transitioning to blurred forest-deep when scrolled and sunlit linen (`rgba(244, 237, 226, 0.92)`) across light gallery sections.
- **Full-Screen Lightbox (`vuyfoto-lightbox`):** Native `<dialog>` over deep pine backdrop (`rgba(15, 22, 17, 0.94)`), progressive thumb-to-2048px WebP swap, circular `44px` walnut controls, keyboard & touch swipe support, and real Sony α7C II EXIF footer strip.

## Do's and Don'ts

### Do:
- **Do** preserve every photograph's natural aspect ratio (`thumbWidth / thumbHeight`) and optimize source JPEGs via `npm run photos` into responsive WebP before committing.
- **Do** keep text contrast at or above `4.5:1` for body copy and `3:1` for display text across both forest-dark (`#141e17`) and warm-linen (`#f4ede2`) grounds.
- **Do** guard all scroll-driven transforms and reveals behind `prefers-reduced-motion: reduce` so motion-sensitive visitors receive an immediately visible, static layout.
- **Do** author all UI icons as crisp inline SVGs (`stroke-width: 1.5`–`1.6`) matching the minimal timber aesthetic.

### Don't:
- **Don't** add eyebrow/kicker labels or numbered prefixes (`01`, `02`, `03`) above section headings.
- **Don't** introduce cold neutral grays, pure `#000`/`#fff`, neon accents, or gradient text anywhere in the interface.
- **Don't** commit raw multi-megabyte originals from `photo/` into Git; keep raw originals local and ship only optimized WebP derivatives in `public/photos/`.
- **Don't** invent pricing tables, client testimonials, or contact details not confirmed by Nguyễn Hồng Thúy Vy.

# ADL Facility Services — Project Handover

## 2026-12-12 — Antigravity — v2-offwhite polish, mobile responsive & footer
### Done
- **`v2-offwhite/index.html`**:
  - Fixed navbar `GET A QUOTE` button (scoped `.quote-cta` grid styles to `section.quote-cta`).
  - Added **We are specialists in** (4-card grid: Infection control, Periodic services, Waste management, Condition auditing), **Acknowledgement of Country** section above footer, and **"How can we help you?"** pill search bar.
  - Redesigned `How can we help your site?` (`section.dark`) into a clean Swiss 2-column card with 01–03 process steps.
  - Upgraded hero scroll canvas sharpness (`imageSmoothingQuality = 'high'`, subtle `#adl-sharpen` SVG filter, natural saturation `1.04`) and added mobile character tracking (`0.68 -> 0.44`).
  - Fixed mobile responsiveness (`<= 900px` & `<= 600px`) across all 12 sections: moved `#services` and `#expertise` into natural flow on mobile so all 7 service cards (`01`–`07`) show cleanly with zero cropping, fixed `expCards` JS error, fixed `section.quote-cta` grid overflow & `GET A FREE QUOTE ↗` button spacing, and standardized `28px` mobile section rhythm.
  - Added unified button hover/tap micro-interactions and GPU-only landing entrance + `IntersectionObserver` scroll reveals.
- **`v2-offwhite/footer.js` (`v=18`)**:
  - Redesigned into a tall architectural deep-navy (`#0f1433`) footer with live Adelaide status strip, 3-column links, monumental `ADL.FACILITY` wordmark, and full mobile responsiveness.
- **`v2-offwhite/careers.html`**: Converted Days, Hours per week, and Start date inputs to `<select>` dropdowns.
- **`v2-offwhite/quote-drawer.js`**: Removed default `commercial-office` expansion so all 4 options start collapsed until selected.
- **`v2-offwhite/industries.html`**: Updated background and cards to match the `#F6F7F4` off-white architectural concept.

## 2026-12-11 — Antigravity — Main site + v2-offwhite version
### Done
- **Main site (`/Users/hasa/Documents/ADL/*.html`, `nav.js`, `footer.js`, `neon-btn.js`, `quote-drawer.js`)**:
  - Pushed to `origin/main` (`https://github.com/hansaka19/ADL.git`, latest commit `3b42fdd`).
  - Redesigned `contact.html` and `careers.html` (`#8CC63F` background + white bento cards); fixed `nav.js?v=34` so `Careers` routes directly to `careers.html`.
  - Fixed `footer.js?v=8` (removed `32px` top margin, styled `.ft-neon-cta` pill button).
  - Updated `our-work.html` cards with 5 photorealistic frames from `ADL` frame folders.
  - Fixed mobile hero on `index.html` (`100vh`, `0.86` horizontal focal point, `bottom: max(220px, 28vh)` above iOS Brave toolbar, inline SVG arrow instead of Unicode emoji, compact 2×2 `OUR SERVICES` grid on mobile).
- **Off-white version (`/Users/hasa/Documents/ADL/v2-offwhite/`)**:
  - Separate version using soft off-white `#F6F7F4` background with `#8CC63F` accent (main `#8CC63F` site untouched).
  - Updated `v2-offwhite/nav.js?v=36` with off-white navbar fade, `#1a1f52` navy links and dividers.
  - Replaced hero parallax frames in `v2-offwhite/index.html` with `../Cleaner_pushes_floor_scrubber_5ba443ea_1080p-jpg-frames` (192 off-white frames) + GPU-accelerated cinematic color grade (`contrast(1.12) saturate(1.32) brightness(1.01)`), navy `SCROLL TO EXPLORE`, and right/bottom off-white edge fades.
  - Redesigned `Our Areas of Expertise` and `Tell us what needs care` (`.quote-cta`) in `v2-offwhite/index.html` to match the off-white `#F6F7F4` architectural concept.

### Not done / Next
- `v2-offwhite/` has not been committed/pushed to git yet (local preview at `http://localhost:8080/v2-offwhite/index.html`).
- User is reviewing `v2-offwhite/` sections (`footer`, subpages) and may request tweaks before pushing.

### Constraints
- **Always reply in Singlish or English ONLY — NEVER use Sinhala Unicode.**
- **Local preview server**: `python3 -m http.server 8080 --directory /Users/hasa/Documents/ADL`.

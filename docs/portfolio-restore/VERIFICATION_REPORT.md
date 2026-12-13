# Portfolio Restoration & Responsive Verification Report

**Branch:** `portfolio/restore-responsive-dec-2026`  
**Base Reference Commit:** `bf9475dbd9117a545eb6b65a85471076deea728e` (`main`)  
**Scope:** Restore the original intentionally designed Portfolio UI while integrating updated 2026 professional content, mobile/tablet responsive fixes, WCAG 2.2 AA accessibility hardening, asset optimization, and CI verification.

---

## 1. Visual Fidelity & Architectural Preservation

The restored codebase preserves the original desktop visual language and interactive systems from `bf9475d`:

- **Typography & Theme:** Original dark obsidian palette (`#08090b`), cyan/purple/emerald accents (`#38bdf8`, `#c084fc`, `#4ade80`), `Manrope`, and `Space Mono`.
- **Interactive Motion & 3D:** Preserves `Preloader` (with `Escape` / `Skip intro` and `prefers-reduced-motion` support), `HeroScene` Three.js starfield + wireframe geometry (with container-relative sizing, `try/catch` WebGL fallback, and `IntersectionObserver` offscreen pause), `FeaturedSystemsStack` horizontal card deck on desktop (`> 1100px`), `FeaturedJourneyStack` sticky scroll deck on desktop, `SystemPlayground`, `HolographicCard`, `CustomCursor`, and `AudioEngine`.
- **Performance Optimizations Preserved Compatible With Original UI:** WebP media assets (`/media/**`), `next/dynamic` code splitting on `HeroScene` and `KalWorksModal` (dropping `/` initial route size to `89.4 kB` / `192 kB` First Load JS), and immediate `opacity: 1` initial hero `<h1>` paint for LCP.

---

## 2. Mobile & Tablet Root-Cause Fixes (`<= 1100px`)

Inspection of `bf9475d` across `320px`, `390px`, `768px`, and `1440px` surfaced concrete layout bugs resolved below without overriding `overflow-x: hidden` as a mask:

1. **Blank `#journey` Viewport (`320px`, `390px`, `768px`):** Sticky `300vh+` Framer Motion container (`animate` + inline height) left mobile touch viewports showing a solid dark void. Fixed via `isCompact` (`(max-width: 1100px), (pointer: coarse), (prefers-reduced-motion: reduce)`) switching `#journey` cleanly to stacked natural flow while keeping desktop sticky transitions intact.
2. **Portrait Head Clipping & Header Overlap (`320px`, `390px`):** Replaced rigid `340px` height + missing anchor offset with `scroll-margin-top: 96px`, `aspect-ratio: 4 / 5`, `object-position: top center`, and `srcSet` (`/media/profile-rafi-sm.webp`, `/media/profile-rafi.webp`).
3. **`390px` / `320px` Horizontal Overflow (`400px` in `bf9475d`, `396px` intermediate):** Fixed `HeroScene` canvas sizing (`container.clientWidth` instead of `window.innerWidth`), `.certs-grid` column tracks (`repeat(2, minmax(0, 1fr))` / `1fr <= 380px`), `.preloader-loaded` transform removal, and `.launch-card-metrics-table` single-column stacking below `600px`.
4. **Header Drawer Breakpoint & Backdrop:** Widened compact header trigger switch from `768px` to `1100px` for tablet portrait/landscape stability and gave `.mobile-nav-drawer` a solid `#08090b` background.
5. **Modal & Navigation Hardening:** Added `KalWorksModal` scroll-top reset on project switch, mobile `<select>` category filter (`<= 960px`), synchronous `selectedImageRef` lightbox Escape handling, focus restoration, hardened `navigateToSection()` (`decodeURIComponent` + `document.getElementById`), and WAI-ARIA `role="tablist"` / `role="tab"` / `role="tabpanel"` ID parity across active and inactive Journey tracks.

---

## 3. Content Accuracy, Attribution & Résumé Baseline

- **Jaithraya (Founding AI Engineer, Oct 2026 – Present):** Added structured responsibilities across PostgreSQL, Redis, BullMQ, TypeScript/Node.js pipelines, Render operations, and LLM cost optimization without exposing private repository or customer details.
- **PraKul (`https://prakul.co.in/`):** Credited accurately as co-author and contributor.
- **Kerala Ayurveda Ltd. (`Jan 2026 – Oct 2026`):** Updated period and verified technical framing across Vaidyam zero-to-launch storefront, PDP architecture, Ayurvedic Agentic RAG, Yoga, Dosha Finder, and Edge TTS.
- **Academic & Credentials:** Updated to `B.Tech CSE, VVIT '26 · 8.97 CGPA` and `16` verified certifications (adding NPTEL Responsible & Safe AI Systems).
- **Digital Immortality (`#mission`):** Reframed explicitly as a long-term engineering research direction into multimodal archives, cognitive modeling, and ethical continuity without overclaiming consciousness transfer.
- **Downloadable PDF Résumé Disclaimer:** `public/Resume_Rafi.S.B.M.pdf` remains Rafi's approved April 2026 baseline PDF; explicit UI notes on the Hero and Contact sections state that it reflects the April 2026 baseline prior to joining Jaithraya until an updated PDF is provided.

---

## 4. Verification Results

### Static Analysis, Export & Assets

- `npm run lint`: Passed (0 warnings, 0 errors).
- `npm run typecheck`: Passed (`tsc --noEmit`).
- `npm run build`: Passed static Next.js export (`89.4 kB` `/` page, `192 kB` First Load JS).
- `npm run verify:export`: Passed (`39` verified `/my-portfolio/` asset references + `200 / 404 / 400 / 403` static server boundary checks).

### Browser E2E, Responsive & Accessibility (`npx playwright test`)

- **Local Projects Executed:** `chromium`, `mobile-chromium` (`Pixel 7`), `webkit`, `mobile-webkit` (`iPhone 14`).
- **Result:** **36 / 36 passed** (`0` failed, `0` skipped).
- **Coverage:** 20 viewport widths (`320px` through `2560px`) + landscape (`667x375`) + short desktop (`1280x480`), mobile drawer & back/forward + malformed fragment (`#%`, `#foo:bar`) checks, WAI-ARIA Journey tabs & Arrow/Home keyboard nav, all 7 `KalWorksModal` case studies + diagram lightbox double-Escape, Command Palette keyboard/clipboard rejection handling, Contact Form validation & mocked EmailJS `500`/`200` flows, and zero `@axe-core/playwright` WCAG 2.2 AA violations on main page and open modal.
- **CI Coverage:** GitHub Actions `.github/workflows/ci.yml` executes `build-and-verify` plus `chromium`, `firefox`, `webkit`, `mobile-chromium`, and `mobile-webkit`.

### Lighthouse Measurements (Static Export via `tests/serve-static.mjs`)

| Profile | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Desktop (`--preset=desktop`) | 100 | 100 | 100 | 100 | 0.3 s | 0.6 s | 0 ms | 0 |
| Mobile (default Moto G / Slow 4G) | 96 | 100 | 100 | 100 | 1.2 s | 2.7 s | 90 ms | 0 |

> Note: Laboratory Lighthouse scores on a static loopback server do not constitute real-user CrUX field telemetry (`INP` / `LCP`). Simulated mobile Slow 4G lab `LCP` (`2.7 s`) sits slightly above the `2.5 s` target primarily due to initial hydration of Framer Motion + WebGL scene setup on simulated mobile CPU throttling.

---

## 5. Before & After Evidence

Curated screenshots stored in `docs/portfolio-restore/screenshots/`:

- Desktop Hero preserved (`before-desktop-1440-hero.png` vs `after-desktop-1440-hero.png`)
- Desktop Systems deck & Journey stage (`after-desktop-1440-systems.png`, `after-desktop-1440-journey.png`)
- Mobile `390px` Journey fix (`before-mobile-390-journey.png` blank black screen vs `after-mobile-390-journey.png`)
- Mobile `390px` Portrait fix (`before-mobile-390-about.png` vs `after-mobile-390-about.png`)
- Mobile `390px` Systems & solid Drawer (`after-mobile-390-systems.png`, `after-mobile-390-drawer.png`)
- Small mobile `320px` & Tablet `768px` (`after-mobile-320-hero.png`, `after-tablet-768-hero.png`, `after-tablet-768-journey.png`)

---

## 6. Deployment & Rollback Plan

1. Review PR targeting `main` and confirm all 6 `PR Validation CI` jobs pass (including Ubuntu `firefox`).
2. Merge to `main` via GitHub PR only after Rafi's manual visual approval; existing `.github/workflows/deploy.yml` publishes `out/` to GitHub Pages.
3. Rollback if needed: revert the merge commit on `main` (`git revert -m 1 <merge-sha>`) and push to re-trigger `.github/workflows/deploy.yml` cleanly.

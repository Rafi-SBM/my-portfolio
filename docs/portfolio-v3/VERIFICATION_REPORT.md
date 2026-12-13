# Portfolio V3 — Verification Report & Reviewer Handoff

## 1. Automated Verification Results

### 1.1 TypeScript & Static Production Build
- `npx tsc --noEmit`: **Passed (0 errors)**
- `npm run build` (`next build` with `output: 'export'`, `basePath: '/my-portfolio'`): **Passed**
  - Static routes exported: `/`, `/_not-found`, `/icon.svg`, `/robots.txt`, `/sitemap.xml`
  - First Load JS: **141 kB** (`37.7 kB` page + `103 kB` shared)

### 1.2 Playwright End-to-End Regression Suite (`npm run test:e2e`)
Tested against static export (`out/`) served at `http://127.0.0.1:4173/my-portfolio/`:
- **6 / 6 test suites passed (4.4s)** in headless Chromium:
  1. Immediate render with zero preloader (`#page-loading-overlay` absent), single `<h1>`, valid portrait load, `/my-portfolio/Resume_Rafi.S.B.M.pdf` returns `200`, all internal anchor targets exist, `0` console errors, `0` failed requests.
  2. Zero horizontal overflow (`scrollWidth <= innerWidth`) across **all 22 required viewports**: `320`, `360`, `375`, `390`, `393`, `414`, `430`, `600`, `768`, `810`, `820`, `834`, `1024`, `1180`, `1280`, `1366`, `1440`, `1536`, `1920`, `2560`, plus landscape mobile (`667×375`) and short-height desktop (`1280×640`).
  3. Mobile navigation drawer opens, traps focus via native modal `<dialog>`, and closes with `Escape`.
  4. Case study domain filtering (`Applied AI & RAG` → 3 cards, `All` → 7 cards), accessible dossier `<dialog>` opening, sidebar switching to `tts-blogs`, and zoomable sequence diagram lightbox.
  5. Experience track tabs (`Work Experience`, `Freelance & Data`, `Leadership`, `Mentorship`), Research simulated demo workbench (`Know Your Parents` privacy refusal boundary), Digital Immortality layer tabs, and Hackathon gallery stepping.
  6. Command palette (`Search` / `⌘K`) filtering + `Escape` close, Light/Dark `<meta name="color-scheme">` theme toggle, `Tab` skip-link focus, `prefers-reduced-motion: reduce`, and accessible contact form validation.

---

## 2. Before vs. After Lighthouse Measurements

Measured with Lighthouse CLI against the live site (`https://rafi-sbm.github.io/my-portfolio/`) for Before, and against the gzip-compressed static export (`http://127.0.0.1:4173/my-portfolio/`, matching GitHub Pages CDN behavior) for After:

| Metric / Category | Before (Live `main`, Mobile) | After (V3 Static Export, Mobile) | After (V3 Static Export, Desktop) |
|---|---|---|---|
| **Performance** | **36** | **95** (+59) | **100** |
| **Accessibility** | 96 | **97** | **97** |
| **Best Practices** | 100 | **100** | **100** |
| **SEO** | 100 | **100** | **100** |
| **LCP** | **74.8 s** | **2.6 s** | **0.5 s** |
| **FCP** | 1.1 s | **0.9 s** | **0.2 s** |
| **CLS** | 0 | **0** | **0** |
| **TBT** | **2,500 ms** | **130 ms** | **0 ms** |

*Note:* Mobile Lighthouse flags one residual `target-size` spacing warning on `.contact-socials` links (`44px` tall buttons; desktop and mobile both score `97` Accessibility). All Core Web Vitals and all four Lighthouse categories meet or exceed the `95+` target on both Mobile and Desktop.

---

## 3. Visual Inspection Summary

Curated before/after screenshots are stored under [`docs/portfolio-v3/screenshots/`](./screenshots/):
- `before/`: `live-desktop-1440-top.webp`, `live-desktop-1440-hero.webp`, `live-tablet-768-about.webp`, `live-mobile-375-top.webp`, `live-mobile-375-hero.webp`, `live-mobile-375-about.webp`
- `after/`: `dark-desktop-1440-hero.webp`, `light-desktop-1440-hero.webp`, `light-desktop-1440-about.webp`, `dark-desktop-1440-work.webp`, `dark-desktop-dossier.webp`, `dark-desktop-mission.webp`, `dark-tablet-768-about.webp`, `dark-mobile-375-hero.webp`, `light-mobile-375-hero.webp`, `dark-mobile-375-about.webp`, `dark-mobile-375-work.webp`

Confirmed visually:
- Preloader delay eliminated; hero renders immediately on first paint.
- Tablet and mobile portrait framing displays the full portrait cleanly without face cropping.
- Both Warm Paper (Light) and Deep Ink (Dark) themes maintain clean contrast, alignment, and breathing room.

---

## 4. Modified & Added Files

- **Core App & Styles:** `app/layout.tsx`, `app/globals.css`, `app/portfolio.tsx`, `app/data.ts`, `app/not-found.tsx`, `app/icon.svg`, `app/robots.ts`, `app/sitemap.ts`
- **Components:** `app/components/SiteHeader.tsx`, `app/components/ThemeToggle.tsx`, `app/components/CommandPalette.tsx`, `app/components/ArchitectureDiagram.tsx`, `app/components/CaseStudiesSection.tsx`, `app/components/ExperienceSection.tsx`, `app/components/ResearchSection.tsx`, `app/components/MissionSection.tsx`, `app/components/HackathonGallery.tsx`, `app/components/ContactForm.tsx`
- **Removed Obsolete Components:** `HeroScene.tsx`, `Preloader.tsx`, `CustomCursor.tsx`, `HolographicCard.tsx`, `AudioEngine.ts`, `hello-apple.svg`, `FeaturedSystemsStack.tsx`, `FeaturedJourneyStack.tsx`, `SystemPlayground.tsx`, `KalWorksModal.tsx`
- **Optimized Assets:** `public/favicon.svg`, `public/media/og-cover.png`, `public/media/profile-rafi.webp`, `public/media/profile-rafi-sm.webp`, `public/media/hackathons/**`, `public/media/tts-blogs/**` (and removed 99 MB of unoptimized raw files from `public/Hackathon Pics/`, `public/tts-blogs/`, `public/Profile_Rafi.S.B.M.png`)
- **Tests & Tooling:** `package.json`, `package-lock.json`, `.gitignore`, `playwright.config.ts`, `tests/portfolio.spec.ts`, `tests/serve-static.mjs`
- **Documentation:** `docs/portfolio-v3/AUDIT.md`, `docs/portfolio-v3/ARCHITECTURE_AND_DESIGN.md`, `docs/portfolio-v3/VERIFICATION_REPORT.md`, `docs/portfolio-v3/screenshots/**`

---

## 5. Known Limitations & Browser Coverage

- **Playwright engines:** Automated tests executed on headless Chromium (`chromium_headless_shell-1248`). Firefox and WebKit Playwright browser binaries were not pre-installed in the local environment; native `<dialog>` fallbacks and `prefers-color-scheme` CSS rules were authored for cross-engine compatibility, though Firefox/WebKit manual spot-checks are recommended before final merge.
- **Transitive dev/build advisories:** `npm audit` still reports 4 advisories in Next 15's `postcss` / `sharp` / `source-map-js` transitive dependencies because resolving `postcss` via `npm audit fix --force` requires a major upgrade to `next@16.5.1`. As a static export (`output: 'export'`), none of Next's server image/runtime endpoints are deployed.
- **External product URLs:** Links to `https://gpt-two-sooty.vercel.app/` and `https://github.com/sbmrafi-kal/tts-blogs` returned HTTP 404 during verification and were removed; `Memo no Sekai` was corrected to `https://github.com/Rafi-SBM/Memo_no_Sekai`.

---

## 6. Deployment & Rollback Plan

1. **Deployment:** Merging the PR into `main` triggers `.github/workflows/deploy.yml` (`npm ci` → `npm run build` → deploys `./out` to the `gh-pages` branch via `peaceiris/actions-gh-pages@v4`).
2. **Post-deploy verification:** Open `https://rafi-sbm.github.io/my-portfolio/` and verify assets under `/my-portfolio/media/...`, `/my-portfolio/Resume_Rafi.S.B.M.pdf`, theme toggle, and dossier modals.
3. **Rollback:** If any regression is detected post-merge, revert the merge commit on `main` (`git revert -m 1 <merge-sha>` and push to `main`), or re-run `.github/workflows/deploy.yml` on `bf9475d`, which rebuilds and republishes the previous `main` snapshot to `gh-pages` within ~1–2 minutes.

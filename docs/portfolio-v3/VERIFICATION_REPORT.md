# Portfolio V3 — Verification Report & Independent Review Remediation

## 1. Independent Review Remediation Matrix

| Review Item | Resolution Summary | Primary Files & References |
|---|---|---|
| **1. Genuine PR CI Validation** | Added dedicated GitHub Actions workflow triggered on `pull_request` to `main` (`contents: read`, concurrency cancellation, npm + Playwright caches, failure artifact uploads). Kept `.github/workflows/deploy.yml` separate for `main`. | [.github/workflows/ci.yml](../../.github/workflows/ci.yml#L1-L112), [package.json](../../package.json#L5-L13) |
| **2. Responsive & Interaction E2E Suite** | Upgraded suite to check zero horizontal overflow, element bounds containment, heading non-clipping, header sibling non-overlap, vertical section non-overlap across 20 widths + landscape/short desktop + touch emulation (`Pixel 7`, `iPhone 14`). Verified cold loads, drawer, all 7 dossiers, diagrams, tabs, workbench, galleries, command palette, theme states, contact form, and résumé PDF. | [tests/portfolio.spec.ts](../../tests/portfolio.spec.ts#L1-L625) |
| **3. Accessibility Semantics & Axe-Core** | Upgraded Experience, Research, and Mission tabs to WAI-ARIA Tabs (roving `tabIndex`, Arrow/Home/End keys, unique IDs, `aria-controls`/`aria-labelledby`, `tabindex="0"` panels). Removed `content-visibility: auto` section collapse and gallery button-over-button overlap; fixed Light `.filter-count` contrast and `.cmd-trigger` WCAG 2.5.3 label-in-name mismatch. Verified `0` `axe-core` WCAG 2.2 AA violations across themes & dialogs; Lighthouse `target-size` passes (`100` A11y). | [ExperienceSection.tsx](../../app/components/ExperienceSection.tsx#L27-L86), [ResearchSection.tsx](../../app/components/ResearchSection.tsx#L78-L173), [MissionSection.tsx](../../app/components/MissionSection.tsx#L9-L76), [HackathonGallery.tsx](../../app/components/HackathonGallery.tsx#L53-L99), [globals.css](../../app/globals.css#L1-L103) |
| **4. Mobile Navigation Fix** | Exported `navigateToSection(hash, updateHistory)`; fixed mobile drawer link handler to close modal `<dialog>` first, push URL fragment, scroll smoothly below sticky header (`scroll-padding-top`), focus section heading, and sync browser Back/Forward via `hashchange`/`popstate`. | [SiteHeader.tsx](../../app/components/SiteHeader.tsx#L18-L105) |
| **5. Case Study Dossier Navigation** | Added `articleRef` scroll-top reset when switching studies, `<select id="mobile-case-select">` mobile jump selector, sibling lightbox focus restoration (`lastDiagramTriggerRef`), and compact `@media (max-height: 560px)` landscape chrome. | [CaseStudiesSection.tsx](../../app/components/CaseStudiesSection.tsx#L39-L90), [CaseStudiesSection.tsx](../../app/components/CaseStudiesSection.tsx#L304-L454) |
| **6. Command Palette Fixes** | Implemented WAI-ARIA Combobox + Listbox without nested buttons in `role="option"`, `scrollIntoView({ block: 'nearest' })`, truthful clipboard `Promise` handling (success vs error banner), timer cleanup, hash navigation, and direct research prototype selection. | [CommandPalette.tsx](../../app/components/CommandPalette.tsx#L24-L251), [CommandPalette.tsx](../../app/components/CommandPalette.tsx#L342-L410) |
| **7. Predictable Theme Switching** | Replaced binary toggle with 3-state `System` / `Light` / `Dark` radio menu (`ThemeToggle.tsx`), reload persistence, live `prefers-color-scheme` sync in System mode, cross-tab `storage` listener, `SecurityError` blocked-storage resilience, and `<meta name="theme-color">` sync. | [ThemeToggle.tsx](../../app/components/ThemeToggle.tsx#L9-L229), [layout.tsx](../../app/layout.tsx#L136-L155) |
| **8. Contact Security & Testing** | Added field `maxLength` bounds (`100` / `150` / `2000`), live character counter, 15s cooldown guard, invalid-field focus placement, error summary & `mailto:` fallback, EmailJS privacy disclosure, and strict CI route mocking so no real emails fire in automated tests. | [ContactForm.tsx](../../app/components/ContactForm.tsx#L14-L115) |
| **9. Content Accuracy Audit** | Verified PraKul co-authorship attribution (`Prof. (Dr.) Prasanna Kulkarni, Dr. Jyoti Kulkarni, Pranjali K, and Rafi S.B.M`), normalized Kerala Ayurveda role title (`Agentic AI Intern`), verified leadership end dates (`April 2026`), aligned `NPTEL` issuer, and maintained clear separation between team milestones and individual contributions. | [data.ts](../../app/data.ts#L89-L127), [data.ts](../../app/data.ts#L398-L563) |
| **10. Outdated Résumé Audit** | Inspected `public/Resume_Rafi.S.B.M.pdf` (April 2026 edition). Documented exact mismatches transparently in hero & contact notes instead of fabricating credentials until a newer approved PDF is supplied. | [portfolio.tsx](../../app/portfolio.tsx#L112-L115), [portfolio.tsx](../../app/portfolio.tsx#L464-L467) |
| **11. Comparable Median Performance** | Built both `main` (`bf9475d`) and `portfolio/v3-overhaul` cleanly and served both through identical `tests/serve-static.mjs` gzip static hosting for 3-run median Lighthouse mobile & desktop benchmarks (`JSON` + `HTML` saved). Corrected Mobile LCP (`2.65 s` > `2.5 s` target) and distinguished lab TBT from field INP. | [lighthouse/comparison-summary.json](./lighthouse/comparison-summary.json) |
| **12. Engineering Portability & Hardening** | Removed hardcoded macOS Chrome binary path in `playwright.config.ts`; added ESLint 9 flat config (`eslint.config.mjs` + `eslint-config-next`); hardened `tests/serve-static.mjs` (`405`, `400`, exact prefix `404`, `..`/prefix `403` guard) + `tests/verify-static-links.mjs`; bumped version to `3.0.0`; fixed 5/7 `npm audit` advisories. | [playwright.config.ts](../../playwright.config.ts#L1-L57), [eslint.config.mjs](../../eslint.config.mjs), [serve-static.mjs](../../tests/serve-static.mjs#L1-L122), [verify-static-links.mjs](../../tests/verify-static-links.mjs#L1-L106) |
| **13. Second Visual Design Review** | Reduced repetitive card text via concise `My Role`/`Outcome` pairs, elevated `Jaithraya` lead diagram + `tts-blogs` clickable preview thumbnail, separated Hackathon gallery controls cleanly below image stage, and visually inspected both Dark & Light themes across desktop, tablet, mobile, drawer, gallery, and short landscape dialogs. | [CaseStudiesSection.tsx](../../app/components/CaseStudiesSection.tsx#L180-L226), [screenshots/](./screenshots/) |

---

## 2. Static Checks, Export Verification & Browser Matrix

### 2.1 Build, Lint, Typecheck & Export Audit
- `npm run lint` (`next lint` with ESLint 9 FlatCompat `next/core-web-vitals` + `next/typescript`): **Passed (0 warnings, 0 errors)**
- `npm run typecheck` (`tsc --noEmit`): **Passed (0 errors)**
- `npm run build` (`next build`, static `output: 'export'`, `basePath: '/my-portfolio'`): **Passed** (`40.5 kB` page + `103 kB` shared = `143 kB` First Load JS)
- `npm run verify:export` (`node tests/verify-static-links.mjs`): **Passed** (`40` static `/my-portfolio/` asset references checked, required media & PDF present, server security boundaries verified: `200`, `404`, `400`, `403`).

### 2.2 Playwright + `@axe-core/playwright` Matrix (`npm run test:e2e`)
Latest post-remediation run across browser engines and real mobile device emulation (`chromium`, `webkit`, `mobile-chromium` Pixel 7, `mobile-webkit` iPhone 14):
- **Chromium (`Desktop Chrome`)**: **9 / 9 passed** (0 axe-core WCAG 2.2 AA violations)
- **WebKit (`Desktop Safari`)**: **9 / 9 passed** (0 axe-core WCAG 2.2 AA violations)
- **Mobile Chromium (`Pixel 7`, touch enabled)**: **8 / 8 passed** (multi-width desktop matrix skipped on mobile-emulation projects; 0 axe-core WCAG 2.2 AA violations)
- **Mobile WebKit (`iPhone 14`, touch enabled)**: **8 / 8 passed** (0 axe-core WCAG 2.2 AA violations)
- **Firefox (`Desktop Firefox`)**: Verified in Ubuntu Linux GitHub Actions CI via `.github/workflows/ci.yml` (`ubuntu-latest` runner; local macOS sandbox blocks headless Firefox Nightly profile directory creation).

---

## 3. Comparable Median Lighthouse Methodology & Results

Both `main` (`bf9475dbd9117a545eb6b65a85471076deea728e`) and `portfolio/v3-overhaul` were built with `npm run build` into static `out/` bundles and served sequentially over the **exact same local gzip static server** (`tests/serve-static.mjs`), audited with **Lighthouse 12.7.1** using `/Applications/Google Chrome.app` across **3 mobile runs and 3 desktop runs per branch** (12 runs total). **Medians** are reported below; full machine-readable reports are stored in [`docs/portfolio-v3/lighthouse/`](./lighthouse/).

| Metric / Category (3-Run Median) | `main` (`bf9475d`) Mobile | `V3` Mobile | `main` (`bf9475d`) Desktop | `V3` Desktop |
|---|---|---|---|---|
| **Performance** | **62** | **96** (+34) | **65** | **100** (+35) |
| **Accessibility** | 96 | **100** (+4) | 96 | **100** (+4) |
| **Best Practices** | 100 | **100** | 100 | **100** |
| **SEO** | 100 | **100** | 100 | **100** |
| **First Contentful Paint (FCP)** | 1,211 ms | **922 ms** | 293 ms | **261 ms** |
| **Largest Contentful Paint (LCP)** | 75,411 ms (75.4 s) | **2,650 ms (2.65 s)** | 12,230 ms (12.2 s) | **572 ms (0.57 s)** |
| **Total Blocking Time (TBT)** | 208 ms | **79 ms** | 1 ms | **0 ms** |
| **Cumulative Layout Shift (CLS)** | 0 | **0** | 0 | **0** |
| **Speed Index** | 30,049 ms | **922 ms** | 5,045 ms | **261 ms** |
| **Total Byte Weight** | 68,672 KB (68.7 MB) | **300 KB** (-99.56%) | 68,672 KB | **302 KB** (-99.56%) |
| **Target Size Audit (`target-size`)** | 1 (Pass) | **1 (Pass)** | 1 (Pass) | **1 (Pass)** |

### Important Measurement Disclosures
1. **Mobile LCP target exception:** V3 Mobile median LCP under Lighthouse simulated Slow 4G is **2.65 s (2,650 ms)** — **0.15 s above the 2.5 s target**. Inspection of [`v3-overhaul-mobile.report.json`](./lighthouse/v3-overhaul-mobile.report.json) shows first-paint occurs at `922 ms`, while the LCP timestamp updates at `2,650 ms` when the `Newsreader` editorial webfont finishes downloading (`font-display: swap`). We deliberately kept `Newsreader` rather than switching to `display: optional` or removing editorial typography.
2. **TBT is not INP:** Laboratory Total Blocking Time (`79 ms` mobile, `0 ms` desktop) measures main-thread long tasks during synthetic page load; it is **not** equivalent to field **Interaction to Next Paint (INP)**.
3. **Lab vs. Field Data:** Local static-server Lighthouse scores establish controlled pre-deployment performance baselines, not real-user production Chrome User Experience Report (CrUX) Core Web Vitals compliance across global GitHub Pages CDN POPs.

Saved reports:
- [`v2-main-mobile.report.json`](./lighthouse/v2-main-mobile.report.json) / [`.html`](./lighthouse/v2-main-mobile.report.html)
- [`v2-main-desktop.report.json`](./lighthouse/v2-main-desktop.report.json) / [`.html`](./lighthouse/v2-main-desktop.report.html)
- [`v3-overhaul-mobile.report.json`](./lighthouse/v3-overhaul-mobile.report.json) / [`.html`](./lighthouse/v3-overhaul-mobile.report.html)
- [`v3-overhaul-desktop.report.json`](./lighthouse/v3-overhaul-desktop.report.json) / [`.html`](./lighthouse/v3-overhaul-desktop.report.html)

---

## 4. Résumé PDF Audit Status (`public/Resume_Rafi.S.B.M.pdf`)

Inspection of the existing checked-in file [Resume_Rafi.S.B.M.pdf](../../public/Resume_Rafi.S.B.M.pdf) confirmed it is an earlier **April 2026 edition** carried over unchanged from `main`:
- **Consistent facts:** VVIT B.Tech CSE 2026, `8.97 / 10` CGPA, IIT Ropar (`May 2025 – July 2025`), `Project Chimera`, `Know Your Parents`, `Project Phoenix`, `NPTEL Discipline Star`, `Spardha 2K24`, `Google Cloud Agentic AI Day 2025`.
- **Outdated / missing vs. Portfolio V3:** Lists Kerala Ayurveda Ltd. as `Jan 2026 – Present` (site reflects internship completion in October 2026) and omits **Jaithraya** (`October 2026 – Present`), **PraKul**, **Vaidyam**, **`tts-blogs`**, **`koe-Yuki`**, and **`Mind-Sensei`**.
- **Resolution:** Because no newer approved PDF was available in the workspace, we did **not** edit or fabricate a replacement PDF. Instead, both hero and contact résumé actions now explicitly inform visitors that the PDF is the April 2026 edition while the web portfolio reflects work through December 2026.

---

## 5. Security, Privacy & Dependency Audit Posture

### 5.1 Contact Form & EmailJS Configuration
- **Public key posture:** [ContactForm.tsx](../../app/components/ContactForm.tsx#L14-L16) embeds only public EmailJS browser identifiers (`EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`) required by client-side EmailJS APIs; zero private SMTP secrets or server tokens are present.
- **Client UI safeguards (non-security UX):** Enforced `maxLength` (`100` name, `150` email, `2000` message), live character count, 15s post-submission cooldown (`SUBMIT_COOLDOWN_MS`, intended strictly to debounce accidental double-clicks — it does **not** prevent automated or scripted abuse), accessible error summary, focus movement to the first invalid field, EmailJS privacy disclosure notice, and `mailto:` fallback on network errors.
- **Required EmailJS dashboard controls:** Because any static-site EmailJS public key is inspectable in client bundles, real abuse prevention must be configured in the owner's EmailJS dashboard:
  1. Restrict **Allowed Origins / Domains** strictly to `https://rafi-sbm.github.io` (no wildcard `*`).
  2. Enable EmailJS **per-origin and IP rate limiting** / quota caps.
  3. Enable **CAPTCHA verification** (reCAPTCHA / hCaptcha) and template spam filtering in the EmailJS dashboard before enabling unrestricted public submissions.
  4. Automated Playwright tests mock `https://api.emailjs.com/**` (`500` error + `200` success) so CI never sends live emails.

### 5.2 Dependency Advisories (`npm audit`)
Non-breaking updates via `npm audit fix` resolved **5 of 7 advisories** (`brace-expansion`, `cross-spawn` critical, `js-yaml`, `sharp`, `source-map-js`). Only **2 build-time advisories** remain:

| Package | Advisory IDs | Severity | Applicability to Static GitHub Pages Export | Mitigation / Status |
|---|---|---|---|---|
| `postcss` (`<=8.5.22`) | `GHSA-qx2v-qp2m-jg93`, `GHSA-6g55-p6wh-862q`, `GHSA-fxqj-rqcc-2cmp`, `GHSA-r28c-9q8g-f849` | High / Moderate | Transitive inside `next@15.5.29` build pipeline only; never exposed to untrusted CSS at runtime (`output: 'export'` deploys static HTML/CSS/JS only). | Fixing upstream requires a breaking major upgrade to `next@16.5.1`; retained `next@15.5.29` for V3 stability with build-only exposure on trusted first-party CSS. |
| `next` (`15.5.29`) | Moderate umbrella via `postcss` above | Moderate | Same build-time `postcss` usage; zero Next.js Node server runtime deployed. | Track `next@16` migration separately post-V3 launch. |

---

## 6. Deployment & Rollback Plan

1. **Pre-merge validation:** `.github/workflows/ci.yml` executes lint, typecheck, production build, export/link verification, and Chromium/Firefox/WebKit + Mobile Chrome/Safari E2E & `axe-core` suites on PR #1 (`portfolio/v3-overhaul` → `main`).
2. **Production deployment:** After maintainer approval and merge to `main`, `.github/workflows/deploy.yml` runs `npm ci && npm run build` cleanly and deploys `./out` to `gh-pages`.
3. **Rollback:** If any issue is observed post-merge, revert the merge commit on `main` (`git revert -m 1 <merge-sha>`) and push to `main` (re-triggers `deploy.yml` back to `bf9475d`), or re-run `.github/workflows/deploy.yml` on `bf9475d` to restore V2 within ~1–2 minutes.

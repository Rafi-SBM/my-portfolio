# Portfolio V3 — Comprehensive Pre-Overhaul Audit

**Target audited:** `https://rafi-sbm.github.io/my-portfolio/` (`main` at `bf9475d`) and intermediate improvement branch `portfolio/responsive-refresh-dec-2026` (`3ba290f`).  
**Audit date:** December 13, 2026.

---

## 1. Executive Summary

The prior live portfolio (`main`) suffered from severe mobile performance degradation, blocking preloader latency, layout overflow, scroll-jacking, unverified metrics/links, and generic AI-generated visual tropes. While `portfolio/responsive-refresh-dec-2026` (`3ba290f`) made meaningful progress—updating Rafi's role to Founding AI Engineer at Jaithraya, adding PraKul and Vaidyam, removing scroll-jacking from two sections, and correcting CGPA to `8.97`—structural CSS duplication (`~5,117` lines of `globals.css`), a 7.3-second blocking preloader, 99 MB of unoptimized assets, heavy client bundles (`three` + `framer-motion`), and missing real-world engineering case studies remained.

---

## 2. Critical Findings (Live Site & Codebase)

### 2.1 Performance & Asset Bloat
- **Lighthouse Mobile Baseline (`https://rafi-sbm.github.io/my-portfolio/`):**
  - Performance: **36 / 100**
  - Largest Contentful Paint (LCP): **74.8 s**
  - Total Blocking Time (TBT): **2,500 ms**
  - First Contentful Paint (FCP): **1.1 s**, CLS: **0**, Accessibility: **96**, Best Practices: **100**, SEO: **100**
- **7.3-second blocking preloader (`Preloader.tsx`):** A full-screen SVG overlay (`z-index: 99999`) blocked access to all content for 7,300 ms after hydration (`live-mobile-375-top.png`, `live-tablet-768-top.png`, `live-desktop-1440-top.png` show visitors staring at a blank/black preloader even 7.6s after navigation).
- **~99 MB of unoptimized static media in `public/`:**
  - `public/Hackathon Pics/` held **93 MB** of raw 4000×3000 to 6000×4000 camera photos (`Anveeshana` 41 MB, `Agentic AI Post` 38 MB, `Design Venture` 11 MB, `NASA Space Apps Challenge 2025` 3.0 MB).
  - `public/Profile_Rafi.S.B.M.png` was **1.9 MB**; `public/tts-blogs/` was **4.2 MB**.
  - On simulated mobile networks, unoptimized hackathon images timed out or remained incomplete (`naturalWidth === 0` or `complete === false`) past 7.6s.
- **Unnecessary runtime JS & GPU overhead:**
  - `HeroScene.tsx` loaded `three` (`@types/three`) and ran a continuous `requestAnimationFrame` loop over 5,200 particles + wireframe polyhedra.
  - `CustomCursor.tsx` ran React `setState` on every `mousemove` pixel.
  - `HolographicCard.tsx` ran 3D spring tilt transforms and radial glare calculations per card on hover.
  - `AudioEngine.ts` triggered Web Audio oscillator beeps on hover/click events across controls.

### 2.2 Responsive & Layout Defects (`main` vs `portfolio/responsive-refresh-dec-2026`)
- **Horizontal overflow on `main`:** At `320px` viewport width, `document.body.scrollWidth` reached `400px` (`80px` overflow masked via `body { overflow-x: hidden }`), with `190` bounding-box overflow offenders at `320px` and `273` offenders at `1440px` (due to off-screen `100vw` stacked cards and misaligned WebGL canvas dimensions).
- **Excessive page height / scroll-jacking on `main`:** Total desktop `scrollHeight` reached `16,792px` due to sticky `520vh` / `300vh` scroll-controlled containers in `FeaturedSystemsStack.tsx` and `FeaturedJourneyStack.tsx`. (`3ba290f` removed scroll-jacking and patched responsive rules via a 156-line CSS override block at the end of `globals.css`.)
- **Portrait cropping on tablet (`live-tablet-768-about.png`):** `.profile-img-frame` cropped Rafi's head/face horizontally at the nose on tablet layouts due to constrained container height and missing `object-position: top center`.
- **Monolithic, duplicated CSS:** `app/globals.css` had grown to `4,961` lines on `main` (`5,117` lines on `3ba290f`) with conflicting breakpoints, `!important` overrides, and unused selectors.

### 2.3 Content Accuracy, Dead Links & Confidentiality Review
- **Outdated identity & role on `main`:** Listed Rafi's CGPA as `8.92` instead of **`8.97 / 10`** (verified in `Resume_Rafi.S.B.M.pdf`), listed Kerala Ayurveda Ltd. as `Jan 2026 – Present` instead of `Jan 2026 – Oct 2026`, and omitted **Jaithraya (Founding AI Engineer, Oct 2026 – Present)** and **PraKul** (corrected in `3ba290f`, expanded with full case studies in V3).
- **Broken external links discovered via HTTP checks:**
  - `https://gpt-two-sooty.vercel.app/` returned **HTTP 404**.
  - `https://github.com/sbmrafi-kal/tts-blogs` returned **HTTP 404** (private/unavailable).
  - `Memo no Sekai` pointed to `https://github.com/Rafi-SBM/Memo-no-Sekai` instead of the actual public repo `https://github.com/Rafi-SBM/Memo_no_Sekai` (underscore naming).
  - Newly discovered verified public repos (`Rafi-SBM/koe-Yuki`, `Rafi-SBM/Mind-Sensei`, `Rafi-SBM/Know-your-Parents`, `Rafi-SBM/project-phoenix`, `Rafi-SBM/PySan`, `Rafi-SBM/Shortcut-Sensei-build`) were missing or inconsistently linked.
- **Unsupported / exaggerated claims on `main`:**
  - Claims such as `"53% of Company Revenue in Q3 2026"`, `"40% Faster Time-to-Interactive"`, `"99.4% Grounded"`, `"94.2% Synthesized"`, `"0ms / < 180ms Refusal Latency"`, and `"Death is an engineering problem"` needed grounding or removal (`3ba290f` began toning these down; V3 enforces strict distinction between production systems, verifiable facts, and clearly labeled simulated prototype walkthroughs).
- **Missing real-world case studies:** `Jaithraya`, `PraKul`, `Vaidyam`, `Ayurvedic Agentic RAG`, `Shopify PDP Engineering`, `Neural Audio Narration (tts-blogs)`, and `IIT Ropar Live Poll Automation` lacked dedicated 10-part engineering case studies.

### 2.4 Security & Dependency Audit
- Initial `npm audit` on `main` reported **7 vulnerabilities (2 critical, 5 high)**, including critical/high advisories against `next@15.4.0` (`< 15.5.28`).
- `ContactForm.tsx` uses client-side EmailJS public identifiers (`service_4c7oyv1`, `template_etibhz8`, public key `EfVzb_vj_Gl41lalV`), which are browser-public EmailJS tokens rather than private secrets, but lacked structured client validation error associations (`aria-describedby` / `aria-invalid`) and a honeypot spam guard.

# Portfolio V3 — Architecture & Design Decisions

## 1. Visual Direction & Design System

Portfolio V3 replaces the dark-only, neon-accented, particle-heavy aesthetic with an **editorial engineering monograph** aesthetic built around calm hierarchy, crisp typography, and purposeful interaction:

- **Dual First-Class Color Themes (`Warm Archival Paper` Light & `Deep Ink` Dark):**
  - Uses `<meta name="color-scheme" content="light dark">` paired with a minimal inline `<head>` FOUC-prevention script in [`app/layout.tsx`](../../app/layout.tsx) and a two-state system-aware [`ThemeToggle`](../../app/components/ThemeToggle.tsx) (persisting overrides in `localStorage` and reverting cleanly when toggled back to the OS preference).
  - Warm Paper light surfaces (`#f6f3ec` / `#fdfbf7`) and Deep Ink dark surfaces (`#0d0f12` / `#151920`) paired with a single archival verdigris accent (`#0e6b63` light / `#3bb8a8` dark) and `>= 4.5:1` text contrast across primary, secondary, and muted roles.
- **Typography (`next/font/google` with `display: 'swap'`):**
  - Display headings: `Newsreader` (400 weight, tight optical display scale).
  - Body & controls: `Instrument Sans` (400, 500, 600).
  - Metadata & metrics: `IBM Plex Mono` (`font-variant-numeric: tabular-nums`).
- **Maintainable CSS Token Architecture ([`app/globals.css`](../../app/globals.css)):**
  - Reduced from `5,117` lines of duplicated overrides to a clean `~1,280`-line token-driven stylesheet on a `4px` spacing grid.
  - Zero `overflow-x: hidden` hacks, zero `animate-pulse`, zero gradient text or glowing cards, and full `prefers-reduced-motion` + `forced-colors: active` support.

---

## 2. Information Architecture

Content is organized in narrative priority so recruiters, founders, engineering leaders, and researchers immediately see real-world impact before experiments:

1. **Hero (`#top`):** Asymmetric split pairing an original headline (*"Engineering systems that hold. Researching memory that lasts."*) and clear calls to action (`Explore Case Studies`, `Resume PDF`, `Contact`) with a structured **Profile Summary & Section Index**.
2. **About & Philosophy (`#about`):** Natural first-person narrative tracing VVIT (`8.97 / 10` CGPA) → IIT Ropar → Kerala Ayurveda Ltd. → Founding AI Engineer at Jaithraya, plus Japanese language & *Kaizen* discipline. Portrait uses `aspect-ratio: 3 / 4` with `object-position: top center` so framing holds across all viewports.
3. **Featured Products & Engineering Case Studies (`#work`):** Seven production/real-world case studies (`Jaithraya`, `PraKul`, `Ayurvedic Agentic RAG`, `Neural Audio Narration (tts-blogs)`, `Vaidyam`, `Shopify PDP & Content Hub`, `IIT Ropar Live Poll Automation`), filterable by domain, each opening a full accessible `<dialog>` dossier covering:
   - Problem, Context, Individual Contribution, Engineering Approach, Key Technical Decisions, Challenges, Outcomes, Technologies, Visual Architecture Diagram (plus all 5 real `tts-blogs` sequence/caching diagrams), and Public Links.
4. **Professional Experience (`#experience`):** Tabbed tracks (`Work Experience`, `Freelance & Data`, `Leadership`, `Mentorship`) with zero scroll-jacking.
5. **Research & Open Source (`#research`):** Clearly separates research prototypes (`Project Chimera`, `Know Your Parents`, `Project Phoenix`, `koe-Yuki`) from production work, explicitly labeling interactive walkthroughs as **Simulated Demonstrations**, followed by open-source builds (`Mind-Sensei`, `PySan`, `Memo no Sekai`, `Shortcut Sensei`).
6. **Digital Immortality — Lifelong Mission (`#mission`):** Interactive 4-layer framework (`Multimodal Personal Archives` → `Personal Knowledge Graphs` → `Cognitive Modeling & Persona Representation` → `Long-Term Preservation & Ethics`), explicit **Memory vs. Identity vs. Consciousness** matrix, and privacy/consent commitments.
7. **Hackathons, Capabilities & Credentials (`#credentials`):** Google Cloud Agentic AI Grand Finalist (`57,000+` participants), NASA Space Apps Challenge 2025, Anveeshana, Design Venture, 4-column technical expertise, NPTEL Discipline Star honor, and 16 domain-filterable credentials.
8. **Contact (`#contact`):** Direct email, social/résumé links, and accessible validated contact form with EmailJS + instant `mailto:` fallback.

---

## 3. Component & Performance Engineering

- **Eliminated heavy unused client dependencies:** Uninstalled `three`, `@types/three`, and `framer-motion`; removed `HeroScene.tsx`, `Preloader.tsx`, `CustomCursor.tsx`, `HolographicCard.tsx`, `AudioEngine.ts`, and superseded scroll-jacked wrappers. First Load JS dropped to **141 kB** total (`37.7 kB` route payload).
- **Native `<dialog>` Modals & Lightboxes:** [`SiteHeader`](../../app/components/SiteHeader.tsx), [`CommandPalette`](../../app/components/CommandPalette.tsx), [`CaseStudiesSection`](../../app/components/CaseStudiesSection.tsx), and [`HackathonGallery`](../../app/components/HackathonGallery.tsx) use native `<dialog>.showModal()` for automatic top-layer rendering, `inert` background handling, `Escape` dismissal, backdrop click dismissal, `overscroll-behavior: contain`, and automatic focus restoration.
- **Asset Optimization:** Converted `99 MB` of raw images into `2.54 MB` of EXIF-transposed, dimension-capped WebP assets under `public/media/` (`97.4%` reduction), added responsive `srcSet` for the portrait (`13.6 KB` mobile variant), deferred off-screen lightbox image mounting until opened, and enabled `content-visibility: auto` for below-the-fold sections.
- **SEO & Discoverability:** Added canonical URL, Open Graph cover (`public/media/og-cover.png`), Twitter card, accurate `Schema.org/Person` JSON-LD, `app/robots.ts`, `app/sitemap.ts`, and clean geometric monogram icons (`app/icon.svg`, `public/favicon.svg`).
- **Dependency Security:** Upgraded `next` from `15.4.0` to `15.5.29` to patch critical/high Next.js advisories without introducing breaking Next 16 migration churn. Remaining `postcss` / `sharp` / `source-map-js` audit entries are dev/build-time Next transitive dependencies (this app deploys as a pure static export via `output: 'export'`).

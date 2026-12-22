# Portfolio Upgrade Audit & Implementation Plan (`rafisbm.com`)

## 1. Repository & Content Audit

### Architecture & Visual Baseline (Preserved)
- **Framework & Build:** Next.js 15 (`output: 'export'`, `trailingSlash: true`), React 19, TypeScript, Framer Motion, Three.js (`HeroScene` loaded dynamically without SSR), custom vanilla CSS design system in `app/globals.css` (`5,306` lines).
- **Deployment Dual-Target:** Supports Vercel root hosting (`https://rafisbm.com`) via `VERCEL=1` (`basePath: ''`) and GitHub Pages (`basePath: '/my-portfolio'`) via `npm run build` + `npm run verify:export`.
- **Visual Identity:** Monochrome obsidian aesthetic (`#08090b`), crisp technical hairline borders, `Manrope` + `Space Mono`, `Preloader`, `AudioEngine`, `CustomCursor`, `CommandPalette`, `SystemPlayground`, `FeaturedJourneyStack`, `FeaturedSystemsStack`, `HackathonGallery`, and `ContactForm`. All visual tokens and functional components are preserved.

### Structural & Content Findings
1. **Flat Project Hierarchy:** `app/data.ts` (`1,024` lines) mixes production company systems (`Jaithraya`, `Vaidyam`, `PraKul`), flagship open research (`Project Chimera`, `Know Your Parents`, `IIT Ropar Live Poll`), and developer tools (`PySan`, `Shortcut Sensei`, `Memo no Sekai`) without tier prioritization or dedicated case study routes.
2. **Incomplete Case Study Depth:** `PraKul` (`https://prakul.co.in/`) is summarized in two sentences despite being a live BAMS Ayurveda educational ecosystem with verified metadata (`Prof. (Dr.) Prasanna Kulkarni`, `Dr. Jyoti Kulkarni`, `Pranjali K`, `Rafi S.B.M`; interactive 3D labs, Sanskrit shloka texts, MCQ practice, Razorpay learning passes). `Jaithraya` and `Live Poll Automation` lack structured multi-section case studies covering problem, individual vs team scope, engineering trade-offs, challenges, and architecture.
3. **Broken / Imprecise Link & Repo Audit (`gh repo list` + HTTP verification):**
   - `Project Phoenix`: `app/data.ts` linked `https://github.com/Rafi-SBM/Project-Phoenix` (wrong casing); verified repo URL is `https://github.com/Rafi-SBM/project-phoenix`.
   - `Know Your Parents`: `app/data.ts` linked `https://github.com/Rafi-SBM/Know-Your-Parents`; verified repo URL is `https://github.com/Rafi-SBM/Know-your-Parents` with live homepage `https://know-your-parents.vercel.app`.
   - `Live Poll Automation`: linked generically to `https://github.com/Rafi-SBM`; verified repo URL is `https://github.com/Rafi-SBM/poll-automation`.
   - `Shortcut Sensei`: linked generically to `https://github.com/Rafi-SBM`; verified production repo URL is `https://github.com/Rafi-SBM/Shortcut-Sensei-build`.
   - `kerala-ayurveda-rag`: returned HTTP `404` (private/unavailable); must NOT be exposed as a public broken GitHub link.
   - `shopify-pdp` URL in `kalProjects`: clean canonical `https://keralaayurveda.com/products/neelibringadi-keram` without `utm_*` / `gclid` parameters.
4. **Missing Research Lab & Journal Architecture:** No dedicated `/research/` space for Rafi's computational neuroscience direction (*"Self-Healing, Reproducible Circuit Analysis for Versioned Connectomes"*) tied to his lifelong digital immortality mission, and no searchable/filterable `/journal/` for technical write-ups, literature notes, experiments, and engineering postmortems.
5. **Outdated Résumé PDF Baseline (`public/Resume_Rafi.S.B.M.pdf`):** Inspected all text on Page 1 (April 2026 baseline):
   - Still lists `Kerala Ayurveda Ltd. (Jan 2026 – Present)` as current role (ended Oct 2026).
   - Does **not** include `Jaithraya — Founding AI Engineer (Oct 2026 – Present)`.
   - Does **not** include `PraKul` or `Vaidyam`.
   - Does **not** reflect the versioned connectomes / circuit analysis research track.
   - **Action:** Preserve honest April 2026 disclaimer and request Rafi's updated résumé PDF for replacement.
6. **Project Ownership Integrity:** Confirmed **zero** references to *Fleet Management* (Eshan's project) in the codebase; keep permanently excluded.

---

## 2. Implementation Plan

### Phase 2 — Centralized Data & Metadata Layer (`app/data/`)
- Split curated data cleanly into modular TypeScript files while keeping `app/data.ts` backward-compatible for all existing components:
  - `app/data/projects.ts`: Unified 3-tier project registry (`flagship`, `engineering`, `archive`) with verified links, strict individual vs team attribution, explicit `status` badges, and full Case Study schema (`problem`, `context`, `role`, `contributions`, `teamContext`, `architecture`, `decisions`, `challenges`, `outcomes`, `tech`, `visualEvidence`, `links`, `playgroundVisual`).
  - `app/data/research.ts`: Dedicated Research Lab dataset (`"Self-Healing, Reproducible Circuit Analysis for Versioned Connectomes"` + `Digital Immortality` synthesis with explicit `PROPOSED` / `IN PROGRESS` / `EXPLORATORY` status labels, public connectomics datasets, roadmap, open questions, verified literature references, and dated experiment logs) plus extensible Research Journal entries (`category`, `tags`, `publishedAt`, `readingTime`, `relatedProjectSlugs`, full structured markdown/section blocks).
  - `app/data/legacy.ts` / `app/data.ts`: Shared site assets, `journeyTracks`, experience timelines, `kalProjects` (with fixed URLs), `hackathons`, `certifications`, and `skills`.

### Phase 3 — 3-Tier Curation & Dedicated Case Study Routes
- `app/components/SiteHeader.tsx` & `app/components/SiteFooter.tsx`: Shared header/footer extracted from `portfolio.tsx` so `/`, `/projects/`, `/projects/[slug]/`, `/research/`, `/journal/`, `/journal/[slug]/` share consistent obsidian nav, dropdowns, mobile drawer, `CommandPalette`, and audio/resume controls.
- `app/components/ProjectDirectory.tsx`: Interactive 3-tier gallery with tier tabs (`All`, `Flagships`, `Engineering`, `Archive`), category/stack filters, and instant search.
- `app/components/CaseStudyView.tsx`: Reusable Case Study layout covering all 11 required dimensions, interactive `SystemPlayground` embedding where applicable, `kal-works` / `tts-blogs` / `og-cover` visual evidence, and Prev/Next navigation.
- Routes: `app/projects/page.tsx` and `app/projects/[slug]/page.tsx` (`generateStaticParams` + `generateMetadata` + JSON-LD).

### Phase 4 — Research Lab (`/research/`) & Research Journal (`/journal/`, `/journal/[slug]/`)
- Homepage `#mission` upgrade linking the Lifelong Digital Immortality mission directly to the active Versioned Connectomes research track (`/research/`).
- Homepage `#journal` preview surfacing latest Research Journal essays with link to `/journal/`.
- Full interactive `/research/` page (scientific background, problem, objectives, methodology, open datasets, roadmap, progress, limitations, references, filterable experiment logs).
- Full searchable/filterable `/journal/` index and `/journal/[slug]/` articles cross-linked to projects.

### Phase 5 & 6 — Positioning, SEO, Sitemap & Local Verification
- Sharpen hero + sub-hero 3-audience positioning strip (Recruiters / Engineering Leaders / Researchers) under `"Building Today. Researching Tomorrow."` without altering the obsidian design.
- Update `app/sitemap.ts` with all static routes (`/`, `/projects/`, `/projects/[slug]/`, `/research/`, `/journal/`, `/journal/[slug]/`) and static `lastModified: '2026-12-21'`.
- Verify `npm run lint`, `npm run typecheck`, `VERCEL=1 npm run build`, `npm run build && npm run verify:export`, and expanded Playwright E2E + Axe accessibility + desktop/mobile screenshot visual inspection locally without deploying or pushing.

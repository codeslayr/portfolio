# Design System: Abdurrahman Ansari Portfolio
**Project ID:** local/abdurrahman-ansari-portfolio

## 1. Visual Theme & Atmosphere
A tactile, architectural software engineering portfolio inspired by standout developer showcases (`victoreke.com`, `brittanychiang.com`, `braydoncoyer.dev`). Rather than feeling like flat static prose, the opening viewport pairs a radial top-edge chromatic light wash and an architectural 48px drafting grid with a live, interactive System Architecture Workbench that lets visitors step through real Multi-Hop GraphRAG and clinical safety pipelines. Dual color schemes (Deep Marine Ink dark and Gallery Alabaster light), cursor-tracking surface spotlights, bespoke vector system diagrams, and spring-driven navigation indicators give the interface tangible depth and responsiveness without compromising a 30-second recruiter scan.

## 2. Color Palette & Roles
* **Deep Marine Ink (#070B12) / Gallery Alabaster (#F8FAFC):** Primary page canvas background bleeding to `y = 0` beneath an ambient top-edge Cobalt and Emerald radial light wash.
* **Tempered Slate (#0E1522) / Pure Sheet White (#FFFFFF):** Translucent surface plane for cursor-spotlight project showcases, timeline cards, and the scrolled navigation bar.
* **Elevated Indigo Slate (#131D2E) / Cool Wash (#F1F5F9):** Secondary elevated surface for interactive workbench tabs, active filter pills, and timeline monogram tiles.
* **Etched Steel Hairline (#1F2D42) & Active Frame (#2D4260):** Crisp 1-pixel structural borders that brighten on pointer proximity alongside a radial cursor-tracking spotlight.
* **Crisp Chalk (#F1F5F9) / Carbon Ink (#0B111D):** Primary text color for display headlines, wordmark, project titles, and tabular benchmark values (WCAG AAA contrast).
* **Cool Pewter (#94A3B8) / Tempered Ash (#475569):** Secondary prose color for problem/outcome narratives, career bullets, and stack metadata (WCAG AA+ contrast).
* **Cobalt Signal (#38BDF8 / #0284C7) & Emerald Verification (#34D399 / #059669):** Dual purposeful accents signaling active pipeline flows, scroll progress, focus outlines, and verified clinical/eval metrics.

## 3. Typography Rules
* **Font Family:** A single geometric neo-grotesk typeface (`Geist`) across weights 400, 500, and 600 with `font-variant-numeric: tabular-nums` for latencies, pass rates, GPAs, and dates.
* **Hero & Wordmark Presence:** Bold 18px (`font-weight: 600`) navigation wordmark paired with a wide monumental hero `<h1>` (`clamp(2.5rem, 5.8vw, 4.85rem)`, `1.02` line-height, `-0.035em` tracking).
* **Strict Three-Size Body Scale:** Below the hero, all typography locks strictly to three scale steps (`clamp(1.5rem, 2.5vw, 2.125rem)` section `<h2>` headings, `17px` unified prose/lists/`<h3>`, and `14px` supporting metadata) in clean sentence case.

## 4. Component Stylings
* **Interactive System Workbench:** An accessible tabbed stage (`role="tablist"` with roving arrow-key focus and Forced Colors Mode underline border) displaying animated SVG pipeline edges, inspectable latency stages, and verified clinical/GraphRAG outputs.
* **Cursor-Spotlight Project Cards & Art-Directed SVG Diagrams:** Gently rounded (`16px`) interactive surfaces with zero-rerender GPU radial pointer illumination and custom vector diagrams illustrating Neo4j multi-hop graphs, 768-dim HNSW + RRF fusion, FAISS conflict hyperplanes, and multi-view DDI fusion.
* **Connected Timeline & Gliding Nav:** Vertical architectural timeline rail with monogram badges (`AiV`, `OTU`) and a sticky glassmorphic header with an `IntersectionObserver`-driven spring active-section pill and zero-flash light/dark theme toggle.

## 5. Layout Principles
* **Wide Interactive Stage:** Content centers in a `1080px` frame with `96px` to `112px` vertical rhythm, moving from a full-width opening hero + live workbench into filterable split visual-and-proof project showcases, a connected timeline rail, and a multi-column capabilities and open-source matrix.

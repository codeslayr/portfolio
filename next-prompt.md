An architectural, minimalist software engineer portfolio for Abdurrahman Ansari designed to pass a 30-second recruiter scan with high-contrast editorial typography and zero decorative badge clutter.

**DESIGN SYSTEM (REQUIRED):**
- Platform: Web, Desktop-first responsive down to 390x844 mobile
- Theme: Dark architectural minimalism with generous whitespace and sharp 1px structural hairlines
- Background: Deep Marine Ink (#0B1017) bleeding seamlessly to the top edge
- Elevated Surface: Tempered Slate (#111823) for scrolled header bar and subtle callout planes
- Hover Surface: Brushed Graphite (#172030) for interactive rows
- Dividers: Etched Steel Hairline (#222E3F) at 1px stroke width (zero nested card-in-card cages)
- Text Primary: Crisp Chalk (#F1F5F9) for headlines, wordmark, titles, and tabular metric values
- Text Secondary: Cool Pewter (#94A3B8) for body narratives, career bullets, and dot-separated tech metadata
- Primary Accent: Cobalt Signal (#38BDF8) for top scroll-progress hairline and 2px offset keyboard focus rings
- Typography: Geist geometric sans across weights 400 to 600 with `tabular-nums`; monumental hero `<h1>`, stronger 18px wordmark, and strict 3-size body hierarchy (`clamp(1.5rem, 2.4vw, 2rem)` headings, `17px` unified body/lists/`<h3>`, `14px` metadata) in sentence case
- Buttons: Gently rounded (8px), minimum 48px touch target, single solid Crisp Chalk (#F1F5F9) primary button paired with plain typographic secondary links

**Page Structure:**
1. **Top Scroll Hairline & Single-Line Header:** 2px native scroll-progress bar at `y = 0`, visually hidden skip-to-content link, bold `Abdurrahman Ansari` wordmark on the left, and compact single-line links (`Work`, `Experience`, `Capabilities`, `Education`, `Resume`) on the right.
2. **Full-Width Architectural Hero (0 to 5s):** Wide display `<h1>` ("Software engineer building guardrailed AI agents and clinical backend systems."), 17-word supporting line naming FastAPI, multi-hop GraphRAG, Neo4j, and Next.js, one solid primary CTA (`View selected work`), and quiet text actions (`Resume PDF`, `Copy email`). No 50/50 split box, no pulsing live dot, and no bottom stat bar.
3. **Selected Work Section (5 to 15s):** Direct `<h2>Selected work</h2>` heading followed by 1px hairline-divided asymmetric 12-column editorial rows for `CareGraph`, `Nexus GraphRAG Studio`, and `Requirements Elicitation Chatbot`, featuring plain `tabular-nums` benchmark readouts (`100%` 50-case clinical eval pass rate, `<10ms` safety bypass, `768-dim` hybrid RRF retrieval), two-sentence problem/outcome proof, dot-separated stack line, and disambiguated `Live site` and `Source code` links.
4. **Experience Section (15 to 25s):** Direct `<h2>Experience</h2>` heading with left-aligned `tabular-nums` date and location column beside right-aligned engineering impact bullets for `AiVALON Health Technologies` (Software Engineer) and `Ontario Tech University`.
5. **Capabilities, Workflow & Education Section (25 to 30s):** Asymmetric two-column layout pairing core technical domains (`Languages`, `AI, agents and RAG`, `Backend, data and cloud`, `Verification and observability`) with an understated `AI-augmented engineering workflow` block and graduate credentials (`Ontario Tech University`, M.Eng. Software Engineering, `4.18 / 4.3` GPA).
6. **Contact Footer:** Direct `<h2>` closing invitation, one-click `Copy email` control with polite screen-reader announcement, GitHub and LinkedIn links, and minimal colophon.

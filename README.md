# Abdurrahman Ansari · Portfolio

Data-driven software engineering portfolio built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## Architecture
- **Zero Hardcoded UI Copy:** Update bio, interactive workbench traces, projects, experience, skills, and education in [`src/data/portfolio.ts`](src/data/portfolio.ts) (typed via [`src/types/portfolio.ts`](src/types/portfolio.ts)).
- **Design System:** Documented in [`DESIGN.md`](DESIGN.md) with Deep Marine Ink (`#070B12`) and Gallery Light (`#F8FAFC`) themes, native CSS `animation-timeline: scroll()` progress, and reduced-motion support.

## Commands
```bash
npm install
npm run dev        # Local development server
npm run verify     # Copy, accessibility, and design-system assertions
npm run typecheck  # Strict TypeScript check
npm run build      # Static production build
```

# Agent System Rules

This file governs all future AI agent interactions with this repository. Please adhere strictly to the following architectural, formatting, and deployment guidelines to maintain optimal repository health.

## Tech Stack
- **Framework:** Angular 19+ (latest CLI)
- **Styling:** Tailwind CSS (v3+) with PostCSS & Autoprefixer. Global styles reside in SCSS format (`src/styles.scss`).
- **Language:** Strict TypeScript Mode.

## Architecture Rules
1. **Enforce Standalone Components:** Do NOT use `NgModules` (`@NgModule`). All components, directives, and pipes must be standalone (`standalone: true` in the decorator).
2. **SCSS Default:** Ensure all component style files are created as `.scss`.
3. **No Boilerplate:** Maintain clean source files by removing unused default Angular boilerplate code immediately when generating components.
4. **Tailwind Styling:** Leverage Tailwind CSS utility classes directly in the `.html` files. Follow the project's color schema outlined in `tailwind.config.js` and `DESIGN.md`.

## Deployment Guardrails (CRITICAL)
- **GitHub Pages Configuration:** This project is continuously deployed to GitHub Pages via a GitHub Actions pipeline (`.github/workflows/deploy.yml`).
- **Base Href Requirement:** ANY future routing or static asset generation tasks MUST respect the base href structure: `--base-href=/page1/`.
- **Routing Note:** When creating new routes or linking to static assets, ensure paths are constructed relative to this base href to avoid breaking the CI/CD pipeline and causing 404s on the live GitHub Pages site.

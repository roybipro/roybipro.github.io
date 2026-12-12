# Roy Bipro — Portfolio

A responsive, interactive portfolio built with Next.js, React, TypeScript, and CSS. It features a persistent light/dark theme, mobile navigation, filtered recent projects, expandable project details, scroll progress, and a one-click email copy action.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Production build

```bash
npm run build
```

Next.js exports a static site to `out/`. GitHub Actions builds and deploys that folder to GitHub Pages. It is served from the root of `roybipro.github.io`; `scripts/portfolio-redirects.mjs` adds redirect pages so old `/portfolio/...` links still work.

## Recent work

- [ScholarRAG](https://github.com/roybipro/scholarrag) — research-paper RAG assistant with cited answers, faithfulness checking and an evaluation harness (thesis project).
- [Resume Tailor](https://github.com/roybipro/resume-tailor) — tailors an ATS-friendly resume to a job description, with every bullet traced to a verified profile (beta).
- [Factory Interlock](https://github.com/roybipro/factory-interlock) — safety interlock backend and live operator console for factory junctions. [Live demo](https://factory-interlock.vercel.app).
- [DaamKhoj](https://github.com/roybipro/daamkhoj-price-comparison) — price comparison across 37 Bangladeshi online shops, with Bangla search and an MCP server. [Live site](https://daamkhoj.onrender.com).
- [CareerLab](https://github.com/roybipro/careerlab) — career and research tracking workspace. [Live demo](https://careerlab-opal.vercel.app).
- [AI PR Reviewer](https://github.com/roybipro/ai-pr-reviewer) — GitHub App that reviews pull requests (in progress).
- [FluentUp](https://github.com/roybipro/fluentup) — English-learning mobile app and API for structured practice and AI tutoring.

Update project details in `app/page.tsx`, visual styles in `app/globals.css`, and portfolio images in `public/images/`.

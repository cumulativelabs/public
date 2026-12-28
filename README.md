# Cumulative Labs Public Website

This repository contains the public website for Cumulative Labs. It is a static Vite, React, and TypeScript project with handcrafted CSS and lightweight SVG/CSS motion. The production build prerenders the public homepage into HTML. The text and artwork display without JavaScript. CSS provides the optional light effect. No runtime server is required.

## Local development

Use Node.js 20.19 or newer.

```bash
npm ci
npm run dev
```

Available checks:

```bash
npm run lint
npm run typecheck
npm test -- --run
npm run build
npm run validate:build
npm run preview
```

## Public content and design

- Homepage copy and metadata: `src/App.tsx` and `index.html`
- Public-copy record: `docs/website/PUBLIC_COPY.md`
- Visual direction: `docs/website/VISUAL_DIRECTION.md`
- Public-safety rules: `docs/website/PUBLIC_SAFETY.md`
- Production web assets: `public/brand/` and `public/visuals/`
- Favicon assets: `public/favicons/`
- Social-preview image: `public/og/`

## Review and deployment

Do not implement features directly on `main`. All changes require pull-request review before merge. Production deployment and custom-domain activation require explicit Founder approval.

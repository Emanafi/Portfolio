# Elpi Manafi: Portfolio v3

Personal site for Elpi Manafi, Senior Full-Stack AI Engineer.

## What's on the page

- **Particle field**: about 42k GPU particles (Three.js + a custom shader) that morph between a sphere, galaxy, DNA helix, wave terrain and torus knot as you scroll. They react to the cursor, and a click sends a shockwave.
- **Pipeline lab**: type a message and watch a toy, in-browser version of the per-message enrichment pipeline (one structured call, two schema layers, repair re-prompt) produce a standardized record.
- **Experience**: a pinned, sideways-scrolling timeline from 2018 to now (stacks vertically on mobile).
- **Selected work**: sticky stacked cards, each with its own generative canvas.
- **Stack**: a drag-to-spin 3D tag sphere.
- **Ask the agent**: a terminal that retrieves from the facts in `src/data/content.js`, shows its tool calls and scores, cites sources, and refuses when nothing matches. No API calls.
- **Extras**: ⌘K command palette, the Konami code (↑↑↓↓←→←→BA), custom cursor, film grain, Lenis smooth scroll. Honors `prefers-reduced-motion`.

## Stack

React 18 · Vite · Tailwind · Three.js · GSAP + ScrollTrigger · Lenis · Framer Motion

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build
npm run preview
```

## Editing content

All copy lives in **`src/data/content.js`**: profile, manifesto, stats, experience, projects, skills, marquee words and the agent's knowledge base. The resume download is `public/Elpi_Resume.pdf`.

## Search engines and LLMs

`npm run build` renders the page to static HTML (most AI crawlers don't run JavaScript) and generates the title, meta tags, JSON-LD, `robots.txt`, `sitemap.xml` and `llms.txt` from `content.js`. The code is in `src/lib/seo.js` and the `prerender` plugin in `vite.config.js`. Anything a component renders on first paint must work without `window`. The share image is `public/og.png`.

## Layout

```
src/
  App.jsx                 smooth scroll, section → particle-shape wiring, palette, easter eggs
  data/content.js         every word on the site
  lib/                    field state, text effects, enrichment + retrieval toys
  components/             one file per section + ParticleField, Cursor, Nav, CommandPalette
```

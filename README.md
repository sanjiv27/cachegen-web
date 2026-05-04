# CacheGen Project Website

A polished, research-dashboard-style single-page website for the CacheGen systems project.

**Title:** CacheGen: KV Cache Compression and Streaming for LLM Serving  
**Subtitle:** Reproducing and Verifying CacheGen in Real Serving Systems  
**Authors:** Khiem Le, Sanjiv Kumaran Mohanraj — UMass Amherst

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Recharts (bar + line charts)
- Lucide React (icons)

## Running Locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Building for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Project Structure

```
src/
  components/
    Navbar.tsx          — sticky nav with active section highlighting
    Hero.tsx            — hero section with key finding banner + CTAs
    Problem.tsx         — motivation + flow diagrams + core equation
    KVCache.tsx         — KV cache explainer with shape snippet
    NaiveCompression.tsx — 3-column comparison card layout
    WhatCacheGenDoes.tsx — encode/decode pipeline stepper
    Methodology.tsx     — offline + online verification cards
    OfflineResults.tsx  — stat cards + bar charts (real metrics)
    OnlineResults.tsx   — slowdown ratio line charts + conclusion
    Simulator.tsx       — interactive CacheGen bottleneck simulator
    Insight.tsx         — 3 systems lessons + final takeaway banner
    Footer.tsx          — links, authors, paper citation
  hooks/
    useScrollReveal.ts  — IntersectionObserver-based scroll reveal
  App.tsx
  main.tsx
  index.css             — Tailwind + custom animations
```

## Updating Links

Open `src/components/Footer.tsx` and update the `LINKS` constants at the top:

```ts
const LINKS = {
  github: 'https://github.com/YOUR_ORG/cachegen',
  paper: 'https://arxiv.org/abs/2310.07240',
  slides: 'https://...',
  report: 'https://...',
}
```

## Key Metrics Used (from actual benchmark runs)

- Compression ratio: **3.29×**
- Raw KV payload: **571.5 MiB** → CacheGen: **173.7 MiB**
- Perplexity baseline: **33.028** → CacheGen: **33.022** (Δ = −0.019%)
- Online result: slowdown ratio **> 1.0** across all tested settings

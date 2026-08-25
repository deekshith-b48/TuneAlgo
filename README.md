# TuneAlgo

**Your personal algorithm for social media.**

TuneAlgo is an intent-first recommendation intelligence layer. You describe what you want from the next session in natural language. The stack compiles that sentence into a ranking policy, retrieves candidates through platform adapters, and reports whether the time you spent actually matched the goal.

This repository is the **product showcase website** — informational only. There is no cart, checkout, pricing, or payment flow.

<p align="center">
  <a href="#product-concept">Product</a> ·
  <a href="#site-map">Site map</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#tech-stack">Stack</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#deployment">Deploy</a>
</p>

---

## Why it exists

Platform algorithms optimize for engagement. Learners lose session time to off-goal recommendations even when they start with a clear intent.

TuneAlgo inverts that objective:

| Platform default | TuneAlgo |
| --- | --- |
| Maximize watch time | Maximize **intent alignment** |
| Implicit taste from clicks | Explicit **session policy** from language |
| Opaque ranking | Transparent formula with live tunings |
| Reset every visit | **Preference graph** across sessions |

Primary outcome metric:

```
Intent-Aligned Consumption Rate = minutes aligned with intent / total session minutes
```

---

## Product concept

TuneAlgo is not another social network. Intelligence lives in the compiler, graph, and ranker. Adapters connect sources (YouTube first; Instagram, Reddit, X, LinkedIn later) without cloning each app.

### Core modules

| Module | Role |
| --- | --- |
| **Natural language intent** | One LLM call compiles goal, topics, duration, difficulty, style, and exclusions into a session policy. |
| **Session timer** | Time-boxed focus with a visible budget so ranking stays time-aware. |
| **Smart ranking** | `Intent + Quality + Preference + Difficulty + Freshness − Distraction` |
| **Feedback loop** | Six controls: more like this, harder, simpler, more recent, less like this, stop showing. |
| **Session summary** | On-goal vs off-topic minutes and alignment rate. |
| **Preference graph** | Topics, difficulty, and feedback persist so later sessions start closer to you. |

Cheap-first pipeline: most candidates are scored without an LLM; escalation is expected under 5% of items. Retrieval uses official APIs, not scrapers.

### User journey

```mermaid
flowchart LR
  A[State an intent] --> B[Compile session policy]
  B --> C[Retrieve via adapters]
  C --> D[Cheap-first filter + rank]
  D --> E[Watch with live tunings]
  E --> F[Alignment summary]
  F --> G[Update preference graph]
  G --> A
```

Example prompt:

> I have 30 minutes. I want intermediate AI agents content, practical explanations, recent information, and no entertainment.

Compiles to a contract the rest of the stack must honor (`goal`, `duration`, `difficulty`, `style`, `avoid`).

### Design principles

- **Platform-independent core** — adapters change; ranking does not.
- **Privacy-first** — intent is not an ad product; export and delete the graph.
- **Intentional by design** — entertainment is a valid intent; success is alignment, not guilt.

---

## Site map

Single-page showcase with hash navigation:

| Section | Anchor | Content |
| --- | --- | --- |
| Hero | `#top` | Positioning, session mock, explore / how-it-works |
| Product | `#product` | Six feature modules, preference graph visual, adapter roadmap |
| How it works | `#how` | Five-step journey, technical path, example `session_policy.json` |
| Vision | `#vision` | Mission, value proposition, near / next / north-star horizons |
| Benefits | `#benefits` | Outcomes and illustrative alignment comparison |
| Footer | — | In-page links only; labeled as demonstration |

Skip link targets `#main`. Motion respects `prefers-reduced-motion`.

---

## Architecture

```
TuneAlgo (showcase)
├── index.html              Entry, fonts, meta
├── src/
│   ├── main.jsx            React 18 mount
│   ├── App.jsx             Shell: skip link, Nav, sections, Footer
│   ├── index.css           Tokens, utilities, mesh backgrounds
│   └── components/
│       ├── Nav.jsx         Sticky primary + mobile menu
│       ├── Hero.jsx        Narrative + live session visual
│       ├── Features.jsx    Product modules + GraphVisual
│       ├── HowItWorks.jsx  Journey + pipeline
│       ├── Vision.jsx      Mission and horizons
│       ├── Benefits.jsx    Gains + IACR comparison
│       ├── Footer.jsx
│       └── Reveal.jsx      Scroll reveal + stagger variants
├── tailwind.config.js      Signal Clarity design system
├── vite.config.js
├── vercel.json             Vite build → dist
└── package.json
```

**Design system (Signal Clarity, 2026):** light editorial canvas (`#F3F5F8`), cobalt (`#1B4DFF`) and teal (`#0D9F8F`) accents, Syne / DM Sans / IBM Plex Mono. Contrast targets WCAG 2.1 AA (body ≥ 4.5:1, large text and chrome ≥ 3:1).

---

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 18 |
| Bundler | Vite 5 |
| Styling | Tailwind CSS 3, PostCSS, Autoprefixer |
| Motion | Framer Motion 11 |
| Icons | Lucide React |
| Hosting | Vercel (static `dist`) |

No backend, auth, analytics SDK, or commerce SDK in this repo.

---

## Getting started

**Requirements:** Node.js 18+ and npm.

```bash
git clone https://github.com/deekshith-b48/TuneAlgo.git
cd TuneAlgo
npm install
npm run dev
```

Dev server: [http://localhost:5173](http://localhost:5173) (`vite --host`, port `5173`).

| Script | Command |
| --- | --- |
| Develop | `npm run dev` |
| Production build | `npm run build` |
| Preview build | `npm run preview` |

---

## Deployment

Configured for Vercel in `vercel.json`:

```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

**Git-connected project**

1. Import [deekshith-b48/TuneAlgo](https://github.com/deekshith-b48/TuneAlgo) in the Vercel dashboard.
2. Framework preset: Vite. Build: `npm run build`. Output: `dist`.
3. Deploy on every push to `main`.

**CLI**

```bash
npx vercel --prod
```

Any static host that serves the Vite `dist` folder also works.

---

## Accessibility and performance

- Skip to content, semantic landmarks, labeled graph visual.
- Focus-visible skip link; mobile nav `aria-expanded` / `aria-controls`.
- Reduced-motion paths in Framer Motion.
- Responsive layout from small screens through desktop.
- Client-only bundle; no payment or checkout scripts.

---

## What this repo is not

This site **does not** sell TuneAlgo. Do not add pricing tables, “buy now” CTAs, carts, or payment providers here. Product behavior described in the copy is the target system; this codebase is the demonstration front-end only.

---

## License

Private demonstration project unless a license file is added. All product names and platform marks belong to their owners.

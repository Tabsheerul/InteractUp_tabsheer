# InteractUp — Global Public Speaking, Debate & Leadership Stage

Redesigned web experience for **InteractUp** (`6,000+ Members • 45+ Campuses • 100% Free`), built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Three.js**, **Cobe**, **GSAP ScrollTrigger**, **Custom WebGL2 GLSL Shaders**, and **Remotion**.

## Key Experience Highlights

- **Joby-Inspired Logo Intro Reveal & Curved Hero Drop**: Branded `#4338ca` reveal sequence leading into a GPU-scaled quarter-circle curved Hero Stage paired with a studio-lit 3D Condenser Broadcast Microphone.
- **11-Stage Curved Orbital Rail + Spatial Vertical Transitions**: Persistent floating left Bezier arc rail (`01 HOME LOUNGE` → `11 IMPACT & BRAND`) with physically grounded upward/downward Estrela transitions.
- **WebGL2 Ink-Bleed Theme Switcher**: Organic FBM fractal noise ink-bleed shader toggling between **Daylight Mode** (`#f5f2ea`) and **Midnight Neon** (`#070910`).
- **Interactive Speaking & Community Labs**: 30-Second Speak Booth diagnostics, 3D Certificate Streak Arena, Pan-India Pulse Cobe Globe locked across 6 India hubs, 13 ease-in-out Specialized Ecosystem accordions, and University Immersion Calculator.
- **Round-1 Deliverables (`deliverables/`)**:
  - `InteractUp-Walkthrough-Video.mp4` — Remotion + Edge TTS narrated product demo (`remotion/`)
  - `InteractUp-Project-Documentation.docx` — Full concept, UX decisions, architecture & optimization guide
  - `InteractUp-Tools-And-AI-Disclosure.docx` — Complete stack, tools & AI disclosure Word file

## Running Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Rendering Walkthrough Video (`remotion/`)

```bash
cd remotion
npm install
npx remotion render src/index.ts InteractUpWalkthrough ../deliverables/InteractUp-Walkthrough-Video.mp4 --crf 20
```

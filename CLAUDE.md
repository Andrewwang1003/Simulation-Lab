# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## What this is

A hub of interactive simulations. The home page lists every simulation, breaks each project down, and links into it; the first one is a motor-driven arm held at a target angle by a PID controller. It uses Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict), Tailwind CSS v4 and Recharts 3.

It is a fully static site: no accounts, no saved runs, no database and no server code. Every page is pre-rendered at build time and the simulations run entirely in the browser. It was split off from the `PID_sim` project, which keeps the account and saved-run features; don't add them back here.

## Commands

```bash
npm run dev         # dev server on http://localhost:3000
npm run build       # production build (also type-checks); every route should be ○ or ● (static)
npm run typecheck   # tsc --noEmit
npm run lint        # eslint . (Next 16 removed `next lint`)
```

There is no test runner yet. The simulation module can be run directly with Node 24's built-in TypeScript support, which is useful for checking gain presets or physics changes:

```ts
// scratch.ts, run with: node scratch.ts
import * as s from "/abs/path/to/src/simulations/pid-arm/engine/simulation.ts";
```

This only works because `simulation.ts` imports its types through a relative path and uses no `@/` aliases at runtime. Keep it that way.

## Architecture

### Routes and the simulation registry

- `/` is the hub (`src/components/landing/*`), in this order: hero with a live preview, the catalog of simulations (`#simulations`; each card is one link into its simulator), the PID arm's project breakdown (`#about`), the how-it-works explainer (`#how-it-works`) and a call to action. A new simulation should get its own breakdown section here.
- `/simulations/[slug]` looks the slug up in the registry, `await`s `entry.load()` to get the client component, and wraps it in the page header. Its breadcrumb goes back to `/#simulations`. There is no separate `/simulations` list page.
  - `generateStaticParams` plus `dynamicParams = false` pre-render one page per registered simulation; any other slug returns 404.
  - In Next 16, `params` is a Promise.
- **`src/simulations/registry.ts`** is the extension point. Each entry is a `SimulationMeta` (from `src/simulations/types.ts`) plus `load: () => import("./<slug>/Simulator")`.
  - The hub, catalog, footer and route all read from this list.
  - Metadata lives in `<slug>/meta.ts` so that listing pages never import simulation code.
  - To add a simulation: create `src/simulations/<slug>/` with `meta.ts` and a default-exported `"use client"` component that takes no props, then add one registry entry.
- Each simulation folder is self-contained. `pid-arm/` holds its types, engine, config, hook, components, the landing `Preview.tsx`, and `responses.ts`.
- `responses.ts` runs the engine offline. Server components such as `HowItWorks` and the catalog card call it at build time and draw the result with the hook-free `MiniResponse` SVG, so those charts show real simulation output without shipping any JavaScript.

### PID arm data flow

1. **`pid-arm/types.ts`**: shared types (`PIDGains`, `ArmParams`, `MotorParams`, `SimulationState`, `TorqueBreakdown`, `SimulationSample`, `StepMetrics`).
2. **`pid-arm/engine/simulation.ts`**: pure, React-free functions. `simulationStep(sim, gains, arm, motor, dt)` runs `pidStep` followed by `armStep` and returns a new immutable `SimulationState`. `setTarget` and `applyImpulse` also reset the step-response tracker that `stepMetrics` reads.
3. **`pid-arm/useArmSimulation.ts`**: runs a `requestAnimationFrame` loop with a fixed time step (`SIM_DT`) and a speed multiplier.
   - Gains and arm params are read from a ref, so slider changes apply without restarting the loop.
   - The hook exposes `frame`, updated every animation frame, and `history`, sampled every 0.05 s of simulated time over a 10 s window.
   - Both `Simulator.tsx` and `Preview.tsx` use it.
4. **`pid-arm/Simulator.tsx`**: the client-side root that owns UI state (gains, payload, speed, running) and wires the hook to the components in `pid-arm/components/`.

`pid-arm/config.ts` reads the `NEXT_PUBLIC_*` env defaults (see `.env.example`) and defines the arm and motor constants, the gain presets and the slider limits. The preset gains, and the explainer gains in `HowItWorks.tsx`, were chosen by running the simulation offline. If you change the physics constants, re-check them.

### Design system

- **Tokens:** defined in `src/app/globals.css` under `@theme`, and used as utilities such as `text-ink`, `bg-surface`, `border-line`, `shadow-card`, `shadow-float` and `text-term-p`. Prefer the tokens over raw Tailwind palette classes.
  - Custom utilities: `text-display`/`text-title` (light weight, tight tracking), `guides` (hairlines framing the content column on screens 1280px and wider) and `wash` (a P/I/D-coloured gradient behind product previews).
- **Shared building blocks:**
  - `src/components/ui/layout.tsx`: `Container`, `Section`, `Eyebrow`, `SplitHeading` (lead in ink, continuation in muted grey), `Card` and `BrowserFrame`.
  - `src/components/ui/Button.tsx`: `Button`/`ButtonLink` with variants `primary`, `secondary`, `ghost`, `inverse` and `selected`, plus an `arrow` option whose chevron grows into an arrow on hover.
- **Fonts:** Geist and Geist Mono, loaded with `next/font` in `layout.tsx`.

## Conventions and gotchas

- **Units:** the simulation uses radians internally. `SimulationSample` (chart data), `StepMetrics` and all UI props use degrees. Convert with `degToRad`/`radToDeg` at the hook and dashboard boundary.
- **Angle convention:** 0 is horizontal, +90° is straight up and −90° hangs straight down. `armStep` has hard stops at ±90°. Gravity torque is negative and scales with `cos(angle)`.
- **Controller details:**
  - The D term is computed on the measurement (`-kd * angularVelocity`), not on the error, so moving the target causes no derivative kick.
  - The integral uses conditional anti-windup while the output is saturated at `maxTorque`.
- **Frozen state:** React 19 freezes state in development. Never mutate an array or object that was passed to `useState`. The hook keeps its own copy in `historyRef` for this reason, because pushing to the state array threw an error.
- **Chart redraws:** `ResponseChart` is wrapped in `memo` and only redraws when `history` changes. Keep `isAnimationActive={false}` on its lines.
- **Shared colors:** each concept (P, I, D, gravity, target and so on) has one color, defined in `pid-arm/components/colors.ts` and mirrored as `--color-term-*`, `--color-target` and `--color-gravity` in `globals.css`. Keep the two in sync.
- **Tailwind class conflicts:** don't combine conflicting utilities such as `bg-white` and `bg-slate-900` on one element. Pick one `Button` variant per element (for example `selected` vs `secondary`) rather than adding classes on top of one.
- **Plain-English hints:** the explanations in the hint box come from `explain()` in `pid-arm/components/insight.ts`, a priority-ordered list of rules.
- **Files in the project folder:** Tailwind v4 scans the project directory. Don't create browser profiles, sockets or other scratch files inside the repo, because a socket file there crashed Turbopack.
- **`.env` files:** reading or editing `.env*` is denied in `.claude/settings.json`. The site has no secrets; `.env.example` only holds optional `NEXT_PUBLIC_*` defaults.
- **Deployment:** any static host. On Vercel, import the GitHub repo with the default Next.js settings; no environment variables or database are needed.

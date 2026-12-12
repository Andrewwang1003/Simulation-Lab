# Simulation Lab

A hub of interactive simulations that run entirely in the browser. The home page lists
every simulation and breaks each project down, then you open one and run it live.
The first simulation is a motor-driven arm held at a target angle by a PID controller.

Built with Next.js (App Router), React, TypeScript, Tailwind CSS and Recharts. It's a
fully static site: no accounts, no database, no server code, nothing to configure.

## Setup

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Scripts

| Script              | What it does                     |
| ------------------- | -------------------------------- |
| `npm run dev`       | Start the dev server             |
| `npm run build`     | Build the static site            |
| `npm run start`     | Serve the production build       |
| `npm run lint`      | Run ESLint                       |
| `npm run typecheck` | Run the TypeScript checker       |

## Adding a simulation

1. Create `src/simulations/<slug>/` with a `meta.ts` (title, tagline, description,
   concepts) and a default-exported `"use client"` component.
2. Add one entry to `src/simulations/registry.ts`.

The home page catalog, footer and `/simulations/<slug>` page pick it up automatically.
Add a breakdown section for it to the home page (`src/app/page.tsx`).

## Deploy to Vercel (free)

1. Push to GitHub.
2. At vercel.com, choose Add New, then Project, and pick the repository. Keep the
   default Next.js settings and deploy. No environment variables are needed.

Every push to `main` then deploys automatically.

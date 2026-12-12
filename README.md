# Simulation Lab

**Live site:** https://simulation-lab-seven.vercel.app

Some ideas in engineering and physics are much easier to understand once you can poke at
them. Simulation Lab is a collection of small, interactive simulations that run right in
your browser. For each one, the home page first explains what the project is and how it
works, then you open the simulation and try it yourself.

There's nothing to sign up for and nothing to install. Open the site and start playing.

> **How this relates to PID_sim**
> This repo is the **lightweight showcase** version.
> [PID_sim](https://github.com/Andrewwang1003/Simulator) is the full version of the PID
> arm, with accounts, Google sign-in and saved runs backed by a database. This repo keeps
> the simulations and drops all of that, so it's a simple static site that's easy to host
> and share. The full version is live at https://simulator-ten-lake.vercel.app

## The simulations

### PID arm

A motor holds an arm up against gravity, controlled by a PID controller: the same kind
of control loop used in drones, robots, cruise control and thermostats. You can:

- Tune the controller's three gains (Kp, Ki and Kd) and watch the arm respond live.
- Start from presets that range from sluggish to unstable.
- Drag the target angle, add weight at the tip, or kick the arm to see if it recovers.
- Read plain-English hints explaining what the arm is doing and why.

More simulations will be added over time.

## Using the site

1. **Home page:** browse the list of simulations, then scroll down for each project's
   breakdown: what problem it models, how it works, and what to try.
2. **Click a simulation** to open it and run it live.

Nothing you do is saved or sent anywhere. Each simulation runs entirely in your browser
and starts fresh when you reload.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command             | What it does                            |
| ------------------- | --------------------------------------- |
| `npm run dev`       | Start the site on http://localhost:3000 |
| `npm run build`     | Build the site for production           |
| `npm run start`     | Serve the production build              |
| `npm run lint`      | Check the code style                    |
| `npm run typecheck` | Check the TypeScript types              |

## Put it online

The site has no database or secrets, so hosting it is simple. On
[Vercel](https://vercel.com) (free):

1. Choose Add New → Project and pick this repository.
2. Keep the default settings and click Deploy.

Every push to `main` then updates the site automatically.

## Add a new simulation

1. Make a folder `src/simulations/<name>/` containing:
   - `meta.ts`: the title, one-line tagline, description and key concepts.
   - A `"use client"` component (the default export) that renders the simulation.
2. Add one line for it to `src/simulations/registry.ts`.
3. Add a breakdown section for it to the home page in `src/app/page.tsx`.

The home page list, the footer and the simulation's own page at
`/simulations/<name>` pick it up automatically.

## What's inside

```
src/
  app/                     pages: the home page and /simulations/[name]
  simulations/pid-arm/     the PID arm: physics engine, controller, settings, UI
  simulations/registry.ts  the list of simulations
  components/landing/      home page sections: intro, simulation list, breakdowns
  components/ui/, site/    shared building blocks, header and footer
```

Built with Next.js, React, TypeScript, Tailwind CSS and Recharts.

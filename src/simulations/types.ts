import type { ComponentType } from "react";

/**
 * Everything the site needs to list, describe and route to a simulation.
 * Metadata only, so the landing page and catalog never load simulation code.
 */
export interface SimulationMeta {
  /** URL segment: /simulations/<slug> */
  slug: string;
  title: string;
  /** One line shown on cards. */
  tagline: string;
  /** Two or three sentences shown above the simulator. */
  description: string;
  category: string;
  /** Concepts the simulation teaches, shown as chips. */
  concepts: string[];
  /** Short labels for the preview tiles on the catalog card. */
  highlights: string[];
}

export interface SimulationEntry extends SimulationMeta {
  /** Lazily loads the client component that renders the simulation. */
  load: () => Promise<{ default: ComponentType }>;
}

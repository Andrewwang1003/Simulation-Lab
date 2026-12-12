import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import ProjectBreakdown from "@/components/landing/ProjectBreakdown";
import SimulationCatalog from "@/components/landing/SimulationCatalog";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow, Section, SplitHeading } from "@/components/ui/layout";

/**
 * The hub: every simulation first, then each project broken down, then a way in.
 * The breakdown sections are the PID arm's; give each new simulation its own.
 */
export default function Home() {
  return (
    <>
      <Hero />

      <Section id="simulations" className="border-t border-line">
        <div className="mb-12 max-w-3xl">
          <Eyebrow>Simulations</Eyebrow>
          <SplitHeading lead="Pick a project." rest="Open one to run it live, or scroll on for how it works first." />
        </div>
        <SimulationCatalog />
      </Section>

      <ProjectBreakdown />
      <HowItWorks />

      <Section tone="ink" className="py-16 md:py-20">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <SplitHeading
            lead={<span className="text-white">Ready to tune your first loop?</span>}
            rest={<span className="text-white/60">Start from a preset and see how far you can push it.</span>}
            className="max-w-2xl"
          />
          <ButtonLink href="/simulations/pid-arm" variant="inverse" size="lg" arrow className="w-full md:w-auto">
            Run the PID arm
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}

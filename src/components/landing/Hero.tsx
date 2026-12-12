import { ButtonLink } from "@/components/ui/Button";
import { BrowserFrame, Container, Eyebrow, SplitHeading } from "@/components/ui/layout";
import PidArmPreview from "@/simulations/pid-arm/Preview";
import { SIMULATIONS } from "@/simulations/registry";

export default function Hero() {
  return (
    <section className="guides relative overflow-hidden">
      {/* Colour wash behind the product preview */}
      <div className="wash pointer-events-none absolute inset-y-0 right-0 hidden w-2/3 [mask-image:linear-gradient(to_right,transparent,black_35%)] lg:block" aria-hidden />
      <Container className="relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-28">
        <div className="animate-fade-up">
          <Eyebrow>
            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs ring-1 ring-accent-line">Lab</span>
            {SIMULATIONS.length} {SIMULATIONS.length === 1 ? "simulation" : "simulations"}, more on the way
          </Eyebrow>
          <SplitHeading
            as="h1"
            size="hero"
            lead="Simulations you can push, drag and break."
            rest="Each project is broken down first, so you know what you're looking at. Then you run it live in the browser."
          />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#simulations" size="lg" arrow className="w-full sm:w-auto">
              Browse simulations
            </ButtonLink>
            <ButtonLink href="/simulations/pid-arm" size="lg" variant="secondary" className="w-full sm:w-auto">
              Run the PID arm
            </ButtonLink>
          </div>
          <p className="mt-6 text-sm text-muted">Runs in your browser. Nothing to install, no sign-up.</p>
        </div>

        <div className="animate-fade-up [animation-delay:120ms]">
          <BrowserFrame url="pid-sim / pid-arm">
            <PidArmPreview />
          </BrowserFrame>
        </div>
      </Container>
    </section>
  );
}

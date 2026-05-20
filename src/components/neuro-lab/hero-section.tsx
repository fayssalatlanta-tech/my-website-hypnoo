import { FallingCode } from "./falling-code";
import { NeuralHeroVisual } from "./neural-hero-visual";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden border-b border-white/15 bg-lab-bg px-4 pb-20 pt-14 sm:px-6 sm:pb-28 sm:pt-20 scroll-mt-14 sm:scroll-mt-16"
    >
      <div
        className="motion-safe:animate-grid-drift pointer-events-none absolute inset-0 -z-10 bg-lab-grid bg-grid opacity-[0.22] motion-reduce:animate-none motion-reduce:opacity-[0.12]"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-lab-magenta/[0.07] via-transparent to-[#000000]" />

      <FallingCode />

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-center">
        <div className="flex flex-col gap-8">
          <p className="inline-flex min-h-[44px] w-fit items-center border border-lab-magenta/50 bg-black px-4 py-2 text-[11px] uppercase tracking-[0.35em] text-lab-magenta shadow-[0_0_0_1px_rgba(255,0,225,0.5),0_0_16px_rgba(255,255,255,0.2),0_0_28px_rgba(255,0,225,0.55),0_0_48px_rgba(0,242,255,0.2)] backdrop-blur-sm sm:text-xs">
            Access Granted
          </p>

          <div className="space-y-4">
            <h1 className="lab-heading-glow max-w-4xl text-2xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
              <span className="motion-safe:animate-glitch motion-reduce:animate-none inline-block">
                SYSTEM OVERRIDE: RECODE YOUR NEURAL ARCHITECTURE
              </span>
            </h1>
            <p className="max-w-2xl text-sm text-zinc-100 sm:text-base">
              &ldquo;Your reality is a legacy system running on outdated code.
              Access the Parallel Reality Protocol and synchronize your
              brain&rsquo;s hemispheres to collapse the distance between who you
              are and who you want to be.&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a href="#science" className="lab-button-cyan">
              View schematic →
            </a>
            <a href="#cases" className="lab-button">
              Declassify logs
            </a>
            <a href="#product" className="lab-button-cyan">
              Open Protocol Store
            </a>
          </div>
        </div>

        <NeuralHeroVisual />
      </div>
    </section>
  );
}

export function ProductSection() {
  return (
    <section
      id="product"
      className="border-b border-white/15 bg-lab-bg px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs uppercase tracking-[0.3em] text-lab-magenta">
            Product
          </p>
          <h2 className="lab-heading-glow text-2xl font-semibold sm:text-3xl">
            NEURAL OVERRIDE Delivery
          </h2>
          <p className="text-sm text-zinc-100 sm:text-base">
            Neural Patch v1.0 is the primary delivery mechanism for the NEURAL OVERRIDE protocol—one focused, cinematic upgrade channel instead of a maze of tiers.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <article className="relative overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-br from-white/[0.06] to-black p-6 shadow-[0_0_0_1px_rgba(255,0,225,0.12),0_0_48px_rgba(255,0,225,0.14),0_0_88px_rgba(0,242,255,0.1)] backdrop-blur-lg">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lab-magenta/60 to-transparent" />
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-lab-magenta">
              Primary NEURAL OVERRIDE channel
            </p>
            <h3 className="lab-heading-glow mt-3 text-2xl font-bold tracking-tight">
              Neural Patch v1.0 [Full Access]
            </h3>
            <p className="mt-1 text-sm text-zinc-500">
              NEURAL OVERRIDE protocol // stable release
            </p>
            <ul className="mt-6 space-y-3 text-sm text-zinc-100">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lab-magenta shadow-[0_0_10px_rgba(255,0,225,0.85)]" />
                <span>
                  Binaural-driven Neural Patch delivering the full NEURAL OVERRIDE experience through guided hemispheric sync.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lab-magenta shadow-[0_0_10px_rgba(255,0,225,0.85)]" />
                <span>
                  Optimized for nightly sessions; designed to rewrite legacy belief code without overwhelming your conscious firewall.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lab-magenta shadow-[0_0_10px_rgba(255,0,225,0.85)]" />
                <span>
                  Includes protocol briefings and integration prompts for aligning new identity architectures with waking reality.
                </span>
              </li>
            </ul>
            <div className="mt-6 flex items-baseline justify-between gap-4">
              <p className="text-lg font-semibold text-lab-cyan [text-shadow:0_0_12px_rgba(0,242,255,0.55),0_0_28px_rgba(0,242,255,0.35)]">
                $49.99 <span className="text-xs font-normal text-zinc-500">[ONE-TIME UPGRADE]</span>
              </p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                No subscriptions • single unlock
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

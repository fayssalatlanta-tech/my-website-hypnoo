type Case = {
  id: string;
  subject: string;
  role: string;
  plain: string;
  cipher: string;
};

const cases: Case[] = [
  {
    id: "LOG-702",
    subject: "Clinical Log #702",
    role: "Post-NEURAL OVERRIDE debrief",
    plain:
      "LOG #702: Subject reported 94% reduction in limiting beliefs. Reality alignment achieved in 14 cycles.",
    cipher:
      "XJ9▓░K∑⌬7FΩΨ2⌗≈QΣΨ01ア∴⌖░▓XJ9▓░K∑⌬7FΩΨ2⌗≈QΣΨ01ア∴⌖░▓",
  },
  {
    id: "LOG-719",
    subject: "Clinical Log #719",
    role: "Self-sabotage mitigation",
    plain:
      "LOG #719: Subject recorded 87% collapse in self-sabotage loops. Task initiation latency down from 41s to 6s.",
    cipher:
      "ΣΨΩ▓∮⌗01ア∑≈≠⌬░Ψ7F∴⌖K▓XJΣΨΩ▓∮⌗01ア∑≈≠⌬░Ψ7F∴⌖K▓XJ",
  },
  {
    id: "LOG-733",
    subject: "Clinical Log #733",
    role: "Identity drift stabilization",
    plain:
      "LOG #733: Hemispheric sync sustained for 21 consecutive nights. Reported 92% reduction in identity drift and intrusive noise.",
    cipher:
      "⌬⌖⌗∑Ψ01▓░アΩ≈∴⌗ΨF7KΣXJ▓░⌬⌖⌗∑Ψ01▓░アΩ≈∴⌗ΨF7KΣXJ▓░",
  },
];

function CaseCard({ item }: { item: Case }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/12 bg-white/[0.03] p-5 shadow-[0_0_0_1px_rgba(255,0,225,0.08)] backdrop-blur-md">
      <div
        className="pointer-events-none absolute -right-2 top-6 rotate-[5deg] select-none text-4xl font-black uppercase tracking-widest text-lab-magenta/20 blur-sm sm:text-5xl"
        aria-hidden
      >
        TOP SECRET
      </div>

      <div className="relative space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-xs text-lab-magenta">CLINICAL LOG // {item.id}</p>
          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">
            encrypted excerpt
          </p>
        </div>
        <h3 className="lab-heading-glow text-lg font-semibold">{item.subject}</h3>
        <p className="text-xs text-zinc-500">{item.role}</p>

        <div className="relative min-h-[4.5rem] text-sm leading-relaxed">
          <p className="transition-opacity duration-300 group-hover:opacity-0 motion-reduce:hidden">
            <span className="block font-mono text-[11px] tracking-tight text-lab-cyan/90 sm:text-xs">
              {item.cipher}
            </span>
          </p>
          <p className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:static motion-reduce:opacity-100 motion-reduce:transition-none">
            <span className="text-zinc-100">{item.plain}</span>
          </p>
        </div>
      </div>
    </article>
  );
}

export function CaseFilesSection() {
  return (
    <section
      id="cases"
      className="border-b border-white/15 bg-lab-bg px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs uppercase tracking-[0.3em] text-lab-magenta">
            Clinical Logs
          </p>
          <h2 className="lab-heading-glow text-2xl font-semibold sm:text-3xl">
            Clinical Logs Archive
          </h2>
          <p className="text-sm text-zinc-100 sm:text-base">
            Encrypted case files from the NEURAL OVERRIDE protocol. Hover excerpts to decrypt; with reduced motion enabled, decrypted text is shown by default.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {cases.map((c) => (
            <CaseCard key={c.id} item={c} />
          ))}
        </div>
      </div>
    </section>
  );
}

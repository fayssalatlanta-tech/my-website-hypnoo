function HemisphereSyncIcon() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="lab-svg-glow h-24 w-full text-lab-cyan"
      aria-hidden
    >
      <circle
        cx="40"
        cy="60"
        r="28"
        fill="none"
        stroke="#00F2FF"
        strokeWidth="1.5"
        opacity="0.95"
      />
      <circle
        cx="80"
        cy="60"
        r="28"
        fill="none"
        stroke="#FF00E1"
        strokeWidth="1.5"
        opacity="0.95"
      />
      <path d="M68 60h-16" stroke="#00F2FF" strokeWidth="2" strokeLinecap="round" />
      <path d="M60 52v16" stroke="#FF00E1" strokeWidth="1.5" strokeLinecap="round" opacity="0.75" />
      <circle cx="40" cy="60" r="4" fill="#00F2FF" opacity="0.95" />
      <circle cx="80" cy="60" r="4" fill="#FF00E1" opacity="0.95" />
      <text
        x="60"
        y="14"
        textAnchor="middle"
        fill="currentColor"
        fontSize="9"
        style={{ fontFamily: "var(--font-jetbrains), ui-monospace, monospace" }}
      >
        HEMISYNC
      </text>
    </svg>
  );
}

function FrequencyBypassIcon() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="lab-svg-glow h-24 w-full text-lab-cyan"
      aria-hidden
    >
      <rect
        x="18"
        y="44"
        width="84"
        height="32"
        rx="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="4 3"
        opacity="0.85"
      />
      <path
        d="M22 76c12-28 24-28 36 0s24 28 36 0"
        fill="none"
        stroke="#FF00E1"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M24 60h72" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <circle cx="24" cy="60" r="3" fill="#00F2FF" />
      <circle cx="96" cy="60" r="3" fill="#FF00E1" />
      <text
        x="60"
        y="14"
        textAnchor="middle"
        fill="currentColor"
        fontSize="9"
        style={{ fontFamily: "var(--font-jetbrains), ui-monospace, monospace" }}
      >
        FIREWALL
      </text>
    </svg>
  );
}

function CoreTargetIcon() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="lab-svg-glow h-24 w-full text-lab-cyan"
      aria-hidden
    >
      <circle cx="60" cy="62" r="26" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <circle cx="60" cy="62" r="14" fill="none" stroke="#00F2FF" strokeWidth="1.8" />
      <circle cx="60" cy="62" r="5" fill="#FF00E1" opacity="0.95" />
      <path d="M60 28v12M60 84v12M28 62h12M80 62h12" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <text
        x="60"
        y="14"
        textAnchor="middle"
        fill="currentColor"
        fontSize="9"
        style={{ fontFamily: "var(--font-jetbrains), ui-monospace, monospace" }}
      >
        PINEAL CORE
      </text>
    </svg>
  );
}

const panels = [
  {
    title: "Hemispheric Sync Lock",
    body: "Bi-hemispheric coupling establishes a shared clock signal, collapsing oscillation drift so NEURAL OVERRIDE can write to a unified neural architecture.",
    icon: <HemisphereSyncIcon />,
  },
  {
    title: "Firewall Bypass Channel",
    body: "Sub-threshold carrier slips under conscious firewalls, routing payloads through bypass bands that target neural plasticity instead of surface thought loops.",
    icon: <FrequencyBypassIcon />,
  },
  {
    title: "Pineal Gland Targeting",
    body: "Once hemispheric sync stabilizes, signal density is focused around the Pineal Gland, reinforcing deep-core identity updates while preserving reversible audit trails.",
    icon: <CoreTargetIcon />,
  },
];

export function ScienceSection() {
  return (
    <section
      id="science"
      className="border-b border-white/15 bg-lab-bg px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs uppercase tracking-[0.3em] text-lab-magenta">
            Science // classified briefing
          </p>
          <h2 className="lab-heading-glow text-2xl font-semibold sm:text-3xl">
            THE FIREWALL BYPASS: HEMISPHERIC SYNC
          </h2>
          <p className="text-sm text-zinc-100 sm:text-base">
            &ldquo;Leveraging advanced Binaural Tech to target the Pineal Gland
            and Neural Plasticity. This isn&apos;t motivation; it&apos;s
            Bio-Engineering for your subconscious mind.&rdquo;
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {panels.map((p) => (
            <article
              key={p.title}
              className="flex flex-col gap-4 rounded-2xl border border-white/12 bg-white/[0.03] p-5 shadow-[0_0_0_1px_rgba(255,0,225,0.14),0_0_40px_rgba(0,242,255,0.08),0_0_72px_rgba(255,0,225,0.05)] backdrop-blur-md"
            >
              <div className="rounded-xl border border-lab-magenta/25 bg-black p-3">
                <div className="flex justify-center [&>svg]:h-24 [&>svg]:w-full">
                  {p.icon}
                </div>
              </div>
              <h3 className="lab-heading-glow text-lg font-semibold">{p.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                {p.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

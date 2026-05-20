import { WireframeBrain } from "./wireframe-brain";

const BAR_COUNT = 40;

function HeroSpectrumBars() {
  const width = BAR_COUNT * 5;
  const heights = Array.from({ length: BAR_COUNT }, (_, i) => {
    const t = i / (BAR_COUNT - 1);
    const wave = Math.sin(t * Math.PI * 2.2) * 0.35 + 0.65;
    const spike = ((i * 11) % 17) / 17;
    return Math.min(42, 10 + wave * 22 + spike * 14);
  });

  return (
    <svg
      className="lab-svg-glow mx-auto h-14 w-full max-w-xl sm:h-16"
      viewBox={`0 0 ${width} 48`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      <defs>
        <linearGradient
          id="heroSpectrumCyanMagenta"
          x1="0"
          y1="0"
          x2={width}
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#00F2FF" />
          <stop offset="45%" stopColor="#FF2A8A" />
          <stop offset="100%" stopColor="#FF00E1" />
        </linearGradient>
      </defs>
      {heights.map((h, i) => (
        <rect
          key={i}
          x={i * 5 + 1}
          y={46 - h}
          width="3"
          height={h}
          rx="1"
          fill="url(#heroSpectrumCyanMagenta)"
          opacity="0.92"
        />
      ))}
    </svg>
  );
}

function HeroCyanSineStrip() {
  const w = 400;
  const mid = 22;
  const amp = 9;
  const steps = 72;
  let d = `M 0 ${mid}`;
  for (let i = 1; i <= steps; i += 1) {
    const x = (i / steps) * w;
    const y = mid + Math.sin((i / steps) * Math.PI * 5) * amp;
    d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }

  return (
    <svg
      className="lab-svg-glow mx-auto h-9 w-full max-w-lg sm:h-10"
      viewBox={`0 0 ${w} 44`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      <path
        d={d}
        fill="none"
        stroke="#00F2FF"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function NeuralHeroVisual() {
  return (
    <div className="relative mx-auto flex w-full max-w-lg flex-col gap-3">
      <div className="lab-hero-brain-glow relative overflow-hidden rounded-2xl border border-white/12 bg-black px-4 py-6 sm:px-6 sm:py-8">
        <WireframeBrain />
      </div>
      <HeroCyanSineStrip />
      <div className="flex justify-between px-1 font-mono text-[10px] uppercase tracking-[0.4em] text-white/75 sm:text-[11px]">
        <span>40Hz</span>
        <span>Gamma</span>
      </div>
      <HeroSpectrumBars />
    </div>
  );
}

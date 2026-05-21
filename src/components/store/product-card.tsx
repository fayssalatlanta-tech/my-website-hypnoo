import Link from "next/link";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/store/${product.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-white/[0.03] backdrop-blur-md transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(255,0,225,0.25),0_0_40px_rgba(0,242,255,0.12),0_0_72px_rgba(255,0,225,0.08)]"
    >
      {/* Top accent line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lab-magenta/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Category + Badge */}
      <div className="flex items-center justify-between px-5 pt-5">
        <span className="text-[10px] uppercase tracking-[0.3em] text-lab-magenta">
          {product.categoryLabel}
        </span>
        {product.isBundle && (
          <span className="rounded-full border border-lab-cyan/40 bg-lab-cyan/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-lab-cyan">
            Bundle
          </span>
        )}
        {product.isFeatured && !product.isBundle && (
          <span className="rounded-full border border-lab-magenta/40 bg-lab-magenta/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-lab-magenta">
            Featured
          </span>
        )}
      </div>

      {/* Visual — frequency waveform */}
      <div className="mx-5 mt-4 flex h-20 items-center justify-center rounded-xl border border-white/8 bg-black">
        <WaveformIcon category={product.category} />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 px-5 pb-5 pt-4">
        <h3 className="lab-heading-glow text-lg font-semibold leading-tight transition-colors">
          {product.title}
        </h3>
        <p className="text-xs text-zinc-500">{product.subtitle}</p>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-zinc-400">
          {product.description}
        </p>

        {/* Meta row */}
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-lab-cyan [text-shadow:0_0_12px_rgba(0,242,255,0.5)]">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-zinc-600 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <span className="text-[11px] text-zinc-600">{product.duration}</span>
        </div>
      </div>
    </Link>
  );
}

function WaveformIcon({ category }: { category: string }) {
  if (category === "hypnosis") {
    // Slow theta wave
    const w = 200;
    const mid = 25;
    let d = `M 0 ${mid}`;
    for (let i = 1; i <= 60; i++) {
      const x = (i / 60) * w;
      const y = mid + Math.sin((i / 60) * Math.PI * 3) * 14;
      d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return (
      <svg viewBox={`0 0 ${w} 50`} className="h-10 w-3/4" aria-hidden>
        <path d={d} fill="none" stroke="#FF00E1" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
      </svg>
    );
  }

  if (category === "binaural") {
    // Dual overlapping waves
    const w = 200;
    const mid = 25;
    let d1 = `M 0 ${mid}`;
    let d2 = `M 0 ${mid}`;
    for (let i = 1; i <= 60; i++) {
      const x = (i / 60) * w;
      d1 += ` L ${x.toFixed(1)} ${(mid + Math.sin((i / 60) * Math.PI * 6) * 12).toFixed(1)}`;
      d2 += ` L ${x.toFixed(1)} ${(mid + Math.sin((i / 60) * Math.PI * 6.8) * 10).toFixed(1)}`;
    }
    return (
      <svg viewBox={`0 0 ${w} 50`} className="h-10 w-3/4" aria-hidden>
        <path d={d1} fill="none" stroke="#00F2FF" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
        <path d={d2} fill="none" stroke="#FF00E1" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      </svg>
    );
  }

  // focus-music — spectrum bars
  const bars = Array.from({ length: 24 }, (_, i) => {
    const t = i / 23;
    return 6 + Math.sin(t * Math.PI * 2.5) * 12 + ((i * 7) % 5) * 2;
  });
  return (
    <svg viewBox="0 0 200 50" className="h-10 w-3/4" aria-hidden>
      {bars.map((h, i) => (
        <rect
          key={i}
          x={i * 8 + 4}
          y={48 - h}
          width="4"
          height={h}
          rx="1"
          fill={i % 2 === 0 ? "#00F2FF" : "#FF00E1"}
          opacity="0.75"
        />
      ))}
    </svg>
  );
}

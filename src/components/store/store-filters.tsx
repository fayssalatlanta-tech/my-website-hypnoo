"use client";

import { CATEGORY_OPTIONS, type ProductCategory } from "@/data/products";

type Props = {
  active: ProductCategory | "all";
  onChange: (category: ProductCategory | "all") => void;
};

export function StoreFilters({ active, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORY_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`inline-flex min-h-[44px] items-center rounded-lg border px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] transition-all duration-200 sm:text-sm ${
            active === opt.value
              ? "border-lab-cyan/60 bg-lab-cyan/10 text-lab-cyan shadow-[0_0_16px_rgba(0,242,255,0.25)]"
              : "border-white/12 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-zinc-200"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

import type { Metadata } from "next";
import { SiteHeader } from "@/components/neuro-lab/site-header";
import { StoreGrid } from "@/components/store/store-grid";

export const metadata: Metadata = {
  title: "Store — The Neuro-Lab",
  description:
    "Hypnosis sessions, binaural beats, and focus music engineered to upgrade your neural architecture.",
};

export default function StorePage() {
  return (
    <main className="min-h-screen bg-lab-bg text-zinc-100">
      <SiteHeader />

      <section className="px-4 pb-20 pt-14 sm:px-6 sm:pb-28 sm:pt-20">
        <div className="mx-auto max-w-6xl space-y-10">
          {/* Page header */}
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-lab-magenta">
              Protocol Store
            </p>
            <h1 className="lab-heading-glow text-3xl font-bold sm:text-4xl">
              Neural Upgrade Catalog
            </h1>
            <p className="text-sm text-zinc-100 sm:text-base">
              Browse hypnosis sessions, binaural frequency tech, and
              productivity soundscapes. Each product is precision-engineered to
              target specific neural pathways.
            </p>
          </div>

          {/* Product grid with filters */}
          <StoreGrid />
        </div>
      </section>
    </main>
  );
}

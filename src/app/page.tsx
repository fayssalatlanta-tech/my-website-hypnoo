import { CaseFilesSection } from "@/components/neuro-lab/case-files-section";
import { CtaSection } from "@/components/neuro-lab/cta-section";
import { HeroSection } from "@/components/neuro-lab/hero-section";
import { ProductSection } from "@/components/neuro-lab/product-section";
import { ScienceSection } from "@/components/neuro-lab/science-section";
import { SiteHeader } from "@/components/neuro-lab/site-header";

export default function Home() {
  return (
    <main className="min-h-screen bg-lab-bg text-zinc-100">
      <SiteHeader />
      <HeroSection />
      <ScienceSection />
      <CaseFilesSection />
      <ProductSection />
      <CtaSection />
    </main>
  );
}

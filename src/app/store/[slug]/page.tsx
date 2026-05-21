import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/neuro-lab/site-header";
import { AudioPreview } from "@/components/store/audio-preview";
import { ProductCard } from "@/components/store/product-card";
import { products, getProductBySlug, getRelatedProducts } from "@/data/products";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Not Found — The Neuro-Lab" };
  return {
    title: `${product.title} — The Neuro-Lab Store`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(slug, 3);

  return (
    <main className="min-h-screen bg-lab-bg text-zinc-100">
      <SiteHeader />

      <section className="px-4 pb-20 pt-14 sm:px-6 sm:pb-28 sm:pt-20">
        <div className="mx-auto max-w-6xl">
          {/* Breadcrumb */}
          <nav className="mb-8 flex items-center gap-2 text-xs text-zinc-500">
            <Link href="/store" className="transition-colors hover:text-lab-cyan">
              Store
            </Link>
            <span>/</span>
            <span className="text-zinc-300">{product.title}</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,22rem)]">
            {/* Left column — Product details */}
            <div className="space-y-8">
              {/* Header */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-lab-magenta">
                    {product.categoryLabel}
                  </span>
                  {product.isBundle && (
                    <span className="rounded-full border border-lab-cyan/40 bg-lab-cyan/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-lab-cyan">
                      Bundle
                    </span>
                  )}
                </div>
                <h1 className="lab-heading-glow text-3xl font-bold sm:text-4xl">
                  {product.title}
                </h1>
                <p className="text-sm text-zinc-400">{product.subtitle}</p>
              </div>

              {/* Audio Preview */}
              <AudioPreview product={product} />

              {/* Description */}
              <div className="space-y-4">
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-300">
                  Overview
                </h2>
                <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {product.description}
                </p>
              </div>

              {/* Features list */}
              <div className="space-y-4">
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-300">
                  What&apos;s Included
                </h2>
                <ul className="space-y-3">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex gap-3 text-sm text-zinc-100">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lab-magenta shadow-[0_0_10px_rgba(255,0,225,0.85)]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specs */}
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-zinc-300">
                  Technical Specs
                </h2>
                <dl className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-zinc-500">
                      Duration
                    </dt>
                    <dd className="mt-1 text-zinc-100">{product.duration}</dd>
                  </div>
                  {product.frequency && (
                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-zinc-500">
                        Frequency
                      </dt>
                      <dd className="mt-1 text-lab-cyan">{product.frequency}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-zinc-500">
                      Format
                    </dt>
                    <dd className="mt-1 text-zinc-100">MP3 + WAV</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-zinc-500">
                      Delivery
                    </dt>
                    <dd className="mt-1 text-zinc-100">Instant Download</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-zinc-500">
                      Requirement
                    </dt>
                    <dd className="mt-1 text-zinc-100">Headphones</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right column — Purchase card (sticky) */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="space-y-6 rounded-2xl border border-white/12 bg-gradient-to-br from-white/[0.06] to-black p-6 shadow-[0_0_0_1px_rgba(255,0,225,0.12),0_0_48px_rgba(255,0,225,0.1),0_0_88px_rgba(0,242,255,0.06)] backdrop-blur-lg">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lab-magenta/60 to-transparent" />

                {/* Price */}
                <div className="space-y-1">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-bold text-lab-cyan [text-shadow:0_0_14px_rgba(0,242,255,0.6)]">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-base text-zinc-600 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                    One-time purchase • Instant access
                  </p>
                </div>

                {/* Buy button */}
                <a
                  href={product.gumroadUrl}
                  className="gumroad-button lab-button block w-full rounded-lg px-6 py-4 text-center"
                  target="_blank"
                  rel="noreferrer"
                  data-gumroad-single-product="true"
                >
                  {product.isBundle ? "GET THE BUNDLE" : "DOWNLOAD NOW"}
                </a>

                {/* Trust indicators */}
                <div className="space-y-3 border-t border-white/10 pt-4">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <ShieldIcon />
                    <span>Secure checkout via Gumroad</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <DownloadIcon />
                    <span>Instant download after purchase</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <HeadphonesIcon />
                    <span>High-quality MP3 + lossless WAV</span>
                  </div>
                </div>

                {/* Disclaimer */}
                <p className="text-[10px] leading-relaxed text-zinc-600">
                  Digital product — non-refundable. For personal use only. Not a
                  substitute for professional medical or psychological treatment.
                </p>
              </div>
            </div>
          </div>

          {/* Related products */}
          {related.length > 0 && (
            <div className="mt-20 space-y-8 border-t border-white/10 pt-12">
              <h2 className="lab-heading-glow text-2xl font-semibold">
                Related Protocols
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 text-lab-cyan" fill="none" aria-hidden>
      <path
        d="M8 1.5L2.5 4v4c0 3.5 2.3 5.8 5.5 6.5 3.2-.7 5.5-3 5.5-6.5V4L8 1.5z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M5.5 8l2 2 3-3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 text-lab-cyan" fill="none" aria-hidden>
      <path d="M8 2v8m0 0l-3-3m3 3l3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 12h10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function HeadphonesIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 text-lab-cyan" fill="none" aria-hidden>
      <path
        d="M3 10V8a5 5 0 0110 0v2"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <rect x="1.5" y="9.5" width="2.5" height="4" rx="1" stroke="currentColor" strokeWidth="1" />
      <rect x="12" y="9.5" width="2.5" height="4" rx="1" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

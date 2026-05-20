const GUMROAD_PRODUCT_URL = "https://gumroad.com/l/YOUR_PRODUCT_PERMALINK";

export function CtaSection() {
  return (
    <section
      id="launch"
      className="bg-lab-bg px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 rounded-2xl border border-lab-magenta/25 bg-white/[0.03] p-8 shadow-[0_0_0_1px_rgba(255,0,225,0.15),0_0_40px_rgba(255,0,225,0.12),0_0_80px_rgba(0,242,255,0.08)] backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.3em] text-lab-magenta">
            Final handshake
          </p>
          <h2 className="lab-heading-glow text-2xl font-semibold sm:text-3xl">
            Ready when you are.
          </h2>
          <p className="max-w-xl text-sm text-zinc-100">
            Overlay checkout loads on demand. Replace{" "}
            <span className="text-lab-cyan [text-shadow:0_0_10px_rgba(0,242,255,0.45)]">
              YOUR_PRODUCT_PERMALINK
            </span>{" "}
            in the link below with your Gumroad product path (for example{" "}
            <span className="whitespace-nowrap text-zinc-200">
              /l/neural-patch-v1
            </span>
            ).
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:items-end">
          {/*
            Gumroad overlay: the gumroad.js script (layout.tsx) upgrades .gumroad-button links.
            Update GUMROAD_PRODUCT_URL at the top of this file to point to your Gumroad product.
          */}
          <a
            href={GUMROAD_PRODUCT_URL}
            className="gumroad-button lab-button inline-flex w-full px-6 py-3 sm:w-auto"
            target="_blank"
            rel="noreferrer"
            data-gumroad-single-product="true"
          >
            INITIATE LAUNCH PROTOCOL
          </a>
          <p className="text-[11px] text-zinc-500">
            External checkout • placeholder URL
          </p>
        </div>
      </div>

      <footer className="mx-auto mt-12 max-w-6xl border-t border-white/15 pt-8 text-center text-[11px] text-zinc-600">
        © {new Date().getFullYear()} The Neuro-Lab — fictional interface for
        demonstration.
      </footer>
    </section>
  );
}

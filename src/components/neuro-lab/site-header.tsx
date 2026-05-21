import Link from "next/link";

const links = [
  { href: "#science", label: "Firewall" },
  { href: "#cases", label: "Case Files" },
  { href: "#product", label: "Patch" },
  { href: "/store", label: "Store" },
  { href: "#launch", label: "Launch" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-[#000000]/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="lab-heading-glow-magenta inline-flex min-h-[44px] items-center text-sm font-semibold tracking-[0.2em] transition-colors hover:text-white sm:text-base"
        >
          THE NEURO-LAB
        </Link>
        <nav
          className="flex flex-wrap items-center justify-end gap-x-2 gap-y-1 text-xs sm:text-sm"
          aria-label="Main navigation"
        >
          {links.map((l) =>
            l.href.startsWith("/") ? (
              <Link
                key={l.href}
                href={l.href}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded px-2 text-zinc-300 transition-colors hover:text-lab-cyan"
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.href}
                href={l.href}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded px-2 text-zinc-300 transition-colors hover:text-lab-cyan"
              >
                {l.label}
              </a>
            )
          )}
        </nav>
      </div>
    </header>
  );
}

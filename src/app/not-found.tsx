import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-lab-bg text-zinc-100">
      <div className="space-y-4 text-center">
        <h1 className="lab-heading-glow text-4xl font-bold">404</h1>
        <p className="text-zinc-400">Signal lost &mdash; this page doesn&apos;t exist.</p>
        <Link
          href="/"
          className="lab-button-cyan inline-flex px-6 py-3"
        >
          Return to base
        </Link>
      </div>
    </main>
  );
}

"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-lab-bg text-zinc-100">
      <div className="space-y-4 text-center">
        <h1 className="lab-heading-glow text-4xl font-bold">SYSTEM ERROR</h1>
        <p className="text-zinc-400">An unexpected fault occurred in the neural link.</p>
        <button
          onClick={reset}
          className="lab-button inline-flex px-6 py-3"
        >
          Retry connection
        </button>
      </div>
    </main>
  );
}

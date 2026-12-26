"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-[#0a0a0a]">
        <div className="flex min-h-screen items-center justify-center bg-[linear-gradient(180deg,#698f79_0%,#4a7e7c_30%,#2a6e7e_60%,#0e5e7f_100%)] px-4">
          <div className="max-w-lg text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">Fluxworks</p>
            <h1 className="mt-3 text-4xl tracking-[-0.035em] text-white">This view could not be loaded</h1>
            <p className="mt-4 text-sm leading-7 text-white/85">
              Try again, or return home and continue from there.
            </p>
            <button
              type="button"
              onClick={() => reset()}
              className="mt-8 inline-flex bg-white px-6 py-3 text-sm font-semibold text-[#0a1922]"
            >
              Try again
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}

"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-white px-4 dark:bg-[#0a0a0a]">
      <div className="max-w-lg text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Something went wrong</p>
        <h1 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 text-4xl tracking-[-0.035em] text-gray-900 dark:text-white">
          This page could not be loaded
        </h1>
        <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400">
          Try again, or return to the Fluxworks home page and book a live demonstration from there.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex bg-[#0a1922] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0e5e7f]"
          >
            Try again
          </button>
          <Link href="/" className="inline-flex border border-slate-300 px-6 py-3 text-sm font-semibold text-gray-900 dark:border-gray-700 dark:text-white">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}

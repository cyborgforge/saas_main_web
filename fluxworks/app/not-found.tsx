import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-white px-4 dark:bg-[#0a0a0a]">
      <div className="max-w-lg text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Page not found</p>
        <h1 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 text-4xl tracking-[-0.035em] text-gray-900 dark:text-white">
          This address is not on the Fluxworks site
        </h1>
        <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400">
          Use Product, About, or Contact, or book a live demonstration from the home page.
        </p>
        <Link href="/" className="mt-8 inline-flex bg-[#0a1922] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0e5e7f]">
          Back to home
        </Link>
      </div>
    </div>
  );
}

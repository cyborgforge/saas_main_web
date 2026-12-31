import Link from "next/link";
import { LANDING_ABOUT, VALUES } from "@/lib/content";

export function CompanyBoard() {
  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
        <div>
          <p className="text-sm font-medium text-[#0e5e7f] dark:text-cyan-300">About Fluxworks</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 text-3xl tracking-[-0.035em] text-gray-900 dark:text-white md:text-4xl">
            {LANDING_ABOUT.heading}
          </h2>
        </div>
        <div>
          <p className="text-sm leading-7 text-gray-700 dark:text-gray-300">{LANDING_ABOUT.body}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {["2021", "180+ specialists", "Tamil Nadu office"].map((chip) => (
              <li key={chip} className="border border-slate-200 px-3 py-1 text-xs text-gray-700 dark:border-gray-700 dark:text-gray-300">
                {chip}
              </li>
            ))}
          </ul>
          <Link href="/about" className="mt-4 inline-flex text-sm font-semibold text-[#0e5e7f] hover:text-[#0a1922] dark:text-cyan-300">
            Read about the company
          </Link>
        </div>
      </div>

      <div className="mt-8 grid gap-px overflow-hidden border border-slate-200 bg-slate-200 dark:border-gray-800 dark:bg-gray-800 md:grid-cols-2 xl:grid-cols-4">
        {VALUES.map((value, index) => (
          <article key={value.title} className="bg-white p-5 dark:bg-[#0a0a0a]">
            <p className="text-sm text-[#0e5e7f] dark:text-cyan-300">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-2 text-xl tracking-[-0.035em] text-gray-900 dark:text-white">
              {value.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">{value.detail}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {value.chips.map((chip) => (
                <li key={chip} className="border border-slate-200 px-3 py-1 text-xs text-gray-700 dark:border-gray-700 dark:text-gray-300">
                  {chip}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}

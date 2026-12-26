import type { Metadata } from "next";
import Link from "next/link";
import { IconAward } from "@/components/home/icons";
import { AWARDS, COMPANY_ABOUT, COMPANY_FACTS, CONTACT_DETAILS, VALUES } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Fluxworks is an independent SaaS company founded in 2021, building retail, pharmacy, warehouse, and clinic operations software from Tamil Nadu.",
  path: "/about",
});

const about = COMPANY_ABOUT ?? {
  heading: "Built in Tamil Nadu. Engineered for every Indian pin code.",
  body: "Fluxworks builds SaaS for retail, pharmacy, warehouse, and clinic operations.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
      <section className="bg-[linear-gradient(180deg,#698f79_0%,#4a7e7c_30%,#2a6e7e_60%,#0e5e7f_100%)] pb-20 pt-32 dark:bg-[linear-gradient(180deg,#000000_0%,#1a1a1a_100%)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">About Fluxworks</p>
          <h1 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-4 max-w-3xl text-4xl tracking-[-0.035em] text-white md:text-6xl">
            {about.heading}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/85">
            {about.body}
          </p>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white dark:border-gray-800 dark:bg-[#0a0a0a]">
        <div className="mx-auto grid max-w-7xl gap-px bg-slate-200 dark:bg-gray-800 sm:grid-cols-2 lg:grid-cols-4">
          {COMPANY_FACTS.map((item) => (
            <div key={item.label} className="bg-white px-5 py-8 dark:bg-[#0a0a0a]">
              <p className="[font-family:var(--font-display),var(--font-inter),sans-serif] text-3xl tracking-[-0.035em] text-gray-900 dark:text-white">
                {item.value}
              </p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Values and principles</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 text-4xl tracking-[-0.035em] text-gray-900 dark:text-white">
            How the company operates
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {VALUES.map((value, index) => (
              <article key={value.title} className="theme-card border border-slate-200 p-6 hover:border-[#0e5e7f] dark:border-gray-800 dark:hover:border-cyan-300">
                <p className="text-sm text-[#0e5e7f] dark:text-cyan-300">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-2 text-2xl tracking-[-0.035em] text-gray-900 dark:text-white">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">{value.detail}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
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
      </section>

      <section className="bg-[#06181E] py-20 dark:bg-[#050505]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Awards</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 text-4xl tracking-[-0.035em] text-white">
            Awards and recognition
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {AWARDS.map((award) => (
              <article key={award.title} className="theme-card border border-white/10 bg-white/5 p-5 hover:border-cyan-300/50">
                <IconAward className="h-9 w-9 text-cyan-300" />
                <h3 className="mt-4 text-lg font-semibold text-white">{award.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/70">{award.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-12 xl:px-16">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Registered office</p>
            <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 text-4xl tracking-[-0.035em] text-gray-900 dark:text-white">
              Tamil Nadu operations
            </h2>
          </div>
          <div>
            <p className="text-base leading-8 text-gray-700 dark:text-gray-300">{CONTACT_DETAILS.office}</p>
            <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400">{CONTACT_DETAILS.supportLine}</p>
            <Link href="/contact" className="mt-6 inline-flex text-sm font-semibold text-[#0e5e7f] hover:text-[#0a1922] dark:text-cyan-300">
              Contact the team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

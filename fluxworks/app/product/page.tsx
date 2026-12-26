import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  IconColdChain,
  IconDistribution,
  IconOmnichannel,
  IconPharmacy,
  IconRetail,
  IconWarehouse,
  IconChain,
} from "@/components/home/icons";
import { ProductExplorer } from "@/components/product/product-explorer";
import { SuitePicker } from "@/components/product/suite-picker";
import {
  CONTACT_DETAILS,
  LANDING_DOMAINS,
  LANDING_SOLUTIONS,
  TRUST_POINTS,
  USAGE_STATS,
} from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Products",
  description:
    "Fluxworks catalog: ERP, POS billing, invoicing, warehouse, CRM, delivery, payroll, and online medical consultation, from ₹999/mo per outlet.",
  path: "/product",
});

const SOLUTION_ICONS = {
  retail: IconRetail,
  chain: IconChain,
  distribution: IconDistribution,
  warehouse: IconWarehouse,
} as const;

const DOMAIN_ICONS = {
  supermarket: IconRetail,
  pharmacy: IconPharmacy,
  "cold-chain": IconColdChain,
  omnichannel: IconOmnichannel,
} as const;

const DEMO_STEPS = [
  { step: "01", title: "Book a 20-minute demo", chips: ["Billing", "Warehouse", "GST"] },
  { step: "02", title: "Use your own SKU list", chips: ["Items", "Outlets", "Tax setup"] },
  { step: "03", title: "Start with the apps you need", chips: ["POS", "Invoicing", "Add later"] },
] as const;

export default function ProductPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
      <section className="bg-[linear-gradient(180deg,#698f79_0%,#4a7e7c_30%,#2a6e7e_60%,#0e5e7f_100%)] pb-20 pt-32 dark:bg-[linear-gradient(180deg,#000000_0%,#1a1a1a_100%)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">Products</p>
          <h1 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-4 max-w-3xl text-4xl tracking-[-0.035em] text-white md:text-6xl">
            Eight apps for counters, warehouses, and clinics
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/85">
            ERP, POS billing, invoicing, warehouse, CRM, delivery, payroll, and online medical consultation. {CONTACT_DETAILS.priceLine}.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
            {USAGE_STATS.map((item) => (
              <p key={item.label}>
                <span className="font-semibold text-white">{item.value}</span> {item.label}
              </p>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex bg-white px-7 py-3.5 text-sm font-semibold text-[#0a1922] hover:bg-cyan-50"
            >
              Book live Demo
            </Link>
            <a
              href="#catalog"
              className="inline-flex border border-white/30 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              View products
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white dark:border-gray-800 dark:bg-[#0a0a0a]">
        <div className="mx-auto grid max-w-7xl gap-px bg-slate-200 dark:bg-gray-800 md:grid-cols-5">
          {TRUST_POINTS.map((item) => (
            <div key={item.label} className="bg-white px-5 py-5 dark:bg-[#0a0a0a]">
              <p className="text-sm font-medium leading-5 text-gray-800 dark:text-white">{item.label}</p>
              <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="catalog" className="scroll-mt-28 bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Products</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 max-w-2xl text-4xl tracking-[-0.035em] text-gray-900 dark:text-white">
            Eight apps on one shared ledger
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400">
            Start with POS or invoicing. Warehouse, delivery, payroll, and consultation can be added later without moving item, stock, or customer data.
          </p>
          <div className="mt-12">
            <ProductExplorer />
          </div>
        </div>
      </section>

      <section className="bg-[#06181E] py-20 dark:bg-[#111111]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Suites</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 text-4xl tracking-[-0.035em] text-white">
            Retail, automation, pharmacy, and warehouse suites
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70">
            Each suite groups the apps a store, office, pharmacy, or warehouse needs on the same operating record.
          </p>
          <div className="mt-12">
            <SuitePicker />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Who it is for</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 text-4xl tracking-[-0.035em] text-gray-900 dark:text-white">
            Single stores, outlet chains, distribution, and warehouses
          </h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {LANDING_SOLUTIONS.map((solution) => {
              const Icon = SOLUTION_ICONS[solution.id];
              return (
                <article key={solution.id} className="theme-card border border-slate-200 p-6 hover:border-[#0e5e7f] dark:border-gray-800 dark:hover:border-cyan-300">
                  <Icon className="h-8 w-8 text-[#0e5e7f] dark:text-cyan-300" />
                  <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-4 text-2xl tracking-[-0.035em] text-gray-900 dark:text-white">
                    {solution.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">{solution.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {solution.chips.map((chip) => (
                      <li key={chip} className="border border-slate-200 px-3 py-1 text-xs text-gray-700 dark:border-gray-700 dark:text-gray-300">
                        {chip}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#06181E] py-20 dark:bg-[#050505]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Use cases</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 text-4xl tracking-[-0.035em] text-white">
            Supermarkets, pharmacy, cold-chain, and quick-commerce
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {LANDING_DOMAINS.map((domain) => {
              const Icon = DOMAIN_ICONS[domain.id];
              return (
                <article key={domain.id} className="theme-card overflow-hidden bg-white dark:bg-[#0f0f0f]">
                  <div className="relative h-44 w-full">
                    <Image
                      src={domain.image}
                      alt={domain.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <Icon className="h-8 w-8 text-[#0e5e7f] dark:text-cyan-300" />
                    <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-4 text-2xl tracking-[-0.035em] text-gray-900 dark:text-white">
                      {domain.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">{domain.summary}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {domain.chips.map((chip) => (
                        <li key={chip} className="border border-slate-200 px-3 py-1 text-xs text-gray-700 dark:border-gray-700 dark:text-gray-300">
                          {chip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">How a demo works</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 text-4xl tracking-[-0.035em] text-gray-900 dark:text-white">
            From first call to the apps your outlets need
          </h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {DEMO_STEPS.map((item) => (
              <article key={item.step} className="theme-card border border-slate-200 p-6 hover:border-[#0e5e7f] dark:border-gray-800 dark:hover:border-cyan-300">
                <p className="text-sm text-[#0e5e7f] dark:text-cyan-300">{item.step}</p>
                <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 text-2xl tracking-[-0.035em] text-gray-900 dark:text-white">
                  {item.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {item.chips.map((chip) => (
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

      <section className="bg-[#06181E] py-20 dark:bg-[#111111]">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] text-4xl tracking-[-0.035em] text-white">
            See Fluxworks running on your own SKU catalog
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">
            {CONTACT_DETAILS.priceLine}
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex bg-white px-8 py-3.5 text-sm font-semibold text-[#0a1922] hover:bg-cyan-50"
          >
            Book live Demo
          </Link>
        </div>
      </section>
    </div>
  );
}

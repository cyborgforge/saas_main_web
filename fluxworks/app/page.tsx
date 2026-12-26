import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DemoWalkthrough } from "@/components/home/demo-walkthrough";
import { FaqList } from "@/components/home/faq-list";
import { FeatureOrbit } from "@/components/home/feature-orbit";
import { FrictionWidget } from "@/components/home/friction-widget";
import { HeroStage } from "@/components/home/hero-stage";
import {
  IconAccess,
  IconAi,
  IconAward,
  IconChain,
  IconColdChain,
  IconConsult,
  IconCrm,
  IconDelivery,
  IconDistribution,
  IconErp,
  IconGst,
  IconInvoice,
  IconOffline,
  IconOmnichannel,
  IconPayroll,
  IconPharmacy,
  IconPos,
  IconRetail,
  IconSupport,
  IconSync,
  IconWarehouse,
} from "@/components/home/icons";
import { OperationsBoard } from "@/components/home/operations-board";
import { PosPreview } from "@/components/home/pos-preview";
import { Reveal } from "@/components/home/reveal";
import { SystemBuilder } from "@/components/home/system-builder";
import { TestimonialRail } from "@/components/home/testimonial-rail";
import { ThenNowSlider } from "@/components/home/then-now-slider";
import {
  AI_ALERT,
  AI_CHIPS,
  AWARDS,
  CLIENT_NAMES,
  LANDING_ABOUT,
  LANDING_DOMAINS,
  LANDING_PRODUCTS,
  LANDING_SOLUTIONS,
  REVIEW_SCORES,
  SECTION_LINKS,
  TRUST_POINTS as TRUST_POINT_COPY,
  USAGE_STATS,
  USES,
  VALUES,
} from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Retail, pharmacy, and warehouse SaaS",
  description:
    "One operating system for Indian retail, pharmacy, and distribution. Offline-first POS, GST-ready ERP, warehouse, delivery, payroll, and Flux AI.",
  path: "/",
});

const CLIENT_TRACK = [...CLIENT_NAMES, ...CLIENT_NAMES, ...CLIENT_NAMES, ...CLIENT_NAMES];

const TRUST_ICONS = {
  gst: IconGst,
  offline: IconOffline,
  access: IconAccess,
  support: IconSupport,
  sync: IconSync,
} as const;

const PRODUCT_ICONS = {
  erp: IconErp,
  pos: IconPos,
  invoice: IconInvoice,
  warehouse: IconWarehouse,
  crm: IconCrm,
  delivery: IconDelivery,
  payroll: IconPayroll,
  consult: IconConsult,
} as const;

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

const TRUST_POINTS = TRUST_POINT_COPY.map((item) => ({
  ...item,
  icon: TRUST_ICONS[item.id],
}));

const PRODUCTS = LANDING_PRODUCTS.map((item) => ({
  ...item,
  icon: PRODUCT_ICONS[item.id],
}));

const SOLUTIONS = LANDING_SOLUTIONS.map((item) => ({
  ...item,
  icon: SOLUTION_ICONS[item.id],
}));

const DOMAINS = LANDING_DOMAINS.map((item) => ({
  ...item,
  icon: DOMAIN_ICONS[item.id],
}));

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white dark:bg-[#0a0a0a]">
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#698f79_0%,#4a7e7c_30%,#2a6e7e_60%,#0e5e7f_100%)] dark:bg-[linear-gradient(180deg,#000000_0%,#1a1a1a_100%)]">
        <HeroStage />
      </section>

      <section className="border-b border-slate-200 bg-white dark:border-gray-800 dark:bg-[#0a0a0a]">
        <div className="mx-auto grid max-w-7xl gap-px bg-slate-200 dark:bg-gray-800 md:grid-cols-5">
          {TRUST_POINTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-start gap-3 bg-white px-5 py-5 dark:bg-[#0a0a0a]">
                <Icon className="mt-0.5 h-6 w-6 shrink-0 text-[#0e5e7f] dark:text-cyan-300" />
                <div>
                  <p className="text-sm font-medium leading-5 text-gray-800 dark:text-white">{item.label}</p>
                  <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <nav aria-label="Landing sections" className="border-b border-slate-200 bg-white dark:border-gray-800 dark:bg-[#0a0a0a]">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-x-6 gap-y-2 px-4 py-4 sm:px-6 lg:px-12 xl:px-16">
          {SECTION_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-gray-600 hover:text-[#0e5e7f] dark:text-gray-400 dark:hover:text-cyan-300"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <section id="ai" className="scroll-mt-28 bg-[#06181E] py-20 dark:bg-[#111111]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-12 xl:px-16">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Flux AI suite</p>
            <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-white md:text-5xl">
              Spot dead stock, expiry risk, and GST mismatches before they cost you
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/70">
              Flux AI runs on live sales, GRN, and batch data. It drafts purchase orders, flags cold-chain temperature drift, and reconciles GSTR-2B.
            </p>
            <blockquote className="mt-6 border-l border-cyan-300/50 pl-4 text-sm leading-7 text-white/85">
              “{AI_ALERT}”
            </blockquote>
            <div className="mt-6 flex flex-wrap gap-2">
              {AI_CHIPS.map((chip) => (
                <span key={chip} className="border border-white/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-cyan-200">
                  {chip}
                </span>
              ))}
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["FEFO expiry radar", "Flag slow-moving batches 60 days ahead for allocation, transfer, or distributor return."],
              ["Smart replenishment", "Predict festival and weekend demand per outlet before the next transfer window."],
              ["GSTR-2B match", "Reconcile purchase invoices against GSTR-2B and surface mismatches before filing."],
              ["Cold-chain drift", "Highlight temperature-zone exceptions on perishable stock before dispatch."],
            ].map(([title, detail]) => (
              <div key={title} className="border border-white/10 p-5">
                <IconAi className="h-7 w-7 text-cyan-300" />
                <h3 className="mt-4 text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/65">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
            <PosPreview />
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
            <FrictionWidget />
          </Reveal>
        </div>
      </section>

      <section id="compare" className="scroll-mt-28 bg-[linear-gradient(180deg,#0e5e7f_0%,#1a6e88_30%,#2a7e90_60%,#3a8e98_100%)] py-20 dark:bg-none dark:bg-[#050505]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <ThenNowSlider />
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
            <SystemBuilder />
          </Reveal>
        </div>
      </section>

      <section id="products" className="scroll-mt-28 bg-[#06181E] py-20 dark:bg-[#111111]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Product listing</p>
            <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 max-w-2xl text-4xl text-white md:text-5xl">
              Eight integrated apps. One shared ledger.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70">
              Start with POS billing or complete invoicing, then add warehouse, delivery, payroll, or consultation as branches grow.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((product, index) => {
              const Icon = product.icon;
              return (
                <Reveal key={product.title} delay={index * 0.03}>
                  <Link
                    href="/product"
                    className="theme-card block border border-white/10 bg-white/5 p-5 hover:border-cyan-300/50"
                  >
                    <Icon className="h-9 w-9 text-[#A4C8FF]" />
                    <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-4 text-xl text-white">{product.title}</h3>
                    <p className="mt-2 text-sm text-white/70">{product.summary}</p>
                    <ul className="mt-4 space-y-1.5">
                      {product.points.map((point) => (
                        <li key={point} className="text-xs leading-5 text-white/60">
                          {point}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-300">{product.badge}</p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <Link href="/product" className="mt-8 inline-flex text-sm font-semibold text-cyan-300 hover:text-white">
            Open the product catalog
          </Link>
        </div>
      </section>

      <section className="bg-[#06181E] py-20 dark:bg-[#050505]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <OperationsBoard />
        </div>
      </section>

      <section id="solutions" className="scroll-mt-28 bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Solutions</p>
            <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 max-w-2xl text-4xl text-gray-900 dark:text-white md:text-5xl">
              Built for a single counter or a 40-branch cold-chain network
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400">
              Whether the operation is one neighbourhood store or a multi-site distribution network, the same workflows cover retail, outlet chains, distribution, and enterprise warehouses.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {SOLUTIONS.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <Reveal key={solution.title} delay={index * 0.04}>
                  <article className="theme-card border border-slate-200 p-6 hover:border-[#0e5e7f] dark:border-gray-800 dark:hover:border-cyan-300">
                    <div className="flex items-center gap-3">
                      <Icon className="h-8 w-8 text-[#0e5e7f] dark:text-cyan-300" />
                      <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] text-2xl text-gray-900 dark:text-white">{solution.title}</h3>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400">{solution.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#06181E] py-20 dark:bg-[#050505]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Product use cases</p>
            <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 max-w-2xl text-4xl text-white md:text-5xl">
              Supermarkets, pharmacy, cold-chain, and quick-commerce
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {DOMAINS.map((domain, index) => {
              const Icon = domain.icon;
              return (
                <Reveal key={domain.title} delay={index * 0.04}>
                  <article className="theme-card overflow-hidden bg-white dark:bg-[#0f0f0f]">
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
                      <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-4 text-2xl text-gray-900 dark:text-white">{domain.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">{domain.description}</p>
                      {"points" in domain && domain.points ? (
                        <ul className="mt-4 space-y-2">
                          {domain.points.map((point) => (
                            <li key={point} className="text-sm text-gray-700 dark:text-gray-300">
                              {point}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <FeatureOrbit />
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <DemoWalkthrough />
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-16 dark:border-gray-800 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Uses and access</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-gray-900 dark:text-white">Where Fluxworks is used</h2>
          <div className="mt-8 grid gap-px bg-slate-200 dark:bg-gray-800 sm:grid-cols-3">
            {USAGE_STATS.map((item) => (
              <div key={item.label} className="bg-white px-5 py-6 dark:bg-[#0a0a0a]">
                <p className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] text-3xl text-gray-900 dark:text-white">{item.value}</p>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{item.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {USES.map((item) => (
              <div key={item.title} className="theme-card border border-slate-200 p-6 hover:border-[#0e5e7f] dark:border-gray-800 dark:hover:border-cyan-300">
                <p className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] text-2xl text-gray-900 dark:text-white">{item.title}</p>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{item.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-4 border border-slate-200 p-6 dark:border-gray-800 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Downloads and product access</p>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600 dark:text-gray-400">
                1.4M+ app downloads across Windows, Android, and iPad counters. Deployment packages are issued after the live demonstration, according to the outlets, warehouses, and modules required.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-[#0a1922] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0e5e7f]"
            >
              Book live Demo
            </Link>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[#06181E] py-10 dark:bg-[#050505]">
        <p className="mb-6 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
          Powering Indian retail and supply chains
        </p>
        <div className="animate-home-marquee flex w-max items-center gap-14 px-6 hover:[animation-play-state:paused] motion-reduce:animate-none">
          {CLIENT_TRACK.map((name, index) => (
            <p key={`${name}-${index}`} className="text-sm font-semibold uppercase tracking-[0.16em] text-white/80">
              {name}
            </p>
          ))}
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Awards</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-gray-900 dark:text-white">Awards and recognition</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {AWARDS.map((award) => (
              <article key={award.title} className="theme-card border border-slate-200 p-5 hover:border-[#0e5e7f] dark:border-gray-800 dark:hover:border-cyan-300">
                <IconAward className="h-9 w-9 text-[#0e5e7f] dark:text-cyan-300" />
                <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">{award.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">{award.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="scroll-mt-28 border-y border-slate-200 bg-white py-16 dark:border-gray-800 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Review scores</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-gray-900 dark:text-white">Customer reviews</h2>
          <div className="mt-10 grid gap-px bg-slate-200 dark:bg-gray-800 sm:grid-cols-2 lg:grid-cols-4">
            {REVIEW_SCORES.map((item) => (
              <article key={item.source} className="bg-white px-5 py-6 dark:bg-[#0a0a0a]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-500">{item.source}</p>
                <p className="mt-3 text-3xl font-semibold text-gray-900 dark:text-white">{item.score}</p>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {item.count} · {item.category}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <TestimonialRail />
        </div>
      </section>

      <section className="bg-[#06181E] py-20 dark:bg-[#050505]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Values and principles</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 max-w-2xl text-4xl text-white md:text-5xl">Values and operating principles</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {VALUES.map((value, index) => (
              <div key={value.title} className="theme-card border border-white/10 bg-white/5 p-6 hover:border-cyan-300/50">
                <p className="text-sm text-cyan-300">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-2 text-2xl text-white">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/70">{value.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-12 xl:px-16">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">About Fluxworks</p>
            <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-gray-900 dark:text-white">{LANDING_ABOUT.heading}</h2>
          </div>
          <div>
            <p className="text-base leading-8 text-gray-700 dark:text-gray-300">{LANDING_ABOUT.body}</p>
            <Link href="/about" className="mt-6 inline-flex text-sm font-semibold text-[#0e5e7f] hover:text-[#0a1922] dark:text-cyan-300">
              Read about the company
            </Link>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-28 bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-center text-[#0e5e7f] dark:text-cyan-300">FAQ</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 mb-3 text-center text-4xl text-gray-900 dark:text-white">Frequently asked questions</h2>
          <p className="mb-10 text-center text-sm leading-7 text-gray-600 dark:text-gray-400">
            Everything store owners and finance teams ask before switching.
          </p>
          <FaqList />
        </div>
      </section>

      <section className="bg-[#06181E] py-20 dark:bg-[#111111]">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] text-4xl text-white md:text-5xl">See Fluxworks running on your own SKU catalog</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">
            Book a 20-minute live demo with an industry specialist. Review billing, warehouse, and GST workflows on the organisation’s own item list.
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

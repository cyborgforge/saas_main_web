import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AiPanel } from "@/components/home/ai-panel";
import { DemoWalkthrough } from "@/components/home/demo-walkthrough";
import { FaqList } from "@/components/home/faq-list";
import { FeatureOrbit } from "@/components/home/feature-orbit";
import { FrictionWidget } from "@/components/home/friction-widget";
import { CountUp } from "@/components/home/count-up";
import { HeroStage } from "@/components/home/hero-stage";
import { KenBurns } from "@/components/home/ken-burns";
import {
  IconAccess,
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
import { PosPreview } from "@/components/home/pos-preview";
import { Reveal } from "@/components/home/reveal";
import { StarRating } from "@/components/home/star-rating";
import { SystemBuilder } from "@/components/home/system-builder";
import { TestimonialRail } from "@/components/home/testimonial-rail";
import { ThenNowSlider } from "@/components/home/then-now-slider";
import {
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
  VALUES,
} from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Retail, pharmacy, and warehouse SaaS",
  description:
    "One operating system for Indian retail, pharmacy, and distribution. Offline-first POS, GST-ready ERP, warehouse, delivery, payroll, and Flux AI.",
  path: "/",
});

const CLIENT_LOGOS = [
  { src: "/item_1.png", alt: "Ar Med App" },
  { src: "/item_2.png", alt: "Annai Jewellers" },
  { src: "/item_3.png", alt: "North & Echo" },
  { src: "/item_4.png", alt: "Pargul Fauna Exports" },
] as const;

const CLIENT_MARKS = [
  ...CLIENT_LOGOS.map((logo) => ({ kind: "logo" as const, ...logo })),
  ...CLIENT_NAMES.map((name) => ({ kind: "name" as const, name })),
];

const CLIENT_TRACK = [...CLIENT_MARKS, ...CLIENT_MARKS, ...CLIENT_MARKS];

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
          {TRUST_POINTS.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-start gap-3 bg-white px-5 py-5 dark:bg-[#0a0a0a]">
                <Icon
                  className="animate-home-icon-rise mt-0.5 h-6 w-6 shrink-0 text-[#0e5e7f] motion-reduce:animate-none dark:text-cyan-300"
                  style={{ animationDelay: `${index * 80}ms` }}
                />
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
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-slate-200 dark:bg-gray-800 sm:grid-cols-4 lg:grid-cols-7">
          {SECTION_LINKS.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className={`flex min-h-12 items-center justify-center bg-white px-3 py-3.5 text-center text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0e5e7f] dark:bg-[#0a0a0a] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-cyan-300 ${
                index === SECTION_LINKS.length - 1 ? "col-span-2 lg:col-span-1" : ""
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <section id="solutions" className="scroll-mt-28 bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
            <p className="text-sm font-medium text-[#0e5e7f] dark:text-cyan-300">Who Fluxworks is for</p>
            <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 max-w-3xl text-4xl text-gray-900 dark:text-white md:text-5xl">
              Start with the outlet or industry you run
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400">
              First find your scale: a single store, a chain, distribution, or a warehouse. Then match the industry: supermarket, pharmacy, cold-chain, or quick-commerce.
            </p>
          </Reveal>

          <div className="mt-12">
            <p className="text-sm font-medium text-[#0e5e7f] dark:text-cyan-300">Solutions</p>
            <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-2xl text-gray-900 dark:text-white">
              Built for a single counter or a 40-branch network
            </h3>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {SOLUTIONS.map((solution, index) => {
                const Icon = solution.icon;
                return (
                  <Reveal key={solution.title} delay={index * 0.04}>
                    <article className="theme-card border border-slate-200 p-6 hover:border-[#0e5e7f] dark:border-gray-800 dark:hover:border-cyan-300">
                      <div className="flex items-center gap-3">
                        <Icon className="h-8 w-8 text-[#0e5e7f] dark:text-cyan-300" />
                        <h4 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] text-2xl text-gray-900 dark:text-white">{solution.title}</h4>
                      </div>
                      <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400">{solution.summary}</p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {solution.chips.map((chip) => (
                          <li key={chip} className="border border-slate-200 px-3 py-1 text-xs text-gray-700 dark:border-gray-700 dark:text-gray-300">
                            {chip}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div className="mt-16">
            <p className="text-sm font-medium text-[#0e5e7f] dark:text-cyan-300">Product use cases</p>
            <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-2xl text-gray-900 dark:text-white">
              Supermarkets, pharmacy, cold-chain, and quick-commerce
            </h3>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {DOMAINS.map((domain, index) => {
                const Icon = domain.icon;
                return (
                  <Reveal key={domain.title} delay={index * 0.04}>
                    <article className="theme-card group overflow-hidden border border-slate-200 dark:border-gray-800">
                      <div className="relative h-44 w-full overflow-hidden">
                        <KenBurns src={domain.image} alt={domain.alt} sizes="(max-width: 768px) 100vw, 50vw" />
                      </div>
                      <div className="p-6">
                        <Icon className="h-8 w-8 text-[#0e5e7f] dark:text-cyan-300" />
                        <h4 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-4 text-2xl text-gray-900 dark:text-white">{domain.title}</h4>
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
                  </Reveal>
                );
              })}
            </div>
          </div>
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
          <Reveal>
            <ThenNowSlider />
          </Reveal>
        </div>
      </section>

      <section id="products" className="scroll-mt-28 bg-[#06181E] py-20 dark:bg-[#111111]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
            <p className="text-sm font-medium text-cyan-300">Product listing</p>
            <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 max-w-2xl text-4xl text-white md:text-5xl">
              Eight integrated apps. One shared ledger.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70">
              After the difference is clear, these are the apps. Start with POS or invoicing. Add warehouse, delivery, payroll, or consultation later.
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
                    <p className="mt-2 text-sm leading-6 text-white/70">{product.summary}</p>
                    <p className="mt-4 text-sm font-medium text-cyan-300">{product.badge}</p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <Link href="/product" className="mt-8 inline-flex text-sm font-semibold text-cyan-300 hover:text-white">
            View products
          </Link>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
            <SystemBuilder />
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
            <FeatureOrbit />
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
            <PosPreview />
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-14 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
            <DemoWalkthrough />
          </Reveal>
        </div>
      </section>

      <section id="ai" className="scroll-mt-28 bg-[#06181E] py-20 dark:bg-[#111111]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
            <p className="text-sm font-medium text-cyan-300">Flux AI suite</p>
            <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 max-w-2xl text-4xl text-white md:text-5xl">
              Expiry, replenishment, GST, and cold-chain alerts
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70">
              After the apps and walkthrough, Flux AI watches batch dates, demand, GSTR-2B mismatches, and temperature drift before stock or filing is at risk.
            </p>
          </Reveal>
          <div className="mt-12">
            <AiPanel />
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-16 dark:border-gray-800 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
          <p className="text-sm font-medium text-[#0e5e7f] dark:text-cyan-300">Uses and access</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-gray-900 dark:text-white">Where Fluxworks is used</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400">
            After Flux AI, these are the outlets, downloads, and starting price.
          </p>
          <div className="mt-8 grid gap-px bg-slate-200 dark:bg-gray-800 sm:grid-cols-3">
            {USAGE_STATS.map((item) => (
              <div key={item.label} className="bg-white px-5 py-6 dark:bg-[#0a0a0a]">
                <p className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] text-3xl text-gray-900 dark:text-white">
                  <CountUp value={item.value} />
                </p>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{item.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-4 border border-slate-200 p-6 dark:border-gray-800 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Downloads and product access</p>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600 dark:text-gray-400">
                1.4M+ downloads on Windows, Android, and iPad. Packages are issued after the live demo.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-[#0a1922] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0e5e7f]"
            >
              Book live Demo
            </Link>
          </div>
          </Reveal>
        </div>
      </section>

      <section className="overflow-hidden bg-[#06181E] py-10 dark:bg-[#050505]">
        <p className="mb-6 text-center text-sm font-medium text-white/55">
          Powering Indian retail and supply chains
        </p>
        <div className="animate-home-marquee flex w-max items-center gap-14 px-6 hover:[animation-play-state:paused] motion-reduce:animate-none">
          {CLIENT_TRACK.map((mark, index) =>
            mark.kind === "logo" ? (
              <Image
                key={`${mark.src}-${index}`}
                src={mark.src}
                alt={mark.alt}
                width={600}
                height={168}
                className="h-8 w-auto"
              />
            ) : (
              <p
                key={`${mark.name}-${index}`}
                className="whitespace-nowrap text-sm font-semibold text-white/80"
              >
                {mark.name}
              </p>
            ),
          )}
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
          <p className="text-sm font-medium text-[#0e5e7f] dark:text-cyan-300">Awards</p>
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
          </Reveal>
        </div>
      </section>

      <section id="reviews" className="scroll-mt-28 border-y border-slate-200 bg-white py-16 dark:border-white/10 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
            <p className="text-sm font-medium text-[#0e5e7f] dark:text-cyan-300">Review scores</p>
            <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-gray-900 dark:text-white">Customer reviews</h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REVIEW_SCORES.map((item, index) => (
              <Reveal key={item.source} delay={index * 0.06}>
                <article className="theme-card group h-full border border-slate-200 bg-white px-5 py-6 hover:border-[#0e5e7f] dark:border-white/10 dark:bg-[#111111] dark:hover:border-[#f5c542]/45 dark:hover:bg-[#161616]">
                  <div
                    className={`inline-flex h-11 max-w-full items-center transition-transform duration-200 group-hover:scale-[1.03] ${
                      item.source === "SoftwareSuggest" ? "dark:rounded-md dark:bg-white dark:px-2" : ""
                    }`}
                  >
                    <Image
                      src={item.logo}
                      alt=""
                      width={item.logoWidth}
                      height={item.logoHeight}
                      unoptimized
                      className="h-8 w-auto max-w-[168px] object-contain object-left"
                    />
                  </div>
                  <p className="mt-4 text-sm font-medium text-gray-500 dark:text-zinc-400">{item.source}</p>
                  <div className="mt-3">
                    <StarRating value={item.rating} />
                    <p className="mt-3 text-3xl font-semibold text-gray-900 dark:text-white">{item.score}</p>
                  </div>
                  <p className="mt-2 text-sm text-gray-600 dark:text-zinc-400">
                    {item.count} · {item.category}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
            <TestimonialRail />
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-12 xl:px-16">
          <Reveal>
          <div>
            <p className="text-sm font-medium text-[#0e5e7f] dark:text-cyan-300">About Fluxworks</p>
            <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-gray-900 dark:text-white">{LANDING_ABOUT.heading}</h2>
          </div>
          </Reveal>
          <Reveal delay={0.06}>
          <div>
            <p className="text-base leading-8 text-gray-700 dark:text-gray-300">{LANDING_ABOUT.body}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {["2021", "180+ specialists", "Tamil Nadu office"].map((chip) => (
                <li key={chip} className="border border-slate-200 px-3 py-1 text-xs text-gray-700 dark:border-gray-700 dark:text-gray-300">
                  {chip}
                </li>
              ))}
            </ul>
            <Link href="/about" className="mt-6 inline-flex text-sm font-semibold text-[#0e5e7f] hover:text-[#0a1922] dark:text-cyan-300">
              Read about the company
            </Link>
          </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#06181E] py-20 dark:bg-[#050505]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
          <p className="text-sm font-medium text-cyan-300">Values and principles</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 max-w-2xl text-4xl text-white md:text-5xl">Values and operating principles</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {VALUES.map((value, index) => (
              <div key={value.title} className="theme-card border border-white/10 bg-white/5 p-6 hover:border-cyan-300/50">
                <p className="text-sm text-cyan-300">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-2 text-2xl text-white">{value.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/70">{value.detail}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {value.chips.map((chip) => (
                    <li key={chip} className="border border-white/15 px-3 py-1 text-xs text-cyan-100">
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          </Reveal>
        </div>
      </section>

      <section id="faq" className="scroll-mt-28 bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal>
          <p className="text-sm font-medium text-center text-[#0e5e7f] dark:text-cyan-300">FAQ</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 mb-10 text-center text-4xl text-gray-900 dark:text-white">Frequently asked questions</h2>
          <FaqList />
          </Reveal>
        </div>
      </section>

      <section className="bg-[#06181E] py-20 dark:bg-[#111111]">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Reveal>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] text-4xl text-white md:text-5xl">See Fluxworks running on your own SKU catalog</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">
            20-minute live demo on your own SKU catalog.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex bg-white px-8 py-3.5 text-sm font-semibold text-[#0a1922] hover:bg-cyan-50"
          >
            Book live Demo
          </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

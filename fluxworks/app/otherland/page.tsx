import type { Metadata } from "next";
import Link from "next/link";
import { FaqList } from "@/components/home/faq-list";
import { HeroStage } from "@/components/home/hero-stage";
import {
  IconAccess,
  IconGst,
  IconOffline,
  IconSupport,
  IconSync,
} from "@/components/home/icons";
import { Reveal } from "@/components/home/reveal";
import { AiPanel } from "@/components/otherland/ai-panel";
import { AudiencePicker } from "@/components/otherland/audience-picker";
import { CompanyBoard } from "@/components/otherland/company-board";
import { DemoWalkthrough } from "@/components/otherland/demo-walkthrough";
import { LandingCatalog } from "@/components/otherland/landing-catalog";
import { ProofBoard } from "@/components/otherland/proof-board";
import { ThenNowSlider } from "@/components/otherland/then-now-slider";
import { SECTION_LINKS, TRUST_POINTS as TRUST_POINT_COPY } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Other landing",
    description:
      "One operating system for Indian retail, pharmacy, and distribution. Offline-first POS, GST-ready ERP, warehouse, delivery, payroll, and Flux AI.",
    path: "/otherland",
  }),
  robots: { index: false, follow: false },
};

const TRUST_ICONS = {
  gst: IconGst,
  offline: IconOffline,
  access: IconAccess,
  support: IconSupport,
  sync: IconSync,
} as const;

const TRUST_POINTS = TRUST_POINT_COPY.map((item) => ({
  ...item,
  icon: TRUST_ICONS[item.id],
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

      <section id="solutions" className="scroll-mt-28 bg-white py-12 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <AudiencePicker />
        </div>
      </section>

      <section id="compare" className="scroll-mt-28 bg-[linear-gradient(180deg,#0e5e7f_0%,#1a6e88_30%,#2a7e90_60%,#3a8e98_100%)] py-12 dark:bg-none dark:bg-[#050505]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <ThenNowSlider />
        </div>
      </section>

      <section id="products" className="scroll-mt-28 bg-[#06181E] py-12 dark:bg-[#111111]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <LandingCatalog />
        </div>
      </section>

      <section className="bg-white py-14 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
            <DemoWalkthrough />
          </Reveal>
        </div>
      </section>

      <section id="ai" className="scroll-mt-28 bg-[#06181E] py-16 dark:bg-[#111111]">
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

      <section id="reviews" className="scroll-mt-28 border-y border-slate-200 bg-white py-12 dark:border-gray-800 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <ProofBoard />
        </div>
      </section>

      <section className="bg-white py-12 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <CompanyBoard />
        </div>
      </section>

      <section id="faq" className="scroll-mt-28 bg-white py-16 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal>
            <p className="text-center text-sm font-medium text-[#0e5e7f] dark:text-cyan-300">FAQ</p>
            <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 mb-10 text-center text-4xl text-gray-900 dark:text-white">
              Frequently asked questions
            </h2>
            <FaqList />
          </Reveal>
        </div>
      </section>

      <section className="bg-[#06181E] py-16 dark:bg-[#111111]">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Reveal>
            <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] text-4xl text-white md:text-5xl">
              See Fluxworks running on your own SKU catalog
            </h2>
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

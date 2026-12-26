/* eslint-disable @next/next/no-img-element */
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
import { Reveal } from "@/components/home/reveal";
import { SystemBuilder } from "@/components/home/system-builder";
import { TestimonialRail } from "@/components/home/testimonial-rail";
import { ThenNowSlider } from "@/components/home/then-now-slider";

const LOGO_CAROUSEL_IDS = [1, 2, 3, 4] as const;
const LOGO_TRACK = [...LOGO_CAROUSEL_IDS, ...LOGO_CAROUSEL_IDS, ...LOGO_CAROUSEL_IDS, ...LOGO_CAROUSEL_IDS];

const TRUST_POINTS = [
  { label: "GST-Ready Invoicing", icon: IconGst },
  { label: "Offline-First Billing", icon: IconOffline },
  { label: "Role-Based Access", icon: IconAccess },
  { label: "24×7 Support", icon: IconSupport },
  { label: "Seamless integration between our app ecosystem", icon: IconSync },
] as const;

const PRODUCTS = [
  {
    title: "ERP",
    description: "Unified double-entry accounting, multi-location stock ledgers, purchasing, and role-based operations.",
    icon: IconErp,
  },
  {
    title: "POS billing app",
    description: "Fast barcode checkout with offline-first billing that syncs automatically once back online.",
    icon: IconPos,
  },
  {
    title: "Complete Invoicing app",
    description: "GST-ready invoicing, e-invoices, credit/debit notes, and automated payment tracking.",
    icon: IconInvoice,
  },
  {
    title: "Warehouse management software",
    description: "Bin-level tracking, GRNs, pick-pack-ship workflows, and batch/serial allocation across sites.",
    icon: IconWarehouse,
  },
  {
    title: "CRM",
    description: "Track leads, quotations, follow-ups, and repeat orders tied directly to customer purchase history.",
    icon: IconCrm,
  },
  {
    title: "Smart Delivery App",
    description: "Dispatch orders, track riders live, capture proof of delivery, and reconcile COD automatically.",
    icon: IconDelivery,
  },
  {
    title: "HR and Payroll",
    description: "Automated attendance, shifts, statutory payroll, and direct ledger posting—built for multi-branch teams.",
    icon: IconPayroll,
  },
  {
    title: "Online medical consultation app",
    description: "Consultation workflows for pharmacy and clinic operations, connected to the same customer and operating record.",
    icon: IconConsult,
  },
] as const;

const SOLUTIONS = [
  {
    title: "Retail",
    description: "Built for single-store fast barcode checkout, offline-first sync, GST filing, customer loyalty, inventory management.",
    icon: IconRetail,
  },
  {
    title: "Chain of outlets",
    description: "Centralized price lists, inter-branch stock transfers, outlet-scoped RBAC, consolidated P&L.",
    icon: IconChain,
  },
  {
    title: "Multi storage and distribution",
    description: "Built for distributors managing backrooms, regional hubs, and transit stock using ERP, Warehouse Management Software, and the Smart Delivery App.",
    icon: IconDistribution,
  },
  {
    title: "Enterprise warehouse",
    description: "Built for high-volume facilities requiring multi-stage workflows (putaway, QC, quarantine, picking, dispatch), granular Role-Based Access, and full audit trails.",
    icon: IconWarehouse,
  },
] as const;

const DOMAINS = [
  {
    title: "Supermarkets and Departmental Stores",
    description: "Fast counter checkout, barcode pricing, loyalty/CRM, GST returns, and automated replenishment across branches.",
    icon: IconRetail,
    image: "/Gemini_Generated_Image_xidhsuxidhsuxidh.png",
    alt: "Retail operations team reviewing store activity",
  },
  {
    title: "Pharmacy",
    description: "Batch and expiry (FEFO) tracking, cold-storage/quarantine stock states, schedule drug compliance logs, and substitute lookup.",
    icon: IconPharmacy,
    image: "/Gemini_Generated_Image_5h0ni55h0ni55h0n.png",
    alt: "Pharmacy and warehouse stock control on the operating floor",
  },
  {
    title: "Cold-Chain & Perishables (Food, Dairy, Floral)",
    description: "Temperature-zone states, shelf-life decay alerts, and rapid-dispatch routing where hours matter more than SKUs.",
    icon: IconColdChain,
    image: "/Gemini_Generated_Image_5h0ni55h0ni55h0n.png",
    alt: "Cold-chain and perishable stock handling in a warehouse",
  },
  {
    title: "Omnichannel & Quick-Commerce Micro-Fulfillment",
    description: "Dark-store stock reservations, real-time rider handoffs, and unified online/offline inventory locks.",
    icon: IconOmnichannel,
    image: "/Gemini_Generated_Image_xidhsuxidhsuxidh.png",
    alt: "Omnichannel operations team reviewing live order and inventory activity",
  },
] as const;

const USES = [
  {
    title: "Single stores and departmental floors",
    detail: "Counter billing, inventory, loyalty, and GST filing for supermarket and retail operations.",
  },
  {
    title: "Outlet chains",
    detail: "Central pricing, transfers, and consolidated reporting across branches.",
  },
  {
    title: "Pharmacies and clinics",
    detail: "Batch control, compliance logs, and consultation workflows on the same operating record.",
  },
  {
    title: "Distribution hubs and warehouses",
    detail: "Bin control, dispatch, and audit trails for high-volume fulfilment sites.",
  },
] as const;

const VALUES = [
  {
    title: "Statutory accuracy",
    detail: "Tax documents, payroll, and operating records are prepared for compliance review, not reconstructed after close.",
  },
  {
    title: "Control across locations",
    detail: "Head office, outlets, and warehouses work from the same stock, price, and access rules.",
  },
  {
    title: "Auditability",
    detail: "Receipts, transfers, invoices, and delivery close remain available as a complete operating history.",
  },
  {
    title: "Implementation with the operating team",
    detail: "Go-live is planned around the organisation’s outlets, warehouses, and current systems.",
  },
] as const;

const AWARDS = [
  { title: "Retail operations", detail: "Assessed on store-floor reliability and statutory close." },
  { title: "Statutory invoicing", detail: "Assessed on invoice accuracy and payment tracking." },
  { title: "Multi-outlet control", detail: "Assessed on chain-level visibility and access control." },
] as const;

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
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
                <p className="text-sm font-medium leading-5 text-gray-800 dark:text-white">{item.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#06181E] py-20 dark:bg-[#111111]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-12 xl:px-16">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">AI suite</p>
            <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-white md:text-5xl">
              AI for inventory, billing, and fulfilment
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/70">
              Fluxworks applies AI to live billing, stock, and fulfilment records to identify replenishment risk, unusual stock movement, shelf-life exposure, and sales follow-up priorities.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Replenishment risk", "Identify outlets that will stock out before the next transfer window."],
              ["Unusual stock movement", "Highlight stock changes that do not match recent sales or receipts."],
              ["Shelf-life alerts", "Surface FEFO and perishable risk to the teams responsible for allocation and dispatch."],
              ["Follow-up priorities", "Rank CRM quotations and repeat orders against customer purchase history."],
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
            <FrictionWidget />
          </Reveal>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,#0e5e7f_0%,#1a6e88_30%,#2a7e90_60%,#3a8e98_100%)] py-20 dark:bg-none dark:bg-[#050505]">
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

      <section id="products" className="bg-[#06181E] py-20 dark:bg-[#111111]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Product listing</p>
            <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 max-w-2xl text-4xl text-white md:text-5xl">
              Fluxworks products
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70">
              ERP, billing, invoicing, warehouse, CRM, delivery, payroll, and online medical consultation.
            </p>
          </Reveal>
          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {PRODUCTS.map((product, index) => {
              const Icon = product.icon;
              return (
                <Reveal key={product.title} delay={index * 0.03}>
                  <article className="grid items-center gap-4 py-6 md:grid-cols-[72px_260px_1fr_140px]">
                    <Icon className="h-10 w-10 text-[#A4C8FF]" />
                    <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] text-2xl text-white">{product.title}</h3>
                    <p className="text-sm leading-6 text-white/70">{product.description}</p>
                    <Link href="/product" className="text-sm font-semibold text-cyan-300 hover:text-white">
                      View product
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#06181E] py-20 dark:bg-[#050505]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <OperationsBoard />
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Solutions</p>
            <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 max-w-2xl text-4xl text-gray-900 dark:text-white md:text-5xl">
              Retail, chain, distribution, and enterprise warehouse solutions
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400">
              These operating solutions cover single-store retail, outlet chains, distribution, and enterprise warehouses.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {SOLUTIONS.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <Reveal key={solution.title} delay={index * 0.04}>
                  <article className="border-t border-slate-200 pt-6 dark:border-gray-800">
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
              Industry workflows with operating pictures
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {DOMAINS.map((domain, index) => {
              const Icon = domain.icon;
              return (
                <Reveal key={domain.title} delay={index * 0.04}>
                  <article className="overflow-hidden bg-white dark:bg-[#0f0f0f]">
                    <img src={domain.image} alt={domain.alt} className="h-44 w-full object-cover" />
                    <div className="p-6">
                      <Icon className="h-8 w-8 text-[#0e5e7f] dark:text-cyan-300" />
                      <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-4 text-2xl text-gray-900 dark:text-white">{domain.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">{domain.description}</p>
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
          <div className="mt-10 grid gap-px bg-slate-200 dark:bg-gray-800 sm:grid-cols-2">
            {USES.map((item) => (
              <div key={item.title} className="bg-white px-5 py-6 dark:bg-[#0a0a0a]">
                <p className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] text-2xl text-gray-900 dark:text-white">{item.title}</p>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{item.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-4 border border-slate-200 p-6 dark:border-gray-800 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Downloads and product access</p>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600 dark:text-gray-400">
                Deployment packages are issued after the live demonstration, according to the outlets, warehouses, and modules required.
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
          Corporate clients
        </p>
        <div className="animate-home-marquee flex w-max items-center gap-14 px-6 hover:[animation-play-state:paused] motion-reduce:animate-none">
          {LOGO_TRACK.map((id, index) => (
            <img key={`${id}-${index}`} src={`/item_${id}.png`} alt="Corporate client logo" className="h-8 w-auto" />
          ))}
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Awards</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-gray-900 dark:text-white">Awards and recognition</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400">
            Recognition is assessed on retail operations, statutory invoicing, and multi-outlet control. Confirmed award records are shared during the live demonstration.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {AWARDS.map((award) => (
              <article key={award.title} className="border-t border-slate-200 pt-6 dark:border-gray-800">
                <IconAward className="h-9 w-9 text-[#0e5e7f] dark:text-cyan-300" />
                <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">{award.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">{award.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-16 dark:border-gray-800 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Review scores</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-gray-900 dark:text-white">Customer reviews</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-600 dark:text-gray-400">
            Customer review records for each suite are shared during the live demonstration, so the figures presented match the current published record.
          </p>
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
              <div key={value.title} className="border-t border-white/10 pt-5">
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
            <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-gray-900 dark:text-white">Company and team</h2>
          </div>
          <div>
            <p className="text-base leading-8 text-gray-700 dark:text-gray-300">
              Fluxworks is a SaaS company. The team of engineers, designers, and business specialists builds products for retail, pharmacy, warehouse, and clinic operations.
            </p>
            <Link href="/about" className="mt-6 inline-flex text-sm font-semibold text-[#0e5e7f] hover:text-[#0a1922] dark:text-cyan-300">
              Read about the company
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-center text-[#0e5e7f] dark:text-cyan-300">FAQ</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 mb-10 text-center text-4xl text-gray-900 dark:text-white">Frequently asked questions</h2>
          <FaqList />
        </div>
      </section>

      <section className="bg-[#06181E] py-20 dark:bg-[#111111]">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] text-4xl text-white md:text-5xl">Book a live demonstration</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">
            Review the required suites and products with the Fluxworks team.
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

"use client";

import Link from "next/link";
import { SuiteMap } from "./suite-map";

export function HeroStage() {
  return (
    <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-28 sm:px-6 md:grid-cols-[1.02fr_0.98fr] md:pb-20 md:pt-32 lg:px-12 xl:px-16">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">SaaS products for enterprise operations</p>
        <h1 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-5 max-w-xl text-[42px] leading-[0.98] text-white sm:text-5xl xl:text-[64px]">
          Retail, pharmacy, warehouse, and business automation software
        </h1>
        <p className="mt-6 max-w-lg text-[15px] leading-7 text-white/82">
          Fluxworks provides SaaS products for stores, outlet chains, pharmacies, distributors, warehouses, and clinics.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-white px-7 py-3.5 text-sm font-semibold text-[#0a1922] transition-transform hover:-translate-y-0.5"
          >
            Book live Demo
          </Link>
          <a
            href="#products"
            className="inline-flex items-center justify-center border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            View products
          </a>
        </div>
      </div>

      <SuiteMap />
    </div>
  );
}

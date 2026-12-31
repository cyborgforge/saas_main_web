"use client";

import { useState } from "react";
import { LANDING_DOMAINS, LANDING_SOLUTIONS } from "@/lib/content";
import { KenBurns } from "@/components/home/ken-burns";
import {
  IconChain,
  IconColdChain,
  IconDistribution,
  IconOmnichannel,
  IconPharmacy,
  IconRetail,
  IconWarehouse,
} from "@/components/home/icons";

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

const SOLUTIONS = LANDING_SOLUTIONS.map((item) => ({
  ...item,
  kind: "scale" as const,
  icon: SOLUTION_ICONS[item.id],
}));

const DOMAINS = LANDING_DOMAINS.map((item) => ({
  ...item,
  kind: "industry" as const,
  icon: DOMAIN_ICONS[item.id],
}));

const OPTIONS = [...SOLUTIONS, ...DOMAINS];

type AudienceOption = (typeof OPTIONS)[number];

function AudienceDetail({ selected }: { selected: AudienceOption }) {
  const SelectedIcon = selected.icon;
  const industry = DOMAINS.find((item) => item.id === selected.id);

  return (
    <div key={selected.id} className="animate-home-fade-swap grid lg:grid-cols-[0.9fr_1.1fr]">
      {industry ? (
        <div className="relative min-h-44 overflow-hidden lg:min-h-full">
          <KenBurns src={industry.image} alt={industry.alt} sizes="(max-width: 1024px) 100vw, 40vw" />
        </div>
      ) : (
        <div className="flex min-h-44 items-end bg-[linear-gradient(180deg,#698f79_0%,#0e5e7f_100%)] px-6 py-5 dark:bg-[linear-gradient(180deg,#1a1a1a_0%,#0a0a0a_100%)]">
          <p className="text-sm font-medium text-white/80">Built for this scale of operation</p>
        </div>
      )}
      <div className="bg-white p-6 dark:bg-[#0a0a0a]">
        <div className="flex items-center gap-3">
          <SelectedIcon className="h-8 w-8 text-[#0e5e7f] dark:text-cyan-300" />
          <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] text-2xl tracking-[-0.035em] text-gray-900 dark:text-white">
            {selected.title}
          </h3>
        </div>
        <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">{selected.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {selected.chips.map((chip) => (
            <li key={chip} className="border border-slate-200 px-3 py-1 text-xs text-gray-700 dark:border-gray-700 dark:text-gray-300">
              {chip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function AudiencePicker() {
  const [selectedId, setSelectedId] = useState<string>("retail");
  const selected = OPTIONS.find((item) => item.id === selectedId) ?? OPTIONS[0];

  return (
    <div>
      <p className="text-sm font-medium text-[#0e5e7f] dark:text-cyan-300">Who Fluxworks is for</p>
      <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 max-w-3xl text-3xl tracking-[-0.035em] text-gray-900 dark:text-white md:text-4xl">
        Start with the outlet or industry you run
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400">
        Single store, chain, distribution, warehouse, supermarket, pharmacy, cold-chain, or quick-commerce.
      </p>

      <div className="mt-8 overflow-hidden border border-slate-200 dark:border-gray-800">
        <div className="grid gap-px bg-slate-200 dark:bg-gray-800 lg:grid-cols-4">
          {OPTIONS.map((item) => {
            const Icon = item.icon;
            const active = item.id === selected.id;
            return (
              <div key={item.id} className="lg:contents">
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedId(item.id)}
                  className={`flex min-h-[72px] w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                    active
                      ? "bg-[#0a1922] text-white"
                      : "bg-white text-gray-800 hover:bg-slate-50 dark:bg-[#0a0a0a] dark:text-white dark:hover:bg-white/5"
                  }`}
                >
                  <Icon className="h-6 w-6 shrink-0" />
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] opacity-60">
                      {item.kind === "scale" ? "Shop scale" : "Industry"}
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold leading-5">{item.title}</span>
                  </span>
                </button>
                {active ? (
                  <div className="border-t border-slate-200 lg:hidden dark:border-gray-800">
                    <AudienceDetail selected={selected} />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="hidden lg:block">
          <AudienceDetail selected={selected} />
        </div>
      </div>
    </div>
  );
}

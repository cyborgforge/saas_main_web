"use client";

import { useState } from "react";
import { BUILDER_BUSINESSES, BUILDER_MODULES } from "@/lib/content";
import {
  IconConsult,
  IconCrm,
  IconDelivery,
  IconErp,
  IconInvoice,
  IconPayroll,
  IconPharmacy,
  IconPos,
  IconRetail,
  IconWarehouse,
} from "./icons";

const BUSINESS_ICONS = {
  retail: IconRetail,
  automation: IconErp,
  pharmacy: IconPharmacy,
  warehouse: IconWarehouse,
} as const;

const MODULE_ICONS = {
  erp: IconErp,
  pos: IconPos,
  invoice: IconInvoice,
  warehouse: IconWarehouse,
  crm: IconCrm,
  delivery: IconDelivery,
  payroll: IconPayroll,
  consult: IconConsult,
} as const;

const BUSINESSES = BUILDER_BUSINESSES.map((item) => ({
  ...item,
  icon: BUSINESS_ICONS[item.id],
}));

const MODULES = BUILDER_MODULES.map((item) => ({
  ...item,
  icon: MODULE_ICONS[item.id],
}));

export function SystemBuilder() {
  const [businessId, setBusinessId] = useState<(typeof BUSINESSES)[number]["id"]>("retail");
  const business = BUSINESSES.find((item) => item.id === businessId) ?? BUSINESSES[0];
  const chosen = MODULES.filter((module) => business.modules.some((id) => id === module.id));
  const BusinessIcon = business.icon;

  return (
    <div>
      <div className="mb-8 max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Build your system</p>
        <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-gray-900 dark:text-white md:text-5xl">
          Suites for retail, automation, pharmacy, and warehouse
        </h2>
        <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400">
          Choose the operating suite for the outlet. Recommended apps stay on one ledger.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {BUSINESSES.map((item) => {
          const Icon = item.icon;
          const active = item.id === business.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setBusinessId(item.id)}
              aria-pressed={active}
              className={`inline-flex items-center gap-2 border px-4 py-2.5 text-sm transition-colors ${
                active
                  ? "border-[#0a1922] bg-[#0a1922] text-white"
                  : "border-slate-300 text-gray-800 dark:border-gray-700 dark:text-white"
              }`}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div key={business.id} className="animate-home-fade-swap border border-slate-200 p-6 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <BusinessIcon className="h-8 w-8 text-[#0e5e7f] dark:text-cyan-300" />
            <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] text-3xl text-gray-900 dark:text-white">
              {business.label}
            </h3>
          </div>
          <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400">{business.summary}</p>
          <p className="mt-6 text-sm text-gray-600 dark:text-gray-400">
            {chosen.length} recommended apps for this suite. Start with these, then add warehouse, delivery, payroll, or consultation later.
          </p>
        </div>

        <div className="border border-slate-200 bg-[#06181E] p-6 text-white dark:border-gray-800">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Recommended modules</p>
          <ol key={business.id} className="animate-home-fade-swap mt-6 space-y-3">
            {chosen.map((module, index) => {
              const Icon = module.icon;
              return (
                <li key={module.id} className="flex items-start gap-3 border-t border-white/10 pt-3 text-sm">
                  <span className="text-cyan-300">{String(index + 1).padStart(2, "0")}</span>
                  <Icon className="mt-0.5 h-5 w-5 text-cyan-300" />
                  <span>
                    <span className="block font-semibold">{module.label}</span>
                    <span className="mt-1 block text-xs leading-5 text-white/65">{module.detail}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}

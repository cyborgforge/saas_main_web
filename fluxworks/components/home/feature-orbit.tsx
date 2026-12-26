"use client";

import { useState } from "react";
import {
  IconChain,
  IconColdChain,
  IconCrm,
  IconDelivery,
  IconErp,
  IconPayroll,
  IconPharmacy,
  IconWarehouse,
} from "./icons";

const FEATURES = [
  {
    id: "ledgers",
    label: "Multi-location stock ledgers",
    icon: IconErp,
    detail: "One stock and accounting view covers outlets, backrooms, and warehouse sites.",
  },
  {
    id: "fefo",
    label: "Batch, serial, and FEFO control",
    icon: IconPharmacy,
    detail: "Allocation follows batch, expiry, quarantine state, and serial number.",
  },
  {
    id: "pick",
    label: "Pick-pack-ship workflows",
    icon: IconWarehouse,
    detail: "Putaway, QC, picking, and dispatch stay on the same warehouse record.",
  },
  {
    id: "transfer",
    label: "Inter-branch transfers",
    icon: IconChain,
    detail: "In-transit quantity stays reserved until the receiving outlet confirms receipt.",
  },
  {
    id: "delivery",
    label: "Proof of delivery and COD",
    icon: IconDelivery,
    detail: "Rider proof and cash collection close against the original order.",
  },
  {
    id: "payroll",
    label: "Statutory payroll posting",
    icon: IconPayroll,
    detail: "Attendance and statutory payroll post directly to the finance ledger.",
  },
  {
    id: "crm",
    label: "Quotation and repeat-order follow-up",
    icon: IconCrm,
    detail: "Sales follow-up uses the same customer purchase history as billing.",
  },
  {
    id: "cold",
    label: "Shelf-life and temperature-zone control",
    icon: IconColdChain,
    detail: "Temperature-zone states and shelf-life exposure are visible before dispatch.",
  },
] as const;

export function FeatureOrbit() {
  const [activeId, setActiveId] = useState<(typeof FEATURES)[number]["id"]>("ledgers");
  const [paused, setPaused] = useState(false);
  const active = FEATURES.find((item) => item.id === activeId) ?? FEATURES[0];
  const Icon = active.icon;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Feature listing</p>
        <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-gray-900 dark:text-white md:text-5xl">
          Operating features across billing, stock, warehouse, delivery, and finance
        </h2>
        <div className="mt-8 flex items-start gap-4">
          <Icon className="mt-1 h-10 w-10 text-[#0e5e7f] dark:text-cyan-300" />
          <div>
            <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] text-2xl text-gray-900 dark:text-white">{active.label}</h3>
            <p className="mt-3 max-w-md text-sm leading-7 text-gray-600 dark:text-gray-400">{active.detail}</p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {FEATURES.map((feature) => (
            <button
              key={feature.id}
              type="button"
              onClick={() => {
                setActiveId(feature.id);
                setPaused(true);
              }}
              className={`border px-3 py-2 text-xs font-semibold ${
                feature.id === active.id
                  ? "border-[#0a1922] bg-[#0a1922] text-white"
                  : "border-slate-300 text-gray-700 dark:border-gray-700 dark:text-gray-300"
              }`}
            >
              {feature.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="relative mx-auto h-[420px] w-full max-w-[480px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="absolute inset-8 rounded-full border border-[#0e5e7f]/20 dark:border-cyan-300/20" />
        <div className={`animate-home-orbit absolute inset-0 motion-reduce:animate-none ${paused ? "[animation-play-state:paused]" : ""}`}>
          {FEATURES.map((feature, index) => {
            const FeatureIcon = feature.icon;
            const angle = (360 / FEATURES.length) * index;
            return (
              <button
                key={feature.id}
                type="button"
                onClick={() => {
                  setActiveId(feature.id);
                  setPaused(true);
                }}
                className={`absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center border ${
                  feature.id === active.id
                    ? "border-[#0a1922] bg-[#0a1922] text-white"
                    : "border-slate-300 bg-white text-[#0e5e7f] dark:border-gray-700 dark:bg-[#0f0f0f] dark:text-cyan-300"
                }`}
                style={{
                  transform: `rotateZ(${angle}deg) translateY(-158px) rotateZ(-${angle}deg)`,
                }}
                aria-label={feature.label}
              >
                <FeatureIcon className="h-7 w-7" />
              </button>
            );
          })}
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-24 w-24 items-center justify-center border border-[#0e5e7f]/30 bg-white text-[#0e5e7f] dark:border-cyan-300/30 dark:bg-[#0a0a0a] dark:text-cyan-300">
            <Icon className="h-10 w-10" />
          </div>
        </div>
      </div>
    </div>
  );
}

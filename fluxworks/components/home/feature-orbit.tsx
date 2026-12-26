"use client";

import { useState } from "react";
import { IconAccess, IconAi, IconGst, IconOffline, IconSupport, IconSync } from "./icons";

const FEATURES = [
  {
    id: "gst",
    label: "GST-Ready Invoicing",
    icon: IconGst,
    detail: "Invoices, e-invoices, credit notes, and payment tracking stay aligned with statutory requirements.",
  },
  {
    id: "offline",
    label: "Offline-First Billing",
    icon: IconOffline,
    detail: "Counters keep checking out during network loss, then sync automatically when connectivity returns.",
  },
  {
    id: "access",
    label: "Role-Based Access",
    icon: IconAccess,
    detail: "Each outlet, warehouse, and finance user receives only the access their role requires.",
  },
  {
    id: "support",
    label: "24×7 Support",
    icon: IconSupport,
    detail: "Operating teams can reach support around the clock when counters, warehouses, or filings cannot wait.",
  },
  {
    id: "sync",
    label: "App ecosystem",
    icon: IconSync,
    detail: "Seamless integration between our app ecosystem keeps ERP, billing, warehouse, CRM, delivery, and payroll on one record.",
  },
  {
    id: "ai",
    label: "AI operations",
    icon: IconAi,
    detail: "Surface replenishment risk, unusual stock movement, shelf-life alerts, and follow-up priorities from live operating data.",
  },
] as const;

export function FeatureOrbit() {
  const [activeId, setActiveId] = useState<(typeof FEATURES)[number]["id"]>("gst");
  const [paused, setPaused] = useState(false);
  const active = FEATURES.find((item) => item.id === activeId) ?? FEATURES[0];
  const Icon = active.icon;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
      <div>
        <p className="home-kicker text-[#0e5e7f] dark:text-cyan-300">Platform capabilities</p>
        <h2 className="home-display mt-3 text-4xl text-gray-900 dark:text-white md:text-5xl">
          GST-Ready Invoicing, Offline-First Billing, and Role-Based Access
        </h2>
        <div className="mt-8 flex items-start gap-4">
          <Icon className="mt-1 h-10 w-10 text-[#0e5e7f] dark:text-cyan-300" />
          <div>
            <h3 className="home-display text-2xl text-gray-900 dark:text-white">{active.label}</h3>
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
        className="relative mx-auto h-[340px] w-full max-w-[420px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="absolute inset-8 rounded-full border border-[#0e5e7f]/20 dark:border-cyan-300/20" />
        <div className={`home-orbit absolute inset-0 ${paused ? "is-paused" : ""}`}>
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
                  transform: `rotateZ(${angle}deg) translateY(-132px) rotateZ(-${angle}deg) rotateX(-62deg)`,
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

"use client";

import { useState } from "react";
import { IconChain, IconPharmacy, IconRetail, IconWarehouse } from "@/components/home/icons";
import { LANDING_SUITES } from "@/lib/content";

const SUITE_ICONS = {
  retail: IconRetail,
  automation: IconChain,
  pharmacy: IconPharmacy,
  warehouse: IconWarehouse,
} as const;

type Suite = (typeof LANDING_SUITES)[number];

function SuiteDetail({ active }: { active: Suite }) {
  const ActiveIcon = SUITE_ICONS[active.id];

  return (
    <div className="border border-white/10 bg-[#0a1922] p-6 text-white">
      <ActiveIcon className="h-9 w-9 text-cyan-300" />
      <h3 className="mt-4 text-3xl tracking-[-0.035em]">{active.title}</h3>
      <p className="mt-3 text-sm leading-7 text-white/80">{active.description}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {active.apps.map((app) => (
          <li key={app} className="border border-white/15 px-3 py-1.5 text-xs text-cyan-100">
            {app}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SuitePicker() {
  const [activeId, setActiveId] = useState<(typeof LANDING_SUITES)[number]["id"]>("retail");
  const active = LANDING_SUITES.find((item) => item.id === activeId) ?? LANDING_SUITES[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="grid gap-3">
        {LANDING_SUITES.map((suite) => {
          const Icon = SUITE_ICONS[suite.id];
          const selected = suite.id === active.id;
          return (
            <div key={suite.id} className="grid gap-3">
              <button
                type="button"
                onClick={() => setActiveId(suite.id)}
                aria-pressed={selected}
                className={`theme-card flex items-center gap-4 border p-4 text-left ${
                  selected ? "border-cyan-300 bg-white/10" : "border-white/10 bg-white/5 hover:border-cyan-300/50"
                }`}
              >
                <Icon className="h-8 w-8 text-cyan-300" />
                <span>
                  <span className="block text-base font-semibold text-white">{suite.title}</span>
                  <span className="mt-1 block text-xs text-white/65">{suite.summary}</span>
                </span>
              </button>
              {selected ? (
                <div className="lg:hidden">
                  <SuiteDetail active={active} />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
      <div className="hidden lg:block">
        <SuiteDetail active={active} />
      </div>
    </div>
  );
}

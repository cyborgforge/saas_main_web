"use client";

import { useMemo, useState } from "react";

const DISCONNECTED_TOOLS = [
  { id: "billing", name: "Standalone counter billing software", hours: 4.5 },
  { id: "stock", name: "Manual spreadsheets for stock and expiry", hours: 6 },
  { id: "gst", name: "Separate accounting and GST filing utility", hours: 3.5 },
  { id: "dispatch", name: "Phone or chat rider dispatch and COD logs", hours: 4.5 },
] as const;

export function FrictionWidget() {
  const [selected, setSelected] = useState<string[]>(DISCONNECTED_TOOLS.map((tool) => tool.id));

  const hours = useMemo(
    () =>
      DISCONNECTED_TOOLS.filter((tool) => selected.includes(tool.id)).reduce((sum, tool) => sum + tool.hours, 0),
    [selected],
  );
  const spend = Math.round((14200 * hours) / 18.5);

  function toggle(id: string) {
    setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">
          Imagine operations without Fluxworks
        </p>
        <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 text-4xl tracking-[-0.035em] text-gray-900 dark:text-white md:text-5xl">
          Stop stitching together disconnected tools
        </h2>
        <p className="mt-4 max-w-md text-sm leading-7 text-gray-600 dark:text-gray-400">
          Separate billing, stock, GST, and dispatch tools add weekly reconciliation work and extra spend.
        </p>
      </div>

      <div className="border border-slate-200 dark:border-gray-800">
        <div className="border-b border-slate-200 px-5 py-4 dark:border-gray-800">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">Friction audit</p>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Check the separate tools relied on today.</p>
        </div>
        {DISCONNECTED_TOOLS.map((tool) => {
          const checked = selected.includes(tool.id);
          return (
            <label
              key={tool.id}
              className="flex cursor-pointer items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 last:border-b-0 dark:border-gray-800"
            >
              <span className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(tool.id)}
                  className="mt-1 h-4 w-4 accent-[#0e5e7f]"
                />
                <span className="text-sm font-medium text-gray-900 dark:text-white">{tool.name}</span>
              </span>
              <span className="shrink-0 text-sm font-semibold text-[#0e5e7f] dark:text-cyan-300">+{tool.hours.toFixed(1)} hrs/wk</span>
            </label>
          );
        })}
        <div className="grid gap-px bg-slate-200 dark:bg-gray-800 sm:grid-cols-2">
          <div className="bg-white px-5 py-4 dark:bg-[#0a0a0a]">
            <p className="text-[11px] uppercase tracking-[0.14em] text-gray-500">Reconciliation lag</p>
            <p key={hours} className="animate-home-fade-swap mt-2 text-2xl font-semibold text-gray-900 dark:text-white">{hours.toFixed(1)} hrs/wk</p>
          </div>
          <div className="bg-white px-5 py-4 dark:bg-[#0a0a0a]">
            <p className="text-[11px] uppercase tracking-[0.14em] text-gray-500">Fragmented tool spend</p>
            <p key={spend} className="animate-home-fade-swap mt-2 text-2xl font-semibold text-gray-900 dark:text-white">
              ₹{spend.toLocaleString("en-IN")}/mo
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

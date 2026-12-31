"use client";

import { useMemo, useState } from "react";

const DISCONNECTED_TOOLS = [
  { id: "billing", name: "Standalone counter billing software", hours: 4.5 },
  { id: "stock", name: "Manual spreadsheets for stock and expiry", hours: 6 },
  { id: "gst", name: "Separate accounting and GST filing utility", hours: 3.5 },
  { id: "dispatch", name: "Phone or chat rider dispatch and COD logs", hours: 4.5 },
] as const;

export function FrictionWidget({ embedded = false }: { embedded?: boolean }) {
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

  if (embedded) {
    return (
      <div className="border-t border-white/10 bg-[#0a1922] px-5 py-4 md:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-white/70">
            Separate billing, stock, GST, and dispatch tools add weekly reconciliation work.
          </p>
          <div className="flex gap-6">
            <p key={hours} className="animate-home-fade-swap text-sm font-semibold text-white">
              {hours.toFixed(1)} hrs/wk
            </p>
            <p key={spend} className="animate-home-fade-swap text-sm font-semibold text-white">
              ₹{spend.toLocaleString("en-IN")}/mo
            </p>
          </div>
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {DISCONNECTED_TOOLS.map((tool) => {
            const checked = selected.includes(tool.id);
            return (
              <label key={tool.id} className="flex cursor-pointer items-center justify-between gap-3 text-sm text-white">
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(tool.id)}
                    className="h-4 w-4 accent-[#0e5e7f]"
                  />
                  {tool.name}
                </span>
                <span className="shrink-0 text-xs font-semibold text-cyan-200">+{tool.hours.toFixed(1)}</span>
              </label>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div>
        <p className="text-sm font-medium text-[#0e5e7f] dark:text-cyan-300">Imagine operations without Fluxworks</p>
        <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 text-4xl tracking-[-0.035em] text-gray-900 dark:text-white md:text-5xl">
          Stop stitching together disconnected tools
        </h2>
        <p className="mt-4 max-w-md text-sm leading-7 text-gray-600 dark:text-gray-400">
          Separate billing, stock, GST, and dispatch tools add weekly reconciliation work and extra spend.
        </p>
      </div>
      <div className="border border-slate-200 dark:border-gray-800">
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
      </div>
    </div>
  );
}

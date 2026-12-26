"use client";

import { useMemo, useState } from "react";
import {
  IconCrm,
  IconDelivery,
  IconErp,
  IconInvoice,
  IconPayroll,
  IconPharmacy,
  IconPos,
  IconRetail,
  IconWarehouse,
  IconConsult,
} from "./icons";

const BUSINESSES = [
  { id: "retail", label: "Retail solutions", icon: IconRetail, modules: ["pos", "invoice", "crm"] },
  { id: "automation", label: "Business automation", icon: IconErp, modules: ["erp", "crm", "payroll"] },
  { id: "pharmacy", label: "Pharmacy management suite", icon: IconPharmacy, modules: ["pos", "invoice", "warehouse", "consult"] },
  { id: "warehouse", label: "Warehouse management suite", icon: IconWarehouse, modules: ["erp", "warehouse", "delivery", "payroll"] },
] as const;

const MODULES = [
  { id: "erp", label: "ERP", icon: IconErp, detail: "Accounting, purchasing, and stock ledgers." },
  { id: "pos", label: "POS billing", icon: IconPos, detail: "Counter checkout." },
  { id: "invoice", label: "Complete invoicing", icon: IconInvoice, detail: "Invoices, notes, and payments." },
  { id: "warehouse", label: "Warehouse", icon: IconWarehouse, detail: "Bins, receipts, and dispatch." },
  { id: "crm", label: "CRM", icon: IconCrm, detail: "Leads, quotations, and follow-ups." },
  { id: "delivery", label: "Smart delivery", icon: IconDelivery, detail: "Dispatch and delivery close." },
  { id: "payroll", label: "HR and payroll", icon: IconPayroll, detail: "Attendance and payroll." },
  { id: "consult", label: "Online medical consultation", icon: IconConsult, detail: "Clinic consultation workflows." },
] as const;

export function SystemBuilder() {
  const [businessId, setBusinessId] = useState<(typeof BUSINESSES)[number]["id"]>("retail");
  const business = BUSINESSES.find((item) => item.id === businessId) ?? BUSINESSES[0];
  const [selected, setSelected] = useState<string[]>([...business.modules]);

  const chosen = useMemo(
    () => MODULES.filter((module) => selected.includes(module.id)),
    [selected],
  );

  function chooseBusiness(id: (typeof BUSINESSES)[number]["id"]) {
    const next = BUSINESSES.find((item) => item.id === id) ?? BUSINESSES[0];
    setBusinessId(next.id);
    setSelected([...next.modules]);
  }

  function toggleModule(id: string) {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <div>
      <div className="mb-8 max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Build your system</p>
        <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-gray-900 dark:text-white md:text-5xl">
          Select the suite that matches the organisation
        </h2>
        <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400">
          Start from retail solutions, business automation, the pharmacy management suite, or the warehouse management suite, then add or remove products.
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
              onClick={() => chooseBusiness(item.id)}
              className={`inline-flex items-center gap-2 border px-4 py-2.5 text-sm ${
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

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-3 sm:grid-cols-2">
          {MODULES.map((module) => {
            const Icon = module.icon;
            const on = selected.includes(module.id);
            return (
              <button
                key={module.id}
                type="button"
                onClick={() => toggleModule(module.id)}
                className={`border p-4 text-left transition-colors ${
                  on
                    ? "border-[#0e5e7f] bg-[#A4C8FF]/45 dark:border-cyan-300 dark:bg-[#0f0f0f]"
                    : "border-slate-200 bg-white dark:border-gray-800 dark:bg-[#0f0f0f]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-7 w-7 text-[#0e5e7f] dark:text-cyan-300" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-500">
                    {on ? "Included" : "Add"}
                  </span>
                </div>
                <p className="mt-4 text-sm font-semibold text-gray-900 dark:text-white">{module.label}</p>
                <p className="mt-1 text-xs leading-5 text-gray-600 dark:text-gray-400">{module.detail}</p>
              </button>
            );
          })}
        </div>

        <div className="border border-slate-200 bg-[#06181E] p-6 text-white dark:border-gray-800">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Recommended modules</p>
          <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-3xl">{business.label}</h3>
          <p className="mt-3 text-sm leading-6 text-white/70">
            {chosen.length} selected products for this operating model.
          </p>
          <ol className="mt-6 space-y-3">
            {chosen.map((module, index) => (
              <li key={module.id} className="flex items-center gap-3 border-t border-white/10 pt-3 text-sm">
                <span className="text-cyan-300">{String(index + 1).padStart(2, "0")}</span>
                {module.label}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

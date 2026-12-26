"use client";

import { useState } from "react";
import {
  IconConsult,
  IconCrm,
  IconDelivery,
  IconErp,
  IconInvoice,
  IconPayroll,
  IconPos,
  IconWarehouse,
} from "@/components/home/icons";
import { LANDING_PRODUCTS } from "@/lib/content";

const PRODUCT_ICONS = {
  erp: IconErp,
  pos: IconPos,
  invoice: IconInvoice,
  warehouse: IconWarehouse,
  crm: IconCrm,
  delivery: IconDelivery,
  payroll: IconPayroll,
  consult: IconConsult,
} as const;

const MOCKUPS = {
  erp: {
    kicker: "ERP-LEDGER-01",
    status: "Books balanced",
    stats: [
      ["Outlets", "12"],
      ["Open POs", "18"],
      ["Stock value", "₹42.6L"],
    ],
    lines: ["HO stock ledger synced", "Purchase GRN-220 posted", "Role: Branch manager"],
  },
  pos: {
    kicker: "POS-COUNTER-04",
    status: "Offline sync ready",
    stats: [
      ["Today's bills", "318"],
      ["Avg checkout", "14 sec"],
      ["UPI split", "78%"],
    ],
    lines: ["INV-2026-8841 issued", "CGST + SGST posted", "WhatsApp e-bill sent"],
  },
  invoice: {
    kicker: "INV-IRP-19",
    status: "IRP accepted",
    stats: [
      ["E-invoices", "146"],
      ["E-way bills", "39"],
      ["Due reminders", "11"],
    ],
    lines: ["IRN generated", "Credit note CN-18", "Payment link sent"],
  },
  warehouse: {
    kicker: "WMS-DOCK-02",
    status: "Pick wave open",
    stats: [
      ["Bins", "1,240"],
      ["Open GRNs", "7"],
      ["FEFO picks", "54"],
    ],
    lines: ["Batch B-441 allocated", "Quarantine bin Q-03", "Dispatch TRF-091"],
  },
  crm: {
    kicker: "CRM-PIPE-07",
    status: "Follow-up due",
    stats: [
      ["Open quotes", "23"],
      ["Repeat orders", "61"],
      ["WhatsApp threads", "18"],
    ],
    lines: ["Quote QT-882 sent", "Kaveri Mart reorder", "Owner: outlet CRM"],
  },
  delivery: {
    kicker: "DLV-RIDER-12",
    status: "COD open",
    stats: [
      ["Live riders", "9"],
      ["Stops left", "14"],
      ["COD pending", "₹18,400"],
    ],
    lines: ["DLV-441 out for delivery", "Proof photo pending", "Cash close at 9 pm"],
  },
  payroll: {
    kicker: "HR-PAY-03",
    status: "March cycle",
    stats: [
      ["Headcount", "186"],
      ["Present today", "171"],
      ["PF posted", "Yes"],
    ],
    lines: ["Shift B closed", "ESIC file ready", "Ledger JV-309"],
  },
  consult: {
    kicker: "CLINIC-04",
    status: "Queue live",
    stats: [
      ["Waiting", "6"],
      ["In consult", "2"],
      ["Rx to pharmacy", "11"],
    ],
    lines: ["Token C-18 called", "Rx routed to POS", "ABDM ID linked"],
  },
} as const;

export function ProductExplorer() {
  const [activeId, setActiveId] = useState<(typeof LANDING_PRODUCTS)[number]["id"]>("pos");
  const active = LANDING_PRODUCTS.find((item) => item.id === activeId) ?? LANDING_PRODUCTS[1];
  const mockup = MOCKUPS[active.id];
  const ActiveIcon = PRODUCT_ICONS[active.id];

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="grid gap-3 sm:grid-cols-2">
        {LANDING_PRODUCTS.map((product) => {
          const Icon = PRODUCT_ICONS[product.id];
          const selected = product.id === active.id;
          return (
            <button
              key={product.id}
              type="button"
              onClick={() => setActiveId(product.id)}
              aria-pressed={selected}
              className={`theme-card border p-4 text-left ${
                selected
                  ? "border-[#0e5e7f] bg-[#06181E] text-white dark:border-cyan-300"
                  : "border-slate-200 bg-white text-gray-900 dark:border-gray-800 dark:bg-[#0f0f0f] dark:text-white"
              }`}
            >
              <Icon className={`h-8 w-8 ${selected ? "text-cyan-300" : "text-[#0e5e7f] dark:text-cyan-300"}`} />
              <p className="mt-3 text-base font-semibold">{product.title}</p>
              <p className={`mt-1 text-xs leading-5 ${selected ? "text-white/70" : "text-gray-500 dark:text-gray-400"}`}>{product.summary}</p>
            </button>
          );
        })}
      </div>

      <div className="border border-slate-200 bg-[#0a1922] text-white dark:border-gray-800">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <ActiveIcon className="h-7 w-7 text-cyan-300" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">{mockup.kicker}</p>
              <p className="text-sm font-semibold">{active.title}</p>
            </div>
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-300">{mockup.status}</p>
        </div>
        <div className="grid grid-cols-3 gap-px bg-white/10">
          {mockup.stats.map(([label, value]) => (
            <div key={label} className="bg-[#0a1922] px-4 py-4">
              <p className="text-[11px] uppercase tracking-[0.14em] text-white/50">{label}</p>
              <p className="mt-2 text-xl font-semibold">{value}</p>
            </div>
          ))}
        </div>
        <div className="space-y-3 px-5 py-5">
          <p className="text-sm leading-7 text-white/75">{active.summary}</p>
          <ul className="grid gap-2 sm:grid-cols-3">
            {active.points.map((point) => (
              <li key={point} className="border border-white/10 px-3 py-2 text-xs text-white/80">
                {point}
              </li>
            ))}
          </ul>
          {mockup.lines.map((line) => (
            <p key={line} className="border-t border-white/10 pt-3 text-sm text-white/80">
              {line}
            </p>
          ))}
          <p className="pt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-300">{active.badge}</p>
        </div>
      </div>
    </div>
  );
}

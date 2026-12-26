"use client";

import { useState } from "react";
import { IconDelivery, IconPos, IconRetail, IconWarehouse } from "./icons";

const WORKFLOWS = [
  {
    id: "billing",
    label: "Billing",
    icon: IconPos,
    without: "Barcode checkout slows down, invoices are rebuilt later, and GST filing depends on manual exports.",
    withProduct: "Offline-first POS billing, GST-ready invoices, and automatic sync when the counter is back online.",
    outcome: "Faster queues and cleaner tax records",
  },
  {
    id: "inventory",
    label: "Inventory",
    icon: IconWarehouse,
    without: "Stock counts live in notebooks. Expiry, batch, and transfers are discovered after a loss has already happened.",
    withProduct: "Batch, serial, and FEFO tracking with live stock across stores, backrooms, and warehouses.",
    outcome: "Fewer write-offs and accurate replenishment",
  },
  {
    id: "outlets",
    label: "Multi-outlet",
    icon: IconRetail,
    without: "Each branch keeps its own price list. Head office waits for end-of-day files to understand performance.",
    withProduct: "Central price lists, inter-branch transfers, outlet-scoped access, and consolidated reporting.",
    outcome: "One view of every outlet",
  },
  {
    id: "warehouse",
    label: "Warehouse",
    icon: IconWarehouse,
    without: "Putaway, QC, picking, and dispatch are coordinated through calls. Audit trails are incomplete.",
    withProduct: "Bin-level tracking, GRNs, pick-pack-ship workflows, and role-based warehouse operations.",
    outcome: "Controlled high-volume fulfilment",
  },
  {
    id: "delivery",
    label: "Delivery",
    icon: IconDelivery,
    without: "Dispatch is assigned manually. COD collection and proof of delivery are reconciled after the shift.",
    withProduct: "Live rider tracking, proof of delivery, and automatic COD reconciliation against the order.",
    outcome: "Closed-loop last-mile operations",
  },
] as const;

export function DifferenceViewer() {
  const [activeId, setActiveId] = useState<(typeof WORKFLOWS)[number]["id"]>("billing");
  const active = WORKFLOWS.find((item) => item.id === activeId) ?? WORKFLOWS[0];
  const Icon = active.icon;

  return (
    <div className="mt-16">
      <div className="mb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">Interactive difference</p>
        <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-2 text-4xl text-white md:text-5xl">Choose a workflow. See the change.</h2>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {WORKFLOWS.map((workflow) => {
          const TabIcon = workflow.icon;
          const selected = workflow.id === active.id;
          return (
            <button
              key={workflow.id}
              type="button"
              onClick={() => setActiveId(workflow.id)}
              className={`inline-flex items-center gap-2 border px-4 py-2.5 text-sm transition-colors ${
                selected
                  ? "border-white bg-white text-[#0a1922]"
                  : "border-white/25 text-white hover:border-white/60"
              }`}
            >
              <TabIcon className="h-5 w-5" />
              {workflow.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-px bg-white/15 md:grid-cols-2">
          <div className="bg-[#12343f] p-6 md:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">Without a connected system</p>
            <p className="mt-4 text-base leading-7 text-white/80">{active.without}</p>
          </div>
          <div className="bg-white p-6 text-[#0a1922] dark:bg-[#0f0f0f] dark:text-white md:p-8">
            <div className="flex items-center gap-3">
              <Icon className="h-7 w-7 text-[#0e5e7f] dark:text-cyan-300" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">With Fluxworks</p>
            </div>
            <p className="mt-4 text-base leading-7 text-[#2d3748] dark:text-gray-300">{active.withProduct}</p>
          <p className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-6 text-2xl">{active.outcome}</p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";

const DOCUMENTS = [
  {
    id: "INV-1842",
    type: "GST invoice",
    party: "Counter 03 · Indiranagar",
    amount: "₹12,480",
    stock: "12 SKUs deducted from outlet stock",
    ledger: "Sales and output GST posted to the branch ledger",
    next: "Payment marked received. Repeat-order flag sent to CRM.",
  },
  {
    id: "GRN-220",
    type: "Goods receipt",
    party: "Warehouse A · Dock 2",
    amount: "48 cartons",
    stock: "Batch and expiry captured at bin A-14",
    ledger: "Purchase accrual posted against the supplier",
    next: "QC hold released for FEFO allocation.",
  },
  {
    id: "TRF-091",
    type: "Inter-branch transfer",
    party: "HO → Branch 07",
    amount: "16 lines",
    stock: "In-transit quantity reserved until receipt",
    ledger: "No sale posted. Stock moved between locations.",
    next: "Outlet-scoped access limits who can receive the transfer.",
  },
  {
    id: "DLV-441",
    type: "Delivery close",
    party: "Rider 12 · COD",
    amount: "₹2,160",
    stock: "Dark-store reservation released after handoff",
    ledger: "COD cash matched to the original invoice",
    next: "Proof of delivery stored with the order.",
  },
] as const;

export function OperationsBoard() {
  const [activeId, setActiveId] = useState<(typeof DOCUMENTS)[number]["id"]>("INV-1842");
  const active = DOCUMENTS.find((item) => item.id === activeId) ?? DOCUMENTS[0];

  return (
    <div>
      <div className="mb-8 max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">ERP operations</p>
        <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-white md:text-5xl">Document control across stock, tax, and cash</h2>
        <p className="mt-4 text-sm leading-7 text-white/70">
          Select a GST invoice, goods receipt, inter-branch transfer, or delivery close to review how stock, ledger, and the next control are recorded.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="border border-white/10">
          {DOCUMENTS.map((doc) => {
            const selected = doc.id === active.id;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => setActiveId(doc.id)}
                className={`flex w-full items-center justify-between border-b border-white/10 px-5 py-4 text-left last:border-b-0 ${
                  selected ? "bg-white text-[#0a1922]" : "text-white hover:bg-white/5"
                }`}
              >
                <span>
                  <span className="block text-sm font-semibold">{doc.id}</span>
                  <span className={`mt-1 block text-xs ${selected ? "text-[#0a1922]/70" : "text-white/55"}`}>
                    {doc.type} · {doc.party}
                  </span>
                </span>
                <span className="text-sm font-semibold">{doc.amount}</span>
              </button>
            );
          })}
        </div>

        <div className="border border-white/10 bg-white p-6 text-[#0a1922] dark:bg-[#0f0f0f] dark:text-white">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">{active.type}</p>
            <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-2 text-3xl">{active.id}</h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{active.party}</p>
            <dl className="mt-6 space-y-4">
              {[
                ["Stock", active.stock],
                ["Ledger", active.ledger],
                ["Next control", active.next],
              ].map(([label, value]) => (
                <div key={label} className="border-t border-slate-200 pt-4 dark:border-gray-800">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-500">{label}</dt>
                  <dd className="mt-1 text-sm leading-6">{value}</dd>
                </div>
              ))}
            </dl>
        </div>
      </div>
    </div>
  );
}

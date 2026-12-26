"use client";

import { useState } from "react";

const DISCONNECTED_TOOLS = [
  {
    name: "Standalone POS billing",
    lag: "Checkout, tax, and stock posting are completed in separate steps, which delays close and GST preparation.",
  },
  {
    name: "Spreadsheet inventory",
    lag: "Outlet and warehouse quantities are confirmed from files, so head office cannot rely on live availability.",
  },
  {
    name: "Separate GST working files",
    lag: "Invoices, credit notes, and payment status are rebuilt after billing for statutory filing.",
  },
  {
    name: "Unlinked sales follow-up",
    lag: "Quotations, repeat orders, and customer history sit outside the billing and inventory record.",
  },
  {
    name: "Manual warehouse confirmation",
    lag: "Putaway, picking, and dispatch are confirmed outside the stock ledger, which weakens the audit trail.",
  },
  {
    name: "Disconnected delivery tracking",
    lag: "Rider status, proof of delivery, and COD collection are reconciled after the shift.",
  },
  {
    name: "Separate attendance and payroll",
    lag: "Shifts and statutory payroll are posted to finance after attendance is compiled by hand.",
  },
] as const;

const CONNECTED_OUTCOMES = [
  "POS billing, GST invoicing, and outlet stock post from the same transaction.",
  "Head office reviews outlet quantities, central prices, and inter-branch transfers in one view.",
  "Warehouse receipts, bin allocation, and dispatch follow the same stock ledger.",
  "Delivery proof and COD collection reconcile against the original order.",
  "Attendance and statutory payroll post directly to the books.",
] as const;

export function FrictionWidget() {
  const [withoutProduct, setWithoutProduct] = useState(true);

  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div>
        <p className="home-kicker text-[#0e5e7f] dark:text-cyan-300">Without a connected system</p>
        <h2 className="home-display mt-3 text-4xl text-gray-900 dark:text-white md:text-5xl">
          The cost of running operations in separate tools
        </h2>
        <p className="mt-4 max-w-md text-sm leading-7 text-gray-600 dark:text-gray-400">
          Many retail, pharmacy, distribution, and warehouse organisations still manage billing, inventory, GST, fulfilment, and payroll in unlinked systems. The result is repeated data entry, delayed reporting, and limited control across outlets.
        </p>
        <div className="mt-8 inline-grid grid-cols-2 border border-slate-300 dark:border-gray-700">
          <button
            type="button"
            onClick={() => setWithoutProduct(true)}
            className={`px-5 py-3 text-sm font-semibold ${
              withoutProduct ? "bg-[#0a1922] text-white" : "text-gray-700 dark:text-gray-300"
            }`}
          >
            Without Fluxworks
          </button>
          <button
            type="button"
            onClick={() => setWithoutProduct(false)}
            className={`px-5 py-3 text-sm font-semibold ${
              withoutProduct ? "text-gray-700 dark:text-gray-300" : "bg-[#0a1922] text-white"
            }`}
          >
            With Fluxworks
          </button>
        </div>
      </div>

      <div className="border border-slate-200 dark:border-gray-800">
        {withoutProduct
          ? DISCONNECTED_TOOLS.map((tool, index) => (
              <div
                key={tool.name}
                className="grid gap-2 border-b border-slate-200 px-5 py-4 last:border-b-0 dark:border-gray-800 md:grid-cols-[220px_1fr]"
              >
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  {String(index + 1).padStart(2, "0")} {tool.name}
                </p>
                <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">{tool.lag}</p>
              </div>
            ))
          : CONNECTED_OUTCOMES.map((line, index) => (
              <div
                key={line}
                className="grid gap-2 border-b border-slate-200 px-5 py-4 last:border-b-0 dark:border-gray-800 md:grid-cols-[48px_1fr]"
              >
                <p className="text-sm font-semibold text-[#0e5e7f] dark:text-cyan-300">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="text-sm leading-6 text-gray-700 dark:text-gray-300">{line}</p>
              </div>
            ))}
      </div>
    </div>
  );
}

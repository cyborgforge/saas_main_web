"use client";

import { useState } from "react";

const TOOLS = [
  { name: "Counter billing sheet", lag: "Queues stall when the sheet and the stock file disagree." },
  { name: "Branch stock notebook", lag: "Head office waits for a call before promising availability." },
  { name: "GST working file", lag: "Invoices are rebuilt after close, then checked again for filing." },
  { name: "WhatsApp order thread", lag: "Repeat orders and quotations live outside purchase history." },
  { name: "Warehouse pick list", lag: "Putaway and dispatch are confirmed by walking the aisle." },
  { name: "Rider cash book", lag: "COD and proof of delivery are matched after the shift ends." },
  { name: "Payroll attendance register", lag: "Shifts and statutory payroll are posted by hand to the ledger." },
] as const;

export function FrictionWidget() {
  const [withoutProduct, setWithoutProduct] = useState(true);

  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div>
        <p className="home-kicker text-[#0e5e7f] dark:text-cyan-300">Imagine the day without it</p>
        <h2 className="home-display mt-3 text-4xl text-gray-900 dark:text-white md:text-5xl">
          Disconnected tools create the lag.
        </h2>
        <p className="mt-4 max-w-md text-sm leading-7 text-gray-600 dark:text-gray-400">
          Toggle the operating day. Without Fluxworks, billing, stock, GST, warehouse, delivery, and payroll stay in separate places.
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
            ? TOOLS.map((tool, index) => (
                <div
                  key={tool.name}
                  className="grid gap-2 border-b border-slate-200 px-5 py-4 last:border-b-0 dark:border-gray-800 md:grid-cols-[180px_1fr]"
                >
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {String(index + 1).padStart(2, "0")} {tool.name}
                  </p>
                  <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">{tool.lag}</p>
                </div>
              ))
            : [
                "POS billing, GST invoicing, and stock post together at the counter.",
                "Head office sees outlet quantities, prices, and transfers in one view.",
                "Warehouse pick-pack-ship follows the same stock ledger.",
                "Delivery proof and COD close against the original order.",
                "Attendance and statutory payroll post to the same books.",
              ].map((line, index) => (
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

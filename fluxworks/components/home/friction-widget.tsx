const DISCONNECTED_TOOLS = [
  {
    name: "Billing application",
    lag: "Checkout, tax, and stock posting are completed in separate steps, which delays close and GST preparation.",
  },
  {
    name: "Inventory workbook",
    lag: "Outlet and warehouse quantities are confirmed from files, so head office cannot rely on live availability.",
  },
  {
    name: "GST filing file",
    lag: "Invoices, credit notes, and payment status are rebuilt after billing for statutory filing.",
  },
  {
    name: "CRM follow-up list",
    lag: "Quotations, repeat orders, and customer history sit outside the billing and inventory record.",
  },
  {
    name: "Warehouse worksheet",
    lag: "Putaway, picking, and dispatch are confirmed outside the stock ledger, which weakens the audit trail.",
  },
  {
    name: "Delivery log",
    lag: "Rider status, proof of delivery, and COD collection are reconciled after the shift.",
  },
  {
    name: "Payroll register",
    lag: "Shifts and statutory payroll are posted to finance after attendance is compiled by hand.",
  },
] as const;

export function FrictionWidget() {
  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Imagine operations without Fluxworks</p>
        <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-gray-900 dark:text-white md:text-5xl">
          Separate tools add delay at every handoff
        </h2>
        <p className="mt-4 max-w-md text-sm leading-7 text-gray-600 dark:text-gray-400">
          Retail, pharmacy, distribution, and warehouse teams often keep billing, inventory, GST, fulfilment, CRM, delivery, and payroll in unlinked applications. Each extra file adds re-entry, waiting time, and weaker control.
        </p>
      </div>

      <div className="border border-slate-200 dark:border-gray-800">
        {DISCONNECTED_TOOLS.map((tool, index) => (
          <div
            key={tool.name}
            className="grid gap-2 border-b border-slate-200 px-5 py-4 last:border-b-0 dark:border-gray-800 md:grid-cols-[220px_1fr]"
          >
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              {String(index + 1).padStart(2, "0")} {tool.name}
            </p>
            <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">{tool.lag}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

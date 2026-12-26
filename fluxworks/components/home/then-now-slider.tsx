"use client";

import { useEffect, useRef, useState } from "react";

type ScreenRow = {
  label: string;
  value: string;
};

type CompareScreen = {
  system: string;
  status: string;
  rows: ScreenRow[];
};

type CompareSlide = {
  id: string;
  title: string;
  summary: string;
  thenScreen: CompareScreen;
  nowScreen: CompareScreen;
};

const SLIDES: CompareSlide[] = [
  {
    id: "billing",
    title: "POS billing and GST invoicing",
    summary:
      "Compare counter billing when tax, stock, and payment records are prepared separately, and when they are issued from the same transaction.",
    thenScreen: {
      system: "Standalone billing",
      status: "Close pending",
      rows: [
        { label: "Document", value: "Bill 1842 · Counter 03" },
        { label: "GST invoice", value: "To be prepared after close" },
        { label: "Outlet stock", value: "Update scheduled after reconciliation" },
        { label: "Network loss", value: "Checkout paused until connectivity returns" },
      ],
    },
    nowScreen: {
      system: "Fluxworks POS billing",
      status: "Invoice issued",
      rows: [
        { label: "Document", value: "GST invoice INV-1842" },
        { label: "Tax", value: "CGST and SGST posted with the receipt" },
        { label: "Outlet stock", value: "12 SKUs deducted at billing" },
        { label: "Network loss", value: "Offline-first billing continues, then syncs" },
      ],
    },
  },
  {
    id: "inventory",
    title: "Multi-outlet inventory",
    summary:
      "Compare stock visibility when branch quantities are confirmed by file or call, and when head office reviews live outlet and warehouse balances.",
    thenScreen: {
      system: "Branch stock file",
      status: "Awaiting confirmation",
      rows: [
        { label: "Location", value: "Branch 07 · Indiranagar" },
        { label: "Availability", value: "Last file received yesterday, 21:40" },
        { label: "Head office", value: "Quantity confirmed by telephone" },
        { label: "Transfer", value: "In-transit stock not reserved" },
      ],
    },
    nowScreen: {
      system: "Fluxworks inventory",
      status: "Live balance",
      rows: [
        { label: "Location", value: "Branch 07 · Indiranagar" },
        { label: "Availability", value: "On-hand quantity visible to head office" },
        { label: "Head office", value: "Central price list and outlet stock in one view" },
        { label: "Transfer", value: "TRF-091 reserved until receipt" },
      ],
    },
  },
  {
    id: "warehouse",
    title: "Warehouse fulfilment",
    summary:
      "Compare warehouse control when putaway, picking, and dispatch are confirmed outside the ledger, and when bin-level workflows follow the same stock record.",
    thenScreen: {
      system: "Manual warehouse control",
      status: "Exception open",
      rows: [
        { label: "Receipt", value: "GRN pending against supplier delivery" },
        { label: "Location", value: "Aisle count does not match the pick list" },
        { label: "Batch control", value: "Expiry confirmed by physical check" },
        { label: "Audit trail", value: "Dispatch confirmed after the shift" },
      ],
    },
    nowScreen: {
      system: "Fluxworks warehouse",
      status: "Allocated",
      rows: [
        { label: "Receipt", value: "GRN-220 posted at Dock 2" },
        { label: "Location", value: "Bin A-14 · batch and serial captured" },
        { label: "Batch control", value: "FEFO allocation released after QC" },
        { label: "Audit trail", value: "Pick, pack, and dispatch recorded" },
      ],
    },
  },
  {
    id: "outlets",
    title: "Chain of outlets",
    summary:
      "Compare chain operations when each outlet maintains its own prices and reports, and when head office controls pricing, transfers, and access centrally.",
    thenScreen: {
      system: "Outlet-level files",
      status: "Reports delayed",
      rows: [
        { label: "Pricing", value: "Each branch maintains a local price list" },
        { label: "Reporting", value: "Consolidated P&L prepared from end-of-day files" },
        { label: "Access", value: "Shared logins across counters and stores" },
        { label: "Transfers", value: "Inter-branch movement confirmed by call" },
      ],
    },
    nowScreen: {
      system: "Fluxworks chain control",
      status: "Consolidated",
      rows: [
        { label: "Pricing", value: "Central price lists applied to every outlet" },
        { label: "Reporting", value: "Outlet and chain P&L available to head office" },
        { label: "Access", value: "Role-based access scoped to each outlet" },
        { label: "Transfers", value: "Inter-branch transfers tracked in transit" },
      ],
    },
  },
  {
    id: "delivery",
    title: "Delivery and COD reconciliation",
    summary:
      "Compare last-mile operations when dispatch, proof of delivery, and cash collection are closed after the shift, and when they reconcile against the original order.",
    thenScreen: {
      system: "Manual dispatch",
      status: "Unreconciled",
      rows: [
        { label: "Order", value: "DLV-441 assigned by telephone" },
        { label: "Rider status", value: "Location confirmed on request" },
        { label: "Proof of delivery", value: "Photograph pending" },
        { label: "COD", value: "Cash matched after the shift ends" },
      ],
    },
    nowScreen: {
      system: "Fluxworks Smart Delivery",
      status: "Closed",
      rows: [
        { label: "Order", value: "DLV-441 dispatched from the dark store" },
        { label: "Rider status", value: "Live tracking against the assigned route" },
        { label: "Proof of delivery", value: "Stored with the original order" },
        { label: "COD", value: "₹2,160 reconciled to invoice INV-1842" },
      ],
    },
  },
];

function ComparePanel({
  tone,
  label,
  screen,
}: {
  tone: "then" | "now";
  label: string;
  screen: CompareScreen;
}) {
  const isNow = tone === "now";

  return (
    <article
      className={
        isNow
          ? "flex min-h-[320px] flex-col border border-[#0e5e7f]/20 bg-white text-[#0a1922] dark:border-cyan-300/20 dark:bg-[#0f0f0f] dark:text-white"
          : "flex min-h-[320px] flex-col border border-slate-300 bg-[#f4f6f7] text-[#243038] dark:border-gray-700 dark:bg-[#141414] dark:text-gray-200"
      }
    >
      <div
        className={
          isNow
            ? "flex items-center justify-between border-b border-[#0e5e7f]/15 bg-[#A4C8FF]/45 px-5 py-3 dark:border-white/10 dark:bg-[#10202a]"
            : "flex items-center justify-between border-b border-slate-300 bg-white px-5 py-3 dark:border-gray-700 dark:bg-[#1b1b1b]"
        }
      >
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500 dark:text-gray-400">{label}</p>
          <p className="mt-1 text-sm font-semibold">{screen.system}</p>
        </div>
        <span
          className={
            isNow
              ? "border border-[#0e5e7f]/20 bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0e5e7f] dark:border-cyan-300/30 dark:bg-transparent dark:text-cyan-300"
              : "border border-slate-300 bg-[#f4f6f7] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-600 dark:border-gray-600 dark:bg-transparent dark:text-gray-300"
          }
        >
          {screen.status}
        </span>
      </div>
      <dl className="divide-y divide-slate-200 dark:divide-gray-800">
        {screen.rows.map((row) => (
          <div key={row.label} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[140px_1fr] sm:gap-4">
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-500">{row.label}</dt>
            <dd className="text-sm leading-6">{row.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

export function ThenNowSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const pointerStart = useRef<number | null>(null);
  const slide = SLIDES[index];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  function goTo(next: number) {
    setIndex((next + SLIDES.length) % SLIDES.length);
    setPaused(true);
  }

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
    >
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">With and without the product</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-white md:text-5xl">
            Then and Now
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/75">
            Without a connected system, bill entry is duplicated, expiry dates are missed, rider cash is collected blind, and GST close becomes a month-end reconstruction. With Fluxworks, counter scans, warehouse receipts, and COD delivery post to one GST-compliant ledger.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            className="border border-white/30 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            className="border border-white bg-white px-4 py-2 text-sm font-semibold text-[#0a1922] hover:bg-cyan-50"
          >
            Next
          </button>
        </div>
      </div>

      <div
        className="overflow-hidden border border-white/15 bg-[#0a1922]"
        onPointerDown={(event) => {
          pointerStart.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (pointerStart.current == null) return;
          const delta = event.clientX - pointerStart.current;
          pointerStart.current = null;
          if (Math.abs(delta) < 40) return;
          goTo(delta < 0 ? index + 1 : index - 1);
        }}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 md:px-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-200">
              {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-white md:text-xl">{slide.title}</h3>
          </div>
          <p className="hidden max-w-md text-right text-sm leading-6 text-white/65 lg:block">{slide.summary}</p>
        </div>

        <div className="grid gap-px bg-white/10 md:grid-cols-2">
          <ComparePanel tone="then" label="Then" screen={slide.thenScreen} />
          <ComparePanel tone="now" label="Now" screen={slide.nowScreen} />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm leading-6 text-white/70 lg:hidden">{slide.summary}</p>
        <div className="flex items-center gap-2" role="tablist" aria-label="Then and Now slides">
          {SLIDES.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={itemIndex === index}
              aria-label={item.title}
              onClick={() => goTo(itemIndex)}
              className={`h-1.5 ${itemIndex === index ? "w-10 bg-white" : "w-6 bg-white/35"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

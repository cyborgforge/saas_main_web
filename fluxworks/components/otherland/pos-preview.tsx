"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { IconCheck, IconPos } from "@/components/home/icons";

const POINTS = [
  "Sub-2-second barcode and UPI QR checkout",
  "Zero downtime on store Wi-Fi drops",
  "Instant loyalty and WhatsApp e-bill",
] as const;

const CATALOG = [
  { sku: "ATTA-10", name: "Aashirvaad Atta 10kg", price: 485 },
  { sku: "DAL-1", name: "Toor Dal 1kg", price: 168 },
  { sku: "OIL-1", name: "Sunflower Oil 1L", price: 142 },
  { sku: "RICE-5", name: "Sona Masoori 5kg", price: 390 },
] as const;

export function PosPreview({ embedded = false }: { embedded?: boolean }) {
  const [count, setCount] = useState(1);
  const [paused, setPaused] = useState(false);
  const [scanKey, setScanKey] = useState(0);
  const reduceMotion = useReducedMotion();
  const lines = CATALOG.slice(0, count);
  const subtotal = useMemo(() => lines.reduce((sum, item) => sum + item.price, 0), [lines]);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;
  const nextItem = CATALOG[count >= CATALOG.length ? 0 : count];

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setCount((current) => (current >= CATALOG.length ? 1 : current + 1));
      setScanKey((current) => current + 1);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion]);

  function scanNext() {
    setPaused(true);
    setCount((current) => (current >= CATALOG.length ? 1 : current + 1));
    setScanKey((current) => current + 1);
  }

  return (
    <div className={embedded ? "" : "grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]"}>
      {embedded ? null : (
        <div>
          <p className="text-sm font-medium text-[#0e5e7f] dark:text-cyan-300">
            Offline-first counter
          </p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 text-4xl tracking-[-0.035em] text-gray-900 dark:text-white md:text-5xl">
            POS billing app
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-gray-600 dark:text-gray-400">
            Fast barcode checkout with offline-first billing that syncs automatically once back online.
          </p>
          <ul className="mt-6 space-y-3">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-gray-800 dark:text-gray-200">
                <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0e5e7f] dark:text-cyan-300" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div
        className="border border-slate-200 bg-[#0a1922] text-white dark:border-gray-800"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className={`flex items-center justify-between border-b border-white/10 px-5 ${embedded ? "py-3" : "py-4"}`}>
          <div className="flex items-center gap-3">
            <IconPos className="h-7 w-7 text-cyan-300" />
            <div>
              <p className="text-sm font-medium text-white/55">POS-COUNTER-04</p>
              <p className="text-sm font-semibold">Offline sync ready</p>
            </div>
          </div>
          <p className="text-sm font-medium text-cyan-300">GSTIN verified</p>
        </div>
        {embedded ? null : (
          <div className="grid grid-cols-3 gap-px bg-white/10">
            {[
              ["Today's bills", "318"],
              ["Avg checkout", "14 sec"],
              ["UPI + card split", "78%"],
            ].map(([label, value]) => (
              <div key={label} className="bg-[#0a1922] px-4 py-4">
                <p className="text-xs text-white/50">{label}</p>
                <p className="mt-2 text-xl font-semibold">{value}</p>
              </div>
            ))}
          </div>
        )}
        <div className={`relative overflow-hidden border-b border-white/10 px-5 ${embedded ? "py-3" : "py-4"}`}>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-white/50">Scanner</p>
              <p className="mt-1 text-sm text-white/80">{nextItem.name}</p>
            </div>
            <svg className="h-10 w-28 text-white/70" viewBox="0 0 112 40" aria-hidden="true">
              <path d="M4 4h4v32H4zM12 4h2v32h-2zM18 4h6v32h-6zM28 4h2v32h-2zM34 4h8v32h-8zM46 4h3v32h-3zM53 4h7v32h-7zM64 4h2v32h-2zM70 4h5v32h-5zM79 4h3v32h-3zM86 4h8v32h-8zM98 4h2v32h-2zM104 4h4v32h-4z" fill="currentColor" />
            </svg>
          </div>
          <span
            key={scanKey}
            className="animate-home-scan-beam pointer-events-none absolute inset-x-0 top-0 h-8 bg-[linear-gradient(180deg,transparent,rgba(103,232,249,0.45),transparent)] motion-reduce:hidden"
          />
        </div>
        <div className={`px-5 ${embedded ? "py-4" : "py-5"}`}>
          <ul className="space-y-2">
            {lines.map((item, index) => (
              <li
                key={item.sku}
                className={`flex items-center justify-between gap-4 text-sm text-white/80 ${
                  index === lines.length - 1 ? "animate-home-fade-swap" : ""
                }`}
              >
                <span>
                  {item.name}
                  <span className="ml-2 text-xs text-white/40">{item.sku}</span>
                </span>
                <span>₹{item.price.toLocaleString("en-IN")}</span>
              </li>
            ))}
          </ul>
          <p className={`text-sm leading-7 text-white/75 ${embedded ? "mt-3" : "mt-4"}`}>
            {`Invoice #INV-2026-8841 · ${lines.length === 1 ? "1 item" : `${lines.length} items`}. CGST 2.5% + SGST 2.5% auto-posted to the central ledger.`}
          </p>
          <div className={`flex items-end justify-between gap-4 ${embedded ? "mt-3" : "mt-4"}`}>
            <div>
              <p className="text-xs text-white/50">GST ₹{tax.toLocaleString("en-IN")}</p>
              <p className={`mt-1 font-semibold ${embedded ? "text-2xl" : "text-3xl"}`}>₹{total.toLocaleString("en-IN")}</p>
            </div>
            <button
              type="button"
              onClick={scanNext}
              className="border border-white/25 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
            >
              Scan next item
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

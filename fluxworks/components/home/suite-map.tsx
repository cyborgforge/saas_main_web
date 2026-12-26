"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  IconCrm,
  IconDelivery,
  IconErp,
  IconInvoice,
  IconPayroll,
  IconPos,
  IconWarehouse,
} from "./icons";

const APPS = [
  {
    id: "erp",
    label: "ERP",
    icon: IconErp,
    place: "md:left-1/2 md:top-0 md:-translate-x-1/2",
    detail: "Accounting, purchasing, and multi-location stock.",
  },
  {
    id: "pos",
    label: "POS billing",
    icon: IconPos,
    place: "md:left-0 md:top-[22%]",
    detail: "Counter checkout for single stores and outlet chains.",
  },
  {
    id: "invoice",
    label: "Invoicing",
    icon: IconInvoice,
    place: "md:right-0 md:top-[22%]",
    detail: "Invoices, notes, and payment tracking.",
  },
  {
    id: "warehouse",
    label: "Warehouse",
    icon: IconWarehouse,
    place: "md:left-0 md:bottom-[18%]",
    detail: "Receiving, bins, and dispatch across sites.",
  },
  {
    id: "crm",
    label: "CRM",
    icon: IconCrm,
    place: "md:right-0 md:bottom-[18%]",
    detail: "Leads, quotations, and repeat orders.",
  },
  {
    id: "delivery",
    label: "Delivery",
    icon: IconDelivery,
    place: "md:left-[18%] md:bottom-0",
    detail: "Dispatch, rider tracking, and COD close.",
  },
  {
    id: "payroll",
    label: "Payroll",
    icon: IconPayroll,
    place: "md:right-[18%] md:bottom-0",
    detail: "Attendance, shifts, and payroll posting.",
  },
] as const;

type AppId = (typeof APPS)[number]["id"];

export function SuiteMap() {
  const [activeId, setActiveId] = useState<AppId>("pos");
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const active = APPS.find((app) => app.id === activeId) ?? APPS[1];
  const ActiveIcon = active.icon;

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveId((current) => {
        const index = APPS.findIndex((app) => app.id === current);
        return APPS[(index + 1) % APPS.length].id;
      });
    }, 2800);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion]);

  function choose(id: AppId) {
    setActiveId(id);
    setPaused(true);
  }

  return (
    <div
      className="border border-white/15 bg-[#0a1922]/50 p-4 backdrop-blur-md md:p-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">Featured apps</p>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-200">{active.label}</p>
      </div>

      <div className="relative hidden min-h-[340px] md:block">
        <svg viewBox="0 0 420 340" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M210 42 V128" className={activeId === "erp" ? "fill-none stroke-[#a4c8ff] stroke-[2.2] [stroke-dasharray:7_9] animate-home-suite-flow motion-reduce:animate-none" : "fill-none stroke-[rgba(164,200,255,0.22)] stroke-[1.6]"} />
          <path d="M78 96 C120 96 150 140 176 158" className={activeId === "pos" ? "fill-none stroke-[#a4c8ff] stroke-[2.2] [stroke-dasharray:7_9] animate-home-suite-flow motion-reduce:animate-none" : "fill-none stroke-[rgba(164,200,255,0.22)] stroke-[1.6]"} />
          <path d="M342 96 C300 96 270 140 244 158" className={activeId === "invoice" ? "fill-none stroke-[#a4c8ff] stroke-[2.2] [stroke-dasharray:7_9] animate-home-suite-flow motion-reduce:animate-none" : "fill-none stroke-[rgba(164,200,255,0.22)] stroke-[1.6]"} />
          <path d="M78 230 C120 230 150 196 176 178" className={activeId === "warehouse" ? "fill-none stroke-[#a4c8ff] stroke-[2.2] [stroke-dasharray:7_9] animate-home-suite-flow motion-reduce:animate-none" : "fill-none stroke-[rgba(164,200,255,0.22)] stroke-[1.6]"} />
          <path d="M342 230 C300 230 270 196 244 178" className={activeId === "crm" ? "fill-none stroke-[#a4c8ff] stroke-[2.2] [stroke-dasharray:7_9] animate-home-suite-flow motion-reduce:animate-none" : "fill-none stroke-[rgba(164,200,255,0.22)] stroke-[1.6]"} />
          <path d="M128 312 C150 280 176 230 196 196" className={activeId === "delivery" ? "fill-none stroke-[#a4c8ff] stroke-[2.2] [stroke-dasharray:7_9] animate-home-suite-flow motion-reduce:animate-none" : "fill-none stroke-[rgba(164,200,255,0.22)] stroke-[1.6]"} />
          <path d="M292 312 C270 280 244 230 224 196" className={activeId === "payroll" ? "fill-none stroke-[#a4c8ff] stroke-[2.2] [stroke-dasharray:7_9] animate-home-suite-flow motion-reduce:animate-none" : "fill-none stroke-[rgba(164,200,255,0.22)] stroke-[1.6]"} />
        </svg>

        <div className="absolute top-1/2 left-1/2 z-10 flex h-[92px] w-[92px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center border border-[#A4C8FF]/50 bg-[#06181E] text-center">
          <span className="animate-home-pulse-ring pointer-events-none absolute inset-0 border border-[#A4C8FF]/40 motion-reduce:hidden" />
          <span className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] text-lg text-white">Fluxworks</span>
          <span className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#A4C8FF]">Platform</span>
        </div>

        {APPS.map((app) => {
          const Icon = app.icon;
          const selected = app.id === activeId;
          return (
            <button
              key={app.id}
              type="button"
              onClick={() => choose(app.id)}
              className={`absolute z-20 flex w-[118px] items-center gap-2 border px-3 py-2.5 text-left transition-colors ${app.place} ${
                selected
                  ? "border-white bg-white text-[#0a1922]"
                  : "border-white/20 bg-[#0f2430] text-white hover:border-white/50"
              }`}
            >
              <Icon className="h-6 w-6 shrink-0" />
              <span className="text-[11px] font-semibold leading-4">{app.label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-2 md:hidden">
        {APPS.map((app) => {
          const Icon = app.icon;
          const selected = app.id === activeId;
          return (
            <button
              key={app.id}
              type="button"
              onClick={() => choose(app.id)}
              className={`flex items-center gap-2 border px-3 py-3 text-left ${
                selected ? "border-white bg-white text-[#0a1922]" : "border-white/20 text-white"
              }`}
            >
              <Icon className="h-6 w-6 shrink-0" />
              <span className="text-xs font-semibold">{app.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 border border-white/10 bg-white/5 p-4">
        <div key={active.id} className="animate-home-fade-swap flex items-start gap-3">
          <ActiveIcon className="mt-0.5 h-7 w-7 shrink-0 text-[#A4C8FF]" />
          <div>
            <p className="text-sm font-semibold text-white">{active.label}</p>
            <p className="mt-1 text-sm leading-6 text-white/75">{active.detail}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

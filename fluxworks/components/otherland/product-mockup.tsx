"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { LANDING_PRODUCTS } from "@/lib/content";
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
import { PosPreview } from "./pos-preview";

type ProductId = (typeof LANDING_PRODUCTS)[number]["id"];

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

function usePausedCycle(length: number, intervalMs: number) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs, length, paused, reduceMotion]);

  function advance() {
    setPaused(true);
    setIndex((current) => (current + 1) % length);
  }

  return { index, setIndex, paused, setPaused, advance, reduceMotion };
}

function MockupShell({
  productId,
  kicker,
  status,
  children,
  onHover,
}: {
  productId: ProductId;
  kicker: string;
  status: string;
  children: ReactNode;
  onHover: (paused: boolean) => void;
}) {
  const Icon = PRODUCT_ICONS[productId];
  const product = LANDING_PRODUCTS.find((item) => item.id === productId) ?? LANDING_PRODUCTS[0];

  return (
    <div
      className="border border-white/10 bg-[#0a1922] text-white"
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
        <div className="flex items-center gap-3">
          <Icon className="h-7 w-7 text-cyan-300" />
          <div>
            <p className="text-sm font-medium text-white/55">{kicker}</p>
            <p className="text-sm font-semibold">{product.title}</p>
          </div>
        </div>
        <p className="text-sm font-medium text-cyan-300">{status}</p>
      </div>
      {children}
    </div>
  );
}

function ActionButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="shrink-0 border border-white/25 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
    >
      {label}
    </button>
  );
}

function ErpMockup() {
  const rows = [
    { id: "sale", label: "Counter sale posted", cash: "₹2.48L", stock: "₹42.5L", gst: "₹1.12L" },
    { id: "purchase", label: "Purchase receipt posted", cash: "₹2.31L", stock: "₹42.9L", gst: "₹1.08L" },
    { id: "transfer", label: "Stock moved to Branch 07", cash: "₹2.31L", stock: "₹42.6L", gst: "₹1.08L" },
  ] as const;
  const { index, setIndex, setPaused, advance } = usePausedCycle(rows.length, 2800);
  const active = rows[index];

  return (
    <MockupShell productId="erp" kicker="ERP-LEDGER-01" status="Books balanced" onHover={setPaused}>
      <div className="grid grid-cols-3 gap-px bg-white/10">
        {[
          ["Cash", active.cash],
          ["Stock", active.stock],
          ["GST due", active.gst],
        ].map(([label, value]) => (
          <div key={label} className="bg-[#0a1922] px-4 py-3">
            <p className="text-xs text-white/50">{label}</p>
            <p key={value} className="animate-home-fade-swap mt-1 text-lg font-semibold">
              {value}
            </p>
          </div>
        ))}
      </div>
      <div className="space-y-2 px-5 py-4">
        {rows.map((row, rowIndex) => (
          <button
            key={row.id}
            type="button"
            onClick={() => {
              setPaused(true);
              setIndex(rowIndex);
            }}
            className={`flex w-full items-center justify-between border px-3 py-2 text-left text-sm ${
              rowIndex === index ? "border-cyan-300 bg-white/10" : "border-white/10 text-white/70"
            }`}
          >
            <span>{row.label}</span>
            <span className="text-xs text-cyan-200">{rowIndex === index ? "Live" : "Posted"}</span>
          </button>
        ))}
        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/70">Each posting updates cash, stock, and GST together.</p>
          <ActionButton label="Post next entry" onClick={advance} />
        </div>
      </div>
    </MockupShell>
  );
}

function InvoiceMockup() {
  const steps = [
    { id: "draft", label: "Draft GST invoice", detail: "Kaveri Mart · ₹12,480", status: "Draft ready" },
    { id: "irn", label: "IRN generated", detail: "IRN 8f2a…c19 accepted by IRP", status: "IRP accepted" },
    { id: "eway", label: "E-way bill issued", detail: "Vehicle TN-09-AB-4412", status: "Ready to dispatch" },
  ] as const;
  const { index, setPaused, advance } = usePausedCycle(steps.length, 2600);
  const active = steps[index];

  return (
    <MockupShell productId="invoice" kicker="INV-IRP-19" status={active.status} onHover={setPaused}>
      <div className="px-5 py-4">
        <div className="flex gap-2">
          {steps.map((step, stepIndex) => (
            <div
              key={step.id}
              className={`h-1.5 flex-1 ${stepIndex <= index ? "bg-cyan-300" : "bg-white/15"}`}
            />
          ))}
        </div>
        <div key={active.id} className="animate-home-stamp mt-4 border border-white/10 px-4 py-4">
          <p className="text-xs text-white/50">Complete invoicing</p>
          <p className="mt-2 text-xl font-semibold">{active.label}</p>
          <p className="mt-2 text-sm text-white/70">{active.detail}</p>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/70">GST invoice, IRN, and e-way bill stay on one record.</p>
          <ActionButton label="Generate next step" onClick={advance} />
        </div>
      </div>
    </MockupShell>
  );
}

function WarehouseMockup() {
  const bins = [
    { id: "a14", bin: "A-14", batch: "B-441", expiry: "12 Jan", note: "Pick first", qty: "18 packs" },
    { id: "a15", bin: "A-15", batch: "B-508", expiry: "04 Mar", note: "Hold", qty: "26 packs" },
    { id: "q03", bin: "Q-03", batch: "B-390", expiry: "02 Jan", note: "Quarantine", qty: "4 packs" },
  ] as const;
  const { index, setIndex, setPaused, advance } = usePausedCycle(bins.length, 2700);

  return (
    <MockupShell productId="warehouse" kicker="WMS-DOCK-02" status="FEFO pick open" onHover={setPaused}>
      <div className="space-y-2 px-5 py-4">
        {bins.map((bin, binIndex) => {
          const selected = binIndex === index;
          return (
            <button
              key={bin.id}
              type="button"
              onClick={() => {
                setPaused(true);
                setIndex(binIndex);
              }}
              className={`flex w-full items-center justify-between border px-3 py-3 text-left ${
                selected ? "border-cyan-300 bg-white/10" : "border-white/10"
              }`}
            >
              <span>
                <span className="block text-sm font-semibold">
                  Bin {bin.bin} · {bin.batch}
                </span>
                <span className="mt-1 block text-xs text-white/55">
                  Expiry {bin.expiry} · {bin.qty}
                </span>
              </span>
              <span className={`text-xs font-semibold ${selected ? "text-cyan-300" : "text-white/45"}`}>
                {bin.note}
              </span>
            </button>
          );
        })}
        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/70">The batch that expires first is picked before newer stock.</p>
          <ActionButton label="Pick next bin" onClick={advance} />
        </div>
      </div>
    </MockupShell>
  );
}

function CrmMockup() {
  const cards = [
    { id: "quote", name: "Kaveri Mart", stage: "Quote sent", detail: "QT-882 · reorder due Friday" },
    { id: "follow", name: "ArogyaMed", stage: "Follow-up due", detail: "WhatsApp reminder ready" },
    { id: "repeat", name: "Narmada Fresh", stage: "Repeat order", detail: "Last bill 11 days ago" },
  ] as const;
  const { index, setIndex, setPaused, advance } = usePausedCycle(cards.length, 2800);
  const active = cards[index];

  return (
    <MockupShell productId="crm" kicker="CRM-PIPE-07" status={active.stage} onHover={setPaused}>
      <div className="grid gap-2 px-5 py-4 sm:grid-cols-3">
        {cards.map((card, cardIndex) => (
          <button
            key={card.id}
            type="button"
            onClick={() => {
              setPaused(true);
              setIndex(cardIndex);
            }}
            className={`border px-3 py-3 text-left ${
              cardIndex === index ? "border-cyan-300 bg-white/10" : "border-white/10"
            }`}
          >
            <p className="text-sm font-semibold">{card.name}</p>
            <p className="mt-1 text-xs text-white/55">{card.stage}</p>
          </button>
        ))}
      </div>
      <div key={active.id} className="animate-home-fade-swap border-t border-white/10 px-5 py-4">
        <p className="text-sm text-white/80">{active.detail}</p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/70">Follow-up stays tied to the same customer bill history.</p>
          <ActionButton label="Send reminder" onClick={advance} />
        </div>
      </div>
    </MockupShell>
  );
}

function DeliveryMockup() {
  const steps = [
    { id: "packed", label: "Packed at store", detail: "DLV-441 ready for Rider 12" },
    { id: "way", label: "Out for delivery", detail: "Rider 12 is 1.4 km from the customer" },
    { id: "closed", label: "Delivered, COD closed", detail: "₹2,160 matched to the original bill" },
  ] as const;
  const { index, setPaused, advance, reduceMotion } = usePausedCycle(steps.length, 2600);
  const active = steps[index];
  const width = `${((index + 1) / steps.length) * 100}%`;

  return (
    <MockupShell productId="delivery" kicker="DLV-RIDER-12" status={active.label} onHover={setPaused}>
      <div className="px-5 py-4">
        <div className="h-2 overflow-hidden bg-white/10">
          <div
            className={`h-full bg-cyan-300 ${reduceMotion ? "" : "transition-[width] duration-500"}`}
            style={{ width }}
          />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-white/55">
          {steps.map((step, stepIndex) => (
            <p key={step.id} className={stepIndex <= index ? "text-cyan-200" : ""}>
              {step.label}
            </p>
          ))}
        </div>
        <div key={active.id} className="animate-home-fade-swap mt-4 border border-white/10 px-4 py-4">
          <p className="text-lg font-semibold">{active.label}</p>
          <p className="mt-2 text-sm text-white/70">{active.detail}</p>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/70">Rider location, proof, and COD close on the same order.</p>
          <ActionButton label="Advance delivery" onClick={advance} />
        </div>
      </div>
    </MockupShell>
  );
}

function PayrollMockup() {
  const shifts = [
    { id: "open", label: "Shift B open", present: "168", pending: "18", status: "Attendance live" },
    { id: "close", label: "Shift B closed", present: "171", pending: "15", status: "Shift closed" },
    { id: "pf", label: "PF and ESIC posted", present: "171", pending: "0", status: "Payroll posted" },
  ] as const;
  const { index, setPaused, advance } = usePausedCycle(shifts.length, 2700);
  const active = shifts[index];

  return (
    <MockupShell productId="payroll" kicker="HR-PAY-03" status={active.status} onHover={setPaused}>
      <div className="grid grid-cols-3 gap-px bg-white/10">
        {[
          ["Present", active.present],
          ["Headcount", "186"],
          ["Pending", active.pending],
        ].map(([label, value]) => (
          <div key={label} className="bg-[#0a1922] px-4 py-3">
            <p className="text-xs text-white/50">{label}</p>
            <p key={value} className="animate-home-fade-swap mt-1 text-lg font-semibold">
              {value}
            </p>
          </div>
        ))}
      </div>
      <div className="px-5 py-4">
        <div key={active.id} className="animate-home-fade-swap border border-white/10 px-4 py-4">
          <p className="text-lg font-semibold">{active.label}</p>
          <p className="mt-2 text-sm text-white/70">Attendance, PF, ESIC, and PT post to the same ledger.</p>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/70">Close the shift, then post statutory payroll.</p>
          <ActionButton label="Close next step" onClick={advance} />
        </div>
      </div>
    </MockupShell>
  );
}

function ConsultMockup() {
  const tokens = [
    { id: "c18", token: "C-18", detail: "Prescription ready for pharmacy" },
    { id: "c19", token: "C-19", detail: "Next token in the clinic queue" },
    { id: "c20", token: "C-20", detail: "ABDM ID linked to the patient record" },
  ] as const;
  const { index, setIndex, setPaused, advance } = usePausedCycle(tokens.length, 2600);
  const active = tokens[index];

  function tokenState(tokenIndex: number) {
    if (tokenIndex === index) return "In consult";
    if (tokenIndex === (index + 1) % tokens.length) return "Waiting";
    return "Checked in";
  }

  return (
    <MockupShell productId="consult" kicker="CLINIC-04" status="Queue live" onHover={setPaused}>
      <div className="space-y-2 px-5 py-4">
        {tokens.map((token, tokenIndex) => (
          <button
            key={token.id}
            type="button"
            onClick={() => {
              setPaused(true);
              setIndex(tokenIndex);
            }}
            className={`flex w-full items-center justify-between border px-3 py-3 text-left ${
              tokenIndex === index ? "border-cyan-300 bg-white/10" : "border-white/10"
            }`}
          >
            <span className="text-sm font-semibold">Token {token.token}</span>
            <span className="text-xs text-cyan-200">{tokenState(tokenIndex)}</span>
          </button>
        ))}
        <div key={active.id} className="animate-home-fade-swap border border-white/10 px-4 py-3">
          <p className="text-sm text-white/80">{active.detail}</p>
        </div>
        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/70">The clinic prescription can reach the pharmacy counter.</p>
          <ActionButton label="Call next patient" onClick={advance} />
        </div>
      </div>
    </MockupShell>
  );
}

export function ProductMockup({ productId }: { productId: ProductId }) {
  if (productId === "pos") return <PosPreview embedded />;
  if (productId === "erp") return <ErpMockup />;
  if (productId === "invoice") return <InvoiceMockup />;
  if (productId === "warehouse") return <WarehouseMockup />;
  if (productId === "crm") return <CrmMockup />;
  if (productId === "delivery") return <DeliveryMockup />;
  if (productId === "payroll") return <PayrollMockup />;
  return <ConsultMockup />;
}

"use client";

import { useState } from "react";
import { IconChevron } from "./icons";

const FAQS = [
  {
    question: "Which businesses is Fluxworks built for?",
    answer:
      "Fluxworks is built for retail stores, outlet chains, pharmacies, distributors, and enterprise warehouses that need billing, inventory, GST invoicing, and operations in one system. It also covers business automation across ERP, CRM, delivery, payroll, and online medical consultation workflows.",
  },
  {
    question: "Does POS billing continue if network connectivity is interrupted?",
    answer:
      "Yes. POS billing is offline-first. Counters can continue checkout, and transactions sync automatically once connectivity returns.",
  },
  {
    question: "Can head office control multiple outlets?",
    answer:
      "Yes. Central price lists, inter-branch stock transfers, outlet-scoped role-based access, and consolidated reporting are part of the operating model.",
  },
  {
    question: "Is invoicing GST-ready?",
    answer:
      "Yes. The invoicing flow covers GST-ready invoices, e-invoices, credit and debit notes, and payment tracking.",
  },
  {
    question: "How does implementation start?",
    answer:
      "Book a live demonstration. The Fluxworks team reviews outlets, warehouse workflows, and current systems, then maps the modules required for go-live.",
  },
];

export function FaqList() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-gray-800 dark:border-gray-800">
      {FAQS.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(open ? -1 : index)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
              aria-expanded={open}
            >
              <span className="text-base font-semibold text-gray-900 dark:text-white">{item.question}</span>
              <IconChevron
                className={`h-5 w-5 shrink-0 text-[#0e5e7f] transition-transform dark:text-cyan-300 ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>
            {open && (
              <p className="pb-5 text-sm leading-7 text-gray-600 dark:text-gray-400">{item.answer}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

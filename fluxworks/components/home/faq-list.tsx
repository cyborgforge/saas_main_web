"use client";

import { useState } from "react";
import { IconChevron } from "./icons";

const FAQS = [
  {
    question: "Which suites does Fluxworks provide?",
    answer:
      "Fluxworks provides retail solutions, business automation, a pharmacy management suite, and a warehouse management suite for stores, outlet chains, distributors, pharmacies, and enterprise warehouses.",
  },
  {
    question: "Which products are included?",
    answer:
      "The portfolio includes ERP, POS billing, complete invoicing, warehouse management, CRM, smart delivery, HR and payroll, and online medical consultation.",
  },
  {
    question: "How is product access provided?",
    answer:
      "Product access and deployment packages are provisioned after a live demonstration, based on the outlets, warehouses, and modules required for go-live.",
  },
  {
    question: "Can pharmacy and clinic workflows run together?",
    answer:
      "Yes. Pharmacy operations can run with batch, expiry, quarantine, and substitute controls, and online medical consultation can sit alongside clinic workflows.",
  },
  {
    question: "How does implementation start?",
    answer:
      "Book a live demonstration. The Fluxworks team reviews the current operating model and maps the modules required for go-live.",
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

"use client";

import { useState } from "react";
import { FAQS } from "@/lib/content";
import { IconChevron } from "./icons";

function canHover() {
  return typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function FaqList() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-gray-800 dark:border-gray-800">
      {FAQS.map((item, index) => {
        const open = openIndex === index;
        return (
          <div
            key={item.question}
            onMouseEnter={() => {
              if (canHover()) setOpenIndex(index);
            }}
            onMouseLeave={() => {
              if (canHover()) setOpenIndex(null);
            }}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setOpenIndex(index);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") setOpenIndex(null);
            }}
            onFocus={(event) => {
              const target = event.target as HTMLElement;
              if (target.matches(":focus-visible")) setOpenIndex(index);
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setOpenIndex(null);
              }
            }}
            onPointerUp={(event) => {
              if (event.pointerType === "touch" || event.pointerType === "pen" || !canHover()) {
                setOpenIndex((current) => (current === index ? null : index));
              }
            }}
          >
            <button
              type="button"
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
            <p
              className={`overflow-hidden text-sm leading-7 text-gray-600 transition-[max-height,opacity,padding] duration-200 dark:text-gray-400 ${
                open ? "max-h-64 pb-5 opacity-100" : "max-h-0 pb-0 opacity-0"
              }`}
            >
              {item.answer}
            </p>
          </div>
        );
      })}
    </div>
  );
}

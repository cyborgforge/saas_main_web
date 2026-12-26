"use client";

import { useEffect, useRef, useState } from "react";
import { IconChevron } from "@/components/home/icons";

const TESTIMONIALS = [
  {
    id: "retail",
    quote:
      "Counter close now finishes with the invoice, stock movement, and payment status already recorded for finance review.",
    role: "Operations Head",
    context: "Multi-outlet retail",
  },
  {
    id: "pharmacy",
    quote:
      "Branch managers and head office work from the same price list, transfer status, and expiry position.",
    role: "Director",
    context: "Pharmacy chain",
  },
  {
    id: "warehouse",
    quote:
      "Receiving, bin location, and dispatch exceptions are visible without reconstructing the shift from paper logs.",
    role: "Warehouse Manager",
    context: "Distribution",
  },
  {
    id: "payroll",
    quote:
      "Attendance, leave, and payroll inputs are reviewed in one cycle, so month-end no longer depends on separate spreadsheets.",
    role: "HR Lead",
    context: "Business operations",
  },
  {
    id: "clinic",
    quote:
      "Consultation notes, follow-up, and billing stay attached to the same patient record across the clinic day.",
    role: "Clinic Administrator",
    context: "Outpatient practice",
  },
  {
    id: "delivery",
    quote:
      "Dispatch, proof of delivery, and cash collection close against the original order before the shift is signed off.",
    role: "Dispatch Supervisor",
    context: "Last-mile operations",
  },
] as const;

export function TestimonialRail() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(1);

  const lastIndex = Math.max(0, TESTIMONIALS.length - visible);

  function measure() {
    const viewport = viewportRef.current;
    const card = viewport?.querySelector("article");
    if (!viewport || !card) return;
    const styles = window.getComputedStyle(viewport.querySelector("[data-testimonial-track]") ?? viewport);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
    const nextStep = card.getBoundingClientRect().width + gap;
    const nextVisible = Math.max(1, Math.round(viewport.clientWidth / nextStep));
    setStep(nextStep);
    setVisible(nextVisible);
    setIndex((current) => Math.min(current, Math.max(0, TESTIMONIALS.length - nextVisible)));
  }

  function goTo(next: number, wrap = false) {
    let clamped = next;
    if (wrap) {
      if (next < 0) clamped = lastIndex;
      else if (next > lastIndex) clamped = 0;
    } else {
      clamped = Math.max(0, Math.min(next, lastIndex));
    }
    setIndex(clamped);
    setPaused(true);
  }

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    if (paused) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current >= lastIndex ? 0 : current + 1));
    }, 6500);

    return () => window.clearInterval(timer);
  }, [paused, lastIndex]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Testimonials</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 max-w-2xl text-4xl text-gray-900 dark:text-white md:text-5xl">
            How operating teams use Fluxworks
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400">
            Comments from retail, pharmacy, warehouse, clinic, and delivery roles on day-to-day control after implementation.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(index - 1, true)}
            aria-label="Previous testimonial"
            className="inline-flex h-11 w-11 items-center justify-center border border-slate-300 text-gray-900 hover:bg-slate-50 dark:border-gray-700 dark:text-white dark:hover:bg-white/5"
          >
            <IconChevron className="h-5 w-5 rotate-90" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1, true)}
            aria-label="Next testimonial"
            className="inline-flex h-11 w-11 items-center justify-center border border-[#0e5e7f] bg-[#0e5e7f] text-white hover:bg-[#0c516d] dark:border-cyan-300 dark:bg-cyan-300 dark:text-[#0a1922] dark:hover:bg-cyan-200"
          >
            <IconChevron className="h-5 w-5 -rotate-90" />
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        className="mt-12 overflow-hidden"
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label="Customer testimonials"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            goTo(index + 1, true);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(index - 1, true);
          }
        }}
        onPointerDown={(event) => {
          pointerStart.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (pointerStart.current == null) return;
          const delta = event.clientX - pointerStart.current;
          pointerStart.current = null;
          if (Math.abs(delta) < 40) return;
          goTo(delta < 0 ? index + 1 : index - 1, true);
        }}
      >
        <div
          data-testimonial-track
          className="flex gap-6 transition-[transform] duration-[450ms] ease-[ease-out] motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * step}px)` }}
        >
          {TESTIMONIALS.map((item, itemIndex) => (
            <article
              key={item.id}
              className="flex min-h-[280px] w-[86%] shrink-0 flex-col border border-slate-200 bg-white p-6 sm:w-[72%] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] dark:border-gray-800 dark:bg-[#0f0f0f]"
              aria-label={`${itemIndex + 1} of ${TESTIMONIALS.length}`}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0e5e7f] dark:text-cyan-300">
                {String(itemIndex + 1).padStart(2, "0")}
              </p>
              <blockquote className="mt-5 flex-1 text-base leading-8 text-gray-800 dark:text-gray-200">
                “{item.quote}”
              </blockquote>
              <footer className="mt-8 border-t border-slate-200 pt-4 dark:border-gray-800">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{item.role}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">{item.context}</p>
              </footer>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {String(index + 1).padStart(2, "0")} / {String(TESTIMONIALS.length).padStart(2, "0")}
        </p>
        <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
          {TESTIMONIALS.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={itemIndex === index}
              aria-label={`${item.role}, ${item.context}`}
              onClick={() => goTo(itemIndex)}
              className={`h-1.5 ${itemIndex === index ? "w-10 bg-[#0e5e7f] dark:bg-cyan-300" : "w-6 bg-slate-300 dark:bg-gray-700"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

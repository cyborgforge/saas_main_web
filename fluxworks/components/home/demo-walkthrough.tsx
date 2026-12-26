"use client";

import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const STEPS = [
  {
    id: "billing",
    time: "00:00",
    title: "Offline POS bill",
    copy: "A barcode bill is issued at the counter, including GST, stock update, and offline continuity.",
    image: "/domain-retail.jpg",
    alt: "Operations team reviewing live user and outlet activity",
  },
  {
    id: "warehouse",
    time: "00:55",
    title: "FEFO and bin pick",
    copy: "Warehouse fulfilment follows FEFO allocation, bin control, and dispatch on the same stock record.",
    image: "/domain-operations.jpg",
    alt: "Warehouse associate scanning stock against a live fulfilment view",
  },
  {
    id: "delivery",
    time: "01:50",
    title: "Rider COD sync",
    copy: "The Smart Delivery App closes proof of delivery and reconciles COD against the original invoice.",
    image: "/domain-retail.jpg",
    alt: "Delivery operations team reviewing live order and dispatch activity",
  },
] as const;

export function DemoWalkthrough() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const reduceMotion = useReducedMotion();
  const step = STEPS[index];

  useEffect(() => {
    if (!playing || reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % STEPS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [playing, reduceMotion]);

  return (
    <div id="demo" className="scroll-mt-28">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Demo pictures and videos</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-gray-900 dark:text-white md:text-5xl">
            Platform walkthrough
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((current) => !current)}
          className="self-start border border-slate-300 px-4 py-2 text-sm font-semibold text-gray-800 dark:border-gray-700 dark:text-white"
        >
          {playing ? "Pause walkthrough" : "Play walkthrough"}
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="relative h-[320px] overflow-hidden border border-slate-200 dark:border-gray-800 md:h-[420px]">
          <Image
            key={step.id}
            src={step.image}
            alt={step.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-between border border-slate-200 p-6 dark:border-gray-800">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500">Step {index + 1} of {STEPS.length}</p>
            <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-3xl text-gray-900 dark:text-white">{step.title}</h3>
            <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400">{step.copy}</p>
          </div>
          <div className="mt-8 grid gap-2">
            {STEPS.map((item, stepIndex) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setIndex(stepIndex);
                  setPlaying(false);
                }}
                className={`border px-3 py-3 text-left text-sm ${
                  stepIndex === index
                    ? "border-[#0a1922] bg-[#0a1922] text-white"
                    : "border-slate-200 text-gray-700 dark:border-gray-700 dark:text-gray-300"
                }`}
              >
                <span className="mr-3 text-[11px] font-semibold uppercase tracking-[0.14em] opacity-70">{item.time}</span>
                {item.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 border border-slate-200 p-6 dark:border-gray-800 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Demo video</p>
          <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-3xl text-gray-900 dark:text-white">See a barcode bill update warehouse stock and dispatch a rider</h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400">
            The walkthrough covers offline POS billing, FEFO bin pick, and rider COD sync. A live demonstration then runs the same flow on the organisation’s own SKU catalog.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center bg-[#0a1922] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0e5e7f]"
        >
          Book live Demo
        </Link>
      </div>
    </div>
  );
}

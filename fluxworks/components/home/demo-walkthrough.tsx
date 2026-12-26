/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const STEPS = [
  {
    id: "billing",
    title: "Counter billing",
    copy: "Review a live counter workflow, including barcode checkout and invoice issue.",
    image: "/Gemini_Generated_Image_xidhsuxidhsuxidh.png",
    alt: "Operations team reviewing live user and outlet activity",
  },
  {
    id: "warehouse",
    title: "Warehouse fulfilment",
    copy: "Review receiving, bin control, and dispatch on the warehouse floor.",
    image: "/Gemini_Generated_Image_5h0ni55h0ni55h0n.png",
    alt: "Warehouse associate scanning stock against a live fulfilment view",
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
    <div>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Demo pictures and videos</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-gray-900 dark:text-white md:text-5xl">
            Product demonstration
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
        <div className="relative overflow-hidden border border-slate-200 dark:border-gray-800">
          <img
            key={step.id}
            src={step.image}
            alt={step.alt}
            className="h-[320px] w-full object-cover md:h-[420px]"
          />
        </div>
        <div className="flex flex-col justify-between border border-slate-200 p-6 dark:border-gray-800">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500">Step {index + 1} of {STEPS.length}</p>
            <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-3xl text-gray-900 dark:text-white">{step.title}</h3>
            <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400">{step.copy}</p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-2">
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
                {item.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 border border-slate-200 p-6 dark:border-gray-800 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">Demo video</p>
          <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-3xl text-gray-900 dark:text-white">Live product walkthrough</h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400">
            A recorded demonstration is presented with the Fluxworks team, covering billing, inventory, warehouse, and multi-outlet control on the live system.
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

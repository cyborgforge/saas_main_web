"use client";

import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const STEPS = [
  {
    id: "billing",
    number: "01",
    title: "Bill at the counter",
    copy: "The cashier scans the item. The GST bill prints, and stock updates with the sale.",
    image: "/domain-retail.jpg",
    alt: "Store team reviewing a live counter bill and outlet activity",
  },
  {
    id: "warehouse",
    number: "02",
    title: "Pick in the warehouse",
    copy: "Staff pick the batch that expires first, then pack the same order.",
    image: "/domain-operations.jpg",
    alt: "Warehouse associate scanning stock against a live fulfilment view",
  },
  {
    id: "delivery",
    number: "03",
    title: "Close the rider delivery",
    copy: "The rider delivers, collects cash, and the shop sees the order closed.",
    image: "/domain-retail.jpg",
    alt: "Delivery operations team reviewing live order and dispatch activity",
  },
] as const;

function WalkthroughImage({
  step,
  playing,
  onToggle,
}: {
  step: (typeof STEPS)[number];
  playing: boolean;
  onToggle: () => void;
}) {
  return (
    <>
      <Image
        key={step.id}
        src={step.image}
        alt={step.alt}
        fill
        sizes="(max-width: 1024px) 100vw, 55vw"
        className="animate-home-fade-swap animate-home-kenburns object-cover motion-reduce:animate-none"
      />
      <button
        type="button"
        onClick={onToggle}
        className="absolute right-3 top-3 border border-white/30 bg-[#06181E]/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm hover:bg-[#06181E]"
      >
        {playing ? "Pause" : "Play"}
      </button>
    </>
  );
}

export function DemoWalkthrough() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const reduceMotion = useReducedMotion();
  const step = STEPS[index];

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1023px)");
    const sync = () => {
      if (media.matches) setPlaying(false);
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!playing || reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % STEPS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [playing, reduceMotion]);

  return (
    <div id="demo" className="scroll-mt-28">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#0e5e7f] dark:text-cyan-300">Walkthrough</p>
          <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-2 text-3xl text-gray-900 dark:text-white md:text-4xl">
            One order, from the counter to the rider
          </h2>
          <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
            Bill, warehouse pick, and rider close on one record. Then book a live demo on your own SKU catalog.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex h-10 shrink-0 items-center justify-center bg-[#0a1922] px-5 text-sm font-semibold text-white hover:bg-[#0e5e7f] dark:bg-white dark:text-[#0a1922] dark:hover:bg-cyan-50"
        >
          Book live Demo
        </Link>
      </div>

      <div className="mt-6 overflow-hidden border border-slate-200 dark:border-gray-800">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative hidden h-[200px] overflow-hidden md:h-[260px] lg:block">
            <WalkthroughImage step={step} playing={playing} onToggle={() => setPlaying((current) => !current)} />
          </div>

          <div className="flex flex-col justify-between lg:border-l lg:border-slate-200 dark:lg:border-gray-800">
            <div className="divide-y divide-slate-200 dark:divide-gray-800">
              {STEPS.map((item, stepIndex) => {
                const active = stepIndex === index;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setIndex(stepIndex);
                        setPlaying(false);
                      }}
                      className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                        active
                          ? "bg-[#0a1922] text-white"
                          : "bg-white text-gray-800 hover:bg-slate-50 dark:bg-[#0a0a0a] dark:text-gray-200 dark:hover:bg-white/5"
                      }`}
                    >
                      <span className={`text-xs font-semibold ${active ? "text-cyan-300" : "text-[#0e5e7f] dark:text-cyan-300"}`}>
                        {item.number}
                      </span>
                      <span className="text-sm font-semibold">{item.title}</span>
                    </button>
                    {active ? (
                      <div className="lg:hidden">
                        <div className="relative h-[200px] overflow-hidden">
                          <WalkthroughImage
                            step={item}
                            playing={playing}
                            onToggle={() => setPlaying((current) => !current)}
                          />
                        </div>
                        <p className="border-t border-slate-200 px-4 py-3 text-sm leading-6 text-gray-600 dark:border-gray-800 dark:text-gray-400">
                          {item.copy}
                        </p>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
            <p className="hidden border-t border-slate-200 px-4 py-3 text-sm leading-6 text-gray-600 lg:block dark:border-gray-800 dark:text-gray-400">
              {step.copy}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

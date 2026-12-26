"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  IconCheck,
  IconCross,
  IconDelivery,
  IconGst,
  IconPharmacy,
  IconPos,
  IconWarehouse,
} from "@/components/home/icons";

type ShopJob = {
  id: string;
  label: string;
  scene: string;
  icon: typeof IconPos;
  withoutHeadline: string;
  withHeadline: string;
  withoutItems: string[];
  withItems: string[];
};

const JOBS: ShopJob[] = [
  {
    id: "billing",
    label: "Billing a customer",
    scene: "A customer is paying at the counter.",
    icon: IconPos,
    withoutHeadline: "The bill is done. The rest waits.",
    withHeadline: "The bill, tax, and stock finish together.",
    withoutItems: [
      "The bill is printed",
      "The GST bill is prepared later",
      "Stock is updated after closing",
      "If the internet stops, billing stops",
    ],
    withItems: [
      "The bill and GST bill are ready together",
      "Stock is updated as soon as the bill is made",
      "If the internet stops, billing continues",
      "The customer can get the bill on WhatsApp",
    ],
  },
  {
    id: "stock",
    label: "Checking stock",
    scene: "Head office asks how much stock is left in a shop.",
    icon: IconWarehouse,
    withoutHeadline: "Someone has to call the shop and wait.",
    withHeadline: "The stock count is already on screen.",
    withoutItems: [
      "The last stock file came in yesterday",
      "Head office calls the shop to confirm",
      "Each shop keeps its own price list",
      "Stock sent to another shop is hard to track",
    ],
    withItems: [
      "Head office can see the shop stock now",
      "The same price list is used in every shop",
      "Stock sent to another shop stays reserved",
      "Each shop only sees what its staff should see",
    ],
  },
  {
    id: "expiry",
    label: "Checking expiry",
    scene: "A pharmacist needs to know which medicines expire soon.",
    icon: IconPharmacy,
    withoutHeadline: "Expiry is checked by walking the shelves.",
    withHeadline: "Near-expiry stock is listed before it is sold.",
    withoutItems: [
      "Staff check dates by hand",
      "A near-expiry pack can still be billed",
      "Old stock and new stock look the same",
      "The clinic prescription and pharmacy stock are separate",
    ],
    withItems: [
      "Near-expiry medicines are listed first",
      "Older batches are sold before newer ones",
      "The bill uses the correct batch",
      "A clinic prescription can reach the pharmacy counter",
    ],
  },
  {
    id: "delivery",
    label: "Sending a delivery",
    scene: "A rider is taking an order and collecting cash.",
    icon: IconDelivery,
    withoutHeadline: "The shop waits for a call to know what happened.",
    withHeadline: "The order, rider, and cash close together.",
    withoutItems: [
      "The rider is assigned by phone",
      "The shop asks for the rider location",
      "Proof of delivery comes later",
      "Rider cash is matched after the shift",
    ],
    withItems: [
      "The rider gets the order from the shop",
      "The shop can see the rider on the way",
      "Proof of delivery stays with the order",
      "Rider cash is matched to the same bill",
    ],
  },
  {
    id: "close",
    label: "Closing the shop",
    scene: "The owner wants to close the day and know the numbers.",
    icon: IconGst,
    withoutHeadline: "Closing means collecting files from every tool.",
    withHeadline: "Sales, tax, stock, and cash are already together.",
    withoutItems: [
      "GST bills are rebuilt from counter files",
      "Each shop sends its own day report",
      "Rider cash is still unmatched",
      "The owner waits until late to see the day",
    ],
    withItems: [
      "GST bills are already ready from the day sales",
      "The owner can see each shop and the full chain",
      "Rider cash and UPI match the bills",
      "The day can be closed without rebuilding reports",
    ],
  },
];

function ShopCard({
  tone,
  headline,
  items,
  reduceMotion,
}: {
  tone: "without" | "with";
  headline: string;
  items: string[];
  reduceMotion: boolean | null;
}) {
  const isWith = tone === "with";

  return (
    <article className={isWith ? "bg-[#A4C8FF]/12" : "bg-white/5"}>
      <div className="border-b border-white/10 px-5 py-5 md:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
          {isWith ? "With Fluxworks" : "Without Fluxworks"}
        </p>
        <p className="mt-2 text-xl font-semibold leading-7 text-white md:text-2xl">{headline}</p>
      </div>
      <ul className="divide-y divide-white/10">
        {items.map((item, itemIndex) => (
          <li
            key={item}
            className={`flex items-start gap-3 px-5 py-4 md:px-6 ${reduceMotion ? "" : "animate-home-shop-item"}`}
            style={reduceMotion ? undefined : { animationDelay: `${itemIndex * 90}ms` }}
          >
            <span
              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center ${
                isWith ? "bg-[#A4C8FF] text-[#0a1922]" : "bg-white/10 text-white/70"
              }`}
            >
              {isWith ? <IconCheck className="h-4 w-4" /> : <IconCross className="h-4 w-4" />}
            </span>
            <span className="text-base leading-7 text-white">{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function ThenNowSlider() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const job = JOBS[index];
  const Icon = job.icon;

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % JOBS.length);
    }, 5200);
    return () => window.clearTimeout(timer);
  }, [index, paused, reduceMotion]);

  function selectJob(next: number) {
    setIndex(next);
    setPaused(true);
  }

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)}>
      <div className="mb-8 max-w-3xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">With and without the product</p>
        <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] tracking-[-0.035em] mt-3 text-4xl text-white md:text-5xl">
          See the difference in your shop
        </h2>
        <p className="mt-4 text-sm leading-7 text-white/75">
          Tap a daily job to see how the same work feels today, and how it feels with Fluxworks.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {JOBS.map((item, itemIndex) => {
          const JobIcon = item.icon;
          const selected = itemIndex === index;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => selectJob(itemIndex)}
              className={`flex items-center gap-3 border px-4 py-3 text-left transition-colors ${
                selected
                  ? "border-white bg-white text-[#0a1922]"
                  : "border-white/25 bg-white/5 text-white hover:bg-white/10"
              }`}
            >
              <JobIcon className="h-7 w-7 shrink-0" />
              <span className="text-sm font-semibold leading-5">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 overflow-hidden border border-white/15 bg-[#0a1922]">
        <div className="flex items-start gap-3 border-b border-white/10 px-5 py-5 md:px-6">
          <span className="mt-0.5 flex h-11 w-11 items-center justify-center border border-white/15 text-cyan-200">
            <Icon className="h-6 w-6" />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-200">{job.label}</p>
            <h3 className="mt-1 text-lg font-semibold text-white md:text-xl">{job.scene}</h3>
          </div>
        </div>

        <div key={job.id} className={`grid md:grid-cols-2 ${reduceMotion ? "" : "animate-home-shop-swap"}`}>
          <ShopCard
            tone="without"
            headline={job.withoutHeadline}
            items={job.withoutItems}
            reduceMotion={reduceMotion}
          />
          <ShopCard tone="with" headline={job.withHeadline} items={job.withItems} reduceMotion={reduceMotion} />
        </div>
      </div>
    </div>
  );
}

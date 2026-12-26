"use client";

import { useState } from "react";

function ThenScene() {
  return (
    <div className="flex h-full min-h-[460px] w-1/2 shrink-0 flex-col bg-[#1c1713] p-6 text-[#f4ece3] md:p-8">
      <p className="home-kicker text-[#d7c4ae]">Without Fluxworks</p>
      <h3 className="home-display mt-2 text-3xl md:text-4xl">The counter waits on other tools</h3>
      <div className="mt-6 grid flex-1 gap-3 md:grid-cols-2">
        <article className="border border-[#d7c4ae]/20 bg-[#2a221c] p-4">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#d7c4ae]/70">Handwritten bill</p>
          <p className="mt-3 font-semibold">Bill 1842</p>
          <p className="mt-2 text-sm leading-6 text-[#f4ece3]/75">GST copy is prepared after the customer leaves.</p>
        </article>
        <article className="border border-[#d7c4ae]/20 bg-[#2a221c] p-4">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#d7c4ae]/70">Stock notebook</p>
          <p className="mt-3 font-semibold">Branch B · milk and insulin</p>
          <p className="mt-2 text-sm leading-6 text-[#f4ece3]/75">Head office confirms quantity by phone.</p>
        </article>
        <article className="border border-[#d7c4ae]/20 bg-[#2a221c] p-4">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#d7c4ae]/70">Warehouse note</p>
          <p className="mt-3 font-semibold">Pick list mismatch</p>
          <p className="mt-2 text-sm leading-6 text-[#f4ece3]/75">The store request and the aisle count do not agree.</p>
        </article>
        <article className="border border-[#d7c4ae]/20 bg-[#2a221c] p-4">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#d7c4ae]/70">Rider cash book</p>
          <p className="mt-3 font-semibold">COD collected</p>
          <p className="mt-2 text-sm leading-6 text-[#f4ece3]/75">Proof of delivery is still waiting on a photo.</p>
        </article>
      </div>
    </div>
  );
}

function NowScene() {
  return (
    <div className="flex h-full min-h-[460px] w-1/2 shrink-0 flex-col bg-[#A4C8FF] p-6 text-[#0a1922] dark:bg-[#10202a] dark:text-white md:p-8">
      <p className="home-kicker text-[#0e5e7f] dark:text-cyan-300">With Fluxworks</p>
      <h3 className="home-display mt-2 text-3xl md:text-4xl">The same sale posts across the suite</h3>
      <div className="mt-6 grid flex-1 gap-3 md:grid-cols-2">
        <article className="border border-[#0a1922]/10 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#0e5e7f] dark:text-cyan-300">POS billing</p>
          <p className="mt-3 font-semibold">Bill 1842 closed offline</p>
          <p className="mt-2 text-sm leading-6 opacity-80">GST-ready invoicing issues with the receipt.</p>
        </article>
        <article className="border border-[#0a1922]/10 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#0e5e7f] dark:text-cyan-300">Live stock</p>
          <p className="mt-3 font-semibold">Branch B quantities visible</p>
          <p className="mt-2 text-sm leading-6 opacity-80">Head office sees availability without a call.</p>
        </article>
        <article className="border border-[#0a1922]/10 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#0e5e7f] dark:text-cyan-300">Warehouse</p>
          <p className="mt-3 font-semibold">Pick list matches the transfer</p>
          <p className="mt-2 text-sm leading-6 opacity-80">Bin-level allocation follows the same ledger.</p>
        </article>
        <article className="border border-[#0a1922]/10 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#0e5e7f] dark:text-cyan-300">Delivery</p>
          <p className="mt-3 font-semibold">Proof and COD closed</p>
          <p className="mt-2 text-sm leading-6 opacity-80">The rider handoff reconciles against the order.</p>
        </article>
      </div>
    </div>
  );
}

export function ThenNowSlider() {
  const [progress, setProgress] = useState(18);
  const showingNow = progress >= 50;

  return (
    <div>
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="home-kicker text-white/70">With and without the product</p>
          <h2 className="home-display mt-2 text-4xl text-white md:text-5xl">Slide the same store day</h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-white/75">
          Move from a fragmented counter to connected billing, stock, warehouse, and delivery.
        </p>
      </div>

      <div className="overflow-hidden border border-white/15">
        <div className="relative overflow-hidden">
          <div
            className="flex w-[200%] transition-transform duration-200 ease-out"
            style={{ transform: `translateX(-${progress / 2}%)` }}
          >
            <ThenScene />
            <NowScene />
          </div>
        </div>

        <div className="border-t border-white/15 bg-[#0a1922] px-5 py-5 md:px-8">
          <div className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
            <span className={showingNow ? "text-white/45" : "text-white"}>Without Fluxworks</span>
            <span className={showingNow ? "text-white" : "text-white/45"}>With Fluxworks</span>
          </div>
          <label className="block">
            <span className="sr-only">Slide between work without Fluxworks and work with Fluxworks</span>
            <input
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={(event) => setProgress(Number(event.target.value))}
              className="home-scene-slider w-full"
            />
          </label>
        </div>
      </div>
    </div>
  );
}

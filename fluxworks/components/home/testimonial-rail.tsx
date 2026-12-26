"use client";

import { useState } from "react";

const TESTIMONIALS = [
  {
    quote: "Billing, stock, and GST work now sit in one system. Our counters stay open even when the network drops.",
    role: "Operations Head, multi-outlet retail",
  },
  {
    quote: "Head office can see every branch without waiting for end-of-day files. Transfers and pricing are finally consistent.",
    role: "Director, pharmacy chain",
  },
  {
    quote: "Warehouse picking and dispatch are visible at bin level. Audit questions no longer take a full day to answer.",
    role: "Warehouse Manager, distribution",
  },
] as const;

export function TestimonialRail() {
  const [index, setIndex] = useState(0);
  const item = TESTIMONIALS[index];

  return (
    <div>
      <p className="home-kicker text-[#0e5e7f] dark:text-cyan-300">Testimonials</p>
      <h2 className="home-display mt-3 text-4xl text-gray-900 dark:text-white md:text-5xl">
        How operators describe the change.
      </h2>
      <p className="mt-3 text-sm text-gray-500">Sample client comments for layout review.</p>
      <blockquote className="mt-10 max-w-3xl">
        <p className="home-display text-2xl leading-snug text-gray-900 dark:text-white md:text-3xl">
          “{item.quote}”
        </p>
        <footer className="mt-6 text-sm text-gray-600 dark:text-gray-400">
          Sample client · {item.role}
        </footer>
      </blockquote>
      <div className="mt-8 flex gap-2">
        {TESTIMONIALS.map((entry, entryIndex) => (
          <button
            key={entry.role}
            type="button"
            onClick={() => setIndex(entryIndex)}
            className={`h-1.5 w-10 ${entryIndex === index ? "bg-[#0e5e7f] dark:bg-cyan-300" : "bg-slate-300 dark:bg-gray-700"}`}
            aria-label={`Show testimonial ${entryIndex + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

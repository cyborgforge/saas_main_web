"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { IconAi } from "@/components/home/icons";
import { AI_FEATURES } from "@/lib/content";

export function AiPanel() {
  const [activeId, setActiveId] = useState<(typeof AI_FEATURES)[number]["id"]>("fefo");
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const active = AI_FEATURES.find((item) => item.id === activeId) ?? AI_FEATURES[0];

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveId((current) => {
        const index = AI_FEATURES.findIndex((item) => item.id === current);
        return AI_FEATURES[(index + 1) % AI_FEATURES.length].id;
      });
    }, 3400);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion]);

  return (
    <div
      className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {AI_FEATURES.map((feature) => {
          const selected = feature.id === active.id;
          return (
            <button
              key={feature.id}
              type="button"
              onClick={() => {
                setActiveId(feature.id);
                setPaused(true);
              }}
              aria-pressed={selected}
              className={`theme-card border p-4 text-left ${
                selected
                  ? "border-cyan-300 bg-white/10"
                  : "border-white/10 bg-white/5 hover:border-cyan-300/50"
              }`}
            >
              <IconAi className="h-7 w-7 text-cyan-300" />
              <p className="mt-3 text-base font-semibold text-white">{feature.title}</p>
              <p className="mt-1 text-xs text-white/65">{feature.summary}</p>
            </button>
          );
        })}
      </div>
      <div className="border border-white/10 bg-[#0a1922] p-6 text-white">
        <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-300">
          <span className="animate-home-live-dot h-2 w-2 rounded-full bg-cyan-300 motion-reduce:animate-none" />
          Live alert
        </p>
        <div key={active.id} className="animate-home-fade-swap">
          <p className="mt-4 text-2xl font-semibold tracking-[-0.03em]">{active.title}</p>
          <p className="mt-4 text-sm leading-7 text-white/80">{active.alert}</p>
          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">{active.summary}</p>
        </div>
      </div>
    </div>
  );
}

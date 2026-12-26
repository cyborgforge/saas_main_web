"use client";

import { useState } from "react";
import { IconAi } from "@/components/home/icons";
import { AI_FEATURES } from "@/lib/content";

export function AiPanel() {
  const [activeId, setActiveId] = useState<(typeof AI_FEATURES)[number]["id"]>("fefo");
  const active = AI_FEATURES.find((item) => item.id === activeId) ?? AI_FEATURES[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="grid gap-3 sm:grid-cols-2">
        {AI_FEATURES.map((feature) => {
          const selected = feature.id === active.id;
          return (
            <button
              key={feature.id}
              type="button"
              onClick={() => setActiveId(feature.id)}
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
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-300">Live alert</p>
        <p className="mt-4 text-2xl font-semibold tracking-[-0.03em]">{active.title}</p>
        <p className="mt-4 text-sm leading-7 text-white/80">{active.alert}</p>
        <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">{active.summary}</p>
      </div>
    </div>
  );
}

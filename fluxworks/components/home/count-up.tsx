"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

function parseStat(value: string) {
  if (value.startsWith("₹")) {
    return { prefix: "₹", suffix: "/mo", target: 999, decimals: 0, grouped: false };
  }
  if (value.includes("M")) {
    return { prefix: "", suffix: "M+", target: 1.4, decimals: 1, grouped: false };
  }
  return {
    prefix: "",
    suffix: "+",
    target: Number(value.replace(/[^\d]/g, "")),
    decimals: 0,
    grouped: true,
  };
}

function formatStat(amount: number, spec: ReturnType<typeof parseStat>) {
  const body = spec.grouped ? Math.round(amount).toLocaleString("en-IN") : amount.toFixed(spec.decimals);
  return `${spec.prefix}${body}${spec.suffix}`;
}

export function CountUp({ value, className }: { value: string; className?: string }) {
  const reduceMotion = useReducedMotion();
  const spec = useMemo(() => parseStat(value), [value]);
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (reduceMotion) {
      setShown(value);
      return;
    }

    const node = ref.current;
    if (!node) return;

    let frame = 0;
    let started = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || started) return;
        started = true;
        setShown(formatStat(0, spec));
        const start = performance.now();
        const duration = 1100;

        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - (1 - progress) ** 3;
          setShown(formatStat(spec.target * eased, spec));
          if (progress < 1) frame = window.requestAnimationFrame(tick);
        };

        frame = window.requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [reduceMotion, spec, value]);

  return (
    <span ref={ref} className={className}>
      {shown}
    </span>
  );
}

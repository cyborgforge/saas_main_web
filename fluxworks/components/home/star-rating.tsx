"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function StarIcon({
  className,
  variant,
}: {
  className?: string;
  variant: "empty" | "filled";
}) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path
        d="M10 1.6 12.4 7l5.9.5-4.5 3.8 1.4 5.7L10 14.6 4.8 17l1.4-5.7L1.7 7.5 7.6 7 10 1.6Z"
        fill={variant === "filled" ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={variant === "filled" ? 0 : 1.35}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StarRating({ value, max = 5 }: { value: number; max?: number }) {
  const reduceMotion = useReducedMotion();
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
    setShown(0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || started) return;
        started = true;
        const start = performance.now();
        const duration = 780;

        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - (1 - progress) ** 3;
          setShown(value * eased);
          if (progress < 1) frame = window.requestAnimationFrame(tick);
        };

        frame = window.requestAnimationFrame(tick);
      },
      { threshold: 0.45 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [reduceMotion, value]);

  return (
    <span
      ref={ref}
      className="inline-flex items-center gap-1"
      role="img"
      aria-label={`${value} out of ${max} stars`}
    >
      {Array.from({ length: max }, (_, index) => {
        const fill = Math.min(1, Math.max(0, shown - index));
        return (
          <span key={index} className="relative inline-block h-5 w-5">
            <StarIcon
              variant="empty"
              className="absolute inset-0 h-5 w-5 text-slate-400 dark:text-zinc-500"
            />
            <span
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <StarIcon variant="filled" className="block h-5 w-5 max-w-none shrink-0 text-[#f5c542]" />
            </span>
          </span>
        );
      })}
    </span>
  );
}

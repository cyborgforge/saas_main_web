"use client";

import { forwardRef } from "react";

export const HeroAtmosphere = forwardRef<HTMLDivElement>(function HeroAtmosphere(_, ref) {
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="hero-grid" />
      <div className="hero-orb hero-orb-a" />
      <div className="hero-orb hero-orb-b" />
      <div className="hero-spotlight" />
      <svg className="absolute right-[8%] top-[18%] hidden h-28 w-40 text-white/20 md:block" viewBox="0 0 160 112" fill="none">
        <rect x="8" y="18" width="144" height="76" stroke="currentColor" />
        <path d="M24 38h28M24 50h18M24 62h34M72 38h64M72 50h48M72 62h56" stroke="currentColor" />
        <path d="M24 78h112" stroke="currentColor" strokeDasharray="4 6" />
      </svg>
      <svg className="absolute bottom-[16%] left-[6%] hidden h-16 w-28 text-white/18 lg:block" viewBox="0 0 112 64" fill="none">
        <path d="M8 12h8v40H8zM20 12h4v40h-4zM28 12h10v40H28zM42 12h3v40h-3zM50 12h12v40H50zM66 12h5v40h-5zM76 12h9v40h-9zM90 12h4v40h-4zM98 12h8v40h-8z" fill="currentColor" />
      </svg>
    </div>
  );
});

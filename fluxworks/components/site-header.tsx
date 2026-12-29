"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";

const navLinks = [
  { href: "/product", label: "Product" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function BrandLogo() {
  return (
    <span className="relative block h-7 w-[172px] overflow-hidden sm:h-8 sm:w-[190px]">
      <Image
        src="/logo2.png"
        alt="Fluxworks"
        width={960}
        height={344}
        className="absolute left-[-11px] top-1/2 h-[78px] w-auto max-w-none -translate-y-1/2 dark:hidden sm:left-[-12px] sm:h-[86px]"
        style={{ width: "auto" }}
        priority
      />
      <Image
        src="/logo1.png"
        alt=""
        width={960}
        height={344}
        className="absolute left-[-11px] top-1/2 hidden h-[78px] w-auto max-w-none -translate-y-1/2 dark:block sm:left-[-12px] sm:h-[86px]"
        style={{ width: "auto" }}
        priority
      />
    </span>
  );
}

function ThemeToggle({
  mounted,
  theme,
  onToggle,
}: {
  mounted: boolean;
  theme: string | undefined;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex h-10 w-10 items-center justify-center text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0a1922] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
      aria-label="Toggle theme"
      title={mounted && theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {mounted && theme === "dark" ? (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3v1.5M12 19.5V21M4.5 12H3m18 0h-1.5M6.34 6.34 5.28 5.28m13.44 13.44-1.06-1.06M17.66 6.34l1.06-1.06M6.34 17.66l-1.06 1.06M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
          />
        </svg>
      ) : (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 14.3A8.5 8.5 0 0 1 9.7 3 7 7 0 1 0 21 14.3Z"
          />
        </svg>
      )}
    </button>
  );
}

export function SiteHeader() {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileMenuOpen(false);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md dark:border-white/10 dark:bg-[#0a0a0a]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-12 xl:px-16">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Fluxworks home">
          <BrandLogo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-[#0e5e7f] dark:text-cyan-300"
                    : "text-slate-600 hover:text-[#0a1922] dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                {link.label}
                {active ? (
                  <span className="absolute inset-x-3 bottom-0 h-0.5 bg-[#0e5e7f] dark:bg-cyan-300" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {mounted ? <ThemeToggle mounted={mounted} theme={theme} onToggle={toggleTheme} /> : <span className="h-10 w-10" />}
          <Link
            href="/contact"
            className="inline-flex h-10 items-center bg-[#0a1922] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0e5e7f] dark:bg-white dark:text-[#0a1922] dark:hover:bg-cyan-50"
          >
            Book a demo
          </Link>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          {mounted ? <ThemeToggle mounted={mounted} theme={theme} onToggle={toggleTheme} /> : <span className="h-10 w-10" />}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center text-[#0a1922] transition-colors hover:bg-slate-100 dark:text-white dark:hover:bg-white/10"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div
          id="mobile-nav"
          className="border-t border-slate-200 bg-white px-4 py-4 dark:border-white/10 dark:bg-[#0a0a0a] md:hidden"
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`border-b border-slate-100 py-3 text-sm font-medium dark:border-white/10 ${
                    active
                      ? "text-[#0e5e7f] dark:text-cyan-300"
                      : "text-slate-700 dark:text-slate-200"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 inline-flex h-11 w-full items-center justify-center bg-[#0a1922] text-sm font-semibold text-white dark:bg-white dark:text-[#0a1922]"
          >
            Book a demo
          </Link>
        </div>
      ) : null}
    </header>
  );
}

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

const PRODUCTS = [
  { href: "/product", label: "ERP" },
  { href: "/product", label: "POS billing" },
  { href: "/product", label: "Complete invoicing" },
  { href: "/product", label: "Warehouse management" },
  { href: "/product", label: "CRM" },
  { href: "/product", label: "Smart delivery" },
  { href: "/product", label: "HR and payroll" },
  { href: "/product", label: "Online medical consultation" },
] as const;

const SOLUTIONS = [
  { href: "/#products", label: "Retail solutions" },
  { href: "/#products", label: "Business automation" },
  { href: "/#products", label: "Pharmacy management suite" },
  { href: "/#products", label: "Warehouse management suite" },
] as const;

const COMPANY = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/product", label: "Product" },
] as const;

const SOCIAL = [
  { href: "https://twitter.com", label: "Twitter" },
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://linkedin.com", label: "LinkedIn" },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-[#06181E] text-white dark:bg-[#050505]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-12 xl:px-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center">
              <img src="/logo1.png" alt="Fluxworks" className="h-10 w-auto object-contain" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
              SaaS products for stores, pharmacies, warehouses, and clinic operations.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex bg-white px-6 py-3 text-sm font-semibold text-[#0a1922] hover:bg-cyan-50"
            >
              Contact
            </Link>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Products</h2>
              <ul className="mt-4 space-y-2.5">
                {PRODUCTS.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-sm text-white/70 hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Solutions</h2>
              <ul className="mt-4 space-y-2.5">
                {SOLUTIONS.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-sm text-white/70 hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Company</h2>
              <ul className="mt-4 space-y-2.5">
                {COMPANY.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-sm text-white/70 hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Social</h2>
              <ul className="mt-4 space-y-2.5">
                {SOCIAL.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-white/70 hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© Fluxworks. All rights reserved.</p>
          <p>Enterprise operations software for multi-location teams.</p>
        </div>
      </div>
    </footer>
  );
}

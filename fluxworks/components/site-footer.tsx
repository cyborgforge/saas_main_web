import Image from "next/image";
import Link from "next/link";
import {
  FOOTER_COMPANY as COMPANY,
  FOOTER_PRODUCTS as PRODUCTS,
  FOOTER_SOCIAL as SOCIAL,
  FOOTER_SOLUTIONS as SOLUTIONS,
} from "@/lib/content";


export function SiteFooter() {
  return (
    <footer className="bg-[#06181E] text-white dark:bg-[#050505]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-12 xl:px-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center">
              <Image src="/logo1.png" alt="Fluxworks" width={160} height={40} className="h-10 w-auto object-contain" style={{ width: "auto", height: "auto" }} />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
              SaaS products for stores, pharmacies, warehouses, and clinic operations.
            </p>
            <p className="mt-4 text-sm text-white/70">Made in India</p>
            <p className="mt-1 text-sm text-white/70">
              24×7 Support:{" "}
              <a href="mailto:support@fluxwork.in" className="text-white hover:text-cyan-300">
                support@fluxwork.in
              </a>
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
          <p>Fluxworks.in · Made in India · 24×7 Support: support@fluxwork.in</p>
        </div>
      </div>
    </footer>
  );
}

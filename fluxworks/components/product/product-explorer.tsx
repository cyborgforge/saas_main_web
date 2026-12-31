"use client";

import { useEffect, useRef, useState } from "react";
import {
  IconConsult,
  IconCrm,
  IconDelivery,
  IconErp,
  IconInvoice,
  IconPayroll,
  IconPos,
  IconWarehouse,
} from "@/components/home/icons";
import { ProductMockup } from "@/components/otherland/product-mockup";
import { LANDING_PRODUCTS } from "@/lib/content";

const PRODUCT_ICONS = {
  erp: IconErp,
  pos: IconPos,
  invoice: IconInvoice,
  warehouse: IconWarehouse,
  crm: IconCrm,
  delivery: IconDelivery,
  payroll: IconPayroll,
  consult: IconConsult,
} as const;

export function ProductExplorer() {
  const [activeId, setActiveId] = useState<(typeof LANDING_PRODUCTS)[number]["id"]>("pos");
  const active = LANDING_PRODUCTS.find((item) => item.id === activeId) ?? LANDING_PRODUCTS[1];
  const skipPanelScroll = useRef(true);

  useEffect(() => {
    if (skipPanelScroll.current) {
      skipPanelScroll.current = false;
      return;
    }
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    document.getElementById("product-explorer-panel")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [activeId]);

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="grid gap-3 lg:grid-cols-2">
        {LANDING_PRODUCTS.map((product) => {
          const Icon = PRODUCT_ICONS[product.id];
          const selected = product.id === active.id;
          return (
            <div key={product.id} className="grid gap-3">
              <button
                type="button"
                onClick={() => setActiveId(product.id)}
                aria-pressed={selected}
                className={`theme-card border p-4 text-left ${
                  selected
                    ? "border-[#0e5e7f] bg-[#06181E] text-white dark:border-cyan-300"
                    : "border-slate-200 bg-white text-gray-900 dark:border-gray-800 dark:bg-[#0f0f0f] dark:text-white"
                }`}
              >
                <Icon className={`h-8 w-8 ${selected ? "text-cyan-300" : "text-[#0e5e7f] dark:text-cyan-300"}`} />
                <p className="mt-3 text-base font-semibold">{product.title}</p>
                <p className={`mt-1 text-xs leading-5 ${selected ? "text-white/70" : "text-gray-500 dark:text-gray-400"}`}>{product.summary}</p>
              </button>
              {selected ? (
                <div id="product-explorer-panel" className="lg:hidden">
                  <ProductMockup productId={active.id} />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="hidden lg:block">
        <ProductMockup productId={active.id} />
      </div>
    </div>
  );
}

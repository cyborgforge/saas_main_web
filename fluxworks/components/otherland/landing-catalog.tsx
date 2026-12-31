"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BUILDER_MODULES, LANDING_PRODUCTS, LANDING_SUITES } from "@/lib/content";
import { FEATURES } from "./feature-orbit";
import {
  IconConsult,
  IconCrm,
  IconDelivery,
  IconErp,
  IconInvoice,
  IconPayroll,
  IconPharmacy,
  IconPos,
  IconRetail,
  IconWarehouse,
} from "@/components/home/icons";
import { ProductMockup } from "./product-mockup";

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

const SUITE_ICONS = {
  retail: IconRetail,
  automation: IconErp,
  pharmacy: IconPharmacy,
  warehouse: IconWarehouse,
} as const;

const PRODUCTS = LANDING_PRODUCTS.map((item) => ({
  ...item,
  icon: PRODUCT_ICONS[item.id],
  module: BUILDER_MODULES.find((module) => module.id === item.id),
}));

const SUITES = LANDING_SUITES.map((item) => ({
  ...item,
  icon: SUITE_ICONS[item.id],
}));

type CatalogProduct = (typeof PRODUCTS)[number];

function ProductDetail({ product }: { product: CatalogProduct }) {
  const ProductIcon = product.icon;

  return (
    <div key={product.id} className="animate-home-fade-swap">
      <div className="flex items-center gap-3">
        <ProductIcon className="h-8 w-8 text-[#A4C8FF]" />
        <h3 className="[font-family:var(--font-display),var(--font-inter),sans-serif] text-2xl tracking-[-0.035em] text-white">
          {product.title}
        </h3>
      </div>
      <p className="mt-3 text-sm leading-7 text-white/70">{product.summary}</p>
      <p className="mt-2 text-sm font-medium text-cyan-300">{product.badge}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {product.points.map((point) => (
          <li key={point} className="border border-white/15 px-3 py-1 text-xs text-cyan-100">
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LandingCatalog() {
  const [suiteId, setSuiteId] = useState<(typeof SUITES)[number]["id"]>("retail");
  const [productId, setProductId] = useState<(typeof PRODUCTS)[number]["id"]>("pos");
  const [featureId, setFeatureId] = useState<(typeof FEATURES)[number]["id"]>("ledger");

  const suite = SUITES.find((item) => item.id === suiteId) ?? SUITES[0];
  const product = PRODUCTS.find((item) => item.id === productId) ?? PRODUCTS[0];
  const feature = FEATURES.find((item) => item.id === featureId) ?? FEATURES[0];
  const FeatureIcon = feature.icon;
  const recommended = suite.apps
    .map((title) => PRODUCTS.find((item) => item.title === title))
    .filter((item): item is CatalogProduct => Boolean(item));
  const skipPanelScroll = useRef(true);

  useEffect(() => {
    if (skipPanelScroll.current) {
      skipPanelScroll.current = false;
      return;
    }
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    document.getElementById("landing-product-panel")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [productId]);

  function selectSuite(id: (typeof SUITES)[number]["id"]) {
    setSuiteId(id);
    const nextSuite = SUITES.find((item) => item.id === id) ?? SUITES[0];
    const firstApp = PRODUCTS.find((item) => nextSuite.apps.some((name) => name === item.title));
    if (firstApp) setProductId(firstApp.id);
  }

  return (
    <div>
      <p className="text-sm font-medium text-cyan-300">Product listing</p>
      <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 max-w-2xl text-3xl tracking-[-0.035em] text-white md:text-4xl">
        Eight integrated apps. One shared ledger.
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70">
        Choose a suite to see the recommended modules. Start with POS or invoicing, then add warehouse, delivery, payroll, or consultation later.
      </p>

      <div className="mt-8 overflow-hidden border border-white/10">
        <div className="flex flex-wrap gap-2 border-b border-white/10 p-4">
          {SUITES.map((item) => {
            const Icon = item.icon;
            const active = item.id === suite.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => selectSuite(item.id)}
                className={`inline-flex items-center gap-2 border px-3 py-2 text-sm transition-colors ${
                  active ? "border-white bg-white text-[#0a1922]" : "border-white/20 text-white hover:bg-white/10"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.title}
              </button>
            );
          })}
        </div>

        <div key={suite.id} className="animate-home-fade-swap border-b border-white/10 px-4 py-4">
          <p className="text-sm leading-6 text-white/65">{suite.summary}</p>
          <p className="mt-4 text-sm font-medium text-cyan-300">Recommended modules</p>
          <ol className="mt-3 grid gap-2 sm:grid-cols-2">
            {recommended.map((item, index) => {
              const Icon = item.icon;
              const active = item.id === product.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setProductId(item.id)}
                    className={`flex w-full items-start gap-3 border px-3 py-3 text-left transition-colors ${
                      active ? "border-white bg-white/10" : "border-white/15 hover:bg-white/5"
                    }`}
                  >
                    <span className="text-xs font-semibold text-cyan-300">{String(index + 1).padStart(2, "0")}</span>
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#A4C8FF]" />
                    <span>
                      <span className="block text-sm font-semibold text-white">{item.module?.label ?? item.title}</span>
                      <span className="mt-1 block text-xs leading-5 text-white/65">
                        {item.module?.detail ?? item.summary}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
          <div className="grid gap-px bg-white/10 lg:grid-cols-1">
            {PRODUCTS.map((item) => {
              const Icon = item.icon;
              const active = item.id === product.id;
              const inSuite = suite.apps.some((name) => name === item.title);
              return (
                <div key={item.id} className="lg:contents">
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setProductId(item.id)}
                    className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                      active ? "bg-white/10" : "bg-[#06181E] hover:bg-white/5 dark:bg-[#111111]"
                    }`}
                  >
                    <Icon className={`h-6 w-6 shrink-0 ${inSuite ? "text-[#A4C8FF]" : "text-white/35"}`} />
                    <span className="text-sm font-semibold text-white">{item.title}</span>
                  </button>
                  {active ? (
                    <div id="landing-product-panel" className="border-t border-white/10 bg-white/5 p-5 lg:hidden">
                      <ProductDetail product={product} />
                      <div className="mt-5">
                        <ProductMockup productId={product.id} />
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="hidden border-t border-white/10 bg-white/5 p-5 lg:block lg:border-l lg:border-t-0">
            <ProductDetail product={product} />
            <div className="mt-5">
              <ProductMockup productId={product.id} />
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 px-4 py-4">
          <div className="flex flex-col-reverse gap-3 lg:flex-row lg:items-start lg:justify-between">
            <div key={feature.id} className="animate-home-fade-swap flex items-start gap-3">
              <FeatureIcon className="mt-0.5 h-6 w-6 shrink-0 text-cyan-300" />
              <div>
                <p className="text-sm font-semibold text-white">{feature.label}</p>
                <p className="mt-1 text-sm leading-6 text-white/70">{feature.detail}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {FEATURES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === feature.id}
                  onClick={() => setFeatureId(item.id)}
                  className={`border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    item.id === feature.id
                      ? "border-white bg-white text-[#0a1922]"
                      : "border-white/20 text-white/80 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Link href="/product" className="mt-6 inline-flex text-sm font-semibold text-cyan-300 hover:text-white">
        View products
      </Link>
    </div>
  );
}

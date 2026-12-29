/* eslint-disable @next/next/no-img-element */
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  BarChart3,
  Blocks,
  Cloud,
  Database,
  Headset,
  LayoutDashboard,
  Pill,
  Rocket,
  Stethoscope,
  Layers3,
  Store,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { ResponsiveWave } from "@/components/responsive-wave";
import Hero from "@/components/hero";

const LOGO_CAROUSEL_IDS = [1, 2, 3, 4] as const;
/** One full cycle for translateX(-50%) seamless loop */
const LOGO_CAROUSEL_SEAMLESS_BLOCK = [...LOGO_CAROUSEL_IDS, ...LOGO_CAROUSEL_IDS];
/** Repeated so the strip is wider than any viewport (no dead gap on the right) */
const LOGO_CAROUSEL_TRACK = Array.from({ length: 6 }, () => LOGO_CAROUSEL_SEAMLESS_BLOCK).flat();

const PRODUCT_SUITE_CARDS = [
  {
    title: "Pharmacy Management Suite",
    description: "Complete pharmacy solution with POS, inventory, online ordering, and delivery.",
    features: ["HRMS", "POS", "Inventory"],
    icon: Pill,
    status: "Active",
    cta: "View Product",
  },
  {
    title: "Retail Suite",
    description: "Multi-store retail management with inventory sync and customer analytics.",
    features: ["Multi-Store", "CRM", "Analytics"],
    icon: Store,
    status: "Soon",
    cta: "Coming soon",
  },
  {
    title: "Commerce Transaction Suite",
    description: "Retail POS, inventory, and multi-store transaction management in one flow.",
    features: ["Retail POS", "Inventory", "Multi-store"],
    icon: LayoutDashboard,
    status: "Active",
    cta: "View Product",
  },
  {
    title: "Customer Engine",
    description: "CRM, loyalty, and support tools to improve customer retention and growth.",
    features: ["CRM", "Loyalty", "Support"],
    icon: Workflow,
    status: "Active",
    cta: "View Product",
  },
  {
    title: "Operations Suite",
    description: "Streamline HR, finance, people operations, and vendor lifecycle management.",
    features: ["HR", "Finance", "Vendors"],
    icon: Blocks,
    status: "Active",
    cta: "View Product",
  },
  {
    title: "Analytical Insights Engine",
    description: "Forecasting and real-time intelligence to power faster strategic decisions.",
    features: ["Forecasting", "Dashboards", "Insights"],
    icon: BarChart3,
    status: "Active",
    cta: "View Product",
  },
  {
    title: "Core Platform Suite",
    description: "Cloud-ready foundation with APIs, integrations, and centralized controls.",
    features: ["Cloud", "APIs", "Integrations"],
    icon: Layers3,
    status: "Active",
    cta: "View Product",
  },
  {
    title: "Cloud Deployment & Management",
    description: "Deploy, scale, and maintain workloads reliably across modern environments.",
    features: ["Hosting", "Scaling", "Maintenance"],
    icon: Cloud,
    status: "Active",
    cta: "View Product",
  },
  {
    title: "Clinic Management Suite",
    description: "Healthcare practice management with appointments and patient records.",
    features: ["EMR", "Prescription", "Billing"],
    icon: Stethoscope,
    status: "Active",
    cta: "View Product",
  },
] as const;

const SERVICE_CARDS: Array<{
  title: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    title: "Retail Technology Solutions",
    description: "Complete digital transformation for retail chains.",
    icon: LayoutDashboard,
  },
  {
    title: "Business Process Automation",
    description: "Automating billing, inventory, reporting, and operations.",
    icon: Workflow,
  },
  {
    title: "Custom Software Development",
    description: "Built-to-fit solutions based on client workflows.",
    icon: Blocks,
  },
  {
    title: "System Integration Services",
    description: "Connecting POS, CRM, accounting, and third-party tools.",
    icon: Database,
  },
  {
    title: "Data Analytics & Reporting",
    description: "Dashboards, KPIs, and business insights for decision-making.",
    icon: BarChart3,
  },
  {
    title: "Cloud Deployment & Management",
    description: "Hosting, scaling, and maintaining applications.",
    icon: Cloud,
  },
  {
    title: "SaaS Implementation & Onboarding",
    description: "Setting up systems across multiple stores.",
    icon: Headset,
  },
  {
    title: "System Integration & Data Sync",
    description: "Third-party integrations, APIs, real-time data flow between systems.",
    icon: Rocket,
  },
  {
    title: "Support & Maintenance",
    description: "Continuous updates, issue handling, and improvements.",
    icon: ShieldCheck,
  },
] as const;

export default function Home() {
  const { theme } = useTheme();
  console.log("Current theme (home):", theme); 

  //if(theme){
  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
     {/*hero section comes here*/}
      <Hero />
      {/* Services And Product Suite Section */}
      
      <section 
        className="relative py-16 md:py-20 bg-[linear-gradient(180deg,#0e5e7f_0%,#1a6e88_30%,#2a7e90_60%,#3a8e98_100%)] dark:bg-none dark:bg-[#050505]"
        // style={{
        //   background: theme === "dark" 
        //     ? "#050505"
        //     : "linear-gradient(180deg, #0e5e7f 0%, #1a6e88 30%, #2a7e90 60%, #3a8e98 100%)"
        // }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 space-y-8"> 
          <div className="rounded-3xl border border-white/30 bg-white/85 dark:bg-[#181818] backdrop-blur-sm p-6 md:p-10 ">
          <h2
            className="text-3xl md:text-4xl text-gray-900 dark:text-white mb-2"
            style={{ fontFamily: "var(--font-anton)" }}
          >
            Our Services
          </h2>
          <p className="text-sm text-gray-700 dark:text-gray-400 mb-8">
            What we do for clients
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICE_CARDS.map((service) => {
                const Icon = service.icon;

                return (
                  <li key={service.title} className="group rounded-2xl border border-slate-200 dark:border-gray-700 bg-white dark:bg-[#0f0f0f] p-5 shadow-sm dark:shadow-none transition-all hover:-translate-y-0.5 hover:shadow-md">
                    <div className="flex items-start gap-4">
                      <div className="rounded-2xl bg-slate-950 dark:bg-gray-800 p-3 text-white shadow-lg transition-colors group-hover:bg-cyan-600 dark:group-hover:bg-cyan-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-1">{service.title}</h3>
                        <p className="text-xs leading-relaxed text-gray-700 dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{service.description}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            </div>
        </div>
      </section>

      {/* Our Products Section */}
      {/* <section className="bg-[#06181E] dark:bg-[#050505] py-16 relative"> */}
        {/* <section className="relative w-full bg-[#06181E] py-16"> */}
          <section className="relative w-screen left-1/2 -translate-x-1/2 bg-[#06181E] dark:bg-[#111111] py-16">
         <div className="absolute -top-12 left-0 w-full overflow-hidden leading-none">
          <ResponsiveWave />
          {/* fill={theme === "dark" ? "#111111" :  "#06181E"}  */}
          {/* /> */}
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2
            className="text-4xl font-medium text-center text-white dark:text-white mb-12"
            style={{ fontFamily: "var(--font-anton)" }}
          >
            Our Products
          </h2>

          {/* 3x3 Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRODUCT_SUITE_CARDS.map((suite, index) => {
              const SuiteIcon = suite.icon;
              const isComingSoon = suite.status.toLowerCase() === "soon";

              return (
                <motion.div
                  key={suite.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.05 * index }}
                  className="bg-[#A4C8FF] dark:bg-[#0f0f0f] dark:border dark:border-gray-800/50 rounded-xl w-full h-full flex flex-col justify-between"
                  style={{ padding: "24px" }}
                >
                  <div className="flex gap-4">
                    <div className="flex flex-col" style={{ width: "65%" }}>
                      <div className="mb-6 flex items-center justify-between gap-3">
                        <div className="inline-block border border-gray-600 dark:border-gray-600 px-4 py-1.5 rounded-[40px] text-[11px] font-semibold text-gray-700 dark:text-gray-400 tracking-wide w-fit">
                          {suite.status}
                        </div>
                      </div>
                      <div className="mb-6 flex items-start gap-3">
                        <div className="rounded-2xl bg-[#0a1922] dark:bg-gray-800 p-2 text-cyan-300 shadow-md shrink-0 mt-1">
                          <SuiteIcon className="h-4 w-4" />
                        </div>
                        <h3
                          className="text-[32px] text-gray-900 dark:text-white leading-[1.1] tracking-tight"
                          style={{ fontFamily: "var(--font-anton)" }}
                        >
                          {suite.title}
                        </h3>
                      </div>
                      <p className="text-[12px] text-[#2d3748] dark:text-gray-400 mb-8 pr-4">
                        {suite.description}
                      </p>
                    </div>
                    <div className="flex flex-col pt-12" style={{ width: "35%" }}>
                      <div className="space-y-3">
                        {suite.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2 text-[11px]">
                            <svg className="w-3.5 h-3.5 text-blue-600/80 dark:text-blue-400/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-[#2d3748] dark:text-gray-400 font-medium">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Link href="/product" className="w-full block text-center bg-[#0a1922] dark:bg-gray-800 text-[#f4f4f4] dark:text-white py-3 rounded-full text-xs font-semibold hover:bg-black dark:hover:bg-gray-700 transition-colors mt-auto shadow-md">
                    {isComingSoon ? "Coming soon" : suite.cta}
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Logo Carousel Section */}
      <section className="bg-[#06181E] dark:bg-[#050505] py-8 overflow-hidden">
        <style jsx>{`
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          .animate-scroll {
            animation: scroll 90s linear infinite;
          }
          .animate-scroll:hover {
            animation-play-state: paused;
          }
        `}</style>
        <div className="flex w-max items-center gap-10 sm:gap-16 animate-scroll px-6">
          {LOGO_CAROUSEL_TRACK.map((id, index) => (
            <div key={index} className="shrink-0">
              <img src={`/item_${id}.png`} alt={`Partner ${id}`} className="h-8 w-auto" />
            </div>
          ))}
        </div>
      </section>

      {/* Trusted By Section */}
      {/* <section className="bg-[#06181E] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-white text-2xl mb-3">
            Trusted By Many Organizations and
            <br />
            Businesses
          </h2>
          <p className="text-gray-400 text-sm mb-12">
            Join over 800 institutions and Organizations
            <br />
            and optimize your Software.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="bg-white p-8 rounded-2xl text-center">
              <div className="text-5xl font-bold text-gray-900 mb-2">450+</div>
              <div className="text-gray-600 text-sm">Clients</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="bg-white p-8 rounded-2xl text-center">
              <div className="text-5xl font-bold text-gray-900 mb-2">45k+</div>
              <div className="text-gray-600 text-sm">users</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }} className="bg-white p-8 rounded-2xl text-center">
              <div className="text-5xl font-bold text-gray-900 mb-2">100+</div>
              <div className="text-gray-600 text-sm">Softwares shipped</div>
            </motion.div>
          </div>
        </div>
      </section> */}

      {/* Why Choose Us Section */}
      <section className="bg-[#06181E] dark:bg-[#050505] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-center text-white dark:text-white mb-3">
            Why Choose Us
          </h2>
          <p className="text-center text-gray-400 dark:text-gray-500 text-sm mb-12">
            {
              "We don't just build software—we build partnerships. Our platform is designed"
            }
            <br />
            with your growth in mind.
          </p>

          <div className="grid md:grid-cols-2 gap-4 mb-12">
            {/* Modular Product Architecture */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="bg-white dark:bg-[#0f0f0f] dark:border dark:border-gray-800/50 p-5 rounded-2xl">
              <div className="flex items-start gap-3">
                <div className="bg-blue-50 dark:bg-gray-800 p-2 rounded-lg">
                  <svg
                    className="w-5 h-5 text-sky-500 dark:text-sky-400"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-gray-900 dark:text-white">
                    Modular Product Architecture
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-xs">
                    Pick and choose the modules you need. Scale up as your
                    business grows without disrupting existing workflows.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Centralized Billing & Subscriptions */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="bg-white dark:bg-[#0f0f0f] dark:border dark:border-gray-800/50 p-5 rounded-2xl">
              <div className="flex items-start gap-3">
                <div className="bg-blue-50 dark:bg-gray-800 p-2 rounded-lg">
                  <svg
                    className="w-5 h-5 text-sky-500 dark:text-sky-400"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path
                      d="M7 8h10M7 12h10M7 16h6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-gray-900 dark:text-white">
                    Centralized Billing & Subscriptions
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-xs">
                    One dashboard to manage all your subscriptions, payments,
                    and invoices across all products.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Activation-Based Access Control */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }} className="bg-white dark:bg-[#0f0f0f] dark:border dark:border-gray-800/50 p-5 rounded-2xl">
              <div className="flex items-start gap-3">
                <div className="bg-blue-50 dark:bg-gray-800 p-2 rounded-lg">
                  <svg
                    className="w-5 h-5 text-sky-500 dark:text-sky-400"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-gray-900 dark:text-white">
                    Activation-Based Access Control
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-xs">
                    Secure, role-based access system that puts you in control of
                    who can use what and when.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Scalable & Future-Ready */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }} className="bg-white dark:bg-[#0f0f0f] dark:border dark:border-gray-800/50 p-5 rounded-2xl">
              <div className="flex items-start gap-3">
                <div className="bg-blue-50 dark:bg-gray-800 p-2 rounded-lg">
                  <svg
                    className="w-5 h-5 text-sky-500 dark:text-sky-400"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M13 7h-2v4H7v2h4v4h2v-4h4v-2h-4V7zm-1-5C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1 text-gray-900 dark:text-white">
                    Scalable & Future-Ready
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-xs">
                    Built on modern cloud infrastructure that grows with your
                    business, ensuring 99.9% uptime.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
              <div className="text-3xl font-bold text-cyan-400 mb-1">50+</div>
              <div className="text-slate-400 text-[12px]">Modules Available</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
              <div className="text-3xl font-bold text-cyan-400 mb-1">99.9%</div>
              <div className="text-slate-400 text-[12px]">Uptime SLA</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}>
              <div className="text-3xl font-bold text-sky-400 mb-1">
                {"<"}2min
              </div>
              <div className="text-slate-400 text-[12px]">Avg. Response Time</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }}>
              <div className="text-3xl font-bold text-sky-400 mb-1">24/7</div>
              <div className="text-slate-400 text-[12px]">Expert Support</div>
            </motion.div>
          </div>
        </div>
      </section>

      
    </div>
  );
  //}
}

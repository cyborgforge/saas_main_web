import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { LayoutDashboard, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Hero() {
    const { theme } = useTheme();
    const [loaded, setLoaded] = useState(false);
      useEffect(() => {
        console.log("ResponsiveWave mounted");
        setLoaded(true);
      },[])
    console.log("Current theme (hero):", theme);
    if(loaded){
    return (
         <section
        className="relative overflow-hidden pt-24 md:pt-32 pb-20"
        style={{
          background:
            theme === "dark"
              ? "var(--product-hero-gradient)"
              : "linear-gradient(180deg, #698f79 0%, #4a7e7c 30%, #2a6e7e 60%, #0e5e7f 100%)",
        }}
      >
        {/* Simple basic background glow designs correctly scaled to full section */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 flex items-center justify-center">
          <div className="absolute top-[-8%] left-[-12%] w-96 h-96 bg-cyan-400/20 blur-[110px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-80 h-80 bg-sky-400/20 blur-[90px] rounded-full"></div>

          <div className="absolute top-[10%] -right-10 w-75 h-75 rounded-full border border-white/10 md:hidden pointer-events-none z-0"></div>
          <div className="absolute top-[15%] -left-16 w-50 h-50 rounded-full border border-white/5 md:hidden pointer-events-none z-0"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 pt-6 md:pt-10 relative">
          <div className="grid md:grid-cols-2 gap-10 lg:gap-12 items-center relative z-10">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8 md:space-y-6 flex flex-col items-center md:items-start text-center md:text-left py-10 md:py-0 relative"
            >
              {/* Software signal badge */}
              <div className="hidden md:inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80 shadow-lg backdrop-blur-md mb-3 md:mb-5 relative z-20">
                <LayoutDashboard className="h-4 w-4 text-cyan-300" />
                SaaS systems built for scale
              </div>

              {/* Mobile-only background geometric elements (pure shapes, no text) */}
              {/* Top abstract shape grid */}
              <div className="absolute -top-7.5 right-4 md:hidden flex gap-2 pointer-events-none z-0 opacity-40">
                <div className="w-1.5 h-1.5 bg-yellow-300 rounded-full animate-pulse"></div>
                <div className="w-1.5 h-1.5 bg-white/50 rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-white/50 rounded-full"></div>
              </div>

              {/* Above-text swoosh */}
              <div className="absolute top-[10%] left-[8%] w-12 h-1 bg-linear-to-r from-teal-300/40 to-transparent rounded-full md:hidden pointer-events-none z-0 transform -rotate-15"></div>

              {/* Floating shapes behind text */}
              <div className="absolute top-[28%] right-[10%] w-16 h-16 rounded-full border-2 border-white/10 md:hidden pointer-events-none z-0"></div>
              <div className="absolute top-[45%] left-[5%] w-14 h-14 rounded-full bg-teal-300/20 blur-[14px] md:hidden pointer-events-none z-0"></div>
              <div className="absolute bottom-[25%] right-[2%] w-20 h-20 rounded-[14px] border border-white/10 rotate-25 md:hidden pointer-events-none z-0"></div>


              {/* Sparkle */}
              <div className="absolute top-[18%] left-[75%] md:hidden pointer-events-none z-0">
                <svg className="w-5 h-5 text-cyan-300/60" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L14.885 9.115L22 12L14.885 14.885L12 22L9.115 14.885L2 12L9.115 9.115L12 2Z" />
                </svg>
              </div>

              <h1 className="text-[44px] sm:text-5xl lg:text-5xl xl:text-6xl -mt-2 md:mt-0 text-black dark:text-white leading-[1.05] tracking-tight relative z-10 drop-shadow-[0_10px_30px_rgba(0,0,0,0.25)]" style={{ fontFamily: "var(--font-anton)" }}>
                We build scalable
                <br />
                software platforms
                <br />
                for modern
                <br />
                businesses
              </h1>
              <p className="text-gray-900 dark:text-slate-200 md:hidden text-[15px] font-medium px-4 leading-relaxed max-w-[320px]">
                SaaS platforms for retail, operations, and customer workflows built to scale with your business.
              </p>
              <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 pt-4 w-full sm:w-auto px-6 sm:px-0">
                <Link href="/product" className="w-full sm:w-auto text-center bg-white text-slate-950 text-sm px-8 py-3.5 rounded-full font-bold hover:bg-cyan-50 shadow-[0_10px_24px_0_rgba(0,0,0,0.18)] border border-white/20 transition-all hover:scale-105 active:scale-95">
                  View Products
                </Link>
                <Link href="/contact" className="w-full sm:w-auto text-center bg-white/10 backdrop-blur-md text-white text-sm px-8 py-3.5 rounded-full font-bold hover:bg-white/20 border border-white/20 transition-all hover:scale-105 active:scale-95 shadow-sm">
                  Book a Demo
                </Link>
              </div>
            </motion.div>


            {/* Desktop Only Content - Hero Image and Stats */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden md:block relative h-90 sm:h-105 md:h-112.5 mt-6 md:mt-0 max-w-100 md:max-w-none mx-auto w-full z-20"
            >
              <div className="absolute inset-0 rounded-[34px] border border-white/10 bg-white/5 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-sm" />
              <div className="absolute inset-x-8 top-8 h-24 rounded-full bg-cyan-300/20 blur-3xl" />
              <div className="absolute inset-y-16 left-0 w-24 rounded-full bg-sky-400/10 blur-3xl" />

              <div className="absolute top-6 left-6 z-30 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-semibold tracking-[0.22em] text-white/80 uppercase backdrop-blur-md">
                Cloud-ready operations suite
              </div>

              <motion.div
                className="absolute top-6 right-6 z-30 rounded-2xl border border-white/15 bg-[#0c2130]/85 px-4 py-3 shadow-[0_12px_30px_rgba(0,0,0,0.22)] backdrop-blur-xl"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="text-[10px] uppercase tracking-[0.22em] text-cyan-200/70">
                  Live modules
                </div>
                <div className="mt-2 flex items-center gap-2 text-white">
                  <LayoutDashboard className="h-4 w-4 text-cyan-300" />
                  <span className="text-sm font-semibold">Retail, CRM, analytics</span>
                </div>
              </motion.div>

              <div className="absolute inset-0 flex items-center justify-center md:top-1/2 md:left-1/2 md:inset-auto md:-translate-x-1/2 md:-translate-y-1/2 z-20">
                <div className="relative w-full max-w-140 px-6 pt-12">
                  <img
                    src="/laptop.png"
                    alt="Software dashboard on a laptop"
                    className="w-full h-full object-contain object-center"
                  />
                  <motion.div
                    className="absolute -right-2 top-14 w-36 sm:w-44 rounded-3xl border border-white/15 bg-white/10 p-3 shadow-[0_18px_40px_rgba(0,0,0,0.24)] backdrop-blur-xl"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  >
                    <img
                      src="/system.png"
                      alt="Analytics dashboard"
                      className="h-auto w-full rounded-[18px] object-contain"
                    />
                  </motion.div>
                  <motion.div
                    className="absolute left-6 bottom-6 rounded-2xl border border-white/15 bg-[#081826]/90 px-4 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.24)] backdrop-blur-xl"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  >
                    <div className="text-[10px] uppercase tracking-[0.22em] text-cyan-200/70">
                      Deployment health
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-white">
                      <ShieldCheck className="h-4 w-4 text-emerald-300" />
                      <span className="text-sm font-semibold">99.9% uptime</span>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] text-white/80">APIs</span>
                      <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] text-white/80">Billing</span>
                      <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] text-white/80">Sync</span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    )
}
}
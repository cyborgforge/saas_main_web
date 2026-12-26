/* eslint-disable @next/next/no-img-element */
"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div className="dark:bg-[#050505]">
      {/* Hero Section */}
      <section className="relative bg-[linear-gradient(180deg,#9CDBF5_0%,#B8E6F7_100%)] py-20 md:py-32 dark:bg-[linear-gradient(180deg,#000000_0%,#1a1a1a_100%)]">
        <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 md:px-12 pt-10 relative">
          {/* Megaphone Icon - Left Side */}
          <div className="hidden md:block absolute left-20 top-8/12 -translate-y-1/2 w-48 h-48 pointer-events-none">
            <img
              src="/cursor.png"
              alt="Cursor"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Chat Bubble Icon - Top Right */}
          <div className="hidden md:block absolute right-15 top-0 w-48 h-48 pointer-events-none">
            <img
              src="/message.png"
              alt="Message"
              className="w-full h-full object-contain"
            />
          </div>

          <motion.div
            className="text-center relative z-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center mb-6">
              <span className="bg-[#0070A015] dark:bg-gray-800 text-[#0070A0] dark:text-white text-xs font-medium px-4 py-1.5 rounded-full">
                About Fluxworks
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6"
              style={{ fontFamily: "var(--font-anton)" }}
            >
              About Fluxworks
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-105 -mt-5 mx-auto text-left"
            >
              <p className="text-gray-600 dark:text-gray-300 text-[12px] mb-6">
                {
                  "We're a team of passionate engineers, designers, and business experts dedicated to creating software that makes a difference. Our mission is to empower businesses of all sizes with enterprise-grade tools that are accessible, affordable, and easy to use."
                }
              </p>
              <p className="text-gray-600 dark:text-gray-300 text-[12px]">
                {
                  "Founded in 2019, we've grown from a small startup to a trusted partner for over 1000 businesses worldwide. But we're just getting started."
                }
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Values Grid Section */}
      <section className="py-16 bg-white dark:bg-[#050505]">
        <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 md:px-12">
          <h2 className="font-serif text-4xl font-normal text-center text-gray-900 dark:text-white mb-3">
            Our Values
          </h2>
          <p className="text-center text-[14px] text-gray-600 dark:text-gray-400 mb-12">
            The principles that guide everything we do.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Customer First */}
            <div className="border bg-[#f7f9fa] dark:bg-[#0f0f0f] dark:border-gray-800/50 border-gray-200 rounded-2xl p-6">
              <div className="w-10 h-10 bg-[#e3eaee] dark:bg-gray-800 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-5 h-5 text-[#5249e5] dark:text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-[14px] text-gray-900 dark:text-white mb-2">
                Customer First
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-[12px]">
                Every decision we make starts with our customers. Their success
                is our success.
              </p>
            </div>

            {/* Innovation */}
            <div className="border bg-[#f7f9fa] dark:bg-[#0f0f0f] dark:border-gray-800/50 border-gray-200 rounded-2xl p-6">
              <div className="w-10 h-10 bg-[#e3eaee] dark:bg-gray-900 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-5 h-5 text-[#5249e5] dark:text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-[14px] text-gray-900 dark:text-white mb-2">Innovation</h3>
              <p className="text-gray-600 dark:text-gray-400 text-[12px]">
                We constantly push boundaries to deliver cutting-edge solutions
                that solve real problems.
              </p>
            </div>

            {/* Collaboration */}
            <div className="border bg-[#f7f9fa] dark:bg-[#0f0f0f] dark:border-gray-800/50 border-gray-200 rounded-2xl p-6">
              <div className="w-10 h-10 bg-[#e3eaee] dark:bg-gray-900 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-5 h-5 text-[#5249e5] dark:text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-[14px] text-gray-900 dark:text-white mb-2">
                Collaboration
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-[12px]">
                {
                  "We believe in the power of teamwork—both within our company and with our partners."
                }
              </p>
            </div>

            {/* Excellence */}
            <div className="border bg-[#f7f9fa] dark:bg-[#0f0f0f] dark:border-gray-800/50 border-gray-200 rounded-2xl p-6">
              <div className="w-10 h-10 bg-[#e3eaee] dark:bg-gray-900 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-5 h-5 text-[#5249e5] dark:text-blue-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              <h3 className="font-semibold text-[14px] text-gray-900 dark:text-white mb-2">Excellence</h3>
              <p className="text-gray-600 dark:text-gray-400 text-[12px]">
                We strive for excellence in everything we do, from code quality
                to customer support.
              </p>
            </div>

            {/* Integrity */}
            <div className="border bg-[#f7f9fa] dark:bg-[#0f0f0f] dark:border-gray-800/50 border-gray-200 rounded-2xl p-6">
              <div className="w-10 h-10 bg-[#e3eaee] dark:bg-gray-900 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-5 h-5 text-[#5249e5] dark:text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-[14px] text-gray-900 dark:text-white mb-2">Integrity</h3>
              <p className="text-gray-600 dark:text-gray-400 text-[12px]">
                We operate with transparency and honesty, building trust with
                every interaction.
              </p>
            </div>

            {/* Passion */}
            <div className="border bg-[#f7f9fa] dark:bg-[#0f0f0f] dark:border-gray-800/50 border-gray-200 rounded-2xl p-6">
              <div className="w-10 h-10 bg-[#e3eaee] dark:bg-gray-900 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-5 h-5 text-[#5249e5] dark:text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-[14px] text-gray-900 dark:text-white mb-2">Passion</h3>
              <p className="text-gray-600 dark:text-gray-400 text-[12px]">
                We love what we do, and that passion drives us to create
                exceptional products.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

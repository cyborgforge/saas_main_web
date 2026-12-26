import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_DETAILS } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description: "How Fluxworks handles contact-form details submitted for a live demonstration or support request.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
      <section className="bg-[linear-gradient(180deg,#698f79_0%,#4a7e7c_30%,#2a6e7e_60%,#0e5e7f_100%)] pb-20 pt-32 dark:bg-[linear-gradient(180deg,#000000_0%,#1a1a1a_100%)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">Privacy</p>
          <h1 className="mt-4 max-w-3xl text-4xl text-white md:text-6xl">How Fluxworks uses contact details</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/85">
            This page explains what the Fluxworks website collects when a visitor books a demonstration or writes to the team.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-3xl space-y-8 px-4 sm:px-6">
          <div className="border border-slate-200 p-6 dark:border-gray-800">
            <h2 className="text-3xl text-gray-900 dark:text-white">What is collected</h2>
            <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
              The contact form asks for name, business name, email, optional phone number, product interest, and a message. Those details are used to reply to the request.
            </p>
          </div>
          <div className="border border-slate-200 p-6 dark:border-gray-800">
            <h2 className="text-3xl text-gray-900 dark:text-white">How it is used</h2>
            <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
              Fluxworks uses the submission to schedule a live demonstration, answer a product question, or follow up on support. The website does not sell contact details and does not use them for advertising.
            </p>
          </div>
          <div className="border border-slate-200 p-6 dark:border-gray-800">
            <h2 className="text-3xl text-gray-900 dark:text-white">How to reach the team</h2>
            <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
              Write to{" "}
              <a href={`mailto:${CONTACT_DETAILS.supportEmail}`} className="font-semibold text-[#0e5e7f] dark:text-cyan-300">
                {CONTACT_DETAILS.supportEmail}
              </a>{" "}
              or use the{" "}
              <Link href="/contact" className="font-semibold text-[#0e5e7f] dark:text-cyan-300">
                contact form
              </Link>
              . Office: {CONTACT_DETAILS.office}.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

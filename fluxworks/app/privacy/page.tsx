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
          <h1 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-4 max-w-3xl text-4xl tracking-[-0.035em] text-white md:text-6xl">How Fluxworks uses contact details</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/85">
            What the site collects when you book a demo or write to the team.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-3xl space-y-8 px-4 sm:px-6">
          <div className="border border-slate-200 p-6 dark:border-gray-800">
            <h2 className="text-3xl text-gray-900 dark:text-white">What is collected</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {["Name", "Business", "Email", "Phone", "Product", "Message"].map((chip) => (
                <li key={chip} className="border border-slate-200 px-3 py-1 text-xs text-gray-700 dark:border-gray-700 dark:text-gray-300">
                  {chip}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400">
              These details are used to reply to the request.
            </p>
          </div>
          <div className="border border-slate-200 p-6 dark:border-gray-800">
            <h2 className="text-3xl text-gray-900 dark:text-white">How it is used</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {["Schedule a demo", "Answer a question", "Support follow-up"].map((chip) => (
                <li key={chip} className="border border-slate-200 px-3 py-1 text-xs text-gray-700 dark:border-gray-700 dark:text-gray-300">
                  {chip}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400">
              Contact details are not sold and are not used for advertising.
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

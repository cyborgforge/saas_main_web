"use client";

import { FormEvent, useState } from "react";
import { CONTACT_DETAILS, CONTACT_PRODUCTS } from "@/lib/content";

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("The message could not be sent. Please try again.");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    setStatus("submitting");
    setErrorMessage("The message could not be sent. Please try again.");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      let payload: { error?: string } = {};
      try {
        payload = (await res.json()) as { error?: string };
      } catch {
        payload = {};
      }

      if (res.ok) {
        setStatus("success");
        form.reset();
        window.setTimeout(() => setStatus("idle"), 5000);
        return;
      }

      setErrorMessage(
        payload.error ||
          (res.status === 429
            ? "Too many requests. Please wait a few minutes and try again."
            : res.status === 503
              ? "The contact form is unavailable. Write to support@fluxwork.in."
              : "The message could not be sent. Please try again."),
      );
      setStatus("error");
    } catch {
      setErrorMessage("The network request failed. Check the connection and try again.");
      setStatus("error");
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
      <section className="bg-[linear-gradient(180deg,#698f79_0%,#4a7e7c_30%,#2a6e7e_60%,#0e5e7f_100%)] pb-20 pt-32 dark:bg-[linear-gradient(180deg,#000000_0%,#1a1a1a_100%)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 xl:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">Contact</p>
          <h1 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-4 max-w-3xl text-4xl tracking-[-0.035em] text-white md:text-6xl">
            Book a 20-minute live demo
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/85">
            {CONTACT_DETAILS.priceLine}. {CONTACT_DETAILS.supportLine}
          </p>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-[#0a0a0a]">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-12 xl:px-16">
          <div>
            <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] text-3xl tracking-[-0.035em] text-gray-900 dark:text-white">
              Contact information
            </h2>
            <dl className="mt-8 space-y-6 text-sm leading-7 text-gray-700 dark:text-gray-300">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">24×7 Support</dt>
                <dd className="mt-1">
                  <a href={`mailto:${CONTACT_DETAILS.supportEmail}`} className="font-semibold text-[#0e5e7f] dark:text-cyan-300">
                    {CONTACT_DETAILS.supportEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">Sales email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${CONTACT_DETAILS.salesEmail}`} className="font-semibold text-[#0e5e7f] dark:text-cyan-300">
                    {CONTACT_DETAILS.salesEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">Phone</dt>
                <dd className="mt-1">{CONTACT_DETAILS.phone}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">Office</dt>
                <dd className="mt-1">{CONTACT_DETAILS.office}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">Working hours</dt>
                <dd className="mt-1">
                  {CONTACT_DETAILS.hours.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          <form onSubmit={onSubmit} className="border border-slate-200 p-6 dark:border-gray-800">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-medium text-gray-800 dark:text-gray-200">
                Full Name
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  className="mt-2 w-full border border-slate-300 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-[#0f0f0f] dark:text-white"
                />
              </label>
              <label className="block text-sm font-medium text-gray-800 dark:text-gray-200">
                Business Name
                <input
                  type="text"
                  name="businessName"
                  autoComplete="organization"
                  required
                  className="mt-2 w-full border border-slate-300 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-[#0f0f0f] dark:text-white"
                />
              </label>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-medium text-gray-800 dark:text-gray-200">
                Phone Number
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  className="mt-2 w-full border border-slate-300 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-[#0f0f0f] dark:text-white"
                />
              </label>
              <label className="block text-sm font-medium text-gray-800 dark:text-gray-200">
                Email Address
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  className="mt-2 w-full border border-slate-300 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-[#0f0f0f] dark:text-white"
                />
              </label>
            </div>
            <label className="mt-4 block text-sm font-medium text-gray-800 dark:text-gray-200">
              Product Interested In
              <select
                name="product"
                className="mt-2 w-full border border-slate-300 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-[#0f0f0f] dark:text-white"
                defaultValue=""
              >
                <option value="">Select a product</option>
                {CONTACT_PRODUCTS.map((product) => (
                  <option key={product} value={product}>
                    {product}
                  </option>
                ))}
              </select>
            </label>
            <label className="mt-4 block text-sm font-medium text-gray-800 dark:text-gray-200">
              Message
              <textarea
                name="message"
                rows={5}
                required
                className="mt-2 w-full border border-slate-300 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-[#0f0f0f] dark:text-white"
              />
            </label>

            {status === "success" && (
              <p className="mt-4 border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                Message sent. The Fluxworks team will follow up shortly.
              </p>
            )}
            {status === "error" && (
              <p className="mt-4 border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300">
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="mt-6 inline-flex bg-[#0a1922] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0e5e7f] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "submitting" ? "Sending..." : "Book live Demo"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

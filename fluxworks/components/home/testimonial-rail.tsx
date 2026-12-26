const TESTIMONIALS = [
  {
    quote: "Counter close now finishes with the invoice, stock movement, and payment status already recorded for finance review.",
    role: "Operations Head",
    context: "Multi-outlet retail",
  },
  {
    quote: "Branch managers and head office work from the same price list, transfer status, and expiry position.",
    role: "Director",
    context: "Pharmacy chain",
  },
  {
    quote: "Receiving, bin location, and dispatch exceptions are visible without reconstructing the shift from paper logs.",
    role: "Warehouse Manager",
    context: "Distribution",
  },
] as const;

export function TestimonialRail() {
  return (
    <div>
      <p className="home-kicker text-[#0e5e7f] dark:text-cyan-300">Testimonials</p>
      <h2 className="home-display mt-3 max-w-2xl text-4xl text-gray-900 dark:text-white md:text-5xl">
        How operating teams use Fluxworks
      </h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400">
        Comments from retail, pharmacy, and warehouse roles on day-to-day control after implementation.
      </p>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {TESTIMONIALS.map((item) => (
          <blockquote
            key={item.role}
            className="flex h-full flex-col border border-slate-200 bg-white p-6 dark:border-gray-800 dark:bg-[#0f0f0f]"
          >
            <p className="text-sm leading-7 text-gray-700 dark:text-gray-300">“{item.quote}”</p>
            <footer className="mt-8 border-t border-slate-200 pt-4 dark:border-gray-800">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{item.role}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">{item.context}</p>
            </footer>
          </blockquote>
        ))}
      </div>
    </div>
  );
}

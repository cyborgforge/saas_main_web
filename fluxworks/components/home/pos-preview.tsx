import { IconCheck, IconPos } from "./icons";

const POINTS = [
  "Sub-2-second barcode and UPI QR checkout",
  "Zero downtime on store Wi-Fi drops",
  "Instant loyalty and WhatsApp e-bill",
] as const;

export function PosPreview() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e5e7f] dark:text-cyan-300">
          Offline-first counter
        </p>
        <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 text-4xl tracking-[-0.035em] text-gray-900 dark:text-white md:text-5xl">
          POS billing app
        </h2>
        <p className="mt-4 max-w-lg text-sm leading-7 text-gray-600 dark:text-gray-400">
          Fast barcode checkout with offline-first billing that keeps printing thermal receipts during internet outages and syncs automatically once back online.
        </p>
        <ul className="mt-6 space-y-3">
          {POINTS.map((point) => (
            <li key={point} className="flex items-start gap-3 text-sm text-gray-800 dark:text-gray-200">
              <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0e5e7f] dark:text-cyan-300" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="border border-slate-200 bg-[#0a1922] text-white dark:border-gray-800">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <IconPos className="h-7 w-7 text-cyan-300" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">POS-COUNTER-04</p>
              <p className="text-sm font-semibold">Offline sync ready</p>
            </div>
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-300">GSTIN verified</p>
        </div>
        <div className="grid grid-cols-3 gap-px bg-white/10">
          {[
            ["Today's bills", "318"],
            ["Avg checkout", "14 sec"],
            ["UPI + card split", "78%"],
          ].map(([label, value]) => (
            <div key={label} className="bg-[#0a1922] px-4 py-4">
              <p className="text-[11px] uppercase tracking-[0.14em] text-white/50">{label}</p>
              <p className="mt-2 text-xl font-semibold">{value}</p>
            </div>
          ))}
        </div>
        <div className="px-5 py-5">
          <p className="text-sm leading-7 text-white/75">
            Invoice #INV-2026-8841 · Aashirvaad Atta 10kg + 6 items. CGST 2.5% + SGST 2.5% auto-posted to the central ledger.
          </p>
          <p className="mt-4 text-3xl font-semibold">₹1,485.00</p>
        </div>
      </div>
    </div>
  );
}

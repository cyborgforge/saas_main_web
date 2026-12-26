const EVENTS = [
  "INV-1842 · Counter 03 · GST posted",
  "GRN-220 · Dock 2 · 48 cartons received",
  "TRF-091 · HO to Branch 07 · 16 lines reserved",
  "DLV-441 · Rider 12 · COD ₹2,160 closed",
  "FEFO · Pune pharmacy · 14 batches flagged",
  "GSTR-2B · 6 purchase invoices unmatched",
] as const;

const TRACK = [...EVENTS, ...EVENTS, ...EVENTS];

export function LedgerTicker() {
  return (
    <div className="overflow-hidden border-b border-slate-200 bg-[#06181E] py-3 dark:border-gray-800 dark:bg-[#050505]">
      <div className="animate-home-marquee flex w-max items-center gap-10 px-6 hover:[animation-play-state:paused] motion-reduce:animate-none">
        {TRACK.map((event, index) => (
          <p key={`${event}-${index}`} className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
            <span className="animate-home-live-dot h-1.5 w-1.5 rounded-full bg-cyan-300 motion-reduce:animate-none" />
            {event}
          </p>
        ))}
      </div>
    </div>
  );
}

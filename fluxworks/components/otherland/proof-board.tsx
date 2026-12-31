import Image from "next/image";
import { AWARDS, CLIENT_NAMES, REVIEW_SCORES, USAGE_STATS } from "@/lib/content";
import { CountUp } from "@/components/home/count-up";
import { IconAward } from "@/components/home/icons";
import { StarRating } from "@/components/home/star-rating";
import { TestimonialRail } from "./testimonial-rail";

const CLIENT_LOGOS = [
  { src: "/item_1.png", alt: "Ar Med App" },
  { src: "/item_2.png", alt: "Annai Jewellers" },
  { src: "/item_3.png", alt: "North & Echo" },
  { src: "/item_4.png", alt: "Pargul Fauna Exports" },
] as const;

const CLIENT_MARKS = [
  ...CLIENT_LOGOS.map((logo) => ({ kind: "logo" as const, ...logo })),
  ...CLIENT_NAMES.map((name) => ({ kind: "name" as const, name })),
];

const CLIENT_TRACK = [...CLIENT_MARKS, ...CLIENT_MARKS, ...CLIENT_MARKS];

export function ProofBoard() {
  return (
    <div>
      <p className="text-sm font-medium text-[#0e5e7f] dark:text-cyan-300">Uses and access</p>
      <h2 className="[font-family:var(--font-display),var(--font-inter),sans-serif] mt-3 text-3xl tracking-[-0.035em] text-gray-900 dark:text-white md:text-4xl">
        Where Fluxworks is used
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400">
        1.4M+ downloads on Windows, Android, and iPad. Packages are issued after the live demo.
      </p>

      <div className="mt-8 overflow-hidden border border-slate-200 dark:border-gray-800">
        <div className="grid gap-px bg-slate-200 dark:bg-gray-800 sm:grid-cols-3">
          {USAGE_STATS.map((item) => (
            <div key={item.label} className="bg-white px-5 py-5 dark:bg-[#0a0a0a]">
              <p className="[font-family:var(--font-display),var(--font-inter),sans-serif] text-3xl tracking-[-0.035em] text-gray-900 dark:text-white">
                <CountUp value={item.value} />
              </p>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="overflow-hidden bg-[#06181E] py-6 dark:bg-[#050505]">
          <p className="mb-4 text-center text-sm font-medium text-white/55">Powering Indian retail and supply chains</p>
          <div className="animate-home-marquee flex w-max items-center gap-14 px-6 hover:[animation-play-state:paused] motion-reduce:animate-none">
            {CLIENT_TRACK.map((mark, index) =>
              mark.kind === "logo" ? (
                <Image
                  key={`${mark.src}-${index}`}
                  src={mark.src}
                  alt={mark.alt}
                  width={600}
                  height={168}
                  className="h-8 w-auto"
                />
              ) : (
                <p key={`${mark.name}-${index}`} className="whitespace-nowrap text-sm font-semibold text-white/80">
                  {mark.name}
                </p>
              ),
            )}
          </div>
        </div>

        <div className="grid gap-px bg-slate-200 dark:bg-gray-800 md:grid-cols-2 lg:grid-cols-4">
          {AWARDS.map((award) => (
            <article key={award.title} className="bg-white px-5 py-4 dark:bg-[#0a0a0a]">
              <div className="flex items-start gap-3">
                <IconAward className="mt-0.5 h-6 w-6 shrink-0 text-[#0e5e7f] dark:text-cyan-300" />
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{award.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-400">{award.detail}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="grid gap-px bg-slate-200 dark:bg-gray-800 sm:grid-cols-2 lg:grid-cols-4">
          {REVIEW_SCORES.map((item) => (
            <article key={item.source} className="bg-white px-5 py-4 dark:bg-[#111111]">
              <div
                className={`inline-flex h-8 max-w-full items-center ${
                  item.source === "SoftwareSuggest" ? "dark:rounded-md dark:bg-white dark:px-2" : ""
                }`}
              >
                <Image
                  src={item.logo}
                  alt=""
                  width={item.logoWidth}
                  height={item.logoHeight}
                  unoptimized
                  className="h-6 w-auto max-w-[148px] object-contain object-left"
                />
              </div>
              <div className="mt-3 flex items-end justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-zinc-400">{item.source}</p>
                  <p className="mt-1 text-xl font-semibold text-gray-900 dark:text-white">{item.score}</p>
                </div>
                <StarRating value={item.rating} />
              </div>
              <p className="mt-2 text-sm text-gray-600 dark:text-zinc-400">
                {item.count} · {item.category}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <TestimonialRail compact />
      </div>
    </div>
  );
}

import Image from "next/image";
import { workItems } from "@/lib/services";
import { cn } from "@/lib/utils";

type Card =
  | { kind: "stat"; value: string; label: string; tone: "dark" | "light" | "mid" }
  | { kind: "work"; key: string };

/** Facts the studio can stand behind, fanned between real project screenshots. */
const cards: Card[] = [
  { kind: "stat", value: "2-6 wk", label: "From kickoff to a live website", tone: "dark" },
  { kind: "work", key: "apex" },
  { kind: "stat", value: "24h", label: "Reply to every enquiry, usually sooner", tone: "light" },
  { kind: "work", key: "quantumpay-app" },
  { kind: "stat", value: "100%", label: "Code, designs and accounts in your name", tone: "mid" },
];

const tilt = ["-4deg", "3deg", "-2deg", "4deg", "-3deg"];

const tones = {
  dark: "tint tint-crimson text-white",
  mid: "tint tint-navy text-white",
  light: "glass text-ink",
};

export default function Proof() {
  return (
    <section id="proof" aria-label="At a glance" className="relative isolate scroll-mt-8 pt-20 md:pt-28">
      <div aria-hidden className="wash absolute inset-x-0 top-24 -z-10 h-[34rem]" />
      <div className="container-x flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <p className="t-label text-ink-2">Shipped for agencies, law firms, fintech &amp; travel brands</p>
        <p className="t-label text-ink-3">Weekly preview links on every build</p>
      </div>

      <ul
        data-reveal
        className="fan mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-10 pt-4 [scrollbar-width:none] sm:px-6 lg:mx-auto lg:max-w-[1400px] lg:gap-0 lg:overflow-visible lg:px-12 lg:pb-16 [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((c, i) => (
          <li
            key={i}
            style={{ "--r": tilt[i], "--i": i } as React.CSSProperties}
            className={cn(
              "relative aspect-[4/5] w-[68vw] shrink-0 snap-center overflow-hidden rounded-card xs:w-[52vw] sm:w-[40vw] lg:w-auto lg:flex-1",
              // glass carries its own lit-edge shadow; everything else gets a soft coloured drop shadow
              c.kind === "stat" && c.tone === "light" ? "" : "shadow-[0_30px_60px_-30px_rgb(24_26_47/0.4)]",
              c.kind === "stat" && tones[c.tone],
            )}
          >
            {c.kind === "stat" ? (
              <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                <p className="display-wide text-[clamp(2.4rem,1.5rem+2.6vw,3.8rem)] font-light leading-none">
                  {c.value}
                </p>
                <p className="max-w-[18ch] text-[0.95rem] leading-snug opacity-80">{c.label}</p>
              </div>
            ) : (
              <WorkCard k={c.key} />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function WorkCard({ k }: { k: string }) {
  const w = workItems[k];
  return (
    <figure className="group h-full">
      <Image
        src={w.src}
        alt={`${w.name}, ${w.kind.toLowerCase()} by Aether`}
        fill
        sizes="(min-width: 1024px) 22vw, 60vw"
        className="object-cover object-left-top transition-transform duration-700 ease-expo group-hover:scale-105"
      />
      <figcaption className="glass absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-full py-2 pl-4 pr-3 text-xs text-ink">
        <span className="font-medium">{w.name}</span>
        <span className="text-ink-2">{w.kind}</span>
      </figcaption>
    </figure>
  );
}

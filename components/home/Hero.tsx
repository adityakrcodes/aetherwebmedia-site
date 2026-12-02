import { IconArrowDown } from "@tabler/icons-react";
import { Stage } from "@/components/site/Stage";
import { StartProject, GhostLink, Availability } from "@/components/ui/Button";
import { Accent } from "@/components/ui/Section";
import WordmarkLetters from "@/components/home/WordmarkLetters";

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

/**
 * Hero on the sunset stage: small captions in the corners, the company name standing in the middle of the
 * stage, and below it the promise on the left and the action on the right (so the CTA is above the fold at
 * every size). Clicking anywhere on the site sets off a small ASCII flame (see ClickFire).
 */
export default function Hero() {
  return (
    <Stage labelledBy="hero-heading">
      <div className="relative flex min-h-[calc(100svh-0.5rem)] flex-col sm:min-h-[calc(100svh-0.75rem)]">
        <div className="container-x relative z-10 flex flex-1 flex-col pt-24 sm:pt-28">
          {/* Corners */}
          <div className="rise flex items-start justify-between gap-8">
            <p className="t-label text-ink-2">
              Design &amp; engineering studio
              <span className="mt-2 block normal-case tracking-normal text-ink-3">Formerly AKC Web Media</span>
            </p>
          </div>

          {/* The name, centred in the open space between the corners and the promise */}
          <div className="flex flex-1 items-center justify-center py-10 sm:py-12">
            <Wordmark />
          </div>

          {/* Promise + action */}
          <div className="grid gap-x-10 gap-y-10 pb-16 lg:grid-cols-12 lg:items-end lg:pb-20">
            {/*
              Two voices: thin, tracked Fraunces capitals (the "Made Canvas" title) set against a larger light
              italic. The contrast carries the line, so it needs no other decoration.
            */}
            <h1 id="hero-heading" className="t-h1 rise lg:col-span-6" style={d(1)}>
              <span className="block text-[0.62em] uppercase leading-[1.02] tracking-[0.04em] [font-weight:250]">
                Websites &amp;
                <br />
                software
              </span>
              <Accent className="mt-[0.06em] block text-[1.22em] leading-[0.95]">that sell.</Accent>
            </h1>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="t-lead rise max-w-[38ch] text-ink-2" style={d(2)}>
                Fast sites, SaaS products and custom software for growing businesses. Built to load fast, rank, and turn
                visitors into customers.
              </p>
              <div className="rise mt-8 flex flex-wrap items-center gap-3" style={d(3)}>
                <StartProject />
                <GhostLink href="/#work">See our work</GhostLink>
              </div>
              <Availability className="rise mt-8" />
            </div>
          </div>
        </div>

        <div className="relative">
          <a href="#proof" aria-label="Scroll to explore" className="notch group">
            <svg viewBox="0 0 100 100" aria-hidden className="notch-ring absolute top-2 size-[3.25rem] text-ink-2">
              <defs>
                <path id="notch-circle" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
              </defs>
              <text className="fill-current font-wide text-[11px] uppercase tracking-[0.24em]">
                <textPath href="#notch-circle">Scroll · explore · scroll · explore ·</textPath>
              </text>
            </svg>
            <span className="relative grid size-7 place-items-center rounded-full bg-ink text-paper transition-transform duration-500 ease-expo group-hover:translate-y-0.5">
              <IconArrowDown size={14} stroke={2} />
            </span>
          </a>
        </div>
      </div>
    </Stage>
  );
}

/**
 * The company name as the hero's centrepiece: heavy, hollow Unbounded letters in a thick, rounded white
 * sticker outline (see WordmarkLetters and .wordmark-letters).
 * Letters rise in one by one on arrival (once) and ripple up on hover.
 * The h1 below carries the meaning, so the name is decorative to assistive tech (the header logo names it).
 */
function Wordmark() {
  return (
    <div aria-hidden className="wordmark w-full select-none text-center">
      <WordmarkLetters />
      <p className="t-label fade-in mt-5 flex items-center justify-center gap-4 text-ink-2 sm:mt-7" style={d(6)}>
        <span className="h-px w-8 bg-ink/25 sm:w-14" />
        Web Media
        <span className="h-px w-8 bg-ink/25 sm:w-14" />
      </p>
    </div>
  );
}

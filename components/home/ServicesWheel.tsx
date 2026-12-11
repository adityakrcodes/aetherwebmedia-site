"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { IconArrowUpRight } from "@tabler/icons-react";
import { services } from "@/lib/services";

/** A real project shot per service. */
const shots: Record<string, string> = {
  "web-development": "/images/work/apex.webp",
  "software-development": "/images/work/quantumpay-app.webp",
  "app-development": "/images/work/wander-app.webp",
  "ui-ux-design": "/images/work/abnb.webp",
  branding: "/images/work/imperial.webp",
  "growth-marketing": "/images/work/purple-night.webp",
};

/** The short vertical line on the right, one word per row. */
const taglines: Record<string, string[]> = {
  "web-development": ["Built", "to", "convert"],
  "software-development": ["Ship", "then", "scale"],
  "app-development": ["One", "codebase", "two", "stores"],
  "ui-ux-design": ["Easy", "by", "design"],
  branding: ["One", "clear", "story"],
  "growth-marketing": ["Leads", "not", "likes"],
};

const N = services.length;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Where a card sits on the wheel for a given offset from the centre (0 = facing you, ±1 = the next ring
 * out, and so on): how far it is pushed up or down (in card heights), how far it is tipped back, its scale,
 * how dark it is, and how visible. Values between whole offsets are interpolated, so the wheel turns smoothly.
 */
const RINGS = [
  { y: 0, tilt: 0, scale: 1, dim: 0, alpha: 1 },
  { y: 0.74, tilt: 56, scale: 0.9, dim: 0.42, alpha: 1 },
  { y: 1.14, tilt: 64, scale: 0.82, dim: 0.66, alpha: 1 },
  { y: 1.46, tilt: 70, scale: 0.76, dim: 0.85, alpha: 0 },
];
function ring(o: number) {
  const a = Math.min(Math.abs(o), RINGS.length - 1);
  const k = Math.floor(a);
  const t = a - k;
  const from = RINGS[k];
  const to = RINGS[Math.min(k + 1, RINGS.length - 1)];
  const mix = (key: keyof (typeof RINGS)[number]) => from[key] + (to[key] - from[key]) * t;
  const sign = Math.sign(o);
  return {
    y: sign * mix("y"),
    // Cards above tip their bottom edge away, cards below their top edge: the inside of a drum.
    tilt: sign * mix("tilt"),
    scale: mix("scale"),
    dim: mix("dim"),
    alpha: mix("alpha"),
  };
}

/**
 * Home services as a turning wheel of project cards (scroll-driven, sticky). The track is tall; while it
 * scrolls past, the panel stays pinned and the scroll position turns the wheel, rolling each service into
 * the centre. The text columns follow the centred card. Cards are links to their service pages; focusing
 * one with the keyboard scrolls it to the centre.
 * Only transform and opacity are written per frame, and only while the track is on screen.
 */
export default function ServicesWheel() {
  const track = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    let shown = false;

    const paint = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const run = Math.max(1, r.height - innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / run)) * (N - 1);
      cards.current.forEach((card, i) => {
        if (!card) return;
        const g = ring(i - p);
        card.style.transform = `translate(-50%, -50%) perspective(1100px) translateY(${(g.y * 100).toFixed(2)}%) rotateX(${g.tilt.toFixed(2)}deg) scale(${g.scale.toFixed(4)})`;
        card.style.opacity = g.alpha.toFixed(3);
        card.style.zIndex = String(100 - Math.round(Math.abs(i - p) * 10));
        card.style.setProperty("--dim", g.dim.toFixed(3));
      });
      setActive(Math.round(p));
    };
    const onScroll = () => {
      if (shown && !frame) frame = requestAnimationFrame(paint);
    };
    const io = new IntersectionObserver(([e]) => {
      shown = e.isIntersecting;
      if (shown) onScroll();
    });
    io.observe(el);
    paint();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  /** Keyboard users land on a card: scroll the track so that card is the one in the centre. */
  const centre = (i: number) => {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY;
    const run = el.offsetHeight - innerHeight;
    scrollTo({ top: top + (run * i) / (N - 1), behavior: "instant" as ScrollBehavior });
  };

  const s = services[active];

  return (
    <div ref={track} className="svc-wheel-track relative">
      <div className="sticky top-0 h-svh px-1.5 py-1.5 sm:px-3 sm:py-3">
        <div className="svc-wheel relative grid h-full grid-rows-[1fr_auto] md:grid-rows-[auto_1fr_auto] overflow-hidden rounded-stage bg-midnight px-6 pb-7 pt-24 text-white sm:px-10 sm:pb-10 md:pt-10">
          {/* Top corners */}
          <div className="hidden items-start justify-between gap-6 md:flex">
            <div>
              <span aria-hidden className="block h-px w-10 bg-white/40" />
              <p className="svc-tracked mt-5 text-white/55">
                Plan
                <br />
                Design
                <br />
                Build
                <br />
                Grow
              </p>
            </div>
            <div className="text-right">
              <p className="svc-tracked text-white/55">
                Services
                <br />
                {pad(N)} in all
              </p>
              <span aria-hidden className="ml-auto mt-5 block h-px w-10 bg-white/40" />
            </div>
          </div>

          {/* Middle: active service, the wheel, the tagline */}
          <div className="relative grid min-h-0 grid-rows-[auto_1fr] gap-y-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)_minmax(0,1fr)] md:grid-rows-1 md:items-center md:gap-x-6">
            <div key={active} className="svc-swap relative z-[200] md:pt-0" aria-live="polite">
              <p className="svc-num">{pad(active + 1)}</p>
              <span aria-hidden className="mt-4 block h-px w-10 bg-white/40 md:mt-6" />
              <h3 className="svc-title mt-4 md:mt-6">{s.name}</h3>
              <p className="svc-tracked mt-4 hidden text-white/60 md:mt-6 md:block">
                {s.stack.slice(0, 3).map((t) => (
                  <span key={t} className="block">
                    {t}
                  </span>
                ))}
              </p>
            </div>

            <ul className="svc-drum relative min-h-0 self-stretch" aria-label="Services">
              {services.map((svc, i) => (
                <li key={svc.slug}>
                  <Link
                    ref={(n) => {
                      cards.current[i] = n;
                    }}
                    href={`/services/${svc.slug}`}
                    onFocus={() => centre(i)}
                    className="svc-card group"
                  >
                    <Image src={shots[svc.slug]} alt="" fill sizes="(min-width: 768px) 560px, 86vw" className="object-cover object-left-top" />
                    <span className="svc-card-shade" aria-hidden />
                    <span className="svc-card-cap">
                      <span className="svc-tracked">{svc.name}</span>
                      <span className="grid size-9 place-items-center rounded-full bg-white text-midnight transition-[rotate,background-color,color] duration-500 ease-expo group-hover:rotate-45 group-hover:bg-accent group-hover:text-white">
                        <IconArrowUpRight size={16} stroke={2} />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="hidden items-center justify-end gap-8 md:flex">
              <span aria-hidden className="h-40 w-px bg-white/30" />
              <p key={active} className="svc-swap svc-tagline">
                {taglines[s.slug].map((w) => (
                  <span key={w} className="block">
                    {w}
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* Bottom corners */}
          <div className="flex items-end justify-between gap-6">
            <Link href={`/services/${s.slug}`} className="svc-tracked group inline-flex items-center gap-3 text-white/80 transition-colors hover:text-white">
              View {s.name}
              <IconArrowUpRight size={14} stroke={2} className="transition-transform duration-500 ease-expo group-hover:rotate-45" />
            </Link>
            <div className="text-right">
              <p className="svc-tracked text-white/45">
                Scroll
                <br />
                to turn
              </p>
              <span aria-hidden className="ml-auto mt-5 block h-px w-10 bg-white/40" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

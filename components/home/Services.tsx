import Link from "next/link";
import Image from "next/image";
import { IconArrowUpRight } from "@tabler/icons-react";
import { services } from "@/lib/services";
import { SectionHead, Accent } from "@/components/ui/Section";
import { cn } from "@/lib/utils";
import ServicesWheel from "@/components/home/ServicesWheel";

/** A real project shot per service, shown beside the hovered row. */
const thumbs: Record<string, string> = {
  "web-development": "/images/work/apex.webp",
  "software-development": "/images/work/quantumpay-app.webp",
  "app-development": "/images/work/wander-app.webp",
  "ui-ux-design": "/images/work/abnb.webp",
  branding: "/images/work/imperial.webp",
  "growth-marketing": "/images/work/purple-night.webp",
};

/**
 * Swiss-style index of every service: number, name, one line, arrow, split by hairlines.
 * Core services (web, software) are set a size larger. Hovering a row swings in a project thumbnail.
 */
export function ServiceList({ className }: { className?: string }) {
  return (
    <ul className={cn("border-t border-line", className)}>
      {services.map((s, i) => (
        <li key={s.slug} data-reveal style={{ "--d": i % 3 } as React.CSSProperties} className="border-b border-line">
          <Link
            href={`/services/${s.slug}`}
            className="svc-row group relative grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 gap-y-3 py-8 md:grid-cols-[3rem_minmax(0,1.5fr)_minmax(0,1fr)_auto] md:gap-x-8 md:py-10"
          >
            <span className="t-label self-start pt-2 text-ink-3 md:pt-3">{String(i + 1).padStart(2, "0")}</span>
            <span
              className={cn(
                "svc-name transition-transform duration-500 ease-expo group-hover:translate-x-2",
                s.featured ? "t-h2" : "t-h3",
              )}
            >
              {s.name}
            </span>
            <span className="col-span-2 col-start-2 max-w-[42ch] text-ink-2 md:col-span-1 md:col-start-3">
              {s.featured && <span className="t-label mb-2 block w-max text-accent">Core service</span>}
              {s.summary}
            </span>
            <span className="col-start-3 row-start-1 grid size-12 place-items-center rounded-full ring-1 ring-line transition-[background-color,color,rotate] duration-500 ease-expo group-hover:rotate-45 group-hover:bg-accent group-hover:text-white group-hover:ring-transparent md:col-start-4">
              <IconArrowUpRight size={20} stroke={1.75} />
            </span>
            <span
              aria-hidden
              className="svc-thumb pointer-events-none absolute right-24 top-1/2 z-10 hidden aspect-[4/3] w-56 overflow-hidden rounded-2xl shadow-[0_24px_50px_-20px_rgb(24_26_47/0.45)] ring-4 ring-white/80 xl:block"
            >
              <Image src={thumbs[s.slug]} alt="" fill sizes="224px" className="object-cover object-left-top" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Home services: the section heading, then the turning wheel of project cards (see ServicesWheel). */
export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section pt-0 md:pt-0">
      <SectionHead
        id="services-heading"
        index="01"
        label="Services"
        title={
          <>
            Two things we do best. <Accent>Four that make them better.</Accent>
          </>
        }
        sub="Websites and software are the core. Design, brand and growth make them work harder."
        className="container-x"
      />
      <div className="mt-16 md:mt-20">
        <ServicesWheel />
      </div>
    </section>
  );
}

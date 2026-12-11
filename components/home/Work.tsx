import Image from "next/image";
import { workItems } from "@/lib/services";
import { SectionHead, Accent } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

/**
 * Coverflow rail of real project screenshots: cards turn toward the centre as the rail scrolls
 * (scroll-driven CSS, no JS). Flat, snapping rail where scroll timelines aren't supported.
 */
export default function Work({
  items = ["maestro", "apex", "quantumpay-app", "abnb", "purple-night", "wander-app"],
  heading,
  index = "03",
  className,
}: {
  items?: string[];
  heading?: React.ReactNode;
  index?: string;
  className?: string;
}) {
  const list = items.filter((k) => workItems[k]);
  return (
    <section id="work" aria-labelledby="work-heading" className={cn("section relative isolate", className)}>
      <div aria-hidden className="wash absolute inset-x-0 bottom-[6%] -z-10 h-[60%]" />
      <div className="container-x">
        <SectionHead
          id="work-heading"
          index={index}
          label="Selected work"
          title={
            heading ?? (
              <>
                Real projects, <Accent>live today.</Accent>
              </>
            )
          }
          sub="Sites and products we designed and built. Scroll sideways to browse."
        />
      </div>

      <ul
        aria-label="Projects"
        className="coverflow mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 pt-4 [scrollbar-width:none] md:mt-20 md:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {list.map((key) => {
          const w = workItems[key];
          return (
            <li key={key} className="group shrink-0 snap-center">
              <figure>
                <div className="relative aspect-[16/10] overflow-hidden rounded-card bg-paper-2 shadow-[0_30px_70px_-35px_rgb(24_26_47/0.5)] ring-4 ring-white/70">
                  <Image
                    src={w.src}
                    alt={`${w.name}, ${w.kind.toLowerCase()} by Aether`}
                    fill
                    sizes="(min-width: 768px) 42rem, 84vw"
                    className="object-cover object-top transition-transform duration-700 ease-expo group-hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="mt-5 flex items-baseline justify-between gap-4 px-1">
                  <span className="t-h4">{w.name}</span>
                  <span className="t-label text-ink-2">{w.kind}</span>
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

import { cn } from "@/lib/utils";
import LeadInline from "@/components/site/LeadInline";
import { site } from "@/lib/site";
import { IconCheck } from "@tabler/icons-react";
import { Availability } from "@/components/ui/Button";
import { Accent } from "@/components/ui/Section";

/**
 * The stage: a rounded panel inset from the viewport, lit with a pale sunset (see .aurora-stage).
 * Used for heroes and the closing call to action. It holds still, so glass can sit on it for free.
 */
export function Stage({
  children,
  className,
  tone = "hero",
  as: Tag = "section",
  id,
  labelledBy,
}: {
  children: React.ReactNode;
  className?: string;
  /** "hero" fades into the page at its bottom edge; "cta" rises out of the page and settles back into it. */
  tone?: "hero" | "cta";
  as?: "section" | "div";
  id?: string;
  labelledBy?: string;
}) {
  return (
    <Tag id={id} aria-labelledby={labelledBy} className="px-2 pt-2 sm:px-3 sm:pt-3">
      <div
        className={cn(
          tone === "cta" ? "aurora-stage-cta" : "aurora-stage",
          "relative isolate overflow-hidden rounded-stage text-ink",
          className,
        )}
      >
        {children}
      </div>
    </Tag>
  );
}

/** Oversized word cropped by the bottom edge of a stage: hollow letters in a translucent ink outline, like the hero wordmark. */
export function GiantWord({ word, className }: { word: string; className?: string }) {
  // The wide sans runs wide, so the size per letter is smaller than a regular sans would need.
  const size = Math.min(20, Math.round(104 / word.length));
  return (
    <div aria-hidden className={cn("pointer-events-none select-none overflow-hidden", className)}>
      <p
        className="display-wide translate-y-[18%] text-center font-semibold leading-[0.8] text-transparent [-webkit-text-stroke:3px_rgb(24_26_47/0.3)]"
        style={{ fontSize: `${size}vw` }}
      >
        {word}
      </p>
    </div>
  );
}

/**
 * Closing call to action used at the end of every page, with the enquiry form inline.
 * The form is `#enquire`, where every StartProject button lands without JavaScript. It is the workspace
 * form in its own mode (the chat when agentic), with the classic form server-rendered as the fallback.
 */
export function CtaStage({
  heading = (
    <>
      Ready to <Accent>ship?</Accent>
    </>
  ),
  body = "Leave your details. After one call you get a clear plan, a timeline and a written quote.",
  service,
}: {
  heading?: React.ReactNode;
  body?: string;
  service?: string;
}) {
  return (
    <Stage tone="cta" labelledBy="cta-heading" className="mt-8">
      <div className="container-x grid min-h-[86dvh] items-center gap-14 py-24 sm:py-32 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Availability tone="ember" />
          <h2 id="cta-heading" data-reveal className="t-display mt-8 max-w-[8ch]">
            {heading}
          </h2>
          <p data-reveal style={{ "--d": 1 } as React.CSSProperties} className="t-lead mt-8 max-w-[34ch] text-ember-2">
            {body}
          </p>
          <ul data-reveal style={{ "--d": 2 } as React.CSSProperties} className="mt-10 space-y-3 border-t border-ember-line pt-8">
            {promises.map((p) => (
              <li key={p} className="flex items-center gap-3 text-ember">
                <span className="grid size-5 place-items-center rounded-full bg-accent text-white">
                  <IconCheck size={12} stroke={3} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <a
            data-reveal
            style={{ "--d": 3 } as React.CSSProperties}
            href={`mailto:${site.email}`}
            className="mt-10 inline-block text-sm text-ember-3 underline-offset-4 transition-colors hover:text-ember hover:underline"
          >
            Prefer email? {site.email}
          </a>
        </div>
        <div
          id="enquire"
          data-reveal
          style={{ "--d": 1 } as React.CSSProperties}
          className="scroll-mt-24 lg:col-span-7 xl:col-span-6 xl:col-start-7"
        >
          <LeadInline service={service} />
        </div>
      </div>
    </Stage>
  );
}

const promises = ["Reply within 24 hours", "Free scoping call, no pitch deck", "Written quote before any work starts"];

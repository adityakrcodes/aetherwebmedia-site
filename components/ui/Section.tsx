import { cn } from "@/lib/utils";

/** The accent: a light italic phrase inside a title, in the solid accent colour. `plain` keeps it ink. */
export function Accent({ children, className, plain }: { children: React.ReactNode; className?: string; plain?: boolean }) {
  return <em className={cn("serif", !plain && "text-accent", className)}>{children}</em>;
}

/** Small mono label with a leading dot, e.g. "• Services". */
export function Label({ children, className, tone = "ink" }: { children: React.ReactNode; className?: string; tone?: "ink" | "ember" }) {
  return (
    <p className={cn("t-label flex items-center gap-2", tone === "ember" ? "text-ember-2" : "text-ink-2", className)}>
      <span aria-hidden className="size-1.5 rounded-full bg-accent" />
      {children}
    </p>
  );
}

/**
 * Every section opens the same way: a label, the heading, and a short subtitle.
 * The heading is always `t-h2` and the subtitle `t-lead`, so the heading/subtitle ratio is identical sitewide.
 * `split` puts the subtitle in the right-hand column, bottom-aligned with the heading (wide screens);
 * `stack` puts it under the heading. `index` numbers the section in its label.
 */
export function SectionHead({
  id,
  index,
  label,
  title,
  sub,
  layout = "split",
  tone = "ink",
  className,
  children,
}: {
  id: string;
  index?: string;
  label: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  layout?: "split" | "stack" | "center";
  tone?: "ink" | "ember";
  className?: string;
  children?: React.ReactNode;
}) {
  const muted = tone === "ember" ? "text-ember-2" : "text-ink-2";
  return (
    <header
      className={cn(
        "relative grid gap-y-6",
        layout === "split" && "lg:grid-cols-12 lg:items-end lg:gap-x-10",
        layout === "center" && "justify-items-center text-center",
        className,
      )}
    >
      <div className={cn("relative", layout === "split" && "lg:col-span-8")}>
        <Label tone={tone}>
          {index && <span className="text-ink-3">{index}</span>}
          {label}
        </Label>
        <h2 id={id} data-reveal className={cn("t-h2 mt-6 max-w-[16ch] text-balance", layout === "center" && "mx-auto")}>
          {title}
        </h2>
      </div>
      {(sub || children) && (
        <div
          data-reveal
          style={{ "--d": 1 } as React.CSSProperties}
          className={cn(
            "relative",
            layout === "split" && "lg:col-span-4 lg:pb-2",
            layout === "center" && "flex flex-col items-center",
          )}
        >
          {sub && <p className={cn("t-lead max-w-[42ch] text-pretty", muted)}>{sub}</p>}
          {children}
        </div>
      )}
    </header>
  );
}

import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

type Tone = "ink" | "ember";

const base =
  "group inline-flex h-12 items-center gap-3 whitespace-nowrap rounded-full font-wide text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-[transform,background-color,color,box-shadow] duration-300 ease-expo active:scale-[0.98]";

/**
 * The one primary CTA on the site: a solid midnight pill with a crimson arrow disc. On the light page the
 * darkest element wins the eye; hover turns the pill crimson and the disc white.
 * Opens the enquiry form in a modal (LeadDialog), or jumps to the inline form at the end of the page
 * without JS. `service` pre-selects that service in the form. `tone` is accepted for older call sites;
 * the button looks the same everywhere, which is the point: one look means "start here".
 */
export function StartProject({
  service,
  className,
  label = "Start a project",
}: {
  tone?: Tone;
  service?: string;
  className?: string;
  label?: string;
}) {
  return (
    <a
      href="#enquire"
      data-lead={service ?? ""}
      aria-haspopup="dialog"
      className={cn(
        base,
        "cta-primary bg-midnight pl-6 pr-1.5 text-white shadow-[0_10px_30px_-14px_rgb(24_26_47/0.6)] hover:-translate-y-0.5 hover:bg-accent hover:shadow-[0_18px_40px_-14px_rgb(180_24_45/0.6)]",
        className,
      )}
    >
      {label}
      <span aria-hidden className="cta-disc grid size-9 place-items-center rounded-full bg-accent text-white transition-[rotate,background-color,color] duration-300 ease-expo group-hover:rotate-45 group-hover:bg-white group-hover:text-accent">
        <IconArrowUpRight size={17} stroke={2} />
      </span>
    </a>
  );
}

/** "Available for new projects", with the accent dot. */
export function Availability({ tone = "ink", className }: { tone?: Tone; className?: string }) {
  return (
    <p className={cn("t-label flex items-center gap-2.5", tone === "ember" ? "text-ember-2" : "text-ink-2", className)}>
      <span className="live-dot" aria-hidden />
      Available for new projects
    </p>
  );
}

/** Secondary action: a frosted glass pill. `tone` is accepted for older call sites and no longer changes it. */
export function GhostLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        base,
        "glass px-6 text-ink hover:bg-white/85",
        className,
      )}
    >
      {children}
      <IconArrowUpRight
        size={18}
        stroke={1.75}
        className="transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}

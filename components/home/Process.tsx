import { SectionHead, Accent } from "@/components/ui/Section";
import { StartProject } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const steps = [
  {
    when: "Day 1 · 30 min",
    title: "Free scoping call",
    body: "Your goals, users and budget. No pitch deck required.",
    get: "Honest advice on scope",
  },
  {
    when: "Before kickoff",
    title: "Written proposal",
    body: "Scope, timeline and price in writing before any work starts.",
    get: "A fixed, written quote",
  },
  {
    when: "1-6 weeks",
    title: "Design and build",
    body: "A preview link every week, so you steer while changes are cheap.",
    get: "A preview every week",
  },
  {
    when: "Launch and after",
    title: "Launch and support",
    body: "We go live, train your team and stay on for fixes and improvements.",
    get: "Live product, docs, support",
  },
];

function Step({ s, i }: { s: (typeof steps)[number]; i: number }) {
  const last = i === steps.length - 1;
  return (
    <article
      data-reveal
      style={{ "--d": i } as React.CSSProperties}
      className={cn(
        "flex min-h-[20rem] flex-col rounded-card p-7",
        last ? "tint tint-peach text-ink shadow-[0_30px_70px_-30px_rgb(180_24_45/0.45)]" : "glass",
      )}
    >
      <span
        className={cn(
          "t-label grid size-10 place-items-center rounded-lg",
          last ? "bg-accent text-white" : "bg-ink text-white",
        )}
      >
        {String(i + 1).padStart(2, "0")}
      </span>
      <h3 className="t-h4 mt-10">{s.title}</h3>
      <p className="mt-3 leading-relaxed text-ink-2">{s.body}</p>
      <dl className="mt-auto flex flex-col gap-2 border-t border-ink/10 pt-5 text-sm">
        <dt className="sr-only">When</dt>
        <dd className="t-label text-ink-3">{s.when}</dd>
        <dt className="sr-only">You get</dt>
        <dd className="font-medium">{s.get}</dd>
      </dl>
    </article>
  );
}

/**
 * Four steps laid out as a descending staircase (after the Novasite work-process grid).
 * The space the staircase leaves under step one holds the call to action.
 */
export default function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" className="section container-x relative isolate">
      {/* the glass steps need light behind them */}
      <div aria-hidden className="wash absolute inset-x-0 bottom-0 -z-10 h-[70%]" />
      <SectionHead
        id="process-heading"
        index="04"
        label="Process"
        title={
          <>
            First call to launch, <Accent>in four moves.</Accent>
          </>
        }
        sub="You know the scope and price before we start, and see progress every week."
      />

      <ol className="mt-16 grid gap-3 md:mt-20 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="flex flex-col gap-3 lg:pt-[calc(var(--i)*6.5rem)]" style={{ "--i": i } as React.CSSProperties}>
            <Step s={s} i={i} />
            {i === 0 && (
              <div data-reveal className="hidden flex-1 flex-col justify-end pt-10 lg:flex">
                <p className="t-h4 max-w-[14ch]">
                  Step one is <Accent>free.</Accent>
                </p>
                <StartProject className="mt-6 w-max" label="Request a free call" />
              </div>
            )}
          </li>
        ))}
      </ol>
      <div className="mt-10 lg:hidden">
        <StartProject label="Request a free call" />
      </div>
    </section>
  );
}

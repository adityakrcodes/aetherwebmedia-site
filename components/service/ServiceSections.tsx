import Link from "next/link";
import { IconArrowUpRight, IconCheck } from "@tabler/icons-react";
import type { Service } from "@/lib/services";
import { services } from "@/lib/services";
import { Stage, GiantWord } from "@/components/site/Stage";
import { StartProject, GhostLink, Availability } from "@/components/ui/Button";
import { SectionHead, Accent, Label } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { Mark } from "@/components/brand/Mark";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export function ServiceHero({ s }: { s: Service }) {
  const d = (n: number) => ({ "--d": n }) as React.CSSProperties;
  return (
    <Stage labelledBy="service-heading">
      <div className="flex min-h-[calc(100svh-0.5rem)] flex-col sm:min-h-[calc(100svh-0.75rem)]">
        <div className="container-x relative z-10 flex flex-1 flex-col pt-24 sm:pt-28 lg:pt-32">
          <div className="rise flex items-start justify-between gap-8">
            <nav aria-label="Breadcrumb" className="t-label text-ember-2">
              <Link href="/services" className="transition-colors hover:text-accent">
                Services
              </Link>
              <span className="px-2 text-ember-3">/</span>
              <span className="text-ember">{s.name}</span>
            </nav>
            <dl className="hidden text-right text-sm leading-7 sm:block">
              {s.facts.map((f) => (
                <div key={f.label} className="flex justify-end gap-3">
                  <dt className="text-ember-3">{f.label}</dt>
                  <dd className="text-ember">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid gap-x-10 gap-y-10 pb-10 pt-16 sm:pt-20 lg:mt-auto lg:grid-cols-12 lg:items-end lg:pb-14">
            <h1 id="service-heading" className="t-h1 rise max-w-[13ch] text-balance lg:col-span-6" style={d(1)}>
              {s.headline[0]} <Accent>{s.headline[1]}</Accent>
            </h1>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="t-lead rise max-w-[38ch] text-ember-2" style={d(2)}>
                {s.intro}
              </p>
              <div className="rise mt-8 flex flex-wrap items-center gap-3" style={d(3)}>
                <StartProject tone="ember" service={s.name} />
                <GhostLink href="#process" tone="ember">
                  How we work
                </GhostLink>
              </div>
              <dl className="rise mt-8 grid grid-cols-3 gap-4 border-t border-ember-line pt-6 sm:hidden" style={d(4)}>
                {s.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-xs text-ember-3">{f.label}</dt>
                    <dd className="mt-1 font-medium">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <Availability tone="ember" className="rise mt-8" />
            </div>
          </div>
        </div>
        <GiantWord word={s.word} />
      </div>
    </Stage>
  );
}

export function Builds({ s }: { s: Service }) {
  if (!s.builds) return null;
  return (
    <section aria-labelledby="builds-heading" className="section container-x">
      <SectionHead
        id="builds-heading"
        index="01"
        label="What we build"
        title={
          <>
            Pick one, <Accent>or a mix.</Accent>
          </>
        }
        sub={s.summary}
      />
      <ul className="mt-16 grid gap-x-10 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
        {s.builds.map((b, i) => (
          <li key={b.title} data-reveal style={{ "--d": i % 3 } as React.CSSProperties} className="group border-t border-line py-8">
            <span className="grid size-12 place-items-center rounded-full ring-1 ring-line transition-colors duration-300 group-hover:bg-accent group-hover:text-white group-hover:ring-transparent">
              <Icon name={b.icon} />
            </span>
            <h3 className="t-h4 mt-8">{b.title}</h3>
            <p className="mt-2 max-w-[34ch] leading-relaxed text-ink-2">{b.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Outcomes({ s }: { s: Service }) {
  return (
    <section aria-labelledby="outcomes-heading" className={cn("section container-x", s.builds && "pt-0 md:pt-0")}>
      <SectionHead
        id="outcomes-heading"
        index="02"
        label="Outcomes"
        title={
          <>
            What you can <Accent>count on.</Accent>
          </>
        }
        sub="The standards every build ships with, whatever its size."
      />
      <ul className="mt-16 grid gap-x-10 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
        {s.outcomes.map((o, i) => (
          <li key={o.title} data-reveal style={{ "--d": i % 3 } as React.CSSProperties} className="border-t border-line py-8">
            <Icon name={o.icon} size={24} />
            <h3 className="t-h4 mt-6">{o.title}</h3>
            <p className="mt-2 max-w-[34ch] leading-relaxed text-ink-2">{o.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Included({ s }: { s: Service }) {
  return (
    <section aria-labelledby="included-heading" className="section container-x">
      <div className="tint tint-blush rounded-stage p-6 sm:p-10 lg:p-14">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Label>Included</Label>
            <h2 id="included-heading" data-reveal className="t-h3 mt-6">
              In every project, <Accent>as standard.</Accent>
            </h2>
            <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {s.included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-ink text-paper">
                    <IconCheck size={12} stroke={3} />
                  </span>
                  <span className="text-ink-2">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="t-label text-ink-2">Tools and stack we use</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {s.stack.map((t) => (
                <li key={t} className="rounded-full bg-paper px-4 py-2 text-sm ring-1 ring-line">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-2">
              We pick tools for your problem and your team, not for our portfolio. Prefer something else? Tell us.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Plans({ s }: { s: Service }) {
  return (
    <section id="packages" aria-labelledby="plans-heading" className="section container-x relative isolate pt-0 md:pt-0">
      <div aria-hidden className="wash absolute inset-x-0 bottom-[10%] -z-10 h-[70%]" />
      <SectionHead
        id="plans-heading"
        index="04"
        label={s.plans ? "Packages" : "Scope"}
        title={
          s.plans ? (
            <>
              Packages that start <Accent>where you are.</Accent>
            </>
          ) : (
            <>
              Shaped to <Accent>your scope.</Accent>
            </>
          )
        }
        sub="Every project is tailored after a free call, with the exact scope and timeline in writing."
      />

      {s.plans ? (
        <>
          <ul className="mt-16 grid gap-3 md:mt-20 lg:grid-cols-3">
            {s.plans.map((p, i) => (
              <li
                key={p.name}
                data-reveal
                style={{ "--d": i } as React.CSSProperties}
                className={cn(
                  "relative flex flex-col overflow-hidden rounded-card p-7 sm:p-8",
                  p.featured
                    ? "tint tint-blush ring-2 ring-accent shadow-[0_40px_80px_-36px_rgb(180_24_45/0.55)] lg:-my-4 lg:py-12"
                    : "glass",
                )}
              >
                <div className="relative flex items-center justify-between gap-4">
                  <h3 className="t-sub">{p.name}</h3>
                  {p.featured && <span className="chip border-0 bg-accent font-medium text-white">Most chosen</span>}
                </div>
                <p className={cn("relative mt-3 leading-relaxed", p.featured ? "text-ember-2" : "text-ink-2")}>{p.summary}</p>
                <ul className={cn("relative mt-8 space-y-3 border-t pt-8", p.featured ? "border-ember-line" : "border-line")}>
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[0.95rem]">
                      <Mark className="mt-1 h-3.5" />
                      <span className={p.featured ? "text-ember-2" : "text-ink-2"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <p className={cn("relative mt-8 text-sm", p.featured ? "text-ember-3" : "text-ink-3")}>Best for: {p.bestFor}</p>
                <div className="relative mt-6 pt-2">
                  <StartProject service={s.name} className="w-full justify-start" />
                </div>
              </li>
            ))}
          </ul>
        </>
      ) : (
        s.quote && (
          <div data-reveal className="tint tint-peach mt-16 grid gap-10 rounded-card p-7 text-ink sm:p-10 lg:grid-cols-2 lg:p-14">
            <div>
              <p className="t-h3">{s.quote.title}</p>
              <p className="mt-4 max-w-md leading-relaxed text-ember-2">{s.quote.body}</p>
              <div className="mt-8">
                <StartProject tone="ember" service={s.name} />
              </div>
            </div>
            <div>
              <p className="text-sm text-ember-3">Common projects</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.quote.examples.map((e) => (
                  <li key={e} className="glass rounded-full px-4 py-2 text-sm">
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )
      )}
    </section>
  );
}

export function OtherServices({ current }: { current: string }) {
  const others = services.filter((s) => s.slug !== current);
  return (
    <section aria-labelledby="others-heading" className="container-x pb-28 md:pb-36">
      <Label>
        <span id="others-heading">More from {site.short}</span>
      </Label>
      <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
        {others.map((s) => (
          <li key={s.slug}>
            <Link
              href={`/services/${s.slug}`}
              className="group flex h-full items-center justify-between gap-3 rounded-full bg-paper-2 py-2 pl-5 pr-2 transition-colors duration-300 hover:bg-ink hover:text-paper"
            >
              <span className="text-[0.95rem] font-medium">{s.name}</span>
              <span className="grid size-9 place-items-center rounded-full bg-paper text-ink transition-transform duration-500 ease-expo group-hover:rotate-45">
                <IconArrowUpRight size={16} stroke={1.75} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

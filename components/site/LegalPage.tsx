import { Stage } from "@/components/site/Stage";

export type LegalItem = string | { text: React.ReactNode; sub?: React.ReactNode[] };
export type LegalSection = { title: string; intro?: React.ReactNode; items?: LegalItem[]; note?: React.ReactNode };

/** A policy page: a short stage hero, then numbered sections in a single reading column. */
export function LegalPage({
  title,
  lead,
  updated,
  sections,
}: {
  title: string;
  lead: string;
  updated: string;
  sections: LegalSection[];
}) {
  const id = `${title.toLowerCase().replace(/\s+/g, "-")}-heading`;
  return (
    <>
      <Stage spread="center" reach={0.45} labelledBy={id}>
        <div className="container-x pb-24 pt-32 sm:pt-40 lg:pb-32">
          <p className="rise font-mono text-sm text-ember-3">Last updated {updated}</p>
          <h1
            id={id}
            className="rise mt-4 text-[clamp(2.75rem,7vw,6rem)] font-medium leading-[0.94] tracking-[-0.05em]"
            style={{ "--d": 1 } as React.CSSProperties}
          >
            {title}
          </h1>
          <p className="rise mt-6 max-w-xl text-lg text-ember-2" style={{ "--d": 2 } as React.CSSProperties}>
            {lead}
          </p>
        </div>
      </Stage>

      <article className="container-x py-20 md:py-28">
        <ol className="mx-auto max-w-3xl">
          {sections.map((s, i) => (
            <li key={s.title} className="grid gap-4 border-b border-line py-10 first:border-t md:grid-cols-[4rem_1fr]">
              <span className="font-mono text-sm text-ink-3">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="text-2xl font-medium tracking-[-0.03em] md:text-3xl">{s.title}</h2>
                {s.intro && <p className="mt-4 leading-relaxed text-ink-2">{s.intro}</p>}
                {s.items && (
                  <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-ink-2 marker:text-ink-3">
                    {s.items.map((item, j) => {
                      const { text, sub } = typeof item === "string" ? { text: item, sub: undefined } : item;
                      return (
                        <li key={j}>
                          {text}
                          {sub && (
                            <ul className="mt-3 list-[circle] space-y-2 pl-5">
                              {sub.map((t, k) => (
                                <li key={k}>{t}</li>
                              ))}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
                {s.note && (
                  <p className="mt-6 rounded-card bg-paper-2 p-5 leading-relaxed text-ink-2">
                    <strong className="font-medium text-ink">Note:</strong> {s.note}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </article>
    </>
  );
}

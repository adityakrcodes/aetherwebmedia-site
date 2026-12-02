import { IconPlus } from "@tabler/icons-react";
import { StartProject } from "@/components/ui/Button";
import { Accent, Label } from "@/components/ui/Section";

/** FAQ as native <details>, so it works without JavaScript. Also emits FAQPage structured data. */
export default function Faq({
  faqs,
  heading = (
    <>
      Questions, <Accent>answered.</Accent>
    </>
  ),
  service,
}: {
  faqs: { q: string; a: string }[];
  heading?: React.ReactNode;
  service?: string;
}) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section id="faq" aria-labelledby="faq-heading" className="section container-x">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Label>FAQ</Label>
            <h2 id="faq-heading" data-reveal className="t-h2 mt-6 max-w-[12ch] text-balance">
              {heading}
            </h2>
            <p data-reveal className="t-lead mt-6 max-w-[32ch] text-ink-2">
              Still unsure? Leave your details and we reply within 24 hours.
            </p>
            <div data-reveal className="mt-8">
              <StartProject service={service} />
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              data-reveal
              style={{ "--d": i % 4 } as React.CSSProperties}
              className="group border-b border-line first:border-t"
              open={i === 0}
            >
              <summary className="grid cursor-pointer grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-7">
                <span className="t-label text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-[clamp(1.2rem,1.05rem+0.5vw,1.5rem)] font-normal leading-snug tracking-[-0.01em]">{f.q}</span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full ring-1 ring-line transition-[rotate,background-color,color] duration-300 ease-expo group-open:rotate-45 group-open:bg-accent group-open:text-white group-open:ring-transparent">
                  <IconPlus size={16} stroke={1.75} />
                </span>
              </summary>
              <p className="max-w-[56ch] pb-8 pl-14 leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </section>
  );
}

import { IconCheck, IconX } from "@tabler/icons-react";
import { StartProject } from "@/components/ui/Button";
import { SectionHead, Accent } from "@/components/ui/Section";

const fit = [
  "You need a site or product that brings in customers, not one that just looks good.",
  "You want one team to plan, design and build it, start to finish.",
  "You have an MVP to launch and want real users in weeks, not quarters.",
  "You'd rather see a weekly preview than sit through status meetings.",
  "You want to own the code, designs and accounts outright.",
];

const notFit = [
  "You want the cheapest template that can go live by Friday.",
  "You want account managers between you and the people doing the work.",
  "You want work to start before the scope is agreed in writing.",
];

/** Who the studio is for, and who it isn't. Saves both sides a call that goes nowhere. */
export default function Fit() {
  return (
    <section id="fit" aria-labelledby="fit-heading" className="section container-x">
      <SectionHead
        id="fit-heading"
        index="05"
        label="Fit"
        title={
          <>
            Who we&apos;re for, <Accent>and who we&apos;re not.</Accent>
          </>
        }
        sub="We'd rather tell you now than three weeks into a project."
      />

      <div className="mt-16 grid gap-x-10 gap-y-14 md:mt-20 lg:grid-cols-12">
        <div data-reveal className="lg:col-span-7">
          <h3 className="t-sub flex items-center gap-3 text-ink">
            <span className="grid size-5 place-items-center rounded-full bg-accent text-white">
              <IconCheck size={12} stroke={3} aria-hidden />
            </span>
            A good fit if
          </h3>
          <ul className="mt-6 border-t border-line">
            {fit.map((t) => (
              <li key={t} className="t-lead border-b border-line py-5 text-ink">
                {t}
              </li>
            ))}
          </ul>
          <StartProject className="mt-10" />
        </div>

        <div data-reveal style={{ "--d": 1 } as React.CSSProperties} className="lg:col-span-4 lg:col-start-9">
          <h3 className="t-sub flex items-center gap-3 text-ink-2">
            <span className="grid size-5 place-items-center rounded-full ring-1 ring-inset ring-line">
              <IconX size={12} stroke={2.5} aria-hidden />
            </span>
            Probably not if
          </h3>
          <ul className="mt-6 border-t border-line">
            {notFit.map((t) => (
              <li key={t} className="border-b border-line py-5 leading-relaxed text-ink-3">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

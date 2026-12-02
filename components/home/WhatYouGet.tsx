import {
  IconBrandFigma,
  IconBrandGithub,
  IconBrandGoogle,
  IconBrandNotion,
  IconBrandOpenai,
  IconBrandSlack,
  IconBrandStripe,
  IconBrandVercel,
} from "@tabler/icons-react";
import { Mark } from "@/components/brand/Mark";
import { SectionHead, Accent } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

const BARS = [22, 30, 26, 38, 34, 46, 40, 52, 47, 58, 54, 66, 61, 72, 69, 80, 76, 88];

type Item = {
  word: string;
  label: string;
  body: string;
  tone: string;
  muted: string;
  visual: React.ReactNode;
};

const promises: Item[] = [
  {
    word: "Convert.",
    label: "Built to convert",
    body: "Every page is built around one goal: the next step your visitor should take.",
    tone: "tint-crimson text-white",
    muted: "text-white/85",
    visual: (
      <div className="rounded-2xl bg-white/92 p-5 text-ink shadow-[0_24px_50px_-24px_rgb(24_26_47/0.45)]">
        <p className="t-label text-ink-2">Enquiries</p>
        <div className="mt-4 flex h-24 items-end gap-[5px]">
          {BARS.map((h, i) => (
            <i key={i} className={cn("w-full rounded-full", i > 13 ? "bg-ink" : "bg-ink/20")} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    ),
  },
  {
    word: "Preview.",
    label: "A live link every week",
    body: "See real progress and steer early, instead of waiting for a big reveal at the end.",
    tone: "tint-peach text-ink",
    muted: "text-ink-2",
    visual: (
      <ul className="space-y-2">
        {[
          ["Homepage v3 is ready", "Today 11:50"],
          ["Checkout flow shipped", "Friday 16:20"],
          ["Speed pass complete", "Monday 10:05"],
        ].map(([t, m], i) => (
          <li
            key={t}
            className="glass flex items-center gap-3 rounded-2xl p-3"
            style={{ opacity: 1 - i * 0.28 }}
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-white">
              <Mark className="h-4" />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-medium">{t}</span>
              <span className="block text-xs text-ink-3">Preview · {m}</span>
            </span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    word: "Own it.",
    label: "Everything is yours",
    body: "Code in your repository, designs in your Figma, every account in your name.",
    tone: "tint-navy text-white",
    muted: "text-white/70",
    visual: (
      <pre className="overflow-hidden rounded-2xl bg-white/[0.06] p-5 font-mono text-[12px] leading-6 text-white/70 ring-1 ring-inset ring-white/12">
        {`$ git log --oneline\n`}
        <span className="font-semibold text-accent">a41f2c0</span>
        {` launch: v1.0.0\n`}
        <span className="font-semibold text-accent">9c03b7e</span>
        {` billing: stripe\n`}
        <span className="font-semibold text-accent">51de8aa</span>
        {` auth: roles\n`}
        <span className="text-white">owner: you</span>
      </pre>
    ),
  },
  {
    word: "Scale.",
    label: "Grows with you",
    body: "Typed code, solid hosting, and the tools you already use, connected properly.",
    tone: "tint-wine text-white",
    muted: "text-white/75",
    visual: (
      <ul aria-label="Tools we integrate with" className="grid grid-cols-4 gap-2.5">
        {[
          { Icon: IconBrandStripe, label: "Stripe" },
          { Icon: IconBrandFigma, label: "Figma" },
          { Icon: IconBrandNotion, label: "Notion" },
          { Icon: IconBrandSlack, label: "Slack" },
          { Icon: IconBrandGithub, label: "GitHub" },
          { Icon: IconBrandGoogle, label: "Google" },
          { Icon: IconBrandOpenai, label: "OpenAI" },
          { Icon: IconBrandVercel, label: "Vercel" },
        ].map(({ Icon, label }) => (
          <li key={label} title={label} className="grid aspect-square place-items-center rounded-2xl bg-white/[0.08] text-white ring-1 ring-inset ring-white/15">
            <Icon size={24} stroke={1.5} aria-label={label} />
          </li>
        ))}
      </ul>
    ),
  },
];

/** Four promises as full-width cards that pile up as you scroll (sticky, CSS only). */
export default function WhatYouGet() {
  return (
    <section aria-labelledby="get-heading" className="section container-x">
      <SectionHead
        id="get-heading"
        index="02"
        label="Why Aether"
        title={
          <>
            What you get <Accent>on every project.</Accent>
          </>
        }
        sub="Four promises that hold for a landing page and a SaaS platform alike."
      />

      <ol className="mt-16 space-y-6 md:mt-20">
        {promises.map((p, i) => (
          <li
            key={p.word}
            className={cn("stack-card tint overflow-hidden rounded-stage shadow-[0_-20px_60px_-40px_rgb(24_26_47/0.35)]", p.tone)}
            style={{ "--i": i } as React.CSSProperties}
          >
            <article className="grid min-h-[30rem] gap-10 p-7 sm:p-10 lg:min-h-[34rem] lg:grid-cols-12 lg:p-14">
              <div className="flex flex-col justify-between gap-10 lg:col-span-7">
                <p className={cn("t-label", p.muted)}>
                  {String(i + 1).padStart(2, "0")} / {String(promises.length).padStart(2, "0")} · {p.label}
                </p>
                <h3 className="t-display">{p.word}</h3>
              </div>
              <div className="flex flex-col justify-between gap-8 lg:col-span-5">
                <p className={cn("t-lead max-w-[34ch]", p.muted)}>{p.body}</p>
                <div aria-hidden={p.word !== "Scale." || undefined} className="w-full max-w-sm lg:ml-auto">
                  {p.visual}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

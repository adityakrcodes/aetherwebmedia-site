import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowDown, IconArrowLeft } from "@tabler/icons-react";
import { opening } from "@/lib/opening";
import { Deadline, RoleFacts } from "../opening";
import { site } from "@/lib/site";
import ApplyForm from "./ApplyForm";

const title = opening.title;
const description =
  "Join Aether Web Media for a three-month, part-time, commission-only sales internship from home. Two openings. Apply by 20 January 2027.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: opening.path },
  openGraph: { title, description, url: opening.path, images: ["/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

const application = `mailto:${site.careersEmail}?subject=${encodeURIComponent(`Application for ${title}`)}`;

const responsibilities = [
  "Research potential clients and identify new business opportunities.",
  "Contact prospects by phone, email, WhatsApp and social media.",
  "Ask clients about their goals and explain which studio services could help.",
  "Schedule meetings and demos, and help prepare proposals and quotations.",
  "Follow up with interested clients, close sales and build lasting relationships.",
  "Keep lead details, conversations and next steps up to date in the CRM.",
  "Share a daily activity and progress report with the team.",
];

export default function InternshipPage() {
  return (
    <article className="relative isolate">
      <div aria-hidden className="aurora-stage careers-hero absolute inset-x-2 top-2 -z-10 h-[25rem] rounded-stage sm:inset-x-3 sm:top-3" />
      <div className="mx-auto max-w-6xl px-6 pb-10 pt-24 sm:px-11 sm:pt-32">
        <Link href="/careers" className="inline-flex items-center gap-2 py-2 font-bold text-ink-2 hover:text-accent">
          <IconArrowLeft aria-hidden size={18} /> All openings
        </Link>
        <div className="mt-6 grid gap-9 lg:grid-cols-[minmax(0,1fr)_22rem] lg:grid-rows-[auto_1fr] lg:gap-x-16">
          <header>
            <h1 className="t-h1 mb-6 text-[clamp(2.15rem,8vw,4rem)] text-balance lg:text-[clamp(3rem,4.6vw,3.5rem)]">
              {title}
            </h1>
            <RoleFacts />
          </header>

          <aside className="self-start rounded-card bg-navy p-6 text-white sm:p-8 lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <h2 className="t-label text-peach">Commission only</h2>
            <p className="t-h4 mt-3 tabular-nums">Up to {opening.monthlyCommissionCap} per month</p>
            <p className="mt-3 leading-relaxed text-white/90">
              You earn commission on the sales you close. There’s no guaranteed minimum.
            </p>
            <dl className="mt-5 space-y-3">
              {[
                ["Start date", "Immediately"],
                ["Apply by", <Deadline key="deadline" />],
              ].map(([label, value]) => (
                <div key={String(label)} className="flex flex-wrap justify-between gap-x-3 border-t border-white/20 pt-3">
                  <dt className="text-white/80">{label}</dt>
                  <dd className="font-bold">{value}</dd>
                </div>
              ))}
            </dl>
            <a
              href="#apply"
              className="t-label mt-7 flex min-h-12 items-center justify-center gap-3 rounded-full bg-peach text-midnight transition-colors hover:bg-white"
            >
              Apply now <IconArrowDown aria-hidden size={18} />
            </a>
          </aside>

          <div className="min-w-0 divide-y divide-line text-base leading-relaxed text-ink-2 sm:text-lg lg:col-start-1 lg:row-start-2 [&>section]:py-8">
            <section className="border-t border-line">
              <h2 className="t-h3 mb-5 text-ink">What you’ll do</h2>
              <ul className="list-disc space-y-2 pl-5 marker:text-accent">
                {responsibilities.map((task) => <li key={task} className="pl-2">{task}</li>)}
              </ul>
            </section>
            <section className="space-y-4">
              <h2 className="t-h3 text-ink">Who can apply</h2>
              <p>
                You’ll need to work from home part-time for three months and start between
                21 December 2026 and 25 January 2027. We welcome first-time applicants and women
                starting or returning to their careers.
              </p>
              <h3 className="t-h4 pt-3 text-ink">Skills and experience</h3>
              <p>
                You’ll need skills in business development, lead generation, sales and client relationship
                management (CRM). You should be able to communicate clearly in spoken and written English.
              </p>
              <p>
                We look for people who take initiative, feel confident talking to clients, keep their
                follow-ups organised and enjoy learning. Experience in sales, telecalling, marketing or
                customer service is a plus.
              </p>
            </section>
            <section>
              <h2 className="t-h3 mb-4 text-ink">Pay and perks</h2>
              <ul className="list-disc space-y-2 pl-5 marker:text-accent">
                <li>Earn up to {opening.monthlyCommissionCap} per month in commission on sales you close.</li>
                <li>Flexible working hours</li>
                <li>Internship certificate</li>
                <li>Letter of recommendation</li>
              </ul>
            </section>
            <section>
              <h2 className="t-h3 mb-4 text-ink">About {site.name}</h2>
              <p>
                We’re a design and engineering studio in Bangalore. We build websites, SaaS products,
                custom software and mobile apps for growing businesses. Our team also handles UI/UX design,
                branding, SEO and performance marketing. We share weekly previews with founders and their
                teams as we build products that load quickly, rank well and turn visitors into customers.
              </p>
            </section>
            <section id="apply" className="scroll-mt-24">
              <h2 className="t-h3 mb-4 text-ink">Apply</h2>
              <p className="mb-8">
                Apply by <Deadline />. It takes about ten minutes. Have your CV ready as a PDF or Word file.
                Trouble with the form? Email{" "}
                <a href={application} className="font-bold text-accent underline underline-offset-4">{site.careersEmail}</a>.
              </p>
              <ApplyForm />
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}

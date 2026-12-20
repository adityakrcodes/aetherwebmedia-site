import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { Stage } from "@/components/site/Stage";
import { Accent, Label } from "@/components/ui/Section";
import { site } from "@/lib/site";
import { opening } from "@/lib/opening";
import { Deadline, RoleFacts } from "./opening";

const title = `Careers at ${site.name}`;
const description = "Explore current openings at our Bangalore design and engineering studio.";

export const metadata: Metadata = {
  title: "Careers",
  description,
  alternates: { canonical: "/careers" },
  openGraph: { title, description, url: "/careers", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export default function CareersPage() {
  return (
    <>
      <Stage labelledBy="careers" className="careers-hero">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-28 sm:px-8 sm:pb-14 sm:pt-40">
          <Label>Careers</Label>
          <h1 id="careers" className="t-h1 mt-6">Work with <Accent>Aether.</Accent></h1>
          <p className="t-lead mt-6 max-w-[52ch] text-ink-2">
            We’re a design and engineering studio in Bangalore. We work directly with founders to
            build websites, apps and software for growing businesses.
          </p>
        </div>
      </Stage>

      <section aria-labelledby="openings" className="mx-auto max-w-6xl px-6 pb-12 pt-8 sm:px-11 sm:pt-12">
        <h2 id="openings" className="t-h3 mb-6">Open roles</h2>
        <Link
          href={opening.path}
          className="group block rounded-card border border-line bg-white p-5 transition-colors hover:border-accent focus-visible:outline-accent sm:p-9"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="t-h4 mb-5 text-balance">{opening.title}</h3>
              <RoleFacts />
            </div>
            <span className="t-label inline-flex shrink-0 items-center gap-3 self-start lg:self-center">
              View role
              <span className="grid size-11 place-items-center rounded-full bg-midnight text-white transition-colors group-hover:bg-accent">
                <IconArrowRight aria-hidden size={20} />
              </span>
            </span>
          </div>
          <div className="mt-6 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line pt-5 text-ink-2">
            <p><strong className="text-ink">Commission only</strong> · Up to {opening.monthlyCommissionCap} per month</p>
            <p>Apply by <strong className="text-ink"><Deadline /></strong></p>
          </div>
        </Link>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { Stage, CtaStage } from "@/components/site/Stage";
import { ServiceList } from "@/components/home/Services";
import { StartProject } from "@/components/ui/Button";
import { Accent, Label } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, software and SaaS development, mobile apps, UI/UX design, branding and SEO. One studio, from first idea to growth.",
  alternates: { canonical: "/services" },
};

export default function ServicesIndex() {
  return (
    <>
      <Stage labelledBy="services-index-heading">
        <div className="container-x grid gap-10 pb-36 pt-32 sm:pt-40 lg:grid-cols-12 lg:items-end lg:pb-48">
          <div className="lg:col-span-8">
            <Label tone="ember" className="rise">
              Services
            </Label>
            <h1
              id="services-index-heading"
              className="t-h1 rise mt-8 max-w-[13ch] text-balance"
              style={{ "--d": 1 } as React.CSSProperties}
            >
              Everything it takes <Accent>to launch and grow.</Accent>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="t-lead rise max-w-[34ch] text-ember-2" style={{ "--d": 2 } as React.CSSProperties}>
              Websites and software are our core. Design, branding and marketing make them work harder.
            </p>
            <div className="rise mt-8" style={{ "--d": 3 } as React.CSSProperties}>
              <StartProject tone="ember" />
            </div>
          </div>
        </div>
      </Stage>

      <section aria-label="All services" className="section container-x">
        <ServiceList />
      </section>

      <CtaStage />
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService, services, type VisualKey } from "@/lib/services";
import { site } from "@/lib/site";
import { ServiceHero, Builds, Outcomes, Included, Plans, OtherServices } from "@/components/service/ServiceSections";
import ProcessScroller from "@/components/service/ProcessScroller";
import WebVisual from "@/components/service/visuals/WebVisual";
import SoftwareVisual from "@/components/service/visuals/SoftwareVisual";
import AppVisual from "@/components/service/visuals/AppVisual";
import DesignVisual from "@/components/service/visuals/DesignVisual";
import BrandVisual from "@/components/service/visuals/BrandVisual";
import GrowthVisual from "@/components/service/visuals/GrowthVisual";
import Work from "@/components/home/Work";
import Faq from "@/components/site/Faq";
import { CtaStage } from "@/components/site/Stage";
import { SectionHead, Accent } from "@/components/ui/Section";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const url = `/services/${s.slug}`;
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: `${s.metaTitle} | ${site.name}`, description: s.metaDescription, url, images: ["/og.png"] },
    twitter: {
      card: "summary_large_image",
      title: `${s.metaTitle} | ${site.name}`,
      description: s.metaDescription,
      images: ["/og.png"],
    },
  };
}

// Only the visual for the current page is rendered, so only its client code is sent.
const visuals: Record<VisualKey, React.ReactNode> = {
  web: <WebVisual />,
  software: <SoftwareVisual />,
  app: <AppVisual />,
  design: <DesignVisual />,
  brand: <BrandVisual />,
  growth: <GrowthVisual />,
};

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.metaDescription,
    url: `${site.url}/services/${s.slug}`,
    provider: { "@type": "ProfessionalService", name: site.name, url: site.url },
  };

  return (
    <>
      <ServiceHero s={s} />
      <Builds s={s} />
      <Outcomes s={s} />

      <section id="process" aria-labelledby="process-heading" className="section container-x pb-12 md:pb-12">
        <SectionHead
          id="process-heading"
          index="03"
          label="Process"
          title={
            <>
              {s.processTitle} <Accent>in six steps.</Accent>
            </>
          }
          sub="Something real to review at the end of every step."
        />
        <div className="mt-12">
          <ProcessScroller steps={s.process} visual={visuals[s.visual]} title={s.processTitle} />
        </div>
      </section>

      <Included s={s} />
      <Plans s={s} />
      {s.work && (
        <Work
          items={s.work}
          index="05"
          className="pt-0 md:pt-0"
          heading={
            <>
              Recent <Accent>work.</Accent>
            </>
          }
        />
      )}
      <Faq
        faqs={s.faqs}
        service={s.name}
        heading={
          <>
            {s.name}, <Accent>answered.</Accent>
          </>
        }
      />
      <OtherServices current={s.slug} />
      <CtaStage service={s.name} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}

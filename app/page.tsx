import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Proof from "@/components/home/Proof";
import Statement from "@/components/home/Statement";
import Services from "@/components/home/Services";
import WhatYouGet from "@/components/home/WhatYouGet";
import Work from "@/components/home/Work";
import Process from "@/components/home/Process";
import Fit from "@/components/home/Fit";
import Faq from "@/components/site/Faq";
import { CtaStage } from "@/components/site/Stage";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const faqs = [
  {
    q: "What do you build?",
    a: "Mostly websites and software: marketing sites, stores, web apps, SaaS products and internal tools. Plus mobile apps, UI/UX, branding and marketing around them.",
  },
  {
    q: "How much does a project cost?",
    a: "Every project is quoted on its scope. After a free call you get a written proposal with scope, timeline and cost, before any work starts.",
  },
  {
    q: "How long does it take?",
    a: "Landing page: 1-2 weeks. Marketing site: 2-4 weeks. SaaS MVP: 4-6 weeks. Bigger platforms ship in phases so you launch sooner.",
  },
  {
    q: "Do I own the code and designs?",
    a: "Yes, completely. Code lives in your repository, designs in your Figma, and every account is in your name.",
  },
  {
    q: "How do we work together?",
    a: "Directly with the designers and engineers on your project, with a weekly preview link, a shared board and quick replies on email or chat.",
  },
  {
    q: "What happens after launch?",
    a: "A support window for fixes is included. After that, keep us on monthly or take it in-house with full documentation.",
  },
];

export default function Home() {
  return (
    <>
      <Hero />
      <Proof />
      <Statement />
      <Services />
      <WhatYouGet />
      <Work />
      <Process />
      <Fit />
      <Faq faqs={faqs} />
      <CtaStage />
    </>
  );
}

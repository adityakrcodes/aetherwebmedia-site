import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/site/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `What information ${site.name} collects on this site, how it is used, and how to have it deleted.`,
  alternates: { canonical: "/privacy-policy" },
};

const mail = (address: string) => (
  <a href={`mailto:${address}`} className="text-ink underline underline-offset-4">
    {address}
  </a>
);

const sections: LegalSection[] = [
  {
    title: "What we collect",
    items: [
      "When you send an enquiry: your name, email, phone number, the services you pick and, if you choose, a rough budget.",
      "When you apply for a role: the details in the application form and your CV.",
      "With either form: the page you sent it from, your IP address and your browser type. With an enquiry, also the ad or campaign that brought you here.",
      "As you browse: pages viewed, approximate location, device type and similar usage data, collected through cookies.",
    ],
  },
  {
    title: "How we use it",
    items: [
      "To reply to your enquiry, prepare a proposal and deliver the work you ask for.",
      "To review job applications.",
      "To understand how the site is used and improve it.",
      "To measure our advertising and show relevant ads.",
      "To prevent spam and abuse.",
    ],
    note: "We do not sell your personal information.",
  },
  {
    title: "Analytics and advertising",
    intro:
      "We use Google Analytics and may use Google Ads and the Meta Pixel. These services set cookies or similar identifiers to tell us which pages and ads lead to enquiries, and may use them to show you our ads on Google, Facebook and Instagram.",
    items: [
      "You can block or delete cookies in your browser settings. The site and its forms still work.",
      "You can control ad personalisation in your Google and Meta account settings.",
    ],
  },
  {
    title: "Who we share it with",
    intro:
      "Only the service providers that help us run the site, store enquiries, communicate with you and measure advertising, including Google, Meta and our hosting provider, Cloudflare. They may process data outside your country. We may also share information where the law requires it.",
  },
  {
    title: "How long we keep it",
    intro:
      "As long as we need it to handle your enquiry, application or project, and to meet our legal and accounting obligations. You can ask us to delete it sooner.",
  },
  {
    title: "Your choices",
    intro: (
      <>
        To see, correct or delete the information we hold about you, or to stop hearing from us, email {mail(site.email)}.
        For job applications, email {mail(site.careersEmail)}.
      </>
    ),
  },
  {
    title: "Changes to this policy",
    intro: "We may update this Privacy Policy. The date at the top of this page shows when it last changed.",
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      lead="What we collect when you visit or contact us, why we collect it, and how to have it deleted."
      updated="December 2026"
      sections={sections}
    />
  );
}

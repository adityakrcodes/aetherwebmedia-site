import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/site/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: `When ${site.name} offers refunds, how to request one, and which services are non-refundable.`,
  alternates: { canonical: "/refund-policy" },
};

/** Business terms the original draft left as placeholders. Confirm before relying on them. */
const REQUEST_WINDOW_DAYS = 7;
const PROCESSING_BUSINESS_DAYS = "1–2";
const PHONE = "+91 97981 80179";

const link = "text-ink underline underline-offset-4";

const sections: LegalSection[] = [
  {
    title: "Our approach",
    intro:
      "We aim to deliver high-quality work to every client, but we understand unforeseen circumstances can arise. This policy sets out when refunds and credits are available.",
  },
  {
    title: "Refund eligibility",
    intro: "Refunds are considered case by case. To be eligible, all of the following must be true:",
    items: [
      "The service has not been started or substantially completed.",
      `The refund request is made within ${REQUEST_WINDOW_DAYS} days of the original payment date.`,
      "The reason for the refund is valid and documented.",
    ],
  },
  {
    title: "Refund process",
    intro: (
      <>
        To request a refund, email{" "}
        <a href={`mailto:${site.email}`} className={link}>
          {site.email}
        </a>{" "}
        or message us on WhatsApp at{" "}
        <a href={`https://wa.me/${PHONE.replace(/\D/g, "")}`} className={link} target="_blank" rel="noopener noreferrer">
          {PHONE}
        </a>
        , with:
      </>
    ),
    items: ["Your name", "Your order or invoice number", "A detailed explanation of the reason for the request"],
    note: `We review every request and respond within ${PROCESSING_BUSINESS_DAYS} business days. Approved refunds are issued to the original payment method.`,
  },
  {
    title: "Non-refundable services",
    items: [
      "Custom design work, development services and digital marketing campaigns are non-refundable once work has started.",
      <>
        Advance payments follow the terms in our{" "}
        <Link href="/payment-policy" className={link}>
          Payment Policy
        </Link>
        .
      </>,
      "See the specific terms of each service or proposal for its refund eligibility.",
    ].map((text) => ({ text })),
  },
  {
    title: "Changes to this policy",
    intro: "We may update this Refund Policy at any time. Any changes will be communicated to our clients.",
  },
];

export default function RefundPolicy() {
  return (
    <LegalPage
      title="Refund Policy"
      lead="When refunds are available, how to request one, and which services can't be refunded once work begins."
      updated="December 2026"
      sections={sections}
    />
  );
}

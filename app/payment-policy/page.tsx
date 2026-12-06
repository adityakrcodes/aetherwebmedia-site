import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/site/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Payment Policy",
  description: `How payments, schedules, invoicing and late fees work for projects with ${site.name}.`,
  alternates: { canonical: "/payment-policy" },
};

const b = (t: string) => <strong className="font-medium text-ink">{t}</strong>;

const sections: LegalSection[] = [
  {
    title: "Advance payment",
    items: [
      <>
        A minimum advance payment of {b("30% of the total project cost")} is required before any work begins. It secures
        the project slot and covers initial project expenses.
      </>,
      <>
        The advance payment is {b("non-refundable")} once the project has started, except where {site.name} is unable to
        deliver the agreed services.
      </>,
    ].map((text) => ({ text })),
  },
  {
    title: "Payment schedule",
    items: [
      {
        text: "The remaining 70% is paid on the following schedule:",
        sub: [
          "50% of the remaining balance is due at the project midpoint, or on completion of significant milestones as defined in the project timeline.",
          "The final 20% is due on project completion, before final delivery of assets or deployment.",
        ],
      },
    ],
    note: "The payment schedule may vary with the scope and duration of the project. Any change to the schedule will be communicated to the client in writing.",
  },
  {
    title: "Late payment and interest charges",
    items: [
      {
        text: (
          <>
            Payments must be completed by the due dates in the project schedule. A {b("grace period of 10 days")} from the
            due date is given before any penalty applies.
          </>
        ),
      },
      {
        text: <>If payment is delayed beyond the grace period, {b("late fees or interest charges apply")} as follows:</>,
        sub: [
          <>
            Interest of {b("1.5% per month (18% per annum)")} on the outstanding balance, from the 11th day after the due
            date.
          </>,
          <>
            Where the client is an MSME, interest is calculated at {b("three times the prevailing bank rate")} notified by
            the Reserve Bank of India (RBI) under the MSMED Act, 2006.
          </>,
        ],
      },
    ],
  },
  {
    title: "Non-payment consequences",
    items: [
      {
        text: <>If payment is not made within {b("30 days after the due date")}, {site.name} reserves the right to:</>,
        sub: [
          "Suspend ongoing work, or take down delivered services (such as websites or digital products) until payment is completed.",
          "Issue a legal notice to recover dues, along with any legal expenses incurred.",
        ],
      },
    ],
  },
  {
    title: "Invoicing and payment methods",
    items: [
      "Invoices are sent electronically on completion of each payment milestone.",
      <>Payments can be made by {b("bank transfer, credit card, or any other agreed payment method")}.</>,
    ].map((text) => ({ text })),
  },
  {
    title: "Refunds and cancellations",
    items: [
      `Refunds of advance payments are only considered if ${site.name} fails to deliver the services within the agreed project scope.`,
      "Clients may cancel a project at any time, but all payments made up to that point are non-refundable.",
    ],
  },
  {
    title: "Dispute resolution",
    items: [
      <>
        Payment disputes are first handled amicably through {b("negotiation")}. If unresolved, they are governed by{" "}
        {b("the laws of India")}, with proceedings held in the jurisdiction of {b("Bengaluru, India")}.
      </>,
    ].map((text) => ({ text })),
  },
];

export default function PaymentPolicy() {
  return (
    <LegalPage
      title="Payment Policy"
      lead="How advance payments, milestones, invoicing and late fees work on every project we take on."
      updated="December 2026"
      sections={sections}
    />
  );
}

"use client";

import { Accordion } from "radix-ui";
import { Plus } from "lucide-react";

export type Faq = { question: string; answer: string };

export default function FaqAccordion({
  faqs,
  headingLevel: Heading = "h3",
}: {
  faqs: Faq[];
  /** Heading element for each question; pick the level that follows the page outline. */
  headingLevel?: "h2" | "h3" | "h4";
}) {
  return (
    <Accordion.Root type="single" collapsible className="space-y-4">
      {faqs.map((faq) => (
        <Accordion.Item
          key={faq.question}
          value={faq.question}
          className="overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 focus-within:border-brand/60 data-[state=open]:border-brand/40 motion-reduce:transition-none"
        >
          <Accordion.Header asChild>
            <Heading>
              <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-lg font-semibold text-ink transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus motion-reduce:transition-none">
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-surface-raised text-ink-muted transition-colors group-data-[state=open]:border-brand/40 group-data-[state=open]:text-brand"
                >
                  <Plus className="h-4 w-4 transition-transform duration-300 group-data-[state=open]:rotate-45 motion-reduce:transition-none" />
                </span>
              </Accordion.Trigger>
            </Heading>
          </Accordion.Header>
          <Accordion.Content className="faq-content overflow-hidden">
            <p className="px-6 pb-6 text-ink-muted">{faq.answer}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

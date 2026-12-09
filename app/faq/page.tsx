import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Button, Card, GradientText, Reveal } from "@/components/ui";
import FaqAccordion from "./FaqAccordion";
import type { Faq } from "./FaqAccordion";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Find answers to common questions about our services.",
};

const faqs: Faq[] = [
  {
    question: "What services do you offer?",
    answer:
      "We offer Notion workspace audits, custom template creation, and consulting services to help you optimize your Notion workspace.",
  },
  {
    question: "How long does a typical audit take?",
    answer:
      "Most audits are completed within 3-5 business days after we receive all necessary access and information.",
  },
  {
    question: "Do you offer custom template development?",
    answer:
      "Yes! We can create custom Notion templates tailored to your specific needs and workflows.",
  },
  {
    question: "What's your pricing structure?",
    answer:
      "Pricing varies based on the scope of work. Please visit our contact page for more details or to request a custom quote.",
  },
  {
    question: "How do I get started?",
    answer:
      "Simply fill out the contact form with details about your project, and we'll get back to you within 24 hours to discuss next steps.",
  },
];

export default function FAQPage() {
  return (
    <main>
      <PageHero
        labelledBy="faq-title"
        fade="h-32"
        className="max-w-4xl pb-16 text-center md:pb-20 lg:px-8"
      >
        <h1
          id="faq-title"
          className="text-balance text-[clamp(2.4rem,6vw,4.25rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
        >
          Frequently Asked <GradientText serif>Questions</GradientText>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-muted md:text-xl">
          Find answers to common questions about our services
        </p>
      </PageHero>

      <section className="mx-auto max-w-3xl px-6 pb-24 md:pb-32 lg:px-8">
        <Reveal>
          <FaqAccordion faqs={faqs} headingLevel="h2" />
        </Reveal>

        <Reveal className="mt-12">
          <Card spotlight className="text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">Still have questions?</h2>
            <p className="mx-auto mt-3 max-w-md text-ink-muted">
              Reach out through the contact form and we&apos;ll get back to you.
            </p>
            <div className="mt-6">
              <Button href="/contact">Contact Us</Button>
            </div>
          </Card>
        </Reveal>
      </section>
    </main>
  );
}

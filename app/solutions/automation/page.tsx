import type { Metadata } from "next";
import {
  BarChart,
  Bot,
  Calendar,
  Code,
  Cpu,
  Database,
  FileText,
  LayoutGrid,
  Mail,
  MessageSquare,
  Users,
  Zap,
} from "lucide-react";
import { Card, GradientText, Marquee, Reveal, Section } from "@/components/ui";
import { PricingCard } from "@/components/solutions/PricingCard";
import { SolutionCta } from "@/components/solutions/SolutionCta";
import { SolutionHero } from "@/components/solutions/SolutionHero";
import FaqAccordion from "@/app/faq/FaqAccordion";
import type { Faq } from "@/app/faq/FaqAccordion";
import { CONTACT_EMAIL } from "@/lib/contact";

const AUTOMATION_CONTACT = "/contact?type=general";

const services = [
  {
    icon: <Zap className="h-6 w-6 text-automation" aria-hidden="true" />,
    title: "AI Workflow Automation",
    description: "Smart automations that connect Notion with your favorite tools using AI.",
    price: "From $1,000",
    features: [
      "Custom AI workflow design",
      "Zapier/Make integration",
      "Basic prompt engineering",
      "1-hour training session",
    ],
    popular: true,
    cta: { label: "Get Started", href: AUTOMATION_CONTACT },
  },
  {
    icon: <Bot className="h-6 w-6 text-automation" aria-hidden="true" />,
    title: "AI Agent Implementation",
    description: "Deploy Notion AI Agents to automate complex tasks and workflows.",
    price: "From $3,000",
    features: [
      "Custom AI Agent setup",
      "Multi-step automations",
      "Advanced prompt engineering",
      "Team training included",
    ],
    popular: false,
    cta: { label: "Learn More", href: AUTOMATION_CONTACT },
  },
  {
    icon: <Cpu className="h-6 w-6 text-automation" aria-hidden="true" />,
    title: "Enterprise AI Solutions",
    description: "End-to-end automation solutions for growing businesses.",
    price: "Custom Pricing",
    priceNote: "",
    features: ["Custom development", "API integrations", "ROI tracking", "Ongoing support"],
    popular: false,
    cta: { label: "Contact Sales", href: `mailto:${CONTACT_EMAIL}` },
  },
];

const integrations = [
  { name: "Google Workspace", icon: LayoutGrid },
  { name: "Slack", icon: MessageSquare },
  { name: "Jira", icon: Database },
  { name: "Gmail", icon: Mail },
  { name: "Google Calendar", icon: Calendar },
  { name: "Google Sheets", icon: FileText },
  { name: "Microsoft Teams", icon: Users },
  { name: "Custom APIs", icon: Code },
];

const useCases = [
  {
    title: "Automated Meeting Notes",
    description: "AI-powered meeting summaries directly in Notion",
    benefits: "Saves 2-3 hours per week",
    icon: FileText,
  },
  {
    title: "Data Sync & Enrichment",
    description: "Keep your Notion databases in sync with other tools",
    benefits: "Eliminates manual data entry",
    icon: Database,
  },
  {
    title: "AI-Powered Triage",
    description: "Automatically categorize and prioritize tasks",
    benefits: "Improves team efficiency by 30%",
    icon: BarChart,
  },
  {
    title: "Document Processing",
    description: "Extract and structure information from documents",
    benefits: "Process documents 10x faster",
    icon: FileText,
  },
];

const faqs: Faq[] = [
  {
    question: "What tools can you integrate with Notion?",
    answer:
      "We can integrate Notion with virtually any tool that has an API, including Google Workspace, Slack, Jira, and many more. We also work with custom APIs for specialized business needs.",
  },
  {
    question: "How long does implementation take?",
    answer:
      "Most automations can be set up within 1-2 weeks, depending on complexity. We'll provide a detailed timeline after our initial consultation.",
  },
  {
    question: "Do you provide training and support?",
    answer:
      "Yes! Every solution includes training for your team, and we offer ongoing support plans to ensure your automations continue to meet your needs.",
  },
];

export const metadata: Metadata = {
  title: "AI Automation",
  description:
    "Connect Notion with AI and your favorite tools to automate repetitive tasks and unlock new possibilities.",
};

export default function AutomationSolutions() {
  return (
    <main>
      <SolutionHero
        accent="automation"
        eyebrow="AI-Powered Automation"
        title={
          <>
            Supercharge Your Workflow with <GradientText serif>AI</GradientText>
          </>
        }
        subtitle="Connect Notion with AI and your favorite tools to automate repetitive tasks and unlock new possibilities."
        cta={{ label: "Explore Solutions", href: "#solutions" }}
        secondaryCta={{ label: "Book a Demo", href: AUTOMATION_CONTACT }}
      />

      <section aria-label="Integrations with your favorite tools" className="relative border-b border-line py-10">
        <p className="mb-6 text-center font-mono text-xs font-medium uppercase tracking-widest text-ink-muted">
          Integrations with your favorite tools
        </p>
        <Marquee duration={40}>
          {integrations.map(({ name, icon: Icon }) => (
            <span
              key={name}
              className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink-muted"
            >
              <Icon className="h-4 w-4 text-automation" aria-hidden="true" />
              {name}
            </span>
          ))}
        </Marquee>
      </section>

      <Section
        eyebrow="Use cases"
        title="Popular Automation Use Cases"
        subtitle="Discover how AI can transform your Notion workspace"
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {useCases.map(({ title, description, benefits, icon: Icon }, index) => (
            <Reveal key={title} delay={index * 0.08} className="h-full">
              <Card as="article" accent="automation" spotlight className="h-full">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-automation/30 bg-automation/10">
                  <Icon className="h-6 w-6 text-automation" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">{title}</h3>
                <p className="mt-3 text-ink-muted">{description}</p>
                <p className="mt-4 text-sm font-medium text-automation">
                  <span aria-hidden="true">✓ </span>
                  {benefits}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        id="solutions"
        eyebrow="Pricing"
        title="AI Automation Solutions"
        subtitle="Choose the level of automation that fits your needs"
        className="scroll-mt-24 border-y border-line"
      >
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.1} className="h-full">
              <PricingCard
                accent="automation"
                icon={service.icon}
                title={service.title}
                description={service.description}
                price={service.price}
                priceNote={service.priceNote}
                features={service.features}
                cta={service.cta}
                popular={service.popular}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="faq" eyebrow="FAQ" title="Frequently Asked Questions">
        <div className="mx-auto max-w-3xl">
          <FaqAccordion faqs={faqs} />
        </div>
      </Section>

      <SolutionCta
        accent="automation"
        title="Ready to automate your workflow?"
        description="Schedule a free consultation to discuss how we can help you implement AI automation in your Notion workspace."
        primary={{ label: "Get Started", href: AUTOMATION_CONTACT }}
        secondary={{ label: "Email Us", href: `mailto:${CONTACT_EMAIL}` }}
      />
    </main>
  );
}

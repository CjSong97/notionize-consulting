import type { Metadata } from "next";
import { Check, Database, LayoutDashboard, Lightbulb, Search, Zap } from "lucide-react";
import { Card, GradientText, Reveal, Section } from "@/components/ui";
import { Timeline } from "@/components/home/Timeline";
import type { TimelineStep } from "@/components/home/Timeline";
import { PricingCard } from "@/components/solutions/PricingCard";
import { SolutionCta } from "@/components/solutions/SolutionCta";
import { SolutionHero } from "@/components/solutions/SolutionHero";
import FaqAccordion from "@/app/faq/FaqAccordion";
import type { Faq } from "@/app/faq/FaqAccordion";
import { CONTACT_EMAIL } from "@/lib/contact";

const AUDIT_CONTACT = "/contact?type=audit";

const auditTypes = [
  {
    icon: <LayoutDashboard className="h-6 w-6 text-audits" aria-hidden="true" />,
    title: "Single Workflow Audit",
    description: "Optimize a specific workflow or process in your Notion workspace.",
    price: "From $75",
    features: [
      "45-60 minute audit call",
      "1-page improvement plan",
      "3 quick win implementations",
      "Before/after screenshots",
    ],
    cta: "Book Workflow Audit",
    popular: false,
  },
  {
    icon: <Database className="h-6 w-6 text-audits" aria-hidden="true" />,
    title: "Complete Workspace Audit",
    description: "Comprehensive review of your entire Notion workspace structure.",
    price: "From $250",
    features: [
      "60-90 minute audit call",
      "Detailed improvement roadmap",
      "5+ quick win implementations",
      "Database optimization",
      "Template recommendations",
    ],
    cta: "Book Full Audit",
    popular: true,
  },
];

const benefits = [
  {
    icon: <Zap className="h-6 w-6 text-audits" aria-hidden="true" />,
    title: "Immediate Productivity Boost",
    description: "Walk away with 3+ quick wins that will save you hours every week.",
  },
  {
    icon: <Search className="h-6 w-6 text-audits" aria-hidden="true" />,
    title: "Expert Insights",
    description:
      "Get personalized recommendations from Notion experts who've helped 100+ businesses.",
  },
  {
    icon: <LayoutDashboard className="h-6 w-6 text-audits" aria-hidden="true" />,
    title: "Structured Approach",
    description: "Clear, actionable plan to transform your workspace from messy to magnificent.",
  },
];

const processSteps: TimelineStep[] = [
  {
    number: "01",
    title: "Discovery Call",
    description: "We'll discuss your current Notion setup and pain points.",
    icon: <Search className="h-6 w-6 text-audits" aria-hidden="true" />,
  },
  {
    number: "02",
    title: "Workshop Session",
    description: "Live audit of your workspace with real-time improvements.",
    icon: <Lightbulb className="h-6 w-6 text-audits" aria-hidden="true" />,
  },
  {
    number: "03",
    title: "Quick Wins",
    description: "Immediate improvements you can implement right away.",
    icon: <Zap className="h-6 w-6 text-audits" aria-hidden="true" />,
  },
  {
    number: "04",
    title: "Deliverables",
    description: "Receive your customized improvement plan and next steps.",
    icon: <Check className="h-6 w-6 text-audits" aria-hidden="true" />,
  },
];

const faqs: Faq[] = [
  {
    question: "What happens during the audit call?",
    answer:
      "We'll screen share your Notion workspace and go through your current setup. You'll get immediate feedback and we'll implement quick wins on the spot. The session is recorded for your reference.",
  },
  {
    question: "What if I need more help after the audit?",
    answer:
      "Many clients choose to continue with our implementation services after their audit. We offer various support packages to help you implement all recommended changes.",
  },
  {
    question: "How quickly can I book an audit?",
    answer:
      "We typically have availability within 3-5 business days. Send us a request through the contact form and we'll suggest time slots that work with your schedule.",
  },
];

export const metadata: Metadata = {
  title: "Notion Audits",
  description:
    "Get expert insights to optimize your Notion workspace for maximum productivity.",
};

export default function AuditSolutions() {
  return (
    <main>
      <SolutionHero
        accent="audits"
        eyebrow="30-Minute Notion Cleanup"
        title={
          <>
            Notion Workspace <GradientText serif>Audit</GradientText>
          </>
        }
        subtitle="Get expert insights to optimize your Notion workspace for maximum productivity."
        cta={{ label: "View Audit Options", href: "#pricing" }}
      />

      <Section
        eyebrow="Why an audit"
        title="Why Get a Notion Audit?"
        subtitle="Most teams use only 20% of Notion's potential. We'll help you unlock the other 80%."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 0.08} className="h-full">
              <Card as="article" accent="audits" spotlight className="h-full">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-audits/30 bg-audits/10">
                  {benefit.icon}
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">{benefit.title}</h3>
                <p className="mt-3 text-ink-muted">{benefit.description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Process"
        title="How It Works"
        subtitle="Simple 4-step process to optimize your Notion workspace"
        className="border-y border-line"
      >
        <Timeline steps={processSteps} />
      </Section>

      <Section
        id="pricing"
        eyebrow="Pricing"
        title="Audit Options"
        subtitle="Choose the audit that best fits your needs"
        className="scroll-mt-24"
      >
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {auditTypes.map((audit, index) => (
            <Reveal key={audit.title} delay={index * 0.1} className="h-full">
              <PricingCard
                accent="audits"
                icon={audit.icon}
                title={audit.title}
                description={audit.description}
                price={audit.price}
                features={audit.features}
                cta={{ label: audit.cta, href: AUDIT_CONTACT }}
                popular={audit.popular}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="faq" eyebrow="FAQ" title="Frequently Asked Questions" className="border-t border-line">
        <div className="mx-auto max-w-3xl">
          <FaqAccordion faqs={faqs} />
        </div>
      </Section>

      <SolutionCta
        accent="audits"
        title="Ready to transform your Notion workspace?"
        description="Book your audit today and get immediate improvements to your workflow."
        primary={{ label: "Schedule a Call", href: AUDIT_CONTACT }}
        secondary={{ label: "Email Us", href: `mailto:${CONTACT_EMAIL}` }}
      />
    </main>
  );
}

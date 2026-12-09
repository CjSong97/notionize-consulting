import type { Metadata } from "next";
import { ArrowRight, BookOpen, Briefcase, PenTool, Rocket, Users, Zap } from "lucide-react";
import { Button, GradientText, Reveal, Section } from "@/components/ui";
import { PricingCard } from "@/components/solutions/PricingCard";
import { SolutionCta } from "@/components/solutions/SolutionCta";
import { SolutionHero } from "@/components/solutions/SolutionHero";
import FaqAccordion from "@/app/faq/FaqAccordion";
import type { Faq } from "@/app/faq/FaqAccordion";
import { CONTACT_EMAIL } from "@/lib/contact";

const NOTION_PROFILE_URL = "https://www.notion.com/@nconsulting";
const GUMROAD_URL = "https://notionize0.gumroad.com/";

const iconClass = "h-6 w-6 text-templates";

const templates = [
  {
    icon: <Rocket className={iconClass} aria-hidden="true" />,
    name: "Startup Operations Hub",
    description:
      "All-in-one workspace for early-stage startups to manage projects, tasks, and team collaboration.",
    price: "$29",
    features: ["Project management", "Task tracking", "Team wiki", "OKR tracking"],
  },
  {
    icon: <PenTool className={iconClass} aria-hidden="true" />,
    name: "Content Creator Suite",
    description:
      "Organize your content calendar, track ideas, and manage collaborations all in one place.",
    price: "$24",
    features: ["Content calendar", "Idea bank", "Publishing tracker", "Analytics dashboard"],
  },
  {
    icon: <Briefcase className={iconClass} aria-hidden="true" />,
    name: "Freelance Business OS",
    description:
      "Manage clients, projects, invoices, and time tracking in a single, streamlined system.",
    price: "$19",
    features: ["Client portal", "Project tracker", "Invoice generator", "Time tracking"],
  },
];

const services = [
  {
    icon: <Zap className={iconClass} aria-hidden="true" />,
    title: "Template + Onboarding Package",
    description:
      "Get a custom template and a 1:1 onboarding session to set it up for your specific needs.",
    price: "From $149",
    cta: { label: "Book a Call", href: "/contact?type=template" },
  },
  {
    icon: <Users className={iconClass} aria-hidden="true" />,
    title: "Team Training",
    description: "Group training sessions to get your entire team up to speed with Notion.",
    price: "Custom Pricing",
    cta: { label: "Learn More", href: "/contact?type=general" },
  },
  {
    icon: <BookOpen className={iconClass} aria-hidden="true" />,
    title: "Upcoming Courses",
    description: "Comprehensive Notion courses for small businesses (Coming Soon).",
    price: "Coming Soon",
    cta: { label: "Get Notified", href: GUMROAD_URL, external: true },
  },
];

const faqs: Faq[] = [
  {
    question: "How do I access the templates after purchase?",
    answer:
      "After completing your purchase, you'll receive an email with a link to duplicate the template to your Notion workspace. You can also access all your purchased templates through your account on our website.",
  },
  {
    question: "Can I get a custom template made for my business?",
    answer:
      "Absolutely! We offer custom template development with a 1-hour onboarding session. See the custom solutions above for more.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Due to the digital nature of our products, we don't offer refunds on template purchases. However, if you're not satisfied with your purchase, please contact us and we'll do our best to make it right.",
  },
];

export const metadata: Metadata = {
  title: "Templates & Onboarding",
  description:
    "Jumpstart your business operations with our professionally designed Notion templates.",
};

export default function TemplateSolutions() {
  return (
    <main>
      <SolutionHero
        accent="templates"
        eyebrow="Notion Templates"
        title={
          <>
            Notion Templates for <GradientText serif>Small Businesses</GradientText>
          </>
        }
        subtitle="Jumpstart your business operations with our professionally designed Notion templates."
        cta={{ label: "Browse Templates", href: NOTION_PROFILE_URL, external: true }}
        secondaryCta={{ label: "Custom Solutions", href: "#custom-solutions" }}
      />

      <Section
        id="templates"
        eyebrow="Templates"
        title="Popular Templates"
        subtitle="Choose from our collection of battle-tested templates designed for small businesses"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {templates.map((template, index) => (
            <Reveal key={template.name} delay={index * 0.08} className="h-full">
              <PricingCard
                accent="templates"
                icon={template.icon}
                title={template.name}
                description={template.description}
                price={template.price}
                priceNote="one-time purchase"
                features={template.features}
                cta={{ label: "Get Template", href: NOTION_PROFILE_URL, external: true }}
                ctaVariant="primary"
              />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href={NOTION_PROFILE_URL} external variant="ghost">
            View all templates
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
            <span className="sr-only"> (opens in a new tab)</span>
          </Button>
        </div>
      </Section>

      <Section
        id="custom-solutions"
        eyebrow="Custom"
        title="Custom Solutions"
        subtitle="Need something more tailored to your business? We've got you covered."
        className="scroll-mt-24 border-y border-line"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.08} className="h-full">
              <PricingCard
                accent="templates"
                icon={service.icon}
                title={service.title}
                description={service.description}
                price={service.price}
                priceNote=""
                features={[]}
                cta={service.cta}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="faq" eyebrow="FAQ" title="Frequently Asked Questions">
        <div className="mx-auto max-w-3xl">
          <FaqAccordion faqs={faqs} />
          <div className="mt-8 text-center">
            <Button href="#custom-solutions" variant="ghost">
              Learn more about our custom solutions
            </Button>
          </div>
        </div>
      </Section>

      <SolutionCta
        accent="templates"
        title="Ready to transform your business with Notion?"
        description="Whether you need a template, custom solution, or expert guidance, we're here to help."
        primary={{ label: "Book a Free Consultation", href: "/contact?type=template" }}
        secondary={{ label: "Contact Us", href: `mailto:${CONTACT_EMAIL}` }}
      />
    </main>
  );
}

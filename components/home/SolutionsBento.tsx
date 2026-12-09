import { ArrowRight, CheckCircle, GraduationCap, Layers, Search, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge, BentoGrid, BentoItem, Button, Card, Reveal, Section } from "@/components/ui";
import { accentStyles } from "@/lib/accents";
import type { Accent } from "@/lib/accents";

type Solution = {
  key: Accent;
  icon: LucideIcon;
  title: string;
  description: string;
  listTitle: string;
  items: string[];
  cta: string;
  popular?: boolean;
};

const solutions: Record<Accent, Solution> = {
  templates: {
    key: "templates",
    icon: CheckCircle,
    title: "Template Pack + Onboarding",
    description:
      "Jumpstart your Notion journey with our premium templates and personalized setup session.",
    listTitle: "What you get",
    items: [
      "Premium Notion templates",
      "1-hour personalized onboarding",
      "Best practices & pro tips",
    ],
    cta: "Get Started",
    popular: true,
  },
  audits: {
    key: "audits",
    icon: Search,
    title: "Quick Notion Audit",
    description:
      "Get expert insights into optimizing your Notion workspace for maximum efficiency.",
    listTitle: "What's Included",
    items: [
      "Comprehensive audit template",
      "Discovery checklist",
      "Personalized booking page",
      "Follow-up email sequence",
      "Launch post templates",
    ],
    cta: "Book Audit",
  },
  automation: {
    key: "automation",
    icon: Zap,
    title: "AI Automation Pilot",
    description: "Transform your workflow with AI-powered automation solutions.",
    listTitle: "Pilot Package Includes",
    items: [
      "Hero workflow automation",
      "Base Zap/Make module setup",
      "Custom pilot one-pager",
      "5-minute demo session",
    ],
    cta: "Start Automation",
  },
};

function SolutionCard({ solution, wide = false }: { solution: Solution; wide?: boolean }) {
  const { key, icon: Icon, title, description, listTitle, items, cta, popular } = solution;
  const styles = accentStyles[key];

  return (
    <Card as="article" accent={key} spotlight className="flex h-full flex-col">
      <div
        className={
          wide
            ? "flex flex-1 flex-col gap-8 lg:flex-row lg:items-stretch lg:gap-12"
            : "flex flex-1 flex-col"
        }
      >
        <div className={wide ? "flex flex-col lg:w-1/2" : "flex flex-col"}>
          <div className="mb-6 flex items-start justify-between gap-4">
            <div
              style={{ viewTransitionName: `solution-${key}` }}
              className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${styles.softBg} ${styles.border}`}
            >
              <Icon className={`h-7 w-7 ${styles.text}`} aria-hidden="true" />
            </div>
            {popular && <Badge accent={key}>Most popular</Badge>}
          </div>
          <h3 className="text-2xl font-semibold tracking-tight text-ink">{title}</h3>
          <p className="mt-3 text-ink-muted">{description}</p>
        </div>

        <div className={wide ? "flex flex-col lg:w-1/2" : "mt-6 flex flex-1 flex-col"}>
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-widest text-ink-muted">
            {listTitle}
          </p>
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-ink">
                <CheckCircle
                  className={`mt-0.5 h-4 w-4 shrink-0 ${styles.text}`}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8">
        <Button href={`/solutions/${key}`} variant={popular ? "primary" : "secondary"} className="w-full sm:w-auto">
          {cta}
        </Button>
      </div>
    </Card>
  );
}

function InfoCard({
  icon: Icon,
  title,
  description,
  tags,
  cta,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  tags?: string[];
  cta: { label: string; href: string };
}) {
  return (
    <Card as="article" spotlight className="flex h-full flex-col">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface-raised">
        <Icon className="h-6 w-6 text-brand" aria-hidden="true" />
      </div>
      <h3 className="text-xl font-semibold tracking-tight text-ink">{title}</h3>
      <p className="mt-3 text-ink-muted">{description}</p>
      {tags && (
        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      )}
      {/* Pinned to the bottom so the tile fills its row and lines up with the
          solution cards' buttons. */}
      <div className="mt-auto pt-8">
        <Button href={cta.href} variant="secondary" className="w-full sm:w-auto">
          {cta.label}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </Card>
  );
}

export default function SolutionsBento() {
  return (
    <Section
      id="solutions"
      eyebrow="Solutions"
      title="Streamlined solutions for your business"
      subtitle="Choose the perfect starting point for your Notion and automation journey"
    >
      <BentoGrid>
        <BentoItem colSpan={2}>
          <Reveal className="h-full">
            <SolutionCard solution={solutions.templates} wide />
          </Reveal>
        </BentoItem>
        <BentoItem>
          <Reveal delay={0.08} className="h-full">
            <InfoCard
              icon={GraduationCap}
              title="All Things Notion"
              description="Learn Notion with our expert-led tutorials and courses. We help individuals and teams onboard seamlessly."
              tags={["Tutorials", "Courses", "Team onboarding"]}
              cta={{ label: "Read the blog", href: "/blog" }}
            />
          </Reveal>
        </BentoItem>
        <BentoItem>
          <Reveal className="h-full">
            <SolutionCard solution={solutions.audits} />
          </Reveal>
        </BentoItem>
        <BentoItem>
          <Reveal delay={0.08} className="h-full">
            <SolutionCard solution={solutions.automation} />
          </Reveal>
        </BentoItem>
        <BentoItem>
          <Reveal delay={0.16} className="h-full">
            <InfoCard
              icon={Layers}
              title="Beyond Notion"
              description="We provide consulting on ClickUp, Atlassian, and other digital tools to enhance your workflow."
              tags={["ClickUp", "Atlassian"]}
              cta={{ label: "Talk to us", href: "/contact" }}
            />
          </Reveal>
        </BentoItem>
      </BentoGrid>
    </Section>
  );
}

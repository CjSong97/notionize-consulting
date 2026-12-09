// components/AboutNotionize.tsx
"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BarChart, Check, Lightbulb, Rocket, Sparkles, Users, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { BentoGrid, BentoItem, Card, Reveal, Section } from "@/components/ui";
import { accentStyles } from "@/lib/accents";
import type { Accent } from "@/lib/accents";
import { duration, ease } from "@/lib/motion";

type TabKey = "mission" | "vision" | "approach";

const tabs: { key: TabKey; title: string; icon: LucideIcon; content: string }[] = [
  {
    key: "mission",
    title: "Our Mission",
    icon: Zap,
    content:
      "Empower individuals and businesses to achieve peak productivity through intelligent Notion solutions and automation.",
  },
  {
    key: "vision",
    title: "Our Vision",
    icon: Lightbulb,
    content:
      "A world where everyone can harness the full potential of Notion to work smarter, not harder.",
  },
  {
    key: "approach",
    title: "Our Approach",
    icon: BarChart,
    content:
      "We combine deep Notion expertise with cutting-edge automation to create tailored solutions that drive real results.",
  },
];

type Item = {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: Accent;
};

const features: (Item & { colSpan: 1 | 2 | 3 })[] = [
  {
    title: "Expert Guidance",
    description: "Get expert advice from certified Notion consultants with years of experience.",
    icon: Users,
    accent: "templates",
    colSpan: 2,
  },
  {
    title: "Custom Solutions",
    description:
      "Tailored Notion setups designed specifically for your workflow and business needs.",
    icon: Check,
    accent: "audits",
    colSpan: 1,
  },
  {
    title: "Ongoing Support",
    description:
      "Continued assistance to ensure you get the most out of your Notion workspace.",
    icon: Zap,
    accent: "automation",
    colSpan: 3,
  },
];

const values: Item[] = [
  {
    title: "Empowerment",
    description:
      "We believe in giving people the tools and knowledge to take control of their digital workspace.",
    icon: Rocket,
    accent: "templates",
  },
  {
    title: "Innovation",
    description:
      "Constantly exploring new ways to leverage Notion's capabilities for better productivity.",
    icon: Lightbulb,
    accent: "audits",
  },
  {
    title: "Simplicity",
    description: "Making complex systems feel simple and intuitive for everyone to use.",
    icon: Sparkles,
    accent: "automation",
  },
];

function ItemCard({ item, wide = false }: { item: Item; wide?: boolean }) {
  const { title, description, icon: Icon, accent } = item;
  const styles = accentStyles[accent];
  return (
    <Card
      as="article"
      accent={accent}
      spotlight
      className={wide ? "flex h-full flex-col gap-5 lg:flex-row lg:items-center lg:gap-8" : "flex h-full flex-col"}
    >
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${styles.softBg} ${styles.border} ${wide ? "" : "mb-5"}`}
      >
        <Icon className={`h-6 w-6 ${styles.text}`} aria-hidden="true" />
      </div>
      <div>
        <h3 className="text-xl font-semibold tracking-tight text-ink">{title}</h3>
        <p className={`mt-3 text-ink-muted ${wide ? "max-w-2xl" : ""}`}>{description}</p>
      </div>
    </Card>
  );
}

function PurposeTabs() {
  const [active, setActive] = useState<TabKey>("mission");
  const buttons = useRef<Record<TabKey, HTMLButtonElement | null>>({
    mission: null,
    vision: null,
    approach: null,
  });
  const current = tabs.find((tab) => tab.key === active) ?? tabs[0];

  // Roving tabindex with arrow-key navigation (WAI-ARIA tabs pattern).
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault();
    const key = tabs[next].key;
    setActive(key);
    buttons.current[key]?.focus();
  };

  return (
    <section className="mx-auto max-w-4xl px-6 lg:px-8">
      <Reveal>
        <div
          role="tablist"
          aria-label="Mission, vision and approach"
          className="glass mx-auto flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full p-1"
        >
          {tabs.map((tab, index) => {
            const selected = tab.key === active;
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                ref={(el) => {
                  buttons.current[tab.key] = el;
                }}
                type="button"
                role="tab"
                id={`about-tab-${tab.key}`}
                aria-selected={selected}
                aria-controls="about-tabpanel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(tab.key)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={`relative flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
                  selected ? "text-white" : "text-ink-muted hover:text-ink"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="about-tab"
                    aria-hidden="true"
                    className="bg-brand-gradient absolute inset-0 rounded-full shadow-[0_8px_24px_-10px_rgba(37,99,235,0.7)]"
                    transition={{ duration: duration.base, ease: ease.out }}
                  />
                )}
                <Icon className="relative h-4 w-4" aria-hidden="true" />
                <span className="relative">{tab.title}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <Reveal delay={0.08} className="mt-8">
        <Card className="flex min-h-48 items-center justify-center text-center md:min-h-56">
          <div id="about-tabpanel" role="tabpanel" aria-labelledby={`about-tab-${active}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={current.key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: duration.base, ease: ease.out }}
                className="mx-auto max-w-2xl text-balance text-xl font-medium leading-relaxed text-ink md:text-2xl"
              >
                {current.content}
              </motion.p>
            </AnimatePresence>
          </div>
        </Card>
      </Reveal>
    </section>
  );
}

function Founder() {
  return (
    <Section eyebrow="The team" title="Meet the Founder">
      <Reveal>
        <Card spotlight className="mx-auto max-w-3xl">
          <div className="flex flex-col items-center gap-8 text-center md:flex-row md:text-left">
            <div className="bg-brand-gradient shrink-0 rounded-full p-1 shadow-[0_0_48px_-12px_var(--color-brand)]">
              <div
                role="img"
                aria-label="CJ, founder of Notionize Consulting"
                className="flex h-36 w-36 items-center justify-center rounded-full bg-surface text-4xl font-semibold tracking-tight text-ink md:h-40 md:w-40"
              >
                <span aria-hidden="true">CJ</span>
              </div>
            </div>
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-brand">
                Founder &amp; Notion Expert
              </p>
              <p className="mt-3 text-pretty text-ink-muted">
                With a passion for productivity and technology, I founded Notionize Consulting to
                help businesses and individuals unlock the full potential of Notion. My mission is
                to transform the way people work through smart organization and automation.
              </p>
            </div>
          </div>
        </Card>
      </Reveal>
    </Section>
  );
}

export default function AboutNotionize() {
  return (
    <>
      <PurposeTabs />

      <Section eyebrow="What we offer" title="Support at every step">
        <BentoGrid>
          {features.map((feature, index) => (
            <BentoItem key={feature.title} colSpan={feature.colSpan}>
              <Reveal delay={(index % 2) * 0.08} className="h-full">
                <ItemCard item={feature} wide={feature.colSpan === 3} />
              </Reveal>
            </BentoItem>
          ))}
        </BentoGrid>
      </Section>

      <Section
        eyebrow="Values"
        title="Our Core Values"
        subtitle="Guiding principles that shape our work and relationships"
       
      >
        <BentoGrid>
          {values.map((value, index) => (
            <BentoItem key={value.title}>
              <Reveal delay={index * 0.08} className="h-full">
                <ItemCard item={value} />
              </Reveal>
            </BentoItem>
          ))}
        </BentoGrid>
      </Section>

      <Founder />
    </>
  );
}

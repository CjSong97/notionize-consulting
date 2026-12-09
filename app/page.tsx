import type { Metadata } from "next";
import Hero from "@/components/Hero";
import { Section } from "@/components/ui";
import SolutionsBento from "@/components/home/SolutionsBento";
import { Timeline } from "@/components/home/Timeline";
import { processSteps } from "@/components/home/processSteps";
import ToolsMarquee from "@/components/home/ToolsMarquee";

export const metadata: Metadata = {
  // Absolute: the home page carries the full brand title, not the "%s · ..." template.
  title: { absolute: "Notionize Consulting — Notion & AI Automation" },
  description:
    "Notionize Consulting helps entrepreneurs and businesses maximize efficiency with Notion, AI automation, and smart workflows.",
};

export default function Home() {
  return (
    <main>
      <Hero />
      <ToolsMarquee />
      <SolutionsBento />
      <Section
        eyebrow="Process"
        title="How it works"
        subtitle="Simple 4-step process to optimize your Notion workspace"
      >
        <Timeline steps={processSteps} />
      </Section>
    </main>
  );
}

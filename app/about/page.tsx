// app/about/page.tsx
import type { Metadata } from "next";
import AboutNotionize from "@/components/AboutNotionize";
import { PageHero } from "@/components/PageHero";
import { Badge, GradientText } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "We transform how businesses use Notion through expert consulting, custom templates, and powerful automations.",
};

export default function About() {
  return (
    <main>
      <PageHero
        labelledBy="about-title"
        fade="h-40"
        className="max-w-5xl pb-20 text-center md:pb-28 lg:px-8"
      >
        <Badge>About Notionize Consulting</Badge>
        <h1
          id="about-title"
          className="mt-7 text-balance text-[clamp(2.6rem,7vw,5rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-ink"
        >
          Building <GradientText serif>smarter</GradientText> workspaces
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-ink-muted md:text-xl">
          We transform how businesses use Notion through expert consulting, custom templates, and
          powerful automations.
        </p>
      </PageHero>

      <AboutNotionize />
    </main>
  );
}

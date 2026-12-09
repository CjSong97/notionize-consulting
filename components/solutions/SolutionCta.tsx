import { Aurora, Button, Grain, GridPattern, Reveal } from "@/components/ui";
import type { Accent } from "@/lib/accents";

type CtaLink = { label: string; href: string };

/** Closing call-to-action band. Always navy, like the hero. */
export function SolutionCta({
  accent,
  title,
  description,
  primary,
  secondary,
}: {
  accent: Accent;
  title: string;
  description: string;
  primary: CtaLink;
  secondary: CtaLink;
}) {
  return (
    <section aria-labelledby="solution-cta-title" className="relative pb-24 md:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="dark relative isolate overflow-hidden rounded-3xl border border-line bg-navy-deep px-6 py-16 text-center text-white md:px-16 md:py-20">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <Aurora tint={accent} />
              <GridPattern />
              <Grain />
            </div>
            <h2
              id="solution-cta-title"
              className="mx-auto max-w-3xl text-balance text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.1] tracking-tight text-white"
            >
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-ink-muted">
              {description}
            </p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href={primary.href} size="lg">
                {primary.label}
              </Button>
              <Button href={secondary.href} variant="secondary" size="lg">
                {secondary.label}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

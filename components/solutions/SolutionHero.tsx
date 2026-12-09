import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, CheckCircle, Search, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Aurora, Badge, Button, Grain, GridPattern } from "@/components/ui";
import { underHeader } from "@/components/PageHero";
import { accentStyles } from "@/lib/accents";
import type { Accent } from "@/lib/accents";

type HeroCta = { label: string; href: string; external?: boolean };

export type SolutionHeroProps = {
  accent: Accent;
  eyebrow: string;
  title: ReactNode;
  subtitle: string;
  cta?: HeroCta;
  secondaryCta?: HeroCta;
};

// Same icons as the home bento cards, so the shared-element transition
// morphs between identical tiles.
const icons: Record<Accent, LucideIcon> = {
  templates: CheckCircle,
  audits: Search,
  automation: Zap,
};

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

function HeroButton({ cta, variant }: { cta: HeroCta; variant: "primary" | "secondary" }) {
  return (
    <Button href={cta.href} external={cta.external} variant={variant} size="lg">
      {cta.label}
      {variant === "primary" && !cta.external && <ArrowRight aria-hidden="true" className="h-4 w-4" />}
      {cta.external && <span className="sr-only"> (opens in a new tab)</span>}
    </Button>
  );
}

/**
 * Solution page hero. Always navy in both themes: the `dark` class scopes the
 * dark token set to this section (same pattern as the home Hero). Pulled up
 * under the sticky header pill (underHeader); the top padding clears the pill.
 */
export function SolutionHero({ accent, eyebrow, title, subtitle, cta, secondaryCta }: SolutionHeroProps) {
  const styles = accentStyles[accent];
  const Icon = icons[accent];

  return (
    <section
      aria-labelledby="solution-title"
      className={`dark relative isolate ${underHeader} overflow-hidden bg-navy-deep text-white`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Aurora tint={accent} />
        <GridPattern />
        <Grain />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-deep to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 pb-24 pt-40 text-center md:pb-28 md:pt-48 lg:px-8">
        <div
          style={{ viewTransitionName: `solution-${accent}` }}
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border ${styles.softBg} ${styles.border} ${styles.glow}`}
        >
          <Icon className={`h-8 w-8 ${styles.text}`} aria-hidden="true" />
        </div>

        <div className="animate-hero-rise mt-7" style={delay(0)}>
          <Badge accent={accent}>{eyebrow}</Badge>
        </div>

        <h1
          id="solution-title"
          className="animate-hero-rise mt-7 text-balance text-[clamp(2.4rem,7vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-white"
          style={delay(100)}
        >
          {title}
        </h1>

        <p
          className="animate-hero-rise mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-muted md:text-xl"
          style={delay(220)}
        >
          {subtitle}
        </p>

        {(cta || secondaryCta) && (
          <div
            className="animate-hero-rise mt-10 flex flex-col justify-center gap-3 sm:flex-row"
            style={delay(340)}
          >
            {cta && <HeroButton cta={cta} variant="primary" />}
            {secondaryCta && <HeroButton cta={secondaryCta} variant="secondary" />}
          </div>
        )}
      </div>
    </section>
  );
}

import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { Aurora, Badge, Button, GradientText, Grain, GridPattern } from "@/components/ui";
import ShowcaseCarousel from "@/components/hero/ShowcaseCarousel";
import { underHeader } from "@/components/PageHero";
import { NOTION_PROFILE_URL } from "@/lib/showcase";

const plainWords = ["Supercharge", "your"];
const accentWords = ["productivity", "stack"];

const trust = ["Templates from $19", "Audits from $75", "AI automation pilots"];

const order = (i: number) => ({ "--i": i }) as CSSProperties;
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

/**
 * Home hero. Always navy in both themes: the `dark` class scopes the dark
 * token set (ink, line, surface...) to this section, so every token-styled
 * child reads correctly on navy even when the site is in light mode.
 *
 * The section is pulled up under the sticky header pill (underHeader) so the navy runs
 * behind it; the top padding clears the pill.
 */
export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className={`dark relative isolate ${underHeader} flex min-h-[90svh] items-center overflow-hidden bg-navy-deep text-white`}
    >
      {/* Background layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Aurora />
        <GridPattern />
        <Grain />
        {/* Top spotlight and bottom hairline for depth. */}
        <div className="absolute inset-x-0 top-0 h-[60%] bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgba(96,165,250,0.18),transparent_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-deep to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-6 pb-20 pt-36 sm:pt-40 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12 lg:px-8 lg:pb-24 xl:gap-20">
        {/* Copy */}
        <div className="max-w-2xl text-center lg:text-left">
          <div className="animate-hero-rise" style={delay(0)}>
            <Badge>
              <span
                aria-hidden="true"
                className="inline-flex h-1.5 w-1.5 rounded-full bg-automation ring-3 ring-automation/25"
              />
              Notion &amp; AI automation consultancy
            </Badge>
          </div>

          <h1
            id="hero-title"
            className="mt-7 text-balance text-[clamp(2.6rem,9vw,4.5rem)] lg:text-[clamp(3.25rem,4.6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white"
          >
            <span className="block">
              {plainWords.map((word, i) => (
                <span key={word}>
                  <span className="animate-hero-word inline-block" style={order(i)}>
                    {word}
                  </span>{" "}
                </span>
              ))}
            </span>
            <span className="block">
              {accentWords.map((word, i) => (
                <span key={word}>
                  <span
                    className="animate-hero-word inline-block"
                    style={order(i + plainWords.length)}
                  >
                    <GradientText serif className="text-[1.12em] font-normal leading-none tracking-[-0.01em]">
                      {word}
                    </GradientText>
                  </span>
                  {i < accentWords.length - 1 && " "}
                </span>
              ))}
            </span>
          </h1>

          <p
            className="animate-hero-rise mx-auto mt-7 max-w-xl text-pretty text-lg leading-relaxed text-ink-muted lg:mx-0"
            style={delay(420)}
          >
            Notionize Consulting helps entrepreneurs and businesses maximize efficiency with Notion,
            AI automation, and smart workflows. Get more done in less time.
          </p>

          <div
            className="animate-hero-rise mt-10 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
            style={delay(540)}
          >
            <Button href="#solutions" size="lg">
              Explore solutions
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
            <Button href={NOTION_PROFILE_URL} external variant="secondary" size="lg">
              Browse templates
              <span className="sr-only"> (opens in a new tab)</span>
            </Button>
          </div>

          <p
            className="animate-hero-rise mt-10 flex flex-col items-center gap-x-3 gap-y-1.5 font-mono sm:flex-row sm:flex-wrap sm:justify-center text-xs uppercase tracking-wider text-ink-muted lg:justify-start"
            style={delay(660)}
          >
            {trust.map((item, i) => (
              <span key={item} className="inline-flex items-center gap-3">
                {i > 0 && (
                  <span className="hidden text-ink-muted/50 sm:inline">·</span>
                )}
                {item}
              </span>
            ))}
          </p>
        </div>

        {/* Showcase */}
        <div className="animate-hero-rise relative" style={delay(300)}>
          <ShowcaseCarousel />
        </div>
      </div>
    </section>
  );
}

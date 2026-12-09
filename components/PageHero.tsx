import type { ReactNode } from "react";
import { Aurora, Grain, GridPattern } from "@/components/ui";

/**
 * Pulls a hero up under the sticky header pill so its background runs behind
 * it. The single source of the header-clearance offset: every hero (home,
 * solutions, PageHero) uses this, and the hero's top padding clears the pill.
 */
export const underHeader = "-mt-20";

export type PageHeroProps = {
  /** Outer element. Blog posts use "header". */
  as?: "div" | "header";
  /** id of the heading; when set, the content renders as a labelled <section>. */
  labelledBy?: string;
  /** Background layers. Defaults to aurora, grid and grain. */
  background?: ReactNode;
  /** Height class for the bottom fade into the canvas, e.g. "h-40". Omit for none. */
  fade?: string;
  /** Classes for the content container: max width, bottom padding, alignment. */
  className?: string;
  children: ReactNode;
};

const defaultBackground = (
  <>
    <Aurora />
    <GridPattern />
    <Grain />
  </>
);

/** Shared editorial hero for about, FAQ, contact and blog posts. */
export function PageHero({
  as: Outer = "div",
  labelledBy,
  background = defaultBackground,
  fade,
  className = "",
  children,
}: PageHeroProps) {
  const Inner = labelledBy ? "section" : "div";
  return (
    <Outer className={`relative isolate ${underHeader} overflow-hidden`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {background}
        {fade && (
          <div
            className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-canvas to-transparent ${fade}`}
          />
        )}
      </div>

      <Inner
        aria-labelledby={labelledBy}
        className={`relative z-10 mx-auto px-6 pt-40 md:pt-48 ${className}`}
      >
        {children}
      </Inner>
    </Outer>
  );
}

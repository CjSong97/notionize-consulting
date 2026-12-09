import type { ReactNode } from "react";
import { cx } from "./cx";

export type MarqueeProps = {
  duration?: number;
  className?: string;
  children?: ReactNode;
};

// Edge fade, only while scrolling. Under reduced motion nothing is clipped.
const edgeMask =
  "motion-safe:[mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] " +
  "motion-safe:[-webkit-mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]";

export function Marquee({ children, duration = 40, className }: MarqueeProps) {
  // Each copy carries trailing padding equal to the gap, so translating the
  // track by -50% lands exactly on the start of the second copy (seamless).
  // Under reduced motion the track is static, so it wraps and centres one
  // copy instead, keeping every item visible at any width.
  const copy =
    "flex shrink-0 items-center gap-12 pr-12 " +
    "motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center " +
    "motion-reduce:gap-x-4 motion-reduce:gap-y-3 motion-reduce:px-6";

  return (
    <div className={cx("overflow-hidden", edgeMask, className)}>
      <div
        className="animate-marquee flex w-max motion-reduce:w-auto motion-reduce:justify-center"
        style={{ animationDuration: `${duration}s` }}
      >
        <div className={copy}>{children}</div>
        <div className={cx(copy, "motion-reduce:hidden")} aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
}

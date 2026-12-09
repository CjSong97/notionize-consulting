"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui";
import { duration, ease } from "@/lib/motion";

export type TimelineStep = {
  number: string;
  title: string;
  description: string;
  icon: ReactNode;
};

const draw = { duration: duration.slow * 2, ease: ease.inOut };
const viewport = { once: true, margin: "-80px" } as const;

export function Timeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-0">
      {/* Horizontal connector (lg): runs from the first tile centre to the last. */}
      <li aria-hidden="true" className="pointer-events-none absolute left-7 top-7 hidden h-px w-3/4 lg:block">
        <div className="absolute inset-0 bg-line" />
        <motion.div
          className="absolute inset-0 origin-left bg-brand-gradient"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={viewport}
          transition={draw}
        />
      </li>

      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <Reveal as="li" key={step.number} delay={index * 0.1} className="relative flex gap-5 lg:block lg:pr-8">
            {/* Vertical connector segment (mobile) */}
            {!isLast && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-7 top-14 h-[calc(100%-3.5rem+2.5rem)] w-px -translate-x-1/2 lg:hidden"
              >
                <span className="absolute inset-0 bg-line" />
                <motion.span
                  className="absolute inset-0 origin-top bg-brand"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={viewport}
                  transition={draw}
                />
              </span>
            )}

            <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-line bg-surface-raised">
              {step.icon}
            </div>

            <div className="lg:mt-6">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-brand">
                Step {step.number}
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-tight text-ink">{step.title}</h3>
              <p className="mt-2 text-ink-muted">{step.description}</p>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}

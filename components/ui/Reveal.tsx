"use client";

import { motion } from "framer-motion";
import type { TargetAndTransition, Variants } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp } from "@/lib/motion";

export type RevealProps = {
  delay?: number;
  as?: "div" | "li" | "section";
  className?: string;
  children?: ReactNode;
};

const tags = {
  div: motion.div,
  li: motion.li,
  section: motion.section,
} as const;

function withDelay(delay: number): Variants {
  if (!delay) return fadeUp;
  const visible = fadeUp.visible as TargetAndTransition;
  return {
    hidden: fadeUp.hidden,
    visible: { ...visible, transition: { ...visible.transition, delay } },
  };
}

export function Reveal({ delay = 0, as = "div", className, children }: RevealProps) {
  const MotionTag = tags[as];
  return (
    <MotionTag
      className={className}
      variants={withDelay(delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
    </MotionTag>
  );
}

"use client";

import { motion, useScroll } from "framer-motion";

/** Thin reading-progress bar pinned to the top of the viewport. */
export default function ReadingProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-gradient-to-r from-brand to-audits"
    />
  );
}

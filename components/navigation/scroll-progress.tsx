"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24
  });

  return <motion.div className="fixed left-0 top-0 z-[95] h-px w-full origin-left bg-accent" style={{ scaleX }} />;
}

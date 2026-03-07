"use client";

import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Subtle decorative blobs (gold, sage) that move on scroll to bridge sections.
 * Place once in the page; they sit absolutely between sections.
 */
export function ParallaxBlobs() {
  const { scrollYProgress } = useScroll();

  const goldY = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], ["0%", "8%", "-5%", "0%"]);
  const sageY = useTransform(scrollYProgress, [0.2, 0.5, 0.8], ["5%", "-8%", "4%"]);
  const goldOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.3, 0.5, 0.5, 0.3]);
  const sageOpacity = useTransform(scrollYProgress, [0.1, 0.4, 0.6, 0.9], [0.2, 0.4, 0.35, 0.2]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      {/* Gold blob — top right area */}
      <motion.div
        className="absolute -right-32 top-[15%] h-96 w-96 rounded-full bg-gold/20 blur-3xl"
        style={{ y: goldY, opacity: goldOpacity }}
      />
      {/* Gold blob — mid-left */}
      <motion.div
        className="absolute -left-24 top-[45%] h-72 w-72 rounded-full bg-gold/15 blur-3xl"
        style={{ y: sageY, opacity: goldOpacity }}
      />
      {/* Sage blob — between sections */}
      <motion.div
        className="absolute left-1/2 top-[60%] h-80 w-80 -translate-x-1/2 rounded-full bg-sage/15 blur-3xl"
        style={{ y: sageY, opacity: sageOpacity }}
      />
      {/* Sage blob — right mid */}
      <motion.div
        className="absolute right-0 top-[75%] h-64 w-64 rounded-full bg-sage/10 blur-3xl"
        style={{ y: goldY, opacity: sageOpacity }}
      />
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const defaultVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const defaultTransition = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1],
};

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  as?: "section" | "article" | "div";
  id?: string;
  /** Delay before animation starts (seconds) */
  delay?: number;
  /** Custom transition duration */
  duration?: number;
  /** Disable animation */
  noAnimation?: boolean;
}

export function Section({
  children,
  className,
  as: Component = "section",
  id,
  delay = 0,
  duration = 0.6,
  noAnimation = false,
}: SectionProps) {
  const transition = { ...defaultTransition, duration, delay };

  if (noAnimation) {
    return (
      <Component id={id} className={cn(className)}>
        {children}
      </Component>
    );
  }

  return (
    <Component id={id} className={cn(className)}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={defaultVariants}
        transition={transition}
      >
        {children}
      </motion.div>
    </Component>
  );
}

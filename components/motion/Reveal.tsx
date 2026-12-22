"use client";

import * as m from "motion/react-m";
import { useSafeReducedMotion } from "@/components/motion/useSafeReducedMotion";

export function Reveal({
  children,
  className,
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: 0 | 80 | 160;
}) {
  const { shouldReduceMotion } = useSafeReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
        delay: delayMs / 1000,
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { REVEAL_CONFIG, prefersReducedMotion } from "@/lib/motion";

type RevealState = "idle" | "pending" | "visible";

export function Reveal({
  children,
  className,
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: 0 | 80 | 160;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<RevealState>("idle");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let cancelled = false;
    let observer: IntersectionObserver | null = null;

    queueMicrotask(() => {
      if (cancelled) return;

      if (prefersReducedMotion()) {
        setState("visible");
        return;
      }

      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight || rect.bottom <= 0) {
        setState("visible");
        return;
      }

      if (typeof IntersectionObserver === "undefined") {
        setState("visible");
        return;
      }

      setState("pending");

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setState("visible");
              observer?.disconnect();
              observer = null;
              break;
            }
          }
        },
        {
          threshold: REVEAL_CONFIG.threshold,
          rootMargin: REVEAL_CONFIG.rootMargin,
        }
      );

      observer.observe(node);
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      data-reveal={state === "idle" ? undefined : state}
      style={
        delayMs
          ? ({ "--reveal-delay": `${delayMs}ms` } as React.CSSProperties)
          : undefined
      }
    >
      {children}
    </div>
  );
}

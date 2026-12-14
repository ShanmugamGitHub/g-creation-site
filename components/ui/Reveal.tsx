"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/utils";

export function Reveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"css" | "observer" | "static">("static");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setMode("static");
      setVisible(true);
      return;
    }

    if (
      typeof CSS !== "undefined" &&
      CSS.supports("(animation-timeline: view()) and (animation-range: entry)")
    ) {
      setMode("css");
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    setMode("observer");
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      setVisible(true);
      return;
    }

    setVisible(false);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cx(
        mode === "css" && "scroll-reveal",
        mode === "observer" && "reveal-fallback",
        mode === "observer" && visible && "is-visible",
        className
      )}
    >
      {children}
    </div>
  );
}

"use client";

import { useState } from "react";
import { outcomes } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";

export function OutcomesStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="relative overflow-hidden bg-ink-950 py-16 text-white md:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(31,111,235,0.22),transparent_60%)]"
      />

      <div className="relative">
        {/* Header bar with accessible pause control for marquee (WCAG 2.2.2) */}
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6">
          <p className="font-mono text-xs uppercase tracking-widest2 text-brand-400">
            What we aim for
          </p>
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-3.5 py-1 text-xs font-medium text-white/80 transition-colors hover:bg-white/15 hover:text-white"
          >
            <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
            <span>{paused ? "Resume motion" : "Pause motion"}</span>
          </button>
        </div>

        {/* Kinetic typographic marquee */}
        <div
          className="mt-8 overflow-hidden border-y border-white/10 py-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
          aria-hidden="true"
        >
          <div className="marquee-track items-center gap-10" data-paused={paused}>
            {[...outcomes, ...outcomes].map((item, idx) => (
              <div key={`${item.key}-${idx}`} className="flex items-center gap-10">
                <span className="whitespace-nowrap font-display text-3xl font-medium tracking-tight text-white/95 md:text-4xl">
                  {item.title}
                </span>
                <svg
                  width="26"
                  height="14"
                  viewBox="0 0 26 14"
                  fill="none"
                  className="shrink-0 text-brand-400"
                >
                  <circle cx="6" cy="7" r="4.5" stroke="currentColor" strokeWidth="2" />
                  <path d="M10.5 7H24M19 7v4M22.5 7v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            ))}
          </div>
        </div>

        {/* Clean 4-column typographic divider strip (zero card boxes) */}
        <Reveal>
          <div className="mx-auto mt-10 grid max-w-6xl divide-y divide-white/10 px-6 md:grid-cols-4 md:divide-x md:divide-y-0">
            {outcomes.map((item) => (
              <div
                key={item.key}
                className="py-5 md:px-6 md:py-2 first:md:pl-0 last:md:pr-0"
              >
                <h3 className="font-display text-lg font-medium text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

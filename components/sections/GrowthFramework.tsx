"use client";

import { useState } from "react";
import { framework } from "@/data/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { FrameworkStageArtwork } from "@/components/ui/ServiceArtwork";
import { cx } from "@/lib/utils";
import { useConsultation } from "@/components/layout/ConsultationProvider";

export function GrowthFramework() {
  // Default spotlight to Launch (brochure emphasis)
  const [activeIndex, setActiveIndex] = useState<number>(3);
  const { openConsultation } = useConsultation();

  const activeStep = framework[activeIndex] ?? framework[3];

  return (
    <section
      id="framework"
      tabIndex={-1}
      className="relative mx-auto max-w-6xl px-6 py-20 md:py-28"
    >
      <Reveal>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Our Growth Framework</Eyebrow>
            <h2
              className="mt-4 max-w-xl font-display font-medium tracking-tight text-ink [text-wrap:balance]"
              style={{ fontSize: "clamp(1.85rem, 1.2rem + 2vw, 2.75rem)" }}
            >
              Five steps, run on a loop.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-slate [text-wrap:pretty]">
            A continuous key-tooth cycle where every launch feeds insight back
            into discovery and strategy.
          </p>
        </div>

        {/* Kinetic Key-Loop Track (Non-card interactive horizontal stepper) */}
        <div className="mt-14">
          <div className="relative">
            {/* Animated SVG horizontal key shaft connecting stages on desktop */}
            <svg
              viewBox="0 0 1000 24"
              preserveAspectRatio="none"
              className="pointer-events-none absolute left-0 right-0 top-6 hidden h-6 w-full md:block"
              aria-hidden="true"
            >
              <line
                x1="80"
                y1="12"
                x2="920"
                y2="12"
                stroke="rgba(13,42,76,0.12)"
                strokeWidth="2"
              />
              <line
                x1="80"
                y1="12"
                x2="920"
                y2="12"
                stroke="#1F6FEB"
                strokeWidth="2"
                className="animate-dash-flow"
              />
            </svg>

            <div
              role="tablist"
              aria-label="Growth framework stages"
              className="relative grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5"
            >
              {framework.map((step, i) => {
                const isActive = i === activeIndex;
                return (
                  <button
                    key={step.key}
                    type="button"
                    role="tab"
                    id={`framework-tab-${step.key}`}
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(i)}
                    className={cx(
                      "group relative flex flex-col items-center rounded-2xl px-3 py-3 text-center transition-all duration-200",
                      isActive ? "text-ink" : "text-slate hover:text-ink"
                    )}
                  >
                    {/* Key node dot */}
                    <span
                      className={cx(
                        "relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300",
                        isActive
                          ? "scale-110 border-brand bg-brand text-white shadow-glow"
                          : "border-ink/15 bg-white text-ink group-hover:border-brand/50"
                      )}
                    >
                      <span className="font-mono text-xs font-semibold">
                        {step.title.slice(0, 2).toUpperCase()}
                      </span>
                    </span>

                    <span
                      className={cx(
                        "mt-3 font-display text-lg font-medium transition-colors",
                        isActive ? "text-brand" : "text-ink"
                      )}
                    >
                      {step.title}
                    </span>

                    <span
                      aria-hidden="true"
                      className={cx(
                        "mt-1.5 h-[3px] rounded-full transition-all duration-300",
                        isActive ? "w-10 bg-brand" : "w-0 bg-transparent"
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Stage Spotlight (no nested cards) */}
          <div
            key={activeStep.key}
            role="tabpanel"
            tabIndex={0}
            aria-labelledby={`framework-tab-${activeStep.key}`}
            className="animate-panel-enter mt-8 grid items-center gap-8 border-y border-ink/10 py-10 lg:grid-cols-12"
          >
            <div className="flex items-center justify-center rounded-3xl bg-surface-tint/60 p-8 lg:col-span-4">
              <FrameworkStageArtwork stageKey={activeStep.key} />
            </div>

            <div className="lg:col-span-8 lg:pl-6">
              <p className="font-mono text-xs uppercase tracking-widest2 text-brand">
                {activeStep.focusArea}
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium text-ink sm:text-3xl">
                {activeStep.title} —{" "}
                <span className="text-slate">{activeStep.description}</span>
              </h3>

              <ul className="mt-6 flex flex-wrap gap-3">
                {activeStep.deliverables.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-white px-4 py-1.5 text-sm font-medium text-ink"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        activeIndex === 0 ? framework.length - 1 : activeIndex - 1
                      )
                    }
                    aria-label="Previous stage"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-ink/15 px-4 text-xs font-semibold text-ink transition-colors hover:bg-surface-tint"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        activeIndex === framework.length - 1 ? 0 : activeIndex + 1
                      )
                    }
                    aria-label="Next stage"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-ink/15 px-4 text-xs font-semibold text-ink transition-colors hover:bg-surface-tint"
                  >
                    Next →
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => openConsultation()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand"
                >
                  <span>Build your growth roadmap</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { framework, type FrameworkStep } from "@/data/content";
import { prefersReducedMotion } from "@/lib/motion";
import { cx } from "@/lib/utils";
import { ConsultationTriggerButton } from "@/components/ui/ConsultationTriggerButton";
import { Container, EditorialGrid } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ApproachVisual,
  type ApproachPhaseId,
} from "@/components/visual/ApproachVisual";

type PhaseGroup = {
  id: ApproachPhaseId;
  numeral: string;
  label: string;
  stepKeys: FrameworkStep["key"][];
  firstStepIndex: number;
};

const PHASE_GROUPS: PhaseGroup[] = [
  {
    id: "understand",
    numeral: "I",
    label: "Understand",
    stepKeys: ["discover", "strategize"],
    firstStepIndex: 0,
  },
  {
    id: "create",
    numeral: "II",
    label: "Create",
    stepKeys: ["create", "launch"],
    firstStepIndex: 2,
  },
  {
    id: "grow",
    numeral: "III",
    label: "Grow",
    stepKeys: ["optimize"],
    firstStepIndex: 4,
  },
];

function getPhaseForStepKey(key: FrameworkStep["key"]): PhaseGroup {
  return (
    PHASE_GROUPS.find((phase) => phase.stepKeys.includes(key)) ??
    PHASE_GROUPS[0]
  );
}

function formatIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function GrowthFramework() {
  const headingId = useId();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRefs = useRef<(HTMLLIElement | null)[]>([]);
  const activeIndexRef = useRef<number>(0);
  const isSectionIntersectingRef = useRef<boolean>(false);
  const programmaticTargetRef = useRef<number | null>(null);
  const programmaticTimerRef = useRef<number | null>(null);
  const rafScrollRef = useRef<number | null>(null);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const activeStep = framework[activeIndex] ?? framework[0];
  const activePhase = getPhaseForStepKey(activeStep.key);

  const clearProgrammaticGuard = useCallback(() => {
    programmaticTargetRef.current = null;
    if (programmaticTimerRef.current !== null) {
      window.clearTimeout(programmaticTimerRef.current);
      programmaticTimerRef.current = null;
    }
  }, []);

  const clearAllTimers = useCallback(() => {
    clearProgrammaticGuard();
    if (rafScrollRef.current !== null) {
      window.cancelAnimationFrame(rafScrollRef.current);
      rafScrollRef.current = null;
    }
  }, [clearProgrammaticGuard]);

  useEffect(() => clearAllTimers, [clearAllTimers]);

  const syncActiveStageFromScroll = useCallback(() => {
    if (programmaticTargetRef.current !== null) return;
    const section = sectionRef.current;
    if (!section) return;

    const sectionRect = section.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    const endTop = vh - sectionRect.height;
    const startTop = Math.max(96, endTop + 120);

    let nextIndex = 0;
    if (sectionRect.top >= startTop) {
      nextIndex = 0;
    } else if (sectionRect.bottom <= vh + 4) {
      nextIndex = framework.length - 1;
    } else {
      const totalTravel = Math.max(120, startTop - endTop);
      const traveled = startTop - sectionRect.top;
      const progress = Math.max(0, Math.min(1, traveled / totalTravel));
      nextIndex = Math.min(
        framework.length - 1,
        Math.floor(progress * framework.length)
      );
    }

    if (nextIndex !== activeIndexRef.current) {
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
    }
  }, []);

  // Scroll-tracking via IntersectionObserver + bounded scroll listener while #approach is in view
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleScroll = () => {
      if (!isSectionIntersectingRef.current) return;
      if (programmaticTargetRef.current !== null) return;

      if (rafScrollRef.current !== null) {
        window.cancelAnimationFrame(rafScrollRef.current);
      }
      rafScrollRef.current = window.requestAnimationFrame(() => {
        rafScrollRef.current = null;
        syncActiveStageFromScroll();
      });
    };

    const handleScrollEnd = () => {
      if (programmaticTargetRef.current !== null) {
        clearProgrammaticGuard();
      }
    };

    const handleUserInterrupt = () => {
      if (programmaticTargetRef.current !== null) {
        clearProgrammaticGuard();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === section) {
            isSectionIntersectingRef.current = entry.isIntersecting;
          }
        }
        if (isSectionIntersectingRef.current) {
          syncActiveStageFromScroll();
        }
      },
      {
        rootMargin: "-96px 0px -10% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    observer.observe(section);

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("scrollend", handleScrollEnd, { passive: true });
    window.addEventListener("wheel", handleUserInterrupt, { passive: true });
    window.addEventListener("touchstart", handleUserInterrupt, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scrollend", handleScrollEnd);
      window.removeEventListener("wheel", handleUserInterrupt);
      window.removeEventListener("touchstart", handleUserInterrupt);
    };
  }, [clearProgrammaticGuard, syncActiveStageFromScroll]);

  const selectAndScrollToStage = useCallback(
    (targetIndex: number) => {
      const clamped = Math.max(0, Math.min(framework.length - 1, targetIndex));
      const reduced = prefersReducedMotion();

      activeIndexRef.current = clamped;
      setActiveIndex(clamped);

      programmaticTargetRef.current = clamped;
      if (programmaticTimerRef.current !== null) {
        window.clearTimeout(programmaticTimerRef.current);
      }
      programmaticTimerRef.current = window.setTimeout(
        () => {
          programmaticTargetRef.current = null;
          programmaticTimerRef.current = null;
        },
        reduced ? 120 : 900
      );

      stageRefs.current[clamped]?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "center",
      });
    },
    []
  );

  return (
    <section
      ref={sectionRef}
      id="approach"
      tabIndex={-1}
      data-surface="dark"
      aria-labelledby={headingId}
      className="relative bg-ink py-20 text-white lg:py-28"
    >
      <Container>
        <SectionHeading
          as="h2"
          align="split"
          tone="dark"
          titleId={headingId}
          eyebrow="Our Growth Framework"
          title="Five steps, run on a loop."
          description="A continuous key-tooth cycle where every launch feeds insight back into discovery and strategy."
          titleClassName="max-w-[18ch]"
          descriptionClassName="lg:max-w-[42ch]"
        />

        <EditorialGrid className="mt-12 items-start gap-y-10 lg:mt-16 lg:gap-y-0">
          {/* Desktop (>= 1024px) sticky left schematic & phase jump module (<= 540px at 1024x768) */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
            <div data-testid="approach-sticky-module">
              <ApproachVisual
                activeIndex={activeIndex}
                activePhase={activePhase.id}
              />

              <div
                role="group"
                aria-label="Jump to framework phase"
                className="mt-4 grid grid-cols-3 gap-2"
              >
                {PHASE_GROUPS.map((phase) => {
                  const isPhaseActive = phase.id === activePhase.id;
                  return (
                    <button
                      key={phase.id}
                      type="button"
                      aria-pressed={isPhaseActive}
                      onClick={() => selectAndScrollToStage(phase.firstStepIndex)}
                      className={cx(
                        "inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-control border px-2.5 py-2 font-mono text-xs font-medium uppercase tracking-eyebrow transition-colors duration-200 motion-reduce:transition-none",
                        isPhaseActive
                          ? "border-electric-light bg-electric text-white"
                          : "border-silver/45 bg-ink-elevated/80 text-muted-dark hover:border-silver/75 hover:bg-ink-elevated hover:text-white"
                      )}
                    >
                      {phase.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 border-t border-silver/15 pt-4">
                <p className="font-mono text-xs font-medium uppercase tracking-eyebrow text-electric-light">
                  Phase {activePhase.numeral} · {activePhase.label} —{" "}
                  {formatIndex(activeIndex)} / {formatIndex(framework.length - 1)}
                </p>
                <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-display text-lg font-medium leading-snug text-white">
                    {activeStep.title}
                  </p>
                  <p className="font-mono text-xs font-medium uppercase tracking-eyebrow text-muted-dark">
                    {activeStep.focusArea}
                  </p>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted-dark">
                  {activeStep.description}
                </p>
              </div>

              <div className="mt-5">
                <ConsultationTriggerButton
                  variant="primary"
                  surface="inverted"
                  className="min-h-[44px]"
                >
                  <span>Discuss Your Project</span>
                  <span aria-hidden="true">→</span>
                </ConsultationTriggerButton>
              </div>
            </div>
          </div>

          {/* Shared single-DOM 5-stage semantic list (vertical spine < 1024px, editorial rows >= 1024px) */}
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <ol className="relative space-y-8 border-l-2 border-silver/20 pl-6 lg:space-y-0 lg:divide-y lg:divide-silver/15 lg:border-y lg:border-l-0 lg:border-silver/15 lg:pl-0">
              {framework.map((step, i) => {
                const isActive = i === activeIndex;
                const phase = getPhaseForStepKey(step.key);
                const prevPhase =
                  i > 0 ? getPhaseForStepKey(framework[i - 1].key) : null;
                const isPhaseStart = i === 0 || prevPhase?.id !== phase.id;

                return (
                  <li
                    key={step.key}
                    ref={(el) => {
                      stageRefs.current[i] = el;
                    }}
                    className="relative scroll-mt-28 lg:py-8 lg:pl-6"
                  >
                    {/* Mobile & Tablet (< 1024px) vertical timeline spine node */}
                    <span
                      aria-hidden="true"
                      className={cx(
                        "absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 transition-colors duration-200 motion-reduce:transition-none lg:hidden",
                        isActive
                          ? "border-electric-light bg-electric"
                          : "border-silver/40 bg-ink"
                      )}
                    />

                    {/* Desktop (>= 1024px) active left accent rule */}
                    <span
                      aria-hidden="true"
                      className={cx(
                        "absolute inset-y-6 start-0 hidden w-[3px] rounded-full transition-colors duration-300 motion-reduce:transition-none lg:block",
                        isActive ? "bg-electric-light" : "bg-transparent"
                      )}
                    />

                    {isPhaseStart && (
                      <p className="mb-3 font-mono text-xs font-medium uppercase tracking-eyebrow text-electric-light">
                        Phase {phase.numeral} — {phase.label}
                      </p>
                    )}

                    <h3>
                      <button
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => selectAndScrollToStage(i)}
                        className="group flex min-h-[44px] w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-1 text-left transition-colors duration-200 motion-reduce:transition-none"
                      >
                        <span className="inline-flex items-baseline gap-3.5">
                          <span
                            className={cx(
                              "font-mono text-xs font-medium tabular-nums transition-colors duration-200 motion-reduce:transition-none",
                              isActive ? "text-electric-light" : "text-muted-dark"
                            )}
                          >
                            {formatIndex(i)}
                          </span>
                          <span
                            className={cx(
                              "font-display text-[clamp(1.375rem,1.15rem+0.85vw,1.875rem)] font-medium leading-[1.2] tracking-[-0.015em] transition-colors duration-200 motion-reduce:transition-none",
                              isActive
                                ? "text-white"
                                : "text-white/80 group-hover:text-white"
                            )}
                          >
                            {step.title}
                          </span>
                        </span>

                        <span
                          className={cx(
                            "font-mono text-xs font-medium uppercase tracking-eyebrow transition-colors duration-200 motion-reduce:transition-none",
                            isActive
                              ? "text-electric-light"
                              : "text-muted-dark group-hover:text-white/90"
                          )}
                        >
                          {step.focusArea}
                        </span>
                      </button>
                    </h3>

                    <p
                      className={cx(
                        "mt-2 max-w-[58ch] text-base leading-[1.6] transition-colors duration-200 motion-reduce:transition-none",
                        isActive ? "text-white/95" : "text-muted-dark"
                      )}
                    >
                      {step.description}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2.5">
                      {step.deliverables.map((item) => (
                        <li
                          key={item}
                          className={cx(
                            "inline-flex items-center gap-2 rounded-control border px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 motion-reduce:transition-none",
                            isActive
                              ? "border-electric-light/35 bg-ink-elevated text-white"
                              : "border-silver/15 bg-ink-elevated/60 text-muted-dark"
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cx(
                              "h-1.5 w-1.5 rounded-full transition-colors duration-200 motion-reduce:transition-none",
                              isActive ? "bg-electric-light" : "bg-muted-dark/70"
                            )}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>

            <div className="mt-10 lg:hidden">
              <ConsultationTriggerButton
                variant="primary"
                surface="inverted"
                className="min-h-[44px] w-full sm:w-auto"
              >
                <span>Discuss Your Project</span>
                <span aria-hidden="true">→</span>
              </ConsultationTriggerButton>
            </div>
          </div>
        </EditorialGrid>
      </Container>
    </section>
  );
}

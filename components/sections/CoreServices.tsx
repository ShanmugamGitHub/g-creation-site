"use client";

import Image from "next/image";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSafeReducedMotion } from "@/components/motion/useSafeReducedMotion";
import { services, type Service } from "@/data/content";
import { prefersReducedMotion } from "@/lib/motion";
import { cx } from "@/lib/utils";
import { useConsultation } from "@/components/layout/ConsultationProvider";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Container, EditorialGrid } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const quickJumpLabels: Record<Service["id"], string> = {
  seo: "SEO",
  "social-media": "Social",
  "personal-branding": "Branding",
  "google-business": "Google",
  "video-production": "Video",
};

function formatIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

function formatServiceAnnouncement(index: number) {
  const service = services[index];
  return `Showing service ${index + 1} of ${services.length}: ${service.title}`;
}

function ServiceMediaFrame({
  service,
  sizes,
}: {
  service: Service;
  sizes: string;
}) {
  const isVerticalReel = service.media.aspect === "9:16";

  return (
    <div className="relative flex h-full w-full items-center justify-center bg-carbon">
      {isVerticalReel ? (
        <div className="relative h-[88%] aspect-[9/16] overflow-hidden rounded-[18px] border border-ink-light/30 bg-carbon-elevated shadow-2xl">
          <Image
            src={service.media.src}
            alt={service.media.alt}
            fill
            sizes="(max-width: 1023px) 42vw, 210px"
            className="object-cover"
          />
        </div>
      ) : (
        <Image
          src={service.media.src}
          alt={service.media.alt}
          fill
          sizes={sizes}
          className={cx(
            "object-cover",
            service.id === "personal-branding"
              ? "object-[50%_22%]"
              : "object-center"
          )}
        />
      )}

      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-start">
        <span className="rounded-control border border-ink-light/25 bg-carbon/85 px-3 py-1.5 text-xs font-medium text-ink-light backdrop-blur-sm">
          {service.media.caption}
        </span>
      </div>
    </div>
  );
}

export function CoreServices() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [announcement, setAnnouncement] = useState<string>("");
  const { openConsultation } = useConsultation();
  const { shouldReduceMotion } = useSafeReducedMotion();

  const desktopTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const quickJumpRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const controlsRef = useRef<HTMLDivElement>(null);

  const programmaticTargetRef = useRef<number | null>(null);
  const programmaticTimerRef = useRef<number | null>(null);
  const swipeSettleTimerRef = useRef<number | null>(null);
  const rafScrollRef = useRef<number | null>(null);
  const activeIndexRef = useRef<number>(0);
  const lastAnnouncedIndexRef = useRef<number>(0);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const activeService = services[activeIndex] ?? services[0];

  const clearTimers = useCallback(() => {
    if (programmaticTimerRef.current !== null) {
      window.clearTimeout(programmaticTimerRef.current);
      programmaticTimerRef.current = null;
    }
    if (swipeSettleTimerRef.current !== null) {
      window.clearTimeout(swipeSettleTimerRef.current);
      swipeSettleTimerRef.current = null;
    }
    if (rafScrollRef.current !== null) {
      window.cancelAnimationFrame(rafScrollRef.current);
      rafScrollRef.current = null;
    }
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const scrollTrackToIndex = useCallback((index: number, instant = false) => {
    const track = trackRef.current;
    const targetSlide = slideRefs.current[index];
    if (!track || !targetSlide) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const targetLeft = Math.min(targetSlide.offsetLeft, maxScroll);

    programmaticTargetRef.current = index;
    if (programmaticTimerRef.current !== null) {
      window.clearTimeout(programmaticTimerRef.current);
    }
    programmaticTimerRef.current = window.setTimeout(() => {
      programmaticTargetRef.current = null;
      programmaticTimerRef.current = null;
    }, 900);

    track.scrollTo({
      left: targetLeft,
      behavior: instant || prefersReducedMotion() ? "instant" : "smooth",
    });
  }, []);

  const selectCarouselIndex = useCallback(
    (nextIndex: number, focusBoundaryFrom?: "prev" | "next") => {
      const clamped = Math.max(0, Math.min(services.length - 1, nextIndex));

      setActiveIndex(clamped);
      activeIndexRef.current = clamped;
      if (clamped !== lastAnnouncedIndexRef.current) {
        lastAnnouncedIndexRef.current = clamped;
        setAnnouncement(formatServiceAnnouncement(clamped));
      }
      scrollTrackToIndex(clamped);

      if (focusBoundaryFrom === "prev" && clamped === 0) {
        window.requestAnimationFrame(() => {
          controlsRef.current
            ?.querySelector<HTMLButtonElement>('[data-carousel-nav="next"]')
            ?.focus();
        });
      } else if (
        focusBoundaryFrom === "next" &&
        clamped === services.length - 1
      ) {
        window.requestAnimationFrame(() => {
          controlsRef.current
            ?.querySelector<HTMLButtonElement>('[data-carousel-nav="prev"]')
            ?.focus();
        });
      }
    },
    [scrollTrackToIndex]
  );

  const computeClosestSlideIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return activeIndexRef.current;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    if (maxScroll > 0 && track.scrollLeft >= maxScroll - 8) {
      return services.length - 1;
    }

    let closestIdx = 0;
    let smallestDist = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, idx) => {
      if (!slide) return;
      const dist = Math.abs(slide.offsetLeft - track.scrollLeft);
      if (dist < smallestDist) {
        smallestDist = dist;
        closestIdx = idx;
      }
    });

    return closestIdx;
  }, []);

  // Keep mobile/tablet carousel track synced on manual touch/trackpad swipes
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const clearProgrammaticGuard = () => {
      if (programmaticTargetRef.current !== null) {
        programmaticTargetRef.current = null;
      }
      if (programmaticTimerRef.current !== null) {
        window.clearTimeout(programmaticTimerRef.current);
        programmaticTimerRef.current = null;
      }
    };

    const handleUserTrackInteraction = () => {
      clearProgrammaticGuard();
    };

    const handleTrackWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        clearProgrammaticGuard();
      }
    };

    const handleScrollSettle = () => {
      if (swipeSettleTimerRef.current !== null) {
        window.clearTimeout(swipeSettleTimerRef.current);
        swipeSettleTimerRef.current = null;
      }

      if (programmaticTargetRef.current !== null) {
        clearProgrammaticGuard();
        return;
      }

      const settledIndex = computeClosestSlideIndex();
      if (settledIndex !== activeIndexRef.current) {
        setActiveIndex(settledIndex);
        activeIndexRef.current = settledIndex;
      }
      if (settledIndex !== lastAnnouncedIndexRef.current) {
        lastAnnouncedIndexRef.current = settledIndex;
        setAnnouncement(formatServiceAnnouncement(settledIndex));
      }
    };

    const handleScroll = () => {
      if (programmaticTargetRef.current !== null) return;

      if (rafScrollRef.current !== null) {
        window.cancelAnimationFrame(rafScrollRef.current);
      }
      rafScrollRef.current = window.requestAnimationFrame(() => {
        rafScrollRef.current = null;
        const liveIndex = computeClosestSlideIndex();
        if (liveIndex !== activeIndexRef.current) {
          setActiveIndex(liveIndex);
          activeIndexRef.current = liveIndex;
        }
      });

      if (swipeSettleTimerRef.current !== null) {
        window.clearTimeout(swipeSettleTimerRef.current);
      }
      swipeSettleTimerRef.current = window.setTimeout(handleScrollSettle, 150);
    };

    track.addEventListener("pointerdown", handleUserTrackInteraction, { passive: true });
    track.addEventListener("touchstart", handleUserTrackInteraction, { passive: true });
    track.addEventListener("wheel", handleTrackWheel, { passive: true });
    track.addEventListener("scroll", handleScroll, { passive: true });
    track.addEventListener("scrollend", handleScrollSettle, { passive: true });

    return () => {
      track.removeEventListener("pointerdown", handleUserTrackInteraction);
      track.removeEventListener("touchstart", handleUserTrackInteraction);
      track.removeEventListener("wheel", handleTrackWheel);
      track.removeEventListener("scroll", handleScroll);
      track.removeEventListener("scrollend", handleScrollSettle);
    };
  }, [computeClosestSlideIndex]);

  // Keep scroll track aligned with shared activeIndex if viewport crosses < 1024px ([P3-2])
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (swipeSettleTimerRef.current !== null) {
        window.clearTimeout(swipeSettleTimerRef.current);
        swipeSettleTimerRef.current = null;
      }
      lastAnnouncedIndexRef.current = activeIndexRef.current;
      setAnnouncement("");

      if (!event.matches) {
        window.requestAnimationFrame(() => {
          scrollTrackToIndex(activeIndexRef.current, true);
        });
      }
    };
    mq.addEventListener("change", handleViewportChange);
    return () => mq.removeEventListener("change", handleViewportChange);
  }, [scrollTrackToIndex]);

  const handleDesktopTabSelect = (index: number) => {
    setActiveIndex(index);
    activeIndexRef.current = index;
    lastAnnouncedIndexRef.current = index;
    setAnnouncement("");
  };

  const handleDesktopTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowDown") {
      nextIndex = (index + 1) % services.length;
    } else if (event.key === "ArrowUp") {
      nextIndex = (index - 1 + services.length) % services.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = services.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    handleDesktopTabSelect(nextIndex);
    desktopTabRefs.current[nextIndex]?.focus();
  };

  const handleQuickJumpKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % services.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + services.length) % services.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = services.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    selectCarouselIndex(nextIndex);
    quickJumpRefs.current[nextIndex]?.focus();
  };

  const handleControlsKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>
  ) => {
    if (event.key === "ArrowLeft") {
      if (activeIndex > 0) {
        event.preventDefault();
        selectCarouselIndex(activeIndex - 1, "prev");
      }
    } else if (event.key === "ArrowRight") {
      if (activeIndex < services.length - 1) {
        event.preventDefault();
        selectCarouselIndex(activeIndex + 1, "next");
      }
    } else if (event.key === "Home") {
      event.preventDefault();
      selectCarouselIndex(0, "prev");
    } else if (event.key === "End") {
      event.preventDefault();
      selectCarouselIndex(services.length - 1, "next");
    }
  };

  return (
    <section
      id="services"
      tabIndex={-1}
      aria-labelledby="core-services-heading"
      className="editorial-section border-b border-ink/[0.12] bg-paper text-ink"
    >
      <Container>
        <SectionHeading
          as="h2"
          align="split"
          tone="light"
          titleId="core-services-heading"
          eyebrow="Core Services"
          title="What we do, channel by channel."
          description="Select a capability to preview how each channel works together to build visibility and trust."
          titleClassName="max-w-[18ch]"
          descriptionClassName="lg:max-w-[38ch]"
        />

        {/* Desktop (>= 1024px): Asymmetric 5/7 WAI-ARIA Tablist + Cinema Carbon Stage */}
        <EditorialGrid className="mt-14 hidden items-start lg:grid">
          <div
            role="tablist"
            aria-label="Core marketing services"
            aria-orientation="vertical"
            className="divide-y divide-ink/[0.12] border-y border-ink/[0.12] lg:sticky lg:top-28 lg:col-span-5"
          >
            {services.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={service.id}
                  ref={(el) => {
                    desktopTabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`desktop-service-tab-${service.id}`}
                  aria-selected={isActive}
                  aria-controls="service-stage-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => handleDesktopTabSelect(index)}
                  onKeyDown={(event) => handleDesktopTabKeyDown(event, index)}
                  className={cx(
                    "group relative flex min-h-[44px] w-full items-baseline gap-4 py-5 pl-5 pr-4 text-left transition-colors duration-200 motion-reduce:transition-none",
                    isActive
                      ? "bg-white text-ink"
                      : "bg-transparent text-ink hover:bg-white/60"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cx(
                      "absolute inset-y-0 start-0 w-[3px] transition-colors duration-200 motion-reduce:transition-none",
                      isActive ? "bg-brand" : "bg-transparent"
                    )}
                  />
                  <span
                    className={cx(
                      "shrink-0 font-mono text-xs font-medium tabular-nums transition-colors duration-200 motion-reduce:transition-none",
                      isActive ? "text-brand" : "text-muted"
                    )}
                  >
                    {formatIndex(index)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[1.25rem] font-medium leading-[1.25] tracking-[-0.015em]">
                      {service.title}
                    </span>
                    <span className="mt-1 block text-base font-normal leading-normal text-muted">
                      {service.shortLabel}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="service-stage-panel"
            role="tabpanel"
            tabIndex={0}
            aria-labelledby={`desktop-service-tab-${activeService.id}`}
            data-surface="dark"
            className="overflow-hidden rounded-media border border-ink/[0.16] bg-carbon text-ink-light shadow-cinema lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              <m.div
                key={activeService.id}
                initial={shouldReduceMotion ? false : { opacity: 0.25, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0.25, y: -6 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.24 }}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-ink-light/[0.14] bg-carbon">
                  <ServiceMediaFrame
                    service={activeService}
                    sizes="(max-width: 1280px) 52vw, 680px"
                  />
                </div>

                <div className="flex min-h-[330px] flex-col justify-between p-8 xl:p-10">
                  <div>
                    <p className="font-sans text-xs font-semibold uppercase tracking-eyebrow text-brand-tint">
                      {activeService.shortLabel}
                    </p>
                    <h3 className="mt-2.5 font-display text-[clamp(1.5rem,1.25rem+0.9vw,2rem)] font-medium leading-[1.2] tracking-[-0.015em] text-ink-light">
                      {activeService.title}
                    </h3>
                    <p className="mt-3 max-w-[56ch] text-base leading-[1.6] text-muted-light">
                      {activeService.description}
                    </p>

                    <ul className="mt-6 flex flex-wrap gap-2.5">
                      {activeService.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-control border border-ink-light/20 bg-carbon-elevated px-3.5 py-1.5 text-sm font-medium text-ink-light"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink-light/[0.14] pt-6">
                    <p className="text-[0.9375rem] font-medium text-muted-light">
                      {activeService.outcome}
                    </p>
                    <Button
                      type="button"
                      variant="primary"
                      surface="dark"
                      onClick={() =>
                        openConsultation({ service: activeService.title })
                      }
                    >
                      <span>Discuss Your Project</span>
                      <span aria-hidden="true">→</span>
                    </Button>
                  </div>
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </EditorialGrid>

        {/* Mobile & Tablet (< 1024px): Quick-Jump Strip + Native Scroll-Snap Carousel */}
        <Reveal className="mt-10 lg:hidden">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Core marketing services"
          >
            {/* >= 44x44px Quick-Jump Strip */}
            <div
              role="group"
              aria-label="Jump to service"
              className="flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {services.map((service, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={service.id}
                    ref={(el) => {
                      quickJumpRefs.current[index] = el;
                    }}
                    type="button"
                    aria-label={`Jump to ${service.title}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => selectCarouselIndex(index)}
                    onKeyDown={(event) => handleQuickJumpKeyDown(event, index)}
                    className={cx(
                      "inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-control border px-3.5 py-2 font-mono text-xs font-medium uppercase tracking-[0.08em] transition-colors duration-200 motion-reduce:transition-none [touch-action:manipulation]",
                      isActive
                        ? "border-carbon bg-carbon text-ink-light"
                        : "border-border-strong bg-white text-ink hover:border-ink"
                    )}
                  >
                    {formatIndex(index)} {quickJumpLabels[service.id] ?? service.shortLabel}
                  </button>
                );
              })}
            </div>

            {/* Horizontal Scroll-Snap Track */}
            <div
              ref={trackRef}
              className="relative mt-3 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 scroll-smooth motion-reduce:scroll-auto [overscroll-behavior-x:contain] [scrollbar-width:none] [touch-action:manipulation] [&::-webkit-scrollbar]:hidden"
            >
              {services.map((service, index) => (
                <article
                  key={service.id}
                  ref={(el) => {
                    slideRefs.current[index] = el;
                  }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${services.length}: ${service.title}`}
                  className="w-full shrink-0 snap-start snap-always md:w-[85%]"
                >
                  <div
                    data-surface="dark"
                    className="flex h-full flex-col overflow-hidden rounded-media border border-ink/[0.16] bg-carbon text-ink-light"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-ink-light/[0.14] bg-carbon">
                      <ServiceMediaFrame
                        service={service}
                        sizes="(max-width: 767px) calc(100vw - 40px), 85vw"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-5 md:p-7">
                      <p className="font-sans text-xs font-semibold uppercase tracking-eyebrow text-brand-tint">
                        {service.shortLabel}
                      </p>
                      <h3 className="mt-2 font-display text-[1.375rem] font-medium leading-[1.2] tracking-[-0.015em] text-ink-light md:text-[1.625rem]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-base leading-[1.6] text-muted-light">
                        {service.description}
                      </p>

                      <ul className="mt-5 flex flex-wrap gap-2">
                        {service.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-control border border-ink-light/20 bg-carbon-elevated px-3 py-1.5 text-sm font-medium text-ink-light"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-6">
                        <div className="border-t border-ink-light/[0.14] pt-5">
                          <Button
                            type="button"
                            variant="primary"
                            surface="dark"
                            className="w-full justify-center"
                            onClick={() =>
                              openConsultation({ service: service.title })
                            }
                          >
                            <span>Discuss Your Project</span>
                            <span aria-hidden="true">→</span>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Below-Track Controls: Counter + Progress Indicator | 44x44px Prev/Next */}
            <div className="mt-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="shrink-0 font-mono text-sm font-medium tabular-nums text-ink">
                  {formatIndex(activeIndex)} / {formatIndex(services.length - 1)}
                </span>

                <span aria-hidden="true" className="flex items-center gap-1.5">
                  {services.map((service, index) => (
                    <span
                      key={service.id}
                      className={cx(
                        "h-1.5 rounded-full transition-all duration-200 motion-reduce:transition-none",
                        index === activeIndex
                          ? "w-[18px] bg-brand"
                          : "w-1.5 bg-border-strong/60"
                      )}
                    />
                  ))}
                </span>
              </div>

              <div
                ref={controlsRef}
                onKeyDown={handleControlsKeyDown}
                className="flex shrink-0 items-center gap-2"
              >
                <Button
                  type="button"
                  variant="icon"
                  surface="light"
                  aria-label="Previous service"
                  disabled={activeIndex === 0}
                  data-carousel-nav="prev"
                  className="[touch-action:manipulation]"
                  onClick={() => selectCarouselIndex(activeIndex - 1, "prev")}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      d="M19 12H5M12 19l-7-7 7-7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Button>

                <Button
                  type="button"
                  variant="icon"
                  surface="light"
                  aria-label="Next service"
                  disabled={activeIndex === services.length - 1}
                  data-carousel-nav="next"
                  className="[touch-action:manipulation]"
                  onClick={() => selectCarouselIndex(activeIndex + 1, "next")}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 12h14M12 5l7 7-7 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Button>
              </div>
            </div>

            <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
              {announcement}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

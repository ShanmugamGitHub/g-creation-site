"use client";

import Image from "next/image";
import * as m from "motion/react-m";
import {
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useSafeReducedMotion } from "@/components/motion/useSafeReducedMotion";
import { clients } from "@/data/content";
import { cx } from "@/lib/utils";
import { useConsultation } from "@/components/layout/ConsultationProvider";
import { Button } from "@/components/ui/Button";
import { Container, EditorialGrid } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

function formatIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function SelectedWork() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);
  const [canHoverFinePointer, setCanHoverFinePointer] = useState(false);

  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { shouldReduceMotion } = useSafeReducedMotion();
  const { openConsultation } = useConsultation();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 280, damping: 28, mass: 0.5 });
  const springY = useSpring(pointerY, { stiffness: 280, damping: 28, mass: 0.5 });
  const velocityX = useVelocity(springX);
  const microTilt = useTransform(velocityX, [-900, 0, 900], [-2.5, 0, 2.5]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const sync = () => setCanHoverFinePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const activeClient = clients[activeIndex] ?? clients[0];
  const previewClient =
    hoveredIndex !== null ? clients[hoveredIndex] ?? activeClient : activeClient;

  const showFloatingPreview =
    canHoverFinePointer && !shouldReduceMotion && hoveredIndex !== null;

  const handleDesktopPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!canHoverFinePointer || shouldReduceMotion) return;
    const cardWidth = 248;
    const cardHeight = 112;
    const clampedX = Math.max(
      16,
      Math.min(event.clientX + 24, window.innerWidth - cardWidth - 16)
    );
    const clampedY = Math.max(
      16,
      Math.min(event.clientY - 40, window.innerHeight - cardHeight - 16)
    );
    pointerX.set(clampedX);
    pointerY.set(clampedY);
  };

  const handleDesktopKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowDown") {
      nextIndex = (index + 1) % clients.length;
    } else if (event.key === "ArrowUp") {
      nextIndex = (index - 1 + clients.length) % clients.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = clients.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    setActiveIndex(nextIndex);
    rowRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="work"
      tabIndex={-1}
      aria-labelledby="selected-clients-heading"
      className="editorial-section border-b border-ink/[0.12] bg-paper text-ink"
    >
      <Container>
        <SectionHeading
          as="h2"
          align="split"
          tone="light"
          titleId="selected-clients-heading"
          eyebrow="Selected Work"
          title="Trusted across speaking, real estate, and travel."
          description="Partnering with ambitious brands to sharpen positioning, creative output, and measurable growth."
          titleClassName="max-w-[18ch]"
          descriptionClassName="lg:max-w-[38ch]"
        />

        {/* Desktop (>= 1024px): Interactive Client Index + Sticky Client Dossier Stage */}
        <EditorialGrid className="mt-14 hidden items-start lg:grid">
          <div
            className="lg:col-span-6"
            onPointerMove={handleDesktopPointerMove}
            onPointerLeave={() => setHoveredIndex(null)}
          >
            <ul
              aria-label="Selected client partners"
              className="divide-y divide-ink/[0.12] border-y border-ink/[0.12]"
            >
              {clients.map((client, index) => {
                const isActive = index === activeIndex;
                return (
                  <li key={client.name}>
                    <button
                      ref={(el) => {
                        rowRefs.current[index] = el;
                      }}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveIndex(index)}
                      onMouseEnter={() => {
                        setActiveIndex(index);
                        setHoveredIndex(index);
                      }}
                      onFocus={() => setActiveIndex(index)}
                      onKeyDown={(event) => handleDesktopKeyDown(event, index)}
                      className={cx(
                        "group relative flex min-h-[44px] w-full items-center justify-between gap-6 py-7 pl-5 pr-4 text-left transition-colors duration-200 motion-reduce:transition-none",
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

                      <span className="flex items-baseline gap-4">
                        <span
                          className={cx(
                            "font-mono text-xs font-medium tabular-nums transition-colors duration-200 motion-reduce:transition-none",
                            isActive ? "text-brand" : "text-muted"
                          )}
                        >
                          {formatIndex(index)}
                        </span>
                        <span className="font-display text-[clamp(1.5rem,1.25rem+0.9vw,2.125rem)] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
                          {client.name}
                        </span>
                      </span>

                      <span className="flex items-center gap-3">
                        <span className="text-sm font-medium text-muted">
                          {client.category}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cx(
                            "text-sm transition-transform duration-200 motion-reduce:transition-none",
                            isActive
                              ? "translate-x-0.5 text-brand"
                              : "text-muted group-hover:translate-x-0.5"
                          )}
                        >
                          →
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Sticky Client Dossier Stage */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <div className="overflow-hidden rounded-media border border-ink/[0.14] bg-stone shadow-overlay">
              <div
                data-surface="dark"
                className="relative aspect-[4/3] w-full overflow-hidden border-b border-ink/[0.12] bg-carbon text-ink-light"
              >
                <AnimatePresence mode="wait">
                  <m.div
                    key={activeClient.name}
                    initial={shouldReduceMotion ? false : { opacity: 0.25, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0.25, y: -4 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.24 }}
                    className="flex h-full w-full flex-col justify-between p-7 xl:p-9"
                  >
                    {activeClient.media ? (
                      <Image
                        src={activeClient.media.src}
                        alt={activeClient.media.alt}
                        fill
                        sizes="(max-width: 1280px) 46vw, 560px"
                        className="object-cover"
                      />
                    ) : (
                      <>
                        <div className="flex items-center justify-between gap-4 border-b border-ink-light/[0.14] pb-4">
                          <span className="font-sans text-xs font-semibold uppercase tracking-eyebrow text-brand-tint">
                            Client Dossier
                          </span>
                          <span className="font-mono text-xs font-medium tabular-nums text-muted-light">
                            {formatIndex(activeIndex)} / {formatIndex(clients.length - 1)}
                          </span>
                        </div>

                        <div className="my-auto py-4">
                          <p className="font-sans text-xs font-semibold uppercase tracking-eyebrow text-muted-light">
                            {activeClient.category}
                          </p>
                          <h3 className="mt-2 font-display text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.025em] text-ink-light">
                            {activeClient.name}
                          </h3>
                        </div>

                        <div className="rounded-control border border-ink-light/20 bg-carbon-elevated px-4 py-3">
                          <p className="text-xs leading-relaxed text-muted-light">
                            {activeClient.dossierStatus}
                          </p>
                        </div>
                      </>
                    )}
                  </m.div>
                </AnimatePresence>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 p-6 xl:px-8">
                <div>
                  <p className="font-sans text-xs font-semibold uppercase tracking-eyebrow text-brand">
                    {activeClient.category}
                  </p>
                  <p className="mt-1 font-display text-xl font-medium text-ink">
                    {activeClient.name}
                  </p>
                </div>

                <Button
                  type="button"
                  variant="primary"
                  surface="light"
                  onClick={() => openConsultation()}
                >
                  <span>Discuss Similar Scope</span>
                  <span aria-hidden="true">→</span>
                </Button>
              </div>
            </div>
          </div>
        </EditorialGrid>

        {/* Fine-pointer floating preview (desktop hover only, disabled on touch & reduced motion) */}
        {showFloatingPreview && (
          <m.div
            aria-hidden="true"
            data-surface="dark"
            style={{
              x: springX,
              y: springY,
              rotate: microTilt,
            }}
            className="pointer-events-none fixed left-0 top-0 z-30 hidden w-[240px] rounded-control border border-ink-light/30 bg-carbon/95 p-3.5 text-ink-light shadow-cinema backdrop-blur-md lg:block"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-medium text-brand-tint">
                {formatIndex(hoveredIndex ?? activeIndex)}
              </span>
              <span className="font-sans text-[10px] font-semibold uppercase tracking-eyebrow text-muted-light">
                Verified Client
              </span>
            </div>
            <p className="mt-1.5 font-display text-base font-medium text-ink-light">
              {previewClient.name}
            </p>
            <p className="mt-0.5 text-xs text-muted-light">
              {previewClient.category}
            </p>
          </m.div>
        )}

        {/* Mobile & Tablet (< 1024px): Interactive Accordion Disclosure Rows */}
        <div className="mt-10 divide-y divide-ink/[0.12] border-y border-ink/[0.12] lg:hidden">
          {clients.map((client, index) => {
            const isOpen = mobileOpenIndex === index;
            const panelId = `work-dossier-panel-${client.sector}`;

            return (
              <div key={client.name} className="py-1">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setMobileOpenIndex((prev) => (prev === index ? null : index))
                    }
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-3 text-left transition-colors motion-reduce:transition-none"
                  >
                    <span className="flex min-w-0 items-baseline gap-3">
                      <span className="shrink-0 font-mono text-xs font-medium tabular-nums text-brand">
                        {formatIndex(index)}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-xl font-medium leading-tight text-ink">
                          {client.name}
                        </span>
                        <span className="mt-0.5 block text-sm font-normal text-muted">
                          {client.category}
                        </span>
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-strong bg-white text-ink"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className={cx(
                          "transition-transform duration-200 motion-reduce:transition-none",
                          isOpen && "rotate-180"
                        )}
                      >
                        <path
                          d="M6 9l6 6 6-6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  hidden={!isOpen}
                  className="pb-5 pt-1"
                >
                  <div className="rounded-media border border-ink/[0.12] bg-stone p-4">
                    <p className="font-sans text-xs font-semibold uppercase tracking-eyebrow text-brand">
                      Client Dossier · {client.category}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink">
                      {client.media ? client.media.summary : client.dossierStatus}
                    </p>
                    <div className="mt-4">
                      <Button
                        type="button"
                        variant="primary"
                        surface="light"
                        size="compact"
                        onClick={() => openConsultation()}
                        className="w-full sm:w-auto"
                      >
                        <span>Discuss Similar Scope</span>
                        <span aria-hidden="true">→</span>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

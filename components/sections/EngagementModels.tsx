"use client";

import { engagementModels } from "@/data/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { cx } from "@/lib/utils";
import { useConsultation } from "@/components/layout/ConsultationProvider";

export function EngagementModels() {
  const { openConsultation } = useConsultation();

  return (
    <section
      id="engagement"
      tabIndex={-1}
      className="border-y border-ink/10 bg-surface-subtle py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>Engagement Models</Eyebrow>
              <h2
                className="mt-4 max-w-xl font-display font-medium tracking-tight text-ink [text-wrap:balance]"
                style={{ fontSize: "clamp(1.85rem, 1.2rem + 2vw, 2.75rem)" }}
              >
                Flexible ways to partner.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-slate [text-wrap:pretty]">
              Choose ongoing compounding momentum or a focused sprint around a
              specific launch or production milestone.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {engagementModels.map((model) => {
              const isFeatured = Boolean(model.featured);
              return (
                <div
                  key={model.id}
                  className={cx(
                    "flex flex-col justify-between rounded-3xl border p-8 transition-all duration-300 sm:p-10",
                    isFeatured
                      ? "border-ink bg-gradient-to-br from-ink via-ink-900 to-ink-950 text-white shadow-glow"
                      : "border-ink/10 bg-white text-ink shadow-card hover:border-brand/35 hover:shadow-card-hover"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cx(
                          "rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-widest2",
                          isFeatured
                            ? "bg-brand/35 text-brand-400"
                            : "bg-surface-tint text-brand"
                        )}
                      >
                        {model.badge}
                      </span>
                    </div>

                    <h3
                      className={cx(
                        "mt-6 font-display text-2xl font-medium sm:text-3xl",
                        isFeatured ? "text-white" : "text-ink"
                      )}
                    >
                      {model.title}
                    </h3>

                    <p
                      className={cx(
                        "mt-3 max-w-md text-[15px] leading-relaxed [text-wrap:pretty]",
                        isFeatured ? "text-white/80" : "text-slate"
                      )}
                    >
                      {model.description}
                    </p>

                    <ul className="mt-7 space-y-3">
                      {model.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-3 text-sm"
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            className={cx(
                              "mt-0.5 shrink-0",
                              isFeatured ? "text-brand-400" : "text-brand"
                            )}
                            aria-hidden="true"
                          >
                            <path
                              d="M5 12.5l4.5 4.5L19 7.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span
                            className={
                              isFeatured ? "text-white/90" : "text-ink/85"
                            }
                          >
                            {highlight}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-9 pt-2">
                    <button
                      type="button"
                      onClick={() => openConsultation({ engagement: model.title })}
                      className={cx(
                        "inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors sm:w-auto",
                        isFeatured
                          ? "bg-white text-ink hover:bg-surface-tint"
                          : "bg-brand text-white hover:bg-brand-600"
                      )}
                    >
                      <span>
                        {isFeatured
                          ? "Start a Long-Term Partnership"
                          : "Scope a Short-Term Project"}
                      </span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

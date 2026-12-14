"use client";

import Image from "next/image";
import { useState } from "react";
import { services } from "@/data/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconTile } from "@/components/ui/IconTile";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceArtwork } from "@/components/ui/ServiceArtwork";
import { cx } from "@/lib/utils";
import { useConsultation } from "@/components/layout/ConsultationProvider";

export function CoreServices() {
  const [activeId, setActiveId] = useState<string>(services[0].id);
  const { openConsultation } = useConsultation();

  const activeService =
    services.find((svc) => svc.id === activeId) ?? services[0];

  return (
    <section
      id="services"
      tabIndex={-1}
      className="bg-light-grid border-y border-ink/10 bg-surface-subtle py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>Core Services</Eyebrow>
              <h2
                className="mt-4 max-w-xl font-display font-medium tracking-tight text-ink [text-wrap:balance]"
                style={{ fontSize: "clamp(1.85rem, 1.2rem + 2vw, 2.75rem)" }}
              >
                What we do, channel by channel.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-slate [text-wrap:pretty]">
              Select a capability to preview how each channel works together to
              build visibility and trust.
            </p>
          </div>

          {/* Interactive Split Showcase: Selector Rail + Animated Visual Stage */}
          <div className="mt-14 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Interactive Channel Selector Rail (typographic rows, no heavy boxed cards) */}
            <div
              role="tablist"
              aria-label="Core marketing services"
              className="flex flex-row gap-2 overflow-x-auto pb-2 lg:col-span-5 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0"
            >
              {services.map((service) => {
                const isActive = service.id === activeService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    id={`service-tab-${service.id}`}
                    aria-selected={isActive}
                    onClick={() => setActiveId(service.id)}
                    className={cx(
                      "group relative flex min-w-[14rem] shrink-0 items-center gap-4 rounded-2xl px-4 py-4 text-left transition-all duration-200 lg:min-w-0",
                      isActive
                        ? "bg-white text-ink shadow-card"
                        : "text-slate hover:bg-white/60 hover:text-ink"
                    )}
                  >
                    {/* Left active indicator bar */}
                    <span
                      aria-hidden="true"
                      className={cx(
                        "hidden h-8 w-1 rounded-full transition-all duration-300 lg:block",
                        isActive ? "bg-brand" : "bg-transparent"
                      )}
                    />
                    <IconTile
                      icon={service.icon}
                      variant={isActive ? "brand" : "light"}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-lg font-medium leading-snug text-ink">
                        {service.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-light">
                        {service.shortLabel}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className={cx(
                        "hidden text-sm transition-transform duration-200 lg:inline-block",
                        isActive
                          ? "translate-x-0 text-brand"
                          : "-translate-x-1 text-slate-light opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      )}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Animated Dark Visual Stage */}
            <div
              key={activeService.id}
              role="tabpanel"
              tabIndex={0}
              aria-labelledby={`service-tab-${activeService.id}`}
              className="animate-panel-enter overflow-hidden rounded-3xl border border-ink bg-ink-950 text-white shadow-glow lg:col-span-7"
            >
              {/* Visual Artwork Stage */}
              <div className="relative h-64 w-full overflow-hidden border-b border-white/10 sm:h-72">
                <Image
                  src="/images/studio-creative.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover opacity-20"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-900/40"
                />
                <div className="relative z-10 flex h-full w-full items-center justify-center p-4 sm:p-6">
                  <ServiceArtwork serviceId={activeService.id} />
                </div>
              </div>

              {/* Channel Details */}
              <div className="p-7 sm:p-9">
                <p className="font-mono text-xs uppercase tracking-widest2 text-brand-400">
                  {activeService.shortLabel}
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium text-white sm:text-3xl">
                  {activeService.title}
                </h3>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/80 [text-wrap:pretty]">
                  {activeService.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {activeService.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white/90"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <p className="text-sm font-medium text-white/75">
                    {activeService.outcome}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      openConsultation({ service: activeService.title })
                    }
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-400 hover:text-ink-950"
                  >
                    <span>Inquire about {activeService.shortLabel}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

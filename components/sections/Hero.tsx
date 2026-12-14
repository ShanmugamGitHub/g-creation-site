"use client";

import Image from "next/image";
import { brand, contact, hero } from "@/data/content";
import { Pill } from "@/components/ui/Pill";
import { useConsultation } from "@/components/layout/ConsultationProvider";

export function Hero() {
  const { openConsultation } = useConsultation();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-ink-950 text-white"
    >
      {/* Atmospheric cobalt lighting + architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(31,111,235,0.28),transparent_48%),radial-gradient(circle_at_85%_20%,rgba(11,77,163,0.34),transparent_45%)]"
      />
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_30%,#000_45%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-14 md:pb-28 md:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: editorial typography + actions */}
          <div className="lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-3 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-brand-400"
              />
              <span className="font-mono text-[11px] uppercase tracking-widest2 text-white/80">
                {brand.profileLine}
              </span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span className="text-xs font-medium text-brand-400">
                {brand.tagline}
              </span>
            </div>

            <h1
              className="mt-7 font-display font-medium leading-[1.03] tracking-tight text-white [text-wrap:balance]"
              style={{ fontSize: "clamp(2.6rem, 1.4rem + 4vw, 4.5rem)" }}
            >
              <span className="block">{hero.headline[0]}</span>
              <span className="mt-1 block italic text-brand-400">
                {hero.headline[1]}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 [text-wrap:pretty] sm:text-lg">
              {hero.sub}
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {hero.pills.map((pill) => (
                <Pill key={pill} tone="dark">
                  {pill}
                </Pill>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openConsultation()}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all hover:-translate-y-0.5 hover:bg-brand-400 hover:text-ink-950"
              >
                <span>{hero.primaryCta}</span>
                <span aria-hidden="true">→</span>
              </button>

              <a
                href="#services"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white/90 transition-colors hover:border-white/35 hover:bg-white/10 hover:text-white"
              >
                <span>{hero.secondaryCta}</span>
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs text-white/65">
              <span>
                Founder:{" "}
                <strong className="font-semibold text-white">
                  {contact.name}
                </strong>
              </span>
              <a
                href={contact.phoneHref}
                className="font-mono text-white/80 transition-colors hover:text-white"
              >
                {contact.phone}
              </a>
              <a
                href={contact.emailHref}
                className="font-mono text-white/80 transition-colors hover:text-white"
              >
                {contact.email}
              </a>
            </div>
          </div>

          {/* Right column: Bespoke 3D Key Visual + Kinetic SVG Orbit */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              {/* Subtle animated SVG orbital frame behind visual */}
              <svg
                viewBox="0 0 400 400"
                fill="none"
                className="animate-orbit-slow pointer-events-none absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] text-brand-400/25"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="188"
                  stroke="currentColor"
                  strokeDasharray="6 10"
                  strokeWidth="1.2"
                />
              </svg>

              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/15 bg-ink-900 shadow-glow">
                <Image
                  src="/images/hero-agency.jpg"
                  alt="Sculptural glass key illuminated by cobalt light representing brand growth unlocked by G Creation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/75 via-transparent to-ink-950/20"
                />
              </div>

              {/* Floating minimalist key-motif badge */}
              <div className="animate-float-slow absolute -bottom-5 left-5 right-5 flex items-center justify-between gap-4 rounded-2xl border border-white/20 bg-ink-950/85 px-5 py-3.5 shadow-glow backdrop-blur-xl sm:left-8 sm:right-auto sm:min-w-[18rem]">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/35 text-brand-400">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <circle cx="8" cy="12" r="4" />
                      <path d="M12 12h9M17 12v3M20 12v4" strokeLinecap="round" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-display text-sm font-medium text-white">
                      Brand Clarity &amp; Reach
                    </p>
                    <p className="text-[11px] text-white/65">
                      Strategy · Content · Video · Search
                    </p>
                  </div>
                </div>
                <a
                  href="#framework"
                  aria-label="Explore growth framework"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs text-white transition-colors hover:bg-brand-500"
                >
                  ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

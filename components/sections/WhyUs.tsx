"use client";

import Image from "next/image";
import { contact, differentiators } from "@/data/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { useConsultation } from "@/components/layout/ConsultationProvider";

function DifferentiatorGlyph({
  kind,
}: {
  kind: (typeof differentiators)[number]["key"];
}) {
  switch (kind) {
    case "integrated":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
          <circle cx="8" cy="8" r="3" />
          <circle cx="16" cy="8" r="3" />
          <circle cx="12" cy="16" r="3" />
          <path d="M10.5 9.5L12 13M13.5 9.5L12 13" strokeLinecap="round" />
        </svg>
      );
    case "story":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
          <path d="M4 6h16v10H8l-4 4V6z" strokeLinejoin="round" />
        </svg>
      );
    case "strategy":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2" strokeLinecap="round" />
        </svg>
      );
    case "reporting":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
          <path d="M4 19h16M7 15v-4M12 15V7M17 15v-6" strokeLinecap="round" />
        </svg>
      );
    case "reach":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
    case "accountable":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
          <path d="M12 3l7 3v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" strokeLinejoin="round" />
          <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function WhyUs() {
  const { openConsultation } = useConsultation();

  return (
    <section
      id="why-us"
      tabIndex={-1}
      className="mx-auto max-w-6xl px-6 py-20 md:py-28"
    >
      <Reveal>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Studio Photograph + Founder Access */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Why G Creation</Eyebrow>
            <h2
              className="mt-4 font-display font-medium leading-tight tracking-tight text-ink [text-wrap:balance]"
              style={{ fontSize: "clamp(1.85rem, 1.2rem + 2vw, 2.65rem)" }}
            >
              Six reasons brands grow with us.
            </h2>

            <div className="mt-7 overflow-hidden rounded-3xl border border-ink/10 bg-ink-950 text-white shadow-card">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/studio-creative.jpg"
                  alt="G Creation creative strategy and video production studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="scroll-parallax object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/25 to-transparent"
                />
              </div>

              <div className="p-6">
                <p className="font-mono text-[11px] uppercase tracking-widest2 text-brand-400">
                  Founder Accountability
                </p>
                <p className="mt-1.5 font-display text-xl font-medium text-white">
                  Direct access to {contact.name}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  No layers of handoffs — partner directly on strategy,
                  creative direction, and monthly results.
                </p>
                <button
                  type="button"
                  onClick={() => openConsultation()}
                  className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-surface-tint"
                >
                  <span>Speak with {contact.name}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Typographic Hairline Manifesto (no generic boxes or repeated numbers) */}
          <div className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-7">
            {differentiators.map((item) => (
              <div
                key={item.key}
                className="group flex items-start gap-5 py-7 transition-colors hover:bg-surface-subtle/80 sm:px-4"
              >
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-tint text-brand transition-all duration-300 group-hover:scale-105 group-hover:bg-brand group-hover:text-white">
                  <DifferentiatorGlyph kind={item.key} />
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-slate [text-wrap:pretty]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

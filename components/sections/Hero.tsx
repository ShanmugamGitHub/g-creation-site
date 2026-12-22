import Image from "next/image";
import { brand, hero } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { ConsultationTriggerButton } from "@/components/ui/ConsultationTriggerButton";
import { Container, EditorialGrid } from "@/components/ui/Container";
import { HeroDepthFrame } from "@/components/visual/HeroDepthFrame";

export function Hero() {
  return (
    <section
      id="top"
      data-surface="dark"
      className="relative overflow-hidden bg-ink text-white"
    >
      {/* Subtle architectural cobalt illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(40,107,238,0.18),transparent_48%),radial-gradient(circle_at_82%_28%,rgba(11,77,163,0.22),transparent_46%)]"
      />

      <Container className="relative pb-16 pt-10 md:pb-24 md:pt-16 lg:pb-28 lg:pt-20">
        <EditorialGrid className="items-center gap-y-12 lg:gap-y-0">
          {/* Left column: Editorial typography + primary/secondary actions */}
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase leading-[1.4] tracking-eyebrow text-electric-light">
              {brand.name.toUpperCase()} · {brand.tagline.toUpperCase()}
            </p>

            <h1 className="type-hero mt-5 !text-[clamp(2.5rem,1.25rem+3.1vw,4.35rem)] text-white [text-wrap:balance]">
              <span className="block">{hero.headline[0]}</span>
              <span className="mt-1.5 block text-electric-light">
                {hero.headline[1]}
              </span>
            </h1>

            <p className="type-lead mt-6 max-w-[52ch] text-muted-dark [text-wrap:pretty]">
              {hero.sub}
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <ConsultationTriggerButton
                variant="primary"
                surface="dark"
                className="w-full sm:w-auto"
              >
                <span>Discuss Your Project</span>
                <span aria-hidden="true">→</span>
              </ConsultationTriggerButton>

              <Button
                href="#work"
                variant="secondary"
                surface="dark"
                className="w-full sm:w-auto"
              >
                Meet Our Clients
              </Button>
            </div>
          </div>

          {/* Right column: Pre-rendered 3D glass key with bounded CSS depth */}
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <HeroDepthFrame className="mx-auto max-w-[540px] lg:ml-auto lg:mr-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-media border border-silver/20 bg-ink-elevated">
                <Image
                  src="/images/hero-agency.jpg"
                  alt="Sculptural glass key illuminated by cobalt light representing brand growth unlocked by G Creation"
                  fill
                  sizes="(max-width: 579px) calc(100vw - 40px), (max-width: 1023px) 540px, 500px"
                  className="object-cover"
                  priority
                />
                {/* Radial dark-navy edge vignette melting artwork into #081A2B */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_85%_at_50%_48%,transparent_48%,rgba(8,26,43,0.72)_100%)]"
                />
                {/* Subtle stationary top-left specular bevel */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-media ring-1 ring-inset ring-white/15"
                />
              </div>
            </HeroDepthFrame>
          </div>
        </EditorialGrid>
      </Container>
    </section>
  );
}

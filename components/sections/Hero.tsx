import { brand, hero } from "@/data/content";
import { HeroShowreelStage } from "@/components/multimedia/HeroShowreelStage";
import { Button } from "@/components/ui/Button";
import { ConsultationTriggerButton } from "@/components/ui/ConsultationTriggerButton";
import { Container, EditorialGrid } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-ink/[0.12] bg-paper text-ink"
    >
      <Container className="pb-14 pt-10 md:pb-20 md:pt-14 lg:pb-24 lg:pt-16">
        <EditorialGrid className="items-center gap-y-10 lg:gap-y-0">
          {/* Left column: Editorial typography + primary/secondary actions */}
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <Eyebrow tone="brand">
              {brand.name} · {brand.tagline}
            </Eyebrow>

            <h1 className="type-hero mt-5 !text-[clamp(2.5rem,1.4rem+3.4vw,4.6rem)] text-ink [text-wrap:balance]">
              <span className="block">{hero.headline[0]}</span>
              <span className="mt-1 block font-serif font-normal italic tracking-[-0.015em] text-brand">
                {hero.headline[1]}
              </span>
            </h1>

            <p className="type-lead mt-6 max-w-[48ch] text-muted [text-wrap:pretty]">
              {hero.sub}
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <ConsultationTriggerButton
                variant="primary"
                surface="light"
                className="w-full sm:w-auto"
              >
                <span>{hero.primaryCta}</span>
                <span aria-hidden="true">→</span>
              </ConsultationTriggerButton>

              <Button
                href="#work"
                variant="secondary"
                surface="light"
                className="w-full sm:w-auto"
              >
                {hero.secondaryCta}
              </Button>
            </div>
          </div>

          {/* Right column: Interactive 4-chapter studio craft showreel stage */}
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <HeroShowreelStage />
          </div>
        </EditorialGrid>
      </Container>
    </section>
  );
}

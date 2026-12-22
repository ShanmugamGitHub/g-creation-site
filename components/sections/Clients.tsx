import { clients } from "@/data/content";
import { Reveal } from "@/components/motion/Reveal";
import { Container, EditorialGrid } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Clients() {
  return (
    <section
      id="work"
      tabIndex={-1}
      aria-labelledby="selected-clients-heading"
      className="editorial-section border-b border-ink/[0.12] bg-ivory text-ink"
    >
      <Container>
        <EditorialGrid className="items-start gap-y-8 lg:gap-y-0">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <SectionHeading
              as="h2"
              align="left"
              tone="light"
              titleId="selected-clients-heading"
              eyebrow="Selected Clients"
              title="Trusted across speaking, real estate, and travel."
              description="Partnering with ambitious brands to sharpen positioning and growth."
              titleClassName="max-w-[16ch]"
              descriptionClassName="max-w-[34ch]"
            />
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:pt-1">
            <Reveal delayMs={80}>
              <ul className="divide-y divide-ink/[0.12] border-y border-ink/[0.12]">
                {clients.map((client) => (
                  <li
                    key={client.name}
                    className="flex flex-col gap-1.5 py-5 md:flex-row md:items-baseline md:justify-between md:gap-6 md:py-7 xl:py-8"
                  >
                    <div className="inline-flex items-center gap-4">
                      <span
                        aria-hidden="true"
                        className="h-[2px] w-4 shrink-0 rounded-full bg-brand"
                      />
                      <h3 className="font-display text-[clamp(1.5rem,1.25rem+0.95vw,2.125rem)] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
                        {client.name}
                      </h3>
                    </div>
                    <p className="pl-8 text-base leading-normal text-muted md:shrink-0 md:pl-0 md:text-right lg:text-[1.0625rem]">
                      {client.category}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </EditorialGrid>
      </Container>
    </section>
  );
}

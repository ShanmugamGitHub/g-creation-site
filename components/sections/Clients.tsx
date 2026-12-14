import { clients } from "@/data/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

function SectorEmblem({ sector }: { sector: (typeof clients)[number]["sector"] }) {
  switch (sector) {
    case "speaking":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10 text-brand" aria-hidden="true">
          <rect x="19" y="8" width="10" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
          <path d="M13 22a11 11 0 0 0 22 0M24 33v7M18 40h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "realestate":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10 text-brand" aria-hidden="true">
          <path d="M8 40V20l12-8v28M20 40V10l20 8v22M6 40h36" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M26 22h4M26 29h4M13 25h2M13 31h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "travels":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10 text-brand" aria-hidden="true">
          <circle cx="24" cy="24" r="15" stroke="currentColor" strokeWidth="2" />
          <path d="M16 32l5-11 11-5-5 11-11 5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case "holidays":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10 text-brand" aria-hidden="true">
          <path d="M8 32c5-3 10-3 16 0s11 3 16 0M12 38c4-2 8-2 12 0s8 2 12 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="20" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="M24 8v3M12 14l2 2M36 14l-2 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

export function Clients() {
  return (
    <section
      id="clients"
      tabIndex={-1}
      className="mx-auto max-w-6xl px-6 py-20 md:py-24"
    >
      <Reveal>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Eyebrow>Clients We Have Worked With</Eyebrow>
            <h2
              className="mt-4 max-w-xl font-display font-medium tracking-tight text-ink [text-wrap:balance]"
              style={{ fontSize: "clamp(1.75rem, 1.15rem + 1.8vw, 2.5rem)" }}
            >
              Trusted across speaking, real estate, and travel.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate">
            Partnering with ambitious brands to sharpen positioning and growth.
          </p>
        </div>

        {/* Hairline architectural showcase rows instead of generic boxed cards */}
        <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10 md:grid md:grid-cols-2 md:divide-x md:divide-y-0">
          {clients.map((client, idx) => (
            <div
              key={client.name}
              className={`group flex items-center justify-between gap-6 py-8 transition-colors hover:bg-surface-tint/40 md:px-8 ${
                idx < 2 ? "md:border-b md:border-ink/10" : ""
              }`}
            >
              <div className="flex items-center gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-surface-tint/80 transition-transform duration-300 group-hover:scale-105">
                  <SectorEmblem sector={client.sector} />
                </div>
                <div>
                  <p className="font-display text-2xl font-medium text-ink">
                    {client.name}
                  </p>
                  <p className="mt-1 text-sm text-slate">{client.category}</p>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="text-brand opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
              >
                ↗
              </span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

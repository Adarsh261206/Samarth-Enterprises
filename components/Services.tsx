import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { services, servicesNote } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-offwhite py-24 md:py-32 lg:py-36"
    >
      <div className="shell">
        <SectionHeader
          index="07"
          label="Services"
          meta="Supply · Installation · Refilling · Maintenance"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <h2
              id="services-heading"
              className="font-display text-[clamp(2.4rem,5.2vw,5.6rem)] font-bold leading-[0.93] tracking-[-0.05em]"
            >
              FROM SUPPLY
              <br />
              TO <span className="text-brand">AFTERCARE.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-4">
            <p className="max-w-sm text-sm leading-relaxed text-body lg:ml-auto">
              Four practical services that support a fire protection system
              through specification, installation and ongoing use.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 border-t border-line">
          {services.map((service, index) => (
            <Reveal key={service.number} delay={index * 0.04}>
              <a
                href="#contact"
                className="group grid gap-5 border-b border-line py-7 md:grid-cols-12 md:items-center md:gap-6 md:py-8"
              >
                <div className="flex items-center justify-between md:col-span-1 md:block">
                  <span className="font-display text-xs font-extrabold tracking-[0.12em] text-brand">
                    {service.number}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 text-body/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand md:hidden"
                  />
                </div>

                <div className="md:col-span-4">
                  <h3 className="max-w-xs font-display text-2xl font-bold leading-[1.02] tracking-[-0.035em] transition-colors duration-300 group-hover:text-brand md:text-[clamp(1.5rem,2.2vw,2.15rem)]">
                    {service.title}
                  </h3>
                </div>

                <div className="md:col-span-4">
                  <p className="max-w-md text-sm leading-relaxed text-body">
                    {service.description}
                  </p>
                </div>

                <div className="relative aspect-[16/9] overflow-hidden bg-line md:col-span-3 md:aspect-[4/3]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 768px) 25vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/45 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80"
                  />
                  <span className="absolute bottom-3 left-3 text-[8px] font-semibold uppercase tracking-[0.18em] text-white/80">
                    {service.caption}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-2xl text-[11px] leading-relaxed text-body/80">
            {servicesNote}
          </p>
          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-charcoal"
          >
            <span className="hairline-link">Request a service scope</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

import { ArrowUpRight } from "lucide-react";
import { capabilities } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="bg-offwhite py-24 md:py-32 lg:py-36"
    >
      <div className="shell">
        <SectionHeader
          index="03"
          label="Expertise / Capabilities"
          meta="Supply · Installation · Maintenance"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <h2
              id="expertise-heading"
              className="font-display text-[clamp(2.4rem,5.2vw,5.6rem)] font-bold leading-[0.93] tracking-[-0.05em]"
            >
              THREE DISCIPLINES.
              <br />
              <span className="text-body/35">ONE STANDARD.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-4">
            <p className="max-w-sm text-sm leading-relaxed text-body lg:ml-auto">
              A practical, product-first approach to fire protection — from
              specifying the right equipment to supporting the system after it
              is installed.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 border-t border-line">
          {capabilities.map((capability, index) => (
            <Reveal key={capability.number} delay={index * 0.05}>
              <a
                href={capability.href}
                className="group grid gap-6 border-b border-line px-2 py-8 transition-colors duration-500 hover:bg-charcoal hover:text-white sm:px-4 md:grid-cols-12 md:items-start md:gap-8 md:py-12 lg:px-6"
              >
                <div className="flex items-baseline gap-4 md:col-span-1 md:block">
                  <span className="font-display text-xs font-extrabold tracking-[0.12em] text-brand">
                    {capability.number}
                  </span>
                </div>

                <div className="md:col-span-5">
                  <h3 className="font-display text-3xl font-bold leading-none tracking-[-0.04em] transition-colors duration-500 group-hover:text-white md:text-[clamp(2rem,3.2vw,3.2rem)]">
                    {capability.title}
                  </h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {capability.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-line px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-body transition-colors duration-500 group-hover:border-white/20 group-hover:text-white/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-4">
                  <p className="max-w-md text-sm leading-relaxed text-body transition-colors duration-500 group-hover:text-white/65">
                    {capability.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 md:col-span-2 md:justify-end">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-body transition-colors duration-500 group-hover:text-white/55 md:hidden">
                    {capability.linkLabel}
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-line transition-colors duration-500 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-body/70">
            Complete product range · Supply &amp; installation · Refilling
          </p>
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-body/70">
            Requirements scoped on enquiry
          </p>
        </Reveal>
      </div>
    </section>
  );
}

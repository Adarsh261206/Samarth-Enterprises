import { vision } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function VisionValues() {
  return (
    <section
      id="values"
      aria-labelledby="values-heading"
      className="relative overflow-hidden bg-charcoal py-24 text-offwhite md:py-32 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="tech-grid-dark pointer-events-none absolute inset-0 opacity-30"
      />

      <div className="shell relative">
        <SectionHeader
          index="08"
          label="Vision & Values"
          meta="The standard behind the work"
          inverted
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow text-brand">Our vision</p>
            <h2
              id="values-heading"
              className="mt-5 font-display text-[clamp(2.4rem,5vw,5.4rem)] font-bold leading-[0.94] tracking-[-0.05em]"
            >
              TO SAVE LIVES,
              <br />
              PROTECT PROPERTY,
              <br />
              AND KEEP ORGANIZATIONS
              <br />
              <span className="text-brand">THRIVING.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-4 lg:flex lg:flex-col lg:justify-end">
            <p className="max-w-sm text-sm leading-relaxed text-white/60">
              Safety is not a single product or a one-time installation. It is a
              standard that shapes how equipment is selected, how systems are
              supported and how people are protected over time.
            </p>
            <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-5">
              <span aria-hidden="true" className="h-2 w-2 bg-brand" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
                Samarth Enterprises
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {vision.values.map((value, index) => (
            <Reveal
              key={value.number}
              delay={index * 0.05}
              className="group border-b border-white/10 py-7 sm:border-r sm:px-6 sm:last:border-r-0 lg:py-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-[10px] font-extrabold tracking-[0.14em] text-brand">
                  {value.number}
                </span>
                <span
                  aria-hidden="true"
                  className="mt-1 h-px w-8 bg-white/15 transition-all duration-500 group-hover:w-14 group-hover:bg-brand"
                />
              </div>
              <h3 className="mt-8 font-display text-2xl font-bold tracking-[-0.03em] text-white">
                {value.title}
              </h3>
              <p className="mt-3 max-w-[15rem] text-xs leading-relaxed text-white/55">
                {value.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

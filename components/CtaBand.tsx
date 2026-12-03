import { ArrowUpRight, Phone } from "lucide-react";
import { site } from "@/lib/content";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBand() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-brand text-white"
    >
      <div
        aria-hidden="true"
        className="tech-grid-dark pointer-events-none absolute inset-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full border border-white/10"
      />

      <div className="shell relative py-20 md:py-28 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow text-white/65">Start a requirement</p>
            <h2
              id="cta-heading"
              className="mt-5 font-display text-[clamp(2.6rem,6vw,6.4rem)] font-bold leading-[0.9] tracking-[-0.055em]"
            >
              READY TO PROTECT
              <br />
              WHAT MATTERS?
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-4">
            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              Tell us what you need to protect. We will help define the right
              equipment, the right system materials and the support that follows.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-4 bg-white px-6 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-charcoal transition-colors duration-300 hover:bg-charcoal hover:text-white"
                >
                  Request a Quote
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </Magnetic>
              <a
                href={site.phoneHref}
                className="group inline-flex items-center gap-3 border border-white/35 px-5 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
              >
                <Phone aria-hidden="true" className="h-4 w-4" />
                Call the team
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal
          delay={0.2}
          className="mt-14 flex flex-col gap-4 border-t border-white/25 pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
            Fire protection equipment · Installation · Refilling · Maintenance
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] font-semibold text-white/75">
            <a
              href={site.phoneHref}
              className="hairline-link uppercase tracking-[0.16em] hover:text-white"
            >
              {site.phoneDisplay}
            </a>
            <a
              href={site.emailHref}
              className="hairline-link break-all tracking-[0.04em] hover:text-white"
            >
              {site.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

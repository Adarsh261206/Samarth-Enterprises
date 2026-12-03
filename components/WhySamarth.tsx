import { ArrowUpRight, Phone } from "lucide-react";
import { reasons, site } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function WhySamarth() {
  return (
    <section
      id="why"
      aria-labelledby="why-heading"
      className="border-t border-line bg-paper py-24 md:py-32 lg:py-36"
    >
      <div className="shell">
        <SectionHeader
          index="09"
          label="Why Samarth"
          meta="Focused on fire protection"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <h2
                  id="why-heading"
                  className="font-display text-[clamp(2.4rem,5.2vw,5.6rem)] font-bold leading-[0.93] tracking-[-0.05em]"
                >
                  WHY
                  <br />
                  <span className="text-brand">SAMARTH.</span>
                </h2>
                <p className="mt-7 max-w-sm text-sm leading-relaxed text-body">
                  A focused fire protection partner should make the process
                  clearer, not more complicated. Our role is to help connect the
                  right products, the right support and the right people.
                </p>
              </Reveal>

              <Reveal
                delay={0.15}
                className="mt-10 border border-line bg-offwhite p-6"
              >
                <p className="eyebrow text-brand">Direct assistance</p>
                <p className="mt-3 font-display text-xl font-semibold leading-tight tracking-[-0.025em]">
                  Have a requirement or a product question?
                </p>
                <p className="mt-3 text-xs leading-relaxed text-body">
                  Speak directly with the team about specifications, availability
                  or a site-specific requirement.
                </p>
                <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5">
                  <a
                    href={site.phoneHref}
                    className="group flex items-center justify-between gap-4 text-xs font-semibold text-charcoal"
                  >
                    <span className="flex items-center gap-2.5">
                      <Phone aria-hidden="true" className="h-4 w-4 text-brand" />
                      {site.phoneDisplay}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-body/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                  <a
                    href={site.emailHref}
                    className="group flex items-center justify-between gap-4 break-all text-xs font-semibold text-charcoal"
                  >
                    <span>{site.email}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-body/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-line">
              {reasons.map((reason, index) => (
                <Reveal key={reason.number} delay={index * 0.04}>
                  <div className="group grid grid-cols-[auto_1fr] gap-5 border-b border-line py-7 transition-colors duration-300 hover:bg-offwhite sm:gap-7 sm:px-4 sm:py-8">
                    <span className="font-display text-xs font-extrabold tracking-[0.12em] text-brand">
                      {reason.number}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold leading-none tracking-[-0.035em] sm:text-[clamp(1.6rem,2.4vw,2.2rem)]">
                        {reason.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-body">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-7 flex items-center justify-between gap-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-body/70">
                One coordinated source
              </p>
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-charcoal"
              >
                <span className="hairline-link">Start a conversation</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

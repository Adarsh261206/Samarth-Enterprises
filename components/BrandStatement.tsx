import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { introduction } from "@/lib/content";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { MaskText } from "@/components/ui/MaskText";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function BrandStatement() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-paper py-24 md:py-32 lg:py-40"
    >
      <div className="shell">
        <SectionHeader
          index="02"
          label={introduction.eyebrow}
          meta="Turnkey fire protection"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2
              id="about-heading"
              className="font-display text-[clamp(2.5rem,5.2vw,5.4rem)] font-bold leading-[0.93] tracking-[-0.05em]"
            >
              <MaskText>SAFETY IS NOT AN</MaskText>
              <MaskText delay={0.06}>AFTERTHOUGHT.</MaskText>
              <MaskText delay={0.12} className="text-body/35">
                IT IS A <span className="text-brand">SYSTEM.</span>
              </MaskText>
            </h2>

            <Reveal delay={0.2} className="mt-10 grid gap-6 md:grid-cols-2">
              <p className="text-lg leading-relaxed text-charcoal md:col-span-2 md:max-w-2xl">
                {introduction.paragraphs[0]}
              </p>
              <p className="text-[14px] leading-relaxed text-body">
                {introduction.paragraphs[1]}
              </p>
              <p className="text-[14px] leading-relaxed text-body">
                {introduction.paragraphs[2]}
              </p>
            </Reveal>

            <Reveal
              delay={0.3}
              className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6"
            >
              <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-body">
                <span aria-hidden="true" className="h-2 w-2 bg-brand" />
                {introduction.note}
              </p>
              <a
                href="#expertise"
                className="group inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-charcoal"
              >
                <span className="hairline-link">Explore our capabilities</span>
                <span className="flex h-9 w-9 items-center justify-center border border-line transition-colors duration-300 group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-white">
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal className="mb-4 flex items-center justify-between">
              <span className="eyebrow text-body/70">On site</span>
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-body/60">
                {introduction.caption}
              </span>
            </Reveal>
            <ImageReveal className="relative aspect-[4/5] w-full bg-line">
              <Image
                src={introduction.image}
                alt={introduction.imageAlt}
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent"
              />
              <div className="absolute inset-x-5 bottom-5 border border-white/20 bg-charcoal/80 p-4 backdrop-blur-sm sm:inset-x-6 sm:bottom-6">
                <p className="eyebrow text-white/45">Operating principle</p>
                <p className="mt-2 font-display text-xl font-semibold leading-tight tracking-[-0.02em] text-white">
                  One coordinated source for equipment, installation and
                  aftercare.
                </p>
              </div>
            </ImageReveal>
            <Reveal
              delay={0.15}
              className="mt-4 flex items-start justify-between gap-6 border-t border-line pt-4"
            >
              <p className="max-w-[22rem] text-xs leading-relaxed text-body">
                Product selection, system materials and service support are
                coordinated around the requirement at hand.
              </p>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
                02 / 10
              </span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

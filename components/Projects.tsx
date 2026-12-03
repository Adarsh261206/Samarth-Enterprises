import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects, projectsNote } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-charcoal py-24 text-offwhite md:py-32 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="tech-grid-dark pointer-events-none absolute inset-0 opacity-40"
      />

      <div className="shell relative">
        <SectionHeader
          index="05"
          label="Selected Projects"
          meta={`${projects.length.toString().padStart(2, "0")} references`}
          inverted
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <h2
              id="projects-heading"
              className="font-display text-[clamp(2.4rem,5.2vw,5.6rem)] font-bold leading-[0.93] tracking-[-0.05em]"
            >
              PROTECTION, PUT
              <br />
              INTO PRACTICE<span className="text-brand">.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-4">
            <p className="eyebrow text-white/45">
              Selected Projects &amp; Professional Experience
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              A record of completed project references across developments and
              construction — built around safety, present across projects.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-14 hidden lg:block">
          <div className="flex h-[600px] gap-1.5">
            {projects.map((project) => (
              <article
                key={project.name}
                className="project-panel group relative overflow-hidden bg-charcoal-2"
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover opacity-65 grayscale-[25%] transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:opacity-100 group-hover:grayscale-0"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/35 to-charcoal/10 transition-opacity duration-500 group-hover:from-charcoal/95 group-hover:via-charcoal/15"
                />

                <div className="relative flex h-full flex-col justify-between p-5 xl:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-xs font-extrabold tracking-[0.14em] text-brand">
                      {project.number}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/40 [writing-mode:vertical-rl]">
                        {project.meta}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 -translate-y-1 translate-x-1 text-white/0 transition-all duration-500 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-brand"
                      />
                    </div>
                  </div>

                  <div>
                    <span
                      aria-hidden="true"
                      className="mb-4 block h-2 w-2 bg-brand"
                    />
                    <h3 className="max-w-[14rem] font-display text-[clamp(1.3rem,1.9vw,2rem)] font-bold leading-[0.95] tracking-[-0.035em] text-white">
                      {project.name}
                    </h3>
                    <div className="mt-3 grid grid-rows-[0fr] opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-rows-[1fr] group-hover:opacity-100">
                      <p className="max-w-[16rem] overflow-hidden text-[11px] leading-relaxed text-white/55">
                        Completed project reference. Scope and details available
                        on request.
                      </p>
                    </div>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100"
                />
              </article>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 lg:hidden">
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8">
            {projects.map((project) => (
              <article
                key={project.name}
                className="relative aspect-[4/5] min-w-[82vw] snap-start overflow-hidden bg-charcoal-2 sm:min-w-[56vw]"
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 640px) 56vw, 82vw"
                  className="object-cover opacity-80"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/25 to-charcoal/5"
                />
                <div className="relative flex h-full flex-col justify-between p-5">
                  <div className="flex items-start justify-between">
                    <span className="font-display text-xs font-extrabold tracking-[0.14em] text-brand">
                      {project.number}
                    </span>
                    <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/45">
                      {project.meta}
                    </span>
                  </div>
                  <div>
                    <span
                      aria-hidden="true"
                      className="mb-4 block h-2 w-2 bg-brand"
                    />
                    <h3 className="font-display text-2xl font-bold leading-[0.95] tracking-[-0.035em] text-white">
                      {project.name}
                    </h3>
                    <p className="mt-3 text-[11px] leading-relaxed text-white/55">
                      Completed project reference. Scope and details available
                      on request.
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.18em] text-white/35">
            Swipe to explore references
          </p>
        </div>

        <Reveal className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-2xl text-[11px] leading-relaxed text-white/40">
            {projectsNote}
          </p>
          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white"
          >
            <span className="hairline-link">Discuss a project requirement</span>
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

import Image from "next/image";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { footerLinks, site } from "@/lib/content";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const linkGroups = [
  { title: "Products", links: footerLinks.products },
  { title: "Services", links: footerLinks.services },
  { title: "Company", links: footerLinks.company },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-charcoal text-offwhite">
      <div
        aria-hidden="true"
        className="tech-grid-dark pointer-events-none absolute inset-0 opacity-25"
      />
      <div className="shell relative z-10 pt-16 md:pt-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <a
              href="#home"
              aria-label="Samarth Enterprises — back to top"
              className="inline-flex bg-white px-3 py-2"
            >
              <Image
                src="/brand/logo-wordmark.png"
                alt="Samarth Enterprises"
                width={671}
                height={98}
                className="h-9 w-auto"
              />
            </a>
            <p className="mt-6 max-w-sm font-display text-2xl font-semibold leading-[1.08] tracking-[-0.03em] text-white">
              Complete fire protection solutions. Engineered for safety. Built
              on reliability.
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/45">
              Fire protection equipment supply, system installation, refilling
              and annual maintenance — coordinated from Bhandup West, Mumbai.
            </p>

            <div className="mt-7 flex flex-col gap-3">
              <a
                href={site.phoneHref}
                className="group flex w-fit items-center gap-3 text-xs text-white/65 transition-colors duration-300 hover:text-white"
              >
                <Phone aria-hidden="true" className="h-4 w-4 text-brand" />
                {site.phoneDisplay}
              </a>
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-fit items-center gap-3 text-xs text-white/65 transition-colors duration-300 hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4 text-brand" />
                WhatsApp the team
              </a>
              <a
                href={site.emailHref}
                className="group flex w-fit items-center gap-3 break-all text-xs text-white/65 transition-colors duration-300 hover:text-white"
              >
                <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-brand" />
                {site.email}
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.addressDisplay)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-fit items-start gap-3 text-xs leading-relaxed text-white/65 transition-colors duration-300 hover:text-white"
              >
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                />
                <span className="max-w-[19rem]">{site.addressDisplay}</span>
              </a>
            </div>
          </div>

          {linkGroups.map((group) => (
            <div key={group.title} className="lg:col-span-2">
              <h3 className="eyebrow text-white/40">{group.title}</h3>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group inline-flex items-start gap-2 text-xs leading-relaxed text-white/60 transition-colors duration-300 hover:text-white"
                    >
                      <span className="hairline-link">{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-1">
            <a
              href="#contact"
              className="group inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors duration-300 hover:border-brand hover:bg-brand"
              aria-label="Go to contact form"
            >
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[9px] font-medium uppercase tracking-[0.18em] text-white/35">
            <span>© {year} Samarth Enterprises</span>
            <span aria-hidden="true" className="h-1 w-1 bg-white/20" />
            <span>Bhandup West / Mumbai</span>
          </div>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/45 transition-colors duration-300 hover:text-white"
          >
            Back to top
            <ArrowUp
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-5 pb-2 sm:px-8"
      >
        <p className="font-display text-[clamp(4rem,16vw,15rem)] font-extrabold leading-[0.72] tracking-[-0.07em] text-white/[0.035]">
          SAMARTH
        </p>
      </div>
    </footer>
  );
}

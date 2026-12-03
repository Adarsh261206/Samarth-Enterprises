"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
} from "motion/react";
import { ArrowUpRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "@/lib/content";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const hasOpenedRef = useRef(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const probe = window.innerHeight * 0.38;
      let current = "";

      for (const link of navLinks) {
        const element = document.getElementById(link.section);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.top <= probe && rect.bottom > probe) {
          current = link.section;
          break;
        }
      }

      setActive((previous) => (previous === current ? previous : current));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    if (open) {
      hasOpenedRef.current = true;
      root.style.overflow = "hidden";
      window.dispatchEvent(new CustomEvent("samarth:lock", { detail: true }));
      const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 80);
      return () => window.clearTimeout(timer);
    }

    root.style.overflow = "";
    window.dispatchEvent(new CustomEvent("samarth:lock", { detail: false }));
    if (hasOpenedRef.current) {
      menuButtonRef.current?.focus();
    }

    return () => {
      root.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function handleMenuNavigate(
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) {
    event.preventDefault();
    setOpen(false);
    window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent("samarth:scrollTo", { detail: href }));
    }, 120);
  }

  function handleTrapFocus(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab" || !overlayRef.current) return;

    const focusable = Array.from(
      overlayRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      ),
    ).filter((element) => element.offsetParent !== null);

    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ${
          scrolled
            ? "border-b border-line bg-paper/95 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <motion.div
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-brand"
          style={{ scaleX: scrollYProgress }}
        />
        <div className="shell grid h-[var(--header-height)] grid-cols-[1fr_auto] items-center gap-3 lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
          <a
            href="#home"
            aria-label="Samarth Enterprises — back to top"
            className="relative z-10 shrink-0 justify-self-start"
          >
            <Image
              src="/brand/logo-wordmark.png"
              alt="Samarth Enterprises"
              width={671}
              height={98}
              priority
              className="h-[30px] w-auto max-w-none min-[375px]:h-9 md:h-11 lg:h-9 xl:h-11"
            />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 justify-self-center lg:flex xl:gap-9"
          >
            {navLinks.map((link) => {
              const isActive = active === link.section;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-300 ${
                    isActive
                      ? "text-charcoal"
                      : "text-body hover:text-charcoal"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-[2px] h-px bg-brand transition-transform duration-500 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    } origin-left`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 justify-self-end">
            <a
              href="#contact"
              className="group hidden h-11 items-center gap-3 rounded-lg bg-brand px-5 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-brand-deep sm:inline-flex"
            >
              Request a Quote
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label="Open navigation menu"
              className="group flex h-11 items-center gap-3 rounded-lg border border-line bg-paper/60 px-4 text-[10px] font-bold uppercase tracking-[0.18em] text-charcoal transition-colors hover:border-charcoal lg:hidden"
            >
              <span className="hidden min-[480px]:inline">Menu</span>
              <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-[90] overflow-y-auto overscroll-contain bg-charcoal text-offwhite lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onKeyDown={handleTrapFocus}
            data-lenis-prevent
          >
            <div
              aria-hidden="true"
              className="tech-grid-dark pointer-events-none absolute inset-0 opacity-50"
            />
            <div className="relative shell flex h-[var(--header-height)] items-center justify-between">
              <a
                href="#home"
                onClick={(event) => handleMenuNavigate(event, "#home")}
                className="bg-white px-3 py-2"
                aria-label="Samarth Enterprises — back to top"
              >
                <Image
                  src="/brand/logo.png"
                  alt="Samarth Enterprises"
                  width={409}
                  height={98}
                  className="h-8 w-auto"
                />
              </a>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-11 items-center gap-3 border border-white/20 px-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-white/60"
              >
                Close
                <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="relative shell flex min-h-[calc(100dvh-var(--header-height))] flex-col justify-between pb-8 pt-4">
              <nav aria-label="Mobile navigation" className="mt-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.08 + index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={(event) => handleMenuNavigate(event, link.href)}
                      className="group flex items-center justify-between border-b border-white/10 py-4"
                    >
                      <span className="font-display text-[clamp(2.1rem,9vw,3.4rem)] font-bold leading-none tracking-[-0.045em] transition-colors group-hover:text-brand">
                        {link.label}
                      </span>
                      <span className="flex items-center gap-4">
                        <span className="text-[10px] font-medium tracking-[0.2em] text-white/35">
                          0{index + 1}
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-5 w-5 text-brand transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                        />
                      </span>
                    </a>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="mt-10 border-t border-white/10 pt-6"
              >
                <p className="eyebrow text-white/35">Direct contact</p>
                <div className="mt-4 grid gap-3">
                  <a
                    href={site.phoneHref}
                    className="flex items-center gap-3 text-sm text-white/80 transition-colors hover:text-white"
                  >
                    <Phone aria-hidden="true" className="h-4 w-4 text-brand" />
                    {site.phoneDisplay}
                  </a>
                  <a
                    href={site.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-white/80 transition-colors hover:text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-brand" />
                    WhatsApp
                  </a>
                  <a
                    href={site.emailHref}
                    className="flex items-center gap-3 text-sm text-white/80 transition-colors hover:text-white"
                  >
                    <Mail aria-hidden="true" className="h-4 w-4 text-brand" />
                    {site.email}
                  </a>
                  <p className="mt-2 flex items-start gap-3 text-xs leading-relaxed text-white/45">
                    <MapPin
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                    />
                    {site.addressDisplay}
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

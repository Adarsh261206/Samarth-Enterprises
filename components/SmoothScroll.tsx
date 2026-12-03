"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let lenis: Lenis | null = null;
    let frame = 0;

    const scrollToHash = (hash: string) => {
      const section = document.querySelector<HTMLElement>(hash);
      if (!section) return;

      if (lenis) {
        lenis.start();
        lenis.scrollTo(section, {
          offset: -84,
          duration: 1.35,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
      } else {
        section.scrollIntoView({ behavior: "auto", block: "start" });
      }

      if (window.location.hash !== hash) {
        window.history.pushState(null, "", hash);
      }
    };

    if (!reducedMotion) {
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        frame = window.requestAnimationFrame(raf);
      };
      frame = window.requestAnimationFrame(raf);
    }

    const handleAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      if (!document.querySelector(hash)) return;

      event.preventDefault();
      scrollToHash(hash);
    };

    const handleCustomScroll = (event: Event) => {
      const hash = (event as CustomEvent<string>).detail;
      if (hash) scrollToHash(hash);
    };

    const handleLock = (event: Event) => {
      if (!lenis) return;
      const locked = (event as CustomEvent<boolean>).detail;
      if (locked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    document.addEventListener("click", handleAnchorClick);
    window.addEventListener("samarth:scrollTo", handleCustomScroll);
    window.addEventListener("samarth:lock", handleLock);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("samarth:scrollTo", handleCustomScroll);
      window.removeEventListener("samarth:lock", handleLock);
      window.cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);

  return null;
}

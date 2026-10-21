"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Restrained scroll-reveal.
 *
 * Elements marked with `data-reveal` are only hidden if they are BELOW the
 * viewport when this runs, so nothing the visitor can already see is ever
 * hidden or delayed. If JS fails, everything simply stays visible.
 * Reduced-motion users get no transition (see globals.css).
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const vh = window.innerHeight;
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top > vh) {
        el.classList.add("reveal-pending");
        io.observe(el);
      }
    });

    return () => io.disconnect();
  }, [pathname]);

  return null;
}

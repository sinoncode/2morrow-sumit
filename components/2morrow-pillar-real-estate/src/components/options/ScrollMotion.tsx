"use client";

import { useEffect } from "react";

/**
 * Scroll animations shared by every page: blocks fade and slide in as they enter the screen,
 * with a short stagger inside grids and lists. Disabled when the visitor prefers reduced motion.
 */
const TARGETS = [
  "main section .container > *",
  "main section ul > li",
  "main section ol > li",
  "main section .opt-tiles > article",
  "main section .opt-pillars > article",
  "main section .start-position > article",
  "main section [data-motion]",
].join(",");

export function ScrollMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter(
      (el) => !el.closest("form, .cc, .faq, .sm-skip, header, footer") && !el.classList.contains("sm"),
    );
    els.forEach((el) => {
      const parent = el.parentElement;
      const i = parent ? Array.from(parent.children).indexOf(el) : 0;
      el.classList.add("sm");
      el.style.transitionDelay = `${Math.min(i, 6) * 70}ms`;
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            el.classList.add("sm-in");
            io.unobserve(el);
            window.setTimeout(() => (el.style.transitionDelay = ""), 1200);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

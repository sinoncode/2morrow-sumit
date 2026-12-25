"use client";

import { useEffect, useState } from "react";
import { ScrollMotion } from "./ScrollMotion";

/**
 * Floating "Request a consultation" button, shown once the hero is scrolled past and hidden near the form.
 * Also mounts the shared scroll animations (ScrollMotion), so every page using it is animated.
 */
export function StickyCta({ href = "#contact", label = "Request a consultation" }: { href?: string; label?: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const form = document.querySelector(href);
      const nearForm = form ? form.getBoundingClientRect().top < window.innerHeight * 0.8 && form.getBoundingClientRect().bottom > 0 : false;
      setShow(window.scrollY > 600 && !nearForm);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [href]);
  return (
    <>
      <ScrollMotion />
      <a href={href} className={`sticky-cta${show ? " on" : ""}`} aria-hidden={!show} tabIndex={show ? 0 : -1}>
        {label}
      </a>
    </>
  );
}

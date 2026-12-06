"use client";
import { useEffect, useRef } from "react";
import type { ElementType, ReactNode } from "react";

export default function Reveal({
  children, className = "", delay = 0, as: Tag = "div",
}: {
  children: ReactNode; className?: string; delay?: number; as?: ElementType;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("in");
      return;
    }

    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } },
      { threshold: 0.12, rootMargin: "0px 0px -40px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ ["--d" as any]: `${delay}s` }}>
      {children}
    </Tag>
  );
}

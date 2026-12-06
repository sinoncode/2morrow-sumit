"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import "./journey.css";
import {
  Lightbulb,
  Search,
  MapPin,
  House,
  ShieldCheck,
  Handshake,
  Truck,
  Sparkles,
} from "lucide-react";


const stages = [
  {
    id: "dream",
    x: 60,
    y: 92,
    label: "Dream",
    top: true,
    icon: Lightbulb,
    d: "Explore possibilities and refine the dream/wish.",
  },
  {
    id: "discovery",
    x: 200,
    y: 205,
    label: "Discovery",
    top: false,
    icon: Search,
    d: "Understand needs, priorities and local questions.",
  },
  {
    id: "destination",
    x: 340,
    y: 80,
    label: "Destination",
    top: true,
    icon: MapPin,
    d: "Share honest insight into housing and daily life.",
  },
  {
    id: "property",
    x: 480,
    y: 200,
    label: "Property",
    top: false,
    icon: House,
    d: "Add neighbourhood context and collaborate with the agency.",
  },
  {
    id: "verification",
    x: 620,
    y: 88,
    label: "Verification",
    top: true,
    icon: ShieldCheck,
    d: "Add practical points and connect qualified experts.",
  },
  {
    id: "purchase",
    x: 760,
    y: 198,
    label: "Purchase",
    top: false,
    icon: Handshake,
    d: "Factor in communication with experts as the client manages the transaction.",
  },
  {
    id: "relocation",
    x: 900,
    y: 82,
    label: "Relocation",
    top: true,
    icon: Truck,
    d: "Holistic services and support the move and first steps.",
  },
  {
    id: "newlife",
    x: 1010,
    y: 190,
    label: "New life",
    top: false,
    icon: Sparkles,
    d: "Remain the local connection and support your integration.",
  },
];

export default function JourneyGraph() {
  const wrapRef = useRef<HTMLDivElement>(null);

  const [tip, setTip] = useState<{
    s: (typeof stages)[0];
    px: number;
    py: number;
  } | null>(null);

  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;

    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const show = (
    stage: (typeof stages)[0],
    event: React.MouseEvent<SVGGElement>
  ) => {
    if (!wrapRef.current) return;

    const rect = wrapRef.current.getBoundingClientRect();

    setTip({
      s: stage,
      px: event.clientX - rect.left,
      py: event.clientY - rect.top,
    });
  };

  return (
    <section className="section journey" id="journey">
      {/* Background decoration */}
      <div className="journey__background" aria-hidden="true" />

      <div className="journey__container">
        {/* Heading */}
        <div className="journey__heading">
          <Reveal>
            <span className="journey__eyebrow">
              YOUR JOURNEY WITH 2MORROW
            </span>

            <h2 className="h2 journey__title">
              Where angels support the
              <span> 2morrow journey</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="journey__subtitle">
              Human local support across every stage of your journey.
              From the first dream to building your new life.
            </p>
          </Reveal>
        </div>

        {/* Journey Graph */}
        <Reveal delay={0.15}>
          <div
            ref={wrapRef}
            className={`journey__wrap ${drawn ? "drawn" : ""}`}
            onMouseLeave={() => setTip(null)}
          >
            <svg
              className="journey__svg"
              viewBox="0 0 1080 260"
              role="img"
              aria-label="The eight stages of the 2morrow journey"
            >
              <defs>
                <linearGradient
                  id="jg"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="0"
                >
                  <stop offset="0%" stopColor="#5b8def" />
                  <stop offset="50%" stopColor="#2780c3" />
                  <stop offset="100%" stopColor="#17b890" />
                </linearGradient>

                <filter
                  id="nodeShadow"
                  x="-100%"
                  y="-100%"
                  width="300%"
                  height="300%"
                >
                  <feDropShadow
                    dx="0"
                    dy="3"
                    stdDeviation="4"
                    floodColor="#0b2a4a"
                    floodOpacity="0.15"
                  />
                </filter>
              </defs>

              {/* Subtle landscape */}
              <path
                d="M0 235 Q180 165 360 215 Q540 260 720 210 Q900 165 1080 220 L1080 260 L0 260Z"
                fill="#cfe6ea"
                opacity="0.35"
              />

              {/* Animated journey line */}
              <path
                className="j-path"
                d="M40 130 C120 40, 160 220, 240 135 C320 55, 360 225, 440 140 C520 60, 560 220, 640 130 C720 45, 760 225, 840 140 C920 60, 960 210, 1040 120"
                fill="none"
                stroke="url(#jg)"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Journey nodes */}
              {stages.map((stage) => {
  const Icon = stage.icon;

  return (
    <g
      key={stage.id}
      className="j-node"
      tabIndex={0}
      role="button"
      aria-label={`${stage.label}: ${stage.d}`}
      onMouseEnter={(event) => show(stage, event)}
      onMouseMove={(event) => show(stage, event)}
      onMouseLeave={() => setTip(null)}
      onClick={(event) => show(stage, event)}
    >
      {/* Outer glow */}
      <circle
        cx={stage.x}
        cy={stage.y}
        r="20"
        fill="#ffffff"
        opacity="0.45"
        className="j-node__pulse"
      />

      {/* Main icon circle */}
      <circle
        className="core"
        cx={stage.x}
        cy={stage.y}
        r="17"
        fill="#ffffff"
        stroke="#2780c3"
        strokeWidth="1.5"
      />

      {/* Icon */}
      <foreignObject
        x={stage.x - 9}
        y={stage.y - 9}
        width="18"
        height="18"
        className="j-node__icon-wrapper"
      >
        <div
          {...{ xmlns: "http://www.w3.org/1999/xhtml" }}
          className="j-node__icon"
        >
          <Icon size={18} strokeWidth={2} />
        </div>
      </foreignObject>

      {/* Stage label */}
      <text
        x={stage.x}
        y={stage.top ? stage.y - 30 : stage.y + 39}
        textAnchor="middle"
        className="j-node__label"
      >
        {stage.label}
      </text>
    </g>
  );
})}
            </svg>

            {/* Interactive tooltip */}
            <div
              className={`j-tip ${tip ? "show" : ""}`}
              style={{
                left: tip?.px ?? 0,
                top: tip?.py ?? 0,
                transform: tip
                  ? `translate(-50%, ${
                      tip.s.top
                        ? "calc(-100% - 22px)"
                        : "22px"
                    })`
                  : undefined,
              }}
              role="status"
            >
              {tip && (
                <>
                  <strong>{tip.s.label}</strong>
                  <span>{tip.s.d}</span>
                </>
              )}
            </div>
          </div>
        </Reveal>

        {/* Legend */}
        <Reveal delay={0.25}>
          <div className="j-legend">
            <span>
              <i
                className="lg-dot"
                style={{ background: "#17b890" }}
              />
              Key angel support
            </span>

            <span>
              <i
                className="lg-dot"
                style={{ background: "#5b8def" }}
              />
              Angel support
            </span>

            <span>
              <i
                className="lg-dot"
                style={{ background: "#0b2a4a" }}
              />
              Led by licensed professionals
            </span>

            <span>
              <i className="lg-dot lg-dot--handoff" />
              Collaboration hand-off
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
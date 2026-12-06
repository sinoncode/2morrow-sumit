"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import "./cycle.css"

import {
  UserRound,
  ClipboardList,
  UserRoundPlus,
  Building2,
  HandHeart,
  UsersRound,
} from "lucide-react";

const nodes = [
  {
    id: "client",
    label: "Client",
    sub: "Explores possibilities",
    tip: "The client explores possibilities for a new life abroad.",
    icon: UserRound,
    color: "#12b8d0",
    x: 50,
    y: 4,
  },
  {
    id: "transition",
    label: "Transition",
    sub: "Plans and prepares",
    tip: "With honest insight and guidance, the client prepares for the next step.",
    icon: ClipboardList,
    color: "#12b98b",
    x: 88,
    y: 18,
  },
  {
    id: "resident",
    label: "New resident",
    sub: "Builds a new life",
    tip: "A new resident settles into their destination and starts building a new life.",
    icon: UserRoundPlus,
    color: "#2864e8",
    x: 94,
    y: 55,
  },
  {
    id: "community",
    label: "Community",
    sub: "Stronger, more vibrant places",
    tip: "New residents become part of stronger, more vibrant local communities.",
    icon: Building2,
    color: "#079b76",
    x: 75,
    y: 88,
  },
  {
    id: "angel",
    label: "Angel",
    sub: "Shares experience",
    tip: "Happy residents often become tomorrow's Angels, sharing their local experience.",
    icon: HandHeart,
    color: "#16b7a3",
    x: 25,
    y: 88,
  },
  {
    id: "help",
    label: "Helps the next client",
    sub: "A more informed decision",
    tip: "Angels share honest local knowledge, helping the next client make a more informed decision.",
    icon: UsersRound,
    color: "#13a9d5",
    x: 6,
    y: 55,
  },
];

export default function Cycle() {
  const [active, setActive] = useState(nodes[0]);

  return (
    <section className="section ecosystem-section" id="ecosystem">
      <div className="container ecosystem-container">

        {/* Left content */}
        <div className="ecosystem-content">
          <Reveal>
            <span className="ecosystem-eyebrow">
              THE 2MORROW ECOSYSTEM
            </span>

            <h2 className="ecosystem-heading">
              A positive cycle
              <br />
              for people and places.
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="ecosystem-description">
              Happy residents often become tomorrow&apos;s Angels,
              sharing their experience and helping others feel at
              home. A community built on real stories, not sales
              targets.
            </p>
          </Reveal>

          {/* Active node description */}
          <Reveal delay={0.2}>
            <div className="ecosystem-insight" aria-live="polite">
              <span
                className="ecosystem-insight__dot"
                style={{ backgroundColor: active.color }}
              />

              <div>
                <strong>{active.label}</strong>
                <p>{active.tip}</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right cycle diagram */}
        <Reveal delay={0.15}>
          <div className="ecosystem-visual">

            <div className="ecosystem-orbit">

              {/* Circular orbit */}
              <svg
                className="ecosystem-orbit__svg"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="ecosystemGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#12b8d0" />
                    <stop offset="50%" stopColor="#b6cbd9" />
                    <stop offset="100%" stopColor="#12b98b" />
                  </linearGradient>
                </defs>

                {/* Outer dashed orbit */}
                <ellipse
                  cx="50"
                  cy="50"
                  rx="44"
                  ry="43"
                  fill="none"
                  stroke="#c8d8e3"
                  strokeWidth="0.55"
                  strokeDasharray="1.3 1.1"
                  className="ecosystem-orbit__dashed"
                />

                {/* Inner circular path */}
                <ellipse
                  cx="50"
                  cy="50"
                  rx="42"
                  ry="41"
                  fill="none"
                  stroke="url(#ecosystemGradient)"
                  strokeWidth="0.4"
                  strokeDasharray="42 12 42 12"
                  strokeLinecap="round"
                  className="ecosystem-orbit__solid"
                />
              </svg>

              {/* Center message */}
              <div className="ecosystem-center">
                <span>A brighter</span>
                <span>tomorrow,</span>
                <span>together.</span>
              </div>

              {/* Orbit nodes */}
              {nodes.map((node, index) => {
                const Icon = node.icon;
                const isActive = active.id === node.id;

                return (
                  <button
                    key={node.id}
                    type="button"
                    className={`ecosystem-node ${
                      isActive ? "ecosystem-node--active" : ""
                    }`}
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      "--node-color": node.color,
                      animationDelay: `${index * 0.15}s`,
                    } as React.CSSProperties}
                    onMouseEnter={() => setActive(node)}
                    onFocus={() => setActive(node)}
                    onClick={() => setActive(node)}
                    aria-pressed={isActive}
                    aria-label={`${node.label}: ${node.sub}`}
                  >
                    <span className="ecosystem-node__icon">
                      <Icon size={16} strokeWidth={1.8} />
                    </span>

                    <span className="ecosystem-node__text">
                      <strong>{node.label}</strong>
                      <small>{node.sub}</small>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mobile active description */}
            <div className="ecosystem-mobile-insight" aria-live="polite">
              <strong>{active.label}</strong>
              <p>{active.tip}</p>
            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
}
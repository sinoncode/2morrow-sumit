"use client";

import Reveal from "./Reveal";
import "./howworks.css";

import {
  FileText,
  Users,
  MessageSquare,
  Flag,
  ShieldCheck,
  MapPin,
  LockKeyhole,
  ClipboardList,
  Star,
  ChevronRight,
} from "lucide-react";

const steps = [
  {
    n: "01",
    t: "Tell us about your project",
    d: "Share your dreams, timeline and the kind of help you are looking for.",
    icon: FileText,
  },
  {
    n: "02",
    t: "We identify the right local support",
    d: "We connect you with an Angel in your chosen destination.",
    icon: Users,
  },
  {
    n: "03",
    t: "Have a practical local conversation",
    d: "Ask your questions and receive honest, first-hand insight.",
    icon: MessageSquare,
  },
  {
    n: "04",
    t: "Move forward with the right people",
    d: "Continue with trusted local professionals when you are ready.",
    icon: Flag,
  },
];

const standards = [
  {
    title: "Identity verified",
    icon: ShieldCheck,
  },
  {
    title: "Local knowledge validated",
    icon: MapPin,
  },
  {
    title: "Confidentiality trained",
    icon: LockKeyhole,
  },
  {
    title: "Conflicts disclosed",
    icon: ClipboardList,
  },
  {
    title: "Quality reviewed",
    icon: Star,
  },
];

export default function HowItWorks() {
  return (
    <section className="section how-section" id="how">
      <div className="how-container">

        {/* Main heading */}
        <Reveal>
          <header className="how-header">
            <span className="how-eyebrow">
              THE 2MORROW EXPERIENCE
            </span>

            <h2 className="how-title">
              How the Angel Connection Works
            </h2>

            <p className="how-subtitle">
              The Journey shows when Angel&apos;s support you.
              These four steps show how the connection begins.
            </p>
          </header>
        </Reveal>

        {/* Four connection steps */}
        <div className="how-steps">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal
                key={step.n}
                delay={0.1 + index * 0.12}
              >
                <article className="how-step">

                  {/* Icon */}
                  <div className="how-step__icon">
                    <Icon
                      size={34}
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Content */}
                  <div className="how-step__content">
                    <span className="how-step__number">
                      {step.n}
                    </span>

                    <h3 className="how-step__title">
                      {step.t}
                    </h3>

                    <p className="how-step__description">
                      {step.d}
                    </p>
                  </div>

                  {/* Arrow separator */}
                  {index !== steps.length - 1 && (
                    <div className="how-step__arrow" aria-hidden="true">
                      <ChevronRight size={27} strokeWidth={2} />
                    </div>
                  )}

                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Standards panel */}
        <Reveal delay={0.2}>
          <div className="standards-panel">

            <h3 className="standards-panel__title">
              Every Connection Is Protected by Clear Standards
            </h3>

            <div className="standards-grid">
              {standards.map((standard, index) => {
                const Icon = standard.icon;

                return (
                  <div
                    key={standard.title}
                    className="standard-item"
                    style={{
                      animationDelay: `${index * 100}ms`,
                    }}
                  >
                    <div className="standard-item__icon">
                      <Icon
                        size={37}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </div>

                    <p className="standard-item__title">
                      {standard.title}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
}
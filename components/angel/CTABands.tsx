"use client";

import Reveal from "./Reveal";
import { ArrowRight } from "lucide-react";
import "./cta.css"

export function BecomeAngel() {
  return (
    <section className="cta-banner cta-banner--angel" id="angel">
      <div className="cta-banner__overlay" />

      <div className="cta-banner__container">
        <div className="cta-banner__content">
          <Reveal>
            <h2 className="cta-banner__heading">
              You know your region.
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <h3 className="cta-banner__subheading">
              Your experience could help someone else feel at home.
            </h3>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="cta-banner__description">
              If you live in one of our destinations and enjoy sharing
              your local knowledge, we would love to hear from you.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="cta-banner__action">
            <a href="#angel-application" className="cta-banner__button">
              Become a 2morrow Angel
              <ArrowRight size={19} strokeWidth={2} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="cta-banner cta-banner--final" id="start">
      <div className="cta-banner__overlay cta-banner__overlay--final" />

      <div className="cta-banner__container cta-banner__container--final">
        <div className="cta-banner__content cta-banner__content--final">
          <Reveal>
            <h2 className="cta-banner__heading">
              Ready to understand what life could really be like?
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="cta-banner__description">
              Take the first step. Get local insight and practical
              guidance for your next chapter.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="cta-banner__buttons">
              <a href="#start-project" className="cta-banner__button">
                Start Your Life Project
                <ArrowRight size={18} />
              </a>

              <a
                href="#destinations"
                className="cta-banner__button cta-banner__button--outline"
              >
                Explore Destinations
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="cta-banner__message">
            <span>A smarter move</span>
            <strong>towards a brighter tomorrow.</strong>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
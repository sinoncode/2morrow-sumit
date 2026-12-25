import Image from "next/image";
import Link from "next/link";
import { CapitalCalculator } from "./CapitalCalculator";
import { ContactForm } from "@/components/options/ContactForm";
import { RelatedOptions } from "@/components/options/RelatedOptions";
import { StickyCta } from "@/components/options/StickyCta";
import { GoalIcon, type IconName } from "./SellIcons";

/** Links to connect to the existing site. */
export const SELL_LINKS = {
  compareOptions: "/real-estate",
  destinations: "/destinations",
  lifeProject: "/life-project",
  valuation: "#contact", // "Request a property valuation" – contact form on this page
};


const GOALS: { icon: IconName; title: string; text: string }[] = [
  { icon: "capital", title: "Release your capital", text: "Transform the equity accumulated in your property into available financial resources for your future projects." },
  { icon: "abroad", title: "Move abroad", text: "Finance a new home and prepare your relocation to a destination that better reflects your desired lifestyle." },
  { icon: "retire", title: "Prepare your retirement", text: "Reorganise your assets to support greater financial flexibility, comfort and freedom during retirement." },
  { icon: "reinvest", title: "Reinvest your capital", text: "Explore new real estate opportunities, income-generating assets or geographical diversification." },
  { icon: "simplify", title: "Simplify your life", text: "Reduce property maintenance, financial commitments and responsibilities that no longer suit your lifestyle." },
  { icon: "family", title: "Support your family", text: "Reorganise your real estate assets in line with your family needs, succession planning and personal priorities." },
];

const STEPS = [
  ["Understand", "We listen to your personal circumstances, financial objectives and future plans."],
  ["Evaluate", "We assess your property, its market value, potential and financial implications."],
  ["Define the strategy", "We establish the appropriate positioning, pricing, timing and marketing strategy."],
  ["Prepare your property", "We coordinate documentation, photography, presentation and relevant professional assessments."],
  ["Market internationally", "We present your property through appropriate local and international communication channels."],
  ["Qualify and negotiate", "We assess prospective buyers, coordinate visits and manage negotiations."],
  ["Secure the transaction", "We coordinate the necessary steps with the relevant professionals until completion."],
  ["Prepare what comes next", "We can continue supporting you with your next property purchase, rental, investment or international relocation."],
];

const PILLARS = [
  { title: "Real Estate", text: "Market expertise, property positioning, transaction management and international opportunities." },
  { title: "Technology", text: "Intelligent tools, digital marketing, structured information and efficient coordination." },
  { title: "Humanity", text: "Personalised guidance, confidentiality, understanding and respect for your individual choices." },
];

const VALUES = ["Quality", "Precision", "Confidentiality", "Reliability", "Responsibility", "Trust"];

const FAQ = [
  ["Do I need to have decided to sell before contacting 2Morrow?", "No. We can help you explore your options and understand the implications of a potential sale before making a final decision."],
  ["Can I sell my property while planning to move abroad?", "Yes. We can help coordinate the sale with your international property search and relocation plans, taking into consideration your financial resources and preferred timeline."],
  ["Can you help me understand how much money I will have after selling?", "We can prepare an indicative assessment of your potential net proceeds and coordinate with relevant professionals for more detailed financial and tax calculations."],
  ["Should I renovate my property before selling?", "Not necessarily. We can assess whether renovation, optimisation or improved presentation could potentially increase the attractiveness and value of your property."],
  ["Can I compare selling with renting my property?", "Yes. Comparing different property strategies is an integral part of our approach."],
  ["Will my information remain confidential?", "Your personal and property information will be handled in accordance with our privacy policy and applicable data protection requirements."],
  ["Can you help me find my next property?", "Yes. Our approach extends beyond the sale itself. We can assist you in exploring your next property project in Switzerland or internationally."],
];

function Head({ n, title, lead }: { n: string; title: string; lead?: string }) {
  return (
    <div className="section-head opt-head">
      <p className="eyebrow">
        <span className="opt-n">{n}</span> {title}
      </p>
      {lead && <h2>{lead}</h2>}
    </div>
  );
}

export function SellPage() {
  return (
    <div className="opt-page sell-page">
      {/* ---------- 01 Hero ---------- */}
      <section className="sell-hero" id="sell">
        <Image src="/images/services/07-abroad-country-capital.jpg" alt="" fill priority sizes="100vw" />
        <div className="container sell-hero-in">
          <p className="eyebrow">
            <span className="opt-n">01</span> Sell your property
          </p>
          <h1>
            Sell your property. <em>Unlock what comes next.</em>
          </h1>
          <p className="sell-hero-strong">
            A property is not only where you live. It may also be one of the largest assets you own.
          </p>
          <div className="sell-hero-text">
            <p>Before asking what you can buy tomorrow, understand what the assets you own today can do for you.</p>
            <p>
              Whether you are preparing for retirement, considering a move abroad, looking to simplify your life or
              planning a new investment, selling your property can open the door to new opportunities.
            </p>
            <p>
              At 2Morrow Real Estate, we help you transform your property into the means to achieve your future ambitions.
            </p>
          </div>
          <div className="hero-actions">
            <a href={SELL_LINKS.valuation} className="btn btn-solid btn-lg">
              Request a property valuation
            </a>
            <Link href={SELL_LINKS.lifeProject} className="btn btn-light btn-lg">
              Discuss your life project
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- 02 More than a property sale ---------- */}
      <section className="section" id="more">
        <div className="container opt-more">
          <div className="opt-more-copy">
            <Head n="02" title="More than a property sale" lead="Selling is not always an end. It can be a new beginning." />
            <div className="opt-prose">
              <p>Every property has a financial value, but it also has a personal story.</p>
              <p>
                The decision to sell should not be based solely on market conditions. It should reflect your personal
                circumstances, financial objectives, family situation and long-term ambitions.
              </p>
              <p className="opt-tagline">At 2Morrow, we start by understanding you before developing a strategy for your property.</p>
            </div>
          </div>
          <div className="opt-more-media">
            <Image
              src="/images/services/01-current-country-sell.jpg"
              alt="Handing over the keys of a house"
              fill
              sizes="(max-width: 1000px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* ---------- 03 What could selling make possible ---------- */}
      <section className="section section-tint" id="possible">
        <div className="container">
          <Head n="03" title="What could selling your property make possible?" />
          <ul className="sell-goals">
            {GOALS.map((g) => (
              <li key={g.title}>
                <span className="opt-icon" aria-hidden="true">
                  <GoalIcon name={g.icon} />
                </span>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 04 Calculator ---------- */}
      <section className="section" id="capital">
        <div className="container opt-calc-wrap">
          <Head n="04" title="Understand the real value of your property" lead="How much capital could you release?" />
          <p className="lead opt-lead">
            An indicative calculator based on Swiss property gains tax rules, canton by canton, according to how long you
            have owned your property.
          </p>
          <CapitalCalculator compact />
        </div>
      </section>

      {/* ---------- 05 Approach ---------- */}
      <section className="section section-tint" id="approach">
        <div className="container">
          <Head n="05" title="Our approach to selling your property" lead="From understanding your objectives to completing your transaction." />
          <p className="lead opt-lead">
            We combine real estate expertise, digital technology and personalised human support to manage each stage of your
            property sale.
          </p>
          <ol className="opt-steps">
            {STEPS.map(([t, d], i) => (
              <li key={t}>
                <span className="opt-step-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- 06 From today to tomorrow ---------- */}
      <section className="section" id="future">
        <div className="container">
          <Head n="06" title="From your current property to your future destination" />
          <div className="sell-bridge">
            <figure>
              <div className="sell-bridge-media">
                <Image src="/images/sell/property-today-swiss-house-70s.jpg" alt="A 1970s Swiss family house in autumn" fill sizes="(max-width: 900px) 100vw, 45vw" />
              </div>
              <figcaption>Your property today</figcaption>
            </figure>
            <span className="sell-bridge-arrow" aria-hidden="true">
              →
            </span>
            <figure>
              <div className="sell-bridge-media">
                <Image src="/images/sell/possibilities-tomorrow-tropical-villa.jpg" alt="A tropical villa with an infinity pool overlooking the sea" fill sizes="(max-width: 900px) 100vw, 45vw" />
              </div>
              <figcaption>Your possibilities tomorrow</figcaption>
            </figure>
          </div>
          <div className="sell-future">
            <h2>Your property may be in one country. Your future may be somewhere else.</h2>
            <div className="opt-prose">
              <p>Selling your property is sometimes only the first step towards a much larger project.</p>
              <p>
                Perhaps you are considering a home by the Mediterranean, a retirement destination with a more comfortable
                climate, an international investment or simply a different way of living.
              </p>
              <p>
                Through our international approach, we help you connect the sale of your current property with the
                preparation of your future destination.
              </p>
              <p>
                From understanding your available capital to exploring new locations, identifying suitable properties and
                coordinating with local professionals, we help you build a coherent transition.
              </p>
              <p className="opt-tagline">One property. New possibilities. A world of opportunities.</p>
            </div>
            <div className="hero-actions">
              <Link href={SELL_LINKS.destinations} className="btn btn-solid btn-lg">
                Discover your future destination
              </Link>
              <Link href={SELL_LINKS.lifeProject} className="btn btn-outline btn-lg">
                Explore your life project
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 07 Why 2Morrow ---------- */}
      <section className="section opt-why" id="why">
        <div className="container">
          <Head n="07" title="Why sell with 2Morrow?" lead="Real Estate. Technology. Humanity." />
          <div className="opt-pillars">
            {PILLARS.map((p) => (
              <article key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
          <div className="opt-motto">
            <p>Three pillars. One vision. Beyond borders.</p>
            <p>
              <strong>Born in Switzerland. Built for the world.</strong>
            </p>
            <ul>
              {VALUES.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- 08 FAQ ---------- */}
      <section className="section section-tint" id="faq">
        <div className="container opt-narrow">
          <Head n="08" title="Frequently asked questions" />
          <div className="faq">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 09 Contact ---------- */}
      <section className="section" id="contact">
        <div className="container opt-contact">
          <div className="opt-contact-intro">
            <Head n="09" title="Start your next chapter" lead="Every new chapter begins with a conversation." />
            <p className="lead">
              Whether you are ready to sell or simply exploring your possibilities, we are here to help you understand your
              options and prepare your next step.
            </p>
            <ul className="opt-promises">
              <li>No obligation</li>
              <li>Confidential</li>
              <li>Personalised</li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
      {/* ---------- 10 Options ---------- */}
      <section className="section section-tint" id="options">
        <div className="container">
          <Head n="10" title="Should you sell now, later — or not at all?" lead="The right decision is not necessarily to sell. It is to understand your options." />
          <div className="opt-prose">
            <p>
              Selling your property may be the most appropriate solution for your future plans. However, depending on your
              circumstances, retaining, renting, refinancing, renovating or developing your property could offer alternative
              advantages.
            </p>
            <p>At 2Morrow, we believe that a real estate decision should be made with a clear understanding of the alternatives.</p>
            <p>Our role is to help you compare the possibilities before choosing the strategy that best supports your objectives.</p>
          </div>
          <RelatedOptions current="sell" />
          <div className="opt-center">
            <Link href={SELL_LINKS.compareOptions} className="btn btn-solid btn-lg">
              Compare your six property options →
            </Link>
          </div>
        </div>
      </section>
      <StickyCta label="Request a consultation" />
    </div>
  );
}

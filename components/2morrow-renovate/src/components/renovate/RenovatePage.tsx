import Image from "next/image";
import Link from "next/link";
import { RelatedOptions } from "@/components/options/RelatedOptions";
import { SectionHead } from "@/components/options/SectionHead";
import { StickyCta } from "@/components/options/StickyCta";
import { ContactForm } from "@/components/options/ContactForm";
import { OPTION_LINKS } from "@/data/propertyOptions";
import { RenovateCalculator } from "./RenovateCalculator";
import { RenovateIcon, type RenovateIconName } from "./RenovateIcons";

const GAINS: { icon: RenovateIconName; title: string; text: string }[] = [
  { icon: "comfort", title: "Comfort", text: "Better light, layout, sound and temperature for those who live in the property, today or tomorrow." },
  { icon: "energy", title: "Energy performance", text: "Insulation, windows and a renewable heating system lower the bills and the property's carbon footprint." },
  { icon: "rent", title: "Rental and market appeal", text: "A well-presented, efficient home attracts more tenants and buyers, and often a better price." },
  { icon: "return", title: "Ready for your return", text: "Use your time abroad to prepare the home you will want to come back to." },
];

const LEVELS = [
  { tag: "Priority", cls: "", title: "Necessary works", text: "What the building needs to stay sound and compliant: roof, façade, heating, water pipes, electrical safety. Postponing them usually costs more later." },
  { tag: "Worth studying", cls: "mid", title: "Value-adding works", text: "Energy upgrades, a modern kitchen or bathroom, a better layout. They can lift the rent or the price, if the budget stays in line with the market." },
  { tag: "Personal choice", cls: "low", title: "Works of taste", text: "High-end finishes or very personal design. They add pleasure, but buyers and tenants rarely pay them back in full." },
];

const POINTS = [
  ["Technical condition", "An inspection of structure, roof, façade, installations and the age of each element, to know what really needs attention."],
  ["Energy performance", "Where the property stands today, ideally with a cantonal energy certificate (CECB / GEAK), and which measures make the biggest difference."],
  ["Necessary versus optional work", "Separate what the building needs from what would be nice to have, so the budget goes first where it matters."],
  ["Estimated budget", "Realistic quotes, fees and a reserve for the unexpected, set against subsidies and possible tax deductions."],
  ["Planning and authorisation requirements", "Some works need a building permit or co-ownership approval, and subsidies must be requested before work begins."],
  ["Impact on rental potential", "Whether the works allow a higher rent, a different type of tenant or fewer vacant periods, within tenancy law."],
  ["Impact on market positioning", "How the renovated property would compare with similar properties for sale, and what buyers are looking for."],
  ["Expected value in relation to cost", "The value the works may create, compared with what they cost after subsidies and tax effects."],
] as const;

const NEXT = [
  { title: "Renovate, then sell", text: "Present a property in good condition and reach more buyers, when the numbers justify it.", link: { href: "/real-estate/sell", label: "Sell" } },
  { title: "Renovate, then keep", text: "Protect your asset and prepare a home that is ready when you need it.", link: { href: "/real-estate/keep", label: "Keep" } },
  { title: "Renovate, then rent", text: "Improve comfort and energy efficiency to support the rent and limit vacancy.", link: { href: "/real-estate/renting-out", label: "Renting out" } },
  { title: "Renovate and enlarge", text: "Combine the works with an extension or an additional unit, where the rules allow it.", link: { href: "/real-estate/develop-densify", label: "Develop or densify" } },
];

const STEPS = [
  ["Listen", "What you want the renovation to achieve, for whom, and what you plan to do with the property afterwards."],
  ["Diagnose", "Technical condition and energy performance are assessed with the right specialists."],
  ["Prioritise", "Necessary, value-adding and optional works are separated and estimated."],
  ["Compare", "Cost after subsidies and tax effects, set against the value, rent or comfort they bring."],
  ["Coordinate", "We connect you with trusted architects and companies and stay at your side for the next step."],
] as const;

const FAQ = [
  ["Should I renovate before selling?", "Not always. Necessary repairs and a good presentation often pay off; a full renovation sometimes does not. We compare both scenarios before you commit any budget."],
  ["Which renovation works receive subsidies in Switzerland?", "Through the Buildings Programme and cantonal programmes, mainly insulation of the building envelope, replacement of fossil heating with a renewable system and some energy assessments. Conditions vary by canton and the request must be made before the works start."],
  ["Are renovation costs tax deductible?", "Maintenance and energy-saving works are generally deductible, value-enhancing works are not. For a home you live in, these deductions end on 1 January 2029 with the abolition of the imputed rental value; some cantons may keep energy deductions. For a rented property, maintenance stays deductible from the rental income."],
  ["Can I renovate my property while living abroad?", "Yes, with a reliable team on site. We help you coordinate the specialists, follow the works and keep you informed, so you can decide from wherever you are."],
  ["Can I increase the rent after renovating?", "Value-enhancing works can justify a rent increase within the limits of Swiss tenancy law; pure maintenance cannot. This should be checked before planning the works."],
  ["How long does a renovation take?", "From a few weeks for a refresh to a year or more when a permit is needed. The timing is part of the decision, especially if you plan to sell or rent."],
] as const;

const RENOVATE_GOALS = [
  "Understand my renovation potential",
  "Improve energy performance",
  "Prepare the property for sale",
  "Prepare the property for rental",
  "Prepare my return",
  "Estimate a budget and subsidies",
  "Discuss my options with an expert",
];

export function RenovatePage() {
  return (
    <div className="opt-page opt-brand renovate-page">
      {/* ---------- 01 Hero ---------- */}
      <section className="opt-hero" id="renovate">
        <div className="container opt-hero-in">
          <div className="opt-hero-copy">
            <p className="eyebrow">
              <span className="opt-n">01</span> Option 04 · Renovate
            </p>
            <h1>
              Improve the property <em>before deciding what comes next.</em>
            </h1>
            <p className="opt-hero-strong">The right works, for the right reason, at the right price.</p>
            <div className="opt-hero-text">
              <p>
                A renovation can make a home more comfortable, more efficient and more attractive to tenants or buyers. It
                can also prepare the property you will want to come back to one day.
              </p>
              <p>
                But not every franc spent comes back. We help you define the purpose, the scope and the budget before any work
                begins, so the renovation serves your plans and not the other way round.
              </p>
            </div>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-solid btn-lg">
                Review my renovation potential
              </a>
              <Link href={OPTION_LINKS.compareOptions} className="btn btn-outline btn-lg">
                Compare your property options
              </Link>
            </div>
            <ul className="opt-promises">
              <li>No obligation</li>
              <li>Confidential</li>
              <li>Personalised</li>
            </ul>
          </div>
          <div className="opt-hero-media">
            <Image
              src="/images/services/04-current-country-renovate.jpg"
              alt="Renovation plans and samples on a table in a bright house"
              fill
              priority
              sizes="(max-width: 1000px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* ---------- 02 What renovation can achieve ---------- */}
      <section className="section section-tint" id="why-renovate">
        <div className="container">
          <SectionHead n="02" title="What renovation can achieve" lead="Four reasons to invest in your property." />
          <p className="lead opt-lead">
            A well-chosen renovation works on several levels at once: how you live, what you spend and what the property is
            worth.
          </p>
          <ul className="opt-cards">
            {GAINS.map((b) => (
              <li key={b.title}>
                <span className="opt-icon" aria-hidden="true">
                  <RenovateIcon name={b.icon} />
                </span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 03 Not every renovation creates value ---------- */}
      <section className="section" id="value">
        <div className="container">
          <SectionHead n="03" title="Not every renovation creates equivalent value" lead="Know what you are paying for." />
          <p className="lead opt-lead">
            The scope, the budget and the purpose should be clear before work begins. We sort the works into three levels.
          </p>
          <div className="opt-tiles reno-levels">
            {LEVELS.map((l) => (
              <article key={l.title}>
                <span className={`reno-level-tag ${l.cls}`}>{l.tag}</span>
                <h3>{l.title}</h3>
                <p className="opt-tile-sub">{l.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 04 Calculator ---------- */}
      <section className="section section-tint" id="potential">
        <div className="container opt-calc-wrap">
          <SectionHead n="04" title="Is the renovation worth it?" lead="Estimate the net cost and the value created." />
          <p className="lead opt-lead">
            A first view of what your works would really cost after subsidies and tax effects, and of what they could bring
            back in value or rent.
          </p>
          <RenovateCalculator />
        </div>
      </section>

      {/* ---------- 05 Points to review ---------- */}
      <section className="section" id="review">
        <div className="container">
          <SectionHead n="05" title="Points to review" lead="Eight questions to answer before the first quote." />
          <ol className="opt-points">
            {POINTS.map(([t, d], i) => (
              <li key={t}>
                <span className="opt-point-n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="opt-cta-row">
            <a href="#contact" className="btn btn-solid btn-lg">
              Review my renovation potential
            </a>
          </div>
          <p className="opt-fineprint">
            Illustrative review only. Final suitability depends on your property and the professional advice required.
          </p>
        </div>
      </section>

      {/* ---------- 06 What comes next ---------- */}
      <section className="section section-tint" id="next">
        <div className="container">
          <SectionHead n="06" title="Renovate, then decide" lead="A renovation is a means, not an end." />
          <div className="opt-tiles reno-next">
            {NEXT.map((w, i) => (
              <article key={w.title}>
                <span className="opt-tile-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{w.title}</h3>
                <p className="opt-tile-sub">{w.text}</p>
                <Link href={w.link.href} className="reno-next-link">
                  See {w.link.label} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 07 Approach ---------- */}
      <section className="section" id="approach">
        <div className="container">
          <SectionHead n="07" title="Our approach to your renovation" lead="Clarity first, works second." />
          <ol className="opt-steps opt-steps-5">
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

      {/* ---------- 08 Prepare your return ---------- */}
      <section className="section section-tint" id="abroad">
        <div className="container opt-more">
          <div className="opt-more-media">
            <Image src="/images/services/10-abroad-country-flexibility.jpg" alt="" fill sizes="(max-width: 1000px) 100vw, 50vw" />
          </div>
          <div className="opt-more-copy">
            <SectionHead n="08" title="Improve here. Live there." lead="Renovate from abroad, with people you can trust." />
            <div className="opt-prose">
              <p>
                Many owners renovate while they are living elsewhere, to rent the property in better conditions or to prepare a
                future return. Distance should not mean losing control of the project.
              </p>
              <p>
                We coordinate the specialists on site and keep you informed, while you explore your next destination and life
                project with us.
              </p>
              <p className="opt-tagline">Your property improves. Your plans move forward.</p>
            </div>
            <div className="hero-actions">
              <Link href={OPTION_LINKS.destinations} className="btn btn-solid btn-lg">
                Discover your future destination
              </Link>
              <Link href={OPTION_LINKS.lifeProject} className="btn btn-outline btn-lg">
                Explore your life project
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 09 Advisor ---------- */}
      <section className="section opt-why" id="why">
        <div className="container">
          <SectionHead n="09" title="Why talk to 2Morrow?" lead="An independent view before you spend." />
          <div className="opt-pillars">
            <article>
              <h3>Market first</h3>
              <p>We know what buyers and tenants pay for, so we can tell which works are worth it and which are not.</p>
            </article>
            <article>
              <h3>Trusted network</h3>
              <p>Architects, energy experts and companies we work with, selected for quality and reliability.</p>
            </article>
            <article>
              <h3>Your next step in view</h3>
              <p>Sell, keep, rent or develop: the renovation is planned around what you want to do afterwards.</p>
            </article>
          </div>
          <div className="opt-motto">
            <p>Real Estate. Technology. Humanity.</p>
            <p>
              <strong>Born in Switzerland. Built for the world.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* ---------- 10 FAQ ---------- */}
      <section className="section section-tint" id="faq">
        <div className="container opt-narrow">
          <SectionHead n="10" title="Frequently asked questions" />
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

      {/* ---------- 11 Contact ---------- */}
      <section className="section" id="contact">
        <div className="container opt-contact">
          <div className="opt-contact-intro">
            <SectionHead n="11" title="Review my renovation potential" lead="Let's see what your property could become." />
            <p className="lead">
              Tell us about your property and what you would like to achieve. We will help you identify the works that make
              sense, their likely cost and what they could bring.
            </p>
            <ul className="opt-promises">
              <li>No obligation</li>
              <li>Confidential</li>
              <li>Personalised</li>
            </ul>
          </div>
          <ContactForm
            crm={{ leadCategory: "Property Owner", leadSource: "Website – Real Estate – Renovate", propertyStrategy: "Renovate" }}
            goals={RENOVATE_GOALS}
            timingLabel="When would you like to start the works?"
            timing={["Exploring my options", "Within 6 months", "Within 12 months", "In 1 to 2 years", "Not decided yet"]}
            submitLabel="Review my renovation potential"
            confirmTitle="Thank you. We will review your renovation potential."
            confirmText="We have received your request. A 2Morrow advisor will contact you within two working days to discuss your property, the works you have in mind and what they could bring."
          />
        </div>
      </section>

      {/* ---------- 12 Other options ---------- */}
      <section className="section section-tint" id="options">
        <div className="container">
          <SectionHead n="12" title="Other strategies for your property" lead="Renovating is one option. Compare it with the others." />
          <RelatedOptions current="renovate" exclude />
          <div className="opt-center">
            <Link href={OPTION_LINKS.compareOptions} className="btn btn-solid btn-lg">
              Compare your property options →
            </Link>
          </div>
        </div>
      </section>

      <StickyCta label="Request a consultation" />
    </div>
  );
}

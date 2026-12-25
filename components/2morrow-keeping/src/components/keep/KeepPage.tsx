import Image from "next/image";
import Link from "next/link";
import { RelatedOptions } from "@/components/options/RelatedOptions";
import { SectionHead } from "@/components/options/SectionHead";
import { StickyCta } from "@/components/options/StickyCta";
import { ContactForm } from "@/components/options/ContactForm";
import { OPTION_LINKS } from "@/data/propertyOptions";
import { KeepCalculator } from "./KeepCalculator";
import { KeepIcon, type KeepIconName } from "./KeepIcons";

const BENEFITS: { icon: KeepIconName; title: string; text: string }[] = [
  { icon: "shield", title: "Long-term security", text: "A property you own outright or largely paid off remains a solid anchor, whatever happens elsewhere." },
  { icon: "market", title: "Stay invested in your market", text: "You keep your exposure to a property market you know, and the value it may gain over time." },
  { icon: "return", title: "A place to come back to", text: "If life abroad or a new chapter does not turn out as planned, your home is still there." },
  { icon: "family", title: "A home for the family", text: "Children, parents or relatives can use the property, and it can be passed on when the time comes." },
];

const DUTIES: { icon: KeepIconName; title: string; text: string }[] = [
  { icon: "wallet", title: "Financial", text: "Mortgage interest and possible amortisation, maintenance, charges and insurance continue, even when the home is empty." },
  { icon: "file", title: "Administrative", text: "Tax returns, property-related taxes, bank and insurance contacts, co-ownership meetings and decisions." },
  { icon: "tools", title: "Practical", text: "Regular checks, repairs, heating and security of a home that is not lived in every day." },
  { icon: "distance", title: "Distance", text: "From abroad, every task needs someone trusted on site and clear arrangements." },
];

const WAYS = [
  { title: "Keep it as your base", text: "The property stays available for your visits and for a possible return. Costs are carried in full.", link: null },
  { title: "Keep it for the family", text: "Relatives live in it or use it regularly, sometimes with a contribution to the costs.", link: null },
  { title: "Keep it and rent it out", text: "You stay the owner and the rent covers part or all of the costs while you are away.", link: { href: "/real-estate/renting-out", label: "Renting out" } },
  { title: "Keep it and improve it", text: "You use the time to renovate or modernise, so the property is worth more when you decide.", link: { href: "/real-estate/renovate", label: "Renovate" } },
];

const POINTS = [
  ["Ongoing mortgage affordability", "Can you carry the interest, any amortisation and a possible rate increase, including on a different income abroad?"],
  ["Maintenance and renovation costs", "Regular upkeep, plus the larger works a building needs every 15 to 30 years: roof, façade, heating, kitchen."],
  ["Vacancy and security", "An empty home needs heating, checks, ventilation and protection against damage, intrusion and frost."],
  ["Property management", "Who looks after the property, receives the mail, calls the plumber and represents you with the co-ownership."],
  ["Tax and residency implications", "The property stays taxable in Switzerland and may also count in your new country of residence."],
  ["Insurance requirements", "Building, household and liability cover adapted to a home that is empty, lent or occasionally rented."],
  ["Use by family members", "Clear rules on who uses the home, who pays what, and how this fits with succession planning."],
  ["Compatibility with financing abroad", "Whether keeping the Swiss property affects your ability to borrow or buy in your new country."],
] as const;

const STEPS = [
  ["Listen", "Why you want to keep the property, for how long, and what role it should play in your future."],
  ["Measure the cost", "Every cost of keeping, today and over the years, set against the value the property may gain."],
  ["Check the framework", "Mortgage, tax, insurance and residency questions are reviewed with the right professionals."],
  ["Compare the scenarios", "Keep as is, keep and rent, keep and renovate, or sell: the figures side by side."],
  ["Organise the distance", "If you live elsewhere, we help set up the supervision and contacts your property needs."],
] as const;

const FAQ = [
  ["Can I keep my Swiss property if I move abroad?", "Yes. Many owners keep their home when they relocate. The property remains taxable in Switzerland and needs someone on site to look after it. We help you organise this before you leave."],
  ["Will my bank keep the mortgage if I live abroad?", "Often yes, but conditions can change: some banks review the financing, the amortisation or the rate when the owner moves abroad. It is worth asking your bank early."],
  ["Is it expensive to leave a home empty?", "An empty home still costs interest, charges, insurance, heating and upkeep, and it needs regular checks. Our calculator gives you a first estimate of these costs."],
  ["Can family members live in the property?", "Yes. It is wise to agree in writing who uses it, who pays which costs and what happens later, especially with several heirs."],
  ["How does the end of the imputed rental value affect a kept property?", "The reform approved in September 2025 will apply from 1 January 2029. From then on, interest on a second home you use yourself will no longer be deductible and some cantons may introduce a tax on second homes. We take this into account in your assessment."],
  ["Can I decide to sell or rent later?", "Of course. Keeping is often a decision for a period of life. We stay available to review the situation when your plans evolve."],
] as const;

const KEEP_GOALS = [
  "Understand the cost of keeping",
  "Keep a base while living abroad",
  "Compare keeping, renting and selling",
  "Organise supervision of my property",
  "Plan family use or succession",
  "Prepare my retirement",
  "Discuss my options with an expert",
];

export function KeepPage() {
  return (
    <div className="opt-page opt-brand keep-page">
      {/* ---------- 01 Hero ---------- */}
      <section className="opt-hero" id="keep">
        <div className="container opt-hero-in">
          <div className="opt-hero-copy">
            <p className="eyebrow">
              <span className="opt-n">01</span> Option 02 · Keep
            </p>
            <h1>
              Keep a home-country base <em>while your life evolves.</em>
            </h1>
            <p className="opt-hero-strong">Sometimes the best decision is not to decide too quickly.</p>
            <div className="opt-hero-text">
              <p>
                Keeping your property can preserve long-term security, your place in a market you know and the freedom to
                come back. For many owners it is the natural choice during a period of change.
              </p>
              <p>
                It also means continuing to carry the costs, the paperwork and the day-to-day care of a home, sometimes from
                far away. We help you see both sides clearly, so keeping is a choice and not a default.
              </p>
            </div>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-solid btn-lg">
                Assess my keep option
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
              src="/images/services/02-current-country-keep.jpg"
              alt="A family house with a terrace overlooking a lake and the mountains"
              fill
              priority
              sizes="(max-width: 1000px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* ---------- 02 Why keep ---------- */}
      <section className="section section-tint" id="why-keep">
        <div className="container">
          <SectionHead n="02" title="Why keep your property?" lead="Security, roots and a door left open." />
          <p className="lead opt-lead">
            Keeping is not standing still. It can be a deliberate way to protect what you have built while you explore what
            comes next.
          </p>
          <ul className="opt-cards">
            {BENEFITS.map((b) => (
              <li key={b.title}>
                <span className="opt-icon" aria-hidden="true">
                  <KeepIcon name={b.icon} />
                </span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 03 Responsibilities ---------- */}
      <section className="section" id="responsibilities">
        <div className="container">
          <SectionHead n="03" title="The other side of keeping" lead="Owning from afar is still owning." />
          <p className="lead opt-lead">
            Retaining a property means keeping the financial, administrative and practical responsibilities attached to it.
            They are easy to underestimate once you no longer live there.
          </p>
          <ul className="opt-cards keep-duties">
            {DUTIES.map((b) => (
              <li key={b.title}>
                <span className="opt-icon" aria-hidden="true">
                  <KeepIcon name={b.icon} />
                </span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 04 Calculator ---------- */}
      <section className="section section-tint" id="cost">
        <div className="container opt-calc-wrap">
          <SectionHead n="04" title="What does keeping really cost?" lead="Estimate the cost and the balance of keeping." />
          <p className="lead opt-lead">
            A first view of the yearly cost of holding your property, and of what keeping it could mean over the years
            compared with releasing the capital.
          </p>
          <KeepCalculator />
        </div>
      </section>

      {/* ---------- 05 Points to review ---------- */}
      <section className="section" id="review">
        <div className="container">
          <SectionHead n="05" title="Points to review" lead="Eight questions to answer before you decide to keep." />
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
              Assess my keep option
            </a>
          </div>
          <p className="opt-fineprint">
            Illustrative review only. Final suitability depends on your property and the professional advice required.
          </p>
        </div>
      </section>

      {/* ---------- 06 Ways to keep ---------- */}
      <section className="section section-tint" id="ways">
        <div className="container">
          <SectionHead n="06" title="Different ways to keep" lead="Keeping can take more than one form." />
          <div className="opt-tiles keep-ways">
            {WAYS.map((w, i) => (
              <article key={w.title}>
                <span className="opt-tile-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{w.title}</h3>
                <p className="opt-tile-sub">{w.text}</p>
                {w.link && (
                  <Link href={w.link.href} className="keep-way-link">
                    See {w.link.label} →
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 07 Approach ---------- */}
      <section className="section" id="approach">
        <div className="container">
          <SectionHead n="07" title="Our approach to your keep option" lead="A clear decision, not a default one." />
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

      {/* ---------- 08 Base at home, life abroad ---------- */}
      <section className="section section-tint" id="abroad">
        <div className="container opt-more">
          <div className="opt-more-media">
            <Image src="/images/services/09-abroad-country-security.jpg" alt="" fill sizes="(max-width: 1000px) 100vw, 50vw" />
          </div>
          <div className="opt-more-copy">
            <SectionHead n="08" title="A base here. A life elsewhere." lead="Explore your future without burning bridges." />
            <div className="opt-prose">
              <p>
                Keeping your home can give you the peace of mind to try a new country, spend part of the year abroad or prepare
                a retirement in the sun, knowing you can always come back.
              </p>
              <p>
                We help you plan both sides: the care of your property in Switzerland and the search for your next place to
                live, with trusted professionals in each destination.
              </p>
              <p className="opt-tagline">Your roots stay. Your horizons grow.</p>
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
          <SectionHead n="09" title="Why talk to 2Morrow?" lead="We are just as useful when you do not sell." />
          <div className="opt-pillars">
            <article>
              <h3>Honest about every option</h3>
              <p>If keeping your property serves you best, we will say so, even if it means no transaction for us today.</p>
            </article>
            <article>
              <h3>The full picture</h3>
              <p>Costs, risks, value and personal meaning are weighed together, so your decision rests on more than a feeling.</p>
            </article>
            <article>
              <h3>Here for the next step</h3>
              <p>When your plans change, renting, renovating or selling, we already know your property and your story.</p>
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
            <SectionHead n="11" title="Assess my keep option" lead="Let's look at what keeping means for you." />
            <p className="lead">
              Tell us about your property and your plans. We will help you understand the real cost of keeping, the points
              to organise and how it compares with your other options.
            </p>
            <ul className="opt-promises">
              <li>No obligation</li>
              <li>Confidential</li>
              <li>Personalised</li>
            </ul>
          </div>
          <ContactForm
            crm={{ leadCategory: "Property Owner", leadSource: "Website – Real Estate – Keep", propertyStrategy: "Keep" }}
            goals={KEEP_GOALS}
            timingLabel="When will your situation change?"
            timing={["Exploring my options", "Within 6 months", "Within 12 months", "In 1 to 2 years", "Not decided yet"]}
            submitLabel="Assess my keep option"
            confirmTitle="Thank you. We will review your keep option."
            confirmText="We have received your request. A 2Morrow advisor will contact you within two working days to discuss your property, your plans and what keeping it would involve."
          />
        </div>
      </section>

      {/* ---------- 12 Other options ---------- */}
      <section className="section section-tint" id="options">
        <div className="container">
          <SectionHead n="12" title="Other strategies for your property" lead="Keeping is one option. Compare it with the others." />
          <RelatedOptions current="keep" exclude />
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

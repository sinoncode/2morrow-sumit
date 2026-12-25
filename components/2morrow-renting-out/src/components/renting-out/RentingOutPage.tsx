import Image from "next/image";
import Link from "next/link";
import { RelatedOptions } from "@/components/options/RelatedOptions";
import { SectionHead } from "@/components/options/SectionHead";
import { StickyCta } from "@/components/options/StickyCta";
import { ContactForm } from "@/components/options/ContactForm";
import { OPTION_LINKS } from "@/data/propertyOptions";
import { RentingOutCalculator } from "./RentingOutCalculator";
import { RentingOutIcon, type RentingOutIconName } from "./RentingOutIcons";

const BENEFITS: { icon: RentingOutIconName; title: string; text: string }[] = [
  { icon: "key", title: "Remain the owner", text: "Your property stays in your hands, with its long-term value and the possibility of selling later, at a time you choose." },
  { icon: "income", title: "Create a regular income", text: "Monthly rent can cover the mortgage and running costs and leave an income for your next projects." },
  { icon: "door", title: "Keep the door open", text: "Rent for a period of your life, then decide again: return, sell, renovate or pass the property on." },
  { icon: "globe", title: "Support a life elsewhere", text: "Income earned in Switzerland can help finance a new home, a retirement abroad or a period of transition." },
];

const FORMATS = [
  {
    title: "Long-term rental",
    sub: "Unfurnished, usually for several years",
    good: "Stable income, limited day-to-day involvement, broad tenant demand in most Swiss towns.",
    watch: "Swiss tenant law protects the tenant: getting the home back takes notice periods and valid reasons.",
  },
  {
    title: "Medium-term rental",
    sub: "Furnished, from a few months to a year",
    good: "Relocating professionals, families between two homes, project-based stays. More flexibility for you.",
    watch: "Furnishing, more frequent changes of tenant and periods without occupants.",
  },
  {
    title: "Short-term rental",
    sub: "By the night or the week, where permitted",
    good: "Tourist and business areas with strong seasonal demand. Highest potential income per night.",
    watch: "Communal limits (Geneva: 90 days a year for a whole home), co-ownership rules, tourist tax and intensive management.",
  },
];

const POINTS = [
  ["Realistic rental value", "What tenants actually pay for comparable properties nearby, not an optimistic asking price."],
  ["Long, medium or short-term suitability", "Which format your property, its location and your own timetable really allow."],
  ["Applicable local regulations", "Communal and cantonal rules, co-ownership regulations and any limits on short stays."],
  ["Tenant law and contractual obligations", "The lease, notice periods, deposits and your duties as a landlord under Swiss law."],
  ["Property management responsibilities", "Who finds tenants, handles requests, repairs and the annual statement of charges."],
  ["Vacancy assumptions", "A prudent view of the time between tenants and of seasonal demand."],
  ["Maintenance and tenant costs", "Upkeep, renewals, co-ownership charges and costs that cannot be passed on."],
  ["Tax and insurance considerations", "Taxation of the rental income, deductible costs and the right landlord insurance."],
] as const;

const STEPS = [
  ["Listen", "We start with your plans: how long you want to rent, where you will live and what the income should achieve."],
  ["Estimate the rent", "We compare your property with the local market to set a realistic rent for each possible format."],
  ["Check the framework", "Rules, building regulations, lease options, tax and insurance are reviewed before any decision."],
  ["Compare the scenarios", "Rent, sell or combine: we put the figures side by side so you can choose with confidence."],
  ["Organise the rental", "Presentation, tenant selection, lease and handover, with trusted management partners if you live abroad."],
] as const;

const FAQ = [
  ["Can I rent out my property if I move abroad?", "Yes. Many owners keep their Swiss property and rent it out after moving. The income remains taxable in Switzerland, where the property is located, and a local manager or representative usually handles the day-to-day. We can coordinate this with your relocation."],
  ["Is short-term rental allowed everywhere?", "No. Several cantons and communes limit short stays, for example to 90 days a year for a whole home in Geneva, and co-ownership regulations may forbid them. We check what applies to your property before recommending this format."],
  ["Can I get my home back if I return?", "It depends on the lease. A long-term lease gives the tenant strong protection, while fixed-term or furnished medium-term arrangements can offer more flexibility. We help you choose a structure that matches your timetable."],
  ["Will renting make a later sale more difficult?", "Not necessarily. A let property interests investors, while owner-occupiers usually prefer a vacant home. Planning the timing of the lease with a possible sale keeps both doors open."],
  ["How is rental income taxed?", "Rental income is added to your taxable income. Costs such as maintenance, management, insurance and mortgage interest can generally be deducted for a rented property. We work with tax professionals for a precise assessment."],
  ["Can you compare renting with selling?", "Yes. That is the heart of our approach: we compare the net income from renting with the capital a sale would release, and with the other options, before you decide."],
] as const;

const RENT_GOALS = [
  "Estimate a realistic rent",
  "Compare renting and selling",
  "Rent while living abroad",
  "Understand the rental rules",
  "Find reliable property management",
  "Prepare my retirement",
  "Discuss my options with an expert",
];

export function RentingOutPage() {
  return (
    <div className="opt-page opt-brand renting-out-page">
      {/* ---------- 01 Hero ---------- */}
      <section className="opt-hero" id="renting-out">
        <div className="container opt-hero-in">
          <div className="opt-hero-copy">
            <p className="eyebrow">
              <span className="opt-n">01</span> Option 03 · Renting out
            </p>
            <h1>
              Turn your property into <em>a source of income.</em>
            </h1>
            <p className="opt-hero-strong">
              Your property can keep working for you while your life moves on.
            </p>
            <div className="opt-hero-text">
              <p>
                Renting lets you remain the owner, keep a foothold in Switzerland and create a regular income for your next
                stage: a new home abroad, an earlier retirement or a new investment.
              </p>
              <p>
                We look at your property, its location and your plans to find the form of rental that truly fits, long,
                medium or short term, always within what the law and your building allow.
              </p>
            </div>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-solid btn-lg">
                Request a rental assessment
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
              src="/images/services/03-current-country-rent.jpg"
              alt="A bright furnished apartment ready to welcome tenants"
              fill
              priority
              sizes="(max-width: 1000px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* ---------- 02 Why rent ---------- */}
      <section className="section section-tint" id="why-rent">
        <div className="container">
          <SectionHead n="02" title="Why rent out rather than sell?" lead="Keep the asset. Put it to work." />
          <p className="lead opt-lead">
            Selling turns your property into capital. Renting turns it into income. For many owners the second path is the
            right one, at least for a while.
          </p>
          <ul className="opt-cards">
            {BENEFITS.map((b) => (
              <li key={b.title}>
                <span className="opt-icon" aria-hidden="true">
                  <RentingOutIcon name={b.icon} />
                </span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 03 Formats ---------- */}
      <section className="section" id="formats">
        <div className="container">
          <SectionHead n="03" title="Which type of rental suits your property?" lead="Long, medium or short term: one property, several possibilities." />
          <p className="lead opt-lead">
            Depending on the property, the regulations and your plans, we consider each format where it is appropriate and
            legally permitted.
          </p>
          <div className="opt-tiles">
            {FORMATS.map((f, i) => (
              <article key={f.title}>
                <span className="opt-tile-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{f.title}</h3>
                <p className="opt-tile-sub">{f.sub}</p>
                <dl>
                  <dt>Works well for</dt>
                  <dd>{f.good}</dd>
                  <dt>Keep in mind</dt>
                  <dd>{f.watch}</dd>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 04 Calculator ---------- */}
      <section className="section section-tint" id="income">
        <div className="container opt-calc-wrap">
          <SectionHead n="04" title="What could your property earn?" lead="Estimate your net rental income." />
          <p className="lead opt-lead">
            A first view of what remains once vacancy, management, running costs, mortgage interest and tax are taken into
            account.
          </p>
          <RentingOutCalculator />
        </div>
      </section>

      {/* ---------- 05 Points to review ---------- */}
      <section className="section" id="review">
        <div className="container">
          <SectionHead n="05" title="Points to review" lead="Eight questions we answer before you rent." />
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
            <a href="#income" className="btn btn-outline btn-lg">
              Explore the rental option
            </a>
            <a href="#contact" className="btn btn-solid btn-lg">
              Request a rental assessment
            </a>
          </div>
          <p className="opt-fineprint">
            Illustrative review only. Final suitability depends on your property and the professional advice required.
          </p>
        </div>
      </section>

      {/* ---------- 06 Approach ---------- */}
      <section className="section section-tint" id="approach">
        <div className="container">
          <SectionHead n="06" title="Our approach to renting out your property" lead="From the first question to the first tenant." />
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

      {/* ---------- 07 Rent here, live elsewhere ---------- */}
      <section className="section" id="abroad">
        <div className="container opt-more">
          <div className="opt-more-media">
            <Image src="/images/services/08-abroad-country-income.jpg" alt="" fill sizes="(max-width: 1000px) 100vw, 50vw" />
          </div>
          <div className="opt-more-copy">
            <SectionHead n="07" title="Rent here. Live elsewhere." lead="Your property in Switzerland can support your life abroad." />
            <div className="opt-prose">
              <p>
                Some owners want to try a new country before letting go of their Swiss home. Others want an income that
                follows them into retirement, by the sea or in the sun.
              </p>
              <p>
                We connect the rental of your current property with the preparation of your destination: budget, location,
                local professionals and the timing of your move.
              </p>
              <p className="opt-tagline">One property. Two places. A plan that holds together.</p>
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

      {/* ---------- 08 Advisor ---------- */}
      <section className="section opt-why" id="why">
        <div className="container">
          <SectionHead n="08" title="Why talk to 2Morrow?" lead="An advisor for your property decisions, not just an agency." />
          <div className="opt-pillars">
            <article>
              <h3>Options before mandates</h3>
              <p>You may have come to sell. If renting serves you better, we will tell you. Our aim is the right decision, not a signature at any cost.</p>
            </article>
            <article>
              <h3>Figures you can trust</h3>
              <p>Realistic rents, prudent vacancy assumptions and every cost on the table, so the income you plan on is the income you receive.</p>
            </article>
            <article>
              <h3>A relationship that lasts</h3>
              <p>Today the rental, tomorrow perhaps a sale, a renovation or a new home abroad. We stay beside you for each decision.</p>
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

      {/* ---------- 09 FAQ ---------- */}
      <section className="section section-tint" id="faq">
        <div className="container opt-narrow">
          <SectionHead n="09" title="Frequently asked questions" />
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

      {/* ---------- 10 Contact ---------- */}
      <section className="section" id="contact">
        <div className="container opt-contact">
          <div className="opt-contact-intro">
            <SectionHead n="10" title="Request a rental assessment" lead="Let's see what your property could earn." />
            <p className="lead">
              Tell us about your property and your plans. We will come back with a realistic view of the rent, the suitable
              formats and the points to settle before letting.
            </p>
            <ul className="opt-promises">
              <li>No obligation</li>
              <li>Confidential</li>
              <li>Personalised</li>
            </ul>
          </div>
          <ContactForm
            crm={{ leadCategory: "Property Owner", leadSource: "Website – Real Estate – Renting out", propertyStrategy: "Renting out" }}
            goals={RENT_GOALS}
            timingLabel="When could the property be available?"
            timing={["Exploring my options", "Immediately", "Within 3 months", "Within 6 months", "In more than 6 months"]}
            submitLabel="Request a rental assessment"
            confirmTitle="Thank you. We will review your rental options."
            confirmText="We have received your request. A 2Morrow advisor will contact you within two working days to discuss your property, your plans and the rental formats worth considering."
          />
        </div>
      </section>

      {/* ---------- 11 Other options ---------- */}
      <section className="section section-tint" id="options">
        <div className="container">
          <SectionHead n="11" title="Other strategies for your property" lead="Renting out is one option. Compare it with the others." />
          <RelatedOptions current="renting-out" exclude />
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

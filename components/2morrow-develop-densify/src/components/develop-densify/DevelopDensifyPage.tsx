import Image from "next/image";
import Link from "next/link";
import { RelatedOptions } from "@/components/options/RelatedOptions";
import { SectionHead } from "@/components/options/SectionHead";
import { StickyCta } from "@/components/options/StickyCta";
import { ContactForm } from "@/components/options/ContactForm";
import { OPTION_LINKS } from "@/data/propertyOptions";
import { DevelopDensifyCalculator } from "./DevelopDensifyCalculator";
import { DevelopDensifyIcon, type DevelopDensifyIconName } from "./DevelopDensifyIcons";

const FORMS: { icon: DevelopDensifyIconName; title: string; text: string }[] = [
  { icon: "extend", title: "Extension", text: "Add a floor, a wing or a raised roof to gain living space on the same plot." },
  { icon: "convert", title: "Conversion", text: "Turn an attic, a barn, a basement or commercial space into living space." },
  { icon: "unit", title: "Additional unit", text: "Split a large house into apartments, or build a second home on the land." },
  { icon: "rebuild", title: "Redevelopment", text: "Replace an old building with a new, denser one that uses the building rights in full." },
];

const CHECKS = [
  { tag: "Planning", title: "Is it allowed?", text: "Zoning plan, land-use index, heights, distances, protected sites and, in some communes, the limits on second homes." },
  { tag: "Technical", title: "Is it feasible?", text: "Structure, access, parking, utilities, natural hazards and the condition of the existing building." },
  { tag: "Legal", title: "Is it free to use?", text: "Easements, co-ownership rules, mortgage conditions, polluted sites and the rights of neighbours." },
];

const POINTS = [
  ["Land and zoning rules", "The zone your plot is in, the land-use index and the communal building regulations that define what may be built."],
  ["Construction rights", "How much of the allowed floor area is already used, and whether easements or agreements limit the rest."],
  ["Extension or conversion potential", "Whether the existing building can grow or change use, in height, in depth or under the roof."],
  ["Additional housing units", "Whether one or more new units can be created, and how they would be accessed, served and sold or rented."],
  ["Mortgage or environmental restrictions", "Lender consent, land charges, protected nature or heritage, polluted sites and natural hazard maps."],
  ["Access and infrastructure", "Road access, parking, water, wastewater, energy and the connection fees a new project triggers."],
  ["Technical feasibility", "Structure, soil, slope and the condition of existing buildings, assessed by an architect or engineer."],
  ["Project cost and financing", "A realistic budget with fees, permits and contingency, and how it would be financed."],
] as const;

const PATHS = [
  { title: "Develop it yourself", text: "You lead the project with an architect and keep the value created, along with the risk and the time it takes." },
  { title: "Sell with the potential", text: "A plot with a verified potential or a granted permit can be sold to the right buyer at a better price." },
  { title: "Partner with a developer", text: "You bring the land, a developer brings the project; the value is shared according to a clear agreement." },
  { title: "Divide and sell part", text: "Where possible, separate part of the land and sell it, while keeping your home." },
];

const STEPS = [
  ["Listen", "Your plans for the property and for yourself: income, capital, family or a new chapter elsewhere."],
  ["First reading", "Zoning, building rights and plot data are reviewed to see whether a potential may exist."],
  ["Verify", "Architects, engineers and lawyers check what is really possible, technically and legally."],
  ["Compare scenarios", "Develop, sell with the potential, partner or do nothing: the figures side by side."],
  ["Coordinate", "We help you take the next step with the right professionals and buyers."],
] as const;

const FAQ = [
  ["How do I know if my plot has unused building rights?", "Compare the floor area already built with what the zoning allows on your plot. The communal building office, the zoning plan and an architect can confirm it; our calculator gives a first indication."],
  ["Is a densification project always worth it?", "No. Construction costs, fees, time, risk and taxes can absorb much of the value. That is why we compare the project with simpler options, such as selling with the potential."],
  ["Will I pay tax on the added value?", "When land is rezoned or building rights are increased, cantons levy a tax on the added value of at least 20%. Using rights that already exist does not trigger it, but the property gains tax applies when you sell."],
  ["Can I build an additional unit in a mountain resort?", "In communes with more than 20% second homes, new second homes are restricted by federal law. Main residences and some conversions remain possible. This must be checked for each commune."],
  ["Can I sell my property with a building permit?", "Yes. A granted permit can make the property more attractive to developers and buyers who want certainty. We assess whether the cost of obtaining it is likely to pay off."],
  ["Can you help if I live abroad?", "Yes. We coordinate the analysis and the professionals on site and keep you informed, so you can take decisions from wherever you are."],
] as const;

const DEVELOP_GOALS = [
  "Understand my plot's potential",
  "Extend or convert my property",
  "Create an additional unit",
  "Sell with the development potential",
  "Partner with a developer",
  "Finance my next life project",
  "Discuss my options with an expert",
];

export function DevelopDensifyPage() {
  return (
    <div className="opt-page opt-brand develop-densify-page">
      {/* ---------- 01 Hero ---------- */}
      <section className="opt-hero" id="develop-densify">
        <div className="container opt-hero-in">
          <div className="opt-hero-copy">
            <p className="eyebrow">
              <span className="opt-n">01</span> Option 05 · Develop or densify
            </p>
            <h1>
              Look beyond the property <em>as it stands today.</em>
            </h1>
            <p className="opt-hero-strong">Your land may hold more value than the house on it.</p>
            <div className="opt-hero-text">
              <p>
                Some properties and plots still have unused building rights: room for an extension, a conversion, an extra unit
                or a new, denser building. Used well, this potential can create value or fund your next project.
              </p>
              <p>
                It is never automatic. Planning rules, technical constraints and legal limits decide what is really possible.
                We help you verify the potential before you invest time or money in it.
              </p>
            </div>
            <div className="hero-actions">
              <a href="#potential" className="btn btn-solid btn-lg">
                Explore the potential
              </a>
              <a href="#contact" className="btn btn-outline btn-lg">
                Request a potential review
              </a>
            </div>
            <ul className="opt-promises">
              <li>No obligation</li>
              <li>Confidential</li>
              <li>Personalised</li>
            </ul>
          </div>
          <div className="opt-hero-media">
            <Image
              src="/images/services/05-current-country-develop-densify.jpg"
              alt="Architectural plans and a model for the extension of a house"
              fill
              priority
              sizes="(max-width: 1000px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* ---------- 02 Forms of potential ---------- */}
      <section className="section section-tint" id="forms">
        <div className="container">
          <SectionHead n="02" title="Where the potential can be" lead="Four ways to make more of your property." />
          <p className="lead opt-lead">
            Densifying means using the land better. Depending on the plot and the rules, it can take very different forms.
          </p>
          <ul className="opt-cards">
            {FORMS.map((b) => (
              <li key={b.title}>
                <span className="opt-icon" aria-hidden="true">
                  <DevelopDensifyIcon name={b.icon} />
                </span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 03 Verify ---------- */}
      <section className="section" id="verify">
        <div className="container">
          <SectionHead n="03" title="A potential must be verified" lead="Three questions before any project." />
          <p className="lead opt-lead">
            An extension, a conversion or a densification project may create value, but it is not automatically available
            or appropriate. Every idea goes through three checks.
          </p>
          <div className="opt-tiles dd-checks">
            {CHECKS.map((c, i) => (
              <article key={c.title}>
                <span className="opt-tile-n">{String(i + 1).padStart(2, "0")} · {c.tag}</span>
                <h3>{c.title}</h3>
                <p className="opt-tile-sub">{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 04 Calculator ---------- */}
      <section className="section section-tint" id="potential">
        <div className="container opt-calc-wrap">
          <SectionHead n="04" title="Explore the potential" lead="A first estimate of what your plot may still allow." />
          <p className="lead opt-lead">
            Enter your plot and its building rights to see the floor area that may still be available, what a project could
            cost and what it could be worth.
          </p>
          <DevelopDensifyCalculator />
        </div>
      </section>

      {/* ---------- 05 Points to review ---------- */}
      <section className="section" id="review">
        <div className="container">
          <SectionHead n="05" title="Points to review" lead="Eight questions that decide whether a project is possible." />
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
            <a href="#potential" className="btn btn-outline btn-lg">
              Explore the potential
            </a>
            <a href="#contact" className="btn btn-solid btn-lg">
              Request a potential review
            </a>
          </div>
          <p className="opt-fineprint">
            Illustrative review only. Final suitability depends on your property and the professional advice required.
          </p>
        </div>
      </section>

      {/* ---------- 06 Paths ---------- */}
      <section className="section section-tint" id="paths">
        <div className="container">
          <SectionHead n="06" title="Ways to use the potential" lead="You do not have to become a developer." />
          <div className="opt-tiles dd-paths">
            {PATHS.map((w, i) => (
              <article key={w.title}>
                <span className="opt-tile-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{w.title}</h3>
                <p className="opt-tile-sub">{w.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 07 Approach ---------- */}
      <section className="section" id="approach">
        <div className="container">
          <SectionHead n="07" title="Our approach to your potential" lead="From an idea to a verified opportunity." />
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

      {/* ---------- 08 Future ---------- */}
      <section className="section section-tint" id="abroad">
        <div className="container opt-more">
          <div className="opt-more-media">
            <Image src="/images/services/12-abroad-country-relocation-new-life.jpg" alt="" fill sizes="(max-width: 1000px) 100vw, 50vw" />
          </div>
          <div className="opt-more-copy">
            <SectionHead n="08" title="Today's land. Tomorrow's project." lead="Let your property fund what comes next." />
            <div className="opt-prose">
              <p>
                The value unlocked by a densification project can finance a new home, a retirement abroad or an investment
                elsewhere, while you keep part of your property or none of it.
              </p>
              <p>We connect the potential of your land in Switzerland with the destination and the life project you have in mind.</p>
              <p className="opt-tagline">One plot. More possibilities.</p>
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
          <SectionHead n="09" title="Why talk to 2Morrow?" lead="Realistic about potential, clear about risk." />
          <div className="opt-pillars">
            <article>
              <h3>Verified, not promised</h3>
              <p>We tell you what the rules and the market allow, and what remains uncertain, before you commit.</p>
            </article>
            <article>
              <h3>The right experts</h3>
              <p>Architects, engineers, notaries and developers we trust, brought in at the right moment.</p>
            </article>
            <article>
              <h3>Every scenario compared</h3>
              <p>Developing, selling with the potential or keeping things as they are: you choose with the full picture.</p>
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
            <SectionHead n="11" title="Request a potential review" lead="Let's find out what your land could allow." />
            <p className="lead">
              Tell us about your property and your plot. We will make a first reading of its potential and tell you which
              checks are needed before going further.
            </p>
            <ul className="opt-promises">
              <li>No obligation</li>
              <li>Confidential</li>
              <li>Personalised</li>
            </ul>
          </div>
          <ContactForm
            crm={{ leadCategory: "Property Owner", leadSource: "Website – Real Estate – Develop or densify", propertyStrategy: "Develop or densify" }}
            goals={DEVELOP_GOALS}
            timingLabel="When would you like to move forward?"
            timing={["Exploring my options", "Within 6 months", "Within 12 months", "In 1 to 2 years", "Not decided yet"]}
            submitLabel="Request a potential review"
            confirmTitle="Thank you. We will review your property's potential."
            confirmText="We have received your request. A 2Morrow advisor will contact you within two working days to discuss your plot, your ideas and the checks needed to confirm its potential."
          />
        </div>
      </section>

      {/* ---------- 12 Other options ---------- */}
      <section className="section section-tint" id="options">
        <div className="container">
          <SectionHead n="12" title="Other strategies for your property" lead="Developing is one option. Compare it with the others." />
          <RelatedOptions current="develop-densify" exclude />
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

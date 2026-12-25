import Image from "next/image";
import Link from "next/link";
import { SectionHead } from "@/components/options/SectionHead";
import { StickyCta } from "@/components/options/StickyCta";
import { PILLAR_ROUTES, pillarBySlug } from "@/data/pillars";
import { Accordion } from "./Accordion";
import { ContactBlock } from "./ContactBlock";
import { Faq } from "./Faq";
import { PillarCards } from "./PillarCards";
import { PillarHero } from "./PillarHero";
import { PillarNav } from "./PillarNav";
import { ValuesBand } from "./ValuesBand";

const P = pillarBySlug("real-estate");

const GROUPS = [
  { title: "Transactions", text: "Sale, acquisition, search, visits, offers and coordination up to closing.", icon: "/images/icons/07-realiser.webp" },
  { title: "Rental and management", text: "Letting, tenant search, hand-over to a manager and follow-up for the owner.", icon: "/images/icons/16-bien.webp" },
  { title: "Development", text: "Project study, commercial preparation, pre-marketing and coordination.", icon: "/images/icons/10-immobilier.webp" },
  { title: "Assets and life project", text: "Connecting your Swiss property with your international project.", icon: "/images/icons/04-structurer.webp" },
  { title: "Real estate expertise", text: "Legal, tax, financing, technical and valuation, by qualified professionals.", icon: "/images/icons/06-verifier.webp" },
];

const TRADES = [
  {
    title: "Sell and acquire",
    text: "We prepare the mandate and the strategy, gather the documents, position the property, select or search properties, qualify buyers, organise visits and coordinate each step to closing.",
    links: [{ label: "Sell", href: PILLAR_ROUTES.sell }],
  },
  {
    title: "Rent and manage",
    text: "Should you keep the property and let it? We publish, qualify the demand and connect you with a rental or management professional. The scope is agreed before we start.",
    links: [{ label: "Renting out", href: PILLAR_ROUTES.rent }],
  },
  {
    title: "Your Swiss property",
    text: "Sell, rent, keep, renovate, densify or refinance: we compare the scenarios, and the asset and tax consequences are analysed with the specialists concerned.",
    links: [
      { label: "Keep", href: PILLAR_ROUTES.keep },
      { label: "Renovate", href: PILLAR_ROUTES.renovate },
      { label: "Develop or densify", href: PILLAR_ROUTES.develop },
      { label: "Refinance", href: PILLAR_ROUTES.refinance },
    ],
  },
  {
    title: "Your international project",
    text: "Budget, destination, use, timing and constraints are linked together. Main home, second home, investment or retirement: we check that each property proposed really fits.",
    links: [{ label: "Destinations", href: PILLAR_ROUTES.destinations }],
  },
];

const EXPERTS = [
  { domain: "Legal and notarial", expert: "Rights, contracts, ownership, easements and deeds", us: "Gather the documents and follow up requests" },
  { domain: "Tax", expert: "Your situation and the local or cross-border consequences", us: "Identify the questions and pass on authorised documents" },
  { domain: "Financing", expert: "Capacity, guarantees, conditions and financing solutions", us: "Prepare the file and coordinate the contacts" },
  { domain: "Technical and building", expert: "Condition, diagnostics, works, permits and feasibility", us: "Order the necessary checks and follow the reservations" },
  { domain: "Market and valuation", expert: "Comparables, context and value within the agreed scope", us: "Document the commercial assumptions" },
];

const PHASES = [
  { title: "Framing", text: "Land, use, owner, budget and maturity.", out: "Project sheet and list of decisions" },
  { title: "Feasibility", text: "Architecture, permits, technical and economic aspects.", out: "Documented assumptions, specialist approvals" },
  { title: "Preparation", text: "Commercial file and reference data.", out: "Plans, areas, prices, schedule and documents" },
  { title: "Marketing", text: "Distribute, qualify, follow reservations and pre-sales.", out: "Project CRM and unit tracking" },
  { title: "Commercial execution", text: "Coordinate the parties up to deeds and payments.", out: "Deadlines, conditions and follow-up to completion" },
];

const FAQ = [
  { q: "Do I have to sell my Swiss property before buying abroad?", a: "No. Keeping, renting, refinancing, renovating or densifying can all be part of the options we study with you before any decision." },
  { q: "Does 2Morrow replace my notary, lawyer or tax adviser?", a: "No. We coordinate them. Reserved professional advice always comes from a qualified professional with their own mandate and insurance." },
  { q: "Do you work with developers?", a: "Yes: opportunity introductions, commercial coordination, sale of units, buyer search or support for investors." },
];

export function RealEstatePillarPage() {
  return (
    <div className="opt-page opt-brand pl-page">
      <PillarNav active={PILLAR_ROUTES.realEstate} />
      <PillarHero
        logo={{ ...P.logo, alt: "2Morrow real estate" }}
        eyebrow="Pillar 01 · Real Estate · Structure and deliver"
        title="Real estate expertise"
        accent="adapted to each project."
        text="The Real Estate pillar organises the decisions and operations around your property, its use and its value. It combines market knowledge, careful preparation of each file and the right specialists at the right time."
        primary={{ label: "Discuss my project", href: "#contact" }}
        secondary={{ label: "Compare my property options", href: PILLAR_ROUTES.propertyOptions }}
        image={P.image}
        imageAlt="A 2Morrow team presenting a building model to clients around a glass table"
        badges={["Sale", "Acquisition", "Development"]}
      />

      <section className="section section-tint pl-tight" id="scope">
        <div className="container">
          <SectionHead n="01" title="Role and scope" lead="Five groups around your property." />
          <ul className="pl-grid5">
            {GROUPS.map((g) => (
              <li key={g.title}>
                <Image src={g.icon} alt="" width={160} height={120} />
                <h3>{g.title}</h3>
                <p>{g.text}</p>
              </li>
            ))}
          </ul>
          <p className="pl-note">
            <strong>Your real estate manager</strong> qualifies the mandate, brings in the professionals and keeps the file
            coherent. Local agencies and experts carry out the tasks that fall within their competence and licences.
          </p>
        </div>
      </section>

      <section className="section pl-tight" id="trades">
        <div className="container">
          <SectionHead n="02" title="What we do" lead="Sell, acquire, rent or keep." />
          <Accordion
            group="trades"
            columns={2}
            openFirst
            items={TRADES.map((t) => ({
              title: t.title,
              body: (
                <>
                  <p>{t.text}</p>
                  <div className="pl-chips">
                    {t.links.map((l) => (
                      <Link key={l.href} href={l.href} className="pl-chip">
                        {l.label} →
                      </Link>
                    ))}
                  </div>
                </>
              ),
            }))}
          />
        </div>
      </section>

      <section className="section section-tint pl-tight" id="experts">
        <div className="container">
          <SectionHead n="03" title="Expertise" lead="A group of professionals around your file." />
          <Accordion
            group="experts"
            columns={2}
            openFirst
            items={EXPERTS.map((e) => ({
              title: e.domain,
              body: (
                <>
                  <p>
                    <strong>The expert</strong> · {e.expert}
                  </p>
                  <p>
                    <strong>2Morrow</strong> · {e.us}
                  </p>
                </>
              ),
            }))}
          />
          <div className="pl-duo">
            <article>
              <h3>Every check leaves a trace</h3>
              <p>Each check keeps a source, a date, an author and a conclusion. Open points stay visible until the competent person has dealt with them.</p>
            </article>
            <article>
              <h3>Coordination, not substitution</h3>
              <p>2Morrow keeps your file coherent and brings in each expert at the right time. Reserved advice always comes from a qualified professional.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section pl-tight" id="development">
        <div className="container">
          <SectionHead n="04" title="Development and promotion" lead="Supporting the structure of a real estate project." />
          <ol className="pl-phases">
            {PHASES.map((ph, i) => (
              <li key={ph.title}>
                <span className="pl-phase-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{ph.title}</h3>
                <p>{ph.text}</p>
                <p className="pl-phase-out">{ph.out}</p>
              </li>
            ))}
          </ol>
          <p className="pl-note">
            Several mission models are possible: opportunity introduction, commercial coordination, sale of units, buyer search or
            investor support, defined together with each developer.
          </p>
        </div>
      </section>

      <section className="section section-tint pl-tight" id="other-pillars">
        <div className="container">
          <SectionHead n="05" title="Connected to the other pillars" lead="Real Estate never works alone." />
          <p className="lead opt-lead">Digital prepares and publishes your property. Human Capital explains the destination and helps you settle in.</p>
          <PillarCards current="real-estate" />
        </div>
      </section>

      <section className="section pl-tight" id="faq">
        <div className="container pl-narrow">
          <SectionHead n="06" title="Frequently asked questions" lead="Real Estate with 2Morrow." />
          <Faq items={FAQ} />
        </div>
      </section>

      <ValuesBand />

      <ContactBlock
        n="07"
        title="Discuss your real estate project"
        lead="Sell, buy, rent or develop: let us start with your project."
        text="Tell us about your property and your plans. A 2Morrow real estate manager will prepare a first conversation."
        form={{
          crm: { leadCategory: "Real Estate", leadSource: "Website – Pillars – Real Estate", pillar: "Real Estate" },
          profiles: ["Property owner", "Buyer", "Investor", "Developer", "Real estate agency", "Other"],
          extraLegend: "Your property or project",
          extraFields: [
            { name: "country", label: "Country" },
            { name: "city", label: "City / Postal code" },
          ],
          chips: ["Sell", "Buy abroad", "Rent out", "Keep or refinance", "Renovate or densify", "Development project", "Expert coordination"],
          submitLabel: "Request a conversation",
          confirmTitle: "Thank you. Your project is in good hands.",
          confirmText: "We have received your request. A 2Morrow real estate manager will contact you within two working days.",
        }}
      />
      <StickyCta label="Discuss my project" />
    </div>
  );
}

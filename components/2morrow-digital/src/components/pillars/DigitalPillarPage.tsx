import Image from "next/image";
import { SectionHead } from "@/components/options/SectionHead";
import { StickyCta } from "@/components/options/StickyCta";
import { PILLAR_ROUTES, pillarBySlug } from "@/data/pillars";
import { Accordion } from "./Accordion";
import { ContactBlock } from "./ContactBlock";
import { DigitalEstimator } from "./DigitalEstimator";
import { Faq } from "./Faq";
import { PillarCards } from "./PillarCards";
import { PillarHero } from "./PillarHero";
import { PillarNav } from "./PillarNav";
import { ValuesBand } from "./ValuesBand";

const P = pillarBySlug("digital");

const GROUPS = [
  { title: "CRM and operations", text: "Contacts, properties, files, tasks, documents, consents and follow-up in one place." },
  { title: "Digital marketing", text: "Strategy, content, campaigns, newsletters and conversion journeys." },
  { title: "Publishing and distribution", text: "Microsites, international listings, brochures and multilingual materials." },
  { title: "Systems and integrations", text: "Imports, exports, connectors, synchronisation and usage rights." },
  { title: "Intelligence and automation", text: "Qualification, matching and AI assistants, with traceable sources." },
];

const FLOW = [
  { title: "Prepare", text: "A validated property file: photos, plans and key arguments." },
  { title: "Adapt", text: "Microsite, brochure, translation, video and newsletter." },
  { title: "Publish", text: "Listings and materials on the authorised channels." },
  { title: "Capture", text: "Forms, visit requests, consent and source of each lead." },
  { title: "Follow", text: "Reminders, stages, conversion tracking and updates." },
];

const CRM = [
  { title: "Client 360", text: "Life-project questionnaire, assets, destinations, properties, messages, stages and deadlines, linked to stable identifiers with no duplicates." },
  { title: "Connected systems", text: "Structured imports and exports, authorised sources, prices, availability and status kept up to date, with an error log." },
  { title: "Separate spaces", text: "Each agency has its private space. Public listings and network files are chosen scopes. A subscription never opens a private portfolio or a client's full file." },
  { title: "Reviewed assistants", text: "Assistants help to qualify, search, prepare and follow. Sensitive data is shared on a need-to-know basis and automated output is reviewed before publication." },
];

const FAQ = [
  { q: "What is ESTARIX?", a: "ESTARIX is the 2Morrow Digital platform: CRM, listings, publishing and marketing tools in one environment, for 2Morrow teams and for client or partner agencies." },
  { q: "Do I have to share my commissions to use the CRM?", a: "No. As a Digital client you only pay for your subscription and the services you order. Sharing a property or a client with 2Morrow is a separate, voluntary agreement." },
  { q: "Can other agencies see my properties or clients?", a: "No. Your space is private. Only what you choose to publish or share in a network file is visible, within the scope you define." },
  { q: "What happens to prepaid credits?", a: "Credits are used only when a service is delivered. Example: CHF 100 prepaid, one brochure at CHF 29 delivered, CHF 71 still available." },
];

export function DigitalPillarPage() {
  return (
    <div className="opt-page opt-brand pl-page">
      <PillarNav active={PILLAR_ROUTES.digital} />
      <PillarHero
        logo={{ ...P.logo, alt: "2Morrow digital" }}
        eyebrow="Pillar 02 · Digital · Equip, produce and publish"
        title="One platform"
        accent="for every real estate project."
        text="2Morrow Digital equips our teams and real estate professionals to manage, produce, publish and coordinate. Agencies can also use only the tools and services, without sharing any commission."
        primary={{ label: "Estimate my budget", href: "#pricing" }}
        secondary={{ label: "Request a demo", href: "#contact" }}
        image={P.image}
        imageAlt="A crystal cloud with the 2Morrow logo, Swiss crosses and a security shield on a circuit board"
        imageFit="contain"
        badges={["ESTARIX", "CRM", "Listings"]}
      />

      <section className="section section-tint pl-tight" id="estarix">
        <div className="container">
          <div className="pl-estarix" data-motion>
            <Image src="/images/pillars/estarix.png" alt="ESTARIX" width={604} height={452} className="pl-estarix-logo" />
            <div>
              <SectionHead n="01" title="ESTARIX and the Digital pillar" lead="Five groups, one platform." />
              <p className="lead">
                ESTARIX brings together the CRM, international listings, publishing and marketing tools of 2Morrow Digital. It
                serves our own teams and the agencies that choose it as clients or partners.
              </p>
            </div>
          </div>
          <ul className="pl-grid5 pl-grid5-text">
            {GROUPS.map((g, i) => (
              <li key={g.title}>
                <span className="pl-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section pl-tight" id="agencies">
        <div className="container">
          <SectionHead n="02" title="For agencies" lead="Two possible relationships. Never confused." />
          <div className="pl-duo pl-duo-big">
            <article className="pl-tone-aqua">
              <p className="pl-card-n">Digital client</p>
              <h3>You use the tools</h3>
              <p>Private use of the CRM and purchase of services. You pay a subscription and what is delivered. No commission sharing.</p>
            </article>
            <article className="pl-tone-blue">
              <p className="pl-card-n">Real estate partner</p>
              <h3>You work on files with us</h3>
              <p>Voluntary collaboration on shared files, with a separate commission agreement: scope, client origin, responsibilities and payment terms.</p>
            </article>
          </div>
          <p className="pl-note">Both relationships can exist side by side. Publishing a listing on the platform never triggers a commission share on its own.</p>
        </div>
      </section>

      <section className="section section-tint pl-tight" id="publish">
        <div className="container">
          <SectionHead n="03" title="Marketing and distribution" lead="Publish internationally, then follow the demand." />
          <ol className="pl-flow">
            {FLOW.map((f, i) => (
              <li key={f.title}>
                <span className="pl-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section pl-tight" id="crm">
        <div className="container pl-split pl-split-rev">
          <div>
            <SectionHead n="04" title="CRM and integrations" lead="One reliable file for the whole chain." />
            <Accordion group="crm" openFirst items={CRM.map((c) => ({ title: c.title, body: <p>{c.text}</p> }))} />
          </div>
          <div className="pl-split-media pl-fit-contain pl-media-soft" data-motion>
            <Image src="/images/icons/11-digital.webp" alt="Glass layers of the 2Morrow CRM interface" fill sizes="(max-width: 900px) 100vw, 40vw" />
          </div>
        </div>
      </section>

      <section className="section section-tint pl-tight" id="pricing">
        <div className="container">
          <SectionHead n="05" title="Subscriptions and services" lead="An accessible range and clear invoicing." />
          <Image src="/images/pillars/estarix-horizontal.png" alt="ESTARIX" width={900} height={132} className="pl-estarix-h" />
          <p className="lead opt-lead">
            Choose an ESTARIX plan, add the services of a typical month and see your indicative budget. The contract sets seats, modules,
            storage, quotas, support and overages.
          </p>
          <DigitalEstimator />
        </div>
      </section>

      <section className="section pl-tight" id="other-pillars">
        <div className="container">
          <SectionHead n="06" title="Connected to the other pillars" lead="Digital serves people and properties." />
          <PillarCards current="digital" />
        </div>
      </section>

      <section className="section section-tint pl-tight" id="faq">
        <div className="container pl-narrow">
          <SectionHead n="07" title="Frequently asked questions" lead="2Morrow Digital and ESTARIX." />
          <Faq items={FAQ} />
        </div>
      </section>

      <ValuesBand />

      <ContactBlock
        n="08"
        title="Request a demo"
        lead="See ESTARIX with your own properties."
        text="Tell us about your agency. We will show you the CRM, the listings and the services that fit your volume."
        form={{
          crm: { leadCategory: "Agency", leadSource: "Website – Pillars – Digital", pillar: "Digital" },
          profiles: ["Independent agent", "Real estate agency", "Developer", "Property manager", "Other"],
          extraLegend: "Your agency",
          extraFields: [
            { name: "agency", label: "Agency name" },
            { name: "website", label: "Website", type: "url", placeholder: "https://" },
            { name: "users", label: "Number of users", type: "number" },
            { name: "listings", label: "Active listings", type: "number" },
          ],
          chipsLegend: "Your needs",
          chipsQuestion: "What are you interested in?",
          chips: ["CRM", "International listings", "Microsites", "Brochures and videos", "Agency website", "AI assistant", "Integrations", "Partnership on files"],
          submitLabel: "Request my demo",
          confirmTitle: "Thank you. Your demo is being prepared.",
          confirmText: "We have received your request. The 2Morrow Digital team will contact you within two working days to schedule a demo.",
        }}
      />
      <StickyCta label="Request a demo" />
    </div>
  );
}

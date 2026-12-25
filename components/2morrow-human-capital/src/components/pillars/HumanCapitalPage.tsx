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

const P = pillarBySlug("human-capital");

const GROUPS = [
  { title: "Angels", text: "Lived experience of the destination, local orientation, field feedback and first steps of settling in." },
  { title: "On-site agents", text: "Visits, negotiation and transactions, within their own professional activity." },
  { title: "Destination referents", text: "Quality of the network, allocation of missions and consistency of local information." },
  { title: "File coordinators", text: "Continuity of your journey: deadlines, contacts and escalation." },
  { title: "Experts and providers", text: "Specialist interventions or practical services, according to their qualifications." },
  { title: "Academy and mentors", text: "Training, onboarding, updates and passing on our standards." },
];

const ROLES = [
  { role: "Angel", does: "Shares local knowledge, eases orientation and reports back.", relay: "Hands over to a professional whenever expertise is needed." },
  { role: "Local real estate agent", does: "Carries out the real estate acts allowed by their licence and mandate.", relay: "Never acts only as an Angel." },
  { role: "Destination referent", does: "Organises contacts, follows quality and allocates missions.", relay: "Does not replace your file manager." },
  { role: "Introducer", does: "Introduces a new, qualified contact who has agreed to it.", relay: "No automatic right on a client already known." },
  { role: "2Morrow coordinator", does: "Keeps the file, follows milestones and ensures hand-overs.", relay: "Brings in the experts at the right time." },
  { role: "Specialist expert", does: "Gives advice or carries out a check in their field.", relay: "Own mandate, insurance and qualification." },
];

const MOMENTS = [
  { title: "Before the search", text: "Listening, life benchmarks and clarifying constraints." },
  { title: "Local discovery", text: "Neighbourhoods, seasons, daily life and orientation." },
  { title: "During the transaction", text: "Your questions passed to the right professional." },
  { title: "Settling in", text: "Practical orientation, approved contacts and coordination." },
  { title: "After the move", text: "Follow-up of difficulties and your satisfaction." },
];

const RELOCATION = ["Logistics and moving plan", "Neighbourhood and school orientation", "Approved local contacts", "First formalities on site", "Home set-up and services", "A familiar face after the move"];

const ACADEMY = ["Listening", "Limits of the role", "Tools and CRM", "Data protection", "Destination knowledge", "Quality and reporting"];

const FAQ = [
  { q: "Is an Angel a real estate agent?", a: "No. Being an Angel is a network role. An Angel shares local experience and hands over to licensed professionals for anything that requires expertise." },
  { q: "Who has access to my personal information?", a: "Only the people who need it for their mission. With Client Shield, an Angel does not see your full asset file by default, and all exchanges go through approved systems." },
  { q: "Who is my main contact?", a: "Your file names one person in charge. Every other contributor is listed with their role, so you always know who does what." },
  { q: "Is relocation support available without buying a property?", a: "Yes. Advisory and relocation can be delivered on their own, at a price and scope agreed before the mission starts." },
];

export function HumanCapitalPage() {
  return (
    <div className="opt-page opt-brand pl-page">
      <PillarNav active={PILLAR_ROUTES.humanCapital} />
      <PillarHero
        logo={{ ...P.logo, alt: "2Morrow human capital" }}
        eyebrow="Pillar 03 · Human Capital · Understand, guide and support"
        title="A local presence"
        accent="that extends the relationship."
        text="Human Capital helps you understand a destination, find the right people and live each step of your project. It brings together listening, local experience, coordination and professional skills."
        primary={{ label: "Meet the Angels", href: PILLAR_ROUTES.angels }}
        secondary={{ label: "Talk to a coordinator", href: "#contact" }}
        image={P.image}
        imageAlt="A 2Morrow Angel showing a map to a couple, in front of a glass world map"
        imageFit="contain"
        badges={["Angels", "Relocation", "Academy"]}
      />

      <section className="section section-tint pl-tight" id="groups">
        <div className="container pl-split">
          <div className="pl-split-media pl-fit-contain pl-media-soft" data-motion>
            <Image src="/images/pillars/human-people.webp" alt="A couple walking with an Angel towards their new Mediterranean home" fill sizes="(max-width: 900px) 100vw, 40vw" />
          </div>
          <div>
            <SectionHead n="01" title="Role and scope" lead="The people around your project." />
            <Accordion group="groups" openFirst items={GROUPS.map((g) => ({ title: g.title, body: <p>{g.text}</p> }))} />
          </div>
        </div>
      </section>

      <section className="section pl-tight" id="roles">
        <div className="container">
          <SectionHead n="02" title="Roles and responsibilities" lead="The right person for each decision." />
          <Accordion
            group="roles"
            columns={2}
            openFirst
            items={ROLES.map((r) => ({
              title: r.role,
              body: (
                <>
                  <p>{r.does}</p>
                  <p className="pl-roles-relay">
                    <span aria-hidden="true">↳</span> {r.relay}
                  </p>
                </>
              ),
            }))}
          />
          <p className="pl-note">
            <strong>Visible attribution.</strong> Your file names a person in charge and the authorised contributors. Access to
            data is limited to each person&apos;s mission. Someone with several qualifications states the role in which they act.
          </p>
        </div>
      </section>

      <section className="section section-tint pl-tight" id="missions">
        <div className="container">
          <SectionHead n="03" title="Missions and client protection" lead="A prepared intervention, a useful report." />
          <ol className="pl-flow">
            {MOMENTS.map((m, i) => (
              <li key={m.title}>
                <span className="pl-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </li>
            ))}
          </ol>
          <div className="pl-duo">
            <article className="pl-tone-green">
              <h3>The mission order</h3>
              <p>It sets the objective, tasks, deliverables, person in charge, period, fee, accessible data and communication channel. A mission is accepted before any contact.</p>
            </article>
            <article className="pl-tone-green pl-shield">
              <h3>Client Shield</h3>
              <p>Your identity and contact details are shared only as needed. An Angel does not access your full asset file by default. Exchanges and reports go through approved systems.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section pl-tight" id="relocation">
        <div className="container pl-split pl-split-rev">
          <div>
            <SectionHead n="04" title="Relocation" lead="Settle in with someone who knows the way." />
            <p className="lead">
              Moving is more than signing a deed. We help you find your feet in your new home, with practical orientation and
              contacts we have approved.
            </p>
            <ul className="pl-checks">
              {RELOCATION.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div className="pl-split-media" data-motion>
            <Image src="/images/pillars/swiss-couple.webp" alt="A Swiss couple looking at destination brochures on a terrace above Lake Geneva" fill sizes="(max-width: 900px) 100vw, 45vw" />
          </div>
        </div>
      </section>

      <section className="section section-tint pl-tight" id="academy">
        <div className="container">
          <SectionHead n="05" title="Angel Academy" lead="Growing the network through quality." />
          <p className="lead opt-lead">
            The Academy onboards new Angels, keeps knowledge up to date and shares good practice. Every Angel is trained before
            their first mission.
          </p>
          <ul className="pl-tags pl-tags-lg">
            {ACADEMY.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <div className="hero-actions pl-center">
            <Link href={`${PILLAR_ROUTES.angels}#apply`} className="btn btn-solid btn-lg">
              Become an Angel
            </Link>
            <Link href={PILLAR_ROUTES.angels} className="btn btn-outline btn-lg">
              Discover the Angels programme
            </Link>
          </div>
        </div>
      </section>

      <section className="section pl-tight" id="other-pillars">
        <div className="container">
          <SectionHead n="06" title="Connected to the other pillars" lead="People, properties and tools, in one file." />
          <PillarCards current="human-capital" />
        </div>
      </section>

      <section className="section section-tint pl-tight" id="faq">
        <div className="container pl-narrow">
          <SectionHead n="07" title="Frequently asked questions" lead="Human Capital with 2Morrow." />
          <Faq items={FAQ} />
        </div>
      </section>

      <ValuesBand />

      <ContactBlock
        n="08"
        title="Talk to a coordinator"
        lead="Tell us about the life you are preparing."
        text="Where would you like to live, with whom and when? A 2Morrow coordinator will suggest the right people for your next steps."
        form={{
          crm: { leadCategory: "Private client", leadSource: "Website – Pillars – Human Capital", pillar: "Human Capital" },
          profiles: ["Individual", "Couple", "Family", "Retiree", "Professional partner", "Other"],
          extraLegend: "Your destination",
          extraFields: [
            { name: "destination", label: "Destination you are considering" },
            { name: "timing", label: "When would you like to move?" },
          ],
          chips: ["Understand a destination", "Meet an Angel", "Relocation support", "Settling in", "Find a local professional", "Become an Angel"],
          submitLabel: "Contact a coordinator",
          confirmTitle: "Thank you. Someone will guide you.",
          confirmText: "We have received your request. A 2Morrow coordinator will contact you within two working days.",
        }}
      />
      <StickyCta label="Talk to a coordinator" />
    </div>
  );
}

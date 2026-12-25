import Image from "next/image";
import Link from "next/link";
import { SectionHead } from "@/components/options/SectionHead";
import { StickyCta } from "@/components/options/StickyCta";
import { PILLAR_ROUTES } from "@/data/pillars";
import { ContactBlock } from "./ContactBlock";
import { Faq } from "./Faq";
import { PillarCards } from "./PillarCards";
import { PillarHero } from "./PillarHero";
import { PillarNav } from "./PillarNav";
import { ValuesBand } from "./ValuesBand";

const DOES = [
  "Shares the reality of daily life: neighbourhoods, seasons, schools, health, community",
  "Helps you get your bearings during a discovery trip",
  "Writes a dated report of what was seen and the useful sources",
  "Helps with your first practical steps after the move",
  "Passes your questions to the right professional",
];

const DOES_NOT = [
  "Act as a real estate agent, lawyer or tax adviser",
  "Negotiate or sign on your behalf",
  "Access your full asset file by default",
  "Contact you before a mission is accepted",
];

const STEPS = [
  { title: "Application", text: "Identity, experience of the destination, languages, availability and references." },
  { title: "Qualification", text: "Interview, local knowledge, ability to listen and understanding of the role's limits." },
  { title: "Mission framework", text: "Territory, status, conflicts of interest, contract and remuneration terms." },
  { title: "Training", text: "Client Shield, communication, CRM, sources of information and escalation." },
  { title: "Activation", text: "Approved scope, assigned level and minimum access rights." },
  { title: "Follow-up", text: "Reports, client feedback, quality control and review of the activation." },
];

const LEVELS = [
  { name: "Candidate", text: "Application reviewed and qualification in progress." },
  { name: "Certified Angel", text: "Trained, activated on a defined scope." },
  { name: "Destination Angel", text: "Recognised reference for a destination or region." },
  { name: "Senior / Mentor", text: "Shares experience and trains new Angels." },
];


const FAQ = [
  { q: "Who can become an Angel?", a: "People who live in, or know deeply, one of our destinations, speak the languages our clients need and enjoy helping others settle in. Each application is reviewed and qualified." },
  { q: "Does becoming an Angel make me a real estate professional?", a: "No. Being an Angel is a network role. It does not make anyone an agent, a lawyer or a specialist adviser. Licensed professionals act in their own capacity." },
  { q: "Is there exclusivity on a country?", a: "No automatic national exclusivity. Coverage is adjusted to demand and to the skills available; a referent may coordinate a destination or a region." },
  { q: "Are levels a promise of work?", a: "No. Levels organise missions and mentoring. They are not professional titles and do not guarantee a volume of work." },
  { q: "Are the terms the same in every country?", a: "The Angels contract sets the hand-over to professionals and the handling of conflicts. Terms specific to each country are confirmed before activation." },
];

export function AngelsPage() {
  return (
    <div className="opt-page opt-brand pl-page">
      <PillarNav active={PILLAR_ROUTES.angels} />
      <PillarHero
        logo={{ src: "/images/pillars/logo-human-capital.png", w: 881, h: 92, alt: "2Morrow human capital" }}
        eyebrow="2Morrow Angels · Human Capital"
        title="They already live"
        accent="the life you are about to begin."
        text="A 2Morrow Angel knows your destination from the inside. They help you understand daily life there, find your bearings and take your first steps, and they hand over to the right professional whenever expertise is needed."
        primary={{ label: "Meet an Angel", href: "#for-clients" }}
        secondary={{ label: "Become an Angel", href: "#apply" }}
        image="/images/pillars/angels-in-work.webp"
        imageAlt="A team of 2Morrow Angels around a table with a digital map and plans"
        badges={["Trained", "Client Shield", "On the ground"]}
      />

      <section className="section section-tint pl-tight" id="role">
        <div className="container">
          <SectionHead n="01" title="The role of an Angel" lead="A clear role, with clear limits." />
          <div className="pl-duo pl-duo-big">
            <article className="pl-tone-green">
              <h3>What an Angel does</h3>
              <ul className="pl-checks">
                {DOES.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </article>
            <article className="pl-tone-grey">
              <h3>What an Angel does not do</h3>
              <ul className="pl-crosses">
                {DOES_NOT.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section pl-tight" id="for-clients">
        <div className="container pl-split">
          <div className="pl-split-media pl-media-tall" data-motion>
            <Image src="/images/pillars/angels-meeting.webp" alt="Two Angels preparing a client file during a 2Morrow meeting" fill sizes="(max-width: 900px) 100vw, 40vw" />
          </div>
          <div>
            <SectionHead n="02" title="For clients" lead="Someone on the ground, from the first visit to after the move." />
            <ol className="pl-timeline">
              <li>
                <h3>Before the search</h3>
                <p>A conversation about how people really live there, and what to check.</p>
              </li>
              <li>
                <h3>Discovery trip</h3>
                <p>Neighbourhoods, seasons, services and a dated report for your file.</p>
              </li>
              <li>
                <h3>During the purchase</h3>
                <p>Your questions passed to the agent, notary or lawyer in charge.</p>
              </li>
              <li>
                <h3>Settling in</h3>
                <p>Approved contacts, first formalities and a familiar face.</p>
              </li>
              <li>
                <h3>After the move</h3>
                <p>Follow-up of any difficulties and your feedback.</p>
              </li>
            </ol>
            <div className="hero-actions">
              <Link href={`${PILLAR_ROUTES.humanCapital}#contact`} className="btn btn-solid btn-lg">
                Ask for an Angel
              </Link>
              <Link href={PILLAR_ROUTES.destinations} className="btn btn-outline btn-lg">
                See our destinations
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tint pl-tight" id="path">
        <div className="container">
          <SectionHead n="03" title="Becoming an Angel" lead="Selected, trained, activated and followed." />
          <ol className="pl-flow pl-flow-6">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="pl-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <h3 className="pl-sub">Levels of progression</h3>
          <ol className="pl-levels">
            {LEVELS.map((l) => (
              <li key={l.name}>
                <strong>{l.name}</strong>
                <span>{l.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section pl-tight" id="shield">
        <div className="container pl-split pl-split-rev">
          <div>
            <SectionHead n="04" title="Client Shield" lead="Your privacy, protected at every step." />
            <p className="lead">
              With Client Shield, clients&apos; identity and contact details are shared only as needed, and all exchanges go through
              approved systems. An Angel sees only what their mission requires.
            </p>
            <ul className="pl-checks">
              <li>Contact details shared only when the mission needs them</li>
              <li>No default access to the client&apos;s asset file</li>
              <li>A mission accepted before any contact</li>
              <li>Exchanges and reports through approved 2Morrow systems</li>
              <li>Each country&apos;s terms confirmed before activation</li>
            </ul>
          </div>
          <div className="pl-split-media" data-motion>
            <Image src="/images/pillars/collaboration-handshake.webp" alt="Two 2Morrow partners shaking hands in an office overlooking the city" fill sizes="(max-width: 900px) 100vw, 45vw" />
          </div>
        </div>
      </section>

      <section className="section section-tint pl-tight" id="academy">
        <div className="container">
          <SectionHead n="05" title="Angel Academy" lead="Learn the standards. Keep them alive." />
          <p className="lead opt-lead">Modules on listening, role limits, tools, data, destinations and quality, with mentors who have done it before.</p>
          <ul className="pl-tags pl-tags-lg">
            {["Listening", "Limits of the role", "Tools and CRM", "Data protection", "Destination knowledge", "Quality and reporting"].map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section pl-tight" id="faq">
        <div className="container pl-narrow">
          <SectionHead n="06" title="Frequently asked questions" lead="About the Angels." />
          <Faq items={FAQ} />
        </div>
      </section>

      <ValuesBand />

      <div id="apply">
        <ContactBlock
          n="07"
          title="Become an Angel"
          lead="Share the place you love with those about to arrive."
          text="Tell us about your destination, your languages and your availability. Every application is reviewed personally."
          form={{
            crm: { leadCategory: "Angel candidate", leadSource: "Website – Angels – Application", pillar: "Human Capital" },
            aboutLegend: "About you",
            extraLegend: "Your destination",
            extraFields: [
              { name: "destination", label: "Destination / region", required: true },
              { name: "yearsThere", label: "Years lived there", type: "number" },
              { name: "languages", label: "Languages spoken", span: true },
              { name: "occupation", label: "Current occupation", span: true },
            ],
            chipsLegend: "How you could help",
            chipsQuestion: "Which missions interest you?",
            chips: ["Local orientation", "Discovery trips", "Settling-in support", "Introductions", "Destination referent", "Mentoring"],
            messageLabel: "Why would you like to become an Angel?",
            submitLabel: "Send my application",
            confirmTitle: "Thank you. Your application is on its way.",
            confirmText: "We have received your application. The Human Capital team will contact you to arrange a first interview.",
          }}
        />
      </div>

      <section className="section section-tint pl-tight" id="other-pillars">
        <div className="container">
          <SectionHead n="08" title="The three pillars" lead="Angels are part of Human Capital." />
          <PillarCards current="human-capital" compact />
        </div>
      </section>
      <StickyCta href="#apply" label="Become an Angel" />
    </div>
  );
}

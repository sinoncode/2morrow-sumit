import Image from "next/image";
import Link from "next/link";
import { SectionHead } from "@/components/options/SectionHead";
import { StickyCta } from "@/components/options/StickyCta";
import { FOUR_CIRCLES, PILLAR_ROUTES, PILLARS } from "@/data/pillars";
import { Accordion } from "./Accordion";
import { ContactBlock } from "./ContactBlock";
import { JourneySteps } from "./JourneySteps";
import { PillarCards } from "./PillarCards";
import { PillarHero } from "./PillarHero";
import { PillarNav } from "./PillarNav";
import { ValuesBand } from "./ValuesBand";

const HUBS = [
  { pillar: "Real Estate", items: ["Real Estate", "Professional side of the international network", "Real estate services"], role: "Properties, mandates, transactions, operations and experts" },
  { pillar: "Digital", items: ["Digital", "Marketing Studio", "Intelligence"], role: "Product, data, CRM, distribution and production" },
  { pillar: "Human Capital", items: ["Local network", "Angels", "Academy", "Settling-in services"], role: "Local presence, coordination, training and quality" },
];

const PRINCIPLES = [
  {
    title: "One file, one person in charge",
    text: "Your file links your needs, the properties, the professionals, every human intervention and the proof behind each decision. One file manager keeps it moving.",
  },
  {
    title: "The right professional for each decision",
    text: "Each person acts within their own role and qualifications. Coordination never replaces a lawyer, a notary, a tax adviser or a licensed agent.",
  },
  {
    title: "Every check leaves a trace",
    text: "Each check keeps a source, a date, an author and a conclusion. Open points stay visible until the competent person has dealt with them.",
  },
];

export function PillarsHubPage() {
  return (
    <div className="opt-page opt-brand pl-page">
      <PillarNav active={PILLAR_ROUTES.hub} />
      <PillarHero
        logo={{ src: "/images/pillars/logo-swiss-dna.png", w: 543, h: 184, alt: "2Morrow real estate – Born in Switzerland. Built for the world." }}
        eyebrow="2Morrow 360° · Real Estate · Digital · Human Capital"
        title="One company. Three pillars."
        accent="Your life project at the centre."
        text="2Morrow brings together a life project, a real estate solution and the people able to support it. Real estate expertise, digital tools and a local human presence work in one infrastructure of trust, in Switzerland and beyond its borders."
        primary={{ label: "Discover the three pillars", href: "#pillars" }}
        secondary={{ label: "See how we work", href: PILLAR_ROUTES.journey }}
        image="/images/pillars/swiss-dna-globe.webp"
        imageAlt="Switzerland rising above a globe: born in Switzerland, built for the world"
        imageFit="contain"
        badges={["3 pillars", "9 steps", "1 file"]}
      />

      {/* 01 Three pillars */}
      <section className="section section-tint pl-tight" id="pillars">
        <div className="container">
          <SectionHead n="01" title="The proposal" lead="One company, three complementary pillars." />
          <p className="lead opt-lead">
            Each pillar has its own mission. Together they follow you from the first question to the life you settle into.
          </p>
          <div className="pl-wide-visual" data-motion>
            <Image
              src="/images/pillars/three-pillars.webp"
              alt="Three pillars: a villa for Real Estate, a glass interface for Digital, an advisor with a couple for Human Capital"
              width={1800}
              height={600}
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
          </div>
          <PillarCards />
        </div>
      </section>

      {/* 02 Architecture */}
      <section className="section pl-tight" id="architecture">
        <div className="container">
          <SectionHead n="02" title="Architecture of the three pillars" lead="Who does what, at a glance." />
          <Accordion
            group="architecture"
            openFirst
            items={PILLARS.map((p) => ({
              title: p.name,
              meta: p.verb,
              icon: p.icon,
              body: (
                <>
                  <p>
                    <strong>Mission</strong> · {p.mission}
                  </p>
                  <ul className="pl-tags">
                    {p.offers.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                  <p>
                    <Link href={p.href} className="pl-step-link">
                      Discover {p.name} →
                    </Link>
                  </p>
                </>
              ),
            }))}
          />
          <div className="pl-hubs">
            {HUBS.map((h) => (
              <article key={h.pillar}>
                <h3>{h.pillar}</h3>
                <ul className="pl-tags">
                  {h.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <p>{h.role}</p>
              </article>
            ))}
          </div>
          <p className="pl-note">
            Cross-functional teams (management, finance, contracts, quality, data protection and product) support all three
            pillars.
          </p>
        </div>
      </section>

      {/* 03 Person → Property */}
      <section className="section section-tint pl-tight" id="method">
        <div className="container">
          <SectionHead n="03" title="Our method" lead="From the person to the place you live." />
          <p className="lead opt-lead">We never start with a property. We start with you, then the life you want, then the place that fits it.</p>
          <ol className="pl-circles">
            {FOUR_CIRCLES.map((c, i) => (
              <li key={c.title}>
                <div className="pl-circle-icon">
                  <Image src={c.icon} alt="" width={220} height={220} />
                </div>
                <span className="pl-circle-n">0{i + 1}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 Nine steps */}
      <section className="section pl-tight" id="journey">
        <div className="container">
          <SectionHead n="04" title="Your journey in nine steps" lead="Each step has a lead pillar and a clear result." />
          <JourneySteps />
          <div className="hero-actions pl-center">
            <Link href={PILLAR_ROUTES.journey} className="btn btn-solid btn-lg">
              Follow the full journey
            </Link>
            <Link href={PILLAR_ROUTES.propertyOptions} className="btn btn-outline btn-lg">
              Start with your current property
            </Link>
          </div>
        </div>
      </section>

      {/* 05 Principles */}
      <section className="section section-tint pl-tight" id="trust">
        <div className="container pl-split">
          <div className="pl-split-media" data-motion>
            <Image
              src="/images/pillars/swiss-couple-agreement.webp"
              alt="A 2Morrow advisor shaking hands with a Swiss couple in a bright living room"
              fill
              sizes="(max-width: 900px) 100vw, 45vw"
            />
          </div>
          <div>
            <SectionHead n="05" title="How we work together" lead="Clear roles. One file. Visible responsibility." />
            <Accordion group="principles" openFirst items={PRINCIPLES.map((p) => ({ title: p.title, body: <p>{p.text}</p> }))} />
          </div>
        </div>
      </section>

      <ValuesBand />

      <ContactBlock
        n="06"
        title="Talk to 2Morrow"
        lead="Every new chapter begins with a conversation."
        text="Tell us where you stand today and where you would like to be tomorrow. We will bring in the right pillar."
        form={{
          crm: { leadCategory: "General", leadSource: "Website – 2Morrow 360° – Pillars", pillar: "All" },
          profiles: ["Private client / property owner", "Real estate agency", "Developer", "Professional partner", "Future Angel", "Other"],
          chips: ["Sell or keep my property", "Buy abroad", "Relocate", "Use the 2Morrow CRM", "Partner with 2Morrow", "Become an Angel"],
          submitLabel: "Start the conversation",
          confirmTitle: "Thank you. We will be in touch.",
          confirmText: "We have received your message. The right person at 2Morrow will contact you within two working days.",
        }}
      />
      <StickyCta label="Talk to 2Morrow" />
    </div>
  );
}

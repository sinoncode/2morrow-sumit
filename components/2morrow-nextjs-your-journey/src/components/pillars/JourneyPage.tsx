import Image from "next/image";
import Link from "next/link";
import { SectionHead } from "@/components/options/SectionHead";
import { StickyCta } from "@/components/options/StickyCta";
import { FOUR_CIRCLES, PILLAR_ROUTES, PILLARS } from "@/data/pillars";
import { ContactBlock } from "./ContactBlock";
import { JourneySteps } from "./JourneySteps";
import { PillarHero } from "./PillarHero";
import { PillarNav } from "./PillarNav";
import { ValuesBand } from "./ValuesBand";

const OPTIONS = [
  { label: "Sell", href: PILLAR_ROUTES.sell },
  { label: "Keep", href: PILLAR_ROUTES.keep },
  { label: "Rent out", href: PILLAR_ROUTES.rent },
  { label: "Renovate", href: PILLAR_ROUTES.renovate },
  { label: "Develop or densify", href: PILLAR_ROUTES.develop },
  { label: "Refinance", href: PILLAR_ROUTES.refinance },
];

const FILE_ROLE: Record<string, string> = {
  "real-estate": "Properties, mandates, checks and transactions.",
  digital: "The file itself: CRM, documents, consents and publication.",
  "human-capital": "Listening, local presence, settling in and follow-up.",
};

export function JourneyPage() {
  return (
    <div className="opt-page opt-brand pl-page">
      <PillarNav active={PILLAR_ROUTES.journey} />
      <PillarHero
        eyebrow="Your journey with 2Morrow"
        title="From the person"
        accent="to the place you live."
        text="Nine steps, from the first conversation to life after your move. Each step has a clear result, a lead pillar and one person in charge of your file."
        primary={{ label: "See the nine steps", href: "#steps" }}
        secondary={{ label: "Start the conversation", href: "#contact" }}
        image="/images/pillars/swiss-couple.webp"
        imageAlt="A Swiss couple browsing destination brochures on a terrace above the lake"
        badges={["Person", "Lifestyle", "Destination", "Property"]}
      />

      <section className="section section-tint pl-tight" id="circles">
        <div className="container">
          <SectionHead n="01" title="The order that matters" lead="Person. Lifestyle. Destination. Property." />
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

      <section className="section pl-tight" id="steps">
        <div className="container">
          <SectionHead n="02" title="Nine steps" lead="What you get at each step, and who leads it." />
          <p className="lead opt-lead">Choose a pillar to see the steps it leads.</p>
          <JourneySteps detailed />
        </div>
      </section>

      <section className="section section-tint pl-tight" id="options">
        <div className="container pl-split pl-split-rev">
          <div>
            <SectionHead n="03" title="Your current property" lead="You do not have to sell first." />
            <p className="lead">
              Step 04 compares six options for your Swiss property. Keeping, renting, refinancing, renovating or densifying can be
              part of the answer just as much as selling.
            </p>
            <div className="pl-chips">
              {OPTIONS.map((o) => (
                <Link key={o.href} href={o.href} className="pl-chip">
                  {o.label} →
                </Link>
              ))}
            </div>
            <div className="hero-actions">
              <Link href={PILLAR_ROUTES.propertyOptions} className="btn btn-solid btn-lg">
                Compare my property options
              </Link>
            </div>
          </div>
          <div className="pl-split-media" data-motion>
            <Image src="/images/services/02-current-country-keep.jpg" alt="A Swiss house kept as a base for the future" fill sizes="(max-width: 900px) 100vw, 45vw" />
          </div>
        </div>
      </section>

      <section className="section pl-tight" id="one-file">
        <div className="container">
          <SectionHead n="04" title="One file" lead="Three pillars contribute. One person keeps it moving." />
          <ul className="pl-filegrid">
            {PILLARS.map((p) => (
              <li key={p.slug} className={`pl-tone-${p.tone}`}>
                <Image src={p.icon} alt="" width={120} height={100} />
                <div>
                  <Image className="pl-card-logo" src={p.logo.src} alt={`2Morrow ${p.name.toLowerCase()}`} width={p.logo.w} height={p.logo.h} style={{ aspectRatio: `${p.logo.w} / ${p.logo.h}` }} />
                  <h3>
                    <Link href={p.href}>{p.name}</Link>
                  </h3>
                  <p>{FILE_ROLE[p.slug]}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="pl-note">The lines between people in your file stand for exchanges and responsibilities, not money flows.</p>
        </div>
      </section>

      <ValuesBand />

      <ContactBlock
        n="05"
        title="Start your journey"
        lead="Step one is a conversation about you."
        text="No property yet, no decision yet: just where you stand and where you would like to be."
        form={{
          crm: { leadCategory: "Private client", leadSource: "Website – Your journey", pillar: "All" },
          profiles: ["Individual", "Couple", "Family", "Retiree", "Investor", "Other"],
          chips: ["Understand my options", "My Swiss property", "Choose a destination", "Buy abroad", "Relocate", "Meet an Angel"],
          submitLabel: "Book my first conversation",
          confirmTitle: "Thank you. Your journey has begun.",
          confirmText: "We have received your request. A 2Morrow advisor will contact you within two working days to plan a first conversation.",
        }}
      />
      <StickyCta label="Start my journey" />
    </div>
  );
}

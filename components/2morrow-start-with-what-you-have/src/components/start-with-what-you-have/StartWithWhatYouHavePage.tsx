import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/options/ContactForm";
import { RelatedOptions } from "@/components/options/RelatedOptions";
import { SectionHead } from "@/components/options/SectionHead";
import { StickyCta } from "@/components/options/StickyCta";
import { TopicNav } from "@/components/topics/TopicNav";
import { OPTION_LINKS, PROPERTY_OPTIONS } from "@/data/propertyOptions";
import { TOPICS } from "@/data/topics";

const POSITION = [
  { title: "Your property", items: ["Type, size and location", "Condition and energy performance", "Indicative market value", "Building rights and potential"] },
  { title: "Ownership and timing", items: ["How long you have owned it", "Who owns it and who uses it", "Mortgage renewal dates", "When your plans may change"] },
  { title: "Your financial position", items: ["Outstanding mortgage", "Income today and after retirement", "Costs of the property", "Tax situation and residency"] },
  { title: "Your future project", items: ["Where you would like to live", "What you would like to finance", "Whether a return is possible", "What matters most to you and your family"] },
];

const STEPS = [
  ["Tell us about your situation", "Your property, your plans and what matters most to you, in a confidential conversation."],
  ["Establish the starting point", "Value, financing, costs and potential: a realistic picture of what you have."],
  ["Compare realistic scenarios", "Sell, keep, rent, renovate, develop or refinance, side by side with your figures."],
  ["Coordinate the right expertise", "Notaries, tax advisers, lenders, architects and partners abroad, when you need them."],
  ["Decide at your own pace", "No pressure and no mandate at any cost: the decision stays yours."],
] as const;

const FAQ = [
  ["Do I need to have decided anything before contacting 2Morrow?", "No. Most owners come to us with a question, not a decision. We help you understand the roles your property could play before you choose."],
  ["Can one property play several roles?", "Yes. A property can be rented now and sold later, refinanced to fund a purchase abroad, or renovated before a decision. Many good strategies combine options."],
  ["Is this only for owners in Switzerland?", "Our expertise starts in Switzerland, but we help owners connect their property here with projects in other countries, and owners abroad think through their next step."],
  ["What does the review cost?", "The first conversation is free and without obligation. We then tell you clearly what further support would involve."],
  ["Will my information stay confidential?", "Yes. Your personal and property information is handled in line with our privacy policy and applicable data protection rules."],
] as const;

const GOALS = [
  "Understand the roles my property could play",
  "Release capital",
  "Generate income",
  "Keep a secure base",
  "Explore my property's potential",
  "Gain financial flexibility",
  "Discuss my options with an expert",
];

export function StartWithWhatYouHavePage() {
  return (
    <div className="opt-page opt-brand topic-page start-page">
      {/* ---------- 01 Hero ---------- */}
      <section className="opt-hero" id="start">
        <div className="container opt-hero-in">
          <div className="opt-hero-copy">
            <p className="eyebrow">
              <span className="opt-n">01</span> Start with what you already have
            </p>
            <h1>
              Your property is more <em>than a value on paper.</em>
            </h1>
            <p className="opt-hero-strong">
              A home, apartment, investment property or plot of land can play several roles in your next chapter.
            </p>
            <div className="opt-hero-text">
              <p>
                It may become available capital for a purchase abroad. It may provide rental income. It may remain your base.
                It may hold renovation, development or densification potential. In some situations, refinancing may also
                create greater financial flexibility.
              </p>
              <p>
                Before you look at what to buy, where to live or what to sell, it is worth understanding what the asset you
                already own can do for you.
              </p>
            </div>
            <div className="hero-actions">
              <a href="#roles" className="btn btn-solid btn-lg">
                Explore the five roles
              </a>
              <a href="#contact" className="btn btn-outline btn-lg">
                Request a property review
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
              src="/images/services/02-current-country-keep.jpg"
              alt="A family house with a terrace overlooking a lake and the mountains"
              fill
              priority
              sizes="(max-width: 1000px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* ---------- 02 The real question ---------- */}
      <section className="section section-tint" id="question">
        <div className="container">
          <SectionHead n="02" title="The first question" lead="Change the question, and the answers change too." />
          <div className="start-questions">
            <div className="start-q start-q-old">
              <span>The first question is not simply</span>
              <p>“How much is my property worth?”</p>
            </div>
            <div className="start-q start-q-new">
              <span>It is</span>
              <p>“What role should this property play in my future?”</p>
            </div>
          </div>
          <p className="lead opt-lead start-q-text">
            The value of your property matters, but on its own it does not tell you what to do. Your plans, your timing, your
            family and your financial situation decide which role makes sense: capital, income, security, potential or
            flexibility, or a combination of them.
          </p>
        </div>
      </section>

      {/* ---------- 03 Five roles ---------- */}
      <section className="section" id="roles">
        <div className="container">
          <SectionHead n="03" title="Five roles your property can play" lead="Explore each role and the property options that support it." />
          <TopicNav />
        </div>
      </section>

      {/* ---------- 04 Roles and options ---------- */}
      <section className="section section-tint" id="map">
        <div className="container">
          <SectionHead n="04" title="From role to strategy" lead="Each role is reached through one or more property options." />
          <ul className="start-map">
            {TOPICS.map((t) => (
              <li key={t.slug} id={`role-${t.slug}`}>
                <Link href={t.href} className="start-map-topic">
                  <span className="topic-card-n">{t.n}</span>
                  <strong>{t.title}</strong>
                </Link>
                <p>{t.question}</p>
                <div className="start-map-options">
                  {t.options.map((s) => {
                    const o = PROPERTY_OPTIONS.find((p) => p.slug === s)!;
                    return (
                      <Link key={s} href={o.href} className="start-pill">
                        {o.title}
                      </Link>
                    );
                  })}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 05 Starting point ---------- */}
      <section className="section" id="position">
        <div className="container">
          <SectionHead n="05" title="Understand your starting point" lead="A realistic view of what you have today." />
          <p className="lead opt-lead">
            Every good decision starts from an honest picture. These are the elements we look at together.
          </p>
          <div className="start-position">
            {POSITION.map((g) => (
              <article key={g.title}>
                <h3>{g.title}</h3>
                <ul>
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 06 How 2Morrow supports you ---------- */}
      <section className="section section-tint" id="support">
        <div className="container topic-support">
          <div>
            <SectionHead n="06" title="How 2Morrow can support you" lead="A property and asset review, step by step." />
            <p className="lead">
              We combine real estate expertise, digital tools and personal guidance to help you see clearly before you
              choose.
            </p>
            <p className="topic-support-line">
              2Morrow can support you in understanding the role your property should play in your future, and in every step
              that follows: selling, keeping, renting, renovating, developing or refinancing.
            </p>
            <div className="hero-actions" style={{ marginTop: 24 }}>
              <a href="#contact" className="btn btn-solid btn-lg">
                Request my property review
              </a>
            </div>
          </div>
          <ol className="topic-support-list">
            {STEPS.map(([h, d], i) => (
              <li key={h}>
                <span className="opt-point-n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{h}</h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- 07 Bridge ---------- */}
      <section className="section" id="next-chapter">
        <div className="container opt-more">
          <div className="opt-more-media">
            <Image src="/images/services/12-abroad-country-relocation-new-life.jpg" alt="" fill sizes="(max-width: 1000px) 100vw, 50vw" />
          </div>
          <div className="opt-more-copy">
            <SectionHead n="07" title="Your property today. Your life tomorrow." lead="Connect what you own with where you want to go." />
            <div className="opt-prose">
              <p>
                For many owners, the property is the starting point of a larger project: a home by the sea, a retirement in a
                gentler climate, an investment elsewhere or a new way of living.
              </p>
              <p>
                We help you link the role of your current property with the preparation of your future destination, so both
                sides of the project move forward together.
              </p>
              <p className="opt-tagline">One property. New possibilities. A world of opportunities.</p>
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

      {/* ---------- 08 FAQ ---------- */}
      <section className="section section-tint" id="faq">
        <div className="container opt-narrow">
          <SectionHead n="08" title="Frequently asked questions" />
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

      {/* ---------- 09 Contact ---------- */}
      <section className="section" id="contact">
        <div className="container opt-contact">
          <div className="opt-contact-intro">
            <SectionHead n="09" title="Request my property review" lead="Every new chapter begins with a conversation." />
            <p className="lead">
              Tell us about your property and your plans. We will help you understand the role it could play and the options
              that fit your future.
            </p>
            <ul className="opt-promises">
              <li>No obligation</li>
              <li>Confidential</li>
              <li>Personalised</li>
            </ul>
          </div>
          <ContactForm
            crm={{ leadCategory: "Property Owner", leadSource: "Website – Real Estate – Start with what you already have", propertyStrategy: "Property review" }}
            goals={GOALS}
            timingLabel="When would you like to move forward?"
            timing={["Exploring my options", "Within 6 months", "Within 12 months", "In 1 to 2 years", "Not decided yet"]}
            submitLabel="Request my property review"
            confirmTitle="Thank you. Your next chapter starts here."
            confirmText="We have received your request. A 2Morrow advisor will contact you within two working days to discuss your property and the role it could play in your future."
          />
        </div>
      </section>

      {/* ---------- 10 Six options ---------- */}
      <section className="section section-tint" id="options">
        <div className="container">
          <SectionHead n="10" title="The six property options" lead="Compare the strategies before choosing a direction." />
          <RelatedOptions />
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

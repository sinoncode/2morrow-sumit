import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/options/ContactForm";
import { RelatedOptions } from "@/components/options/RelatedOptions";
import { SectionHead } from "@/components/options/SectionHead";
import { StickyCta } from "@/components/options/StickyCta";
import { OPTION_LINKS, type OptionSlug } from "@/data/propertyOptions";
import { HUB_HREF, TOPICS, type TopicSlug } from "@/data/topics";
import { TopicNav } from "./TopicNav";
import { TopicRoutes } from "./TopicRoutes";

/** Content of one topic page (Capital, Income, Security, Potential, Flexibility). */
export type TopicContent = {
  slug: TopicSlug;
  heroTitle: React.ReactNode;
  heroStrong: string;
  heroText: string[];
  heroAlt: string;
  ctaLabel: string; // main call to action, also the form's submit button
  gainsLead: string;
  gainsIntro: string;
  gains: { title: string; text: string }[];
  routesLead: string;
  routesIntro: string;
  routes: { option: OptionSlug; text: string }[];
  questionsLead: string;
  questions: [string, string][];
  supportLead: string;
  supportIntro: string;
  support: [string, string][];
  supportLine: string; // "2Morrow can support you with..."
  bridgeImage: string;
  bridgeTitle: string;
  bridgeLead: string;
  bridgeText: string[];
  bridgeTagline: string;
  faq: [string, string][];
  goals: string[];
  formLead: string;
  formText: string;
  confirmText: string;
};

export function TopicPage({ c }: { c: TopicContent }) {
  const t = TOPICS.find((x) => x.slug === c.slug)!;
  return (
    <main className={`opt-page opt-brand topic-page ${c.slug}-page`}>
      {/* ---------- 01 Hero ---------- */}
      <section className="opt-hero" id={c.slug}>
        <div className="container opt-hero-in">
          <div className="opt-hero-copy">
            <p className="eyebrow">
              <span className="opt-n">{t.n}</span> Start with what you already have · {t.title}
            </p>
            <h1>{c.heroTitle}</h1>
            <p className="opt-hero-strong">{c.heroStrong}</p>
            <div className="opt-hero-text">
              {c.heroText.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-solid btn-lg">
                {c.ctaLabel}
              </a>
              <Link href={t.tool.href} className="btn btn-outline btn-lg">
                {t.tool.label}
              </Link>
            </div>
            <ul className="opt-promises">
              <li>No obligation</li>
              <li>Confidential</li>
              <li>Personalised</li>
            </ul>
          </div>
          <div className="opt-hero-media">
            <Image src={t.image} alt={c.heroAlt} fill priority sizes="(max-width: 1000px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      {/* ---------- 02 What it can make possible ---------- */}
      <section className="section section-tint" id="possible">
        <div className="container">
          <SectionHead n="02" title="What it can make possible" lead={c.gainsLead} />
          <p className="lead opt-lead">{c.gainsIntro}</p>
          <div className="opt-tiles topic-gains">
            {c.gains.map((g, i) => (
              <article key={g.title}>
                <span className="opt-tile-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{g.title}</h3>
                <p className="opt-tile-sub">{g.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 03 Routes ---------- */}
      <section className="section" id="routes">
        <div className="container">
          <SectionHead n="03" title="The routes that can lead there" lead={c.routesLead} />
          <p className="lead opt-lead">{c.routesIntro}</p>
          <TopicRoutes routes={c.routes} />
        </div>
      </section>

      {/* ---------- 04 Questions ---------- */}
      <section className="section section-tint" id="questions">
        <div className="container">
          <SectionHead n="04" title="Questions to answer first" lead={c.questionsLead} />
          <ol className="opt-points">
            {c.questions.map(([q, d], i) => (
              <li key={q}>
                <span className="opt-point-n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{q}</h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="topic-tool">
            <Link href={t.tool.href} className="btn btn-outline btn-lg">
              {t.tool.label}
            </Link>
            <small>Interactive calculator, illustrative only.</small>
          </div>
        </div>
      </section>

      {/* ---------- 05 2Morrow support ---------- */}
      <section className="section" id="support">
        <div className="container topic-support">
          <div>
            <SectionHead n="05" title="How 2Morrow can support you" lead={c.supportLead} />
            <p className="lead">{c.supportIntro}</p>
            <p className="topic-support-line">{c.supportLine}</p>
            <div className="hero-actions" style={{ marginTop: 24 }}>
              <a href="#contact" className="btn btn-solid btn-lg">
                {c.ctaLabel}
              </a>
            </div>
          </div>
          <ol className="topic-support-list">
            {c.support.map(([h, d], i) => (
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

      {/* ---------- 06 Bridge to the next chapter ---------- */}
      <section className="section section-tint" id="next-chapter">
        <div className="container opt-more">
          <div className="opt-more-media">
            <Image src={c.bridgeImage} alt="" fill sizes="(max-width: 1000px) 100vw, 50vw" />
          </div>
          <div className="opt-more-copy">
            <SectionHead n="06" title={c.bridgeTitle} lead={c.bridgeLead} />
            <div className="opt-prose">
              {c.bridgeText.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <p className="opt-tagline">{c.bridgeTagline}</p>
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

      {/* ---------- 07 The five roles ---------- */}
      <section className="section" id="roles">
        <div className="container">
          <SectionHead n="07" title="Start with what you already have" lead="Five roles your property can play. Explore the others." />
          <TopicNav current={c.slug} />
          <p className="topic-back">
            <Link href={HUB_HREF}>← Back to “What role should this property play in my future?”</Link>
          </p>
        </div>
      </section>

      {/* ---------- 08 FAQ ---------- */}
      <section className="section section-tint" id="faq">
        <div className="container opt-narrow">
          <SectionHead n="08" title="Frequently asked questions" />
          <div className="faq">
            {c.faq.map(([q, a]) => (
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
            <SectionHead n="09" title={c.ctaLabel} lead={c.formLead} />
            <p className="lead">{c.formText}</p>
            <ul className="opt-promises">
              <li>No obligation</li>
              <li>Confidential</li>
              <li>Personalised</li>
            </ul>
          </div>
          <ContactForm
            crm={{ leadCategory: "Property Owner", leadSource: `Website – Real Estate – ${t.title}`, propertyStrategy: t.title }}
            goals={c.goals}
            timingLabel="When would you like to move forward?"
            timing={["Exploring my options", "Within 6 months", "Within 12 months", "In 1 to 2 years", "Not decided yet"]}
            submitLabel={c.ctaLabel}
            confirmTitle="Thank you. We will be in touch."
            confirmText={c.confirmText}
          />
        </div>
      </section>

      {/* ---------- 10 The six options ---------- */}
      <section className="section section-tint" id="options">
        <div className="container">
          <SectionHead n="10" title="The six property options" lead="Every role starts with one of these strategies." />
          <RelatedOptions />
          <div className="opt-center">
            <Link href={OPTION_LINKS.compareOptions} className="btn btn-solid btn-lg">
              Compare your property options →
            </Link>
          </div>
        </div>
      </section>

      <StickyCta label="Request a consultation" />
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import { RelatedOptions } from "@/components/options/RelatedOptions";
import { SectionHead } from "@/components/options/SectionHead";
import { StickyCta } from "@/components/options/StickyCta";
import { ContactForm } from "@/components/options/ContactForm";
import { OPTION_LINKS } from "@/data/propertyOptions";
import { RefinanceCalculator } from "./RefinanceCalculator";
import { RefinanceIcon, type RefinanceIconName } from "./RefinanceIcons";

const AIMS: { icon: RefinanceIconName; title: string; text: string }[] = [
  { icon: "restructure", title: "Restructure your debt", text: "Combine, split or reorganise your mortgage tranches to match your plans and your risk tolerance." },
  { icon: "release", title: "Release equity", text: "Free part of the value built up in your property without selling it, where the lender allows it." },
  { icon: "adapt", title: "Adapt to a new stage of life", text: "Retirement, a move abroad or a change of income: the financing should follow your situation." },
  { icon: "rate", title: "Manage interest rate exposure", text: "Choose between fixed and variable rates, and plan the renewal dates with care." },
];

const USES = [
  { title: "Fund a purchase abroad", text: "Use part of your equity as a down payment for a home in your future destination, while keeping your Swiss property." },
  { title: "Finance a renovation", text: "Invest in energy performance or comfort, and support the value of the property.", link: { href: "/real-estate/renovate", label: "Renovate" } },
  { title: "Prepare retirement", text: "Bring the mortgage to a level your future pension income can carry, before the bank asks you to." },
  { title: "Support your family", text: "Help children with their own project or organise a succession, with a clear view of the risks." },
];

const POINTS = [
  ["Current mortgage structure", "Your tranches, their type (fixed, SARON), amounts, rates and the lender's conditions."],
  ["Renewal and termination dates", "When each tranche expires, and what an early exit would cost in prepayment penalties."],
  ["Indicative property value", "The value the lender will use, which can differ from the market price."],
  ["Available equity", "The gap between the mortgage the property can carry and the mortgage you have today."],
  ["Affordability", "Whether your income, today and after retirement or a move, passes the lender's test."],
  ["Interest rate exposure", "How a rate increase at renewal would affect your budget, and how to spread the risk."],
  ["Planned financing for a new stage of life", "Retirement, relocation, a second property: what the financing needs to make possible."],
  ["Lender requirements", "Residency, currency of income, collateral and amortisation rules that each lender applies."],
] as const;

const STEPS = [
  ["Listen", "What you want the financing to make possible, now and in the coming years."],
  ["Review", "Your current mortgage, its dates and conditions, and the indicative value of the property."],
  ["Test", "Available equity and affordability are tested against the usual lender criteria."],
  ["Compare", "Refinancing set against selling, keeping as is or renting out: the figures side by side."],
  ["Coordinate", "We connect you with mortgage specialists and lenders suited to your situation."],
] as const;

const FAQ = [
  ["Can I take money out of my property without selling it?", "Often, yes, if the property value and your income allow it. In Switzerland, a home you live in can usually be financed up to 80% of its value, provided the affordability test is met."],
  ["Does refinancing work if I move abroad?", "It can, but conditions often change: some lenders lower the maximum loan-to-value, ask for more amortisation or prefer income in Swiss francs. It is best to discuss this before you leave."],
  ["What happens to my mortgage at retirement?", "Lenders test affordability again on your pension income. Many owners reduce their mortgage before retiring so they are not forced to do so later."],
  ["Can I change lender before my fixed rate ends?", "Yes, but leaving a fixed-rate mortgage early usually means paying a prepayment penalty. Renewal dates are therefore part of the strategy."],
  ["How does the end of the imputed rental value affect my mortgage?", "From 1 January 2029, interest on the home you live in will no longer be tax deductible, and the imputed rental value will no longer be taxed. The net effect depends on your situation and may change how much debt you want to keep."],
  ["Is refinancing better than selling?", "It depends on your plans. Refinancing keeps the property and adds debt; selling releases the capital but ends ownership. We compare both with you."],
] as const;

const REFINANCE_GOALS = [
  "Understand my available equity",
  "Release capital for a new project",
  "Finance a property abroad",
  "Prepare my retirement",
  "Review my mortgage renewal",
  "Compare refinancing and selling",
  "Discuss my options with an expert",
];

export function RefinancePage() {
  return (
    <div className="opt-page opt-brand refinance-page">
      {/* ---------- 01 Hero ---------- */}
      <section className="opt-hero" id="refinance">
        <div className="container opt-hero-in">
          <div className="opt-hero-copy">
            <p className="eyebrow">
              <span className="opt-n">01</span> Option 06 · Refinance
            </p>
            <h1>
              Consider whether your property <em>can create financial flexibility.</em>
            </h1>
            <p className="opt-hero-strong">Keep your property and put part of its value to work.</p>
            <div className="opt-hero-text">
              <p>
                Over the years, your property may have built up equity. Refinancing can help restructure your mortgage,
                release part of that value or adapt the financing to retirement, a move abroad or a new project.
              </p>
              <p>
                It is never automatic. The property value, your income, your residency and the lender&apos;s criteria all
                count. We help you see what is realistic before you speak to a bank.
              </p>
            </div>
            <div className="hero-actions">
              <a href="#equity" className="btn btn-solid btn-lg">
                Explore the refinance option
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
              src="/images/services/06-current-country-refinance.jpg"
              alt="Financing documents and house keys on a table"
              fill
              priority
              sizes="(max-width: 1000px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* ---------- 02 What refinancing can do ---------- */}
      <section className="section section-tint" id="why-refinance">
        <div className="container">
          <SectionHead n="02" title="What refinancing can do" lead="Your financing should follow your life, not the other way round." />
          <p className="lead opt-lead">
            A mortgage set up years ago may no longer fit your plans. Reviewing it can open options you did not know you had.
          </p>
          <ul className="opt-cards">
            {AIMS.map((b) => (
              <li key={b.title}>
                <span className="opt-icon" aria-hidden="true">
                  <RefinanceIcon name={b.icon} />
                </span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 03 Not automatic ---------- */}
      <section className="section" id="conditions">
        <div className="container opt-narrow">
          <SectionHead n="03" title="Not automatically available" lead="Four things every lender looks at." />
          <div className="opt-prose">
            <p>
              <strong>The value.</strong> The lender sets its own value for the property, which can be lower than the market
              price. In Switzerland, a home you live in is usually financed up to 80% of that value.
            </p>
            <p>
              <strong>Your income.</strong> Interest at an imputed rate of 5%, running costs and amortisation should not
              exceed a third of your gross income, including after retirement.
            </p>
            <p>
              <strong>Your residency.</strong> Living abroad or earning in another currency can change the conditions, or the
              lenders willing to finance you.
            </p>
            <p>
              <strong>Your overall situation.</strong> Other debts, assets, pension savings and family plans complete the
              picture.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- 04 Calculator ---------- */}
      <section className="section section-tint" id="equity">
        <div className="container opt-calc-wrap">
          <SectionHead n="04" title="How much equity could you access?" lead="A first estimate based on the usual Swiss lending rules." />
          <p className="lead opt-lead">
            Enter your property value, mortgage and income to see the equity that may be available, the new mortgage and
            whether it passes the lender&apos;s affordability test.
          </p>
          <RefinanceCalculator />
        </div>
      </section>

      {/* ---------- 05 Points to review ---------- */}
      <section className="section" id="review">
        <div className="container">
          <SectionHead n="05" title="Points to review" lead="Eight questions before you speak to a lender." />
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
            <a href="#contact" className="btn btn-solid btn-lg">
              Explore the refinance option
            </a>
          </div>
          <p className="opt-fineprint">
            Illustrative review only. Final suitability depends on your property and the professional advice required.
          </p>
        </div>
      </section>

      {/* ---------- 06 Uses ---------- */}
      <section className="section section-tint" id="uses">
        <div className="container">
          <SectionHead n="06" title="What the released capital can fund" lead="Flexibility with a purpose." />
          <div className="opt-tiles rf-uses">
            {USES.map((w, i) => (
              <article key={w.title}>
                <span className="opt-tile-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{w.title}</h3>
                <p className="opt-tile-sub">{w.text}</p>
                {w.link && (
                  <Link href={w.link.href} className="rf-use-link">
                    See {w.link.label} →
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 07 Approach ---------- */}
      <section className="section" id="approach">
        <div className="container">
          <SectionHead n="07" title="Our approach to your refinancing" lead="A clear view before the bank's answer." />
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
            <Image src="/images/services/11-abroad-country-buy-rent-safely.jpg" alt="" fill sizes="(max-width: 1000px) 100vw, 50vw" />
          </div>
          <div className="opt-more-copy">
            <SectionHead n="08" title="Keep your home. Open a new door." lead="Your equity can be the first step towards your next destination." />
            <div className="opt-prose">
              <p>
                Some owners use part of their equity to buy abroad while keeping their Swiss property, as a base, a future
                income or a safety net.
              </p>
              <p>We help you weigh this against selling, and find the destination and property that fit your plans.</p>
              <p className="opt-tagline">One property. Two horizons.</p>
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
          <SectionHead n="09" title="Why talk to 2Morrow?" lead="Property first, financing second." />
          <div className="opt-pillars">
            <article>
              <h3>A realistic value</h3>
              <p>We know your market, so the starting point of every financing discussion is grounded.</p>
            </article>
            <article>
              <h3>All options on the table</h3>
              <p>Refinancing is compared with selling, keeping and renting, so debt is a choice and not a reflex.</p>
            </article>
            <article>
              <h3>Specialists at your side</h3>
              <p>We work with mortgage advisers and lenders used to owners in transition, in Switzerland and abroad.</p>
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
            <SectionHead n="11" title="Explore the refinance option" lead="Let's see what your property could make possible." />
            <p className="lead">
              Tell us about your property, your mortgage and your plans. We will give you a first view of your options and
              connect you with the right specialists.
            </p>
            <ul className="opt-promises">
              <li>No obligation</li>
              <li>Confidential</li>
              <li>Personalised</li>
            </ul>
          </div>
          <ContactForm
            crm={{ leadCategory: "Property Owner", leadSource: "Website – Real Estate – Refinance", propertyStrategy: "Refinance" }}
            goals={REFINANCE_GOALS}
            timingLabel="When does your current mortgage expire?"
            timing={["Not sure", "Within 6 months", "Within 12 months", "In 1 to 3 years", "In more than 3 years"]}
            submitLabel="Explore the refinance option"
            confirmTitle="Thank you. We will review your refinance option."
            confirmText="We have received your request. A 2Morrow advisor will contact you within two working days to discuss your property, your financing and your plans."
          />
        </div>
      </section>

      {/* ---------- 12 Other options ---------- */}
      <section className="section section-tint" id="options">
        <div className="container">
          <SectionHead n="12" title="Other strategies for your property" lead="Refinancing is one option. Compare it with the others." />
          <RelatedOptions current="refinance" exclude />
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

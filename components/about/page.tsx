"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Globe2,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  ChevronLeft,
  ChevronRight,
  Quote,
  CheckCircle2,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import Link from "next/link";

/* -------------------------------------------------------------------------- */
/* Content                                                                    */
/* -------------------------------------------------------------------------- */

const values = [
  {
    number: "01",
    title: "People first",
    description:
      "Every life project is personal. We take the time to understand the people, priorities and aspirations behind each decision.",
    icon: HeartHandshake,
  },
  {
    number: "02",
    title: "Local knowledge",
    description:
      "Understanding a destination goes beyond knowing its property market. Local insight helps reveal what everyday life can really look like.",
    icon: Globe2,
  },
  {
    number: "03",
    title: "Trust and transparency",
    description:
      "Clear communication, honest guidance and realistic expectations are at the heart of every relationship we build.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "A thoughtful approach",
    description:
      "We help you explore your possibilities carefully, understand the questions that matter and move forward at your own pace.",
    icon: Lightbulb,
  },
];

const journey = [
  {
    number: "01",
    title: "Understand your project",
    description:
      "We start by listening to your goals, circumstances, questions and expectations.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Explore the possibilities",
    description:
      "Discover destinations, compare options and understand what each place could offer.",
    icon: Globe2,
  },
  {
    number: "03",
    title: "Connect with local expertise",
    description:
      "Get access to relevant local knowledge and professionals as your project develops.",
    icon: Users,
  },
  {
    number: "04",
    title: "Move forward with confidence",
    description:
      "Make informed decisions with a clearer understanding of your next steps.",
    icon: CheckCircle2,
  },
];

/*
 * IMPORTANT:
 * These are illustrative examples for the layout only.
 * Replace them with real, approved client testimonials before publishing.
 */
const testimonials = [
  {
    quote:
      "The process helped us understand the practical side of relocating and gave us a clearer picture of what to consider before making our decision.",
    name: "Client testimonial",
    location: "Destination to be confirmed",
    initials: "CT",
  },
  {
    quote:
      "Having access to local insight made it easier to explore our options. We appreciated having a clearer direction throughout the process.",
    name: "Client testimonial",
    location: "Destination to be confirmed",
    initials: "CT",
  },
  {
    quote:
      "We wanted to understand what everyday life could look like before taking the next step. The guidance helped us ask the right questions.",
    name: "Client testimonial",
    location: "Destination to be confirmed",
    initials: "CT",
  },
];

/* -------------------------------------------------------------------------- */
/* Animation                                                                  */
/* -------------------------------------------------------------------------- */

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 28,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`text-[11px] font-bold uppercase tracking-[0.24em] sm:text-xs ${
        light ? "text-emerald-300" : "text-[#2780c3]"
      }`}
    >
      {children}
    </p>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  center = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>

      <h2
        className={`mt-4 text-3xl font-semibold leading-[1.12] tracking-[-0.04em] sm:text-4xl lg:text-[46px] ${
          light ? "text-white" : "text-[#102b46]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 text-[15px] leading-7 sm:text-base sm:leading-8 ${
            light ? "text-white/70" : "text-slate-500"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Hero                                                                       */
/* -------------------------------------------------------------------------- */

function AboutHero() {
  return (
    <section className="relative isolate min-h-[620px] overflow-hidden bg-[#062b49] sm:min-h-[680px]">
      {/* Replace this image with your own local hero image. */}
      <div className="absolute inset-0 -z-20">
        <img
          src="/images/about/about-hero.jpg"
          alt="A beautiful destination representing new possibilities"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#052844]/95 via-[#052844]/75 to-[#052844]/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#052844]/55 via-transparent to-[#052844]/10" />

      <div className="mx-auto flex min-h-[620px] max-w-7xl items-center px-5 py-20 sm:min-h-[680px] sm:px-8 lg:px-10">
        <div className="max-w-[760px]">
          <Reveal>
            <Eyebrow light>Discover 2morrow</Eyebrow>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mt-5 text-[42px] font-semibold leading-[1.06] tracking-[-0.05em] text-white sm:text-6xl lg:text-[72px]">
              A new place.
              <br />
              A new perspective.
              <br />
              <span className="text-emerald-300">Your next chapter.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-7 max-w-[570px] text-base leading-8 text-white/80 sm:text-lg">
              Every new beginning starts with a possibility. At 2morrow, we
              help you explore destinations, understand local life and find
              the guidance you need to make your next move with confidence.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/life-project"
                className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#00c99a] px-7 py-3 text-sm font-semibold text-[#062b49] shadow-[0_12px_35px_rgba(0,201,154,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#25dfb2]"
              >
                Start your life project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <a
                href="#our-story"
                className="inline-flex min-h-12 items-center rounded-full border border-white/40 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
              >
                Discover our story
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/20 pt-6">
              <span className="flex items-center gap-2 text-sm text-white/75">
                <Globe2 className="h-4 w-4 text-emerald-300" />
                Local destination insight
              </span>
              <span className="flex items-center gap-2 text-sm text-white/75">
                <HeartHandshake className="h-4 w-4 text-emerald-300" />
                Personal guidance
              </span>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 right-0 hidden select-none overflow-hidden opacity-[0.08] lg:block">
        <span className="text-[210px] font-bold leading-none tracking-[-0.09em] text-white">
          2morrow
        </span>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Who we are                                                                 */
/* -------------------------------------------------------------------------- */

function OurStory() {
  return (
    <section
      id="our-story"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <Reveal className="relative">
          <div className="relative">
            <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-[#b5ffe1]/60 blur-3xl" />

            <div className="relative overflow-hidden rounded-[28px] shadow-[0_30px_70px_rgba(10,40,70,0.16)]">
              <img
                src="/images/about/our-story.jpg"
                alt="A welcoming destination and lifestyle"
                className="aspect-[4/4.2] w-full object-cover transition-transform duration-1000 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#062b49]/55 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                  The 2morrow approach
                </p>
                <p className="mt-2 max-w-sm text-xl font-semibold leading-snug text-white sm:text-2xl">
                  More than finding a place. Understanding a way of life.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-7 -right-3 hidden rounded-2xl border border-white/70 bg-white/90 p-5 shadow-[0_15px_45px_rgba(10,40,70,0.12)] backdrop-blur-xl sm:block md:-right-7">
              <Sparkles className="h-6 w-6 text-[#2780c3]" />
              <p className="mt-2 text-sm font-semibold text-[#102b46]">
                Your next chapter
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Starts with a conversation.
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <SectionHeading
              eyebrow="Who we are"
              title={
                <>
                  Helping you see
                  <span className="text-[#2780c3]"> beyond the move.</span>
                </>
              }
            />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-7 text-[16px] leading-8 text-slate-600">
              Moving to another country is about much more than choosing a
              property. It is about discovering a new environment, understanding
              everyday life, navigating unfamiliar decisions and finding a
              place where you can feel at home.
            </p>

            <p className="mt-5 text-[16px] leading-8 text-slate-600">
              2morrow brings destination insight and practical guidance
              together to help people explore their next chapter. We believe
              that informed decisions begin with the right questions, reliable
              local knowledge and a clear understanding of what matters to you.
            </p>

            <p className="mt-5 text-[16px] leading-8 text-slate-600">
              Whether you are at the beginning of an idea or already planning
              your move, our aim is to help you approach the journey with
              greater clarity.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <Link
              href="/life-project"
              className="group mt-8 inline-flex items-center gap-3 border-b border-[#2780c3]/40 pb-2 text-sm font-semibold text-[#17669f] transition-colors hover:border-[#00bd91] hover:text-[#009c78]"
            >
              Explore your life project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Vision and mission                                                         */
/* -------------------------------------------------------------------------- */

function VisionMission() {
  return (
    <section className="relative overflow-hidden bg-[#f3f8fc] py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#b5ffe1]/40 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-sky-200/40 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            center
            eyebrow="What drives us"
            title={
              <>
                A clear purpose.
                <br className="hidden sm:block" />
                <span className="text-[#2780c3]"> A meaningful direction.</span>
              </>
            }
            description="Our vision and mission shape how we think, how we work and how we support people throughout their journey."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <Reveal>
            <article className="group relative h-full overflow-hidden rounded-[28px] bg-[#082d4d] p-8 shadow-[0_25px_60px_rgba(8,45,77,0.15)] transition-transform duration-500 hover:-translate-y-2 sm:p-10 lg:p-12">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-125" />
              <div className="absolute -right-6 -top-6 h-40 w-40 rounded-full border border-white/10" />

              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-emerald-300 backdrop-blur">
                  <Compass className="h-7 w-7" />
                </span>

                <p className="mt-9 text-xs font-bold uppercase tracking-[0.22em] text-emerald-300">
                  Our vision
                </p>

                <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-4xl">
                  A world where every move feels like a step towards belonging.
                </h3>

                <p className="mt-6 max-w-lg text-[15px] leading-8 text-white/70 sm:text-base">
                  We envision a world where people can explore new destinations
                  with confidence, understand the life waiting for them and
                  feel connected to the places they may one day call home.
                </p>

                <div className="mt-9 flex items-center gap-3 text-sm font-semibold text-emerald-300">
                  <span className="h-px w-9 bg-emerald-300" />
                  The future we believe in
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.15}>
            <article className="group relative h-full overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-8 shadow-[0_25px_60px_rgba(10,40,70,0.07)] transition-transform duration-500 hover:-translate-y-2 sm:p-10 lg:p-12">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#b5ffe1]/35 blur-3xl transition-transform duration-700 group-hover:scale-125" />

              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e7f5fc] text-[#2780c3]">
                  <Target className="h-7 w-7" />
                </span>

                <p className="mt-9 text-xs font-bold uppercase tracking-[0.22em] text-[#2780c3]">
                  Our mission
                </p>

                <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#102b46] sm:text-4xl">
                  Making the journey to a new life clearer and more connected.
                </h3>

                <p className="mt-6 max-w-lg text-[15px] leading-8 text-slate-500 sm:text-base">
                  We bring together destination knowledge, practical
                  information and relevant local expertise, helping people
                  understand their options and take informed steps towards
                  their next chapter.
                </p>

                <div className="mt-9 flex items-center gap-3 text-sm font-semibold text-[#2780c3]">
                  <span className="h-px w-9 bg-[#2780c3]" />
                  What we work towards every day
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Our values                                                                 */
/* -------------------------------------------------------------------------- */

function OurValues() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="What matters to us"
            title={
              <>
                The values behind
                <span className="text-[#2780c3]"> every connection.</span>
              </>
            }
            description="A meaningful journey needs more than information. It needs trust, understanding and people who care about getting the details right."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <Reveal key={value.number} delay={index * 0.09}>
                <article className="group h-full rounded-[22px] border border-slate-100 bg-white p-6 shadow-[0_12px_35px_rgba(10,40,70,0.05)] transition-all duration-500 hover:-translate-y-2 hover:border-sky-100 hover:shadow-[0_25px_55px_rgba(10,40,70,0.11)] sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[0.2em] text-slate-300">
                      {value.number}
                    </span>

                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf7fc] text-[#2780c3] transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-[#2780c3] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-semibold tracking-[-0.025em] text-[#102b46]">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {value.description}
                  </p>

                  <div className="mt-7 h-[2px] w-10 rounded-full bg-[#b5ffe1] transition-all duration-500 group-hover:w-full group-hover:bg-[#2780c3]" />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* How we help                                                                */
/* -------------------------------------------------------------------------- */

function OurApproach() {
  return (
    <section className="relative overflow-hidden bg-[#082d4d] py-20 sm:py-24 lg:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(39,128,195,0.25),transparent_32%),radial-gradient(circle_at_10%_90%,rgba(0,201,154,0.12),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            center
            light
            eyebrow="Your journey with 2morrow"
            title={
              <>
                From the first idea
                <br className="hidden sm:block" /> to a clearer next step.
              </>
            }
            description="Every journey is different. Our approach helps you move through the important questions one step at a time."
          />
        </Reveal>

        <div className="relative mt-16">
          <div className="absolute left-[10%] right-[10%] top-8 hidden h-px bg-white/15 lg:block" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.number} delay={index * 0.1}>
                  <article className="relative text-center lg:px-3">
                    <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-[#0d3b60] text-emerald-300 shadow-[0_10px_35px_rgba(0,0,0,0.15)] transition-all duration-500 hover:-translate-y-2 hover:border-emerald-300/50 hover:bg-[#145078]">
                      <Icon className="h-7 w-7" />
                    </div>

                    <p className="mt-6 text-xs font-bold tracking-[0.2em] text-emerald-300">
                      STEP {item.number}
                    </p>

                    <h3 className="mt-3 text-xl font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="mx-auto mt-3 max-w-[270px] text-sm leading-7 text-white/65">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.2} className="mt-14 text-center">
          <Link
            href="/life-project"
            className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#00c99a] px-7 py-3 text-sm font-semibold text-[#062b49] transition-all duration-300 hover:-translate-y-1 hover:bg-[#25dfb2]"
          >
            Explore how it works
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Testimonials                                                               */
/* -------------------------------------------------------------------------- */

function Testimonials() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  const previous = () => {
    setActive((index) =>
      index === 0 ? testimonials.length - 1 : index - 1
    );
  };

  const next = () => {
    setActive((index) =>
      index === testimonials.length - 1 ? 0 : index + 1
    );
  };

  return (
    <section className="overflow-hidden bg-[#f4f8fb] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            center
            eyebrow="Experiences that matter"
            title={
              <>
                Every journey has
                <span className="text-[#2780c3]"> a story.</span>
              </>
            }
            description="The most meaningful measure of our work is the experience of the people we support."
          />
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-12 max-w-4xl">
          <div className="relative overflow-hidden rounded-[28px] border border-white bg-white px-6 py-10 shadow-[0_25px_70px_rgba(10,40,70,0.08)] sm:px-12 sm:py-14 lg:px-16">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#b5ffe1]/35 blur-3xl" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e8f5fb] text-[#2780c3]">
                  <Quote className="h-6 w-6" />
                </span>

                <span className="text-xs font-bold tracking-[0.18em] text-slate-300">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(testimonials.length).padStart(2, "0")}
                </span>
              </div>

              <div className="mt-9 min-h-[190px] sm:min-h-[170px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                  >
                    <blockquote className="text-[21px] font-medium leading-[1.55] tracking-[-0.025em] text-[#183651] sm:text-[27px]">
                      “{current.quote}”
                    </blockquote>

                    <div className="mt-8 flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e8f5fb] text-sm font-bold text-[#2780c3]">
                        {current.initials}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#102b46]">
                          {current.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {current.location}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-9 flex items-center justify-between border-t border-slate-100 pt-6">
                <div className="flex gap-2">
                  {testimonials.map((item, index) => (
                    <button
                      key={`${item.name}-${index}`}
                      type="button"
                      aria-label={`Show testimonial ${index + 1}`}
                      aria-pressed={active === index}
                      onClick={() => setActive(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        active === index
                          ? "w-8 bg-[#2780c3]"
                          : "w-2 bg-slate-200 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={previous}
                    aria-label="Previous testimonial"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#183651] transition-all hover:border-[#2780c3] hover:bg-[#2780c3] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next testimonial"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#183651] transition-all hover:border-[#2780c3] hover:bg-[#2780c3] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-4 text-center text-xs leading-6 text-slate-400">
            Replace the sample testimonials above with genuine client feedback
            and obtain permission before publication.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Final CTA                                                                  */
/* -------------------------------------------------------------------------- */

function AboutFinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#062b49]">
      {/* Replace with your own CTA background image. */}
      <div className="absolute inset-0 -z-20">
        <img
          src="/images/about/about-cta.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#062b49]/95 via-[#062b49]/85 to-[#062b49]/55" />

      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <Reveal>
            <Eyebrow light>Your next chapter starts here</Eyebrow>

            <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-white sm:text-4xl lg:text-[48px]">
              Ready to discover what life could look like somewhere new?
            </h2>

            <p className="mt-5 max-w-2xl text-[15px] leading-8 text-white/70 sm:text-base">
              Start exploring your possibilities with destination insight and
              practical guidance for the journey ahead.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <Link
              href="/life-project"
              className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#00c99a] px-8 py-4 text-sm font-bold text-[#062b49] shadow-[0_15px_40px_rgba(0,201,154,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#25dfb2] sm:w-auto"
            >
              Start your life project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

export default function AboutUsPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-white font-sans text-slate-900 antialiased">
      <AboutHero />
      <OurStory />
      <VisionMission />
      <OurValues />
      <OurApproach />
      <Testimonials />
      <AboutFinalCTA />
    </main>
  );
}
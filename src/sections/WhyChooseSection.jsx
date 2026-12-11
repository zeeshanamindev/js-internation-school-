import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Globe,
  HeartHandshake,
  Scale,
  ShieldCheck,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { SCHOOL_IMAGES } from "../data/schoolData";

const VALUE_CARDS = [
  {
    icon: Award,
    tag: "Academic Rigor",
    title: "Strong Core Competencies",
    desc: "Structured English-medium curriculum designed to build deep conceptual clarity, reading fluency, and analytical thinking.",
  },
  {
    icon: HeartHandshake,
    tag: "Moral Compass",
    title: "Compassion, Integrity & Service",
    desc: "We cultivate honest, responsible young learners who translate classroom knowledge into positive community action.",
  },
  {
    icon: Globe,
    tag: "Global Outlook",
    title: "Nurturing Global Citizens",
    desc: "An environment fostering empathy, cultural competence, and readiness for an interconnected world.",
  },
  {
    icon: Scale,
    tag: "Explicit Charter",
    title: "Equity, Diversity & Inclusion",
    desc: "Grounded in Justice, Equity, Diversity, Inclusion, and Cultural Competence so every child is seen, heard, and valued.",
  },
];

const OUTCOMES = [
  "Inquiry-based & conceptual learning across every grade",
  "Balanced focus on academics, values & co-curriculars",
  "Supportive, inclusive, and child-safe school environment",
  "Dedicated mentorship from qualified, caring educators",
];

export default function WhyChooseSection() {
  return (
    <section
      id="why-choose-jsis"
      className="relative overflow-hidden bg-white py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-emerald-50 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Narrative + Checklist */}
          <Reveal className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Why Choose J.S. International School?"
              title="Exceptional Value &"
              accent="Character"
              description="We inspire all of our students to continuous inquiry—empowering them with the skills, courage, optimism, and integrity to pursue their dreams and uplift others."
            />

            <ul className="mt-7 space-y-3.5">
              {OUTCOMES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-emerald-900/10 bg-ivory-50 px-4 py-3 text-sm font-semibold text-slate-700"
                >
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-emerald-700"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link to="/education-at-jsi" className="btn-emerald">
                <span>Education at JSI</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/equity-diversity" className="btn-outline-emerald">
                <span>Equity &amp; Inclusion</span>
              </Link>
            </div>
          </Reveal>

          {/* Right Bento Grid: Photo Feature + 4 Value Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            <Reveal className="sm:col-span-2">
              <div className="group relative overflow-hidden rounded-3xl border border-emerald-900/10 bg-emerald-950 shadow-lg">
                <img
                  src={SCHOOL_IMAGES.parentPage}
                  alt="Teacher guiding students inside J.S. International School classroom"
                  className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-64"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-950/55 to-transparent" />
                <div className="absolute inset-y-0 left-0 flex max-w-md flex-col justify-center p-6 text-white sm:p-8">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-[10px] font-extrabold tracking-widest text-emerald-950 uppercase">
                    <ShieldCheck size={12} />
                    <span>Unique Blend</span>
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold leading-snug sm:text-2xl">
                    Not Just Scholars — Responsible Global Citizens
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-emerald-100/85 sm:text-sm">
                    Tailored learning journeys uniting academic distinction with
                    compassion and service.
                  </p>
                </div>
              </div>
            </Reveal>

            {VALUE_CARDS.map(({ icon: Icon, tag, title, desc }, idx) => (
              <Reveal key={title} delay={idx * 70}>
                <article className="group h-full rounded-3xl border border-emerald-900/10 bg-ivory-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:bg-white hover:shadow-xl">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-900 text-amber-300 transition-colors group-hover:bg-amber-400 group-hover:text-emerald-950">
                      <Icon size={20} />
                    </span>
                    <span className="rounded-full bg-amber-100/80 px-3 py-1 text-[10px] font-extrabold tracking-wider text-emerald-900 uppercase">
                      {tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-emerald-950">
                    {title}
                  </h3>
                  <div className="my-2.5 h-0.5 w-10 rounded-full bg-amber-400" />
                  <p className="text-sm leading-6 text-slate-600">{desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

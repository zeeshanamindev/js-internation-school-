import { Link } from "react-router-dom";
import {
  ArrowRight,
  Brain,
  Heart,
  Layers,
  Shield,
  Sparkles,
  Users,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { SCHOOL_IMAGES } from "../data/schoolData";

const PEDAGOGY_PILLARS = [
  {
    icon: Layers,
    badge: "Active Learning",
    title: "Engaging & Interactive Pedagogy",
    desc: "We use interactive teaching methods, project-based learning, and digital tools so concepts become memorable, practical, and relevant.",
  },
  {
    icon: Users,
    badge: "Individualized Care",
    title: "19 Dedicated Educators & Mentors",
    desc: "Comprising PGT, TGT, PRT teachers alongside a Special Educator and Counsellor & Wellness Teacher—ensuring personalized attention for every child.",
  },
  {
    icon: Heart,
    badge: "SEE Learning",
    title: "Social, Emotional & Ethical Growth",
    desc: "We weave social awareness, emotional regulation, self-compassion, and ethical decision-making into everyday classroom culture.",
  },
  {
    icon: Brain,
    badge: "Critical Thinking",
    title: "How to Think, Not What to Think",
    desc: "Students are encouraged to ask thoughtful questions, explore ideas independently, and develop lifelong curiosity.",
  },
];

export default function TeachingApproachSection() {
  return (
    <section
      id="teaching-approach"
      className="relative overflow-hidden bg-gradient-to-b from-ivory-100 via-white to-ivory-50 py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Cards Column */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Teaching & Learning Approach"
                title="Individualized Attention &"
                accent="Whole-Child Pedagogy"
                description="Every child learns uniquely. Our faculty nurtures intellectual clarity alongside social, emotional, and ethical resilience."
              />
            </Reveal>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {PEDAGOGY_PILLARS.map(({ icon: Icon, badge, title, desc }, idx) => (
                <Reveal key={title} delay={idx * 75}>
                  <article className="group h-full rounded-3xl border border-emerald-900/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:shadow-xl">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-900 text-amber-300 transition-colors group-hover:bg-amber-400 group-hover:text-emerald-950">
                        <Icon size={20} />
                      </span>
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-extrabold tracking-wider text-emerald-800 uppercase">
                        {badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-extrabold text-emerald-950">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {desc}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link to="/educational-philosophy" className="btn-emerald">
                <span>Educational Philosophy</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/social-ethical-learning" className="btn-outline-emerald">
                <span>SEE Learning Program</span>
              </Link>
            </div>
          </div>

          {/* Right Framed Image & SEE Callout */}
          <Reveal delay={120} className="order-1 lg:order-2 lg:col-span-5">
            <div className="relative rounded-[32px] border border-amber-400/50 bg-gradient-to-br from-emerald-950 to-emerald-900 p-4 text-white shadow-2xl sm:p-5">
              <div className="overflow-hidden rounded-2xl border border-amber-300/40">
                <img
                  src={SCHOOL_IMAGES.activityLineup}
                  alt="Educators mentoring students at J.S. International School"
                  className="h-[320px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[400px]"
                />
              </div>

              <div className="mt-5 rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-amber-300 uppercase">
                  <Sparkles size={13} />
                  <span>Student-First Culture</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-emerald-50/90">
                  Teachers model empathy, respect, and ethical decision-making in
                  every interaction—helping students gain confidence, self-awareness,
                  and a strong moral compass.
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs font-bold text-amber-200">
                  <Shield size={14} />
                  <span>Special Educator &amp; Wellness Support On Campus</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

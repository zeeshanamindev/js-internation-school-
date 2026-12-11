import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Laptop,
  Monitor,
  Palette,
  ShieldCheck,
  Trophy,
  Wifi,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { DISCLOSURE_METRICS } from "../data/schoolData";

const FACILITIES = [
  {
    icon: Monitor,
    meta: "14 Classrooms • 626 Sq.Mtr",
    title: "Smart & Spacious Classrooms",
    desc: "Airy, well-ventilated classrooms equipped with digital learning tools to make lessons visual, interactive, and engaging.",
  },
  {
    icon: Laptop,
    meta: "3 Labs • 198 Sq.Mtr",
    title: "Computer, Coding & Learning Labs",
    desc: "Dedicated laboratories including computer and foundational coding spaces for hands-on experimentation and digital fluency.",
  },
  {
    icon: BookOpen,
    meta: "Curated Collection",
    title: "Rich Reading Library",
    desc: "Age-appropriate storybooks, reference encyclopedias, and calm reading corners that nurture lifelong curiosity.",
  },
  {
    icon: Palette,
    meta: "Creative Expression",
    title: "Arts, Music & Abacus Studios",
    desc: "Structured co-curricular spaces supporting visual arts, music, abacus, and cultural expression.",
  },
  {
    icon: Trophy,
    meta: "8,417 Sq.Mtr Campus",
    title: "Sports, PT & Yoga Grounds",
    desc: "Expansive campus area supporting Physical Training (PT), yoga mindfulness, outdoor games, and teamwork.",
  },
  {
    icon: ShieldCheck,
    meta: "24 Washrooms • CWSN Ready",
    title: "Safe, Inclusive & Accessible Campus",
    desc: "Certified building & fire safety, clean drinking water, sanitary care, and inclusive CWSN-accessible facilities (12 Girls' & 12 Boys' washrooms).",
  },
];

const SAFETY_CERTS = [
  "Building Safety Certified",
  "Fire Safety Certified",
  "Drinking Water & Sanitary Certified",
  "Internet-Enabled Campus",
];

export default function FacilitiesSection() {
  return (
    <section
      id="facilities"
      className="relative overflow-hidden bg-white py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-amber-100/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Facilities & Infrastructure"
            title="A Modern Learning"
            accent="Environment"
            description="Thoughtfully planned spaces backed by transparent infrastructure standards—supporting academic excellence, creativity, and student safety."
          />
        </Reveal>

        {/* Verified Disclosure Infrastructure Metrics Bar */}
        <Reveal delay={80}>
          <div className="mt-12 grid gap-4 rounded-3xl border border-amber-400/50 bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 p-6 text-white shadow-emerald sm:grid-cols-2 lg:grid-cols-4 sm:p-8">
            {DISCLOSURE_METRICS.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm"
              >
                <p className="text-[11px] font-bold tracking-[0.16em] text-amber-300 uppercase">
                  {item.label}
                </p>
                <p className="mt-1.5 text-2xl font-extrabold text-white">
                  {item.value}
                </p>
                <p className="mt-1 text-xs text-emerald-100/75">{item.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* 6 Facility Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map(({ icon: Icon, meta, title, desc }, idx) => (
            <Reveal key={title} delay={idx * 65}>
              <article className="group flex h-full flex-col justify-between rounded-3xl border border-emerald-900/10 bg-ivory-50 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400 hover:bg-white hover:shadow-xl">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-900 text-amber-300 shadow-sm transition-colors duration-300 group-hover:bg-amber-400 group-hover:text-emerald-950">
                      <Icon size={22} />
                    </span>
                    <span className="rounded-full border border-emerald-900/10 bg-white px-3 py-1 text-[11px] font-bold text-emerald-800">
                      {meta}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold text-emerald-950">
                    {title}
                  </h3>
                  <div className="my-3 h-0.5 w-12 rounded-full bg-amber-400" />
                  <p className="text-sm leading-7 text-slate-600">{desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Compliance & Safety Strip */}
        <Reveal delay={100}>
          <div className="mt-10 flex flex-col items-center justify-between gap-6 rounded-3xl border border-emerald-900/10 bg-emerald-50/70 p-6 sm:p-8 lg:flex-row">
            <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold tracking-wider text-emerald-950 uppercase">
                <Building2 size={16} className="text-emerald-700" />
                <span>Verified Campus Standards:</span>
              </span>
              {SAFETY_CERTS.map((cert) => (
                <span
                  key={cert}
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-900/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-emerald-900"
                >
                  <CheckCircle2 size={14} className="text-emerald-700" />
                  <span>{cert}</span>
                </span>
              ))}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-xs font-semibold text-amber-900">
                <Wifi size={14} className="text-amber-600" />
                <span>Active Connectivity</span>
              </span>
            </div>

            <Link to="/disclosure" className="btn-emerald shrink-0">
              <span>View Infrastructure PDF</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

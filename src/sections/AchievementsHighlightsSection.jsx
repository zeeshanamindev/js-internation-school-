import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building,
  FileCheck2,
  Flame,
  GraduationCap,
  HeartPulse,
  ShieldCheck,
  Users,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

const INSTITUTIONAL_HIGHLIGHTS = [
  {
    icon: GraduationCap,
    badge: "Academic Growth",
    metric: "Balvatika – Grade VIII",
    title: "Progressive Expansion",
    desc: "Evolved from MASUM English Medium School into J.S. International School, offering structured English-medium education up to Grade VIII.",
  },
  {
    icon: Users,
    badge: "Faculty Strength",
    metric: "19 Qualified Staff",
    title: "Specialized Teaching Team",
    desc: "Includes 04 PGT, 09 TGT, 04 PRT educators alongside 01 Special Educator and 01 Counsellor & Wellness Teacher.",
  },
  {
    icon: Building,
    badge: "Campus Scale",
    metric: "8,417 Sq.Mtr",
    title: "Purpose-Built Learning Spaces",
    desc: "Features 14 spacious classrooms (626 Sq.Mtr), 3 dedicated labs including Computer Lab (198 Sq.Mtr), and internet connectivity.",
  },
  {
    icon: ShieldCheck,
    badge: "Public Transparency",
    metric: "100% Disclosed",
    title: "Verified Official Compliance",
    desc: "All institutional certificates, fee structures, academic calendars, assessment details, and SMC records are publicly accessible.",
  },
];

const COMPLIANCE_BADGES = [
  { icon: FileCheck2, label: "State Govt. NOC & RTE Recognition" },
  { icon: Building, label: "National Building Code Safety Certificate" },
  { icon: Flame, label: "Competent Authority Fire Safety Certificate" },
  { icon: HeartPulse, label: "Drinking Water & Sanitation Certificate" },
];

export default function AchievementsHighlightsSection() {
  return (
    <section
      id="achievements-highlights"
      className="relative overflow-hidden bg-white py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute -right-24 bottom-16 h-80 w-80 rounded-full bg-amber-100/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Achievements & Institutional Highlights"
            title="Built on Trust,"
            accent="Transparency & Growth"
            description="Verified institutional milestones, qualified faculty strength, and statutory safety standards published openly for parents and guardians."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INSTITUTIONAL_HIGHLIGHTS.map(
            ({ icon: Icon, badge, metric, title, desc }, idx) => (
              <Reveal key={title} delay={idx * 75}>
                <article className="group flex h-full flex-col justify-between rounded-3xl border border-emerald-900/10 bg-ivory-50 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400 hover:bg-white hover:shadow-xl">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-900 text-amber-300 transition-colors group-hover:bg-amber-400 group-hover:text-emerald-950">
                        <Icon size={22} />
                      </span>
                      <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-emerald-900 uppercase">
                        {badge}
                      </span>
                    </div>

                    <p className="mt-5 font-editorial text-2xl font-bold text-emerald-800">
                      {metric}
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-emerald-950">
                      {title}
                    </h3>
                    <div className="my-3 h-0.5 w-10 rounded-full bg-amber-400" />
                    <p className="text-sm leading-6 text-slate-600">{desc}</p>
                  </div>
                </article>
              </Reveal>
            )
          )}
        </div>

        {/* Official Compliance & Disclosure Banner */}
        <Reveal delay={100}>
          <div className="mt-10 rounded-3xl border border-emerald-900/15 bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-950 p-7 text-white shadow-emerald sm:p-9">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <p className="text-[11px] font-extrabold tracking-[0.2em] text-amber-300 uppercase">
                  Mandatory Public Disclosure
                </p>
                <h3 className="mt-1.5 text-2xl font-extrabold text-white">
                  Certified Safety &amp; Institutional Records
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {COMPLIANCE_BADGES.map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2.5 text-xs font-semibold text-emerald-100 sm:text-sm"
                    >
                      <Icon size={16} className="shrink-0 text-amber-300" />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3">
                <Link to="/disclosure" className="btn-gold">
                  <span>View All Disclosures</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

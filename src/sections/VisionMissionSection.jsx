import { Link } from "react-router-dom";
import { ArrowRight, Eye, GraduationCap, HeartHandshake, Lightbulb, Target } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

const ETHOS_PILLARS = [
  {
    num: "01",
    icon: HeartHandshake,
    title: "Humanism & Character",
    desc: "Nurturing compassionate, broad-minded, and principled individuals who uphold dignity, kindness, and empathy.",
  },
  {
    num: "02",
    icon: GraduationCap,
    title: "Academic Excellence",
    desc: "Building strong conceptual foundations, clear self-expression, and confident communication in every learner.",
  },
  {
    num: "03",
    icon: Lightbulb,
    title: "Active Contribution",
    desc: "Inspiring students to turn knowledge into action and contribute constructively to their own and others' growth.",
  },
];

export default function VisionMissionSection() {
  return (
    <section
      id="vision-mission"
      className="relative overflow-hidden bg-gradient-to-b from-[#022c22] via-[#04392b] to-[#022c22] py-20 text-white sm:py-28"
    >
      <div className="bg-architectural-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-amber-400/15 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 left-0 h-80 w-80 rounded-full bg-emerald-400/15 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            dark
            eyebrow="Direction & Purpose"
            title="Our Vision &"
            accent="Mission"
            description="Clarity of purpose uniting humanism, academic rigor, and moral character in every learner's journey."
          />
        </Reveal>

        {/* Dual Vision & Mission Cards */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <article className="group relative h-full overflow-hidden rounded-[28px] border border-amber-300/40 bg-white/[0.06] p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-300/80 hover:bg-white/[0.09] sm:p-10">
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-amber-500 text-emerald-950 shadow-lg">
                  <Eye size={28} strokeWidth={2.2} />
                </div>
                <span className="rounded-full border border-amber-300/30 bg-amber-400/10 px-3.5 py-1 text-[11px] font-extrabold tracking-[0.18em] text-amber-300 uppercase">
                  Direction
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-extrabold text-white sm:text-3xl">
                Our Vision
              </h3>
              <div className="my-4 h-1 w-14 rounded-full bg-amber-400" />
              <p className="text-sm leading-7 text-emerald-50/90 sm:text-base sm:leading-8">
                Our Vision is to develop a strong, highly educated, broad-minded
                individual by giving them humanism and academic education to
                express themselves, communicate ideas, and actively contribute
                towards their own and others&apos; development.
              </p>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className="group relative h-full overflow-hidden rounded-[28px] border border-amber-300/40 bg-white/[0.06] p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-300/80 hover:bg-white/[0.09] sm:p-10">
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-amber-500 text-emerald-950 shadow-lg">
                  <Target size={28} strokeWidth={2.2} />
                </div>
                <span className="rounded-full border border-amber-300/30 bg-amber-400/10 px-3.5 py-1 text-[11px] font-extrabold tracking-[0.18em] text-amber-300 uppercase">
                  Commitment
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-extrabold text-white sm:text-3xl">
                Our Mission
              </h3>
              <div className="my-4 h-1 w-14 rounded-full bg-amber-400" />
              <p className="text-sm leading-7 text-emerald-50/90 sm:text-base sm:leading-8">
                Our aim is to build a school that achieves the highest academic
                results and is recognized for excellence in the region, while
                keeping our human ethos central to every student&apos;s success.
              </p>
            </article>
          </Reveal>
        </div>

        {/* 3 Ethos Pillars */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {ETHOS_PILLARS.map(({ num, icon: Icon, title, desc }, idx) => (
            <Reveal key={num} delay={idx * 80}>
              <div className="h-full rounded-2xl border border-white/10 bg-black/20 p-6 backdrop-blur-sm transition-all duration-300 hover:border-amber-300/40 hover:bg-black/30">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                    <Icon size={20} />
                  </span>
                  <span className="font-editorial text-xl font-bold text-amber-300/60">
                    {num}
                  </span>
                </div>
                <h4 className="mt-4 text-lg font-bold text-white">{title}</h4>
                <p className="mt-2 text-sm leading-6 text-emerald-100/80">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link to="/mission-vision" className="btn-gold">
            <span>Explore Vision &amp; Mission</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

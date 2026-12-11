import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Compass, Landmark, Users } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { SCHOOL_IMAGES, SCHOOL_INFO } from "../data/schoolData";

const ABOUT_HIGHLIGHTS = [
  {
    num: "01",
    icon: Landmark,
    label: "Our Heritage",
    title: "From Humble Beginnings to Flourishing Growth",
    desc: "J.S. International School began its journey as MASUM English Medium School, nurturing young learners from Balvatika. Today, the school flourishes up to Grade VIII under the J.S. International School banner.",
  },
  {
    num: "02",
    icon: Compass,
    label: "Our Guiding Spirit",
    title: "Knowledge • Imagination • Innovation",
    desc: "Managed by Rahmat-E-Alam Educational & Welfare Trust, our community creates a supportive environment where academic clarity, well-being, and personal growth progress hand in hand.",
  },
  {
    num: "03",
    icon: Users,
    label: "Inclusive Community",
    title: "Growing Together, Achieving Together",
    desc: "Every JSI community member deserves to prosper. Students, parents, and educators collaborate closely so every learner develops confidence, empathy, and a positive outlook on life.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about-school"
      className="bg-architectural-grid relative overflow-hidden bg-ivory-100 py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="About Our School"
            title="Rooted in Heritage, Built for"
            accent="Tomorrow"
            description="An English-medium institution in Berachampa, North 24 Parganas, uniting strong foundational academics with timeless human ethos."
          />
        </Reveal>

        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Featured Heritage Card */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-emerald-900/10 bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-950 p-6 text-white shadow-emerald sm:p-8">
              <div>
                <div className="overflow-hidden rounded-2xl border border-amber-300/35">
                  <img
                    src={SCHOOL_IMAGES.classroomWarm}
                    alt="J.S. International School classroom learning"
                    className="h-56 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-64"
                  />
                </div>

                <div className="mt-6 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-[11px] font-extrabold tracking-wider text-emerald-950 uppercase">
                    <BookOpen size={12} />
                    <span>{SCHOOL_INFO.medium}</span>
                  </span>
                  <span className="text-xs font-semibold text-amber-200">
                    {SCHOOL_INFO.grades}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-extrabold leading-snug text-white">
                  A Sanctuary for{" "}
                  <span className="font-editorial italic text-amber-300">
                    Purposeful Learning
                  </span>
                </h3>

                <p className="mt-3 text-sm leading-7 text-emerald-100/85">
                  At J.S. International School, students don&apos;t merely memorize
                  facts — they learn how to think critically, express ideas clearly,
                  and serve their community with compassion and integrity.
                </p>
              </div>

              <div className="mt-7 border-t border-white/15 pt-5">
                <Link
                  to="/welcome"
                  className="group inline-flex items-center gap-2 text-sm font-bold text-amber-300 transition hover:text-amber-200"
                >
                  <span>Discover Our Full Story</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Right 3 Stacked Narrative Cards */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-7">
            {ABOUT_HIGHLIGHTS.map(({ num, icon: Icon, label, title, desc }, idx) => (
              <Reveal key={num} delay={idx * 90}>
                <article className="group relative flex flex-col gap-4 rounded-3xl border border-emerald-900/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/70 hover:shadow-xl sm:flex-row sm:items-start sm:p-7">
                  <div className="flex shrink-0 items-center justify-between sm:flex-col sm:items-start sm:gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-900 text-amber-300 shadow-sm transition-colors duration-300 group-hover:bg-amber-400 group-hover:text-emerald-950">
                      <Icon size={22} />
                    </div>
                    <span className="font-editorial text-2xl font-bold text-amber-600/50">
                      {num}
                    </span>
                  </div>

                  <div>
                    <p className="text-[11px] font-extrabold tracking-[0.18em] text-amber-700 uppercase">
                      {label}
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-emerald-950 sm:text-xl">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{desc}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

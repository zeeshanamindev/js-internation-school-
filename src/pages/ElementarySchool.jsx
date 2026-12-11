import { Link } from "react-router-dom";
import {
  Sparkles,
  BookOpen,
  Compass,
  GraduationCap,
  Award,
  Music,
  Heart,
  ArrowRight,
} from "lucide-react";

const elementaryImages = {
  banner:
    "images/js_school12.JPG",
  assembly:
    "images/js_school12.JPG",
};

const flourishingStages = [
  {
    stage: "Stage 01",
    grade: "Grades I–III",
    icon: BookOpen,
    title: "Building the Basics",
    desc: "Our engaging curriculum emphasizes core foundational skills in reading, writing, and mathematics.",
  },
  {
    stage: "Stage 02",
    grade: "Grades IV–V",
    icon: Compass,
    title: "Expanding Horizons",
    desc: "Our curriculum broadens to encompass science, social studies, and the arts, fostering critical thinking, collaboration, and a love for discovery.",
  },
  {
    stage: "Stage 03",
    grade: "Grades VI–VIII",
    icon: GraduationCap,
    title: "Preparing for the Future",
    desc: "Students are challenged with a rigorous academic program that prepares them for the transition to higher grades.",
  },
];

const uniqueHighlights = [
  {
    num: "01",
    icon: Award,
    badge: "Academics",
    title: "A Strong Foundation in Core Subjects",
    desc: "We leverage the strength of our curriculum, known for its rigor and comprehensiveness.",
  },
  {
    num: "02",
    icon: Music,
    badge: "Co-Curricular",
    title: "Enrichment Activities",
    desc: "Our students participate in a variety of enrichment activities, including art, music, and physical education fostering a well-rounded development.",
  },
  {
    num: "03",
    icon: Heart,
    badge: "Values",
    title: "Focus on Character Development",
    desc: "We cultivate positive character traits such as honesty, responsibility, and respect for others, aligning with human values.",
  },
];

function SoftBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute -top-24 -right-20 h-80 w-80 rounded-full bg-amber-200/45 blur-3xl" />
      <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-emerald-200/35 blur-3xl" />
    </div>
  );
}

export default function ElementarySchool() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fdf7f2] text-slate-900">
      <SoftBackdrop />

      {/* Top Breadcrumb Banner (Left Heading + Right Translucent Pill Trail) */}
      <section className="relative font-['Plus_Jakarta_Sans'] min-h-[195px] w-full overflow-hidden border-b border-emerald-950/20 bg-emerald-950 sm:min-h-[215px]">
        <img
          src={elementaryImages.banner}
          alt="Elementary School students at J.S. International School"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(2, 44, 34, 0.93) 0%, rgba(6, 78, 59, 0.82) 55%, rgba(2, 44, 34, 0.72) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto flex min-h-[195px] max-w-7xl flex-col justify-between gap-5 px-6 py-7 sm:min-h-[215px] lg:flex-row lg:items-center lg:px-10">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-yellow-300 uppercase sm:text-xs">
              <span aria-hidden="true">✦</span>
              <span>ACADEMIC PROGRAMS • STD I TO STD VIII</span>
            </p>

            <h1 className="mt-1.5 text-2xl leading-[1.12] font-black tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Elementary <span className="text-yellow-400">School</span>
            </h1>

            <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-emerald-50/90 sm:text-sm lg:text-[15px]">
              A world of wonder — building curiosity, strong academic skills, and
              human values from Grades I to VIII.
            </p>
          </div>

          <nav
            aria-label="Breadcrumb"
            className="inline-flex w-fit shrink-0 flex-wrap items-center gap-2 rounded-full border border-white/20 bg-emerald-950/65 px-5 py-2.5 text-xs font-semibold shadow-sm backdrop-blur-md sm:text-sm"
          >
            <Link
              to="/"
              className="text-yellow-400 transition hover:text-yellow-200"
            >
              Home
            </Link>
            <span className="text-white/55" aria-hidden="true">
              /
            </span>
            <Link
              to="/education-at-jsi"
              className="text-yellow-400 transition hover:text-yellow-200"
            >
              Academics
            </Link>
            <span className="text-white/55" aria-hidden="true">
              /
            </span>
            <span className="font-bold text-white" aria-current="page">
              Elementary School
            </span>
          </nav>
        </div>
      </section>

      {/* Featured Photo & World of Wonder Intro */}
      <section className="relative font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 pt-10 pb-8 lg:px-10 lg:pt-12">
        <div className="overflow-hidden rounded-3xl border border-amber-900/10 bg-white p-2.5 shadow-md">
          <div className="relative h-64 overflow-hidden rounded-2xl sm:h-80 lg:h-96">
            <img
              src={elementaryImages.assembly}
              alt="J.S. International School elementary students during a school event"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/20 to-transparent" />
            <div className="absolute right-6 bottom-5 left-6 flex flex-col justify-between gap-2 text-white sm:flex-row sm:items-end">
              <div>
                <span className="inline-block rounded-full bg-yellow-400 px-3 py-1 text-[11px] font-extrabold tracking-wider text-emerald-950 uppercase">
                  Std I to Std VIII
                </span>
                <p className="mt-2 text-base font-bold sm:text-xl">
                  Nurturing Curiosity, Confidence &amp; Lifelong Learning
                </p>
              </div>
              <p className="text-xs font-medium text-emerald-100/90 sm:text-sm">
                J.S. International School
              </p>
            </div>
          </div>
        </div>

        {/* World of Wonder Banner */}
        <div className="mt-8 rounded-3xl border-2 border-yellow-400/70 bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 p-7 text-center text-white shadow-xl sm:p-10">
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.22em] text-yellow-300 uppercase">
            <Sparkles size={14} />
            <span>Elementary School (Std I to Std VIII)</span>
          </p>

          <h2 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-4xl">
            A World of Wonder —{" "}
            <span className="text-yellow-400">J.S. International School</span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-yellow-400" />

          <p className="mx-auto mt-5 max-w-4xl text-sm leading-7 text-emerald-50/95 sm:text-base sm:leading-8">
            At{" "}
            <strong className="font-extrabold text-yellow-300">
              J.S. International School
            </strong>
            , our Elementary School program (Std I to Std VIII) lays the
            foundation for a lifelong love of learning. We ignite curiosity,
            cultivate strong academic skills, and nurture a deep appreciation for
            human values in a nurturing and stimulating environment.
          </p>
        </div>
      </section>

      {/* A Flourishing Start (Grades I-III, IV-V, VI-VIII) */}
      <section className="relative font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 py-8 lg:px-10">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold tracking-[0.22em] text-amber-800/85 uppercase">
            Progressive Grade Milestones
          </p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-4xl">
            A Flourishing <span className="text-emerald-800">Start</span>
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-yellow-400" />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {flourishingStages.map(({ stage, grade, icon: Icon, title, desc }) => (
            <article
              key={title}
              className="flex flex-col justify-between rounded-3xl border border-amber-900/10 bg-white p-7 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-900 text-yellow-300 shadow-xs">
                    <Icon size={22} />
                  </span>
                  <span className="rounded-full bg-amber-100 px-3.5 py-1 text-xs font-extrabold text-emerald-950">
                    {grade}
                  </span>
                </div>

                <p className="mt-5 text-[11px] font-bold tracking-widest text-amber-800/80 uppercase">
                  {stage}
                </p>

                <h3 className="mt-1 text-xl font-extrabold text-emerald-950">
                  {title}
                </h3>

                <div className="mt-3 h-1 w-12 rounded-full bg-yellow-400" />

                <p className="mt-4 text-sm leading-7 text-slate-600">{desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* What Makes Us Unique */}
      <section className="relative font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 pt-4 pb-16 lg:px-10 lg:pb-24">
        <div className="rounded-3xl border border-amber-900/10 bg-[#fbf4ed] p-6 shadow-md sm:p-10">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold tracking-[0.22em] text-amber-800/85 uppercase">
              Holistic Foundation
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-4xl">
              What Makes Us <span className="text-emerald-800">Unique</span>
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-yellow-400" />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {uniqueHighlights.map(({ num, icon: Icon, badge, title, desc }) => (
              <article
                key={title}
                className="flex flex-col justify-between rounded-3xl border border-amber-900/10 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-900 text-yellow-300">
                      <Icon size={22} />
                    </span>
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold tracking-wider text-emerald-950 uppercase">
                      {badge} • {num}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold text-emerald-950 sm:text-xl">
                    {title}
                  </h3>

                  <div className="mt-3 h-1 w-12 rounded-full bg-yellow-400" />

                  <p className="mt-4 text-sm leading-7 text-slate-600">{desc}</p>
                </div>
              </article>
            ))}
          </div>

          {/* A Journey of Discovery Banner */}
          <div className="mt-9 flex flex-col items-center justify-between gap-5 rounded-2xl border border-yellow-400/70 bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 p-6 text-center text-white shadow-md sm:flex-row sm:p-7 sm:text-left">
            <div>
              <p className="text-xs font-extrabold tracking-[0.2em] text-yellow-300 uppercase">
                A Journey of Discovery
              </p>
              <p className="mt-2 max-w-3xl text-sm leading-7 font-medium text-emerald-50/95 sm:text-base">
                At{" "}
                <strong className="font-extrabold text-yellow-300">
                  J.S. International School
                </strong>
                , our Elementary School program provides a nurturing and
                stimulating environment where students can blossom. We prepare
                them not only for academic success but also to become
                well-rounded individuals.
              </p>
            </div>

            <Link
              to="/admission"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 text-sm font-extrabold text-emerald-950 transition hover:bg-yellow-300"
            >
              <span>Apply Now</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
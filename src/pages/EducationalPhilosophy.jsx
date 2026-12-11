import { Link } from "react-router-dom";
import {
  Compass,
  Sparkles,
  Lightbulb,
  Layers,
  GraduationCap,
  Users,
  ArrowRight,
} from "lucide-react";

const philosophyImage =
  "https://jsinternationalschool.in/wp-content/uploads/2024/05/Activity-curricular-3.jpeg";

const corePrinciples = [
  {
    num: "01",
    icon: Compass,
    title: "Holistic Development",
    desc: "We go beyond traditional academics, integrating human values and essential life skills. Our students become well-rounded individuals prepared for a globalized world.",
  },
  {
    num: "02",
    icon: Lightbulb,
    title: "Nurturing Curiosity",
    desc: "We believe in fostering a love of learning, encouraging students to ask questions, explore new ideas, and think critically.",
  },
];

const studentApproaches = [
  {
    icon: Layers,
    badge: "Active Learning",
    title: "Engaging and Interactive Learning",
    desc: "We utilize interactive teaching methods, project-based learning, and technology integration to make learning fun, stimulating, and relevant.",
  },
  {
    icon: GraduationCap,
    badge: "Mentorship",
    title: "Qualified and Caring Educators",
    desc: "Our dedicated faculty is passionate about their subjects and committed to nurturing each child's potential. We provide ongoing professional development to ensure our teachers stay at the forefront of educational best practices.",
  },
  {
    icon: Users,
    badge: "Partnership",
    title: "Strong Community Focus",
    desc: "We believe in fostering a strong sense of community, where students, parents, and teachers work together to create a supportive and enriching learning environment.",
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

export default function EducationalPhilosophy() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fdf7f2] text-slate-900">
      <SoftBackdrop />

      {/* Top Breadcrumb Banner (Left Heading + Right Translucent Pill Trail) */}
      <section className="relative min-h-[195px] font-['Plus_Jakarta_Sans'] w-full overflow-hidden border-b border-emerald-950/20 bg-emerald-950 sm:min-h-[215px]">
        <img
          src={philosophyImage}
          alt="J.S. International School students and educators"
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
              <span>WHY CHOOSE J.S. INTERNATIONAL SCHOOL</span>
            </p>

            <h1 className="mt-1.5 text-2xl leading-[1.12] font-black tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Educational <span className="text-yellow-400">Philosophy</span>
            </h1>

            <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-emerald-50/90 sm:text-sm lg:text-[15px]">
              Blending academic excellence, moral values, and cultural awareness
              to nurture the whole child.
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
              Why Choose Us
            </Link>
            <span className="text-white/55" aria-hidden="true">
              /
            </span>
            <span className="font-bold text-white" aria-current="page">
              Educational Philosophy
            </span>
          </nav>
        </div>
      </section>

      {/* Featured Campus Photo & Philosophy Overview */}
      <section className="relative font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 pt-10 pb-8 lg:px-10 lg:pt-12">
        <div className="overflow-hidden rounded-3xl border border-amber-900/10 bg-white p-2.5 shadow-md">
          <div className="relative h-64 overflow-hidden rounded-2xl sm:h-80 lg:h-96">
            <img
              src={philosophyImage}
              alt="Students lined up with school leadership and badges"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-emerald-950/20 to-transparent" />
            <div className="absolute right-6 bottom-5 left-6 flex flex-col justify-between gap-2 text-white sm:flex-row sm:items-end">
              <div>
                <span className="inline-block rounded-full bg-yellow-400 px-3 py-1 text-[11px] font-extrabold tracking-wider text-emerald-950 uppercase">
                  Whole-Child Growth
                </span>
                <p className="mt-2 text-base font-bold sm:text-xl">
                  Academic Excellence Rooted in Character &amp; Culture
                </p>
              </div>
              <p className="text-xs font-medium text-emerald-100/90 sm:text-sm">
                J.S. International School
              </p>
            </div>
          </div>
        </div>

        {/* Educational Philosophy Spotlight Box */}
        <div className="mt-8 rounded-3xl border-2 border-yellow-400/70 bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 p-7 text-center text-white shadow-xl sm:p-10">
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.22em] text-yellow-300 uppercase">
            <Sparkles size={14} />
            <span>Our Guiding Belief</span>
          </p>

          <h2 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-4xl">
            Educational <span className="text-yellow-400">Philosophy</span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-yellow-400" />

          <p className="mx-auto mt-5 max-w-4xl text-sm leading-7 text-emerald-50/95 sm:text-base sm:leading-8">
            At <strong className="font-extrabold text-yellow-300">J.S. International School</strong>,
            we cultivate a unique learning environment that blends academic
            excellence. We believe in nurturing the &ldquo;whole child,&rdquo;
            fostering intellectual growth, moral development, and cultural
            awareness within a supportive and inclusive community.
          </p>
        </div>
      </section>

      {/* Our Core Principles */}
      <section className="relative font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 py-8 lg:px-10">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold tracking-[0.22em] text-amber-800/85 uppercase">
            Foundational Pillars
          </p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-4xl">
            Our Core <span className="text-emerald-800">Principles</span>
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-yellow-400" />
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {corePrinciples.map(({ num, icon: Icon, title, desc }) => (
            <article
              key={num}
              className="rounded-3xl border border-amber-900/10 bg-white p-7 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-900 text-yellow-300 shadow-xs">
                  <Icon size={22} />
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-xs font-extrabold text-emerald-950">
                  {num}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-extrabold text-emerald-950 sm:text-2xl">
                {title}
              </h3>

              <div className="mt-3 h-1 w-14 rounded-full bg-yellow-400" />

              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                {desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Approach Towards Students */}
      <section className="relative font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 pt-4 pb-16 lg:px-10 lg:pb-24">
        <div className="rounded-3xl border border-amber-900/10 bg-[#fbf4ed] p-6 shadow-md sm:p-10">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold tracking-[0.22em] text-amber-800/85 uppercase">
              Student-Centered Practice
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Approach Towards <span className="text-emerald-800">Students</span>
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-yellow-400" />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {studentApproaches.map(({ icon: Icon, badge, title, desc }) => (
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
                      {badge}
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

          {/* Closing Summary Banner */}
          <div className="mt-9 flex flex-col items-center justify-between gap-5 rounded-2xl border border-yellow-400/70 bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 p-6 text-center text-white shadow-md sm:flex-row sm:p-7 sm:text-left">
            <p className="max-w-3xl text-sm leading-7 font-medium text-emerald-50/95 sm:text-base">
              <strong className="font-extrabold text-yellow-300">
                J.S. International School
              </strong>{" "}
              prepares students to become not only academically strong but also
              responsible global citizens who embrace human values and contribute
              meaningfully to the world.
            </p>

            <Link
              to="/admission"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 text-sm font-extrabold text-emerald-950 transition hover:bg-yellow-300"
            >
              <span>Explore Admission</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
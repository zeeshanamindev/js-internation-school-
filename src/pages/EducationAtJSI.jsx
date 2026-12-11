import { Link } from "react-router-dom";
import {
  ChevronRight,
  Home,
  Sparkles,
  Compass,
  Globe,
  Award,
  HeartHandshake,
  BookOpen,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const educationImages = {
  celebration:
    "images/js_school6.JPG",
  campusArt:
    "images/js_school5.JPG",
};

const leftPillars = [
  "Not Just Make Scholars",
  "Beyond Traditional Academics",
  "Not Just Develop Skills",
];

const rightPillars = [
  "Global citizens empowered to make a positive difference",
  "Emphasizes Compassion, Integrity and Services",
  "Knowledge into action and develop a commitment to positive social change",
];

const tailoredJourneys = [
  {
    icon: Compass,
    title: "Tailored Learning Journeys",
    desc: "We provide a diverse range of academic and extracurricular programs, allowing students to explore their passions and discover unique learning paths.",
  },
  {
    icon: Globe,
    title: "Nurturing Global Citizens",
    desc: "Our curriculum fosters an understanding of different cultures and perspectives. Students develop empathy, resilience, and the skills to navigate an interconnected world.",
  },
];

const uniqueBlendItems = [
  {
    icon: Award,
    title: "Academic Excellence",
    desc: "Rigorous curriculum focused on core competencies and knowledge acquisition.",
  },
  {
    icon: HeartHandshake,
    title: "Moral Values",
    desc: "Foundation that emphasizes compassion, integrity, and services.",
  },
  {
    icon: BookOpen,
    title: "Global Perspective",
    desc: "Understanding of diverse cultures and a commitment to making a positive impact on the world.",
  },
];

const studentGrowthPoints = [
  "Develop a strong sense of self-awareness and purpose.",
  "Cultivate the skills to become a responsible global citizen.",
  "Embrace a lifelong journey of learning and service.",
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

export default function EducationAtJSI() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fdf7f2] text-slate-900">
      <SoftBackdrop />

       {/* Top Breadcrumb Banner (Left Heading + Right Translucent Pill Trail) */}
<section className="relative font-['Plus_Jakarta_Sans'] min-h-[195px] w-full overflow-hidden border-b border-emerald-950/20 bg-emerald-950 sm:min-h-[215px]">
  <img
    src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1600&q=80"
    alt="Vision and Mission at J.S. International School"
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
        <span>ABOUT J.S. INTERNATIONAL SCHOOL</span>
      </p>

      <h1 className="mt-1.5 text-2xl leading-[1.12] font-black tracking-tight text-white sm:text-4xl lg:text-[42px]">
        Education &amp; <span className="text-yellow-400">At JSI</span>
      </h1>

      <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-emerald-50/90 sm:text-sm lg:text-[15px]">
        Clarity of purpose uniting humanism, academic excellence, and character.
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
        to="/welcome"
        className="text-yellow-400 transition hover:text-yellow-200"
      >
        About
      </Link>
      <span className="text-white/55" aria-hidden="true">
        /
      </span>
      <span className="font-bold text-white" aria-current="page">
        Education-at-jsi
      </span>
    </nav>
  </div>
</section>


      {/* Page Title & Visual Triad Showcase (Matches Top Graphic Layout) */}
      <section className="relative font-['Plus_Jakarta_Sans'] font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 pt-10 pb-8 lg:px-10 lg:pt-12">
        <div className="mb-8 text-center">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.22em] text-amber-800/85 uppercase">
            <Sparkles size={14} className="text-emerald-700" />
            <span>Holistic Learning Philosophy</span>
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Education at <span className="text-emerald-800">J.S. International</span>
          </h1>

          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-yellow-400" />
        </div>

        <div className="grid items-center gap-6 rounded-3xl border border-amber-900/10 bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 p-6 text-white shadow-xl lg:grid-cols-12 lg:p-8">
          {/* Left Gold Badges */}
          <div className="space-y-4 lg:col-span-3">
            {leftPillars.map((label, idx) => (
              <div
                key={label}
                className="rounded-2xl border border-yellow-300/60 bg-yellow-400 px-4 py-4 text-center shadow-md transition hover:-translate-y-0.5"
              >
                <span className="block text-[10px] font-extrabold tracking-widest text-emerald-900/75 uppercase">
                  0{idx + 1}
                </span>
                <p className="mt-0.5 text-sm font-extrabold text-emerald-950 sm:text-base">
                  {label}
                </p>
              </div>
            ))}
          </div>

          {/* Center Stacked Campus Photos */}
          <div className="space-y-4 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border-2 border-yellow-400/70 shadow-lg">
              <img
                src={educationImages.celebration}
                alt="Students participating in school celebration"
                className="h-44 w-full object-cover sm:h-52"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border-2 border-yellow-400/70 shadow-lg">
              <img
                src={educationImages.campusArt}
                alt="Creative learning environment and colorful school wall"
                className="h-44 w-full object-cover sm:h-52"
              />
            </div>
          </div>

          {/* Right Emerald Outcome Cards */}
          <div className="space-y-4 lg:col-span-4">
            {rightPillars.map((text, idx) => (
              <div
                key={text}
                className="rounded-2xl border border-yellow-300/35 bg-white/10 p-4 backdrop-blur-xs transition hover:bg-white/15"
              >
                <span className="inline-block rounded-full bg-yellow-400/20 px-2.5 py-0.5 text-[11px] font-bold text-yellow-300">
                  Outcome 0{idx + 1}
                </span>
                <p className="mt-2 text-sm leading-6 font-semibold text-emerald-50">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Statement Banner */}
      <section className="relative font-['Plus_Jakarta_Sans'] font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 py-6 lg:px-10">
        <div className="rounded-3xl border-2 border-yellow-400/70 bg-gradient-to-r from-emerald-900 via-emerald-950 to-emerald-900 p-7 text-center text-white shadow-lg sm:p-10">
          <p className="text-sm leading-7 font-medium text-emerald-50/95 sm:text-lg sm:leading-8">
            <strong className="font-extrabold text-yellow-300">
              J.S. International School
            </strong>{" "}
            goes beyond traditional academics, fostering not just scholars, but{" "}
            <strong className="font-bold text-yellow-300">
              global citizens empowered to make a positive difference
            </strong>
            . We believe education should ignite a lifelong love of learning,
            coupled with a strong moral compass and a commitment to serving
            humanity.
          </p>
        </div>
      </section>

      {/* Tailored Learning Journeys & Nurturing Global Citizens */}
      <section className="relative font-['Plus_Jakarta_Sans'] font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 py-6 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2">
          {tailoredJourneys.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-3xl border border-amber-900/10 bg-white p-7 shadow-md transition hover:-translate-y-1 hover:shadow-lg sm:p-8"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-900 text-yellow-300 shadow-xs">
                  <Icon size={22} />
                </span>
                <h2 className="text-xl font-extrabold text-emerald-950 sm:text-2xl">
                  {title}
                </h2>
              </div>
              <div className="mt-4 h-1 w-14 rounded-full bg-yellow-400" />
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Unique Blend Section */}
      <section className="relative font-['Plus_Jakarta_Sans'] font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 py-6 lg:px-10">
        <div className="rounded-3xl border border-amber-900/10 bg-[#fbf4ed] p-6 shadow-md sm:p-9">
          <div className="mb-7 rounded-2xl bg-emerald-900 px-6 py-4 text-center text-white shadow-sm">
            <h2 className="text-lg font-extrabold tracking-wide text-yellow-300 sm:text-2xl">
              J.S. International School Has a Unique Blend
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {uniqueBlendItems.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-amber-900/10 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-emerald-900">
                  <Icon size={20} />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-emerald-950">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Growth & Closing Callout */}
      <section className="relative font-['Plus_Jakarta_Sans'] font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 pt-4 pb-16 lg:px-10 lg:pb-24">
        <div className="rounded-3xl border border-amber-900/10 bg-white p-7 shadow-lg sm:p-10">
          <div className="rounded-2xl bg-emerald-950 px-6 py-4 text-center text-white">
            <h2 className="text-base font-extrabold text-yellow-300 sm:text-xl">
              At J.S. International School, Your Child Will Not Only Excel
              Academically, But Also:
            </h2>
          </div>

          <ul className="mt-7 space-y-4">
            {studentGrowthPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3.5 rounded-2xl border border-amber-900/10 bg-[#fdf7f2] p-4 text-sm font-semibold text-slate-800 sm:text-base"
              >
                <CheckCircle2
                  size={22}
                  className="mt-0.5 shrink-0 text-emerald-700"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl border border-yellow-400/60 bg-gradient-to-r from-emerald-900 to-emerald-950 p-6 text-center text-white sm:flex-row sm:text-left">
            <p className="max-w-2xl text-sm leading-7 font-semibold text-yellow-200 sm:text-base">
              Join us at J.S. International School and empower your child to
              become a leader who shapes a better future.
            </p>

            <Link
              to="/admission"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 text-sm font-extrabold text-emerald-950 shadow-sm transition hover:bg-yellow-300"
            >
              <span>Apply for Admission</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
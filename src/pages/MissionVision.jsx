import { Link } from "react-router-dom";
import {
  ChevronRight,
  Home,
  Eye,
  Target,
  Sparkles,
  HeartHandshake,
  GraduationCap,
  Lightbulb,
} from "lucide-react";

const coreValues = [
  {
    num: "01",
    icon: HeartHandshake,
    title: "Humanism & Character",
    desc: "Nurturing compassionate, broad-minded, and principled individuals who value human dignity and empathy.",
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
    desc: "Inspiring students to share ideas constructively and contribute meaningfully to their own and others' growth.",
  },
];

function SoftBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-amber-200/45 blur-3xl" />
      <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-emerald-200/35 blur-3xl" />
    </div>
  );
}

export default function MissionVision() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fdf7f2] text-slate-900">
      <SoftBackdrop />

      {/* Top Breadcrumb Banner (Left Heading + Right Translucent Pill Trail) */}
<section className="relative min-h-[195px] font-['Plus_Jakarta_Sans'] w-full overflow-hidden border-b border-emerald-950/20 bg-emerald-950 sm:min-h-[215px]">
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
        Vision &amp; <span className="text-yellow-400">Mission</span>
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
        Vision &amp; Mission
      </span>
    </nav>
  </div>
</section>

      {/* Creative Spotlight Banner */}
      <section className="relative z-10 font-['Plus_Jakarta_Sans'] mx-auto max-w-7xl px-6 pt-10 pb-8 lg:px-10 lg:pt-12">
        <div className="relative overflow-hidden rounded-3xl border border-amber-900/10 bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 px-6 py-12 text-center text-white shadow-xl sm:px-12">
          {/* Decorative Corner Stars */}
          <Sparkles
            size={28}
            className="pointer-events-none absolute top-6 left-6 text-yellow-300/80 sm:h-8 sm:w-8"
          />
          <Sparkles
            size={28}
            className="pointer-events-none absolute top-6 right-6 text-yellow-300/80 sm:h-8 sm:w-8"
          />

          {/* Top Lamp / Lens Emblem */}
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-yellow-300/60 bg-yellow-400 text-emerald-950 shadow-lg">
            <Eye size={32} strokeWidth={2.4} />
          </div>

          <p className="text-xs font-extrabold tracking-[0.24em] text-yellow-300 uppercase">
            J.S. International School
          </p>

          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
            How Can We <span className="text-yellow-400">See?</span>
          </h1>

          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-yellow-400" />

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-emerald-100/90 sm:text-base">
            Clarity of purpose guides every step we take — uniting strong moral
            values, academic rigor, and lifelong curiosity.
          </p>
        </div>
      </section>

      {/* Our Vision & Our Mission Cards */}
      <section className="relative font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 py-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* OUR VISION */}
          <article className="group relative overflow-hidden rounded-3xl border-2 border-yellow-400/70 bg-gradient-to-br from-emerald-900 to-emerald-950 p-8 text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-10">
            <div className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-yellow-400/15 blur-2xl transition group-hover:bg-yellow-400/25" />

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-yellow-300/40 bg-yellow-400 text-emerald-950 shadow-md">
                <Eye size={30} strokeWidth={2.3} />
              </div>

              <span className="mt-5 text-xs font-extrabold tracking-[0.22em] text-yellow-300 uppercase">
                Direction &amp; Purpose
              </span>

              <h2 className="mt-2 text-2xl font-black tracking-wide text-white uppercase sm:text-3xl">
                Our Vision
              </h2>

              <div className="my-4 h-1 w-14 rounded-full bg-yellow-400" />

              <p className="text-sm leading-7 text-emerald-50/95 sm:text-base sm:leading-8">
                Our Vision is to develop a strong, highly educated, broad minded
                innocent person by giving them humanism and academic education to
                express themselves and communicate ideas actively contribute
                towards their own and others developments.
              </p>
            </div>
          </article>

          {/* OUR MISSION */}
          <article className="group relative overflow-hidden rounded-3xl border-2 border-yellow-400/70 bg-gradient-to-br from-emerald-950 to-emerald-900 p-8 text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-10">
            <div className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-yellow-400/15 blur-2xl transition group-hover:bg-yellow-400/25" />

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-yellow-300/40 bg-yellow-400 text-emerald-950 shadow-md">
                <Target size={30} strokeWidth={2.3} />
              </div>

              <span className="mt-5 text-xs font-extrabold tracking-[0.22em] text-yellow-300 uppercase">
                Commitment &amp; Action
              </span>

              <h2 className="mt-2 text-2xl font-black tracking-wide text-white uppercase sm:text-3xl">
                Our Mission
              </h2>

              <div className="my-4 h-1 w-14 rounded-full bg-yellow-400" />

              <p className="text-sm leading-7 text-emerald-50/95 sm:text-base sm:leading-8">
                Our aim is to have a schools that achieve the best academic
                results and is recognized as being the best school in this area.
                We want our human ethos to be central to the school&apos;s
                success.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Core Pillars Supporting Vision & Mission */}
      <section className="relative font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 pt-6 pb-16 lg:px-10 lg:pb-20">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold tracking-[0.22em] text-amber-800/80 uppercase">
            Foundations of Growth
          </p>
          <h3 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            What Shapes Our <span className="text-emerald-800">Ethos</span>
          </h3>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {coreValues.map(({ num, icon: Icon, title, desc }) => (
            <div
              key={num}
              className="rounded-2xl border border-amber-900/10 bg-[#fbf4ed] p-6 shadow-xs transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-900 text-yellow-300">
                  <Icon size={20} />
                </span>
                <span className="text-sm font-extrabold text-amber-800/60">
                  {num}
                </span>
              </div>

              <h4 className="mt-4 text-lg font-extrabold text-emerald-950">
                {title}
              </h4>
              <p className="mt-2 text-sm leading-7 text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
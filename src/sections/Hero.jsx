import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SCHOOL_IMAGES, SCHOOL_INFO } from "../data/schoolData";

const HERO_SLIDES = [
  {
    eyebrow: "Holistic Academics",
    title: "Inspiring Curiosity & Confident Minds",
    text: "Interactive classrooms and dedicated educators helping every learner grow with clarity and purpose.",
    image: SCHOOL_IMAGES.campusMain,
  },
  {
    eyebrow: "Values & Character",
    title: "Where Human Ethos Meets Excellence",
    text: "Shaping compassionate, disciplined, and responsible young individuals ready for tomorrow.",
    image: SCHOOL_IMAGES.campusStudents,
  },
  {
    eyebrow: "Vibrant Campus Life",
    title: "Learning Beyond Textbooks Every Day",
    text: "Co-curricular activities, sports, and creative expression in a safe and supportive environment.",
    image: SCHOOL_IMAGES.culturalStage,
  },
];

const HERO_PILLARS = [
  { label: "Grades Offered", value: "Balvatika – VIII" },
  { label: "Campus Area", value: "8,417 Sq.Mtr" },
  { label: "Dedicated Faculty", value: "19 Educators" },
];

export default function Hero({ onOpenAdmission }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = HERO_SLIDES.length;
  const current = HERO_SLIDES[active];

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 5200);
    return () => clearInterval(id);
  }, [paused, total]);

  const prevSlide = () => setActive((prev) => (prev === 0 ? total - 1 : prev - 1));
  const nextSlide = () => setActive((prev) => (prev + 1) % total);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#022c22] via-[#053b2d] to-[#064e3b] text-white">
      <div className="bg-architectural-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 -right-24 h-[460px] w-[460px] rounded-full bg-amber-400/15 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 h-[420px] w-[420px] rounded-full bg-emerald-400/15 blur-[110px]"
        aria-hidden="true"
      />

      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-80 620 C 320 480, 680 740, 1120 490 C 1290 390, 1390 420, 1520 330"
          stroke="#eabf45"
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
        <path
          d="M460 -40 C 740 160, 1080 120, 1500 280"
          stroke="#fde68a"
          strokeWidth="1.2"
          strokeOpacity="0.35"
        />
      </svg>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-5">
        {/* Left Editorial Column */}
        <div className="order-1 lg:order-1 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-white/10 px-4 py-1.5 text-[11px] font-extrabold tracking-[0.2em] text-amber-300 uppercase backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
            <GraduationCap size={14} />
            <span>Admissions Open • {SCHOOL_INFO.grades}</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.07] tracking-tight text-white sm:text-5xl lg:text-[58px]">
            J.S. International{" "}
            <span className="block font-editorial text-5xl italic font-bold text-amber-300 sm:text-6xl lg:text-[66px]">
              School
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-lg font-semibold leading-snug text-emerald-50 sm:text-xl">
            {SCHOOL_INFO.tagline}
          </p>

          <p className="mt-3 max-w-xl text-sm leading-7 text-emerald-100/80 sm:text-base">
            We believe in nurturing young minds through English-medium quality
            education, strong human values, and engaging learning experiences —
            inspiring every learner to <strong className="text-amber-300">{SCHOOL_INFO.motto}</strong>.
          </p>

          {/* Trust & Location Pill */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5 rounded-2xl border border-amber-300/25 bg-white/[0.07] px-4 py-3 backdrop-blur-md">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-emerald-950 shadow-sm">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-[10px] font-extrabold tracking-[0.16em] text-amber-300 uppercase">
                  Trust &amp; Heritage
                </p>
                <p className="text-xs font-semibold text-white sm:text-sm">
                  {SCHOOL_INFO.trust}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/[0.05] px-4 py-3 text-xs text-emerald-100/90 backdrop-blur-md">
              <MapPin size={16} className="shrink-0 text-amber-300" />
              <span>Berachampa, West Bengal</span>
            </div>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenAdmission}
              className="btn-gold cursor-pointer"
            >
              <span>Apply for Admission</span>
              <ArrowRight size={17} />
            </button>

            <a
              href="#welcome-jsis"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-300 hover:bg-white/15"
            >
              <span>Explore Campus</span>
              <Sparkles size={15} className="text-amber-300" />
            </a>

            <Link
              to="/disclosure"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-bold tracking-wider text-amber-200 uppercase underline-offset-4 transition hover:text-amber-300 hover:underline"
            >
              Public Disclosure <ArrowRight size={13} />
            </Link>
          </div>

          {/* Verified Snapshot Bar */}
          <div className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-white/15 rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-md">
            {HERO_PILLARS.map((item) => (
              <div key={item.label} className="px-3 first:pl-1 last:pr-1">
                <p className="text-sm font-extrabold text-amber-300 sm:text-lg">
                  {item.value}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-emerald-100/75 sm:text-xs">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Showcase Slider Column */}
        <div className="order-2 lg:order-2 lg:col-span-5"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            {/* Gold backplate accent */}
            <div
              className="pointer-events-none absolute -top-3 -right-3 h-full w-full rounded-[38px] rounded-tl-[110px] border border-amber-300/40 bg-gradient-to-br from-amber-400/20 to-transparent"
              aria-hidden="true"
            />

            {/* Floating Credential Badges */}
            <div className="animate-float-slow relative z-20 mb-3 inline-flex items-center gap-2.5 rounded-2xl border border-amber-300/40 bg-white px-4 py-2.5 text-emerald-950 shadow-xl sm:absolute sm:-top-5 sm:-left-6 sm:mb-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-900 text-amber-300">
                <BookOpen size={17} />
              </div>
              <div>
                <p className="text-xs font-extrabold leading-tight">
                  English Medium
                </p>
                <p className="text-[10px] font-semibold text-slate-500">
                  Knowledge • Imagination • Innovation
                </p>
              </div>
            </div>

            <div className="animate-float-slow relative z-20 mb-3 ml-auto hidden items-center gap-2 rounded-2xl border border-amber-300/40 bg-emerald-950/95 px-4 py-2.5 text-white shadow-xl backdrop-blur-md sm:absolute sm:top-10 sm:-right-5 sm:mb-0 sm:inline-flex">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-400 text-emerald-950">
                <Award size={14} />
              </span>
              <div>
                <p className="text-xs font-extrabold leading-tight text-amber-300">
                  Human Ethos
                </p>
                <p className="text-[10px] text-emerald-100/80">
                  Integrity &amp; Excellence
                </p>
              </div>
            </div>

            {/* Arch Photo Frame */}
            <div className="relative z-10 overflow-hidden rounded-[34px] rounded-tl-[110px] border-2 border-amber-300/60 bg-emerald-950 p-2 shadow-2xl">
              <div className="relative h-[340px] w-full overflow-hidden rounded-[26px] rounded-tl-[102px] sm:h-[420px]">
                {/* Slide Counter */}
                <div className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-emerald-950/80 px-3 py-1 text-[11px] font-bold text-amber-300 backdrop-blur-md">
                  <Sparkles size={11} />
                  <span>
                    0{active + 1} / 0{total}
                  </span>
                </div>

                {HERO_SLIDES.map((slide, idx) => (
                  <div
                    key={slide.eyebrow}
                    className={`absolute inset-0 transition-all duration-700 ease-out ${
                      idx === active
                        ? "scale-100 opacity-100"
                        : "pointer-events-none scale-105 opacity-0"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#021d16] via-[#021d16]/30 to-transparent" />
                  </div>
                ))}

                {/* Caption Overlay */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-6">
                  <p className="text-[10px] font-extrabold tracking-[0.2em] text-amber-300 uppercase">
                    {current.eyebrow}
                  </p>
                  <h2 className="mt-1 text-lg font-extrabold leading-snug text-white sm:text-xl">
                    {current.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-emerald-100/85">
                    {current.text}
                  </p>
                </div>
              </div>
            </div>

            {/* Slider Controls Dock */}
            <div className="relative z-20 mt-4 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-md">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.eyebrow}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={`View slide ${idx + 1}: ${slide.title}`}
                    className={`h-11 w-14 cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${
                      idx === active
                        ? "scale-105 border-amber-400 opacity-100 shadow-sm"
                        : "border-transparent opacity-55 hover:opacity-90"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-amber-400 hover:text-emerald-950"
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-amber-400 text-emerald-950 transition hover:bg-amber-300"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

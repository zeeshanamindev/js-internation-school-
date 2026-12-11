import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  Scale,
  HeartHandshake,
  Globe,
  Users,
  Compass,
  ChevronLeft,
  ChevronRight,
  MessageSquareHeart,
  ArrowRight,
} from "lucide-react";

const ediImages = {
  banner:
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=85",
  classroom:
    "images/js_school12.JPG",
};

const gallerySlides = [
  {
    image:
      "images/js_school14.JPG",
    caption: "Students standing together in unity and respect on campus",
    tag: "Inclusive Community",
  },
  {
    image:
      "images/js_school17.JPG",
    caption: "Collaborative learning where every student voice is valued",
    tag: "Shared Growth",
  },
  {
    image:
      "images/js_school10.JPG",
    caption: "Open dialogue and mutual understanding across learners",
    tag: "Empathy & Care",
  },
];

const charterPillars = [
  {
    num: "01",
    icon: Scale,
    title: "Justice",
  },
  {
    num: "02",
    icon: HeartHandshake,
    title: "Equity",
  },
  {
    num: "03",
    icon: Globe,
    title: "Diversity",
  },
  {
    num: "04",
    icon: Users,
    title: "Inclusion",
  },
  {
    num: "05",
    icon: Compass,
    title: "Cultural Competence",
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

export default function EquityDiversity() {
  const [slideIndex, setSlideIndex] = useState(0);

  const prevSlide = () => {
    setSlideIndex((prev) =>
      prev === 0 ? gallerySlides.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setSlideIndex((prev) =>
      prev === gallerySlides.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) =>
        prev === gallerySlides.length - 1 ? 0 : prev + 1
      );
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = gallerySlides[slideIndex];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fdf7f2] text-slate-900">
      <SoftBackdrop />

      {/* Top Breadcrumb Banner  */}
      <section className="relative min-h-[195px] font-['Plus_Jakarta_Sans'] w-full overflow-hidden border-b border-emerald-950/20 bg-emerald-950 sm:min-h-[215px]">
        <img
          src={ediImages.banner}
          alt="Students learning together in a classroom at J.S. International School"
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
              <span>WHY CHOOSE US • INCLUSIVE COMMUNITY</span>
            </p>

            <h1 className="mt-1.5 text-2xl leading-[1.12] font-black tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Equity, Diversity &amp;{" "}
              <span className="text-yellow-400">Inclusion</span>
            </h1>

            <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-emerald-50/90 sm:text-sm lg:text-[15px]">
              Fostering empathy, open dialogue, and social justice so every
              member of our school community is seen, heard, and valued.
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
              Equity, Diversity &amp; Inclusion
            </span>
          </nav>
        </div>
      </section>

      {/* Classroom Showcase + Reflection Statement */}
      <section className="relative font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 pt-10 pb-8 lg:px-10 lg:pt-12">
        <div className="overflow-hidden rounded-3xl border border-amber-900/10 bg-white p-2.5 shadow-md">
          <div className="relative h-64 overflow-hidden rounded-2xl sm:h-80 lg:h-[420px]">
            <img
              src={ediImages.classroom}
              alt="Students engaged in classroom learning with teacher guidance"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-emerald-950/20 to-transparent" />
            <div className="absolute right-6 bottom-5 left-6 flex flex-col justify-between gap-2 text-white sm:flex-row sm:items-end">
              <div>
                <span className="inline-block rounded-full bg-yellow-400 px-3 py-1 text-[11px] font-extrabold tracking-wider text-emerald-950 uppercase">
                  Open Dialogue &amp; Respect
                </span>
                <p className="mt-2 text-base font-bold sm:text-xl">
                  Every Voice Matters in Building a Compassionate Generation
                </p>
              </div>
              <p className="text-xs font-medium text-emerald-100/90 sm:text-sm">
                J.S. International School
              </p>
            </div>
          </div>
        </div>

        {/* Reflection Banner */}
        <div className="mt-8 rounded-3xl border-2 border-yellow-400/70 bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 p-6 text-center text-white shadow-lg sm:p-8">
          <p className="mx-auto max-w-4xl text-base leading-7 font-bold text-yellow-300 sm:text-xl sm:leading-8">
            In these turbulent times, it is vital that as a community, we
            reflect on the consequences of global events.
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-amber-900/10 bg-white p-7 shadow-md sm:p-10">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-900 text-yellow-300">
              <MessageSquareHeart size={22} />
            </span>
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-amber-800/85 uppercase">
                Our Commitment
              </p>
              <h2 className="text-xl font-extrabold text-emerald-950 sm:text-2xl">
                Addressing Challenges Through Empathy &amp; Dialogue
              </h2>
            </div>
          </div>

          <div className="mt-4 h-1 w-16 rounded-full bg-yellow-400" />

          <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            <p>
              As a school, it is more crucial than ever to address the primary
              problems facing our kids, that include injustices, climate change,
              and hate speech.
            </p>
            <p>
              As a beacon of education, we recognize the importance of actively
              addressing injustice and inequality as a community of schools,
              both conceptually as well as through explicit teaching, and we
              adhere to open dialogue with our pupils, parents, and workers in
              order to better educate ourselves and each other and make a
              positive impact on the communities we serve.
            </p>
          </div>
        </div>
      </section>

      {/* Photo Slider + Deliberate Charter ("Justice, Equity, Diversity, Inclusion, Cultural Competence") */}
      <section className="relative font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 py-8 lg:px-10">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Interactive Photo Carousel */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-amber-900/10 bg-white p-3 shadow-md lg:col-span-6">
            <div className="relative h-72 overflow-hidden rounded-2xl sm:h-80 lg:h-96">
              {gallerySlides.map((slide, idx) => (
                <div
                  key={slide.image + idx}
                  className={`absolute inset-0 transition-all duration-700 ${
                    idx === slideIndex
                      ? "scale-100 opacity-100"
                      : "pointer-events-none scale-105 opacity-0"
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.caption}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-transparent to-transparent" />
                </div>
              ))}

              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous photo"
                className="absolute top-1/2 left-3 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-emerald-950/70 text-white backdrop-blur-xs transition hover:bg-yellow-400 hover:text-emerald-950"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next photo"
                className="absolute top-1/2 right-3 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-emerald-950/70 text-white backdrop-blur-xs transition hover:bg-yellow-400 hover:text-emerald-950"
              >
                <ChevronRight size={20} />
              </button>

              <div className="absolute right-4 bottom-4 left-4 z-10 flex items-center justify-between gap-2 text-white">
                <p className="text-xs font-semibold sm:text-sm">
                  {currentSlide.caption}
                </p>
                <span className="shrink-0 rounded-full bg-yellow-400 px-3 py-1 text-[10px] font-extrabold tracking-wider text-emerald-950 uppercase">
                  {currentSlide.tag}
                </span>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-center gap-2 py-1">
              {gallerySlides.map((slide, idx) => (
                <button
                  type="button"
                  key={slide.tag + idx}
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === slideIndex
                      ? "w-7 bg-emerald-800"
                      : "w-2 bg-amber-900/25"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Gold Charter Box */}
          <div className="flex flex-col justify-center rounded-3xl border-2 border-yellow-400 bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-500 p-7 text-emerald-950 shadow-xl sm:p-9 lg:col-span-6">
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.2em] text-emerald-950/80 uppercase">
              <Sparkles size={14} />
              <span>Our Explicit &amp; Deliberate Charter</span>
            </p>

            <h2 className="mt-2 text-xl leading-snug font-black text-emerald-950 sm:text-2xl">
              We have an explicit and deliberate charter that focuses on:
            </h2>

            <div className="mt-6 space-y-3">
              {charterPillars.map(({ num, icon: Icon, title }) => (
                <div
                  key={title}
                  className="flex items-center justify-between rounded-2xl border border-emerald-950/15 bg-white/90 px-4 py-3 shadow-2xs transition hover:translate-x-1 hover:bg-white"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-900 text-yellow-300">
                      <Icon size={18} />
                    </span>
                    <span className="text-sm font-extrabold text-emerald-950 sm:text-base">
                      {title}
                    </span>
                  </div>
                  <span className="text-xs font-extrabold text-emerald-900/60">
                    {num}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Educator & Staff Commitment Statement */}
      <section className="relative font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 pt-4 pb-16 lg:px-10 lg:pb-24">
        <div className="rounded-3xl border-2 border-yellow-400/70 bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-950 p-7 text-white shadow-xl sm:p-10">
          <p className="text-sm leading-7 font-medium text-emerald-50/95 sm:text-base sm:leading-8">
            <strong className="font-extrabold text-yellow-300">
              J.S. International School
            </strong>{" "}
            educators and staff recognize the value of having a diverse and
            inclusive school community and work to ensure that all members of the
            community are seen, heard, and valued. Our faculty are engaged in
            ongoing Professional Development and Training to better understand and
            build on the strengths of belonging to a multicultural, diverse and
            inclusive community. The training focuses on further developing
            empathy &amp; resilience in the face of challenges, and helps to
            build confidence in our faculty&apos;s skills to adapt to an
            ever-changing world. This work directly leads to building the same
            skills in our students. The Social Justice Standards are critical for
            ensuring we develop and foster a more equitable and just school
            across all divisions and areas of school life.
          </p>

          <div className="mt-7 flex justify-end">
            <Link
              to="/education-at-jsi"
              className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 text-sm font-extrabold text-emerald-950 transition hover:bg-yellow-300"
            >
              <span>Explore Education at JSI</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
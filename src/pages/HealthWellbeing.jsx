import React, { useEffect, useState } from "react";

const HERO_BANNER_BG =
  "https://jsinternationalschool.in/wp-content/uploads/2025/10/JS-International-school-39.jpeg";

const CLASSROOM_IMAGE_URL = "https://jsinternationalschool.in/wp-content/uploads/2025/10/JS-International-school-39.jpeg";

export default function ParentInvolvementPage() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 240);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className="min-h-screen bg-[#fafaf8] text-slate-800 antialiased"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(15, 23, 42, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.03) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      {/* Hero Banner Starting Directly With Breadcrumb */}
      <section
        id="top"
        className="relative overflow-hidden border-b border-slate-200/80 bg-[#0b261d] text-white"
      >
        {/* Subtle Background Image & Dark Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity"
          style={{ backgroundImage: `url(${HERO_BANNER_BG})` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071f17]/95 via-[#0b2a20]/85 to-[#082219]/80"
          aria-hidden="true"
        />

        {/* Subtle Architectural Line Accents inside Hero */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "120px 100%",
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 py-11 sm:px-6 md:flex-row md:items-center md:py-14">
          <div className="max-w-2xl">
            <div className="mb-2.5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-300">
              <span>&#10022;</span>
              <span>About J.S. International School</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-[2.7rem] md:leading-tight">
              Parent &amp; <span className="text-amber-400">Involvement</span>
            </h1>

            <p className="mt-2.5 text-sm text-slate-200/90 sm:text-base">
              Clarity of purpose uniting school and home through mutual respect, trust, and active partnership.
            </p>
          </div>

          {/* Pill Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="self-start rounded-full border border-white/15 bg-black/35 px-4 py-2 text-xs shadow-sm backdrop-blur-md md:self-center"
          >
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <a
                  href="#home"
                  className="font-medium text-amber-300 transition hover:text-amber-200 hover:underline"
                >
                  Home
                </a>
              </li>
              <li className="text-slate-400" aria-hidden="true">
                /
              </li>
              <li>
                <a
                  href="#about"
                  className="font-medium text-amber-300 transition hover:text-amber-200 hover:underline"
                >
                  About
                </a>
              </li>
              <li className="text-slate-400" aria-hidden="true">
                /
              </li>
              <li className="font-semibold text-white" aria-current="page">
                Parent-Involvement
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Main Content */}
      <main id="home" className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Framed Classroom Image with Lined Corner Accents */}
        <div className="relative rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:p-4">
          <div className="overflow-hidden rounded-xl border border-slate-100 bg-slate-100">
            <img
              src={CLASSROOM_IMAGE_URL}
              alt="Primary classroom with painted rainbow, balloons, birds, and backpacks at J.S. International School"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </div>

        {/* Intro Statement with Subtle Horizontal Rule Lines */}
        <section
          aria-label="Partnership Overview"
          className="relative mx-auto mt-10 max-w-3xl border-y border-slate-200/90 py-7 text-center"
        >
          <p className="text-base font-semibold leading-relaxed text-slate-900 sm:text-lg">
            At J.S. International School, we recognize parents&apos; role as partners in the education of the children in our care.
          </p>
          <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            We strive to create an environment where parents feel welcome and valued and where a high level of trust exists between school and home. Through out their education, it is crucial that children see their parents and teachers in mutually respectful, supportive roles.
          </p>
        </section>

        {/* Clean Light Cards with Subtle Lining & Accent Borders */}
        <div className="mt-10 space-y-7">
          {/* Card 1: PTA */}
          <section
            aria-labelledby="pta-heading"
            className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_20px_rgb(0,0,0,0.025)] transition hover:border-amber-400/60 sm:p-8"
          >
            {/* Left Accent Line */}
            <div
              className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-amber-400 to-emerald-800"
              aria-hidden="true"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-600">
                  01 &mdash; Community &amp; Spirit
                </span>
                <h2
                  id="pta-heading"
                  className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
                >
                  Parent Teacher Association (PTA)
                </h2>
              </div>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                School Community
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              The Parent Teacher Association (PTA) are an essential part of the running of and supporting JSIS in its school spirit and community building. The executive committee of the PTA supports different school activities. It also plans social events for the school community.
            </p>
          </section>

          {/* Card 2: Parent As Partners & Education Sessions */}
          <section
            aria-labelledby="partners-heading"
            className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_20px_rgb(0,0,0,0.025)] transition hover:border-amber-400/60 sm:p-8"
          >
            {/* Left Accent Line */}
            <div
              className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-emerald-800 to-amber-500"
              aria-hidden="true"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-800">
                  02 &mdash; Workshops &amp; Dialogue
                </span>
                <h2
                  id="partners-heading"
                  className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
                >
                  Parent As Partners &amp; Education Sessions
                </h2>
              </div>
              <span className="rounded-full border border-amber-200/80 bg-amber-50/70 px-3 py-1 text-xs font-medium text-amber-800">
                Open Sessions
              </span>
            </div>

            <div className="mt-5 grid gap-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              <div className="rounded-xl border border-slate-100 bg-[#fcfcfb] p-4">
                <p>
                  Over the course of the school year, there will be several occasions for parents to come into school to attend workshops and information sessions on different aspects of education. The goal is to gain a better understanding of current practices and also give parents strategies to support their children at home.
                </p>
              </div>

              <div className="rounded-xl border border-slate-100 bg-[#fcfcfb] p-4">
                <p>
                  Parent as Partners Sessions are ways for parents to stay up-to-date with information. Principal often invited to discuss daily life in an Elementary and Middle Schools. To know about the new initiatives, they can join the open sessions with the Board of Trustees or attend the Head of School&apos;s Hall meeting to discuss the school&apos;s new strategies.
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-amber-200/70 bg-amber-50/50 p-4 text-slate-800">
                <span className="mt-0.5 text-amber-600" aria-hidden="true">
                  &#10022;
                </span>
                <p className="font-medium">
                  We offer plenty of opportunities to learn about our school, culture, and vision. Parents are encouraged to contribute their time and talent to our community.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Floating Scroll-to-Top Button */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-5 right-5 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-md transition hover:-translate-y-0.5 hover:border-amber-400 hover:text-slate-950"
        >
          &#8593;
        </button>
      )}
    </div>
  );
}

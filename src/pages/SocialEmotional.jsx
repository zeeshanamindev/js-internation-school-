import React, { useEffect, useState } from "react";

const HERO_BANNER_BG =
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80";

const GRADUATION_IMAGE_URL = "images/js_school14.JPG";

const SEE_PILLARS = [
  {
    title: "Social Awareness",
    description:
      "Understanding social cues, recognizing emotions in oneself and others, and appreciating diverse perspectives.",
  },
  {
    title: "Emotional Regulation",
    description:
      "Developing healthy coping mechanisms for managing stress, anger, and frustration.",
  },
  {
    title: "Self-Compassion",
    description:
      "Practicing kindness and understanding towards oneself, fostering resilience in the face of challenges.",
  },
  {
    title: "Relationship Skills",
    description:
      "Building strong interpersonal relationships based on empathy, communication, and cooperation.",
  },
  {
    title: "Ethical Decision-Making",
    description:
      "Learning to make responsible choices that consider the well-being of oneself, others, and the community. This integrates seamlessly with human values of fairness, justice, and compassion.",
  },
];

const INTEGRATION_PRACTICES = [
  {
    title: "Weaving SEE principles into the curriculum",
    description:
      "We integrate social-emotional learning activities and ethical discussions across all subjects, not just as a standalone program.",
  },
  {
    title: "Creating a safe and supportive environment",
    description:
      "We foster a classroom climate where students feel comfortable expressing themselves, taking risks, and learning from mistakes.",
  },
  {
    title: "Modeling SEE behaviors",
    description:
      "Our teachers serve as role models, demonstrating empathy, respect, and ethical decision-making in their interactions with students and colleagues.",
  },
  {
    title: "Encouraging self-reflection",
    description:
      "We provide opportunities for students to reflect on their emotions, actions, and decision-making processes.",
  },
];

const SEE_BENEFITS = [
  {
    title: "Improved academic performance",
    description:
      "Studies show that students who develop strong social-emotional skills tend to perform better academically.",
  },
  {
    title: "Enhanced social skills",
    description:
      "Students learn to build healthy relationships, communicate effectively, and resolve conflicts peacefully.",
  },
  {
    title: "Stronger emotional well-being",
    description:
      "SEE Learning helps students manage stress, cope with challenges, and build resilience.",
  },
  {
    title: "Ethical decision-making",
    description:
      "Students develop the skills to make responsible choices that align with human values and contribute positively to their communities.",
  },
];

export default function SeeLearningPage() {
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
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity"
          style={{ backgroundImage: `url(${HERO_BANNER_BG})` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071f17]/95 via-[#0b2a20]/85 to-[#082219]/80"
          aria-hidden="true"
        />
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
              <span>J.S. International School</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-[2.5rem] md:leading-tight">
              Social, Emotional, and <span className="text-amber-400">Ethical Learning</span>
            </h1>

            <p className="mt-2.5 text-sm text-slate-200/90 sm:text-base">
              SEE Learning at J.S. International School &mdash; nurturing compassion, resilience, and responsible character.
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
                  href="#learning"
                  className="font-medium text-amber-300 transition hover:text-amber-200 hover:underline"
                >
                  Beyond-The-Classroom
                </a>
              </li>
              <li className="text-slate-400" aria-hidden="true">
                /
              </li>
              <li className="font-semibold text-white" aria-current="page">
                SEE-Learning
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Main Content */}
      <main id="home" className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Featured Photo Card */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:p-4">
          <div className="overflow-hidden rounded-xl border border-slate-100 bg-slate-100">
            <img
              src={GRADUATION_IMAGE_URL}
              alt="Students in graduation caps and gowns with certificates on stage at J.S. International School"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </div>

        {/* Intro Lead Section */}
        <section
          aria-labelledby="see-main-heading"
          className="mx-auto mt-10 max-w-4xl rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_20px_rgb(0,0,0,0.025)] sm:p-8"
        >
          <h2
            id="see-main-heading"
            className="border-b border-slate-100 pb-3.5 text-xl font-bold tracking-tight text-slate-900 underline decoration-amber-400 decoration-2 underline-offset-8 sm:text-2xl"
          >
            Social, Emotional, and Ethical Learning (SEE Learning) at J.S. International School
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            At J.S. International School, we understand that academic achievement is just one piece of the puzzle. We are committed to fostering the social, emotional, and ethical (SEE) development of our students alongside their academic growth.
          </p>
        </section>

        {/* Sections Stack */}
        <div className="mt-8 space-y-7">
          {/* What is SEE Learning? */}
          <section
            aria-labelledby="what-is-heading"
            className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_20px_rgb(0,0,0,0.025)] sm:p-8"
          >
            <div
              className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-amber-400 to-slate-700"
              aria-hidden="true"
            />
            <div className="border-b border-slate-100 pb-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-600">
                01 &mdash; Core Dimensions
              </span>
              <h3 id="what-is-heading" className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
                What is SEE Learning?
              </h3>
            </div>

            <ul className="mt-5 divide-y divide-slate-100 rounded-xl border border-slate-100 bg-[#fcfcfb]">
              {SEE_PILLARS.map((item) => (
                <li key={item.title} className="flex items-start gap-3 px-4 py-3.5 text-sm sm:text-[15px]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />
                  <p className="leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-900">{item.title}:</span>{" "}
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* How do we integrate SEE Learning? */}
          <section
            aria-labelledby="integrate-heading"
            className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_20px_rgb(0,0,0,0.025)] sm:p-8"
          >
            <div
              className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-slate-700 to-amber-500"
              aria-hidden="true"
            />
            <div className="border-b border-slate-100 pb-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
                02 &mdash; School Culture &amp; Pedagogy
              </span>
              <h3 id="integrate-heading" className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
                How do we integrate SEE Learning?
              </h3>
            </div>

            <ul className="mt-5 divide-y divide-slate-100 rounded-xl border border-slate-100 bg-[#fcfcfb]">
              {INTEGRATION_PRACTICES.map((item) => (
                <li key={item.title} className="flex items-start gap-3 px-4 py-3.5 text-sm sm:text-[15px]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-700" aria-hidden="true" />
                  <p className="leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-900">{item.title}:</span>{" "}
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* Benefits of SEE Learning */}
          <section
            aria-labelledby="benefits-heading"
            className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_20px_rgb(0,0,0,0.025)] sm:p-8"
          >
            <div
              className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-amber-500 to-slate-800"
              aria-hidden="true"
            />
            <div className="border-b border-slate-100 pb-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-600">
                03 &mdash; Student Outcomes
              </span>
              <h3 id="benefits-heading" className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
                Benefits of SEE Learning:
              </h3>
            </div>

            <ul className="mt-5 divide-y divide-slate-100 rounded-xl border border-slate-100 bg-[#fcfcfb]">
              {SEE_BENEFITS.map((item) => (
                <li key={item.title} className="flex items-start gap-3 px-4 py-3.5 text-sm sm:text-[15px]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />
                  <p className="leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-900">{item.title}:</span>{" "}
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>

            {/* Closing Note */}
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200/80 bg-amber-50/50 p-4 text-sm leading-relaxed text-slate-800 sm:text-[15px]">
              <span className="mt-0.5 text-amber-600" aria-hidden="true">
                &#10022;
              </span>
              <p className="font-medium">
                By nurturing the social, emotional, and ethical dimensions of our students, J.S. International School prepares them to not only excel academically but also to thrive as compassionate, responsible, and ethical individuals in an increasingly complex world.
              </p>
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

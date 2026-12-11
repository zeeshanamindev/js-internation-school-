import { Link } from "react-router-dom";

const coCurricularImages = {
  banner:
    "public/images/students-img.png",
  parade:
    "public/images/students-img.png",
  cultural:
    "https://jsinternationalschool.in/wp-content/uploads/2024/05/JS-International-School-27-2048x1363.webp",
  plantation:
    "images/js_school4.JPG",
  astronomy:
    "https://jsinternationalschool.in/wp-content/uploads/2024/04/DSC_7860-1024x1024.jpg",
  gathering:
    "images/A7408050.JPG",
  ptDrill:
    "images/js_school16.JPG",
};

const highlightPillars = [
  {
    badge: "Astronomy & Art",
    title: "Learning Beyond the Classroom",
    desc: "Our co-curricular activities create a bridge between academic learning and human values. Perhaps a student excels in science and joins the astronomy club. Here, they can not only learn about the wonders of the universe. Art enthusiasts can refine their skills in the art club, while incorporating human values of modesty and beauty of creation.",
    image: coCurricularImages.astronomy,
    alt: "Hands-on planetary and science model in classroom",
    reverse: false,
  },
  {
    badge: "Values & Purpose",
    title: "Where Dreams and Faith Flourish",
    desc: "At J.S. International School, co-curricular activities are not separate from academics; they are interwoven. This holistic approach allows students to not only excel in modern education but also develop a strong foundation in human values. We equip them with the knowledge, skills, and to become responsible global citizens who dream big, learn diligently, and serve their communities with compassion.",
    image: coCurricularImages.gathering,
    alt: "Students seated together during a school gathering",
    reverse: true,
  },
  {
    badge: "Holistic Wellness",
    title: "Building a Strong Foundation: Body, Mind, and Spirit",
    desc: "J.S. International School recognizes the importance of a well-balanced life. We offer activities that nurture the physical, mental, and spiritual well-being of our students. They can improve their physical fitness through Physical Training (PT) or develop inner peace and mindfulness through yoga. For those interested in sharpening their cognitive skills, we have programs like abacus and coding, which can enhance problem-solving abilities and logical thinking.",
    image: coCurricularImages.ptDrill,
    alt: "Students participating in outdoor drill and leadership ceremony",
    reverse: false,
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

function ArrowRightIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export default function CoCurricularPrograms() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fdf7f2] text-slate-900">
      <SoftBackdrop />

      {/* Top Breadcrumb Banner (Left Heading + Right Translucent Pill Trail) */}
      <section className="relative font-['Plus_Jakarta_Sans'] min-h-[195px] w-full overflow-hidden border-b border-emerald-950/20 bg-emerald-950 sm:min-h-[215px]">
        <img
          src={coCurricularImages.banner}
          alt="Students participating in co-curricular activities at J.S. International School"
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
              <span>BEYOND THE CLASSROOM • HOLISTIC GROWTH</span>
            </p>

            <h1 className="mt-1.5 text-2xl leading-[1.12] font-black tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Co-Curricular <span className="text-yellow-400">Programs</span>
            </h1>

            <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-emerald-50/90 sm:text-sm lg:text-[15px]">
              Dream, Serve, Shine — blending modern education with strong human
              values through vibrant activities.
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
              Beyond The Classroom
            </Link>
            <span className="text-white/55" aria-hidden="true">
              /
            </span>
            <span className="font-bold text-white" aria-current="page">
              Co-Curricular Programs
            </span>
          </nav>
        </div>
      </section>

      {/* Top Campus Showcase & Motto Banner */}
      <section className="relative font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 pt-10 pb-8 lg:px-10 lg:pt-12">
        <div className="overflow-hidden rounded-3xl border border-amber-900/10 bg-white p-2.5 shadow-md">
          <div className="relative h-64 overflow-hidden rounded-2xl sm:h-80 lg:h-[430px]">
            <img
              src={coCurricularImages.parade}
              alt="Student house captains and learners lined up on campus"
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/20 to-transparent" />
            <div className="absolute right-6 bottom-5 left-6 flex flex-col justify-between gap-2 text-white sm:flex-row sm:items-end">
              <div>
                <span className="inline-block rounded-full bg-yellow-400 px-3 py-1 text-[11px] font-extrabold tracking-wider text-emerald-950 uppercase">
                  Dream • Serve • Shine
                </span>
                <p className="mt-2 text-base font-bold sm:text-xl">
                  Empowering Self-Assured Learners with a Global Perspective
                </p>
              </div>
              <p className="text-xs font-medium text-emerald-100/90 sm:text-sm">
                J.S. International School
              </p>
            </div>
          </div>
        </div>

        {/* Motto Statement Box */}
        <div className="mt-8 rounded-3xl border-2 border-yellow-400/70 bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 p-7 text-center text-white shadow-xl sm:p-10">
          <p className="text-xs font-extrabold tracking-[0.22em] text-yellow-300 uppercase">
            Our Motto: Dream • Serve • Shine
          </p>

          <p className="mx-auto mt-4 max-w-4xl text-sm leading-7 text-emerald-50/95 sm:text-base sm:leading-8">
            At{" "}
            <strong className="font-extrabold text-yellow-300">
              J.S. International School
            </strong>
            , our motto is &ldquo;Dream, Serve, Shine&rdquo; and it is more than
            just words; it is a guiding spirit. We cultivate a unique learning
            environment that blends modern education with strong human values,
            empowering students to become self-assured individuals with a global
            perspective. Our co-curricular activities are the cornerstone of this
            philosophy, allowing students to embrace their dreams, deepen their
            knowledge, and serve their community.
          </p>
        </div>

        {/* Two-Photo Activity Row (Stage & Eco/Tree Plantation) */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-amber-900/10 bg-white p-2.5 shadow-md">
            <div className="relative h-60 overflow-hidden rounded-2xl sm:h-72">
              <img
                src={coCurricularImages.cultural}
                alt="Students performing creative and cultural activities"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/75 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 rounded-full bg-yellow-400 px-3.5 py-1 text-xs font-extrabold text-emerald-950">
                Creative &amp; Stage Expression
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-amber-900/10 bg-white p-2.5 shadow-md">
            <div className="relative h-60 overflow-hidden rounded-2xl sm:h-72">
              <img
                src={coCurricularImages.plantation}
                alt="Students and elders planting saplings for community service"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/75 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 rounded-full bg-emerald-900 px-3.5 py-1 text-xs font-extrabold text-yellow-300">
                Community &amp; Green Initiative
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Alternating Co-Curricular Feature Sections */}
      <section className="relative font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 pt-4 pb-16 lg:px-10 lg:pb-24">
        <div className="space-y-8">
          {highlightPillars.map(({ badge, title, desc, image, alt, reverse }) => (
            <article
              key={title}
              className="grid items-center gap-7 rounded-3xl border border-amber-900/10 bg-white p-6 shadow-md transition duration-300 hover:shadow-xl lg:grid-cols-12 lg:gap-9 lg:p-8"
            >
              <div
                className={`overflow-hidden rounded-2xl border border-amber-900/10 bg-[#fdf7f2] p-2 lg:col-span-5 ${
                  reverse ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <img
                  src={image}
                  alt={alt}
                  className="h-60 w-full rounded-xl object-cover sm:h-72"
                />
              </div>

              <div
                className={`lg:col-span-7 ${
                  reverse ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <span className="inline-block rounded-full bg-amber-100 px-3.5 py-1 text-xs font-extrabold tracking-wider text-emerald-950 uppercase">
                  {badge}
                </span>

                <h2 className="mt-3 text-2xl leading-snug font-black text-emerald-950 sm:text-3xl">
                  {title}
                </h2>

                <div className="mt-3 h-1 w-16 rounded-full bg-yellow-400" />

                <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                  {desc}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Callout Strip */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-3xl border border-yellow-400/70 bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 p-6 text-center text-white shadow-lg sm:flex-row sm:p-8 sm:text-left">
          <div>
            <p className="text-xs font-extrabold tracking-[0.2em] text-yellow-300 uppercase">
              Beyond Textbooks
            </p>
            <p className="mt-1.5 max-w-2xl text-sm leading-7 font-medium text-emerald-50/95 sm:text-base">
              Discover how academics, arts, sports, and values come together at
              J.S. International School.
            </p>
          </div>

          <Link
            to="/admission"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 text-sm font-extrabold text-emerald-950 transition hover:bg-yellow-300"
          >
            <span>Join J.S. International</span>
            <ArrowRightIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}
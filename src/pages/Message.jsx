import { Link } from "react-router-dom";
import {
  ChevronRight,
  Home,
  Quote,
  Award,
  Users,
  Sparkles,
} from "lucide-react";

const messageImages = {
  banner:
    "public/images/message_team.png",
  principal:
    "https://jsinternationalschool.in/wp-content/uploads/2025/07/Neepa-Quazi.jpg",
  secretary:
    "https://jsinternationalschool.in/wp-content/uploads/2025/07/Secretary.jpeg",
};

const principalParagraphs = [
  "Warm greetings to every student, parent, and well-wisher of J.S. International School. Since our inception, we have stayed focused on upholding strong academic standards while nurturing a welcoming, value-driven campus.",
  "True education goes far beyond exam scores—it prepares young minds for a meaningful life and bright future. I take immense pride in our learners who put sincere effort into academics as well as co-curricular pursuits.",
  "Our goal is to shape thoughtful, resilient individuals ready to serve society and the nation with courage, balance, and dedication.",
  "With a committed faculty guiding students through modern skills and a supportive environment, every child has the space to discover and reach their potential. May guidance and wisdom always stay with our school community.",
];

const secretaryParagraphs = [
  "J.S. International School is a cherished vision brought to life through dedication, persistence, and collective effort. We are grateful to be part of an institution known locally for learning and cultural values.",
  "We strive to cultivate capable citizens, professionals, and leaders by encouraging physical vitality, mental well-being, and balanced all-round growth.",
  "By bringing together academics, sports, and co-curricular activities in a healthy setting, we motivate students to aim high and bring out their best.",
  "Teaching children how to think critically—rather than merely what to think—is central to our approach, combining knowledge, imagination, and innovation to support learners at every level.",
  "Educating the mind without shaping the heart leaves growth incomplete. Alongside modern learning and global awareness, we keep human values at the core of everything we do.",
  "When dedicated educators, supportive management, and involved families work together, a truly child-centered school thrives. Through shared effort, we look forward to empowering tomorrow's leaders.",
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

export default function Message() {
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
        Message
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
        Message
      </span>
    </nav>
  </div>
</section>
      {/* Page Heading & Group Showcase Strip */}
      <section className="relative font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 pt-10 pb-8 lg:px-10 lg:pt-12">
        <div className="mb-8 text-center">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.22em] text-amber-800/85 uppercase">
            <Sparkles size={14} className="text-emerald-700" />
            <span>Leadership Words</span>
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Messages from <span className="text-emerald-800">Leadership</span>
          </h1>

          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-yellow-400" />

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Insights on character, academic excellence, and holistic growth from
            our school leadership.
          </p>
        </div>

        {/* Community Moment Strip */}
        <div className="overflow-hidden rounded-3xl border border-amber-900/10 bg-white p-2.5 shadow-md">
          <div className="relative h-60 overflow-hidden rounded-2xl sm:h-80 lg:h-96">
            <img
              src={messageImages.banner}
              alt="J.S. International School students and educators together"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-emerald-950/20 to-transparent" />
            <div className="absolute right-6 bottom-5 left-6 flex flex-col justify-between gap-2 text-white sm:flex-row sm:items-end">
              <div>
                <span className="inline-block rounded-full bg-yellow-400 px-3 py-1 text-[11px] font-extrabold tracking-wider text-emerald-950 uppercase">
                  United in Purpose
                </span>
                <p className="mt-2 text-base font-bold sm:text-xl">
                  Inspiring Confident Learners &amp; Compassionate Citizens
                </p>
              </div>
              <p className="text-xs font-medium text-emerald-100/90 sm:text-sm">
                J.S. International School
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Leadership Messages */}
      <section className="relative font-['Plus_Jakarta_Sans'] z-10 mx-auto max-w-7xl px-6 pt-4 pb-16 lg:px-10 lg:pb-24">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* PRINCIPAL'S MESSAGE */}
          <article className="flex flex-col overflow-hidden rounded-3xl border border-amber-900/10 bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="relative h-72 w-full overflow-hidden bg-emerald-950 sm:h-80">
              <img
                src={messageImages.principal}
                alt="Principal Neepa Quazi"
                className="h-full w-full object-cover object-top transition duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 flex items-center gap-2 rounded-full border border-yellow-300/40 bg-emerald-950/80 px-4 py-1.5 text-xs font-bold tracking-wider text-yellow-300 uppercase backdrop-blur-xs">
                <Award size={14} />
                <span>Academic Leadership</span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-black tracking-wide text-emerald-900 uppercase sm:text-2xl">
                      Principal&apos;s Message
                    </h2>
                    <div className="mt-2.5 h-1 w-14 rounded-full bg-yellow-400" />
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-emerald-900">
                    <Quote size={18} />
                  </span>
                </div>

                <div className="mt-6 space-y-4 text-sm leading-7 text-slate-600 sm:text-[15px] sm:leading-8">
                  {principalParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-amber-900/10 bg-[#fdf7f2] p-5">
                <p className="text-xs font-bold tracking-widest text-amber-800 uppercase">
                  Principal
                </p>
                <p className="mt-1 text-lg font-extrabold text-emerald-950">
                  Neepa Quazi
                </p>
                <p className="text-xs font-semibold text-slate-600">
                  J.S. International School
                </p>
              </div>
            </div>
          </article>

          {/* FROM THE SECRETARY DESK */}
          <article className="flex flex-col overflow-hidden rounded-3xl border border-amber-900/10 bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="relative h-72 w-full overflow-hidden bg-emerald-950 sm:h-80">
              <img
                src={messageImages.secretary}
                alt="Secretary Anisur Rahaman"
                className="h-full w-full object-cover object-top transition duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 flex items-center gap-2 rounded-full border border-yellow-300/40 bg-emerald-950/80 px-4 py-1.5 text-xs font-bold tracking-wider text-yellow-300 uppercase backdrop-blur-xs">
                <Users size={14} />
                <span>Management &amp; Vision</span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-black tracking-wide text-emerald-900 uppercase sm:text-2xl">
                      From The Secretary Desk
                    </h2>
                    <div className="mt-2.5 h-1 w-14 rounded-full bg-yellow-400" />
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-emerald-900">
                    <Quote size={18} />
                  </span>
                </div>

                <div className="mt-6 space-y-4 text-sm leading-7 text-slate-600 sm:text-[15px] sm:leading-8">
                  {secretaryParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-amber-900/10 bg-[#fdf7f2] p-5">
                <p className="text-xs font-bold tracking-widest text-amber-800 uppercase">
                  Secretary
                </p>
                <p className="mt-1 text-lg font-extrabold text-emerald-950">
                  Anisur Rahaman
                </p>
                <p className="text-xs font-semibold text-slate-600">
                  J.S. International School
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
import { Link } from "react-router-dom";
import {
  Sparkles,
  Users,
  HeartHandshake,
  CalendarDays,
  BookOpenCheck,
  MessageSquareHeart,
  CheckCircle2,
} from "lucide-react";

const BANNER_BG =
  "https://jsinternationalschool.in/wp-content/uploads/2025/10/JS-International-school-21.jpeg";

const CAMPUS_IMAGE =
  "https://jsinternationalschool.in/wp-content/uploads/2024/04/JS-International-School-23-1024x1024.webp";

const PARTNERSHIP_HIGHLIGHTS = [
  {
    icon: CalendarDays,
    title: "Workshops & Info Sessions",
    text: "Regular school-year workshops helping parents understand classroom practices and effective home support strategies.",
  },
  {
    icon: MessageSquareHeart,
    title: "Parent as Partners Sessions",
    text: "Interactive dialogues with the Principal covering daily life across Elementary and Middle School grades.",
  },
  {
    icon: BookOpenCheck,
    title: "Board & Hall Meetings",
    text: "Open sessions with the Board of Trustees and Head of School's Hall meetings to explore upcoming initiatives.",
  },
];

export default function ParentalInvolvement() {
  return (
    <main className="min-h-screen bg-[#fdfaf3] font-['Plus_Jakarta_Sans'] text-slate-800">
      {/* Top Page Banner with Right-Aligned Glass Breadcrumb (Matching Reference) */}
      <section className="relative overflow-hidden bg-[#063f2e] text-white">
        {/* Subtle Background Image + Emerald Gradient Overlay */}
        <img
          src={BANNER_BG}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-luminosity"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#053627]/95 via-[#094e39]/90 to-[#063f2e]/95"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:px-10 lg:py-14">
          {/* Left Banner Title */}
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-[0.18em] text-yellow-300 uppercase">
              <span>✦</span>
              <span>BEYOND THE CLASSROOM</span>
            </p>

            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Parental <span className="text-yellow-400">Involvement</span>
            </h1>

            <p className="mt-2.5 text-sm leading-relaxed text-emerald-100/90 sm:text-base">
              Building a trusted, mutually respectful partnership between school
              and home to nurture every learner.
            </p>
          </div>

          {/* Right Pill Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="w-fit shrink-0 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-xs font-semibold backdrop-blur-md sm:text-sm"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  to="/"
                  className="cursor-pointer text-yellow-300 transition hover:text-yellow-200 hover:underline"
                >
                  Home
                </Link>
              </li>
              <li className="text-emerald-200/70">/</li>
              <li>
                <Link
                  to="/co-curricular-programs"
                  className="cursor-pointer text-yellow-300 transition hover:text-yellow-200 hover:underline"
                >
                  Beyond The Classroom
                </Link>
              </li>
              <li className="text-emerald-200/70">/</li>
              <li aria-current="page" className="font-bold text-white">
                Parental Involvement
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Section 1: Intro Header + Framed Image Showcase */}
      <section className="mx-auto max-w-6xl px-5 pt-12 pb-10 sm:px-8 lg:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.18em] text-[#064e3b] uppercase">
            <Sparkles size={14} className="text-amber-500" />
            <span>HOME &amp; SCHOOL PARTNERSHIP</span>
          </p>

          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Partners in Your Child&apos;s Education
          </h2>

          <div className="mx-auto mt-3.5 h-1 w-16 rounded-full bg-yellow-400" />

          <p className="mt-6 text-base leading-relaxed font-semibold text-slate-800 sm:text-lg">
            At J.S. International School, we recognize parents&apos; role as
            partners in the education of the children in our care.
          </p>

          <p className="mt-3.5 text-sm leading-7 text-slate-600 sm:text-base">
            We strive to create an environment where parents feel welcome and
            valued and where a high level of trust exists between school and
            home. Through out their education, it is crucial that children see
            their parents and teachers in mutually respectful, supportive roles.
          </p>
        </div>

        {/* Framed Emerald Showcase Card (Matching Reference Lower Card Style) */}
        <div className="mt-10 rounded-3xl bg-[#0a523c] p-4 shadow-xl sm:p-6 lg:p-8">
          <div className="relative overflow-hidden rounded-2xl border-2 border-yellow-400/70 bg-emerald-950">
            <img
              src={CAMPUS_IMAGE}
              alt="Colorful classroom mural and learning environment at J.S. International School"
              className="max-h-[470px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#042f23]/80 via-transparent to-transparent" />

            {/* Floating Bottom Badge */}
            <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-3 sm:right-6 sm:bottom-6 sm:left-6">
              <div className="rounded-xl border border-white/15 bg-[#063f2e]/90 px-4 py-2.5 text-white backdrop-blur-md">
                <p className="text-[11px] font-bold tracking-wider text-yellow-300 uppercase">
                  J.S. International School
                </p>
                <p className="text-xs font-semibold text-emerald-50 sm:text-sm">
                  Where Parents &amp; Educators Work Together for Every Learner
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-400 px-3.5 py-1.5 text-xs font-extrabold text-slate-950 shadow-md">
                <HeartHandshake size={14} />
                <span>Mutual Trust &amp; Support</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: PTA & Parent As Partners Cards */}
      <section className="mx-auto max-w-6xl px-5 pt-4 pb-16 sm:px-8 lg:pb-20">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Card: Parent Teacher Association (PTA) */}
          <div className="flex flex-col justify-between rounded-3xl border border-emerald-900/10 bg-white p-7 shadow-lg shadow-emerald-950/5 sm:p-8 lg:col-span-5">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#064e3b] text-yellow-300 shadow-sm">
                <Users size={24} />
              </div>

              <p className="mt-5 text-xs font-extrabold tracking-[0.16em] text-amber-600 uppercase">
                COMMUNITY &amp; SPIRIT
              </p>

              <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900">
                Parent Teacher Association (PTA)
              </h3>

              <div className="mt-3 h-1 w-12 rounded-full bg-yellow-400" />

              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-[15px]">
                The Parent Teacher Association (PTA) are an essential part of
                the running of and supporting JSIS in its school spirit and
                community building. The executive committee of the PTA supports
                different school activities. It also plans social events for the
                school community.
              </p>
            </div>

            <div className="mt-6 space-y-2.5 rounded-2xl border border-emerald-900/10 bg-emerald-50/60 p-4">
              <div className="flex items-center gap-2.5 text-xs font-bold text-[#064e3b] sm:text-sm">
                <CheckCircle2 size={16} className="shrink-0 text-amber-600" />
                <span>Supports school activities &amp; student initiatives</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-bold text-[#064e3b] sm:text-sm">
                <CheckCircle2 size={16} className="shrink-0 text-amber-600" />
                <span>Plans engaging social events for our school family</span>
              </div>
            </div>
          </div>

          {/* Right Card: Parent As Partners & Education Sessions */}
          <div className="rounded-3xl bg-gradient-to-br from-[#063f2e] via-[#0a523c] to-[#063f2e] p-7 text-white shadow-xl sm:p-9 lg:col-span-7">
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.16em] text-yellow-300 uppercase">
              <Sparkles size={13} />
              <span>COLLABORATIVE LEARNING</span>
            </p>

            <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Parent As Partners &amp;{" "}
              <span className="text-yellow-400">Education Sessions</span>
            </h3>

            <div className="mt-3 h-1 w-14 rounded-full bg-yellow-400" />

            <div className="mt-5 space-y-4 text-sm leading-7 text-emerald-50/95 sm:text-[15px]">
              <p>
                Over the course of the school year, there will be several
                occasions for parents to come into school to attend workshops and
                information sessions on different aspects of education. The goal
                is to gain a better understanding of current practices and also
                give parents strategies to support their children at home.
              </p>

              <p>
                Parent as Partners Sessions are ways for parents to stay
                up-to-date with information. Principal often invited to discuss
                daily life in an Elementary and Middle Schools. To know about
                the new initiatives, they can join the open sessions with the
                Board of Trustees or attend the Head of School&apos;s Hall
                meeting to discuss the school&apos;s new strategies.
              </p>
            </div>

            {/* 3 Mini Highlight Tiles */}
            <div className="mt-6 grid gap-3.5 sm:grid-cols-3">
              {PARTNERSHIP_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400 text-slate-950">
                      <Icon size={18} />
                    </div>
                    <h4 className="mt-3 text-xs font-extrabold text-yellow-300 sm:text-sm">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-emerald-100/90">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Closing Callout Strip */}
            <div className="mt-6 rounded-2xl border border-yellow-400/35 bg-yellow-400/15 px-4 py-3.5 text-xs font-semibold leading-relaxed text-yellow-100 sm:text-sm">
              We offer plenty of opportunities to learn about our school,
              culture, and vision. Parents are encouraged to contribute their
              time and talent to our community.
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
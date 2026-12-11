import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  MessageSquareHeart,
  Quote,
  Users,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { SCHOOL_INFO } from "../data/schoolData";

const COMMUNITY_VOICES = [
  {
    type: "Academic Leadership",
    name: SCHOOL_INFO.principal.name,
    role: `Principal (${SCHOOL_INFO.principal.qualification})`,
    avatar: SCHOOL_INFO.principal.image,
    quote: SCHOOL_INFO.principal.quote,
  },
  {
    type: "Management & Vision",
    name: SCHOOL_INFO.secretary.name,
    role: "Secretary, J.S. International School",
    avatar: SCHOOL_INFO.secretary.image,
    quote: SCHOOL_INFO.secretary.quote,
  },
  {
    type: "Parent-School Partnership",
    name: "Parent Teacher Association (PTA)",
    role: "School Spirit & Community Building",
    icon: Users,
    quote:
      "At J.S. International School, parents are recognized as true partners. Through PTA collaboration, workshops, and Parent as Partners sessions, families and educators work together in mutual trust and respect for every learner.",
  },
];

const PARENT_PARTNERSHIP_HIGHLIGHTS = [
  {
    icon: Users,
    title: "Active PTA Community",
    desc: "Our Parent Teacher Association supports school activities and organizes welcoming social events for JSIS families.",
  },
  {
    icon: MessageSquareHeart,
    title: "Parent as Partners Sessions",
    desc: "Interactive sessions with the Principal and open discussions on daily student life across elementary and middle school.",
  },
  {
    icon: HeartHandshake,
    title: "Workshops & Hall Meetings",
    desc: "Regular workshops sharing practical home-support strategies alongside open Board and Head of School dialogues.",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const current = COMMUNITY_VOICES[active];

  const prev = () =>
    setActive((i) => (i === 0 ? COMMUNITY_VOICES.length - 1 : i - 1));
  const next = () =>
    setActive((i) => (i + 1) % COMMUNITY_VOICES.length);

  return (
    <section
      id="community-voices"
      className="bg-architectural-grid relative overflow-hidden bg-ivory-100 py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Parent Partnership & Leadership Voices"
            title="A Trusted Bond Between"
            accent="Home & School"
            description="When dedicated educators, supportive leadership, and involved parents work together, every child thrives in confidence and character."
          />
        </Reveal>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive Quote Spotlight */}
          <Reveal className="lg:col-span-7">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[32px] border border-amber-400/50 bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-950 p-7 text-white shadow-emerald sm:p-10">
              <div
                className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-amber-400/15 blur-3xl"
                aria-hidden="true"
              />

              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-400/15 px-3.5 py-1 text-[11px] font-extrabold tracking-widest text-amber-300 uppercase">
                    {current.type}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-400 text-emerald-950 shadow-md">
                    <Quote size={20} />
                  </span>
                </div>

                <blockquote className="mt-7 font-editorial text-2xl italic leading-relaxed text-white sm:text-[28px]">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
                <div className="flex items-center gap-3.5">
                  {current.avatar ? (
                    <img
                      src={current.avatar}
                      alt={current.name}
                      className="h-14 w-14 rounded-2xl object-cover object-top ring-2 ring-amber-400"
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-emerald-950">
                      <Users size={24} />
                    </div>
                  )}
                  <div>
                    <p className="text-base font-extrabold text-white">
                      {current.name}
                    </p>
                    <p className="text-xs font-medium text-amber-200">
                      {current.role}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous reflection"
                    className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-amber-400 hover:text-emerald-950"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next reflection"
                    className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-amber-400 text-emerald-950 transition hover:bg-amber-300"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Parent Partnership Cards */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {PARENT_PARTNERSHIP_HIGHLIGHTS.map(
              ({ icon: Icon, title, desc }, idx) => (
                <Reveal key={title} delay={idx * 80}>
                  <div className="flex items-start gap-4 rounded-3xl border border-emerald-900/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-lg sm:p-6">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-900 text-amber-300">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="text-base font-extrabold text-emerald-950 sm:text-lg">
                        {title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            )}

            <Reveal delay={240}>
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-emerald-900/10 bg-emerald-50/80 px-5 py-4">
                <p className="text-xs font-bold text-emerald-950 sm:text-sm">
                  Learn how parents collaborate with JSIS educators
                </p>
                <Link
                  to="/parental-involvement"
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-extrabold text-emerald-800 hover:text-amber-700 sm:text-sm"
                >
                  <span>Read More</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import { ArrowRight, Phone, Quote, Sparkles } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { SCHOOL_IMAGES, SCHOOL_INFO } from "../data/schoolData";

export default function WelcomeSection() {
  return (
    <section
      id="welcome-jsis"
      className="relative overflow-hidden bg-white py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-amber-100/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-emerald-50 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
        {/* Left Framed Editorial Photo */}
        <Reveal className="lg:col-span-6">
          <div className="relative pb-6 pr-4 sm:pr-6">
            <div
              className="absolute right-0 bottom-0 h-52 w-52 rounded-3xl bg-gradient-to-br from-amber-300 to-amber-500 opacity-90"
              aria-hidden="true"
            />
            <div className="relative z-10 overflow-hidden rounded-[28px] border-4 border-white bg-emerald-950 shadow-2xl">
              <img
                src={SCHOOL_IMAGES.welcomeSec}
                alt="Students learning at J.S. International School"
                className="h-[340px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[450px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/75 via-transparent to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4 text-white">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-[10px] font-extrabold tracking-widest text-emerald-950 uppercase">
                    <Sparkles size={11} />
                    <span>{SCHOOL_INFO.motto}</span>
                  </span>
                  <p className="mt-2 text-sm font-bold sm:text-base">
                    Compassionate Learning, Confident Character
                  </p>
                </div>
              </div>
            </div>

            {/* Principal Spotlight Card */}
            <div className="relative z-20 mt-4 flex items-center gap-3.5 rounded-2xl border border-emerald-900/10 bg-white p-3.5 shadow-xl sm:absolute sm:bottom-2 sm:-left-4 sm:mt-0 sm:max-w-xs">
              <img
                src={SCHOOL_INFO.principal.image}
                alt={SCHOOL_INFO.principal.name}
                className="h-14 w-14 shrink-0 rounded-xl object-cover object-top ring-2 ring-amber-400"
              />
              <div>
                <p className="text-[10px] font-extrabold tracking-[0.16em] text-amber-700 uppercase">
                  Principal&apos;s Desk
                </p>
                <p className="text-sm font-extrabold text-emerald-950">
                  {SCHOOL_INFO.principal.name}
                </p>
                <p className="text-xs font-medium text-slate-500">
                  {SCHOOL_INFO.principal.qualification}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right Welcome Copy */}
        <Reveal delay={120} className="lg:col-span-6">
          <SectionHeading
            align="left"
            eyebrow="Welcome to J.S. International School"
            title="Where Human Values Meet"
            accent="Modern Education"
          />

          <div className="mt-6 space-y-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            <p>
              We warmly welcome you to{" "}
              <strong className="font-bold text-emerald-950">
                {SCHOOL_INFO.name}
              </strong>
              — an English-medium institution committed to empowering students to
              become responsible, confident, and well-rounded global citizens.
            </p>
            <p>
              In a rapidly advancing world of technology and science, we hold firm
              to the belief that human values remain essential. Our aim is to
              nurture educated human beings guided by compassion, integrity,
              curiosity, and a lifelong sense of responsibility.
            </p>
          </div>

          {/* Leadership Quote Strip */}
          <blockquote className="mt-6 rounded-2xl border border-amber-400/40 bg-ivory-100 p-5">
            <div className="flex items-start gap-3">
              <Quote size={20} className="mt-0.5 shrink-0 text-amber-600" />
              <div>
                <p className="font-editorial text-lg italic leading-snug text-emerald-950 sm:text-xl">
                  &ldquo;Educating the mind without shaping the heart leaves
                  growth incomplete.&rdquo;
                </p>
                <footer className="mt-2 text-xs font-bold tracking-wider text-emerald-800 uppercase">
                  — {SCHOOL_INFO.secretary.name}, Secretary
                </footer>
              </div>
            </div>
          </blockquote>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/welcome" className="btn-emerald">
              <span>Read Welcome Note</span>
              <ArrowRight size={16} />
            </Link>

            <Link to="/message" className="btn-outline-emerald">
              <span>Leadership Messages</span>
            </Link>

            <a
              href={SCHOOL_INFO.phonePrimaryHref}
              className="inline-flex items-center gap-2 text-sm font-bold text-emerald-900 transition hover:text-amber-600"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-amber-100 text-amber-700">
                <Phone size={15} />
              </span>
              <span>{SCHOOL_INFO.phonePrimary}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

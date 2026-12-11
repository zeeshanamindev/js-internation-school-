import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { SCHOOL_IMAGES } from "../data/schoolData";

const ACADEMIC_STAGES = [
  {
    id: "balvatika",
    grade: "Balvatika",
    stageLabel: "Early Years",
    icon: Sparkles,
    title: "Joyful Discovery & Readiness",
    summary:
      "Our foundational early years program sparks curiosity through playful exploration, communication, sensory activities, and warm personal care.",
    image: SCHOOL_IMAGES.primaryClassroom,
    highlights: [
      "Language & phonics readiness in an English-medium setting",
      "Activity-based numeracy, art, storytelling & motor skills",
      "Gentle transition into structured school routines with care",
    ],
  },
  {
    id: "grades-1-3",
    grade: "Grades I–III",
    stageLabel: "Stage 01",
    icon: BookOpen,
    title: "Building the Basics",
    summary:
      "Our engaging primary curriculum emphasizes core foundational mastery in reading, expressive writing, and conceptual mathematics.",
    image: SCHOOL_IMAGES.unsplashLearning,
    highlights: [
      "Strong literacy, comprehension & clear communication",
      "Foundational mathematics through hands-on understanding",
      "Art, music, physical training & early value education",
    ],
  },
  {
    id: "grades-4-5",
    grade: "Grades IV–V",
    stageLabel: "Stage 02",
    icon: Compass,
    title: "Expanding Horizons",
    summary:
      "Students broaden their academic perspective into science, social studies, and creative arts—cultivating critical thinking and teamwork.",
    image: SCHOOL_IMAGES.astronomyModel,
    highlights: [
      "Inquiry-driven science & social studies exploration",
      "Project-based collaboration & presentation skills",
      "Computer literacy, abacus, coding & club engagement",
    ],
  },
  {
    id: "grades-6-8",
    grade: "Grades VI–VIII",
    stageLabel: "Stage 03",
    icon: GraduationCap,
    title: "Preparing for the Future",
    summary:
      "Middle school learners are challenged with a structured, rigorous academic program that equips them with confidence for higher grades.",
    image: SCHOOL_IMAGES.graduation,
    highlights: [
      "Comprehensive preparation across Mathematics, Science & Humanities",
      "Critical thinking, ethical decision-making & leadership",
      "Lab-based practical learning & structured assessments",
    ],
  },
];

export default function AcademicExcellenceSection() {
  const [activeId, setActiveId] = useState(ACADEMIC_STAGES[0].id);
  const current =
    ACADEMIC_STAGES.find((s) => s.id === activeId) || ACADEMIC_STAGES[0];
  const ActiveIcon = current.icon;

  return (
    <section
      id="academic-excellence"
      className="bg-architectural-grid relative overflow-hidden bg-ivory-100 py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Academic Excellence • Balvatika to Grade VIII"
            title="A World of Wonder &"
            accent="Rigorous Learning"
            description="A progressive academic pathway designed to ignite curiosity, build core subject mastery, and nurture well-rounded character at every stage."
          />
        </Reveal>

        {/* Interactive Stage Tabs */}
        <div
          role="tablist"
          aria-label="Academic Stages"
          className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {ACADEMIC_STAGES.map((stage) => {
            const Icon = stage.icon;
            const isSelected = stage.id === activeId;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(stage.id)}
                className={`group flex cursor-pointer flex-col items-start rounded-2xl border p-4 text-left transition-all duration-300 ${
                  isSelected
                    ? "border-amber-400 bg-gradient-to-br from-emerald-950 to-emerald-900 text-white shadow-emerald"
                    : "border-emerald-900/10 bg-white text-emerald-950 hover:border-amber-400/70 hover:bg-white/90"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                      isSelected
                        ? "bg-amber-400 text-emerald-950"
                        : "bg-emerald-50 text-emerald-800 group-hover:bg-amber-100"
                    }`}
                  >
                    <Icon size={18} />
                  </span>
                  <span
                    className={`text-[10px] font-extrabold tracking-widest uppercase ${
                      isSelected ? "text-amber-300" : "text-amber-700"
                    }`}
                  >
                    {stage.stageLabel}
                  </span>
                </div>
                <p className="mt-3 text-base font-extrabold">{stage.grade}</p>
                <p
                  className={`mt-0.5 text-xs ${
                    isSelected ? "text-emerald-100/80" : "text-slate-500"
                  }`}
                >
                  {stage.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Showcase */}
        <div className="mt-8 overflow-hidden rounded-[32px] border border-emerald-900/10 bg-white shadow-xl">
          <div className="grid items-stretch lg:grid-cols-12">
            <div className="relative min-h-[280px] overflow-hidden bg-emerald-950 lg:col-span-5">
              <img
                src={current.image}
                alt={`${current.grade} — ${current.title}`}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/20 to-transparent" />
              <div className="absolute right-6 bottom-6 left-6 text-white">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-[11px] font-extrabold tracking-wider text-emerald-950 uppercase">
                  <ActiveIcon size={12} />
                  <span>{current.grade}</span>
                </span>
                <p className="mt-2 text-lg font-extrabold">{current.title}</p>
              </div>
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
              <div>
                <span className="text-xs font-extrabold tracking-[0.2em] text-amber-700 uppercase">
                  {current.stageLabel} • Curriculum Focus
                </span>
                <h3 className="mt-2 text-2xl font-extrabold text-emerald-950 sm:text-3xl">
                  {current.grade}: {current.title}
                </h3>
                <div className="my-4 h-1 w-14 rounded-full bg-amber-400" />
                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                  {current.summary}
                </p>

                <ul className="mt-6 space-y-3">
                  {current.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm font-semibold text-slate-700"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-emerald-700"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                <p className="text-xs font-semibold text-slate-500">
                  Core Academics • Enrichment Arts &amp; Music • Character Building
                </p>
                <Link to="/elementary-school" className="btn-emerald">
                  <span>Explore Elementary Program</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

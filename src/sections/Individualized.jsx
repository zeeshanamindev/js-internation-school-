import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, Sparkles, CheckCircle2 } from "lucide-react";

const points = [
  "Personalized attention for every learner",
  "Balanced focus on academics & co-curriculars",
  "Safe, inclusive, and nurturing campus",
];

export default function Individualized() {
  return (
    <section
      id="individualized-value"
      className="relative overflow-hidden bg-white py-20 font-['Plus_Jakarta_Sans'] sm:py-24"
    >
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-yellow-300/30 blur-[100px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        {/* Content Column */}
        <div className="order-2 lg:order-1">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-900/15 bg-[#fdf7f2] px-4 py-1.5 text-xs font-extrabold tracking-[0.18em] text-school-700 uppercase shadow-xs">
            <Sparkles size={14} className="text-amber-500" />
            <span>Student-Centered Approach</span>
          </span>

          <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-emerald-950 sm:text-5xl">
            Individualized <span className="text-school-700">Attention</span>
          </h2>

          <div className="my-6 flex items-center gap-2">
            <span className="h-1.5 w-16 rounded-full bg-yellow-400" />
            <span className="h-1.5 w-4 rounded-full bg-emerald-800" />
          </div>

          <p className="max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Every child learns differently. Our dedicated faculty mentors each
            student with care, helping them build confidence, curiosity, and a
            strong foundation for lifelong success.
          </p>

          <ul className="mt-6 space-y-3">
            {points.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm font-semibold text-slate-700 sm:text-base"
              >
                <CheckCircle2 size={19} className="shrink-0 text-school-700" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link
            to="/educational-philosophy"
            className="group mt-8 inline-flex items-center gap-3 rounded-full bg-emerald-900 px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-950 hover:shadow-lg"
          >
            <span>Our Philosophy</span>
            <ArrowRight
              size={18}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Image Column */}
        <div className="group relative order-1 pb-5 pr-5 lg:order-2">
          <div className="absolute bottom-0 right-0 h-40 w-40 rounded-3xl bg-yellow-400/90 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
          <div className="relative z-10 overflow-hidden rounded-3xl border-4 border-[#fdf7f2] shadow-xl">
            <img
              src="https://jsinternationalschool.in/wp-content/uploads/2025/10/JS-International-school-30-1024x960.jpeg"
              alt="Students learning in classroom"
              className="h-[330px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[440px]"
            />
          </div>
          <div className="absolute -bottom-1 left-0 z-20 flex items-center gap-4 rounded-2xl border border-yellow-400/30 bg-emerald-950 px-5 py-4 text-white shadow-xl sm:bottom-8 sm:-left-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400 text-emerald-950">
              <GraduationCap size={26} />
            </div>
            <div>
              <h3 className="text-sm font-extrabold sm:text-base">Holistic Growth</h3>
              <p className="mt-0.5 text-xs text-emerald-100/80">
                Nurturing Every Child
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

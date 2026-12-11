import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, Sparkles, CheckCircle2 } from "lucide-react";

const highlights = [
  "Inquiry-based & conceptual learning",
  "Strong moral values & character building",
  "Experienced & caring educators",
];

export default function ExceptionalValue() {
  return (
    <section
      id="exceptional-value"
      className="relative overflow-hidden bg-[#fdf7f2] py-20 font-['Plus_Jakarta_Sans'] sm:py-24"
    >
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-amber-200/35 blur-3xl" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        {/* Image Column */}
        <div className="group relative pb-5 pr-5">
          <div className="absolute bottom-0 right-0 h-40 w-40 rounded-3xl bg-yellow-400/90 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
          <div className="relative z-10 overflow-hidden rounded-3xl border-4 border-white shadow-xl">
            <img
              src="https://jsinternationalschool.in/wp-content/uploads/2025/10/JS-International-school-21.jpeg"
              alt="Students learning in classroom"
              className="h-[330px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[440px]"
            />
          </div>
          <div className="absolute -bottom-1 left-0 z-20 flex items-center gap-4 rounded-2xl border border-yellow-400/30 bg-emerald-950 px-5 py-4 text-white shadow-xl sm:bottom-8 sm:-left-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400 text-emerald-950">
              <GraduationCap size={26} />
            </div>
            <div>
              <h3 className="text-sm font-extrabold sm:text-base">Quality Education</h3>
              <p className="mt-0.5 text-xs text-emerald-100/80">
                Building Future Leaders
              </p>
            </div>
          </div>
        </div>

        {/* Content Column */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-900/15 bg-white px-4 py-1.5 text-xs font-extrabold tracking-[0.18em] text-school-700 uppercase shadow-xs">
            <Sparkles size={14} className="text-amber-500" />
            <span>Why Choose Us</span>
          </span>

          <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-emerald-950 sm:text-5xl">
            Exceptional <span className="text-school-700">Value</span>
          </h2>

          <div className="my-6 flex items-center gap-2">
            <span className="h-1.5 w-16 rounded-full bg-yellow-400" />
            <span className="h-1.5 w-4 rounded-full bg-emerald-800" />
          </div>

          <p className="max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            We inspire all of our students to continuous inquiry, empowering
            them with the skills, courage, optimism, and integrity to pursue
            their dreams and enhance the lives of others.
          </p>

          <ul className="mt-6 space-y-3">
            {highlights.map((item) => (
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
            to="/education-at-jsi"
            className="group mt-8 inline-flex items-center gap-3 rounded-full bg-school-700 px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-950 hover:shadow-lg"
          >
            <span>Discover More</span>
            <ArrowRight
              size={18}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

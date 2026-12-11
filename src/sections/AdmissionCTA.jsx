import { Link } from "react-router-dom";
import { ArrowRight, Clock, GraduationCap, MapPin, Phone } from "lucide-react";
import Reveal from "../components/Reveal";
import { SCHOOL_INFO } from "../data/schoolData";

export default function AdmissionCTA({ onOpenAdmission }) {
  return (
    <section
      id="admissions-open"
      className="relative overflow-hidden bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] border-2 border-amber-400/70 bg-gradient-to-br from-[#022c22] via-[#064e3b] to-[#022c22] p-8 text-white shadow-2xl sm:p-12 lg:p-16">
            <div className="bg-architectural-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-amber-400/20 blur-[100px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-400/15 blur-[100px]"
              aria-hidden="true"
            />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="section-eyebrow-dark">
                  <GraduationCap size={14} />
                  <span>Admissions Open • {SCHOOL_INFO.grades}</span>
                </span>

                <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[44px]">
                  Embrace a Brighter Future with{" "}
                  <span className="font-editorial italic text-amber-300">
                    J.S. International School
                  </span>
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-emerald-100/90 sm:text-base">
                  Join our vibrant learning community from Balvatika to Grade VIII.
                  Schedule a campus visit or submit an admission enquiry today—we
                  look forward to welcoming your family.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={onOpenAdmission}
                    className="btn-gold cursor-pointer"
                  >
                    <span>Submit Admission Enquiry</span>
                    <ArrowRight size={17} />
                  </button>

                  <a
                    href={SCHOOL_INFO.phonePrimaryHref}
                    className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:border-amber-300 hover:bg-white/15"
                  >
                    <Phone size={16} className="text-amber-300" />
                    <span>{SCHOOL_INFO.phonePrimary}</span>
                  </a>
                </div>
              </div>

              {/* Right Quick Campus Visit Card */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-amber-300/30 bg-white/[0.08] p-6 backdrop-blur-md sm:p-7">
                  <p className="text-[11px] font-extrabold tracking-[0.2em] text-amber-300 uppercase">
                    Campus Visit &amp; Enquiries
                  </p>
                  <div className="mt-4 space-y-4 text-sm text-emerald-50/90">
                    <div className="flex items-start gap-3">
                      <MapPin size={18} className="mt-0.5 shrink-0 text-amber-300" />
                      <span>{SCHOOL_INFO.address}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock size={17} className="shrink-0 text-amber-300" />
                      <span>{SCHOOL_INFO.hours}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone size={17} className="shrink-0 text-amber-300" />
                      <span>
                        {SCHOOL_INFO.phonePrimary} / {SCHOOL_INFO.phonesDisclosure}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4 text-xs">
                    <span className="text-emerald-100/80">
                      Need fee or calendar PDFs?
                    </span>
                    <Link
                      to="/disclosure"
                      className="font-extrabold text-amber-300 hover:text-amber-200 hover:underline"
                    >
                      Public Disclosure →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

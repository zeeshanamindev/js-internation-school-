import { useEffect, useState } from "react";
import { CheckCircle2, GraduationCap, Send, X } from "lucide-react";

const INITIAL_FORM = {
  studentName: "",
  parentName: "",
  phone: "",
  email: "",
  grade: "",
  message: "",
};

export default function AdmissionPopupModal({
  delayMs = 2500,
  open,
  onClose,
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const isControlled = typeof open === "boolean";
  const isOpen = isControlled ? open : internalOpen;

  const closeModal = () => {
    if (isControlled) {
      onClose?.();
    } else {
      setInternalOpen(false);
    }
  };

  useEffect(() => {
    if (isControlled || delayMs <= 0) return;
    const timer = setTimeout(() => {
      setInternalOpen(true);
    }, delayMs);
    return () => clearTimeout(timer);
  }, [delayMs, isControlled]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setFormData(INITIAL_FORM);
    closeModal();
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admission-popup-title"
      onClick={closeModal}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-emerald-950/65 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-amber-400/40 bg-white shadow-2xl"
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-emerald-900 via-amber-400 to-emerald-900" />

        <button
          type="button"
          onClick={closeModal}
          aria-label="Close admission popup"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-950"
        >
          <X size={18} />
        </button>

        <div className="p-6 sm:p-8">
          <div className="pr-8">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-800">
              <GraduationCap size={13} />
              <span>Admissions Open • Balvatika – Grade VIII</span>
            </span>
            <h2
              id="admission-popup-title"
              className="mt-3 text-2xl font-extrabold tracking-tight text-emerald-950"
            >
              Admission Enquiry —{" "}
              <span className="font-editorial italic text-amber-600">
                J.S. International School
              </span>
            </h2>
            {/* <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Share your details below and our admissions desk will reach out
              shortly.
            </p> */}
          </div>

          {submitted ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-6 text-center">
              <CheckCircle2
                size={34}
                className="mx-auto text-emerald-700"
              />
              <p className="mt-3 text-base font-extrabold text-emerald-950">
                Thank you! Your admission enquiry has been received.
              </p>
              <p className="mt-1 text-xs text-emerald-800 sm:text-sm">
                Our team will reach out to you on{" "}
                <span className="font-bold">{formData.phone}</span> shortly.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="btn-emerald mt-5 cursor-pointer px-6 py-2.5 text-xs sm:text-sm"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Student Name *
                  </label>
                  <input
                    type="text"
                    name="studentName"
                    required
                    value={formData.studentName}
                    onChange={handleChange}
                    placeholder="Enter student name"
                    className="w-full rounded-xl border border-slate-200 bg-ivory-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-700 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Parent / Guardian Name *
                  </label>
                  <input
                    type="text"
                    name="parentName"
                    required
                    value={formData.parentName}
                    onChange={handleChange}
                    placeholder="Enter parent name"
                    className="w-full rounded-xl border border-slate-200 bg-ivory-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-700 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-slate-200 bg-ivory-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-700 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Class / Grade Applying For *
                  </label>
                  <select
                    name="grade"
                    required
                    value={formData.grade}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-ivory-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-700 focus:bg-white"
                  >
                    <option value="">Select Class</option>
                    <option value="Balvatika / Pre-Primary">
                      Balvatika / Pre-Primary
                    </option>
                    <option value="Elementary (Grades I–III)">
                      Elementary (Grades I–III)
                    </option>
                    <option value="Primary (Grades IV–V)">
                      Primary (Grades IV–V)
                    </option>
                    <option value="Middle School (Grades VI–VIII)">
                      Middle School (Grades VI–VIII)
                    </option>
                  </select>
                </div>
              </div>

              {/* <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="parent@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-ivory-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-700 focus:bg-white"
                />
              </div> */}

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Query / Note (Optional)
                </label>
                <textarea
                  name="message"
                  rows={2}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Any question regarding admission or campus visit..."
                  className="w-full rounded-xl border border-slate-200 bg-ivory-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-700 focus:bg-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="cursor-pointer rounded-full border border-slate-200 px-5 py-2.5 text-xs font-bold text-slate-600 transition hover:bg-slate-50 sm:text-sm"
                >
                  Later
                </button>
                <button
                  type="submit"
                  className="btn-emerald cursor-pointer px-6 py-2.5 text-xs sm:text-sm"
                >
                  <Send size={14} />
                  <span>Submit Enquiry</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

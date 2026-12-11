import { Sparkles } from "lucide-react";

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "center",
  dark = false,
}) {
  const isCentered = align === "center";

  return (
    <div className={isCentered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <span className={dark ? "section-eyebrow-dark" : "section-eyebrow"}>
          <Sparkles
            size={13}
            className={dark ? "text-amber-300" : "text-amber-500"}
          />
          <span>{eyebrow}</span>
        </span>
      )}

      <h2
        className={`mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-[44px] ${
          dark ? "text-white" : "text-emerald-950"
        }`}
      >
        {title}{" "}
        {accent && (
          <span
            className={`font-editorial italic font-bold ${
              dark ? "text-amber-300" : "text-emerald-700"
            }`}
          >
            {accent}
          </span>
        )}
      </h2>

      <div
        className={`gold-rule mt-4 ${isCentered ? "mx-auto w-fit" : ""}`}
        aria-hidden="true"
      >
        <span className="gold-rule-bar" />
        <span
          className={`gold-rule-dot ${dark ? "bg-amber-300" : "bg-emerald-800"}`}
        />
      </div>

      {description && (
        <p
          className={`mt-4 text-sm leading-7 sm:text-base sm:leading-8 ${
            dark ? "text-emerald-100/85" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

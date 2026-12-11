import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  Play,
  Share2,
} from "lucide-react";
import { SCHOOL_INFO } from "../data/schoolData";

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_BG_IMAGE =
  "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1600&q=80";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "Welcome to JSIS", path: "/welcome" },
  { name: "Vision & Mission", path: "/mission-vision" },
  { name: "Leadership Messages", path: "/message" },
  { name: "Equity & Diversity", path: "/equity-diversity" },
  { name: "Parental Involvement", path: "/parental-involvement" },
];

const importantLinks = [
  { name: "Education at JSI", path: "/education-at-jsi" },
  { name: "Elementary School (I–VIII)", path: "/elementary-school" },
  { name: "Educational Philosophy", path: "/educational-philosophy" },
  { name: "Co-Curricular Programs", path: "/co-curricular-programs" },
  { name: "SEE Learning", path: "/social-ethical-learning" },
  { name: "Mandatory Public Disclosure", path: "/disclosure" },
];

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="relative mb-6 pb-3 text-base font-extrabold tracking-wide text-white uppercase">
        {title}
        <span className="absolute bottom-0 left-0 h-[3px] w-11 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300" />
      </h3>

      <ul className="space-y-3">
        {links.map((item) => (
          <li key={item.name}>
            <Link
              to={item.path}
              className="group inline-flex items-center gap-2 text-sm font-medium text-emerald-100/75 transition-all duration-200 hover:translate-x-1.5 hover:text-amber-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400/75 transition-all duration-200 group-hover:scale-125 group-hover:bg-amber-300" />
              <span>{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="footer"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(2, 32, 24, 0.94) 0%, rgba(4, 53, 40, 0.92) 55%, rgba(2, 24, 18, 0.96) 100%), url("${FOOTER_BG_IMAGE}")`,
      }}
      className="relative overflow-hidden border-t-4 border-amber-400 bg-emerald-950 bg-cover bg-center bg-no-repeat text-white"
    >
      <div
        className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-amber-400/15 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-emerald-400/15 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:px-10 lg:py-16">
        {/* Brand & Ethos */}
        <div className="sm:col-span-2 lg:col-span-4">
          <Link
            to="/"
            className="mb-5 inline-flex items-center gap-3 text-lg font-extrabold leading-tight text-white"
          >
            <div className="rounded-2xl border border-amber-300/40 bg-white p-1.5 shadow-md">
              <img
                src={SCHOOL_INFO.logo}
                alt="JS International School Logo"
                className="h-12 w-12 object-contain"
              />
            </div>
            <div>
              <span className="block text-base font-extrabold tracking-tight text-white">
                J.S. INTERNATIONAL
              </span>
              <span className="block text-[11px] font-bold tracking-[0.22em] text-amber-300 uppercase">
                SCHOOL • {SCHOOL_INFO.motto}
              </span>
            </div>
          </Link>

          <p className="max-w-sm text-sm leading-7 text-emerald-100/80">
            {SCHOOL_INFO.name} is dedicated to quality English-medium education
            rooted in integrity, humanism, and academic excellence—empowering
            learners from Balvatika to Grade VIII.
          </p>

          <p className="mt-3 text-xs font-semibold text-amber-300">
            {SCHOOL_INFO.trust}
          </p>

          <div className="mt-6 flex gap-3">
            {[
              { Icon: Globe, label: "School Website", href: "https://jsinternationalschool.in" },
              { Icon: Share2, label: "Connect", href: "#admissions-open" },
              { Icon: Play, label: "Campus Life", href: "#activities-gallery" },
            ].map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/10 text-amber-300 backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-amber-400 hover:bg-amber-400 hover:text-emerald-950"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <FooterColumn title="Quick Links" links={quickLinks} />
        </div>

        {/* Academics & Disclosure */}
        <div className="lg:col-span-3">
          <FooterColumn title="Academics & Info" links={importantLinks} />
        </div>

        {/* Contact Details */}
        <div className="lg:col-span-3">
          <h3 className="relative mb-6 pb-3 text-base font-extrabold tracking-wide text-white uppercase">
            Get In Touch
            <span className="absolute bottom-0 left-0 h-[3px] w-11 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300" />
          </h3>

          <div className="space-y-3 text-xs leading-6 text-emerald-100/85 sm:text-sm">
            <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-3 backdrop-blur-xs">
              <MapPin size={17} className="mt-0.5 shrink-0 text-amber-300" />
              <span>{SCHOOL_INFO.address}</span>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-3 backdrop-blur-xs">
              <Phone size={16} className="shrink-0 text-amber-300" />
              <div>
                <a
                  href={SCHOOL_INFO.phonePrimaryHref}
                  className="block font-semibold transition-colors hover:text-amber-300"
                >
                  {SCHOOL_INFO.phonePrimary}
                </a>
                {/* <span className="text-xs text-emerald-100/70">
                  Office: {SCHOOL_INFO.phonesDisclosure}
                </span> */}
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-3 backdrop-blur-xs">
              <Mail size={16} className="shrink-0 text-amber-300" />
              <a
                href={`mailto:${SCHOOL_INFO.emailPrimary}`}
                className="break-all transition-colors hover:text-amber-300"
              >
                {SCHOOL_INFO.emailPrimary}
              </a>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-3 backdrop-blur-xs">
              <Clock size={16} className="shrink-0 text-amber-300" />
              <span>{SCHOOL_INFO.hours}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="relative z-10 border-t border-white/10 bg-black/35 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-center text-xs text-emerald-100/75 sm:flex-row sm:text-left lg:px-10">
          <p>
            © {CURRENT_YEAR}{" "}
            <strong className="font-semibold text-amber-300">
              {SCHOOL_INFO.name}.
            </strong>{" "}
            All Rights Reserved.
          </p>

          <p>{SCHOOL_INFO.trust}</p>

          <a
            href="#top"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-400/15 px-3.5 py-1.5 font-semibold text-amber-300 transition-all hover:bg-amber-400 hover:text-emerald-950"
          >
            Back to top <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}

import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { SCHOOL_INFO } from "../data/schoolData";

const about = [
  { name: "Welcome", path: "/welcome" },
  { name: "Mission & Vision", path: "/mission-vision" },
  { name: "Message", path: "/message" },
];

const why = [
  { name: "Education At JSI", path: "/education-at-jsi" },
  { name: "Educational Philosophy", path: "/educational-philosophy" },
  { name: "Elementary School", path: "/elementary-school" },
];

const beyond = [
  { name: "Co-Curricular Programs", path: "/co-curricular-programs" },
  { name: "Equity & Diversity", path: "/equity-diversity" },
  { name: "Parental Involvement", path: "/parental-involvement" },
  {
    name: "Life At JSIS",
    path: "/health-wellbeing",
    children: [
      { name: "Health & Wellbeing", path: "/health-wellbeing" },
      { name: "Social & Ethical Learning", path: "/social-ethical-learning" },
    ],
  },
];

function hasMatchingPath(items = [], currentPath) {
  return items.some(
    (item) =>
      item.path === currentPath ||
      (Array.isArray(item.children) && hasMatchingPath(item.children, currentPath))
  );
}

function DesktopSubMenu({ items, level = 1, currentPath }) {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <div
      className={`z-50 min-w-56 rounded-2xl border border-emerald-900/10 bg-white p-2 shadow-xl ${
        level === 1
          ? "invisible absolute right-0 top-full translate-y-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100"
          : "absolute right-full top-0 mr-1.5"
      }`}
    >
      {items.map((item, idx) => {
        const hasChildren =
          Array.isArray(item.children) && item.children.length > 0;
        const active =
          currentPath === item.path ||
          (hasChildren && hasMatchingPath(item.children, currentPath));
        const isSubOpen = openIdx === idx;

        return (
          <div
            key={item.name}
            className="relative"
            onMouseEnter={() => hasChildren && setOpenIdx(idx)}
            onMouseLeave={() => hasChildren && setOpenIdx(null)}
          >
            <div
              className={`flex items-center justify-between gap-2 rounded-xl transition-colors duration-150 ${
                active
                  ? "bg-emerald-50 font-semibold text-emerald-800"
                  : "text-slate-700 hover:bg-emerald-50/70 hover:text-emerald-800"
              }`}
            >
              {hasChildren && (
                <button
                  type="button"
                  aria-label={`Toggle ${item.name}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setOpenIdx((prev) => (prev === idx ? null : idx));
                  }}
                  className="ml-2 cursor-pointer rounded-md p-1 text-slate-500 transition hover:bg-emerald-100/70 hover:text-emerald-800"
                >
                  <ChevronRight size={15} className="rotate-180" />
                </button>
              )}

              <Link
                to={item.path}
                className="block flex-1 whitespace-nowrap px-4 py-2.5 text-sm font-medium"
              >
                {item.name}
              </Link>
            </div>

            {hasChildren && isSubOpen && (
              <DesktopSubMenu
                items={item.children}
                level={level + 1}
                currentPath={currentPath}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function DesktopDropdown({ label, items, currentPath }) {
  const isChildActive = hasMatchingPath(items, currentPath);
  const hasNested = items.some(
    (item) => Array.isArray(item.children) && item.children.length > 0
  );

  return (
    <div className="group relative shrink-0">
      <button
        type="button"
        className={`flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-semibold transition-colors duration-200 xl:px-3.5 xl:text-sm ${
          isChildActive
            ? "bg-emerald-50 text-emerald-800"
            : "text-slate-700 hover:bg-emerald-50/80 hover:text-emerald-800"
        }`}
      >
        <span>{label}</span>
        <ChevronDown
          size={14}
          className="shrink-0 transition-transform duration-200 group-hover:rotate-180"
        />
      </button>

      {hasNested ? (
        <DesktopSubMenu items={items} level={1} currentPath={currentPath} />
      ) : (
        <div className="invisible absolute left-0 top-full z-50 min-w-56 translate-y-2 rounded-2xl border border-emerald-900/10 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
          {items.map((item) => {
            const active = currentPath === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`block whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
                  active
                    ? "bg-emerald-50 font-semibold text-emerald-800"
                    : "text-slate-700 hover:bg-emerald-50/70 hover:text-emerald-800"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function MobileNestedList({ items, depth = 0, onNavigate, currentPath }) {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <div
      className={`space-y-1 rounded-xl bg-emerald-50/70 p-2 ${
        depth > 0 ? "ml-2 border-l-2 border-amber-400" : "my-1.5"
      }`}
    >
      {items.map((item, idx) => {
        const hasChildren =
          Array.isArray(item.children) && item.children.length > 0;
        const active =
          currentPath === item.path ||
          (hasChildren && hasMatchingPath(item.children, currentPath));
        const isItemOpen = openIdx === idx;

        return (
          <div key={item.name}>
            <div
              className={`flex items-center justify-between rounded-lg transition-colors ${
                active
                  ? "bg-white font-semibold text-emerald-800 shadow-sm"
                  : "text-slate-600 hover:bg-white/70 hover:text-emerald-800"
              }`}
            >
              <Link
                to={item.path}
                onClick={onNavigate}
                className="block flex-1 px-3.5 py-2 text-sm"
              >
                {item.name}
              </Link>

              {hasChildren && (
                <button
                  type="button"
                  aria-label={`Toggle ${item.name}`}
                  onClick={() => setOpenIdx((prev) => (prev === idx ? null : idx))}
                  className="mr-2 cursor-pointer rounded-md p-1 text-slate-600 hover:bg-emerald-100/70"
                >
                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-200 ${
                      isItemOpen ? "rotate-180 text-emerald-800" : ""
                    }`}
                  />
                </button>
              )}
            </div>

            {hasChildren && isItemOpen && (
              <MobileNestedList
                items={item.children}
                depth={depth + 1}
                onNavigate={onNavigate}
                currentPath={currentPath}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function MobileDropdown({ label, items, onNavigate, currentPath }) {
  const [open, setOpen] = useState(false);

  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full cursor-pointer items-center justify-between border-b border-slate-100 px-2 py-4 text-left font-semibold text-slate-700 transition-colors hover:text-emerald-800"
      >
        <span>{label}</span>
        <ChevronDown
          size={17}
          className={`transition-transform duration-200 ${
            open ? "rotate-180 text-emerald-800" : ""
          }`}
        />
      </button>

      {open && (
        <MobileNestedList
          items={items}
          depth={0}
          onNavigate={onNavigate}
          currentPath={currentPath}
        />
      )}
    </li>
  );
}

export default function Header({ onOpenAdmission }) {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top Emerald Utility Bar */}
      <div className="border-b border-amber-400/20 bg-[#022c22] text-emerald-100">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-2 text-[11px] font-medium lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <MapPin size={12} className="text-amber-300" />
              <span>{SCHOOL_INFO.shortAddress}</span>
            </span>
            <a
              href={SCHOOL_INFO.phonePrimaryHref}
              className="inline-flex items-center gap-1.5 transition hover:text-amber-300"
            >
              <Phone size={12} className="text-amber-300" />
              <span>{SCHOOL_INFO.phonePrimary}</span>
            </a>
            <a
              href={`mailto:${SCHOOL_INFO.emailPrimary}`}
              className="hidden items-center gap-1.5 transition hover:text-amber-300 md:inline-flex"
            >
              <Mail size={12} className="text-amber-300" />
              <span>{SCHOOL_INFO.emailPrimary}</span>
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-emerald-200/80 md:inline">
              {SCHOOL_INFO.trust}
            </span>
            {onOpenAdmission && (
              <button
                type="button"
                onClick={onOpenAdmission}
                className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full bg-amber-400 px-3 py-0.5 text-[10px] font-extrabold tracking-wider text-emerald-950 uppercase transition hover:bg-amber-300"
              >
                <Sparkles size={10} />
                <span>Admissions Open</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header
        id="top"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-emerald-900/10 bg-white/95 shadow-lg backdrop-blur-md"
            : "border-b border-emerald-900/10 bg-white shadow-sm"
        }`}
      >
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2.5 lg:px-8">
          {/* Logo */}
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-2.5 text-emerald-950"
          >
            <img
              src={SCHOOL_INFO.logo}
              alt="JS International School Logo"
              className="h-11 w-11 object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div>
              <span className="block whitespace-nowrap text-sm font-extrabold leading-tight tracking-tight text-emerald-950 xl:text-base">
                J.S. INTERNATIONAL
              </span>
              <span className="block whitespace-nowrap text-[9.5px] font-extrabold tracking-[0.18em] text-amber-600 uppercase">
                SCHOOL • DREAM, SERVE, SHINE
              </span>
            </div>
          </Link>

          {/* Desktop Navigation + Actions grouped cleanly with balanced gap */}
          <div className="hidden items-center gap-3 lg:flex xl:gap-5">
            <div className="flex items-center gap-0.5 xl:gap-1">
              <Link
                to="/"
                className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-semibold transition-colors duration-200 xl:px-3.5 xl:text-sm ${
                  pathname === "/"
                    ? "bg-emerald-50 text-emerald-800"
                    : "text-slate-700 hover:bg-emerald-50/80 hover:text-emerald-800"
                }`}
              >
                Home
              </Link>

              <DesktopDropdown label="About" items={about} currentPath={pathname} />

              <Link
                to="/disclosure"
                className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-semibold transition-colors duration-200 xl:px-3.5 xl:text-sm ${
                  pathname === "/disclosure"
                    ? "bg-emerald-50 text-emerald-800"
                    : "text-slate-700 hover:bg-emerald-50/80 hover:text-emerald-800"
                }`}
              >
                Mandatory Public Disclosure
              </Link>

              <DesktopDropdown
                label="Why Choose Us"
                items={why}
                currentPath={pathname}
              />

              <DesktopDropdown
                label="Beyond The Classroom"
                items={beyond}
                currentPath={pathname}
              />
            </div>

            {/* Desktop Actions */}
            <div className="flex shrink-0 items-center gap-2">
              <Link
                to="/signin"
                className="shrink-0 whitespace-nowrap rounded-full border border-emerald-800/30 px-3.5 py-2 text-xs font-bold text-emerald-900 transition-all duration-200 hover:border-emerald-800 hover:bg-emerald-50"
              >
                Sign In
              </Link>

              {onOpenAdmission ? (
                <button
                  type="button"
                  onClick={onOpenAdmission}
                  className="shrink-0 cursor-pointer whitespace-nowrap rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-2 text-xs font-extrabold text-emerald-950 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
                >
                  Enquire Now
                </button>
              ) : (
                <Link
                  to="/signup"
                  className="shrink-0 whitespace-nowrap rounded-full bg-emerald-900 px-4 py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-950"
                >
                  Sign Up
                </Link>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenu(true)}
            aria-label="Open menu"
            className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-xl bg-emerald-900 text-amber-300 shadow-sm transition hover:bg-emerald-950 lg:hidden"
          >
            <Menu size={22} />
          </button>
        </nav>
      </header>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-emerald-950/55 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          menu ? "visible opacity-100" : "invisible opacity-0"
        }`}
        onClick={() => setMenu(false)}
      >
        <aside
          onClick={(e) => e.stopPropagation()}
          className={`absolute right-0 top-0 flex h-full w-[min(340px,88vw)] flex-col bg-white shadow-2xl transition-transform duration-300 ${
            menu ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <span className="font-extrabold leading-tight text-emerald-950">
              J.S. INTERNATIONAL
              <br />
              <span className="text-xs font-bold tracking-widest text-amber-600">
                SCHOOL
              </span>
            </span>

            <button
              type="button"
              onClick={() => setMenu(false)}
              aria-label="Close menu"
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-emerald-50 text-emerald-800 transition hover:bg-emerald-100"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            <ul>
              <li>
                <Link
                  to="/"
                  onClick={() => setMenu(false)}
                  className={`block border-b border-slate-100 px-2 py-4 font-semibold transition-colors ${
                    pathname === "/" ? "text-emerald-800" : "text-slate-700"
                  }`}
                >
                  Home
                </Link>
              </li>

              <MobileDropdown
                label="About"
                items={about}
                onNavigate={() => setMenu(false)}
                currentPath={pathname}
              />

              <li>
                <Link
                  to="/disclosure"
                  onClick={() => setMenu(false)}
                  className={`block border-b border-slate-100 px-2 py-4 font-semibold transition-colors ${
                    pathname === "/disclosure"
                      ? "text-emerald-800"
                      : "text-slate-700"
                  }`}
                >
                  Mandatory Public Disclosure
                </Link>
              </li>

              <MobileDropdown
                label="Why Choose Us"
                items={why}
                onNavigate={() => setMenu(false)}
                currentPath={pathname}
              />

              <MobileDropdown
                label="Beyond The Classroom"
                items={beyond}
                onNavigate={() => setMenu(false)}
                currentPath={pathname}
              />
            </ul>

            <div className="mt-7 grid gap-3">
              {onOpenAdmission && (
                <button
                  type="button"
                  onClick={() => {
                    setMenu(false);
                    onOpenAdmission();
                  }}
                  className="cursor-pointer rounded-full bg-gradient-to-r from-amber-400 to-amber-500 py-3 text-center text-sm font-extrabold text-emerald-950 shadow-sm"
                >
                  Admission Enquiry
                </button>
              )}

              <Link
                to="/signin"
                onClick={() => setMenu(false)}
                className="rounded-full border border-emerald-800 py-3 text-center text-sm font-bold text-emerald-800 transition hover:bg-emerald-50"
              >
                Sign In
              </Link>

              <Link
                to="/signup"
                onClick={() => setMenu(false)}
                className="rounded-full bg-emerald-900 py-3 text-center text-sm font-bold text-white shadow-sm transition hover:bg-emerald-950"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
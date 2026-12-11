import {
  BookOpen,
  Facebook,
  Instagram,
  Youtube,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
} from "lucide-react";
const quick = [
  "Home",
  "About Us",
  "Welcome",
  "Mission & Vision",
  "Our Message",
  "Contact Us",
];
const important = [
  "Admission",
  "Academics",
  "Facilities",
  "Why Choose Us",
  "Public Disclosure",
  "Gallery",
];
function Column({ title, links }) {
  return (
    <div>
      <h3 className="footer-heading">{title}</h3>
      <ul className="space-y-3">
        {links.map((x) => (
          <li key={x}>
            <a href="#" className="footer-link">
              {x}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-4 border-gold bg-school-900 pt-16 text-white sm:pt-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div className="sm:col-span-2 lg:col-span-1">
          <a
            href="#"
            className="mb-6 inline-flex items-center gap-3 text-xl font-extrabold leading-tight"
          >
            <BookOpen size={43} className="text-gold" />
            <span>
              J.S. INTERNATIONAL
              <br />
              SCHOOL
            </span>
          </a>
          <p className="max-w-sm text-sm leading-7 text-emerald-100/75">
            J.S. International School is committed to providing quality
            education with integrity and values. We inspire students to learn,
            grow and achieve excellence in every aspect of life.
          </p>
          <div className="mt-6 flex gap-3">
            {[Facebook, Instagram, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label={["Facebook", "Instagram", "YouTube"][i]}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/10 transition hover:-translate-y-1 hover:bg-gold hover:text-school-900"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <Column title="Quick Links" links={quick} />
        <Column title="Important Links" links={important} />
        <div>
          <h3 className="footer-heading">Get In Touch</h3>
          <div className="space-y-5 text-sm leading-6 text-emerald-100/75">
            <div className="flex gap-3">
              <MapPin size={19} className="mt-1 shrink-0 text-gold" />
              <span>Your School Address Here, City, State, India.</span>
            </div>
            <div className="flex gap-3">
              <Phone size={18} className="shrink-0 text-gold" />
              <a href="tel:+910000000000">+91 00000 00000</a>
            </div>
            <div className="flex gap-3">
              <Mail size={18} className="shrink-0 text-gold" />
              <a href="mailto:info@example.com">info@example.com</a>
            </div>
            <div className="flex gap-3">
              <Clock size={18} className="shrink-0 text-gold" />
              <span>Monday - Saturday: 8:00 AM - 3:00 PM</span>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-center text-xs text-emerald-100/70 sm:flex-row sm:text-left lg:px-10">
          <p>
            © {new Date().getFullYear()}{" "}
            <strong className="text-white">J.S. International School.</strong>{" "}
            All Rights Reserved.
          </p>
          <p>A unit of Rahmat-E-Alam Educational &amp; Welfare Trust</p>
          <a
            href="#"
            className="inline-flex items-center gap-1 hover:text-gold"
          >
            Back to top <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}

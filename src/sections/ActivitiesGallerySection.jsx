import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Camera,
  Expand,
  Music,
  Rocket,
  Sprout,
  X,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { SCHOOL_IMAGES } from "../data/schoolData";

const GALLERY_CATEGORIES = [
  "All",
  "Co-Curriculars",
  "Campus & Classrooms",
  "Community & Events",
];

const GALLERY_ITEMS = [
  {
    id: "cultural-stage",
    title: "Creative & Stage Expression",
    subtitle: "Cultural performances building confidence and poise",
    category: "Co-Curriculars",
    image: SCHOOL_IMAGES.culturalStage2,
    span: "lg:col-span-7",
  },
  {
    id: "astronomy-club",
    title: "Astronomy & Science Models",
    subtitle: "Hands-on planetary and scientific exploration",
    category: "Co-Curriculars",
    image: SCHOOL_IMAGES.astronomyModel,
    span: "lg:col-span-5",
  },
  {
    id: "tree-plantation",
    title: "Community & Green Initiative",
    subtitle: "Students planting saplings for environmental stewardship",
    category: "Community & Events",
    image: SCHOOL_IMAGES.greenPlantation,
    span: "lg:col-span-4",
  },
  {
    id: "graduation-day",
    title: "Celebration & Milestones",
    subtitle: "Honoring student growth and academic progress",
    category: "Community & Events",
    image: SCHOOL_IMAGES.graduation,
    span: "lg:col-span-4",
  },
  {
    id: "campus-life",
    title: "Vibrant Classroom Spaces",
    subtitle: "Bright, creative rooms built for joyful learning",
    category: "Campus & Classrooms",
    image: SCHOOL_IMAGES.welcomeSec,
    span: "lg:col-span-4",
  },
  {
    id: "house-parade",
    title: "Student Leadership & Unity",
    subtitle: "Morning assemblies, PT drills & team spirit",
    category: "Campus & Classrooms",
    image: SCHOOL_IMAGES.studentsBanner,
    span: "lg:col-span-6",
  },
  {
    id: "team-spirit",
    title: "Educators & Learners Together",
    subtitle: "Guided mentorship across every grade",
    category: "Community & Events",
    image: SCHOOL_IMAGES.teamBanner,
    span: "lg:col-span-6",
  },
];

const CLUBS = [
  { icon: Rocket, name: "Astronomy & Science Club" },
  { icon: Music, name: "Art, Music & Stage" },
  { icon: Sprout, name: "Eco & Tree Plantation" },
  { icon: Camera, name: "Yoga, PT, Abacus & Coding" },
];

export default function ActivitiesGallerySection() {
  const [filter, setFilter] = useState("All");
  const [lightboxItem, setLightboxItem] = useState(null);

  const filteredItems =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem]);

  return (
    <section
      id="activities-gallery"
      className="relative overflow-hidden bg-gradient-to-b from-[#022c22] via-[#043b2d] to-[#022c22] py-20 text-white sm:py-28"
    >
      <div className="bg-architectural-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-400/15 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            dark
            eyebrow="School Activities & Gallery"
            title="Life Beyond"
            accent="The Classroom"
            description="Where dreams, curiosity, and human values come alive—through astronomy, arts, cultural performances, yoga, physical training, and community service."
          />
        </Reveal>

        {/* Co-Curricular Program Pills */}
        <div className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-3">
          {CLUBS.map(({ icon: Icon, name }) => (
            <span
              key={name}
              className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-white/[0.07] px-4 py-2 text-xs font-semibold text-amber-100 backdrop-blur-sm"
            >
              <Icon size={14} className="text-amber-300" />
              <span>{name}</span>
            </span>
          ))}
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {GALLERY_CATEGORIES.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={`cursor-pointer rounded-full px-5 py-2 text-xs font-bold tracking-wide transition-all duration-200 sm:text-sm ${
                  active
                    ? "bg-amber-400 text-emerald-950 shadow-gold-glow"
                    : "border border-white/15 bg-white/10 text-emerald-100 hover:border-amber-300/50 hover:bg-white/15"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Bento Gallery Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-amber-300/25 bg-emerald-950 text-left shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/75 ${
                filter === "All" ? item.span : "lg:col-span-4"
              }`}
            >
              <div className="relative h-64 w-full overflow-hidden sm:h-72">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#021d16] via-[#021d16]/30 to-transparent opacity-90" />

                <span className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-emerald-950/70 text-amber-300 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                  <Expand size={15} />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="inline-block rounded-full bg-amber-400/95 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-emerald-950 uppercase">
                    {item.category}
                  </span>
                  <h3 className="mt-2 text-lg font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-emerald-100/80">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link to="/co-curricular-programs" className="btn-gold">
            <span>Explore Co-Curricular Programs</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-amber-300/40 bg-emerald-950 text-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-black/60 text-white transition hover:bg-amber-400 hover:text-emerald-950"
            >
              <X size={20} />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="max-h-[70vh] w-full bg-black object-contain"
            />
            <div className="border-t border-white/10 p-5 sm:p-6">
              <span className="text-[11px] font-extrabold tracking-widest text-amber-300 uppercase">
                {lightboxItem.category}
              </span>
              <h3 className="mt-1 text-xl font-extrabold">{lightboxItem.title}</h3>
              <p className="mt-1 text-sm text-emerald-100/80">
                {lightboxItem.subtitle}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

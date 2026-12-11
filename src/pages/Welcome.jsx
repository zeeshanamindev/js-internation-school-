import { Link } from "react-router-dom";
import { ChevronRight, Phone } from "lucide-react";
import "../styles/Welcome.css";

const schoolImages = {
  hero: "images/js_school17.JPG",
  classroom:
    "images/js_school13.JPG",
  students:
    "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=900&q=85",
  activities:
    "images/js_school17.JPG",
};

function SoftBlobs() {
  return (
    <div className="soft-blobs" aria-hidden="true">
      <div className="soft-blob soft-blob--sky" />
      <div className="soft-blob soft-blob--amber" />

      <svg
        viewBox="0 0 400 260"
        className="soft-rings"
        fill="none"
        aria-hidden="true"
      >
        <ellipse
          cx="200"
          cy="130"
          rx="150"
          ry="95"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <ellipse
          cx="200"
          cy="130"
          rx="115"
          ry="70"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <ellipse
          cx="200"
          cy="130"
          rx="80"
          ry="48"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

export default function Welcome() {
  return (
    <main className="welcome-page">
      {/* Short Height Breadcrumb Banner */}
      <section className="breadcrumb-banner font-['Plus_Jakarta_Sans']">
        <img
          src={schoolImages.hero}
          alt="J.S. International School Campus"
          className="breadcrumb-banner__bg"
        />
        <div className="breadcrumb-banner__overlay" />

        <div className="breadcrumb-banner__inner">
          <div className="breadcrumb-banner__heading-group">
            <span className="breadcrumb-banner__eyebrow">
              <span>✦</span> About J.S. International School
            </span>
            <h1 className="breadcrumb-banner__title">
              Welcome to <span>J.S. International School</span>
            </h1>
            <p className="breadcrumb-banner__subtitle">
              Where human values meet global education and inspire every learner.
            </p>
          </div>

          <nav aria-label="Breadcrumb" className="breadcrumb-trail">
            <Link to="/" className="breadcrumb-trail__link">
              Home
            </Link>
            <span className="breadcrumb-trail__sep">/</span>
            <Link to="/welcome" className="breadcrumb-trail__link">
              About
            </Link>
            <span className="breadcrumb-trail__sep">/</span>
            <span className="breadcrumb-trail__current" aria-current="page">
              Welcome
            </span>
          </nav>
        </div>
      </section>

      {/* Section 1: Welcome Introduction */}
      <section className="welcome-section font-['Plus_Jakarta_Sans'] welcome-section--cream">
        <SoftBlobs />

        <div className="welcome-container">
          <div className="section-header">
            <span className="section-tag">A Warm Welcome</span>
            <h2 className="section-title">
              Welcome to <span>J.S. International School</span>
            </h2>
            <p className="section-subtitle">
              An English-medium institution dedicated to empowering confident,
              compassionate, and well-rounded learners.
            </p>
          </div>

          <div className="welcome-grid-2">
            <div className="welcome-copy">
              <p>
                We warmly welcome you to{" "}
                <strong>J.S. International School</strong>! We are an
                English-medium school with a vision to empower students to
                become responsible, confident and well-rounded individuals.
              </p>

              <p>
                In a world driven by technology and scientific progress, we
                believe that human values remain essential. Our aim is to nurture
                educated human beings with compassion, integrity, knowledge and a
                sense of responsibility.
              </p>

              <div className="welcome-actions">
                <Link to="/mission-vision" className="pill-outline-btn">
                  <span>Discover Our Vision</span>
                  <span>→</span>
                </Link>

                <a href="tel:+917079000777" className="phone-link">
                  <Phone size={16} />
                  <span>+91 7079 000 777</span>
                </a>
              </div>
            </div>

            <div className="framed-media">
              <div className="framed-media__accent" />

              <img
                src={schoolImages.classroom}
                alt="Students in a learning environment"
                className="framed-media__img"
              />

              <div className="belief-badge">
                <p className="belief-badge__label">Our Belief</p>
                <p className="belief-badge__value">Learn &amp; Grow</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Journey and Facilities */}
      <section className="welcome-section font-['Plus_Jakarta_Sans'] welcome-section--warm">
        {/* <SoftBlobs /> */}

        <div className="welcome-container">
          <div className="section-header">
            <span className="section-tag">Discover Our School</span>
            <h2 className="section-title">Our Journey &amp; Facilities</h2>
            <p className="section-subtitle">
              Built on strong foundations, modern classrooms, and student-first
              care.
            </p>
          </div>

          <div className="cards-grid-2">
            <div className="info-card">
              <div className="info-card__top">
                <span className="info-card__num">01</span>
                <span className="info-card__meta">Heritage</span>
              </div>

              <h3 className="info-card__title">Our Journey</h3>
              <h4 className="info-card__subtitle">
                Humble Beginnings to Flourishing Growth
              </h4>

              <div className="gold-divider" />

              <p className="info-card__text">
                J.S. International School began its journey as MASUM English
                Medium School, serving a small group of students from Balvbatika.
                Over time, the school has grown and expanded its curriculum to
                include classes up to Grade 8 under the J.S. International
                School banner.
              </p>
            </div>

            <div className="info-card">
              <div className="info-card__top">
                <span className="info-card__num">02</span>
                <span className="info-card__meta">Campus</span>
              </div>

              <h3 className="info-card__title">Our Facilities</h3>
              <h4 className="info-card__subtitle">
                A Modern Learning Environment
              </h4>

              <div className="gold-divider" />

              <p className="info-card__text">
                We aim to provide an engaging learning environment with spacious
                classrooms, digital learning tools and a focus on student
                safety. Our facilities are designed to support learning,
                creativity and the overall development of every student.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Philosophy & Activities */}
      <section className="welcome-section font-['Plus_Jakarta_Sans'] welcome-section--cream">
        {/* <SoftBlobs /> */}

        <div className="welcome-container">
          <div className="welcome-grid-2">
            <div className="philosophy-img-box">
              <img
                src={schoolImages.activities}
                alt="Students enjoying school activities"
              />
            </div>

            <div className="philosophy-card">
              <span className="section-tag">Our Philosophy</span>

              <h2 className="philosophy-card__title">
                Growing Together, <span>Achieving Together</span>
              </h2>

              <p className="philosophy-card__text">
                Every JSI community member deserves to prosper. We believe in
                creating an environment where learning, well-being and personal
                growth go hand in hand. Our school encourages every student to
                develop confidence, compassion and a positive attitude towards
                life.
              </p>

              <p className="philosophy-pillars">
                Knowledge • Imagination • Innovation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Final Call-To-Action */}
      <section className="welcome-section font-['Plus_Jakarta_Sans'] welcome-section--warm">
        <SoftBlobs />

        <div className="welcome-container">
          <div className="welcome-cta">
            <span className="section-tag">Your Future Starts Here</span>

            <h2 className="welcome-cta__title">
              Embrace a Brighter Future with{" "}
              <span>J.S. International School</span>
            </h2>

            <p className="welcome-cta__text">
              Join our vibrant community and embark on a transformative learning
              journey. We look forward to welcoming you and your family to J.S.
              International School.
            </p>

            <div className="welcome-cta__actions">
              <Link to="/contact" className="pill-outline-btn">
                <span>Get In Touch</span>
                <ChevronRight size={16} />
              </Link>

              <span className="welcome-cta__or">Or call us now</span>

              <a href="tel:+917079000777" className="welcome-cta__phone">
                <Phone size={16} />
                <span>+91 7079 000 777</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
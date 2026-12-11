import Hero from "../sections/Hero";
import WelcomeSection from "../sections/WelcomeSection";
import AboutSection from "../sections/AboutSection";
import VisionMissionSection from "../sections/VisionMissionSection";
import WhyChooseSection from "../sections/WhyChooseSection";
import AcademicExcellenceSection from "../sections/AcademicExcellenceSection";
import FacilitiesSection from "../sections/FacilitiesSection";
import TeachingApproachSection from "../sections/TeachingApproachSection";
import ActivitiesGallerySection from "../sections/ActivitiesGallerySection";
import AchievementsHighlightsSection from "../sections/AchievementsHighlightsSection";
import TestimonialsSection from "../sections/TestimonialsSection";
import AdmissionCTA from "../sections/AdmissionCTA";

export default function Home({ onOpenAdmission }) {
  return (
    <main className="overflow-hidden">
      <Hero onOpenAdmission={onOpenAdmission} />
      <WelcomeSection />
      <AboutSection />
      <VisionMissionSection />
      <WhyChooseSection />
      <AcademicExcellenceSection />
      <FacilitiesSection />
      <TeachingApproachSection />
      <ActivitiesGallerySection />
      <AchievementsHighlightsSection />
      <TestimonialsSection />
      <AdmissionCTA onOpenAdmission={onOpenAdmission} />
    </main>
  );
}

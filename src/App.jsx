import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

// import AdmissionPopupModal from "./components/AdmissionPopupModal";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Welcome from "./pages/Welcome";
import MissionVision from "./pages/MissionVision";
import Message from "./pages/Message";
import EducationAtJSI from "./pages/EducationAtJSI";
import EducationalPhilosophy from "./pages/EducationalPhilosophy";
import ElementarySchool from "./pages/ElementarySchool";
import CoCurricularPrograms from "./pages/CoCurricularPrograms";
import EquityDiversity from "./pages/EquityDiversity";
import Disclosure from "./pages/Disclosure";
import ParentalInvolvement from "./pages/ParentalInvolvement";
import HealthWellbeing from "./pages/HealthWellbeing";
import SocialEmotional from "./pages/SocialEmotional";

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function App() {
  const [admissionOpen, setAdmissionOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAdmissionOpen(true);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  const openAdmissionModal = () => setAdmissionOpen(true);
//   const closeAdmissionModal = () => setAdmissionOpen(false);

  return (
    <BrowserRouter>
      <ScrollToTopOnRouteChange />
      {/* <AdmissionPopupModal
        open={admissionOpen}
        onClose={closeAdmissionModal}
      /> */}
      <Header onOpenAdmission={openAdmissionModal} />

      <Routes>
        <Route
          path="/"
          element={<Home onOpenAdmission={openAdmissionModal} />}
        />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/mission-vision" element={<MissionVision />} />
        <Route path="/message" element={<Message />} />
        <Route path="/education-at-jsi" element={<EducationAtJSI />} />
        <Route path="/educational-philosophy"  element={<EducationalPhilosophy />}/>
        <Route path="/co-curricular-programs" element={<CoCurricularPrograms />} />
        <Route path="/equity-diversity" element={<EquityDiversity />} />
        <Route path="/disclosure" element={<Disclosure />} />
        <Route
          path="/mandatory-public-disclosure"
          element={<Disclosure />}
        />
        <Route path="/parental-involvement" element={<ParentalInvolvement />} />
        <Route path="/health-wellbeing" element={<HealthWellbeing />} />
        <Route path="/social-ethical-learning" element={<SocialEmotional />} />
        <Route path="/elementary-school" element={<ElementarySchool />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;

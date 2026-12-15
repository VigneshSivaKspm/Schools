import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import { THEME } from './config/theme';
import { ACADEMIC_DIVISIONS } from './data/academics';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useActiveSection } from './hooks/useActiveSection';

import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { PrivacyDialog } from './components/PrivacyDialog';

import { Hero } from './sections/Hero';
import { SchoolHighlights } from './sections/SchoolHighlights';
import { AboutSchool } from './sections/AboutSchool';
import { AcademicJourney } from './sections/AcademicJourney';
import { LearningMethodology } from './sections/LearningMethodology';
import { DiscoveryLab } from './sections/DiscoveryLab';
import { CampusFacilities } from './sections/CampusFacilities';
import { DayAtLEO } from './sections/DayAtLEO';
import { Sports } from './sections/Sports';
import { CreativeDevelopment } from './sections/CreativeDevelopment';
import { StudentClubs } from './sections/StudentClubs';
import { StudentWellbeing } from './sections/StudentWellbeing';
import { Transportation } from './sections/Transportation';
import { Achievements } from './sections/Achievements';
import { LeadershipFaculty } from './sections/LeadershipFaculty';
import { WhyChooseLEO } from './sections/WhyChooseLEO';
import { SchoolEvents } from './sections/SchoolEvents';
import { CampusGallery } from './sections/CampusGallery';
import { Testimonials } from './sections/Testimonials';
import { AdmissionInformation } from './sections/AdmissionInformation';
import { AdmissionEnquiry } from './sections/AdmissionEnquiry';
import { FAQ } from './sections/FAQ';
import { FinalCTA } from './sections/FinalCTA';
import { Contact } from './sections/Contact';

const OBSERVED_SECTION_IDS = [
  'hero',
  'about',
  'academics',
  'facilities',
  'sports',
  'wellbeing',
  'events',
  'gallery',
  'admissions',
  'contact',
];

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const activeSection = useActiveSection(OBSERVED_SECTION_IDS);

  const [selectedDivisionId, setSelectedDivisionId] = useState(ACADEMIC_DIVISIONS[0].id);
  const [preselectedEnquiryDivision, setPreselectedEnquiryDivision] = useState(
    ACADEMIC_DIVISIONS[0].division
  );
  const [legalDialogType, setLegalDialogType] = useState(null);

  useEffect(() => {
    AOS.init({
      duration: THEME.aos.duration,
      easing: THEME.aos.easing,
      offset: THEME.aos.offset,
      once: THEME.aos.once,
      mirror: THEME.aos.mirror,
      disable: () => prefersReducedMotion,
    });
  }, [prefersReducedMotion]);

  const handleExploreProgramme = (division) => {
    setPreselectedEnquiryDivision(division.division);
    document
      .getElementById('admission-enquiry')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="leo-max-page min-h-screen flex flex-col bg-white">
      <a href="#main-content" className="skip-link">
        Skip to Main Content
      </a>

      {/* Section 01: School Information & Announcement Bar */}
      <AnnouncementBar />

      {/* Section 02: Premium School Navigation */}
      <Header
        activeSection={activeSection}
        onSelectDivision={(divId) => setSelectedDivisionId(divId)}
      />

      <main id="main-content" className="flex-1">
        {/* Section 03 */}
        <Hero />
        {/* Section 04 */}
        <SchoolHighlights />
        {/* Section 05 */}
        <AboutSchool />
        {/* Section 06 */}
        <AcademicJourney
          selectedDivisionId={selectedDivisionId}
          onSelectDivision={setSelectedDivisionId}
          onExploreProgramme={handleExploreProgramme}
        />
        {/* Section 07 */}
        <LearningMethodology />
        {/* Section 08 */}
        <DiscoveryLab />
        {/* Section 09 */}
        <CampusFacilities />
        {/* Section 10 */}
        <DayAtLEO />
        {/* Section 11 */}
        <Sports />
        {/* Section 12 */}
        <CreativeDevelopment />
        {/* Section 13 */}
        <StudentClubs />
        {/* Section 14 */}
        <StudentWellbeing />
        {/* Section 15 */}
        <Transportation />
        {/* Section 16 */}
        <Achievements />
        {/* Section 17 */}
        <LeadershipFaculty />
        {/* Section 18 */}
        <WhyChooseLEO />
        {/* Section 19 */}
        <SchoolEvents />
        {/* Section 20 */}
        <CampusGallery />
        {/* Section 21 */}
        <Testimonials />
        {/* Section 22 */}
        <AdmissionInformation />
        {/* Section 23 */}
        <AdmissionEnquiry preselectedDivision={preselectedEnquiryDivision} />
        {/* Section 24 */}
        <FAQ />
        {/* Section 25 */}
        <FinalCTA />
        {/* Section 26 */}
        <Contact />
      </main>

      {/* Section 27: School Footer + Mandatory Legendary One Developer Attribution */}
      <Footer
        onOpenLegalDialog={setLegalDialogType}
        onSelectDivision={(divId) => setSelectedDivisionId(divId)}
      />

      <ScrollToTop />

      <PrivacyDialog
        dialogType={legalDialogType}
        onClose={() => setLegalDialogType(null)}
      />
    </div>
  );
}

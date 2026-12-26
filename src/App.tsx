import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AppointmentModal } from './components/AppointmentModal';
import { FloatingActions } from './components/FloatingActions';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { HomePage } from './pages/HomePage';
import { AboutDoctorPage } from './pages/AboutDoctorPage';
import { AboutClinicPage } from './pages/AboutClinicPage';
import { CertificatesAwardsPage } from './pages/CertificatesAwardsPage';
import { ServicesPage } from './pages/ServicesPage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { TreatmentDetailPage } from './pages/TreatmentDetailPage';
import { ExpertisePage } from './pages/ExpertisePage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { FaqPage } from './pages/FaqPage';
import { PhotoGalleryPage, VideoGalleryPage } from './pages/GalleryPages';
import { ContactPage } from './pages/ContactPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsConditionsPage } from './pages/TermsConditionsPage';
import { AdminPage } from './pages/AdminPage';
import { SiteDataProvider } from './context/SiteDataContext';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  const openAppointment = (service?: string) => {
    setPreselectedService(service);
    setModalOpen(true);
  };

  return (
    <SiteDataProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollProgressBar />
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-[#123B5D]">
        <Navbar onOpenAppointment={openAppointment} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenAppointment={openAppointment} />} />
            <Route
              path="/about-doctor"
              element={<AboutDoctorPage onOpenAppointment={openAppointment} />}
            />
            <Route
              path="/infinity-clinics"
              element={<AboutClinicPage mode="clinic" onOpenAppointment={openAppointment} />}
            />
            <Route
              path="/cardiac-care-center"
              element={<AboutClinicPage mode="center" onOpenAppointment={openAppointment} />}
            />
            <Route path="/certificates-awards" element={<CertificatesAwardsPage />} />
            <Route
              path="/services"
              element={<ServicesPage onOpenAppointment={openAppointment} />}
            />
            <Route path="/treatments" element={<TreatmentsPage />} />
            <Route
              path="/treatments/:slug"
              element={<TreatmentDetailPage onOpenAppointment={openAppointment} />}
            />
            <Route
              path="/expertise"
              element={<ExpertisePage onOpenAppointment={openAppointment} />}
            />
            <Route path="/patient-reviews" element={<ReviewsPage />} />
            <Route path="/articles" element={<ArticlesPage defaultCategory="All" />} />
            <Route path="/blog" element={<ArticlesPage defaultCategory="Blog" />} />
            <Route path="/news-events" element={<ArticlesPage defaultCategory="News & Events" />} />
            <Route
              path="/case-of-the-month"
              element={<ArticlesPage defaultCategory="Case of the Month" />}
            />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/photo-gallery" element={<PhotoGalleryPage />} />
            <Route path="/video-gallery" element={<VideoGalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<HomePage onOpenAppointment={openAppointment} />} />
          </Routes>
        </main>
        <Footer />
        <FloatingActions onOpenAppointment={() => openAppointment()} />
        <AppointmentModal
          isOpen={modalOpen}
          initialService={preselectedService}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </BrowserRouter>
    </SiteDataProvider>
  );
};

export default App;

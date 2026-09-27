import React, { useState, useEffect } from 'react';
import { NavTab, AdminUser } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { PrivacyModal } from './components/PrivacyModal';
import { KLevelFinderModal } from './components/KLevelFinderModal';
import { PreVisitGuideModal } from './components/PreVisitGuideModal';
import { PublicTestimonialModal } from './components/PublicTestimonialModal';
import { MobileQuickBar } from './components/MobileQuickBar';
import { LeadPopup } from './components/LeadPopup';
import { WhatsAppButton } from './components/WhatsAppButton';
import { FloatingVisualizerButton } from './components/FloatingVisualizerButton';
import { ScreenReaderAnnouncer } from './components/ScreenReaderAnnouncer';
import { AriaValidatorDrawer } from './components/AriaValidatorDrawer';
import { LogoUploadModal } from './components/LogoUploadModal';
import { AdminToastProvider } from './components/admin/AdminToast';

import { HomeView } from './views/HomeView';
import { AboutView } from './views/AboutView';
import { ProstheticsView } from './views/ProstheticsView';
import { OrthoticsView } from './views/OrthoticsView';
import { RehabilitationView } from './views/RehabilitationView';
import { PatientJourneyView } from './views/PatientJourneyView';
import { PatientStoriesView } from './views/PatientStoriesView';
import { ProductsView } from './views/ProductsView';
import { ResourcesView } from './views/ResourcesView';
import { ContactView } from './views/ContactView';
import { VisualizerView } from './views/VisualizerView';
import { AdminDashboardView } from './views/AdminDashboardView';
import { AdminLoginView } from './views/admin/AdminLoginView';
import { useSEO } from './hooks/useSEO';

import { adminAuthStore } from './services/adminAuthStore';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');

  // Dynamically manage SEO, GEO, AEO, canonical tags, and screen reader announcements
  useSEO(activeTab);

  const [currentUser, setCurrentUser] = useState<AdminUser | null>(adminAuthStore.getCurrentUser());
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [consultationInitialMessage, setConsultationInitialMessage] = useState<string>('');
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isKLevelOpen, setIsKLevelOpen] = useState(false);
  const [isPreVisitOpen, setIsPreVisitOpen] = useState(false);
  const [isShareReviewOpen, setIsShareReviewOpen] = useState(false);
  const [isAriaValidatorOpen, setIsAriaValidatorOpen] = useState(false);
  const [isLogoUploadOpen, setIsLogoUploadOpen] = useState(false);

  // Sync route with URL hash / pathname on load & hashchange
  useEffect(() => {
    const handleHashOrPath = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      const path = window.location.pathname.replace('/', '').toLowerCase();

      if (hash === 'admin' || path === 'admin' || hash.startsWith('admin/')) {
        setActiveTab('admin');
      } else if (hash && ['home', 'about', 'prosthetics', 'orthotics', 'rehabilitation', 'journey', 'products', 'testimonials', 'resources', 'contact', 'visualizer'].includes(hash)) {
        setActiveTab(hash as NavTab);
      }
    };

    handleHashOrPath();
    window.addEventListener('hashchange', handleHashOrPath);
    return () => window.removeEventListener('hashchange', handleHashOrPath);
  }, []);

  // Global event listener for opening brand logo uploader
  useEffect(() => {
    const handleOpenUpload = () => setIsLogoUploadOpen(true);
    window.addEventListener('ppo_open_logo_upload', handleOpenUpload);
    return () => window.removeEventListener('ppo_open_logo_upload', handleOpenUpload);
  }, []);

  // Auth session listener
  useEffect(() => {
    const unsub = adminAuthStore.subscribe(() => {
      setCurrentUser(adminAuthStore.getCurrentUser());
    });
    return unsub;
  }, []);

  const handleAdminLoginSuccess = (user: AdminUser) => {
    setCurrentUser(user);
  };

  const handleAdminLogout = () => {
    adminAuthStore.logout();
    setCurrentUser(null);
  };

  // If viewing admin route, render isolated admin experience
  if (activeTab === 'admin') {
    return (
      <AdminToastProvider>
        {currentUser ? (
          <AdminDashboardView
            setActiveTab={setActiveTab}
            currentUser={currentUser}
            onLogout={handleAdminLogout}
          />
        ) : (
          <AdminLoginView
            onLoginSuccess={handleAdminLoginSuccess}
            onBackToSite={() => {
              setActiveTab('home');
              window.location.hash = '';
            }}
          />
        )}
      </AdminToastProvider>
    );
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeView
            setActiveTab={setActiveTab}
            onOpenConsultation={() => setIsConsultationOpen(true)}
            onOpenKLevelGuide={() => setIsKLevelOpen(true)}
            onOpenPreVisitGuide={() => setIsPreVisitOpen(true)}
          />
        );
      case 'about':
        return (
          <AboutView
            setActiveTab={setActiveTab}
            onOpenConsultation={() => setIsConsultationOpen(true)}
          />
        );
      case 'prosthetics':
        return (
          <ProstheticsView
            setActiveTab={setActiveTab}
            onOpenConsultation={() => setIsConsultationOpen(true)}
            onOpenKLevelGuide={() => setIsKLevelOpen(true)}
          />
        );
      case 'orthotics':
        return (
          <OrthoticsView
            setActiveTab={setActiveTab}
            onOpenConsultation={() => setIsConsultationOpen(true)}
          />
        );
      case 'rehabilitation':
        return (
          <RehabilitationView
            setActiveTab={setActiveTab}
            onOpenConsultation={() => setIsConsultationOpen(true)}
          />
        );
      case 'journey':
        return (
          <PatientJourneyView
            setActiveTab={setActiveTab}
            onOpenConsultation={() => setIsConsultationOpen(true)}
            onOpenPreVisitGuide={() => setIsPreVisitOpen(true)}
          />
        );
      case 'products':
        return (
          <ProductsView
            setActiveTab={setActiveTab}
            onOpenConsultation={() => setIsConsultationOpen(true)}
          />
        );
      case 'testimonials':
        return (
          <PatientStoriesView
            setActiveTab={setActiveTab}
            onOpenConsultation={() => setIsConsultationOpen(true)}
          />
        );
      case 'resources':
        return (
          <ResourcesView
            setActiveTab={setActiveTab}
            onOpenConsultation={() => setIsConsultationOpen(true)}
            onOpenKLevelGuide={() => setIsKLevelOpen(true)}
            onOpenPreVisitGuide={() => setIsPreVisitOpen(true)}
          />
        );
      case 'contact':
        return (
          <ContactView
            setActiveTab={setActiveTab}
            onOpenPrivacy={() => setIsPrivacyOpen(true)}
          />
        );
      case 'visualizer':
        return (
          <VisualizerView
            onOpenConsultation={(notes) => {
              if (notes) setConsultationInitialMessage(notes);
              setIsConsultationOpen(true);
            }}
          />
        );
      default:
        return (
          <HomeView
            setActiveTab={setActiveTab}
            onOpenConsultation={() => setIsConsultationOpen(true)}
            onOpenKLevelGuide={() => setIsKLevelOpen(true)}
            onOpenPreVisitGuide={() => setIsPreVisitOpen(true)}
          />
        );
    }
  };

  return (
    <AdminToastProvider>
      <div className="min-h-screen flex flex-col bg-[#F6F5F1] text-[#15282F] font-sans selection:bg-[#75AAA7]/25 selection:text-[#102A34] pb-16 md:pb-0">
        {/* Primary Sticky Clinical Navigation */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenConsultation={() => setIsConsultationOpen(true)}
          onOpenAriaValidator={() => setIsAriaValidatorOpen(true)}
          onOpenLogoUpload={() => setIsLogoUploadOpen(true)}
        />

        {/* Main Viewport Content */}
        <main className="flex-1 w-full" id="main-content">
          {renderActiveView()}
        </main>

        {/* Clinical Footer */}
        <Footer
          setActiveTab={setActiveTab}
          onOpenConsultation={() => setIsConsultationOpen(true)}
          onOpenPrivacy={() => setIsPrivacyOpen(true)}
          onOpenLogoUpload={() => setIsLogoUploadOpen(true)}
        />

        {/* Floating WhatsApp Action Button */}
        <WhatsAppButton />

        {/* Persistent Floating AI Try-On Action Button */}
        <FloatingVisualizerButton
          isVisible={activeTab !== 'visualizer' && activeTab !== 'admin'}
          onClick={() => {
            setActiveTab('visualizer');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        {/* Mobile Floating Quick Action Bar */}
        <MobileQuickBar
          onOpenConsultation={() => setIsConsultationOpen(true)}
          onOpenVisualizer={() => {
            setActiveTab('visualizer');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        {/* Lead Capture Popup (Appears once after brief session delay) */}
        <LeadPopup
          onOpenFullConsultation={() => setIsConsultationOpen(true)}
        />

        {/* Interactive Clinical Modals */}
        <ConsultationModal
          isOpen={isConsultationOpen}
          onClose={() => {
            setIsConsultationOpen(false);
            setConsultationInitialMessage('');
          }}
          initialMessage={consultationInitialMessage}
        />

        <PrivacyModal
          isOpen={isPrivacyOpen}
          onClose={() => setIsPrivacyOpen(false)}
        />

        <KLevelFinderModal
          isOpen={isKLevelOpen}
          onClose={() => setIsKLevelOpen(false)}
          onOpenConsultation={() => {
            setIsKLevelOpen(false);
            setIsConsultationOpen(true);
          }}
        />

        <PreVisitGuideModal
          isOpen={isPreVisitOpen}
          onClose={() => setIsPreVisitOpen(false)}
          onOpenConsultation={() => {
            setIsPreVisitOpen(false);
            setIsConsultationOpen(true);
          }}
        />

        {/* Public Testimonial Submission Modal */}
        <PublicTestimonialModal
          isOpen={isShareReviewOpen}
          onClose={() => setIsShareReviewOpen(false)}
        />

        {/* Live Clinical Screen Reader Announcer */}
        <ScreenReaderAnnouncer />

        {/* Screen Reader ARIA & WCAG Validator Drawer */}
        <AriaValidatorDrawer
          isOpen={isAriaValidatorOpen}
          onClose={() => setIsAriaValidatorOpen(false)}
        />

        {/* Brand Logo Upload & Customizer Modal */}
        <LogoUploadModal
          isOpen={isLogoUploadOpen}
          onClose={() => setIsLogoUploadOpen(false)}
        />
      </div>
    </AdminToastProvider>
  );
}

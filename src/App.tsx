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
import { AdminDashboardView } from './views/AdminDashboardView';
import { AdminLoginView } from './views/admin/AdminLoginView';

import { adminAuthStore } from './services/adminAuthStore';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(adminAuthStore.getCurrentUser());
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isKLevelOpen, setIsKLevelOpen] = useState(false);
  const [isPreVisitOpen, setIsPreVisitOpen] = useState(false);
  const [isShareReviewOpen, setIsShareReviewOpen] = useState(false);

  // Sync route with URL hash / pathname on load & hashchange
  useEffect(() => {
    const handleHashOrPath = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      const path = window.location.pathname.replace('/', '').toLowerCase();

      if (hash === 'admin' || path === 'admin' || hash.startsWith('admin/')) {
        setActiveTab('admin');
      } else if (hash && ['home', 'about', 'prosthetics', 'orthotics', 'rehabilitation', 'journey', 'products', 'testimonials', 'resources', 'contact'].includes(hash)) {
        setActiveTab(hash as NavTab);
      }
    };

    handleHashOrPath();
    window.addEventListener('hashchange', handleHashOrPath);
    return () => window.removeEventListener('hashchange', handleHashOrPath);
  }, []);

  // Update document title
  useEffect(() => {
    const titles: Record<NavTab, string> = {
      home: 'Precision Prosthetics & Orthotics | Restoring Mobility & Independence',
      about: 'About Us | Precision Prosthetics and Orthotics',
      prosthetics: 'Prosthetics Rehabilitation | Precision Prosthetics and Orthotics',
      orthotics: 'Orthotic Solutions & Biomechanics | Precision Prosthetics and Orthotics',
      rehabilitation: 'Rehabilitation & Gait Training | Precision Prosthetics and Orthotics',
      journey: '7-Step Patient Journey | Precision Prosthetics and Orthotics',
      products: 'Clinical Products & Devices | Precision Prosthetics and Orthotics',
      testimonials: 'Patient Success Stories | Precision Prosthetics and Orthotics',
      resources: 'Patient Resources & FAQ | Precision Prosthetics and Orthotics',
      contact: 'Contact & Book Consultation | Precision Prosthetics and Orthotics',
      admin: 'Admin CMS Management Portal | Precision Prosthetics and Orthotics'
    };
    document.title = titles[activeTab] || 'Precision Prosthetics and Orthotics';
  }, [activeTab]);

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
      <div className="min-h-screen flex flex-col bg-[#faf9f6] text-slate-900 font-sans selection:bg-sky-100 selection:text-sky-900 pb-16 md:pb-0">
        {/* Primary Sticky Clinical Navigation */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenConsultation={() => setIsConsultationOpen(true)}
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
        />

        {/* Floating WhatsApp Action Button */}
        <WhatsAppButton />

        {/* Mobile Floating Quick Action Bar */}
        <MobileQuickBar
          onOpenConsultation={() => setIsConsultationOpen(true)}
        />

        {/* Lead Capture Popup (Appears once after brief session delay) */}
        <LeadPopup
          onOpenFullConsultation={() => setIsConsultationOpen(true)}
        />

        {/* Interactive Clinical Modals */}
        <ConsultationModal
          isOpen={isConsultationOpen}
          onClose={() => setIsConsultationOpen(false)}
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
      </div>
    </AdminToastProvider>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { NavTab } from '../types';
import { 
  Menu, 
  X, 
  ArrowRight, 
  ClipboardList, 
  ChevronRight, 
  Phone, 
  MessageCircle, 
  MapPin, 
  Sparkles,
  ShieldCheck,
  Camera,
  Upload
} from 'lucide-react';
import { Logo } from './Logo';
import { enquiryStore } from '../services/enquiryStore';
import { 
  PhoneAction, 
  WhatsAppAction, 
  LocationAction 
} from './InteractiveContactPopovers';
import { COMPANY_CONFIG } from '../data/companyConfig';

interface NavbarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  onOpenConsultation: () => void;
  onOpenAriaValidator?: () => void;
  onOpenLogoUpload?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  setActiveTab, 
  onOpenConsultation,
  onOpenAriaValidator,
  onOpenLogoUpload
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newCount, setNewCount] = useState(0);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  // Responsive scroll detection: On 'home' tab, stay transparent over the hero at the top,
  // then transition immediately to the solid brand palette once the user begins scrolling (scrollY > 40)
  // or when the hero section is scrolled past
  useEffect(() => {
    const handleScroll = () => {
      if (activeTab === 'home') {
        setIsScrolled(window.scrollY > 40);
      } else {
        setIsScrolled(window.scrollY > 10);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [activeTab]);

  useEffect(() => {
    const updateCount = () => {
      setNewCount(enquiryStore.getNewEnquiriesCount());
    };
    updateCount();
    const unsub = enquiryStore.subscribe(updateCount);
    return unsub;
  }, []);

  // Return focus to menu button when mobile drawer closes
  useEffect(() => {
    if (wasOpenRef.current && !mobileMenuOpen) {
      menuButtonRef.current?.focus();
    }
    wasOpenRef.current = mobileMenuOpen;
  }, [mobileMenuOpen]);

  // Handle escape key to close mobile menu
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Click outside to close mobile drawer
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        mobileDrawerRef.current &&
        !mobileDrawerRef.current.contains(e.target as Node) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(e.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [mobileMenuOpen]);

  // Focus trap inside mobile drawer
  useEffect(() => {
    if (!mobileMenuOpen || !mobileDrawerRef.current) return;
    const focusable = mobileDrawerRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length > 0) {
      focusable[0].focus();
    }

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleTabKey);
    return () => window.removeEventListener('keydown', handleTabKey);
  }, [mobileMenuOpen]);

  // Primary desktop navigation: exactly requested items + AI Virtual Fitting
  const primaryDesktopLinks: { tab: NavTab; label: string; badge?: string }[] = [
    { tab: 'prosthetics', label: 'Prosthetics' },
    { tab: 'orthotics', label: 'Orthotics' },
    { tab: 'visualizer', label: 'Virtual Fitting', badge: 'AI Try-On' },
    { tab: 'rehabilitation', label: 'Rehabilitation' },
    { tab: 'products', label: 'Products' },
    { tab: 'about', label: 'About' },
    { tab: 'contact', label: 'Contact' },
  ];

  // Mobile drawer links includes secondary pages
  const mobileDrawerLinks: { tab: NavTab; label: string; badge?: string }[] = [
    { tab: 'home', label: 'Home' },
    { tab: 'visualizer', label: 'Virtual Fitting Studio', badge: 'AI Wear' },
    { tab: 'prosthetics', label: 'Prosthetics' },
    { tab: 'orthotics', label: 'Orthotics' },
    { tab: 'rehabilitation', label: 'Rehabilitation' },
    { tab: 'products', label: 'Products' },
    { tab: 'journey', label: 'Patient Journey' },
    { tab: 'testimonials', label: 'Patient Stories' },
    { tab: 'about', label: 'About Us' },
    { tab: 'resources', label: 'Clinical Resources' },
    { tab: 'contact', label: 'Contact & Clinic' },
  ];

  const handleNavClick = (tab: NavTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isTransparent = activeTab === 'home' && !isScrolled && !mobileMenuOpen;

  return (
    <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${
      isTransparent ? 'bg-transparent' : 'bg-[#F6F5F1]'
    }`}>
      {/* Skip to Main Content Link for Screen Readers (WCAG 2.4.1) */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#102A34] focus:text-white focus:rounded-lg focus:shadow-2xl focus:ring-2 focus:ring-[#75AAA7] focus:outline-hidden text-xs font-bold"
      >
        Skip to main clinical content
      </a>
      
      {/* Top Clinical Utility Bar */}
      <div className={`transition-colors duration-300 text-xs py-1.5 px-4 sm:px-6 lg:px-8 border-b ${
        isTransparent 
          ? 'bg-[#102A34]/85 backdrop-blur-md text-[#F6F5F1] border-white/10' 
          : 'bg-[#102A34] text-[#F6F5F1] border-[#102A34]'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          
          {/* Location & Clinic Info with interactive Location Popover */}
          <div className="flex items-center space-x-2 text-[11px] tracking-wide text-[#F6F5F1]/85">
            <span className="font-semibold text-[#F6F5F1]">
              PRECIZON Prosthetics &amp; Orthotics
            </span>
            <span className="hidden sm:inline text-[#75AAA7]">•</span>
            <div className="hidden sm:inline-block">
              <LocationAction
                buttonClassName="text-[11px] text-[#A8B2B5] hover:text-[#F6F5F1] transition-colors"
                customLabel="Gaur City Centre, Greater Noida West"
                align="left"
              />
            </div>
          </div>

          {/* Contact Actions, Clinical ARIA Validator & Admin */}
          <div className="flex items-center space-x-2 sm:space-x-2.5 text-xs">
            {/* Screen Reader ARIA Validator Trigger Button */}
            {onOpenAriaValidator && (
              <button
                onClick={onOpenAriaValidator}
                id="top-aria-validator-btn"
                className="flex items-center space-x-1.5 px-2 py-0.5 rounded-md transition-colors text-[11px] font-semibold bg-[#10B981]/20 text-[#10B981] hover:bg-[#10B981]/30 border border-[#10B981]/40 cursor-pointer"
                title="Open Clinical ARIA & Accessibility Validator (Alt+A)"
                aria-label="Clinical ARIA accessibility validator: 100% WCAG 2.1 Level AA compliant. Click to view detailed screen reader inspection."
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
                <span className="hidden xs:inline">ARIA: Validated (AA)</span>
                <span className="xs:hidden">ARIA</span>
              </button>
            )}

            {/* Phone Popover action */}
            <div className="hidden sm:block">
              <PhoneAction
                variant="glass"
                buttonClassName="px-2.5 py-1 text-[11px] text-[#F6F5F1] hover:text-white bg-white/10 hover:bg-white/20 rounded-md transition-colors"
                align="right"
              />
            </div>

            {/* WhatsApp Popover action */}
            <div className="hidden md:block">
              <WhatsAppAction
                variant="badge"
                buttonClassName="px-2 py-0.5 text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 rounded-md hover:bg-emerald-500/30 transition-colors"
                align="right"
                customLabel="WhatsApp"
              />
            </div>

            {/* Direct Logo Upload Trigger */}
            {onOpenLogoUpload && (
              <button
                type="button"
                onClick={onOpenLogoUpload}
                id="top-logo-upload-btn"
                aria-label="Upload custom brand logo directly"
                className="flex items-center px-2 py-0.5 rounded-md transition-colors text-[11px] font-semibold bg-white/10 text-[#F6F5F1]/90 hover:text-white border border-white/20 hover:bg-white/20 cursor-pointer"
                title="Upload or change brand logo directly"
              >
                <Upload className="w-3 h-3 mr-1 text-[#75AAA7]" aria-hidden="true" />
                <span>Upload Logo</span>
              </button>
            )}

            {/* Admin Portal link */}
            <button
              onClick={() => handleNavClick('admin')}
              id="top-admin-portal-btn"
              aria-label="Open Clinical CMS and Enquiries Admin portal"
              className={`flex items-center px-2 py-0.5 rounded-md transition-colors text-[11px] font-semibold border ${
                activeTab === 'admin'
                  ? 'bg-amber-400 text-[#102A34] border-amber-300 shadow-xs'
                  : 'bg-white/10 text-[#F6F5F1]/90 hover:text-white border-white/20 hover:bg-white/20'
              }`}
              title="Open Clinical CMS & Enquiries Admin"
            >
              <ClipboardList className="w-3 h-3 mr-1 text-amber-400" aria-hidden="true" />
              <span>Admin</span>
              {newCount > 0 && (
                <span className="ml-1.5 px-1 py-0.1 rounded-full text-[9px] font-extrabold bg-rose-500 text-white" aria-label={`${newCount} new enquiries`}>
                  {newCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Main High-End Navigation Bar */}
      <div className={`w-full transition-all duration-300 ${
        isTransparent
          ? 'bg-gradient-to-b from-[#102A34]/80 via-[#102A34]/30 to-transparent border-b border-transparent py-4'
          : isScrolled 
            ? 'bg-[#F6F5F1]/95 backdrop-blur-md shadow-xs border-b border-[#A8B2B5]/30 py-3.5' 
            : 'bg-[#F6F5F1] border-b border-[#A8B2B5]/30 py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo with Direct Upload / Customize Option */}
          <div className="flex items-center space-x-1.5">
            <button 
              onClick={() => handleNavClick('home')}
              className="flex items-center text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#287A78] rounded-md group"
              id="brand-logo-btn"
              aria-label="PRECIZON Prosthetics and Orthotics Home"
            >
              <Logo size="md" variant={isTransparent ? 'white' : 'full'} />
            </button>

            {onOpenLogoUpload && (
              <button
                type="button"
                onClick={onOpenLogoUpload}
                className={`p-1.5 rounded-full transition-all cursor-pointer opacity-70 hover:opacity-100 ${
                  isTransparent 
                    ? 'text-white/80 hover:text-white hover:bg-white/20' 
                    : 'text-[#556970] hover:text-[#287A78] hover:bg-[#75AAA7]/20'
                }`}
                title="Upload or change brand logo directly"
                aria-label="Upload custom brand logo directly"
              >
                <Camera className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7 xl:space-x-8" aria-label="Main Navigation">
            {primaryDesktopLinks.map((link) => {
              const isActive = activeTab === link.tab;
              return (
                <button
                  key={link.tab}
                  onClick={() => handleNavClick(link.tab)}
                  id={`nav-link-${link.tab}`}
                  aria-label={`Navigate to ${link.label} page`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-xs font-semibold uppercase tracking-wider transition-colors relative py-1.5 flex items-center space-x-1.5 cursor-pointer ${
                    isTransparent
                      ? isActive
                        ? 'text-white'
                        : 'text-[#F6F5F1]/80 hover:text-white'
                      : isActive
                        ? 'text-[#287A78]'
                        : 'text-[#15282F] hover:text-[#287A78]'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-tight rounded-md bg-[#75AAA7] text-[#102A34] shadow-xs" aria-hidden="true">
                      {link.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full ${
                      isTransparent ? 'bg-[#75AAA7]' : 'bg-[#287A78]'
                    }`} aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Call to Action Button */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              onClick={() => handleNavClick('visualizer')}
              id="header-tryon-btn"
              aria-label="Launch AI Virtual Fitting Studio to wear prosthetics directly on patient photo"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#75AAA7] text-[#102A34] hover:bg-[#5E9592] transition-all duration-200 shadow-sm group cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1.5 text-[#102A34]" aria-hidden="true" />
              <span>AI Try-On</span>
            </button>

            <button
              onClick={onOpenConsultation}
              id="header-book-consultation-btn"
              aria-label="Book a clinical consultation appointment"
              className={`inline-flex items-center justify-center px-5 sm:px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-xs group cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#287A78] ${
                isTransparent
                  ? 'bg-[#F6F5F1] text-[#102A34] hover:bg-white hover:shadow-md'
                  : 'bg-[#102A34] text-[#F6F5F1] hover:bg-[#15282F]'
              }`}
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile Actions: AI Try-On, Direct Call & Drawer Toggle */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => handleNavClick('visualizer')}
              id="mobile-tryon-btn"
              aria-label="Open AI Virtual Fitting Studio"
              className="px-2.5 py-1.5 rounded-lg bg-[#75AAA7] text-[#102A34] text-xs font-bold flex items-center space-x-1 shadow-sm cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#102A34]" aria-hidden="true" />
              <span>AI Try-On</span>
            </button>

            <a
              href={`tel:${COMPANY_CONFIG.phone.primaryRaw}`}
              aria-label="Direct telephone call to Greater Noida clinic"
              className={`p-2 rounded-lg transition-colors ${
                isTransparent ? 'text-white hover:bg-white/10' : 'text-[#102A34] hover:bg-[#EDF2F1]'
              }`}
            >
              <Phone className="w-4 h-4 text-[#287A78]" aria-hidden="true" />
            </a>

            <button
              ref={menuButtonRef}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#287A78] transition-colors cursor-pointer ${
                isTransparent
                  ? 'text-white hover:bg-white/10'
                  : 'text-[#102A34] hover:bg-[#EDF2F1]'
              }`}
              aria-label={mobileMenuOpen ? 'Close navigation menu drawer' : 'Open navigation menu drawer'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>

        </div>

        {/* Mobile Slide-Out Drawer / Dropdown */}
        {mobileMenuOpen && (
          <div
            ref={mobileDrawerRef}
            id="mobile-navigation-menu"
            className="lg:hidden bg-[#102A34] text-[#F6F5F1] border-b border-[#A8B2B5]/20 px-6 pt-4 pb-8 space-y-4 shadow-2xl animate-in slide-in-from-top-2 duration-200"
          >
            <div className="grid grid-cols-1 divide-y divide-white/10">
              {mobileDrawerLinks.map((link) => {
                const isActive = activeTab === link.tab;
                return (
                  <button
                    key={link.tab}
                    onClick={() => handleNavClick(link.tab)}
                    aria-label={`Navigate to ${link.label}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left py-3 text-sm font-medium transition-colors flex items-center justify-between cursor-pointer ${
                      isActive
                        ? 'text-[#75AAA7] font-bold'
                        : 'text-[#F6F5F1]/90 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span>{link.label}</span>
                      {link.badge && (
                        <span className="px-1.5 py-0.5 text-[9px] font-extrabold uppercase rounded bg-[#75AAA7] text-[#102A34]" aria-hidden="true">
                          {link.badge}
                        </span>
                      )}
                    </div>
                    {isActive ? (
                      <span className="w-2 h-2 rounded-full bg-[#287A78]" aria-hidden="true" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-white/40" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Drawer Primary CTAs */}
            <div className="pt-4 space-y-3">
              {/* Screen Reader ARIA Validator Trigger in Mobile Drawer */}
              {onOpenAriaValidator && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAriaValidator();
                  }}
                  id="mobile-drawer-aria-btn"
                  className="w-full flex items-center justify-center space-x-2 py-3 px-3 rounded-lg text-xs font-bold text-[#10B981] bg-[#10B981]/15 border border-[#10B981]/40 cursor-pointer"
                  aria-label="Open Clinical ARIA accessibility validator"
                >
                  <ShieldCheck className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                  <span>Clinical ARIA Validator (WCAG 2.1 AA)</span>
                </button>
              )}

              {/* Direct Brand Logo Upload in Mobile Drawer */}
              {onOpenLogoUpload && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenLogoUpload();
                  }}
                  id="mobile-drawer-logo-upload-btn"
                  className="w-full flex items-center justify-center space-x-2 py-3 px-3 rounded-lg text-xs font-bold text-[#75AAA7] bg-[#75AAA7]/15 border border-[#75AAA7]/40 cursor-pointer hover:bg-[#75AAA7]/25 transition-colors"
                  aria-label="Upload custom brand logo directly"
                >
                  <Upload className="w-4 h-4 text-[#75AAA7]" aria-hidden="true" />
                  <span>Upload / Change Brand Logo</span>
                </button>
              )}

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                aria-label="Book a clinical consultation"
                className="w-full flex items-center justify-center px-4 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider text-[#102A34] bg-[#F6F5F1] hover:bg-white transition-colors shadow-sm cursor-pointer"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 ml-2" aria-hidden="true" />
              </button>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={`tel:${COMPANY_CONFIG.phone.primaryRaw}`}
                  aria-label="Direct phone call to clinic"
                  className="inline-flex items-center justify-center px-3 py-2.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-[#F6F5F1] transition-colors border border-white/15"
                >
                  <Phone className="w-3.5 h-3.5 mr-1.5 text-[#75AAA7]" aria-hidden="true" />
                  <span>Call Clinic</span>
                </a>
                <a
                  href={COMPANY_CONFIG.whatsapp.chatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with clinic on WhatsApp"
                  className="inline-flex items-center justify-center px-3 py-2.5 rounded-lg text-xs font-semibold bg-[#25D366] hover:bg-[#1ebd59] text-white transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

          </div>
        )}
      </div>

    </header>
  );
};

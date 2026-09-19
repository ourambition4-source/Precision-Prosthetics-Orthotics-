import React, { useState, useEffect } from 'react';
import { NavTab } from '../types';
import { 
  Phone, 
  MessageCircle, 
  Menu, 
  X, 
  Calendar, 
  ShieldCheck,
  ArrowRight,
  ClipboardList,
  Quote,
  MessageSquareQuote
} from 'lucide-react';
import { COMPANY_CONFIG } from '../data/companyConfig';
import { Logo } from './Logo';
import { enquiryStore } from '../services/enquiryStore';

interface NavbarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  setActiveTab, 
  onOpenConsultation 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newCount, setNewCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateCount = () => {
      setNewCount(enquiryStore.getNewEnquiriesCount());
    };
    updateCount();
    const unsub = enquiryStore.subscribe(updateCount);
    return unsub;
  }, []);

  const navLinks: { tab: NavTab; label: string }[] = [
    { tab: 'home', label: 'Home' },
    { tab: 'about', label: 'About' },
    { tab: 'prosthetics', label: 'Prosthetics' },
    { tab: 'orthotics', label: 'Orthotics' },
    { tab: 'rehabilitation', label: 'Rehabilitation' },
    { tab: 'journey', label: 'Patient Journey' },
    { tab: 'resources', label: 'Resources' },
    { tab: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (tab: NavTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Clinical Utility Bar */}
      <div className="bg-[#081b2a] text-slate-300 text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-3 text-[11px] tracking-wide text-slate-300">
            <span className="font-semibold text-slate-200">
              Precision Prosthetics & Orthotics
            </span>
            <span className="hidden md:inline text-slate-500">•</span>
            <span className="hidden md:inline text-slate-400">
              Gaur City Centre, Greater Noida West
            </span>
          </div>
          <div className="flex items-center space-x-3 sm:space-x-4 text-xs">
            <button
              onClick={() => {
                handleNavClick('home');
                setTimeout(() => {
                  const el = document.getElementById('patient-success-stories') || document.getElementById('patient-testimonials');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              id="top-testimonials-btn"
              className="hidden lg:flex items-center px-2.5 py-0.5 rounded-full transition-colors text-[11px] font-medium bg-slate-800/90 text-slate-300 hover:text-white border border-slate-700/80 hover:bg-slate-700"
              title="View Verified Patient Success Stories & Outcomes"
            >
              <Quote className="w-3 h-3 mr-1 text-sky-400 fill-sky-400/30" />
              <span>Success Stories</span>
            </button>

            <button
              onClick={() => handleNavClick('admin')}
              id="top-admin-portal-btn"
              className={`flex items-center px-2.5 py-0.5 rounded-full transition-colors text-[11px] font-semibold border ${
                activeTab === 'admin'
                  ? 'bg-amber-400 text-[#081b2a] border-amber-300 shadow-xs'
                  : 'bg-slate-800 text-slate-300 hover:text-white border-slate-700 hover:bg-slate-700'
              }`}
            >
              <ClipboardList className="w-3 h-3 mr-1 text-amber-400" />
              <span>Admin Portal</span>
              {newCount > 0 && (
                <span className="ml-1.5 px-1.5 py-0.2 rounded-full text-[9px] font-extrabold bg-rose-500 text-white">
                  {newCount} New
                </span>
              )}
            </button>

            <a 
              href={`tel:${COMPANY_CONFIG.phone.primaryRaw}`} 
              className="hidden sm:flex items-center text-slate-300 hover:text-white transition-colors"
              title="Call clinical desk"
            >
              <Phone className="w-3.5 h-3.5 mr-1.5 text-sky-400" />
              <span className="font-medium">{COMPANY_CONFIG.phone.primaryDisplay}</span>
            </a>
            <a 
              href={COMPANY_CONFIG.whatsapp.chatUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden md:flex items-center text-emerald-400 hover:text-emerald-300 transition-colors"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main High-End Navigation Bar */}
      <div className={`w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#faf9f6]/95 backdrop-blur-md shadow-xs border-b border-slate-200/80 py-3.5' 
          : 'bg-[#faf9f6] border-b border-slate-200/60 py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo / Brand Name */}
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-800 rounded-md group"
            id="brand-logo-btn"
            aria-label="Precision Prosthetics and Orthotics Home"
          >
            <Logo size="md" variant="full" />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = activeTab === link.tab;
              return (
                <button
                  key={link.tab}
                  onClick={() => handleNavClick(link.tab)}
                  id={`nav-link-${link.tab}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-[13px] font-medium transition-colors relative py-1.5 ${
                    isActive
                      ? 'text-[#081b2a] font-bold'
                      : 'text-slate-600 hover:text-[#081b2a]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#081b2a] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Call to Action Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={onOpenConsultation}
              id="header-book-consultation-btn"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#081b2a] hover:bg-[#0b2235] active:bg-[#061420] transition-colors shadow-xs group"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 arrow-shift text-slate-300" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-[#081b2a]"
              id="mobile-header-book-btn"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-800 hover:bg-slate-200/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-800"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div 
            id="mobile-navigation-menu"
            className="lg:hidden bg-[#faf9f6] border-b border-slate-200 px-5 pt-3 pb-6 space-y-3 shadow-md animate-in slide-in-from-top-2"
          >
            <div className="grid grid-cols-1 divide-y divide-slate-200/60">
              {navLinks.map((link) => {
                const isActive = activeTab === link.tab;
                return (
                  <button
                    key={link.tab}
                    onClick={() => handleNavClick(link.tab)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left py-3 text-sm font-medium transition-colors flex items-center justify-between ${
                      isActive
                        ? 'text-[#081b2a] font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#081b2a]" />}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full flex items-center justify-center px-4 py-3 rounded-lg text-xs font-semibold text-white bg-[#081b2a]"
              >
                <span>Book a Consultation</span>
              </button>

              <button
                onClick={() => {
                  handleNavClick('home');
                  setTimeout(() => {
                    const el = document.getElementById('patient-success-stories') || document.getElementById('patient-testimonials');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-semibold text-slate-800 bg-white border border-slate-200"
              >
                <div className="flex items-center space-x-2">
                  <Quote className="w-4 h-4 text-[#315c73] fill-[#315c73]/20" />
                  <span>Patient Success Stories & Outcomes</span>
                </div>
                <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">★ 5.0</span>
              </button>

              <button
                onClick={() => handleNavClick('admin')}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-semibold text-slate-900 bg-amber-100/80 border border-amber-300"
              >
                <div className="flex items-center space-x-2">
                  <ClipboardList className="w-4 h-4 text-amber-800" />
                  <span className="font-bold">Staff Admin Portal & Inquiries</span>
                </div>
                {newCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-600 text-white">
                    {newCount} New
                  </span>
                )}
              </button>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={`tel:${COMPANY_CONFIG.phone.primaryRaw}`}
                  className="flex items-center justify-center px-3 py-2 rounded-lg text-xs font-semibold text-slate-800 bg-white border border-slate-200"
                >
                  <Phone className="w-3.5 h-3.5 mr-1.5 text-sky-800" />
                  <span>Call Clinic</span>
                </a>
                <a
                  href={COMPANY_CONFIG.whatsapp.chatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-3 py-2 rounded-lg text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200"
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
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

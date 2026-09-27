import React from 'react';
import { NavTab } from '../types';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  ArrowUpRight, 
  Quote,
  ShieldCheck,
  Navigation,
  Upload
} from 'lucide-react';
import { COMPANY_CONFIG } from '../data/companyConfig';
import { Logo } from './Logo';
import { 
  PhoneAction, 
  WhatsAppAction, 
  LocationAction, 
  EmailAction 
} from './InteractiveContactPopovers';

interface FooterProps {
  setActiveTab: (tab: NavTab) => void;
  onOpenConsultation: () => void;
  onOpenPrivacy: () => void;
  onOpenLogoUpload?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  setActiveTab, 
  onOpenConsultation,
  onOpenPrivacy,
  onOpenLogoUpload
}) => {
  const handleNav = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#102A34] text-[#F6F5F1] border-t border-[#A8B2B5]/20" id="site-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        
        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex flex-col space-y-2">
              <div className="flex items-center">
                <Logo size="md" variant="white" onOpenUpload={onOpenLogoUpload} />
              </div>
              {onOpenLogoUpload && (
                <button
                  type="button"
                  onClick={onOpenLogoUpload}
                  className="inline-flex items-center space-x-1.5 text-[11px] text-[#A8B2B5] hover:text-white transition-colors cursor-pointer w-fit pt-0.5"
                >
                  <Upload className="w-3 h-3 text-[#75AAA7]" />
                  <span>Upload / Customize Brand Logo</span>
                </button>
              )}
            </div>

            <p className="text-xs sm:text-sm text-[#A8B2B5] leading-relaxed max-w-sm">
              Personalised prosthetic, orthotic and rehabilitation care designed around your movement and everyday life. Clinical excellence and empathetic care in Greater Noida West.
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center text-xs font-bold text-[#F6F5F1] hover:text-[#75AAA7] transition-colors group"
                id="footer-book-consult-btn"
              >
                <span>Book a Consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#287A78]" />
              </button>
            </div>
          </div>

          {/* Clinical Solutions */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold text-[#F6F5F1] uppercase tracking-widest">
              Clinical Solutions
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button 
                  onClick={() => handleNav('prosthetics')} 
                  className="text-[#A8B2B5] hover:text-[#F6F5F1] transition-colors text-left"
                >
                  Lower-Limb Prosthetics
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('prosthetics')} 
                  className="text-[#A8B2B5] hover:text-[#F6F5F1] transition-colors text-left"
                >
                  Upper-Limb Prosthetics
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('prosthetics')} 
                  className="text-[#A8B2B5] hover:text-[#F6F5F1] transition-colors text-left"
                >
                  Diagnostic Check Sockets
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('orthotics')} 
                  className="text-[#A8B2B5] hover:text-[#F6F5F1] transition-colors text-left"
                >
                  Custom AFOs &amp; KAFOs
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('orthotics')} 
                  className="text-[#A8B2B5] hover:text-[#F6F5F1] transition-colors text-left"
                >
                  Spinal &amp; Pediatric Bracing
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('rehabilitation')} 
                  className="text-[#A8B2B5] hover:text-[#F6F5F1] transition-colors text-left"
                >
                  Gait &amp; Mobility Rehabilitation
                </button>
              </li>
            </ul>
          </div>

          {/* Patient Care */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold text-[#F6F5F1] uppercase tracking-widest">
              Patient Care
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button 
                  onClick={() => handleNav('testimonials')} 
                  className="text-[#A8B2B5] hover:text-[#F6F5F1] transition-colors text-left"
                >
                  Patient Stories &amp; Reviews
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('journey')} 
                  className="text-[#A8B2B5] hover:text-[#F6F5F1] transition-colors text-left"
                >
                  Patient Journey
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('about')} 
                  className="text-[#A8B2B5] hover:text-[#F6F5F1] transition-colors text-left"
                >
                  About Our Approach
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('products')} 
                  className="text-[#A8B2B5] hover:text-[#F6F5F1] transition-colors text-left"
                >
                  Mobility Products
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('resources')} 
                  className="text-[#A8B2B5] hover:text-[#F6F5F1] transition-colors text-left"
                >
                  Limb Care &amp; FAQs
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenPrivacy} 
                  className="text-[#A8B2B5] hover:text-[#F6F5F1] transition-colors text-left"
                >
                  Privacy &amp; Disclaimers
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details with Interactive Popovers */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold text-[#F6F5F1] uppercase tracking-widest">
              Clinic &amp; Contact
            </h3>
            <div className="space-y-3 text-xs text-[#A8B2B5]">
              {/* Location */}
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#287A78] shrink-0 mt-0.5" />
                <div>
                  <p className="leading-relaxed text-[#F6F5F1]/90">
                    {COMPANY_CONFIG.address.fullDisplay}
                  </p>
                  <div className="pt-1">
                    <LocationAction
                      buttonClassName="text-[11px] font-semibold text-[#75AAA7] hover:text-white transition-colors"
                      customLabel="Get Directions →"
                      align="left"
                    />
                  </div>
                </div>
              </div>

              {/* Phone with popover */}
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-[#287A78] shrink-0" />
                <PhoneAction
                  variant="dark"
                  buttonClassName="px-0 py-0 text-xs font-medium text-[#A8B2B5] hover:text-white bg-transparent"
                  align="left"
                />
              </div>

              {/* WhatsApp with popover */}
              <div className="flex items-center space-x-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <WhatsAppAction
                  variant="badge"
                  buttonClassName="px-0 py-0 text-xs font-medium text-emerald-400 hover:text-emerald-300 bg-transparent border-none"
                  customLabel={`${COMPANY_CONFIG.whatsapp.display} (Chat on WhatsApp)`}
                  align="left"
                />
              </div>

              {/* Email with popover */}
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-[#287A78] shrink-0" />
                <EmailAction
                  buttonClassName="px-0 py-0 text-xs text-[#A8B2B5] hover:text-white"
                  align="left"
                />
              </div>

              <div className="pt-2 text-[11px] text-[#A8B2B5] border-t border-[#A8B2B5]/20">
                <p className="font-semibold text-[#F6F5F1]">Hours:</p>
                <p>{COMPANY_CONFIG.workingHours.mondayToSaturday}</p>
                <p className="text-[#A8B2B5]/80 pt-0.5">{COMPANY_CONFIG.workingHours.appointmentNote}</p>
              </div>
            </div>
          </div>

        </div>

        {/* Legal and Disclaimer Notice */}
        <div className="mt-16 pt-8 border-t border-[#A8B2B5]/20 text-xs text-[#A8B2B5] space-y-4">
          <div className="bg-[#15282F] p-4 rounded-xl border border-[#A8B2B5]/20 leading-relaxed text-[11px] text-[#A8B2B5]">
            <span className="font-semibold text-[#F6F5F1] block mb-1">Medical Disclaimer:</span>
            Information on this website is for educational purposes and does not constitute formal medical diagnosis or guaranteed treatment outcomes. Every prosthetic and orthotic device is individually evaluated, prescribed, and fitted by certified clinical practitioners in accordance with individual anatomical requirements.
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 text-[11px] text-[#A8B2B5]">
            <p>© {new Date().getFullYear()} {COMPANY_CONFIG.companyName}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <button onClick={onOpenPrivacy} className="hover:text-white underline transition-colors">
                Patient Privacy
              </button>
              <span>•</span>
              <button onClick={onOpenPrivacy} className="hover:text-white underline transition-colors">
                Clinical Disclaimers
              </button>
              <span>•</span>
              <button onClick={() => handleNav('contact')} className="hover:text-white underline transition-colors">
                Map &amp; Directions
              </button>
              <span>•</span>
              <button onClick={() => handleNav('admin')} className="text-amber-400 hover:text-amber-300 font-semibold underline transition-colors">
                Staff Admin Portal
              </button>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

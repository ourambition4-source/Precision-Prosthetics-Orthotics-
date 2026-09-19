import React from 'react';
import { NavTab } from '../types';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  ArrowUpRight, 
  FileText,
  Quote,
  MessageSquareQuote
} from 'lucide-react';
import { COMPANY_CONFIG } from '../data/companyConfig';
import { Logo } from './Logo';

interface FooterProps {
  setActiveTab: (tab: NavTab) => void;
  onOpenConsultation: () => void;
  onOpenPrivacy: () => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  setActiveTab, 
  onOpenConsultation,
  onOpenPrivacy 
}) => {
  const handleNav = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#081b2a] text-slate-300 border-t border-slate-800" id="site-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        
        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center">
              <Logo size="md" variant="white" />
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Personalised prosthetic, orthotic and rehabilitation solutions designed around each person's mobility, comfort and everyday life. Clinical excellence and human care in Greater Noida West.
            </p>

            <div className="pt-2">
              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center text-xs font-semibold text-white hover:text-sky-300 transition-colors group"
                id="footer-book-consult-btn"
              >
                <span>Request Clinical Consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-sky-400" />
              </button>
            </div>
          </div>

          {/* Clinical Disciplines */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest">
              Clinical Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button 
                  onClick={() => handleNav('prosthetics')} 
                  className="text-slate-400 hover:text-white transition-colors text-left"
                >
                  Lower-Limb Prosthetics
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('prosthetics')} 
                  className="text-slate-400 hover:text-white transition-colors text-left"
                >
                  Upper-Limb Prosthetics
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('prosthetics')} 
                  className="text-slate-400 hover:text-white transition-colors text-left"
                >
                  Diagnostic Check Sockets
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('orthotics')} 
                  className="text-slate-400 hover:text-white transition-colors text-left"
                >
                  Custom AFOs & KAFOs
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('orthotics')} 
                  className="text-slate-400 hover:text-white transition-colors text-left"
                >
                  Spinal & Pediatric Bracing
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('rehabilitation')} 
                  className="text-slate-400 hover:text-white transition-colors text-left"
                >
                  Gait & Mobility Training
                </button>
              </li>
            </ul>
          </div>

          {/* Patient Care */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest">
              Patient Care
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button 
                  onClick={() => {
                    handleNav('home');
                    setTimeout(() => {
                      const el = document.getElementById('patient-success-stories') || document.getElementById('patient-testimonials');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }} 
                  className="text-slate-400 hover:text-white transition-colors text-left inline-flex items-center"
                >
                  <Quote className="w-3 h-3 mr-1.5 text-sky-400" />
                  <span>Success Stories & Reviews</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('journey')} 
                  className="text-slate-400 hover:text-white transition-colors text-left"
                >
                  7-Stage Pathway
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('about')} 
                  className="text-slate-400 hover:text-white transition-colors text-left"
                >
                  Clinical Standards
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('resources')} 
                  className="text-slate-400 hover:text-white transition-colors text-left"
                >
                  Limb Care & FAQs
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('resources')} 
                  className="text-slate-400 hover:text-white transition-colors text-left"
                >
                  Physician Referrals
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenPrivacy} 
                  className="text-slate-400 hover:text-white transition-colors text-left"
                >
                  Privacy & Disclaimers
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest">
              Clinic Location
            </h3>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {COMPANY_CONFIG.address.line1}, {COMPANY_CONFIG.address.line2}, {COMPANY_CONFIG.address.city}, {COMPANY_CONFIG.address.state} {COMPANY_CONFIG.address.postalCode}
                </span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <a href={`tel:${COMPANY_CONFIG.phone.primaryRaw}`} className="hover:text-white transition-colors font-medium">
                  {COMPANY_CONFIG.phone.primaryDisplay}
                </a>
              </div>
              <div className="flex items-center space-x-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a 
                  href={COMPANY_CONFIG.whatsapp.chatUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300 transition-colors"
                >
                  {COMPANY_CONFIG.whatsapp.display} (WhatsApp)
                </a>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a href={`mailto:${COMPANY_CONFIG.email.care}`} className="hover:text-white transition-colors">
                  {COMPANY_CONFIG.email.care}
                </a>
              </div>
              <div className="pt-2 text-[11px] text-slate-400">
                <p className="font-semibold text-slate-300">Consultation Hours:</p>
                <p>{COMPANY_CONFIG.workingHours.mondayToSaturday}</p>
                <p className="text-slate-500 pt-0.5">{COMPANY_CONFIG.workingHours.appointmentNote}</p>
              </div>
            </div>
          </div>

        </div>

        {/* Legal and Disclaimer Notice */}
        <div className="mt-16 pt-8 border-t border-slate-800/80 text-xs text-slate-500 space-y-4">
          <div className="bg-[#05131f] p-4 rounded-lg border border-slate-800/60 leading-relaxed text-[11px] text-slate-400">
            <span className="font-semibold text-slate-300 block mb-1">Medical Disclaimer:</span>
            Information on this website is for educational purposes and does not constitute formal medical diagnosis or guaranteed treatment outcomes. Every prosthetic and orthotic device is individually evaluated, prescribed, and fitted by certified clinical practitioners in accordance with anatomical requirements.
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 text-[11px] text-slate-400">
            <p>© {new Date().getFullYear()} {COMPANY_CONFIG.companyName}. All rights reserved.</p>
            <div className="flex items-center space-x-4">
              <button onClick={onOpenPrivacy} className="hover:text-white underline transition-colors">
                Patient Privacy
              </button>
              <span>•</span>
              <button onClick={onOpenPrivacy} className="hover:text-white underline transition-colors">
                Clinical Disclaimers
              </button>
              <span>•</span>
              <button onClick={() => handleNav('contact')} className="hover:text-white underline transition-colors">
                Map & Directions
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

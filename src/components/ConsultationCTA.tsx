import React from 'react';
import { Calendar, Phone, ArrowRight, MessageCircle } from 'lucide-react';
import { COMPANY_CONFIG } from '../data/companyConfig';
import { NavTab } from '../types';

interface ConsultationCTAProps {
  onOpenConsultation: () => void;
  setActiveTab?: (tab: NavTab) => void;
  title?: string;
  subtitle?: string;
}

export const ConsultationCTA: React.FC<ConsultationCTAProps> = ({
  onOpenConsultation,
  setActiveTab,
  title = 'Your next step starts with a conversation.',
  subtitle = 'Speak with our clinical team about your prosthetic, orthotic or rehabilitation needs.'
}) => {
  return (
    <section className="w-full bg-[#081b2a] text-white py-20 sm:py-24 border-t border-slate-800" aria-label="Consultation Call to Action">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
            Clinical Consultation & Assessment
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium tracking-tight text-white leading-tight">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto leading-relaxed font-normal">
            {subtitle}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider text-[#081b2a] bg-white hover:bg-slate-100 transition-colors shadow-xs group"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-3.5 h-3.5 ml-2 arrow-shift text-[#081b2a]" aria-hidden="true" />
            </button>

            {setActiveTab && (
              <button
                onClick={() => {
                  setActiveTab('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-lg text-xs font-semibold tracking-wider text-slate-200 bg-transparent hover:bg-slate-800/60 border border-slate-700 transition-colors"
              >
                <span>Clinic Directions & Map</span>
              </button>
            )}

            <a
              href={COMPANY_CONFIG.whatsapp.chatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-lg text-xs font-semibold tracking-wider text-emerald-300 bg-emerald-950/40 hover:bg-emerald-950/70 border border-emerald-800/60 transition-colors"
            >
              <MessageCircle className="w-4 h-4 mr-2 text-emerald-400" aria-hidden="true" />
              <span>WhatsApp Consultation</span>
            </a>
          </div>

          <div className="pt-8 border-t border-slate-800/80 text-xs text-slate-400 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <span>Direct Clinical Line: <a href={`tel:${COMPANY_CONFIG.phone.primaryRaw}`} className="text-slate-200 hover:underline font-medium">{COMPANY_CONFIG.phone.primaryDisplay}</a></span>
            <span className="hidden sm:inline text-slate-600">•</span>
            <span>Gaur City Centre, Greater Noida West</span>
            <span className="hidden sm:inline text-slate-600">•</span>
            <span>Consultations by Prior Appointment</span>
          </div>
        </div>
      </div>
    </section>
  );
};

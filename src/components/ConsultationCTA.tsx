import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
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
    <section className="w-full bg-[#102A34] text-[#F6F5F1] py-20 sm:py-24 border-t border-[#A8B2B5]/20" aria-label="Consultation Call to Action">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#75AAA7]">
            Clinical Consultation &amp; Assessment
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium tracking-tight text-[#F6F5F1] leading-tight">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-[#A8B2B5] max-w-xl mx-auto leading-relaxed font-normal">
            {subtitle}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#102A34] bg-[#F6F5F1] hover:bg-white transition-colors shadow-xs group cursor-pointer"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-3.5 h-3.5 ml-2 transition-transform group-hover:translate-x-1 text-[#102A34]" aria-hidden="true" />
            </button>

            {setActiveTab && (
              <button
                onClick={() => {
                  setActiveTab('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#F6F5F1] bg-white/10 hover:bg-white/15 border border-white/20 transition-colors cursor-pointer"
              >
                <span>Clinic Directions &amp; Map</span>
              </button>
            )}

            <a
              href={COMPANY_CONFIG.whatsapp.chatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-950/50 hover:bg-emerald-950/80 border border-emerald-800/60 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 mr-2 text-emerald-400" aria-hidden="true" />
              <span>WhatsApp Consultation</span>
            </a>
          </div>

          <div className="pt-8 border-t border-white/10 text-xs text-[#A8B2B5] flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <span>Direct Clinical Line: <a href={`tel:${COMPANY_CONFIG.phone.primaryRaw}`} className="text-[#F6F5F1] hover:underline font-medium">{COMPANY_CONFIG.phone.primaryDisplay}</a></span>
            <span className="hidden sm:inline text-white/30">•</span>
            <span>Gaur City Centre, Greater Noida West</span>
            <span className="hidden sm:inline text-white/30">•</span>
            <span>Consultations by Prior Appointment</span>
          </div>
        </div>
      </div>
    </section>
  );
};

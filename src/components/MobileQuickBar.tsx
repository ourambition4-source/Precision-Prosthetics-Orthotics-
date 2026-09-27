import React from 'react';
import { Phone, MessageCircle, Calendar, Sparkles } from 'lucide-react';
import { COMPANY_CONFIG } from '../data/companyConfig';

interface MobileQuickBarProps {
  onOpenConsultation: () => void;
  onOpenVisualizer?: () => void;
}

export const MobileQuickBar: React.FC<MobileQuickBarProps> = ({ 
  onOpenConsultation,
  onOpenVisualizer 
}) => {
  return (
    <aside 
      aria-label="Quick mobile contact" 
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F6F5F1]/95 backdrop-blur-md border-t border-[#A8B2B5]/30 px-3 py-2 shadow-lg"
    >
      <div className={`grid ${onOpenVisualizer ? 'grid-cols-4' : 'grid-cols-3'} gap-1.5`}>
        <a
          href={`tel:${COMPANY_CONFIG.phone.primaryRaw}`}
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-lg bg-white text-[#102A34] text-[9px] font-bold border border-[#A8B2B5]/30 active:bg-[#EDF2F1] transition-colors"
          id="mobile-quick-call"
        >
          <Phone className="w-3.5 h-3.5 text-[#287A78] mb-0.5" />
          <span>Call</span>
        </a>

        <a
          href={COMPANY_CONFIG.whatsapp.chatUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-300/60 text-[9px] font-bold active:bg-emerald-100 transition-colors"
          id="mobile-quick-whatsapp"
        >
          <MessageCircle className="w-3.5 h-3.5 text-emerald-600 mb-0.5" />
          <span>WhatsApp</span>
        </a>

        {onOpenVisualizer && (
          <button
            type="button"
            onClick={onOpenVisualizer}
            className="flex flex-col items-center justify-center py-1.5 px-1 rounded-lg bg-[#75AAA7]/25 text-[#102A34] text-[9px] font-extrabold border border-[#75AAA7]/50 active:bg-[#75AAA7]/40 transition-colors"
            id="mobile-quick-visualizer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#102A34] mb-0.5" />
            <span>AI Try-On</span>
          </button>
        )}

        <button
          type="button"
          onClick={onOpenConsultation}
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-lg bg-[#102A34] text-[#F6F5F1] text-[9px] font-bold active:bg-[#15282F] shadow-xs transition-colors"
          id="mobile-quick-book"
        >
          <Calendar className="w-3.5 h-3.5 text-[#75AAA7] mb-0.5" />
          <span>Book Visit</span>
        </button>
      </div>
    </aside>
  );
};

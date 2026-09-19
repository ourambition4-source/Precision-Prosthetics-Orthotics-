import React from 'react';
import { Phone, MessageCircle, Calendar } from 'lucide-react';
import { COMPANY_CONFIG } from '../data/companyConfig';

interface MobileQuickBarProps {
  onOpenConsultation: () => void;
}

export const MobileQuickBar: React.FC<MobileQuickBarProps> = ({ onOpenConsultation }) => {
  return (
    <aside aria-label="Quick contact" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-3 py-2 shadow-lg">
      <div className="grid grid-cols-3 gap-2">
        <a
          href={`tel:${COMPANY_CONFIG.phone.primaryRaw}`}
          className="flex flex-col items-center justify-center py-2 px-2 rounded-md bg-slate-100 text-slate-800 text-[10px] font-bold active:bg-slate-200"
          id="mobile-quick-call"
        >
          <Phone className="w-3.5 h-3.5 text-[#315c73] mb-0.5" />
          <span>Call Clinic</span>
        </a>

        <a
          href={COMPANY_CONFIG.whatsapp.chatUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-2 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200/60 text-[10px] font-bold active:bg-emerald-100"
          id="mobile-quick-whatsapp"
        >
          <MessageCircle className="w-3.5 h-3.5 text-emerald-600 mb-0.5" />
          <span>WhatsApp</span>
        </a>

        <button
          onClick={onOpenConsultation}
          className="flex flex-col items-center justify-center py-2 px-2 rounded-md bg-[#081b2a] text-white text-[10px] font-bold active:bg-[#0b2235] shadow-xs"
          id="mobile-quick-book"
        >
          <Calendar className="w-3.5 h-3.5 text-slate-300 mb-0.5" />
          <span>Book Visit</span>
        </button>
      </div>
    </aside>
  );
};

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { COMPANY_CONFIG } from '../data/companyConfig';

export const WhatsAppButton: React.FC = () => {
  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-30 print:hidden">
      <a
        href={COMPANY_CONFIG.whatsapp.chatUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Direct WhatsApp consultation with Precision Prosthetics and Orthotics clinical desk"
        className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 group"
      >
        <MessageCircle className="w-5 h-5 text-white" aria-hidden="true" />
        <span className="hidden sm:inline text-xs font-bold tracking-wide">
          WhatsApp Desk
        </span>
      </a>
    </div>
  );
};

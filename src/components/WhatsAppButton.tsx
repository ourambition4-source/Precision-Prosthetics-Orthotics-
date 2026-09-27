import React, { useState, useRef } from 'react';
import { MessageCircle, ExternalLink, X } from 'lucide-react';
import { COMPANY_CONFIG } from '../data/companyConfig';
import { usePopoverClose } from './InteractiveContactPopovers';

export const WhatsAppButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  usePopoverClose(isOpen, () => setIsOpen(false), triggerRef, popoverRef);

  return (
    <div className="fixed bottom-6 right-4 sm:right-6 z-30 print:hidden">
      <div className="relative">
        {/* Floating WhatsApp Action Trigger */}
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          id="floating-whatsapp-btn"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-label="Chat with Precision on WhatsApp"
          className="flex items-center p-3 sm:py-2.5 sm:px-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebd59] text-white shadow-xl hover:shadow-2xl border border-white/25 transition-all duration-300 hover:scale-105 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-emerald-400 group cursor-pointer"
        >
          <MessageCircle className="w-5 h-5 text-white shrink-0" aria-hidden="true" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-semibold tracking-wide transition-all duration-300 ease-in-out group-hover:max-w-xs group-hover:ml-2">
            Chat with us
          </span>
        </button>

        {/* Small WhatsApp Interactive Popover First */}
        {isOpen && (
          <div
            ref={popoverRef}
            role="dialog"
            aria-label="Chat with Precision"
            className="absolute bottom-full right-0 mb-3 w-76 p-4 bg-[#F6F5F1] text-[#15282F] rounded-2xl shadow-2xl border border-[#A8B2B5]/30 z-50 animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-start justify-between pb-2 border-b border-[#A8B2B5]/20">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-full bg-[#25D366] flex items-center justify-center text-white shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#102A34]">Chat with Precision</h4>
                  <p className="text-[10px] text-emerald-700 font-semibold flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Clinical Desk Online</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-[#5D6B70] hover:text-[#102A34] p-1 rounded-md transition-colors"
                aria-label="Close WhatsApp popover"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="py-3">
              <p className="text-xs text-[#5D6B70] leading-relaxed">
                Have a question about prosthetics, orthotics or rehabilitation?
              </p>
            </div>

            <div className="pt-1">
              <a
                href={COMPANY_CONFIG.whatsapp.chatUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-xs font-bold bg-[#25D366] hover:bg-[#1ebd59] text-white transition-colors shadow-xs group"
              >
                <MessageCircle className="w-3.5 h-3.5 mr-2" />
                <span>Start WhatsApp Chat</span>
                <ExternalLink className="w-3 h-3 ml-1.5 text-white/80" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

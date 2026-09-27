import React, { useState, useRef, useEffect } from 'react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Mail, 
  Copy, 
  ExternalLink, 
  Check, 
  X, 
  Navigation,
  Info
} from 'lucide-react';
import { COMPANY_CONFIG } from '../data/companyConfig';
import { useToast } from './admin/AdminToast';

// -------------------------------------------------------------
// Click outside / Escape hook for popovers
// -------------------------------------------------------------
export function usePopoverClose(
  isOpen: boolean, 
  onClose: () => void, 
  triggerRef?: React.RefObject<HTMLElement | null>,
  popoverRef?: React.RefObject<HTMLElement | null>
) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        triggerRef?.current?.focus();
      }
    };

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (popoverRef?.current && !popoverRef.current.contains(target) &&
          triggerRef?.current && !triggerRef.current.contains(target)) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [isOpen, onClose, triggerRef, popoverRef]);
}

// -------------------------------------------------------------
// PHONE ACTION (Desktop popover + Mobile direct tel)
// -------------------------------------------------------------
interface PhoneActionProps {
  className?: string;
  buttonClassName?: string;
  showLabel?: boolean;
  align?: 'left' | 'right' | 'center';
  variant?: 'light' | 'dark' | 'glass';
}

export const PhoneAction: React.FC<PhoneActionProps> = ({
  className = '',
  buttonClassName = '',
  showLabel = true,
  align = 'right',
  variant = 'light'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const { showToast } = useToast();

  usePopoverClose(isOpen, () => setIsOpen(false), triggerRef, popoverRef);

  const handleCopy = () => {
    navigator.clipboard.writeText(COMPANY_CONFIG.phone.primaryRaw);
    setCopied(true);
    showToast('Phone number copied', `${COMPANY_CONFIG.phone.primaryDisplay} copied to clipboard`, 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClick = (e: React.MouseEvent) => {
    // Check if on a touchscreen mobile device - allow direct call
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      window.location.href = `tel:${COMPANY_CONFIG.phone.primaryRaw}`;
    } else {
      e.preventDefault();
      setIsOpen((prev) => !prev);
    }
  };

  const alignClass = align === 'left' ? 'left-0' : align === 'center' ? 'left-1/2 -translate-x-1/2' : 'right-0';

  return (
    <div className={`relative inline-block ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        onClick={handleClick}
        id="action-phone-btn"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        title="Call Precision Clinical Desk"
        className={`inline-flex items-center space-x-2 rounded-lg transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#287A78] ${
          buttonClassName || (
            variant === 'glass'
              ? 'px-3 py-1.5 text-xs text-white/90 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20'
              : variant === 'dark'
              ? 'px-3 py-1.5 text-xs text-[#F6F5F1] hover:text-white bg-[#102A34] hover:bg-[#15282F]'
              : 'px-3 py-1.5 text-xs text-[#15282F] hover:text-[#287A78] bg-transparent'
          )
        }`}
      >
        <Phone className="w-3.5 h-3.5 text-[#287A78] shrink-0" aria-hidden="true" />
        {showLabel && <span className="font-semibold">{COMPANY_CONFIG.phone.primaryDisplay}</span>}
      </button>

      {isOpen && (
        <div
          ref={popoverRef}
          role="dialog"
          aria-label="Call Precision Desk"
          className={`absolute top-full mt-2 w-72 p-4 bg-[#F6F5F1] text-[#15282F] rounded-xl shadow-xl border border-[#A8B2B5]/30 z-50 animate-in fade-in zoom-in-95 duration-150 ${alignClass}`}
        >
          <div className="flex items-start justify-between pb-2 border-b border-[#A8B2B5]/20">
            <div>
              <span className="text-[10px] font-bold tracking-wider uppercase text-[#287A78] block">
                Clinical Desk
              </span>
              <h4 className="text-sm font-bold text-[#102A34]">Call Precision</h4>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#5D6B70] hover:text-[#102A34] p-1 rounded-md transition-colors"
              aria-label="Close call popover"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="py-3">
            <p className="text-xs text-[#5D6B70] mb-1">Direct Clinical Appointment Line</p>
            <p className="text-base font-mono font-bold text-[#102A34]">
              {COMPANY_CONFIG.phone.primaryDisplay}
            </p>
            <p className="text-[11px] text-[#5D6B70] mt-1">Mon – Sat: 9:30 AM – 6:30 PM</p>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <a
              href={`tel:${COMPANY_CONFIG.phone.primaryRaw}`}
              className="inline-flex items-center justify-center px-3 py-2 rounded-lg text-xs font-bold bg-[#102A34] hover:bg-[#15282F] text-[#F6F5F1] transition-colors shadow-xs"
              onClick={() => setIsOpen(false)}
            >
              <Phone className="w-3 h-3 mr-1.5 text-[#287A78]" />
              <span>Call Now</span>
            </a>
            <button
              onClick={handleCopy}
              className="inline-flex items-center justify-center px-3 py-2 rounded-lg text-xs font-semibold bg-white hover:bg-[#EDF2F1] border border-[#A8B2B5]/40 text-[#15282F] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 mr-1.5 text-[#287A78]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 mr-1.5 text-[#5D6B70]" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// -------------------------------------------------------------
// WHATSAPP ACTION (Popover first, then open chat)
// -------------------------------------------------------------
interface WhatsAppActionProps {
  className?: string;
  buttonClassName?: string;
  showLabel?: boolean;
  align?: 'left' | 'right' | 'center';
  variant?: 'button' | 'icon' | 'badge';
  customLabel?: string;
}

export const WhatsAppAction: React.FC<WhatsAppActionProps> = ({
  className = '',
  buttonClassName = '',
  showLabel = true,
  align = 'right',
  variant = 'button',
  customLabel = 'WhatsApp Us'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  usePopoverClose(isOpen, () => setIsOpen(false), triggerRef, popoverRef);

  const alignClass = align === 'left' ? 'left-0' : align === 'center' ? 'left-1/2 -translate-x-1/2' : 'right-0';

  return (
    <div className={`relative inline-block ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        id="action-whatsapp-btn"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        title="Chat on WhatsApp"
        className={`inline-flex items-center space-x-2 rounded-lg transition-all focus:outline-hidden focus-visible:ring-2 focus-visible:ring-emerald-500 ${
          buttonClassName || (
            variant === 'badge'
              ? 'px-3 py-1.5 text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-300/60 hover:bg-emerald-100'
              : variant === 'icon'
              ? 'p-2 text-emerald-700 hover:bg-emerald-50 rounded-full'
              : 'px-4 py-2 text-xs font-bold bg-[#25D366] hover:bg-[#1ebd59] text-white shadow-xs'
          )
        }`}
      >
        <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        {showLabel && <span>{customLabel}</span>}
      </button>

      {isOpen && (
        <div
          ref={popoverRef}
          role="dialog"
          aria-label="Chat with Precision on WhatsApp"
          className={`absolute top-full mt-2 w-76 p-4 bg-[#F6F5F1] text-[#15282F] rounded-xl shadow-xl border border-[#A8B2B5]/30 z-50 animate-in fade-in zoom-in-95 duration-150 ${alignClass}`}
        >
          <div className="flex items-start justify-between pb-2 border-b border-[#A8B2B5]/20">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded-full bg-[#25D366] flex items-center justify-center text-white">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#102A34]">Chat with Precision</h4>
                <p className="text-[10px] text-emerald-700 font-medium flex items-center space-x-1">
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
              Have a question about prosthetics, orthotics or rehabilitation care? Connect directly with our team.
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
  );
};

// -------------------------------------------------------------
// LOCATION ACTION (Popup with Address, Get Directions & Map)
// -------------------------------------------------------------
interface LocationActionProps {
  className?: string;
  buttonClassName?: string;
  showLabel?: boolean;
  align?: 'left' | 'right' | 'center';
  variant?: 'link' | 'button';
  customLabel?: string;
}

export const LocationAction: React.FC<LocationActionProps> = ({
  className = '',
  buttonClassName = '',
  showLabel = true,
  align = 'left',
  variant = 'link',
  customLabel = 'Get Directions →'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  usePopoverClose(isOpen, () => setIsOpen(false), triggerRef, popoverRef);

  const alignClass = align === 'left' ? 'left-0' : align === 'center' ? 'left-1/2 -translate-x-1/2' : 'right-0';

  return (
    <div className={`relative inline-block ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        id="action-location-btn"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        title="View Clinic Location & Directions"
        className={`inline-flex items-center space-x-1.5 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#287A78] ${
          buttonClassName || (
            variant === 'button'
              ? 'px-3.5 py-2 rounded-lg text-xs font-semibold bg-white border border-[#A8B2B5]/40 text-[#15282F] hover:bg-[#EDF2F1]'
              : 'text-xs font-semibold text-[#287A78] hover:text-[#102A34]'
          )
        }`}
      >
        <MapPin className="w-3.5 h-3.5 text-[#287A78] shrink-0" aria-hidden="true" />
        {showLabel && <span>{customLabel}</span>}
      </button>

      {isOpen && (
        <div
          ref={popoverRef}
          role="dialog"
          aria-label="Clinic Location & Directions"
          className={`absolute top-full mt-2 w-80 p-4 bg-[#F6F5F1] text-[#15282F] rounded-xl shadow-xl border border-[#A8B2B5]/30 z-50 animate-in fade-in zoom-in-95 duration-150 ${alignClass}`}
        >
          <div className="flex items-start justify-between pb-2 border-b border-[#A8B2B5]/20">
            <div>
              <span className="text-[10px] font-bold tracking-wider uppercase text-[#287A78] block">
                Clinical Centre
              </span>
              <h4 className="text-sm font-bold text-[#102A34]">Precision P&amp;O Clinic</h4>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#5D6B70] hover:text-[#102A34] p-1 rounded-md transition-colors"
              aria-label="Close location popover"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="py-3 text-xs space-y-2">
            <p className="text-[#15282F] font-medium leading-snug">
              {COMPANY_CONFIG.address.fullDisplay}
            </p>
            <p className="text-[11px] text-[#5D6B70] leading-relaxed">
              {COMPANY_CONFIG.maps.locationNote}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <a
              href={COMPANY_CONFIG.maps.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center px-3 py-2 rounded-lg text-xs font-bold bg-[#102A34] hover:bg-[#15282F] text-[#F6F5F1] transition-colors shadow-xs"
            >
              <Navigation className="w-3 h-3 mr-1.5 text-[#287A78]" />
              <span>Get Directions</span>
            </a>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(COMPANY_CONFIG.address.fullDisplay)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center px-3 py-2 rounded-lg text-xs font-semibold bg-white hover:bg-[#EDF2F1] border border-[#A8B2B5]/40 text-[#15282F] transition-colors"
            >
              <MapPin className="w-3 h-3 mr-1.5 text-[#5D6B70]" />
              <span>View Map</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

// -------------------------------------------------------------
// EMAIL ACTION (Popover with Email, Send & Copy)
// -------------------------------------------------------------
interface EmailActionProps {
  className?: string;
  buttonClassName?: string;
  showLabel?: boolean;
  align?: 'left' | 'right' | 'center';
}

export const EmailAction: React.FC<EmailActionProps> = ({
  className = '',
  buttonClassName = '',
  showLabel = true,
  align = 'left'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const { showToast } = useToast();

  usePopoverClose(isOpen, () => setIsOpen(false), triggerRef, popoverRef);

  const handleCopy = () => {
    navigator.clipboard.writeText(COMPANY_CONFIG.email.official);
    setCopied(true);
    showToast('Email copied', `${COMPANY_CONFIG.email.official} copied to clipboard`, 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const alignClass = align === 'left' ? 'left-0' : align === 'center' ? 'left-1/2 -translate-x-1/2' : 'right-0';

  return (
    <div className={`relative inline-block ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        id="action-email-btn"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        title="Email Precision Clinical Team"
        className={`inline-flex items-center space-x-2 text-xs font-medium text-[#5D6B70] hover:text-[#287A78] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#287A78] ${buttonClassName}`}
      >
        <Mail className="w-3.5 h-3.5 text-[#287A78] shrink-0" aria-hidden="true" />
        {showLabel && <span>{COMPANY_CONFIG.email.official}</span>}
      </button>

      {isOpen && (
        <div
          ref={popoverRef}
          role="dialog"
          aria-label="Email Precision Team"
          className={`absolute top-full mt-2 w-72 p-4 bg-[#F6F5F1] text-[#15282F] rounded-xl shadow-xl border border-[#A8B2B5]/30 z-50 animate-in fade-in zoom-in-95 duration-150 ${alignClass}`}
        >
          <div className="flex items-start justify-between pb-2 border-b border-[#A8B2B5]/20">
            <div>
              <span className="text-[10px] font-bold tracking-wider uppercase text-[#287A78] block">
                Correspondence
              </span>
              <h4 className="text-sm font-bold text-[#102A34]">Email Our Team</h4>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#5D6B70] hover:text-[#102A34] p-1 rounded-md transition-colors"
              aria-label="Close email popover"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="py-3">
            <p className="text-xs text-[#5D6B70] mb-1">Official Clinical Enquiries</p>
            <p className="text-xs font-mono font-bold text-[#102A34] break-all">
              {COMPANY_CONFIG.email.official}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <a
              href={`mailto:${COMPANY_CONFIG.email.official}`}
              className="inline-flex items-center justify-center px-3 py-2 rounded-lg text-xs font-bold bg-[#102A34] hover:bg-[#15282F] text-[#F6F5F1] transition-colors shadow-xs"
              onClick={() => setIsOpen(false)}
            >
              <Mail className="w-3 h-3 mr-1.5 text-[#287A78]" />
              <span>Send Email</span>
            </a>
            <button
              onClick={handleCopy}
              className="inline-flex items-center justify-center px-3 py-2 rounded-lg text-xs font-semibold bg-white hover:bg-[#EDF2F1] border border-[#A8B2B5]/40 text-[#15282F] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 mr-1.5 text-[#287A78]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 mr-1.5 text-[#5D6B70]" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// -------------------------------------------------------------
// CLINICAL INFO POPOVER (ⓘ Tooltip / Popover)
// -------------------------------------------------------------
interface InfoPopoverProps {
  term: string;
  explanation: string;
}

export const InfoPopover: React.FC<InfoPopoverProps> = ({ term, explanation }) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  usePopoverClose(isOpen, () => setIsOpen(false), triggerRef, popoverRef);

  return (
    <span className="relative inline-flex items-center">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        onMouseEnter={() => setIsOpen(true)}
        aria-label={`Learn more about ${term}`}
        className="inline-flex items-center justify-center w-4 h-4 rounded-full text-[#5D6B70] hover:text-[#287A78] hover:bg-[#EDF2F1] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#287A78] transition-colors ml-1 align-baseline"
      >
        <Info className="w-3 h-3" />
      </button>

      {isOpen && (
        <span
          ref={popoverRef}
          role="tooltip"
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-[#102A34] text-[#F6F5F1] text-xs rounded-xl shadow-xl border border-[#A8B2B5]/30 z-50 text-left block animate-in fade-in zoom-in-95 duration-150"
        >
          <span className="font-bold text-[#75AAA7] block mb-1">{term}</span>
          <span className="text-slate-300 leading-relaxed block">{explanation}</span>
        </span>
      )}
    </span>
  );
};

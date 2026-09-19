import React, { useRef } from 'react';
import { X, ShieldCheck, FileText, Lock, AlertCircle } from 'lucide-react';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const acceptButtonRef = useRef<HTMLButtonElement>(null);

  const { containerRef } = useFocusTrap<HTMLDivElement>({
    isOpen,
    onClose,
    initialFocusRef: acceptButtonRef,
    closeOnEscape: true,
    preventScroll: true,
    returnFocus: true,
  });

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      aria-describedby="privacy-modal-desc"
      onClick={handleBackdropClick}
    >
      <div 
        ref={containerRef}
        className="relative bg-white rounded-lg shadow-2xl max-w-3xl w-full border border-slate-200/80 overflow-hidden my-6 max-h-[90vh] flex flex-col focus:outline-none"
        tabIndex={-1}
      >
        {/* Header */}
        <div className="bg-[#081b2a] text-white px-6 sm:px-8 py-6 flex items-start justify-between border-b border-slate-800 shrink-0">
          <div className="space-y-1">
            <span className="text-[10px] font-bold tracking-widest uppercase text-slate-400 block">
              Clinical Transparency
            </span>
            <h3 id="privacy-modal-title" className="text-xl sm:text-2xl font-editorial font-medium text-white tracking-tight">
              Clinical Disclaimers & Patient Privacy
            </h3>
            <p id="privacy-modal-desc" className="text-xs text-slate-300">
              Precision Prosthetics and Orthotics • Data Protection & Clinical Standards
            </p>
          </div>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
            aria-label="Close privacy policy modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs sm:text-sm text-slate-600 leading-relaxed bg-[#faf9f6]">
          
          <section className="bg-white border border-slate-200/80 rounded-lg p-5">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-4 h-4 text-[#315c73] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h4 className="font-editorial font-medium text-lg text-[#081b2a]">1. Medical Information & Clinical Disclaimer</h4>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  The clinical content, biomechanical explanations, and prosthetic/orthotic descriptions on this website are provided solely for educational, patient awareness, and orientation purposes. They do not constitute formal medical diagnoses or prescriptions.
                </p>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Every human anatomy and residual limb responds uniquely to biomechanical loading. Decisions on socket architecture, component matching, and gait progression require in-person clinical assessment by Certified Prosthetist-Orthotists.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-white border border-slate-200/80 rounded-lg p-5 space-y-2">
            <h4 className="font-editorial font-medium text-lg text-[#081b2a] flex items-center">
              <Lock className="w-4 h-4 mr-2 text-[#315c73]" aria-hidden="true" />
              2. Patient Data Confidentiality
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Precision Prosthetics and Orthotics respects stringent medical confidentiality standards. Personal details shared via consultation forms, phone, or messaging are used strictly for clinical communication and care coordination.
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              We never sell or distribute patient information to commercial third parties.
            </p>
          </section>

          <section className="bg-white border border-slate-200/80 rounded-lg p-5 space-y-2">
            <h4 className="font-editorial font-medium text-lg text-[#081b2a] flex items-center">
              <FileText className="w-4 h-4 mr-2 text-[#315c73]" aria-hidden="true" />
              3. Patient Case Records & Consent
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Any patient stories, rehabilitation photos, or clinical demonstrations featured on our site or materials are published only with explicit written consent from the patient or guardian, with personal details protected.
            </p>
          </section>

          <section className="bg-white border border-slate-200/80 rounded-lg p-5 space-y-2">
            <h4 className="font-editorial font-medium text-lg text-[#081b2a]">
              4. Commitment to Ethical Healthcare Communication
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              We reject exaggerated or misleading healthcare claims. Our clinical promise is rigorous anatomical customization, precise alignment, and compassionate long-term follow-up to support the patient's maximal functional independence.
            </p>
          </section>

        </div>

        {/* Footer */}
        <div className="bg-white px-6 sm:px-8 py-4 border-t border-slate-200/80 flex justify-end shrink-0">
          <button
            ref={acceptButtonRef}
            onClick={onClose}
            className="px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#081b2a] hover:bg-[#0b2235] transition-colors"
          >
            I Understand & Accept
          </button>
        </div>
      </div>
    </div>
  );
};

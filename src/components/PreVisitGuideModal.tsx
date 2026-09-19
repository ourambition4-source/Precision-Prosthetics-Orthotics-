import React, { useRef } from 'react';
import { X, ClipboardCheck, FileText, Shirt, Users, AlertCircle, ArrowRight } from 'lucide-react';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface PreVisitGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const PreVisitGuideModal: React.FC<PreVisitGuideModalProps> = ({ 
  isOpen, 
  onClose,
  onOpenConsultation 
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const doneButtonRef = useRef<HTMLButtonElement>(null);

  const { containerRef } = useFocusTrap<HTMLDivElement>({
    isOpen,
    onClose,
    initialFocusRef: doneButtonRef,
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
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="previsit-modal-title"
      aria-describedby="previsit-modal-desc"
      onClick={handleBackdropClick}
    >
      <div 
        ref={containerRef}
        className="relative bg-white rounded-lg shadow-2xl max-w-2xl w-full border border-slate-200/80 overflow-hidden my-6 max-h-[90vh] flex flex-col focus:outline-none"
        tabIndex={-1}
      >
        {/* Header */}
        <div className="bg-[#081b2a] text-white px-6 sm:px-8 py-6 flex items-start justify-between border-b border-slate-800 shrink-0">
          <div className="space-y-1">
            <span className="text-[10px] font-bold tracking-widest uppercase text-slate-400 block">
              Patient Clinical Preparation
            </span>
            <h3 id="previsit-modal-title" className="text-xl sm:text-2xl font-editorial font-medium text-white tracking-tight">
              Pre-Visit Preparation Guide
            </h3>
            <p id="previsit-modal-desc" className="text-xs text-slate-300">
              What to Bring & What to Expect for Your Initial Clinical Evaluation
            </p>
          </div>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
            aria-label="Close pre-visit preparation guide modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs sm:text-sm text-slate-600 bg-[#faf9f6]">
          
          <div className="space-y-2 bg-white p-5 rounded-lg border border-slate-200/80">
            <h4 className="text-xs font-bold text-[#081b2a] uppercase tracking-widest flex items-center">
              <FileText className="w-3.5 h-3.5 mr-2 text-[#315c73]" aria-hidden="true" />
              1. Recommended Medical Records
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-600 pl-4 list-disc">
              <li>Recent hospital discharge summary and surgical operative note (if post-amputation).</li>
              <li>Doctor’s prescription or referral note from your surgeon or physiatrist.</li>
              <li>Recent X-rays or radiological scans of the limb/spine.</li>
              <li>Details of comorbid conditions (e.g. Diabetes, vascular status).</li>
              <li>Current prosthesis or brace (if seeking refitting or revision).</li>
            </ul>
          </div>

          <div className="space-y-2 bg-white p-5 rounded-lg border border-slate-200/80">
            <h4 className="text-xs font-bold text-[#081b2a] uppercase tracking-widest flex items-center">
              <Shirt className="w-3.5 h-3.5 mr-2 text-[#315c73]" aria-hidden="true" />
              2. Recommended Attire for Evaluation
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-600 pl-4 list-disc">
              <li><strong>Lower-Limb Prosthetics & AFOs:</strong> Comfortable athletic shorts or loose track pants that easily roll up.</li>
              <li><strong>Upper-Limb Prosthetics:</strong> A sleeveless or loose short-sleeved top.</li>
              <li><strong>Spinal Braces:</strong> A soft, seamless cotton undergarment.</li>
              <li>Regular walking footwear you intend to use with your device.</li>
            </ul>
          </div>

          <div className="space-y-2 bg-white p-5 rounded-lg border border-slate-200/80">
            <h4 className="text-xs font-bold text-[#081b2a] uppercase tracking-widest flex items-center">
              <Users className="w-3.5 h-3.5 mr-2 text-[#315c73]" aria-hidden="true" />
              3. Family & Caregiver Attendance
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              We strongly encourage bringing a family member or caregiver. The rehabilitation pathway involves decisions on wearing schedules, home mobility setup, and milestone planning where supportive family involvement is critical.
            </p>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-lg p-4 text-xs text-slate-600 flex items-start space-x-3">
            <AlertCircle className="w-4 h-4 text-[#315c73] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <strong className="text-[#081b2a]">No Pressure Consultation:</strong> Your clinical assessment is an objective exploratory evaluation to clarify possibilities and guide honest next steps.
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-white px-6 sm:px-8 py-4 border-t border-slate-200/80 flex justify-between items-center shrink-0">
          <button
            ref={doneButtonRef}
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50"
          >
            Close Guide
          </button>
          <button
            onClick={() => {
              onClose();
              onOpenConsultation();
            }}
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#081b2a] hover:bg-[#0b2235] transition-colors shadow-xs group"
          >
            <span>Book Assessment</span>
            <ArrowRight className="w-3.5 h-3.5 ml-2 arrow-shift text-slate-300" />
          </button>
        </div>
      </div>
    </div>
  );
};

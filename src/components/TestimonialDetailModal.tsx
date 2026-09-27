import React, { useRef } from 'react';
import { X, Quote, Star, CheckCircle2, MapPin } from 'lucide-react';
import { TestimonialItem } from '../types';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface TestimonialDetailModalProps {
  testimonial: TestimonialItem | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const TestimonialDetailModal: React.FC<TestimonialDetailModalProps> = ({
  testimonial,
  isOpen,
  onClose,
  onOpenConsultation
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const { containerRef } = useFocusTrap<HTMLDivElement>({
    isOpen,
    onClose,
    initialFocusRef: closeBtnRef,
    closeOnEscape: true,
    preventScroll: true,
    returnFocus: true
  });

  if (!isOpen || !testimonial) return null;

  return (
    <div 
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-[#102A34]/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="testimonial-patient-name"
    >
      <div 
        ref={containerRef}
        className="bg-[#F6F5F1] text-[#15282F] rounded-2xl shadow-2xl border border-[#A8B2B5]/30 w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#102A34] text-[#F6F5F1] flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs">
            <span className="px-2.5 py-0.5 rounded-full font-semibold bg-[#287A78]/30 text-[#75AAA7] border border-[#287A78]/50">
              {testimonial.service}
            </span>
            <span className="text-[#A8B2B5]">•</span>
            <span className="text-[#A8B2B5]">Patient Experience</span>
          </div>
          <button
            ref={closeBtnRef}
            onClick={onClose}
            className="p-1 rounded-lg text-[#A8B2B5] hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close testimonial details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5">
          <div className="flex items-center space-x-3">
            {testimonial.imageUrl ? (
              <img
                src={testimonial.imageUrl}
                alt={testimonial.name}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover border border-[#A8B2B5]/40 shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-[#EDF2F1] text-[#287A78] flex items-center justify-center font-bold text-lg border border-[#A8B2B5]/40 shrink-0">
                {testimonial.name.charAt(0)}
              </div>
            )}
            <div>
              <h3 id="testimonial-patient-name" className="text-base font-bold text-[#102A34]">
                {testimonial.name}
              </h3>
              <div className="flex items-center space-x-2 text-xs text-[#5D6B70] mt-0.5">
                {testimonial.city && (
                  <span className="flex items-center">
                    <MapPin className="w-3 h-3 mr-1 text-[#287A78]" />
                    {testimonial.city}
                  </span>
                )}
                <span>•</span>
                <span className="flex items-center text-amber-500">
                  {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-current" />
                  ))}
                </span>
              </div>
            </div>
          </div>

          <div className="relative pl-6 py-2">
            <Quote className="w-5 h-5 text-[#287A78]/40 absolute left-0 top-1 -scale-x-100" />
            <p className="text-sm text-[#15282F] leading-relaxed italic">
              "{testimonial.quote}"
            </p>
          </div>

          {testimonial.fullStory && testimonial.fullStory !== testimonial.quote && (
            <div className="bg-white p-4 rounded-xl border border-[#A8B2B5]/30 text-xs text-[#5D6B70] leading-relaxed space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#102A34] block">
                Treatment &amp; Rehabilitation Journey
              </span>
              <p>{testimonial.fullStory}</p>
            </div>
          )}

          <div className="flex items-center space-x-2 text-[11px] text-[#287A78] font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Verified Precision Patient Experience</span>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white border-t border-[#A8B2B5]/30 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-[#5D6B70] hover:text-[#102A34] transition-colors"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenConsultation();
            }}
            className="px-4 py-2 rounded-lg text-xs font-bold text-[#F6F5F1] bg-[#102A34] hover:bg-[#15282F] transition-colors"
          >
            Book a Consultation
          </button>
        </div>
      </div>
    </div>
  );
};

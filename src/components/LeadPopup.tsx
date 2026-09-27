import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  CheckCircle2, 
  Phone, 
  MapPin, 
  User, 
  ArrowRight, 
  MessageCircle, 
  ShieldCheck 
} from 'lucide-react';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { COMPANY_CONFIG } from '../data/companyConfig';
import { enquiryStore } from '../services/enquiryStore';

interface LeadPopupProps {
  onOpenFullConsultation: () => void;
}

export const LeadPopup: React.FC<LeadPopupProps> = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [service, setService] = useState('Prosthetics');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Open the enquiry pop-up when patient/customer opens the web app
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  const { containerRef } = useFocusTrap<HTMLDivElement>({
    isOpen,
    onClose: handleClose,
    initialFocusRef: closeButtonRef,
    closeOnEscape: true,
    preventScroll: true,
    returnFocus: true,
  });

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = 'Please enter your name';
    if (!phone.trim() || phone.length < 7) errs.phone = 'Please enter a valid mobile number';
    if (!city.trim()) errs.city = 'Please enter your city/location';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      enquiryStore.addEnquiry({
        patientName: fullName,
        phone,
        city,
        discipline: service,
        conditionNotes: message,
        source: 'lead_popup',
        preferredContact: 'Phone',
        priority: 'high'
      });
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 500);
  };

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  const createWhatsAppEnquiryLink = () => {
    const text = `Hello PRECIZON team, I would like to make an enquiry regarding ${service}. My name is ${fullName || 'Patient'} from ${city || 'Delhi NCR'}.`;
    return `https://wa.me/${COMPANY_CONFIG.whatsapp.raw}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#102A34]/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-popup-title"
      aria-describedby="lead-popup-desc"
      onClick={handleBackdropClick}
    >
      <div
        ref={containerRef}
        className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full border border-[#A8B2B5]/30 overflow-hidden my-auto max-h-[92vh] flex flex-col focus:outline-none transition-all duration-300"
        tabIndex={-1}
      >
        {/* Header */}
        <div className="bg-[#102A34] text-[#F6F5F1] px-6 sm:px-8 py-6 flex items-start justify-between border-b border-[#A8B2B5]/20 shrink-0">
          <div className="space-y-1">
            <span className="text-[10px] font-bold tracking-widest uppercase text-[#75AAA7] block">
              Clinical Enquiry Desk
            </span>
            <h3 id="lead-popup-title" className="text-xl sm:text-2xl font-editorial font-medium text-[#F6F5F1] tracking-tight">
              Request a Consultation
            </h3>
            <p className="text-xs text-[#A8B2B5] font-normal">
              PRECIZON • Greater Noida West
            </p>
          </div>
          <button
            ref={closeButtonRef}
            onClick={handleClose}
            className="p-1 rounded-md text-[#A8B2B5] hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 cursor-pointer"
            aria-label="Close enquiry popup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-5 bg-[#F6F5F1]">
          {isSubmitted ? (
            <div className="text-center py-6 space-y-4" role="status" aria-live="polite">
              <div className="w-12 h-12 bg-[#EDF2F1] text-[#287A78] rounded-full flex items-center justify-center mx-auto" aria-hidden="true">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <h4 className="text-2xl font-editorial font-medium text-[#102A34]">
                  Enquiry Received
                </h4>
                <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed max-w-sm mx-auto">
                  Thank you, <strong className="text-[#102A34]">{fullName}</strong>. Our clinical team has received your enquiry regarding <strong className="text-[#102A34]">{service}</strong> and will reach out to <strong className="text-[#102A34]">{phone}</strong> shortly.
                </p>
              </div>

              <div className="pt-3 flex flex-col gap-2.5 max-w-xs mx-auto">
                <a
                  href={createWhatsAppEnquiryLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-950/70 hover:bg-emerald-950 border border-emerald-800/60 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-2 text-emerald-400" />
                  <span>Chat on WhatsApp Instantly</span>
                </a>
                <button
                  onClick={handleClose}
                  className="w-full px-4 py-2 rounded-xl text-xs font-bold text-[#102A34] bg-white border border-[#A8B2B5]/30 hover:bg-[#EDF2F1] transition-colors cursor-pointer"
                >
                  Close &amp; Explore Website
                </button>
              </div>
            </div>
          ) : (
            <>
              <p id="lead-popup-desc" className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                Connect directly with our Certified Prosthetist-Orthotists. Share your details below for personalized advice or appointment scheduling.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Full Name */}
                <div>
                  <label htmlFor="lead-name" className="block text-xs font-bold text-[#102A34] mb-1">
                    Patient / Contact Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#A8B2B5] absolute left-3 top-3" aria-hidden="true" />
                    <input
                      id="lead-name"
                      type="text"
                      placeholder="e.g. Rajesh Sharma"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors.fullName}
                      className={`w-full text-xs sm:text-sm pl-9 pr-3 py-2.5 rounded-xl border bg-white focus:outline-none focus:ring-2 focus:ring-[#287A78] transition-colors ${
                        errors.fullName ? 'border-rose-500 bg-rose-50/20' : 'border-[#A8B2B5]/40'
                      }`}
                    />
                  </div>
                  {errors.fullName && <p className="text-[11px] text-rose-600 mt-1" role="alert">{errors.fullName}</p>}
                </div>

                {/* Phone and City Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="lead-phone" className="block text-xs font-bold text-[#102A34] mb-1">
                      Mobile Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#A8B2B5] absolute left-3 top-3" aria-hidden="true" />
                      <input
                        id="lead-phone"
                        type="tel"
                        placeholder="e.g. +91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        aria-required="true"
                        aria-invalid={!!errors.phone}
                        className={`w-full text-xs sm:text-sm pl-9 pr-3 py-2.5 rounded-xl border bg-white focus:outline-none focus:ring-2 focus:ring-[#287A78] transition-colors ${
                          errors.phone ? 'border-rose-500 bg-rose-50/20' : 'border-[#A8B2B5]/40'
                        }`}
                      />
                    </div>
                    {errors.phone && <p className="text-[11px] text-rose-600 mt-1" role="alert">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="lead-city" className="block text-xs font-bold text-[#102A34] mb-1">
                      City / Location *
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-[#A8B2B5] absolute left-3 top-3" aria-hidden="true" />
                      <input
                        id="lead-city"
                        type="text"
                        placeholder="e.g. Greater Noida, Noida"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        aria-required="true"
                        aria-invalid={!!errors.city}
                        className={`w-full text-xs sm:text-sm pl-9 pr-3 py-2.5 rounded-xl border bg-white focus:outline-none focus:ring-2 focus:ring-[#287A78] transition-colors ${
                          errors.city ? 'border-rose-500 bg-rose-50/20' : 'border-[#A8B2B5]/40'
                        }`}
                      />
                    </div>
                    {errors.city && <p className="text-[11px] text-rose-600 mt-1" role="alert">{errors.city}</p>}
                  </div>
                </div>

                {/* Service of Interest */}
                <div>
                  <label htmlFor="lead-service" className="block text-xs font-bold text-[#102A34] mb-1">
                    Clinical Discipline *
                  </label>
                  <select
                    id="lead-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-[#A8B2B5]/40 bg-white focus:outline-none focus:ring-2 focus:ring-[#287A78] font-medium text-[#102A34] transition-colors"
                  >
                    <option value="Prosthetics">Prosthetics (Limb Replacement / Above &amp; Below Knee)</option>
                    <option value="Orthotics">Orthotics (AFO / KAFO / Spinal Braces)</option>
                    <option value="Rehabilitation">Gait Training &amp; Rehabilitation</option>
                    <option value="Second Opinion">Second Opinion / Socket Fit Check</option>
                    <option value="General Enquiry">General Clinical Enquiry</option>
                  </select>
                </div>

                {/* Optional Message */}
                <div>
                  <label htmlFor="lead-msg" className="block text-xs font-bold text-[#102A34] mb-1">
                    Brief Note (Optional)
                  </label>
                  <input
                    id="lead-msg"
                    type="text"
                    placeholder="e.g. BK amputation 3 months ago, seeking custom socket"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-[#A8B2B5]/40 bg-white focus:outline-none focus:ring-2 focus:ring-[#287A78] transition-colors"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#F6F5F1] bg-[#102A34] hover:bg-[#15282F] transition-colors shadow-xs disabled:opacity-50 group cursor-pointer"
                  >
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry & Request Call'}</span>
                    {!isSubmitting && <ArrowRight className="w-3.5 h-3.5 ml-2 transition-transform group-hover:translate-x-1 text-[#75AAA7]" aria-hidden="true" />}
                  </button>
                </div>
              </form>

              {/* Direct Contact Options */}
              <div className="pt-3 border-t border-[#A8B2B5]/20 space-y-2">
                <div className="flex items-center justify-between text-xs text-[#5D6B70]">
                  <span>Direct Communication:</span>
                  <span className="flex items-center text-[#287A78]">
                    <ShieldCheck className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
                    <span>Free Clinical Advice</span>
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={createWhatsAppEnquiryLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-3 py-2 rounded-xl text-xs font-bold text-emerald-800 bg-white border border-emerald-200 hover:bg-emerald-50 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 mr-1.5 text-emerald-600" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${COMPANY_CONFIG.phone.primaryRaw}`}
                    className="inline-flex items-center justify-center px-3 py-2 rounded-xl text-xs font-bold text-[#102A34] bg-white border border-[#A8B2B5]/30 hover:bg-[#EDF2F1] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 mr-1.5 text-[#287A78]" />
                    <span>Call Clinic</span>
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

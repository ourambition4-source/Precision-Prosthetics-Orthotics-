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
    }, 450);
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
        preferredContact: 'WhatsApp',
        priority: 'high'
      });
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  const createWhatsAppEnquiryLink = () => {
    const text = `Hello Precision Prosthetics & Orthotics team, I would like to make an enquiry regarding ${service}. My name is ${fullName || 'Patient'} from ${city || 'Delhi NCR'}.`;
    return `https://wa.me/${COMPANY_CONFIG.whatsapp.raw}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-popup-title"
      aria-describedby="lead-popup-desc"
      onClick={handleBackdropClick}
    >
      <div
        ref={containerRef}
        className="relative bg-white rounded-lg shadow-2xl max-w-lg w-full border border-slate-200/80 overflow-hidden my-auto max-h-[92vh] flex flex-col focus:outline-none transition-all duration-300"
        tabIndex={-1}
      >
        {/* Header */}
        <div className="bg-[#081b2a] text-white px-6 sm:px-8 py-6 flex items-start justify-between border-b border-slate-800 shrink-0">
          <div className="space-y-1">
            <span className="text-[10px] font-bold tracking-widest uppercase text-slate-400 block">
              Clinical Enquiry Desk
            </span>
            <h3 id="lead-popup-title" className="text-xl sm:text-2xl font-editorial font-medium text-white tracking-tight">
              Request a Consultation
            </h3>
            <p className="text-xs text-slate-300 font-normal">
              Precision Prosthetics & Orthotics • Greater Noida West
            </p>
          </div>
          <button
            ref={closeButtonRef}
            onClick={handleClose}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
            aria-label="Close enquiry popup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-5 bg-[#faf9f6]">
          {isSubmitted ? (
            <div className="text-center py-6 space-y-4" role="status" aria-live="polite">
              <div className="w-12 h-12 bg-slate-100 text-[#081b2a] rounded-full flex items-center justify-center mx-auto" aria-hidden="true">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <h4 className="text-2xl font-editorial font-medium text-[#081b2a]">
                  Enquiry Received
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
                  Thank you, <strong className="text-slate-900">{fullName}</strong>. Our clinical team has received your enquiry regarding <strong className="text-slate-900">{service}</strong> and will reach out to <strong className="text-slate-900">{phone}</strong> shortly.
                </p>
              </div>

              <div className="pt-3 flex flex-col gap-2.5 max-w-xs mx-auto">
                <a
                  href={createWhatsAppEnquiryLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-emerald-800 hover:bg-emerald-900 transition-colors shadow-xs"
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-2" />
                  <span>Chat on WhatsApp Instantly</span>
                </a>
                <button
                  onClick={handleClose}
                  className="w-full px-4 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  Close & Explore Website
                </button>
              </div>
            </div>
          ) : (
            <>
              <p id="lead-popup-desc" className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Connect directly with our Certified Prosthetist-Orthotists. Share your details below for personalized advice or appointment scheduling.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Full Name */}
                <div>
                  <label htmlFor="lead-name" className="block text-xs font-semibold text-slate-700 mb-1">
                    Patient / Contact Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" aria-hidden="true" />
                    <input
                      id="lead-name"
                      type="text"
                      placeholder="e.g. Rajesh Sharma"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors.fullName}
                      className={`w-full text-xs sm:text-sm pl-9 pr-3 py-2.5 rounded-lg border bg-white focus:outline-none focus:border-[#315c73] transition-colors ${
                        errors.fullName ? 'border-rose-500 bg-rose-50/20' : 'border-slate-300'
                      }`}
                    />
                  </div>
                  {errors.fullName && <p className="text-[11px] text-rose-600 mt-1" role="alert">{errors.fullName}</p>}
                </div>

                {/* Phone and City Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="lead-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                      Mobile Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" aria-hidden="true" />
                      <input
                        id="lead-phone"
                        type="tel"
                        placeholder="e.g. +91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        aria-required="true"
                        aria-invalid={!!errors.phone}
                        className={`w-full text-xs sm:text-sm pl-9 pr-3 py-2.5 rounded-lg border bg-white focus:outline-none focus:border-[#315c73] transition-colors ${
                          errors.phone ? 'border-rose-500 bg-rose-50/20' : 'border-slate-300'
                        }`}
                      />
                    </div>
                    {errors.phone && <p className="text-[11px] text-rose-600 mt-1" role="alert">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="lead-city" className="block text-xs font-semibold text-slate-700 mb-1">
                      City / Location *
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" aria-hidden="true" />
                      <input
                        id="lead-city"
                        type="text"
                        placeholder="e.g. Greater Noida, Noida, Delhi"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        aria-required="true"
                        aria-invalid={!!errors.city}
                        className={`w-full text-xs sm:text-sm pl-9 pr-3 py-2.5 rounded-lg border bg-white focus:outline-none focus:border-[#315c73] transition-colors ${
                          errors.city ? 'border-rose-500 bg-rose-50/20' : 'border-slate-300'
                        }`}
                      />
                    </div>
                    {errors.city && <p className="text-[11px] text-rose-600 mt-1" role="alert">{errors.city}</p>}
                  </div>
                </div>

                {/* Service of Interest */}
                <div>
                  <label htmlFor="lead-service" className="block text-xs font-semibold text-slate-700 mb-1">
                    Clinical Discipline *
                  </label>
                  <select
                    id="lead-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#315c73] font-medium text-slate-800 transition-colors"
                  >
                    <option value="Prosthetics">Prosthetics (Limb Replacement / Above & Below Knee)</option>
                    <option value="Orthotics">Orthotics (AFO / KAFO / Spinal Braces)</option>
                    <option value="Rehabilitation">Gait Training & Rehabilitation</option>
                    <option value="Second Opinion">Second Opinion / Socket Fit Check</option>
                    <option value="General Enquiry">General Clinical Enquiry</option>
                  </select>
                </div>

                {/* Optional Message */}
                <div>
                  <label htmlFor="lead-msg" className="block text-xs font-semibold text-slate-700 mb-1">
                    Brief Note (Optional)
                  </label>
                  <input
                    id="lead-msg"
                    type="text"
                    placeholder="e.g. BK amputation 3 months ago, seeking custom socket"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#315c73] transition-colors"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#081b2a] hover:bg-[#0b2235] transition-colors shadow-xs disabled:opacity-50 group"
                  >
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry & Request Call'}</span>
                    {!isSubmitting && <ArrowRight className="w-3.5 h-3.5 ml-2 arrow-shift text-slate-300" aria-hidden="true" />}
                  </button>
                </div>
              </form>

              {/* Direct Contact Options */}
              <div className="pt-3 border-t border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Direct Communication:</span>
                  <span className="flex items-center">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#315c73] mr-1" aria-hidden="true" />
                    <span>Free Clinical Advice</span>
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={createWhatsAppEnquiryLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-3 py-2 rounded-md text-xs font-semibold text-emerald-800 bg-white border border-emerald-200 hover:bg-emerald-50 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 mr-1.5 text-emerald-600" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${COMPANY_CONFIG.phone.primaryRaw}`}
                    className="inline-flex items-center justify-center px-3 py-2 rounded-md text-xs font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 mr-1.5 text-[#315c73]" />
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

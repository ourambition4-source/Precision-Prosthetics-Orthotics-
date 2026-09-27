import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Calendar, 
  Phone, 
  Mail, 
  User, 
  MapPin, 
  CheckCircle2, 
  MessageCircle, 
  ShieldCheck, 
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { ConsultationFormData } from '../types';
import { COMPANY_CONFIG } from '../data/companyConfig';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { enquiryStore } from '../services/enquiryStore';
import { useToast } from './admin/AdminToast';
import { Logo } from './Logo';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
  initialMessage?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ 
  isOpen, 
  onClose,
  defaultService = 'Prosthetics (Upper / Lower Limb)',
  initialMessage = ''
}) => {
  const [formData, setFormData] = useState<ConsultationFormData>({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    serviceRequired: defaultService,
    preferredContactMethod: 'Phone',
    message: initialMessage,
    consentAgreed: false
  });

  useEffect(() => {
    if (isOpen && initialMessage) {
      setFormData(prev => ({
        ...prev,
        message: initialMessage,
        serviceRequired: initialMessage.includes('Orthotic') || initialMessage.includes('AFO')
          ? 'Orthotics (Braces & Supports)'
          : 'Prosthetics (Upper / Lower Limb)'
      }));
    }
  }, [isOpen, initialMessage]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusAnnouncement, setStatusAnnouncement] = useState('');
  const { showToast } = useToast();

  const firstInputRef = useRef<HTMLInputElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const { containerRef } = useFocusTrap<HTMLDivElement>({
    isOpen,
    onClose,
    initialFocusRef: isSubmitted ? successHeadingRef : firstInputRef,
    closeOnEscape: true,
    preventScroll: true,
    returnFocus: true,
  });

  useEffect(() => {
    if (isSubmitted && successHeadingRef.current) {
      successHeadingRef.current.focus();
    }
  }, [isSubmitted]);

  if (!isOpen) return null;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Please enter your full name';
    if (!formData.phone.trim() || formData.phone.length < 7) {
      errs.phone = 'Please provide a valid phone number for contact';
    }
    if (!formData.city.trim()) errs.city = 'Please enter your city/location';
    if (!formData.consentAgreed) {
      errs.consentAgreed = 'You must acknowledge the privacy notice to submit your consultation request';
    }
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setStatusAnnouncement(`Form submission error: ${Object.keys(errs).length} field(s) require attention.`);
    }
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setStatusAnnouncement('Submitting your consultation request...');
    
    setTimeout(() => {
      const created = enquiryStore.addEnquiry({
        patientName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        city: formData.city,
        discipline: formData.serviceRequired,
        conditionNotes: formData.message,
        source: 'consultation_modal',
        preferredContact: formData.preferredContactMethod,
        priority: 'high'
      });
      const generatedRef = created.id;
      setReferenceId(generatedRef);
      setIsSubmitting(false);
      setIsSubmitted(true);
      showToast('Thank you. Your request has been received.', `Reference: ${generatedRef}. Our team will contact you within 1 business day.`, 'success');
      setStatusAnnouncement(
        `Consultation request successfully submitted. Reference number ${generatedRef}. Our clinical coordinator will reach out via ${formData.preferredContactMethod} within 1 business day.`
      );
    }, 500);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      city: '',
      serviceRequired: defaultService,
      preferredContactMethod: 'Phone',
      message: '',
      consentAgreed: false
    });
    setErrors({});
    setStatusAnnouncement('');
    onClose();
  };

  const createWhatsAppUrl = () => {
    const text = encodeURIComponent(
      `Hello, I would like to enquire about prosthetic/orthotic services at PRECIZON Prosthetics & Orthotics. (Consultation Ref #${referenceId || 'NEW'} for ${formData.fullName || 'Patient'}, Contact: ${formData.phone})`
    );
    return `https://wa.me/${COMPANY_CONFIG.whatsapp.raw}?text=${text}`;
  };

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
      aria-labelledby="consultation-modal-title"
      aria-describedby="consultation-modal-desc"
      onClick={handleBackdropClick}
    >
      <div 
        role="status" 
        aria-live="polite" 
        aria-atomic="true" 
        className="sr-only"
        id="consultation-live-announcer"
      >
        {statusAnnouncement}
      </div>

      <div 
        ref={containerRef}
        className="relative bg-white rounded-lg shadow-2xl max-w-2xl w-full border border-slate-200/80 overflow-hidden my-6 focus:outline-none"
        tabIndex={-1}
      >
        
        {/* Modal Header */}
        <div className="bg-[#102A34] text-[#F6F5F1] px-6 sm:px-8 py-5 flex items-start justify-between border-b border-[#A8B2B5]/20">
          <div className="space-y-1.5">
            <div className="mb-2">
              <Logo size="sm" variant="white" />
            </div>
            <h3 id="consultation-modal-title" className="text-xl sm:text-2xl font-editorial font-medium text-white tracking-tight">
              Book a Clinical Consultation
            </h3>
            <p id="consultation-modal-desc" className="text-xs text-[#A8B2B5]">
              {COMPANY_CONFIG.companyName} • Greater Noida West Clinic
            </p>
          </div>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-1 rounded-md text-[#A8B2B5] hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#287A78] cursor-pointer"
            aria-label="Close consultation modal"
            id="close-consultation-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 bg-[#F6F5F1]">
          {isSubmitted ? (
            <div 
              className="text-center py-6 space-y-4" 
              id="consultation-success-view"
              role="region"
              aria-label="Submission Confirmation"
            >
              <div className="w-14 h-14 bg-emerald-100 text-[#287A78] rounded-full flex items-center justify-center mx-auto" aria-hidden="true">
                <CheckCircle2 className="w-8 h-8 text-[#287A78]" />
              </div>
              <div>
                <h4 
                  ref={successHeadingRef}
                  tabIndex={-1}
                  className="text-2xl font-editorial font-medium text-[#102A34] focus:outline-none"
                >
                  Consultation Request Received
                </h4>
                <p className="text-xs font-semibold text-[#287A78] mt-1">
                  Reference ID: <span className="font-mono bg-white px-2 py-0.5 rounded border border-[#A8B2B5]/40">{referenceId}</span>
                </p>
                <p className="text-xs sm:text-sm text-[#5D6B70] mt-2 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#102A34]">{formData.fullName}</strong>. Our clinical coordinator will review your requirement and reach out via your preferred method (<strong className="text-[#102A34]">{formData.preferredContactMethod}</strong>: {formData.preferredContactMethod === 'Email' ? formData.email : formData.phone}) within 1 business day to schedule your assessment.
                </p>
              </div>

              <div className="bg-white border border-slate-200/80 rounded-lg p-4 text-xs text-left text-slate-600 space-y-1 max-w-md mx-auto">
                <p className="font-semibold text-[#081b2a] uppercase tracking-wider text-[10px]">Summary of Request:</p>
                <p><span className="text-slate-400">Service:</span> {formData.serviceRequired}</p>
                <p><span className="text-slate-400">Preferred Contact:</span> {formData.preferredContactMethod}</p>
                <p><span className="text-slate-400">Location/City:</span> {formData.city}</p>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={createWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-emerald-800 hover:bg-emerald-900 transition-colors shadow-xs"
                >
                  <MessageCircle className="w-4 h-4 mr-2" aria-hidden="true" />
                  Chat on WhatsApp Now
                </a>
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-left" id="consultation-form" noValidate>
              
              <div className="bg-white border border-slate-200/80 rounded-lg p-3 text-xs text-slate-600 flex items-start space-x-2">
                <ShieldCheck className="w-4 h-4 text-[#315c73] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Our Certified Prosthetist-Orthotists review all clinical requests. Consultations include anatomical review, mobility assessment, and honest component guidance.
                </span>
              </div>

              {Object.keys(errors).length > 0 && (
                <div 
                  role="alert" 
                  aria-live="assertive"
                  className="bg-rose-50 border border-rose-200 rounded-lg p-3 text-xs text-rose-800 flex items-start space-x-2"
                >
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-bold">Please correct the following:</span>
                    <ul className="list-disc pl-4 mt-1 space-y-0.5">
                      {Object.values(errors).map((err, i) => (
                        <li key={i}>{err}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="consult-name">
                    Full Name *
                  </label>
                  <div className="relative">
                    <input
                      ref={firstInputRef}
                      id="consult-name"
                      type="text"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.fullName}
                      placeholder="e.g. Rajesh Kumar"
                      value={formData.fullName}
                      onChange={(e) => {
                        setFormData({ ...formData, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: '' });
                      }}
                      className={`w-full text-xs sm:text-sm px-3 py-2.5 rounded-lg border bg-white focus:outline-none focus:border-[#315c73] transition-colors ${
                        errors.fullName ? 'border-rose-500 bg-rose-50/30' : 'border-slate-300'
                      }`}
                    />
                    <User className="w-4 h-4 text-slate-400 absolute right-3 top-3" aria-hidden="true" />
                  </div>
                  {errors.fullName && (
                    <p id="error-consult-name" role="alert" className="text-[11px] text-rose-600 mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="consult-phone">
                    Phone / Mobile *
                  </label>
                  <div className="relative">
                    <input
                      id="consult-phone"
                      type="tel"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.phone}
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: '' });
                      }}
                      className={`w-full text-xs sm:text-sm px-3 py-2.5 rounded-lg border bg-white focus:outline-none focus:border-[#315c73] transition-colors ${
                        errors.phone ? 'border-rose-500 bg-rose-50/30' : 'border-slate-300'
                      }`}
                    />
                    <Phone className="w-4 h-4 text-slate-400 absolute right-3 top-3" aria-hidden="true" />
                  </div>
                  {errors.phone && (
                    <p id="error-consult-phone" role="alert" className="text-[11px] text-rose-600 mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="consult-email">
                    Email Address <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <div className="relative">
                    <input
                      id="consult-email"
                      type="email"
                      placeholder="e.g. name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#315c73] transition-colors"
                    />
                    <Mail className="w-4 h-4 text-slate-400 absolute right-3 top-3" aria-hidden="true" />
                  </div>
                </div>

                {/* City */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="consult-city">
                    City / Location *
                  </label>
                  <div className="relative">
                    <input
                      id="consult-city"
                      type="text"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.city}
                      placeholder="e.g. Greater Noida West, Delhi"
                      value={formData.city}
                      onChange={(e) => {
                        setFormData({ ...formData, city: e.target.value });
                        if (errors.city) setErrors({ ...errors, city: '' });
                      }}
                      className={`w-full text-xs sm:text-sm px-3 py-2.5 rounded-lg border bg-white focus:outline-none focus:border-[#315c73] transition-colors ${
                        errors.city ? 'border-rose-500 bg-rose-50/30' : 'border-slate-300'
                      }`}
                    />
                    <MapPin className="w-4 h-4 text-slate-400 absolute right-3 top-3" aria-hidden="true" />
                  </div>
                  {errors.city && (
                    <p id="error-consult-city" role="alert" className="text-[11px] text-rose-600 mt-1">
                      {errors.city}
                    </p>
                  )}
                </div>
              </div>

              {/* Service Required & Preferred Contact Method */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="consult-service">
                    Clinical Discipline *
                  </label>
                  <select
                    id="consult-service"
                    value={formData.serviceRequired}
                    onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
                    className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#315c73] transition-colors"
                  >
                    <option value="Prosthetics (Upper / Lower Limb)">Prosthetics (Upper / Lower Limb)</option>
                    <option value="Lower-Limb Prosthesis (Transtibial / Transfemoral)">Lower-Limb Prosthesis (Transtibial / Transfemoral)</option>
                    <option value="Upper-Limb Prosthesis (Transradial / Transhumeral)">Upper-Limb Prosthesis (Transradial / Transhumeral)</option>
                    <option value="Orthotics (AFO / KAFO / Foot Braces)">Orthotics (AFO / KAFO / Foot Braces)</option>
                    <option value="Spinal Orthosis (TLSO / LSO / Scoliosis)">Spinal Orthosis (TLSO / LSO / Scoliosis)</option>
                    <option value="Gait Training & Rehabilitation">Gait Training & Rehabilitation</option>
                    <option value="Socket Fit Review & Second Opinion">Socket Fit Review & Second Opinion</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="consult-contact-method">
                    Preferred Contact Channel *
                  </label>
                  <select
                    id="consult-contact-method"
                    value={formData.preferredContactMethod}
                    onChange={(e) => setFormData({ ...formData, preferredContactMethod: e.target.value as any })}
                    className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#315c73] transition-colors"
                  >
                    <option value="Phone">Phone Call</option>
                    <option value="WhatsApp">WhatsApp Message</option>
                    <option value="Email">Email</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="consult-message">
                  Message / Clinical Notes <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <textarea
                  id="consult-message"
                  rows={2}
                  placeholder="Share details about your condition, mobility goals, or specific questions..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full text-xs sm:text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#315c73] transition-colors"
                />
              </div>

              {/* Privacy Acknowledgement */}
              <div className="pt-1">
                <label className="flex items-start space-x-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    id="consult-consent-checkbox"
                    checked={formData.consentAgreed}
                    aria-invalid={!!errors.consentAgreed}
                    onChange={(e) => {
                      setFormData({ ...formData, consentAgreed: e.target.checked });
                      if (errors.consentAgreed) setErrors({ ...errors, consentAgreed: '' });
                    }}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#081b2a] focus:ring-[#081b2a]"
                  />
                  <span className="text-xs text-slate-600 leading-relaxed">
                    I agree that {COMPANY_CONFIG.companyName} may contact me regarding my clinical enquiry.
                  </span>
                </label>
                {errors.consentAgreed && (
                  <p id="error-consult-consent" role="alert" className="text-[11px] text-rose-600 mt-1 flex items-center">
                    <AlertCircle className="w-3 h-3 mr-1" aria-hidden="true" />
                    {errors.consentAgreed}
                  </p>
                )}
              </div>

              {/* Buttons */}
              <div className="pt-3 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-lg text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  id="submit-consultation-btn"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-[#F6F5F1] bg-[#102A34] hover:bg-[#15282F] transition-colors shadow-xs group disabled:opacity-50"
                >
                  <span>{isSubmitting ? 'Submitting...' : 'Confirm Consultation Request'}</span>
                  {!isSubmitting && <ArrowRight className="w-3.5 h-3.5 ml-2 arrow-shift text-[#A8B2B5]" aria-hidden="true" />}
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};

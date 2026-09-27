import React, { useState } from 'react';
import { NavTab } from '../types';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle, 
  ArrowRight,
  CheckCircle2,
  Building2,
  Copy,
  ExternalLink
} from 'lucide-react';
import { COMPANY_CONFIG } from '../data/companyConfig';
import { enquiryStore } from '../services/enquiryStore';
import { useToast } from '../components/Toast';

interface ContactViewProps {
  setActiveTab?: (tab: NavTab) => void;
  onOpenPrivacy?: () => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ setActiveTab, onOpenPrivacy }) => {
  const { addToast } = useToast();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    serviceRequired: 'Prosthetics',
    message: '',
    consentAgreed: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Please enter your full name';
    if (!formData.phone.trim() || formData.phone.length < 7) errs.phone = 'Please provide a valid contact number';
    if (!formData.city.trim()) errs.city = 'Please enter your city/location';
    if (!formData.consentAgreed) errs.consent = 'Please agree to contact terms';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      enquiryStore.addEnquiry({
        patientName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        city: formData.city,
        discipline: formData.serviceRequired,
        conditionNotes: formData.message,
        source: 'contact_page',
        preferredContact: 'Phone',
        priority: 'high'
      });
      setIsSubmitting(false);
      setIsSubmitted(true);
      addToast('Your consultation request has been received. Our clinical team will reach out promptly.', 'success');
    }, 500);
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(COMPANY_CONFIG.address.fullDisplay);
    addToast('Clinic address copied to clipboard', 'info');
  };

  return (
    <div className="w-full bg-[#F6F5F1]">
      
      {/* 1. HERO */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78] block">
              Contact &amp; Appointments
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-editorial font-medium text-[#102A34] tracking-tight leading-tight">
              Begin your conversation <br />
              <span className="italic text-[#287A78]">with our clinical team.</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-[#5D6B70] leading-relaxed font-normal pt-2">
              Speak directly with the PRECIZON clinical team to plan your prosthetic, orthotic, or gait rehabilitation journey.
            </p>
          </div>
        </div>
      </section>

      {/* 2. FORM & CLINICAL CONTACT DETAILS */}
      <section className="py-20 lg:py-28 bg-[#F6F5F1] border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Left: Consultation Form */}
            <div className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-2xl border border-[#A8B2B5]/30 shadow-xs space-y-8">
              <div className="space-y-2 border-b border-[#A8B2B5]/20 pb-4">
                <h2 className="text-2xl sm:text-3xl font-editorial font-medium text-[#102A34]">
                  Request a clinical consultation
                </h2>
                <p className="text-xs sm:text-sm text-[#5D6B70]">
                  Please share your details below. Our clinical desk will contact you to coordinate a convenient appointment time.
                </p>
              </div>

              {isSubmitted ? (
                <div className="text-center py-12 space-y-4" role="status" aria-live="polite">
                  <div className="w-14 h-14 bg-[#EDF2F1] text-[#287A78] rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-editorial font-medium text-[#102A34]">
                    Consultation Request Received
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5D6B70] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[#102A34]">{formData.fullName}</strong>. We have received your inquiry regarding <strong>{formData.serviceRequired}</strong>. Our clinical team will reach out to <strong className="text-[#102A34]">{formData.phone}</strong> within 1 business day.
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          fullName: '',
                          phone: '',
                          email: '',
                          city: '',
                          serviceRequired: 'Prosthetics',
                          message: '',
                          consentAgreed: true,
                        });
                      }}
                      className="px-6 py-2.5 rounded-xl text-xs font-bold text-[#102A34] bg-[#EDF2F1] hover:bg-[#A8B2B5]/30 transition-colors cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-[#102A34] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="e.g. Rajesh Sharma"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        aria-required="true"
                        aria-invalid={!!errors.fullName}
                        className={`w-full text-xs sm:text-sm px-3.5 py-3 rounded-xl border bg-[#F6F5F1] text-[#15282F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#287A78] transition-colors ${
                          errors.fullName ? 'border-rose-500 bg-rose-50/30' : 'border-[#A8B2B5]/40'
                        }`}
                      />
                      {errors.fullName && <p className="text-[11px] text-rose-600 mt-1">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-bold text-[#102A34] mb-1.5">
                        Mobile Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="e.g. +91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        aria-required="true"
                        aria-invalid={!!errors.phone}
                        className={`w-full text-xs sm:text-sm px-3.5 py-3 rounded-xl border bg-[#F6F5F1] text-[#15282F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#287A78] transition-colors ${
                          errors.phone ? 'border-rose-500 bg-rose-50/30' : 'border-[#A8B2B5]/40'
                        }`}
                      />
                      {errors.phone && <p className="text-[11px] text-rose-600 mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-[#102A34] mb-1.5">
                        Email Address (Optional)
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="e.g. patient@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full text-xs sm:text-sm px-3.5 py-3 rounded-xl border border-[#A8B2B5]/40 bg-[#F6F5F1] text-[#15282F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#287A78] transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-city" className="block text-xs font-bold text-[#102A34] mb-1.5">
                        City / Location *
                      </label>
                      <input
                        id="contact-city"
                        type="text"
                        placeholder="e.g. Greater Noida West, Noida"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        aria-required="true"
                        aria-invalid={!!errors.city}
                        className={`w-full text-xs sm:text-sm px-3.5 py-3 rounded-xl border bg-[#F6F5F1] text-[#15282F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#287A78] transition-colors ${
                          errors.city ? 'border-rose-500 bg-rose-50/30' : 'border-[#A8B2B5]/40'
                        }`}
                      />
                      {errors.city && <p className="text-[11px] text-rose-600 mt-1">{errors.city}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-bold text-[#102A34] mb-1.5">
                      Clinical Discipline *
                    </label>
                    <select
                      id="contact-service"
                      value={formData.serviceRequired}
                      onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
                      className="w-full text-xs sm:text-sm px-3.5 py-3 rounded-xl border border-[#A8B2B5]/40 bg-[#F6F5F1] text-[#15282F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#287A78] transition-colors"
                    >
                      <option value="Prosthetics">Prosthetics (Limb Replacement)</option>
                      <option value="Orthotics">Orthotics (Bracing &amp; Joint Support)</option>
                      <option value="Rehabilitation">Rehabilitation &amp; Gait Training</option>
                      <option value="General Enquiry">General Clinical Enquiry / Second Opinion</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold text-[#102A34] mb-1.5">
                      Brief Message or Mobility Notes
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      placeholder="Share details regarding amputation level, surgery date, current brace, or specific mobility goals..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full text-xs sm:text-sm px-3.5 py-3 rounded-xl border border-[#A8B2B5]/40 bg-[#F6F5F1] text-[#15282F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#287A78] transition-colors"
                    />
                  </div>

                  <div className="flex items-start space-x-2.5 pt-1">
                    <input
                      id="consent-check"
                      type="checkbox"
                      checked={formData.consentAgreed}
                      onChange={(e) => setFormData({ ...formData, consentAgreed: e.target.checked })}
                      className="mt-0.5 rounded border-[#A8B2B5] text-[#287A78] focus:ring-[#287A78]"
                    />
                    <label htmlFor="consent-check" className="text-xs text-[#5D6B70] leading-relaxed cursor-pointer">
                      I consent to PRECIZON contacting me via phone, WhatsApp, or email regarding this clinical inquiry.
                    </label>
                  </div>
                  {errors.consent && <p className="text-[11px] text-rose-600">{errors.consent}</p>}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#F6F5F1] bg-[#102A34] hover:bg-[#15282F] transition-colors shadow-xs group disabled:opacity-50 cursor-pointer"
                    >
                      <span>{isSubmitting ? 'Submitting...' : 'Request Consultation'}</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-2 transition-transform group-hover:translate-x-1 text-[#75AAA7]" aria-hidden="true" />
                    </button>
                  </div>

                </form>
              )}
            </div>

            {/* Right: Clinic Details & Google Maps */}
            <div className="lg:col-span-5 space-y-8">
              
              <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#A8B2B5]/30 shadow-xs space-y-6">
                <h3 className="text-2xl font-editorial font-medium text-[#102A34] border-b border-[#A8B2B5]/20 pb-3">
                  Clinic Information
                </h3>

                <div className="space-y-5 text-xs sm:text-sm text-[#5D6B70]">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-4 h-4 text-[#287A78] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-[#102A34]">Clinic Address</strong>
                      <span className="leading-relaxed block pt-0.5">
                        {COMPANY_CONFIG.address.fullDisplay}
                      </span>
                      <span className="text-[11px] text-[#A8B2B5] block mt-1">
                        {COMPANY_CONFIG.maps.locationNote}
                      </span>
                      <button
                        onClick={copyAddress}
                        className="inline-flex items-center text-[11px] text-[#287A78] hover:underline mt-1 font-semibold cursor-pointer"
                      >
                        <Copy className="w-3 h-3 mr-1" />
                        <span>Copy Address</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Phone className="w-4 h-4 text-[#287A78] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-[#102A34]">Direct Phone</strong>
                      <a href={`tel:${COMPANY_CONFIG.phone.primaryRaw}`} className="text-[#287A78] hover:underline block pt-0.5 font-medium">
                        {COMPANY_CONFIG.phone.primaryDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-[#102A34]">WhatsApp Clinical Desk</strong>
                      <a 
                        href={COMPANY_CONFIG.whatsapp.chatUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 hover:underline block pt-0.5 font-medium"
                      >
                        {COMPANY_CONFIG.whatsapp.display}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Mail className="w-4 h-4 text-[#287A78] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-[#102A34]">Email Enquiries</strong>
                      <a href={`mailto:${COMPANY_CONFIG.email.care}`} className="text-[#287A78] hover:underline block pt-0.5 font-medium">
                        {COMPANY_CONFIG.email.care}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 pt-3 border-t border-[#A8B2B5]/20">
                    <Clock className="w-4 h-4 text-[#287A78] shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <strong className="block text-[#102A34]">Consultation Hours</strong>
                      <p>{COMPANY_CONFIG.workingHours.mondayToSaturday}</p>
                      <p>{COMPANY_CONFIG.workingHours.sunday}</p>
                      <p className="text-[11px] text-[#A8B2B5] pt-0.5">{COMPANY_CONFIG.workingHours.appointmentNote}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Location Card */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#A8B2B5]/30 shadow-xs space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-[#287A78] block">
                  Directions &amp; Access
                </span>
                <p className="text-xs text-[#5D6B70] leading-relaxed">
                  Located in Gaur City Centre near Char Murti Chowk, Sector 4, Greater Noida West with direct elevator access for wheelchair users and mobility patients.
                </p>
                <div className="pt-2">
                  <a
                    href={COMPANY_CONFIG.maps.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#102A34] bg-[#EDF2F1] hover:bg-[#A8B2B5]/30 transition-colors cursor-pointer"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3 ml-1.5 text-[#287A78]" />
                  </a>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

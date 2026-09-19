import React, { useState, useEffect } from 'react';
import { X, Save, Star, ShieldCheck, UserCheck, Image as ImageIcon, HeartHandshake } from 'lucide-react';
import { DisplayNamePreference, TestimonialItem, TestimonialStatus } from '../../types';
import { ImageUploader } from './ImageUploader';

interface TestimonialFormModalProps {
  isOpen: boolean;
  testimonial?: TestimonialItem | null;
  onClose: () => void;
  onSave: (data: Omit<TestimonialItem, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

export const TestimonialFormModal: React.FC<TestimonialFormModalProps> = ({
  isOpen,
  testimonial,
  onClose,
  onSave
}) => {
  const [name, setName] = useState('');
  const [displayNamePreference, setDisplayNamePreference] = useState<DisplayNamePreference>('full_name');
  const [city, setCity] = useState('');
  const [service, setService] = useState<TestimonialItem['service']>('Prosthetics');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [fullStory, setFullStory] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [clinicalOutcome, setClinicalOutcome] = useState('');
  const [recoveryMilestone, setRecoveryMilestone] = useState('');
  const [consent, setConsent] = useState(true);
  const [status, setStatus] = useState<TestimonialStatus>('published');
  const [featured, setFeatured] = useState(false);
  const [adminNotes, setAdminNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (testimonial) {
      setName(testimonial.name || '');
      setDisplayNamePreference(testimonial.displayNamePreference || 'full_name');
      setCity(testimonial.city || '');
      setService(testimonial.service || 'Prosthetics');
      setRating(testimonial.rating || 5);
      setQuote(testimonial.quote || '');
      setFullStory(testimonial.fullStory || '');
      setImageUrl(testimonial.imageUrl || '');
      setClinicalOutcome(testimonial.clinicalOutcome || '');
      setRecoveryMilestone(testimonial.recoveryMilestone || '');
      setConsent(testimonial.consent !== undefined ? testimonial.consent : true);
      setStatus(testimonial.status || 'published');
      setFeatured(!!testimonial.featured);
      setAdminNotes(testimonial.adminNotes || '');
    } else {
      setName('');
      setDisplayNamePreference('full_name');
      setCity('Noida, Uttar Pradesh');
      setService('Prosthetics');
      setRating(5);
      setQuote('');
      setFullStory('');
      setImageUrl('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300');
      setClinicalOutcome('');
      setRecoveryMilestone('');
      setConsent(true);
      setStatus('published');
      setFeatured(false);
      setAdminNotes('');
    }
    setErrors({});
  }, [testimonial, isOpen]);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Patient name is required.';
    if (!quote.trim()) errs.quote = 'Testimonial quote text is required.';
    if (!consent) errs.consent = 'Patient consent is mandatory for website publication.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      name: name.trim(),
      displayNamePreference,
      city: city.trim(),
      service,
      rating,
      quote: quote.trim(),
      fullStory: fullStory.trim(),
      imageUrl: imageUrl.trim() || undefined,
      clinicalOutcome: clinicalOutcome.trim() || undefined,
      recoveryMilestone: recoveryMilestone.trim() || undefined,
      consent,
      status,
      featured,
      submissionSource: testimonial?.submissionSource || 'admin_manual',
      adminNotes: adminNotes.trim() || undefined
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl my-8 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
        role="dialog"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
              <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {testimonial ? 'Edit Patient Testimonial' : 'Add Verified Patient Testimonial'}
              </h2>
              <p className="text-xs text-slate-500">
                Configure patient review, clinical outcome highlights, and display name privacy.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                Patient Real Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rameshwar Dayal"
                className={`w-full px-3 py-2 text-xs border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden ${
                  errors.name ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300'
                }`}
              />
              {errors.name && <p className="text-[11px] text-rose-500 mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                Public Display Name Privacy
              </label>
              <select
                value={displayNamePreference}
                onChange={(e) => setDisplayNamePreference(e.target.value as DisplayNamePreference)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden bg-white"
              >
                <option value="full_name">Show Full Name (e.g. Rameshwar Dayal)</option>
                <option value="first_name_only">Show First Name Only (e.g. Rameshwar)</option>
                <option value="initials">Show Initials Only (e.g. R. D.)</option>
                <option value="anonymous">Anonymous (Verified Patient)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                City / Location
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Greater Noida West"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                Service Received
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value as TestimonialItem['service'])}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden bg-white"
              >
                <option value="Prosthetics">Prosthetics</option>
                <option value="Orthotics">Orthotics</option>
                <option value="Rehabilitation">Rehabilitation</option>
                <option value="Spinal & Pediatric">Spinal & Pediatric</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                Rating (1–5 Stars)
              </label>
              <div className="flex items-center space-x-1 pt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    className="p-1 hover:scale-110 transition-transform"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= rating
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Patient Testimonial / Quote <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={3}
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder="Primary quote describing fit comfort, mobility improvement, or care quality..."
              className={`w-full px-3 py-2 text-xs border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden ${
                errors.quote ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300'
              }`}
            />
            {errors.quote && <p className="text-[11px] text-rose-500 mt-1">{errors.quote}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Full Patient Story / Case Narrative (Optional)
            </label>
            <textarea
              rows={3}
              value={fullStory}
              onChange={(e) => setFullStory(e.target.value)}
              placeholder="Detailed background, challenges prior to clinic visit, check-socket experience..."
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                Objective Clinical Outcome (Optional)
              </label>
              <input
                type="text"
                value={clinicalOutcome}
                onChange={(e) => setClinicalOutcome(e.target.value)}
                placeholder="e.g. Daily steps increased from 1,200 to 8,000+"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                Recovery Milestone Achieved
              </label>
              <input
                type="text"
                value={recoveryMilestone}
                onChange={(e) => setRecoveryMilestone(e.target.value)}
                placeholder="e.g. Returned to site engineering work"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <ImageUploader
              label="Patient Portrait / Device Photo"
              value={imageUrl}
              onChange={setImageUrl}
              folder="Testimonials"
            />
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as TestimonialStatus)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden bg-white"
                >
                  <option value="published">Published (Visible Publicly)</option>
                  <option value="pending">Pending Approval (Under Review)</option>
                  <option value="rejected">Rejected (Hidden)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  Homepage Feature
                </label>
                <label className="flex items-center space-x-2 mt-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="w-4 h-4 text-sky-600 rounded-sm border-slate-300 focus:ring-sky-500"
                  />
                  <span className="text-xs text-slate-700 font-medium">
                    Feature on Homepage Testimonial Section
                  </span>
                </label>
              </div>
            </div>

            {/* Consent Verification */}
            <div className="pt-2 border-t border-slate-200">
              <label className="flex items-start space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="w-4 h-4 text-sky-600 rounded-sm border-slate-300 focus:ring-sky-500 mt-0.5"
                />
                <div className="text-xs">
                  <span className="font-semibold text-slate-900">
                    Patient Consent Verified & Stored
                  </span>
                  <p className="text-[11px] text-slate-500 leading-normal">
                    Patient consented to displaying this review and outcome on the Precision Prosthetics and Orthotics website.
                  </p>
                </div>
              </label>
              {errors.consent && <p className="text-[11px] text-rose-500 mt-1">{errors.consent}</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Internal Admin Notes (Private)
            </label>
            <input
              type="text"
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="e.g. Verified by Dr. Sharma on check socket follow-up visit."
              className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
            />
          </div>

          {/* Modal Footer */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg shadow-sm transition-colors inline-flex items-center space-x-1.5"
            >
              <Save className="w-4 h-4" />
              <span>{testimonial ? 'Update Testimonial' : 'Save & Publish Testimonial'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

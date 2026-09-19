import React, { useState } from 'react';
import { X, Star, HeartHandshake, CheckCircle2, ShieldCheck, UploadCloud, AlertCircle } from 'lucide-react';
import { testimonialStore } from '../services/testimonialStore';
import { ImageUploader } from './admin/ImageUploader';

interface PublicTestimonialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PublicTestimonialModal: React.FC<PublicTestimonialModalProps> = ({
  isOpen,
  onClose
}) => {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [service, setService] = useState<'Prosthetics' | 'Orthotics' | 'Rehabilitation' | 'Other'>('Prosthetics');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [consent, setConsent] = useState(false);
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setName('');
    setCity('');
    setService('Prosthetics');
    setRating(5);
    setQuote('');
    setPhotoUrl('');
    setConsent(false);
    setIsSubmitted(false);
    setErrorMsg('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!quote.trim()) {
      setErrorMsg('Please provide your feedback or testimonial.');
      return;
    }
    if (!consent) {
      setErrorMsg('Please confirm the consent agreement to allow displaying your review.');
      return;
    }

    setLoading(true);

    const result = testimonialStore.submitPublicReview({
      name: name.trim(),
      city: city.trim() || 'Delhi NCR',
      service,
      rating,
      quote: quote.trim(),
      imageUrl: photoUrl.trim() || undefined,
      consent: true
    });

    setLoading(false);

    if (result.success) {
      setIsSubmitted(true);
    } else {
      setErrorMsg(result.error || 'Failed to submit review. Please try again.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-xl my-8 overflow-hidden animate-in zoom-in-95 duration-200"
        role="dialog"
      >
        {/* Header */}
        <div className="px-6 py-5 bg-[#081b2a] text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Share Your Experience</h3>
              <p className="text-xs text-slate-300">
                Help other patients understand the prosthetic & orthotic care journey.
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {isSubmitted ? (
            <div className="py-8 text-center space-y-4 animate-in fade-in">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-slate-900">
                Thank You for Sharing Your Experience!
              </h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Your testimonial has been securely submitted. To protect patient privacy and verify details, your review will be carefully reviewed by our clinical team before publication on the website.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-2.5 bg-[#081b2a] hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-md transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Your Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rajesh Kumar"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    City / Location
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Greater Noida, Sector 4"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Service Used
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden bg-white"
                  >
                    <option value="Prosthetics">Prosthetics (Artificial Limbs)</option>
                    <option value="Orthotics">Orthotics (Braces & AFOs)</option>
                    <option value="Rehabilitation">Rehabilitation & Gait Training</option>
                    <option value="Other">Other Clinical Service</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Your Rating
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
                    <span className="text-xs font-bold text-slate-700 ml-2">
                      {rating} / 5 Stars
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  Your Opinion / Testimonial <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="Share how the custom fitting, check socket, or rehabilitation helped your mobility, comfort, and daily independence..."
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                />
              </div>

              <div>
                <ImageUploader
                  label="Optional Patient Photo or Device Picture"
                  value={photoUrl}
                  onChange={setPhotoUrl}
                  folder="Testimonials"
                  helperText="Optional portrait or walking device photo."
                />
              </div>

              {/* Consent Checkbox */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <label className="flex items-start space-x-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="w-4 h-4 text-sky-600 rounded-sm border-slate-300 focus:ring-sky-500 mt-0.5"
                  />
                  <div className="text-xs text-slate-700 leading-relaxed">
                    <span className="font-semibold text-slate-900 block">
                      Patient Consent Agreement <span className="text-rose-500">*</span>
                    </span>
                    “I agree that Precision Prosthetics and Orthotics may display this testimonial on its website.”
                  </div>
                </label>
              </div>

              <div className="pt-2 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2.5 bg-[#081b2a] hover:bg-slate-800 text-white text-xs font-bold rounded-lg shadow-sm transition-colors disabled:opacity-50 inline-flex items-center space-x-1.5"
                >
                  <HeartHandshake className="w-4 h-4 text-sky-400" />
                  <span>{loading ? 'Submitting...' : 'Share My Experience'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

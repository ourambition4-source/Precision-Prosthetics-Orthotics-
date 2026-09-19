import React, { useState, useRef } from 'react';
import { 
  X, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Activity, 
  CheckCircle2, 
  AlertCircle,
  Stethoscope
} from 'lucide-react';
import { EnquiryPriority, EnquirySource } from '../../types';
import { CLINICIAN_LIST, DISCIPLINE_OPTIONS, enquiryStore } from '../../services/enquiryStore';
import { useFocusTrap } from '../../hooks/useFocusTrap';

interface NewEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export const NewEnquiryModal: React.FC<NewEnquiryModalProps> = ({
  isOpen,
  onClose,
  onCreated
}) => {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Greater Noida West');
  const [discipline, setDiscipline] = useState(DISCIPLINE_OPTIONS[0]);
  const [subCategory, setSubCategory] = useState('');
  const [conditionNotes, setConditionNotes] = useState('');
  const [source, setSource] = useState<EnquirySource>('phone_walkin');
  const [priority, setPriority] = useState<EnquiryPriority>('high');
  const [assignedClinician, setAssignedClinician] = useState(CLINICIAN_LIST[0]);
  const [preferredContact, setPreferredContact] = useState<'Phone' | 'WhatsApp' | 'Email'>('Phone');
  const [estimatedBudget, setEstimatedBudget] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const { containerRef } = useFocusTrap<HTMLDivElement>({
    isOpen,
    onClose,
    initialFocusRef: closeBtnRef,
    closeOnEscape: true,
    preventScroll: true,
    returnFocus: true
  });

  if (!isOpen) return null;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!patientName.trim()) errs.patientName = 'Please enter patient name';
    if (!phone.trim() || phone.length < 7) errs.phone = 'Valid phone number is required';
    if (!city.trim()) errs.city = 'City/location is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    enquiryStore.addEnquiry({
      patientName,
      phone,
      email,
      city,
      discipline,
      subCategory,
      conditionNotes,
      source,
      priority,
      assignedClinician,
      preferredContact,
      estimatedBudget
    });

    onCreated();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-intake-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={containerRef}
        className="relative bg-white rounded-xl shadow-2xl max-w-2xl w-full border border-slate-200/80 overflow-hidden my-auto max-h-[92vh] flex flex-col focus:outline-none"
        tabIndex={-1}
      >
        {/* Header */}
        <div className="bg-[#081b2a] text-white px-6 py-4 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div>
            <h3 id="new-intake-title" className="text-lg font-editorial font-semibold text-white">
              Log Clinical Intake / Walk-in
            </h3>
            <p className="text-xs text-slate-300">
              Record a telephone inquiry, walk-in patient, or physician hospital referral
            </p>
          </div>
          <button
            ref={closeBtnRef}
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            aria-label="Close form"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 flex-1 text-xs">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Patient Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Surendra Mohan"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className={`w-full px-3 py-2 rounded-md border bg-white ${
                  errors.patientName ? 'border-rose-500 bg-rose-50/20' : 'border-slate-300'
                }`}
              />
              {errors.patientName && <p className="text-rose-600 text-[11px] mt-0.5">{errors.patientName}</p>}
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Mobile / Contact Number <span className="text-rose-500">*</span>
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={`w-full px-3 py-2 rounded-md border bg-white ${
                  errors.phone ? 'border-rose-500 bg-rose-50/20' : 'border-slate-300'
                }`}
              />
              {errors.phone && <p className="text-rose-600 text-[11px] mt-0.5">{errors.phone}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Email (Optional)</label>
              <input
                type="email"
                placeholder="patient@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                City / Location <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Gaur City 1, Noida Sector 76"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className={`w-full px-3 py-2 rounded-md border bg-white ${
                  errors.city ? 'border-rose-500 bg-rose-50/20' : 'border-slate-300'
                }`}
              />
              {errors.city && <p className="text-rose-600 text-[11px] mt-0.5">{errors.city}</p>}
            </div>
          </div>

          {/* Discipline and Sub-category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Clinical Discipline <span className="text-rose-500">*</span>
              </label>
              <select
                value={discipline}
                onChange={(e) => setDiscipline(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white"
              >
                {DISCIPLINE_OPTIONS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Specific Sub-Category / Device</label>
              <input
                type="text"
                placeholder="e.g. Carbon Dynamic AFO, Hydraulic Knee"
                value={subCategory}
                onChange={(e) => setSubCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white"
              />
            </div>
          </div>

          {/* Source, Priority, Assigned Clinician */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Intake Channel</label>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value as EnquirySource)}
                className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white"
              >
                <option value="phone_walkin">Telephone / Walk-in</option>
                <option value="doctor_referral">Doctor / Hospital Referral</option>
                <option value="whatsapp_direct">WhatsApp Direct</option>
                <option value="consultation_modal">Website Booking</option>
                <option value="contact_page">Contact Page</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Triage Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as EnquiryPriority)}
                className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white"
              >
                <option value="urgent">🔴 Urgent</option>
                <option value="high">🟡 High</option>
                <option value="medium">Standard</option>
                <option value="low">Low</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Assigned Clinician</label>
              <select
                value={assignedClinician}
                onChange={(e) => setAssignedClinician(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white"
              >
                {CLINICIAN_LIST.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Clinical Notes & Condition Description</label>
            <textarea
              rows={3}
              placeholder="e.g. Level of amputation, surgical healing status, current mobility limitations, previous device history..."
              value={conditionNotes}
              onChange={(e) => setConditionNotes(e.target.value)}
              className="w-full p-3 rounded-md border border-slate-300 bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Estimated Budget Range</label>
              <input
                type="text"
                placeholder="e.g. ₹50,000 - ₹90,000"
                value={estimatedBudget}
                onChange={(e) => setEstimatedBudget(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Preferred Contact Mode</label>
              <div className="flex items-center gap-4 pt-1.5">
                {(['Phone', 'WhatsApp', 'Email'] as const).map((m) => (
                  <label key={m} className="flex items-center space-x-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="prefContact"
                      checked={preferredContact === m}
                      onChange={() => setPreferredContact(m)}
                      className="text-[#081b2a]"
                    />
                    <span>{m}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg text-xs font-bold text-white bg-[#081b2a] hover:bg-[#0b2235] shadow-xs"
            >
              Create Clinical Intake
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

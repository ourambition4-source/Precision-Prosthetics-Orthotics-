import React, { useState, useRef } from 'react';
import { 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Clock, 
  MessageCircle, 
  User, 
  CheckCircle2, 
  AlertCircle, 
  Printer, 
  Plus, 
  Star,
  Activity,
  Trash2,
  Share2,
  Stethoscope,
  Send
} from 'lucide-react';
import { ClinicalEnquiry, EnquiryPriority, EnquiryStatus } from '../../types';
import { CLINICIAN_LIST, DISCIPLINE_OPTIONS, enquiryStore } from '../../services/enquiryStore';
import { COMPANY_CONFIG } from '../../data/companyConfig';
import { useFocusTrap } from '../../hooks/useFocusTrap';

interface EnquiryDetailModalProps {
  enquiry: ClinicalEnquiry | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void;
}

const STATUS_LABELS: Record<EnquiryStatus, { label: string; color: string; bg: string }> = {
  new: { label: 'New / Action Req.', color: 'text-amber-800', bg: 'bg-amber-50 border-amber-200' },
  reviewing: { label: 'In Screening', color: 'text-sky-800', bg: 'bg-sky-50 border-sky-200' },
  contacted: { label: 'Contacted', color: 'text-indigo-800', bg: 'bg-indigo-50 border-indigo-200' },
  followup: { label: 'Follow-up Needed', color: 'text-blue-800', bg: 'bg-blue-50 border-blue-200' },
  scheduled: { label: 'Appointment Set', color: 'text-purple-800', bg: 'bg-purple-50 border-purple-200' },
  evaluated: { label: 'Evaluated / Sized', color: 'text-teal-800', bg: 'bg-teal-50 border-teal-200' },
  fabricating: { label: 'In Fabrication', color: 'text-blue-800', bg: 'bg-blue-50 border-blue-200' },
  converted: { label: 'Active Patient', color: 'text-emerald-800', bg: 'bg-emerald-50 border-emerald-200' },
  completed: { label: 'Completed', color: 'text-emerald-800', bg: 'bg-emerald-50 border-emerald-200' },
  closed: { label: 'Closed / Inactive', color: 'text-slate-600', bg: 'bg-slate-100 border-slate-200' },
  archived: { label: 'Archived', color: 'text-slate-600', bg: 'bg-slate-100 border-slate-200' }
};

const PRIORITY_LABELS: Record<EnquiryPriority, { label: string; color: string }> = {
  urgent: { label: 'Urgent', color: 'bg-rose-100 text-rose-800 border-rose-200' },
  high: { label: 'High Priority', color: 'bg-amber-100 text-amber-800 border-amber-200' },
  medium: { label: 'Standard', color: 'bg-slate-100 text-slate-700 border-slate-200' },
  low: { label: 'Low', color: 'bg-slate-50 text-slate-500 border-slate-200' }
};

export const EnquiryDetailModal: React.FC<EnquiryDetailModalProps> = ({
  enquiry,
  isOpen,
  onClose,
  onUpdate
}) => {
  const [newNoteText, setNewNoteText] = useState('');
  const [noteAuthor, setNoteAuthor] = useState('Dr. Rajesh Sharma (Lead CPO)');
  const [noteType, setNoteType] = useState<'clinical' | 'followup' | 'system'>('clinical');
  const [isEditingAppointment, setIsEditingAppointment] = useState(false);
  const [apptDate, setApptDate] = useState('');
  const [apptTime, setApptTime] = useState('11:00 AM');
  const [budgetVal, setBudgetVal] = useState('');
  const [isSavingBudget, setIsSavingBudget] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const { containerRef } = useFocusTrap<HTMLDivElement>({
    isOpen,
    onClose,
    initialFocusRef: closeBtnRef,
    closeOnEscape: true,
    preventScroll: true,
    returnFocus: true
  });

  if (!isOpen || !enquiry) return null;

  const handleStatusChange = (newStatus: EnquiryStatus) => {
    enquiryStore.updateEnquiry(enquiry.id, { 
      status: newStatus,
      lastContactedAt: newStatus === 'contacted' ? new Date().toISOString() : enquiry.lastContactedAt
    });
    enquiryStore.addNote(
      enquiry.id,
      `Status updated to "${STATUS_LABELS[newStatus].label}"`,
      'Staff Portal',
      'system'
    );
    onUpdate();
  };

  const handlePriorityChange = (newPriority: EnquiryPriority) => {
    enquiryStore.updateEnquiry(enquiry.id, { priority: newPriority });
    onUpdate();
  };

  const handleClinicianChange = (clinician: string) => {
    enquiryStore.updateEnquiry(enquiry.id, { assignedClinician: clinician });
    enquiryStore.addNote(
      enquiry.id,
      `Case assigned to ${clinician}`,
      'Staff Portal',
      'system'
    );
    onUpdate();
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    enquiryStore.addNote(enquiry.id, newNoteText.trim(), noteAuthor, noteType);
    setNewNoteText('');
    onUpdate();
  };

  const handleSaveAppointment = () => {
    if (!apptDate) return;
    enquiryStore.updateEnquiry(enquiry.id, {
      appointmentDate: apptDate,
      appointmentTime: apptTime,
      status: 'scheduled'
    });
    enquiryStore.addNote(
      enquiry.id,
      `Consultation scheduled for ${apptDate} at ${apptTime}`,
      noteAuthor,
      'followup'
    );
    setIsEditingAppointment(false);
    onUpdate();
  };

  const handleSaveBudget = () => {
    enquiryStore.updateEnquiry(enquiry.id, { estimatedBudget: budgetVal });
    setIsSavingBudget(false);
    onUpdate();
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete enquiry ${enquiry.id} for ${enquiry.patientName}?`)) {
      enquiryStore.deleteEnquiry(enquiry.id);
      onUpdate();
      onClose();
    }
  };

  const handlePrintSlip = () => {
    window.print();
  };

  const getWhatsAppLink = () => {
    const cleanPhone = enquiry.phone.replace(/[^0-9]/g, '');
    const phoneWithCode = cleanPhone.startsWith('91') ? cleanPhone : `91${cleanPhone}`;
    const text = `Hello ${enquiry.patientName}, Greetings from Precision Prosthetics & Orthotics (Gaur City Centre, Greater Noida West). We have received your inquiry [Ref #${enquiry.id}] regarding ${enquiry.discipline}. When would be a convenient time for an initial clinical discussion or appointment?`;
    return `https://wa.me/${phoneWithCode}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={containerRef}
        className="relative bg-white rounded-xl shadow-2xl max-w-4xl w-full border border-slate-200/80 overflow-hidden my-auto max-h-[92vh] flex flex-col focus:outline-none"
        tabIndex={-1}
      >
        {/* Modal Top Header */}
        <div className="bg-[#081b2a] text-white px-6 py-5 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center space-x-3">
            <span className="font-mono text-xs font-bold bg-[#315c73] text-white px-2.5 py-1 rounded">
              {enquiry.id}
            </span>
            <div>
              <h3 id="enquiry-detail-title" className="text-xl font-editorial font-medium text-white tracking-tight flex items-center gap-2">
                <span>{enquiry.patientName}</span>
                {enquiry.isStarred && <Star className="w-4 h-4 fill-amber-400 text-amber-400" />}
              </h3>
              <p className="text-xs text-slate-300">
                Logged {new Date(enquiry.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })} • Via {enquiry.source.replace('_', ' ').toUpperCase()}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrintSlip}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors title='Print Clinical Sheet'"
              title="Print Patient Intake Sheet"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              ref={closeBtnRef}
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close enquiry detail modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="bg-[#faf9f6] border-b border-slate-200 px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex flex-wrap items-center gap-3">
            {/* Status Dropdown */}
            <div className="flex items-center space-x-1.5">
              <span className="font-semibold text-slate-600">Status:</span>
              <select
                value={enquiry.status}
                onChange={(e) => handleStatusChange(e.target.value as EnquiryStatus)}
                className={`font-semibold px-2.5 py-1 rounded-md border text-xs bg-white focus:outline-none ${STATUS_LABELS[enquiry.status].color} ${STATUS_LABELS[enquiry.status].bg}`}
              >
                <option value="new">New / Action Required</option>
                <option value="reviewing">In Screening</option>
                <option value="contacted">Contacted</option>
                <option value="scheduled">Appointment Scheduled</option>
                <option value="evaluated">Evaluated & Sized</option>
                <option value="fabricating">In Fabrication</option>
                <option value="completed">Completed / Fitted</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            {/* Priority Dropdown */}
            <div className="flex items-center space-x-1.5">
              <span className="font-semibold text-slate-600">Priority:</span>
              <select
                value={enquiry.priority}
                onChange={(e) => handlePriorityChange(e.target.value as EnquiryPriority)}
                className="font-medium px-2 py-1 rounded-md border border-slate-200 text-xs bg-white focus:outline-none"
              >
                <option value="urgent">🔴 Urgent</option>
                <option value="high">🟡 High</option>
                <option value="medium">Standard</option>
                <option value="low">Low</option>
              </select>
            </div>

            {/* Assigned Clinician */}
            <div className="flex items-center space-x-1.5">
              <span className="font-semibold text-slate-600">Assigned:</span>
              <select
                value={enquiry.assignedClinician}
                onChange={(e) => handleClinicianChange(e.target.value)}
                className="font-medium px-2.5 py-1 rounded-md border border-slate-200 text-xs bg-white focus:outline-none"
              >
                {CLINICIAN_LIST.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Direct Communication Buttons */}
          <div className="flex items-center gap-2">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-3 py-1.5 rounded-md text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
              <span>WhatsApp Patient</span>
            </a>
            <a
              href={`tel:${enquiry.phone.replace(/[^0-9+]/g, '')}`}
              className="inline-flex items-center px-3 py-1.5 rounded-md text-xs font-semibold text-white bg-[#081b2a] hover:bg-[#0b2235] transition-colors shadow-xs"
            >
              <Phone className="w-3.5 h-3.5 mr-1.5 text-sky-400" />
              <span>Call Direct</span>
            </a>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 bg-[#fcfcfb] flex-1">
          
          {/* Patient Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Contact Card */}
            <div className="bg-white p-4 rounded-lg border border-slate-200/80 space-y-2.5">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center">
                <User className="w-3.5 h-3.5 mr-1 text-[#315c73]" />
                Patient Information
              </h4>
              <div className="space-y-1.5 text-xs text-slate-700">
                <p className="font-semibold text-sm text-[#081b2a]">{enquiry.patientName}</p>
                <div className="flex items-center space-x-2 text-slate-600">
                  <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <a href={`tel:${enquiry.phone}`} className="text-[#315c73] hover:underline font-mono">
                    {enquiry.phone}
                  </a>
                </div>
                {enquiry.email && (
                  <div className="flex items-center space-x-2 text-slate-600">
                    <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <a href={`mailto:${enquiry.email}`} className="text-slate-600 hover:underline truncate">
                      {enquiry.email}
                    </a>
                  </div>
                )}
                <div className="flex items-start space-x-2 text-slate-600">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                  <span>{enquiry.city}</span>
                </div>
                <div className="pt-1 text-[11px] text-slate-500">
                  Preferred Contact: <strong className="text-slate-800">{enquiry.preferredContact}</strong>
                </div>
              </div>
            </div>

            {/* Clinical Requirement Card */}
            <div className="bg-white p-4 rounded-lg border border-slate-200/80 space-y-2.5">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center">
                <Activity className="w-3.5 h-3.5 mr-1 text-[#315c73]" />
                Clinical Discipline
              </h4>
              <div className="space-y-1.5 text-xs text-slate-700">
                <div className="font-semibold text-[#081b2a] leading-tight">
                  {enquiry.discipline}
                </div>
                {enquiry.subCategory && (
                  <div className="text-[11px] text-slate-600 bg-slate-50 px-2 py-1 rounded border border-slate-100">
                    Specification: <strong className="text-slate-800">{enquiry.subCategory}</strong>
                  </div>
                )}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-slate-500">Mobility Rating:</span>
                  <span className="font-semibold px-2 py-0.5 rounded bg-slate-100 text-[#081b2a]">
                    {enquiry.kLevelEstimate || 'Pending Assessment'}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-slate-500">Source:</span>
                  <span className="text-slate-700 uppercase text-[10px] font-bold">
                    {enquiry.source.replace('_', ' ')}
                  </span>
                </div>
              </div>
            </div>

            {/* Appointment & Budget Card */}
            <div className="bg-white p-4 rounded-lg border border-slate-200/80 space-y-2.5">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center">
                <Calendar className="w-3.5 h-3.5 mr-1 text-[#315c73]" />
                Consultation Schedule
              </h4>
              
              {enquiry.appointmentDate ? (
                <div className="space-y-1 text-xs">
                  <div className="bg-purple-50 text-purple-900 border border-purple-200 p-2.5 rounded-md space-y-0.5">
                    <p className="font-bold flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1 text-purple-700" />
                      {enquiry.appointmentDate} at {enquiry.appointmentTime || '11:00 AM'}
                    </p>
                    <p className="text-[11px] text-purple-700">With {enquiry.assignedClinician}</p>
                  </div>
                  <button
                    onClick={() => {
                      setApptDate(enquiry.appointmentDate || '');
                      setApptTime(enquiry.appointmentTime || '11:00 AM');
                      setIsEditingAppointment(true);
                    }}
                    className="text-[11px] text-[#315c73] hover:underline pt-1"
                  >
                    Reschedule Appointment
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-xs text-slate-500">No in-person appointment set yet.</p>
                  {!isEditingAppointment ? (
                    <button
                      onClick={() => setIsEditingAppointment(true)}
                      className="w-full text-center px-3 py-1.5 rounded-md text-xs font-semibold bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors"
                    >
                      + Schedule Assessment Date
                    </button>
                  ) : null}
                </div>
              )}

              {isEditingAppointment && (
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500">Date</label>
                    <input
                      type="date"
                      value={apptDate}
                      onChange={(e) => setApptDate(e.target.value)}
                      className="w-full px-2 py-1 rounded border border-slate-300 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500">Time Slot</label>
                    <select
                      value={apptTime}
                      onChange={(e) => setApptTime(e.target.value)}
                      className="w-full px-2 py-1 rounded border border-slate-300 bg-white"
                    >
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:30 AM">11:30 AM</option>
                      <option value="01:00 PM">01:00 PM</option>
                      <option value="03:00 PM">03:00 PM</option>
                      <option value="04:30 PM">04:30 PM</option>
                      <option value="05:30 PM">05:30 PM</option>
                    </select>
                  </div>
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setIsEditingAppointment(false)}
                      className="px-2 py-1 rounded text-[11px] text-slate-600 bg-white border"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveAppointment}
                      className="px-3 py-1 rounded text-[11px] font-bold text-white bg-[#081b2a]"
                    >
                      Confirm Date
                    </button>
                  </div>
                </div>
              )}

              {/* Estimated Budget Guidance */}
              <div className="pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Estimated Quote:</span>
                  <span className="font-semibold text-slate-800 font-mono">
                    {enquiry.estimatedBudget || 'Not estimated'}
                  </span>
                </div>
                {!isSavingBudget ? (
                  <button
                    onClick={() => {
                      setBudgetVal(enquiry.estimatedBudget || '');
                      setIsSavingBudget(true);
                    }}
                    className="text-[10px] text-[#315c73] hover:underline"
                  >
                    Edit Budget Range
                  </button>
                ) : (
                  <div className="flex gap-1.5 mt-1.5">
                    <input
                      type="text"
                      placeholder="e.g. ₹80,000 - ₹1,20,000"
                      value={budgetVal}
                      onChange={(e) => setBudgetVal(e.target.value)}
                      className="text-xs px-2 py-1 border rounded w-full bg-white"
                    />
                    <button
                      onClick={handleSaveBudget}
                      className="px-2 py-1 rounded text-xs bg-[#081b2a] text-white font-bold"
                    >
                      Save
                    </button>
                  </div>
                )}
              </div>

            </div>

          </div>

          {/* Condition Notes and Patient Request */}
          <div className="bg-white p-4 sm:p-5 rounded-lg border border-slate-200/80 space-y-2">
            <h4 className="text-xs font-bold text-[#081b2a] uppercase tracking-wider flex items-center">
              <Stethoscope className="w-4 h-4 mr-1.5 text-[#315c73]" />
              Patient Condition & Clinical Requirements
            </h4>
            <div className="p-3 bg-[#faf9f6] rounded-md border border-slate-200/60 text-xs sm:text-sm text-slate-700 leading-relaxed font-sans">
              {enquiry.conditionNotes ? (
                enquiry.conditionNotes
              ) : (
                <span className="italic text-slate-400">No condition notes entered by patient. Initial clinical evaluation required during intake visit.</span>
              )}
            </div>
          </div>

          {/* Clinical Activity Log & Notes Timeline */}
          <div className="bg-white p-4 sm:p-5 rounded-lg border border-slate-200/80 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h4 className="text-xs font-bold text-[#081b2a] uppercase tracking-wider">
                  Clinical Timeline & Team Notes
                </h4>
                <p className="text-[11px] text-slate-400">Record calls, stump measurements, gait findings, or component selections</p>
              </div>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                {enquiry.notes?.length || 0} entries
              </span>
            </div>

            {/* Note input form */}
            <form onSubmit={handleAddNote} className="space-y-3 bg-slate-50/70 p-3 rounded-lg border border-slate-200/60">
              <textarea
                rows={2}
                placeholder="Add clinical observation, doctor's note, quote shared, or follow-up discussion..."
                value={newNoteText}
                onChange={(e) => setNewNoteText(e.target.value)}
                className="w-full text-xs sm:text-sm p-3 rounded-md border border-slate-300 bg-white focus:outline-none focus:border-[#315c73]"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-3 text-xs">
                  <div className="flex items-center space-x-1">
                    <span className="text-slate-500">Author:</span>
                    <select
                      value={noteAuthor}
                      onChange={(e) => setNoteAuthor(e.target.value)}
                      className="px-2 py-1 rounded border border-slate-200 bg-white text-xs"
                    >
                      {CLINICIAN_LIST.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center space-x-1">
                    <span className="text-slate-500">Category:</span>
                    <select
                      value={noteType}
                      onChange={(e) => setNoteType(e.target.value as any)}
                      className="px-2 py-1 rounded border border-slate-200 bg-white text-xs"
                    >
                      <option value="clinical">Clinical Note</option>
                      <option value="followup">Follow-up / Call</option>
                      <option value="system">System / Status</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!newNoteText.trim()}
                  className="inline-flex items-center px-4 py-1.5 rounded-md text-xs font-bold text-white bg-[#081b2a] hover:bg-[#0b2235] disabled:opacity-40 transition-colors shadow-xs"
                >
                  <Send className="w-3 h-3 mr-1.5" />
                  <span>Post Note</span>
                </button>
              </div>
            </form>

            {/* Note list */}
            <div className="space-y-3 pt-2">
              {enquiry.notes && enquiry.notes.length > 0 ? (
                enquiry.notes.map((note) => (
                  <div 
                    key={note.id} 
                    className={`p-3 rounded-lg border text-xs leading-relaxed space-y-1 ${
                      note.type === 'clinical' 
                        ? 'bg-blue-50/40 border-blue-100' 
                        : note.type === 'followup' 
                          ? 'bg-amber-50/40 border-amber-100' 
                          : 'bg-slate-50 border-slate-100 text-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="font-bold text-[#081b2a] flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${
                          note.type === 'clinical' ? 'bg-[#315c73]' : note.type === 'followup' ? 'bg-amber-500' : 'bg-slate-400'
                        }`} />
                        {note.author}
                      </span>
                      <span>
                        {new Date(note.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-slate-800 whitespace-pre-wrap">{note.text}</p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 italic text-center py-2">No notes logged yet.</p>
              )}
            </div>

          </div>

        </div>

        {/* Modal Bottom Footer */}
        <div className="bg-white px-6 py-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => {
                enquiryStore.toggleStar(enquiry.id);
                onUpdate();
              }}
              className="inline-flex items-center px-3 py-1.5 rounded-md text-xs font-medium border border-slate-200 text-slate-700 hover:bg-slate-50"
            >
              <Star className={`w-3.5 h-3.5 mr-1.5 ${enquiry.isStarred ? 'fill-amber-400 text-amber-400' : 'text-slate-400'}`} />
              <span>{enquiry.isStarred ? 'Starred Lead' : 'Star Lead'}</span>
            </button>
            <button
              onClick={handleDelete}
              className="inline-flex items-center px-3 py-1.5 rounded-md text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5 mr-1.5" />
              <span>Delete Record</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            Close Details
          </button>
        </div>

      </div>
    </div>
  );
};

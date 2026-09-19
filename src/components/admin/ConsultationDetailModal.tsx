import React, { useState } from 'react';
import { 
  X, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Clock, 
  FileText, 
  CheckCircle2, 
  Star, 
  Save, 
  MessageSquare,
  Activity,
  ShieldCheck,
  Trash2
} from 'lucide-react';
import { ConsultationEnquiry, ConsultationStatus } from '../../types';

interface ConsultationDetailModalProps {
  isOpen: boolean;
  enquiry: ConsultationEnquiry | null;
  onClose: () => void;
  onUpdateStatus: (id: string, status: ConsultationStatus) => void;
  onSaveNotes: (id: string, notes: string, assignedTo?: string) => void;
  onDelete: (id: string) => void;
}

export const ConsultationDetailModal: React.FC<ConsultationDetailModalProps> = ({
  isOpen,
  enquiry,
  onClose,
  onUpdateStatus,
  onSaveNotes,
  onDelete
}) => {
  const [status, setStatus] = useState<ConsultationStatus>(enquiry?.status || 'new');
  const [internalNotes, setInternalNotes] = useState<string>(enquiry?.internalNotes || '');
  const [assignedTo, setAssignedTo] = useState<string>(enquiry?.assignedTo || 'Dr. Rajesh Sharma');

  React.useEffect(() => {
    if (enquiry) {
      setStatus(enquiry.status);
      setInternalNotes(enquiry.internalNotes || '');
      setAssignedTo(enquiry.assignedTo || 'Dr. Rajesh Sharma');
    }
  }, [enquiry, isOpen]);

  if (!isOpen || !enquiry) return null;

  const handleSave = () => {
    onUpdateStatus(enquiry.id, status);
    onSaveNotes(enquiry.id, internalNotes, assignedTo);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl my-8 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
        role="dialog"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#081b2a] text-sky-400 flex items-center justify-center font-bold">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base font-bold text-slate-900">
                  {enquiry.patientName || enquiry.name}
                </h2>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  status === 'new' ? 'bg-amber-100 text-amber-800' :
                  status === 'contacted' ? 'bg-blue-100 text-blue-800' :
                  status === 'scheduled' ? 'bg-purple-100 text-purple-800' :
                  status === 'completed' ? 'bg-emerald-100 text-emerald-800' :
                  'bg-slate-100 text-slate-700'
                }`}>
                  {status}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Submitted on {new Date(enquiry.createdAt).toLocaleString()}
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

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* Patient Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs">
            <div className="flex items-center space-x-2.5">
              <Phone className="w-4 h-4 text-sky-600 flex-shrink-0" />
              <div>
                <span className="text-slate-400 block text-[10px]">Contact Phone</span>
                <a href={`tel:${enquiry.phone}`} className="font-semibold text-slate-900 hover:text-sky-600">
                  {enquiry.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-2.5">
              <Mail className="w-4 h-4 text-sky-600 flex-shrink-0" />
              <div>
                <span className="text-slate-400 block text-[10px]">Email Address</span>
                <a href={`mailto:${enquiry.email}`} className="font-semibold text-slate-900 hover:text-sky-600 truncate block">
                  {enquiry.email || 'Not provided'}
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-2.5">
              <Activity className="w-4 h-4 text-sky-600 flex-shrink-0" />
              <div>
                <span className="text-slate-400 block text-[10px]">Required Service</span>
                <span className="font-semibold text-slate-900">{enquiry.serviceType || 'Prosthetic Assessment'}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2.5">
              <MapPin className="w-4 h-4 text-sky-600 flex-shrink-0" />
              <div>
                <span className="text-slate-400 block text-[10px]">City / Location</span>
                <span className="font-semibold text-slate-900">{enquiry.city || 'Delhi NCR'}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2.5">
              <Calendar className="w-4 h-4 text-sky-600 flex-shrink-0" />
              <div>
                <span className="text-slate-400 block text-[10px]">Preferred Date</span>
                <span className="font-semibold text-slate-900">{enquiry.preferredDate || 'Earliest available'}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2.5">
              <Clock className="w-4 h-4 text-sky-600 flex-shrink-0" />
              <div>
                <span className="text-slate-400 block text-[10px]">Preferred Time</span>
                <span className="font-semibold text-slate-900">{enquiry.preferredTime || 'Morning'}</span>
              </div>
            </div>
          </div>

          {/* Patient Message / Clinical Condition */}
          <div>
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-sky-600" />
              <span>Patient Description & Notes</span>
            </h4>
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 leading-relaxed whitespace-pre-line">
              {enquiry.message || 'No additional message provided with this submission.'}
            </div>
          </div>

          {/* Internal Clinical Management */}
          <div className="p-4 bg-sky-50/50 border border-sky-100 rounded-xl space-y-4">
            <h4 className="text-xs font-bold text-sky-950 uppercase tracking-wider flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-sky-600" />
              <span>Internal Clinical Workflow & Notes</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  Enquiry Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as ConsultationStatus)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden bg-white"
                >
                  <option value="new">New (Needs Outreach)</option>
                  <option value="contacted">Contacted (In Discussion)</option>
                  <option value="scheduled">Scheduled (Appointment Booked)</option>
                  <option value="completed">Completed (Fitted / Delivered)</option>
                  <option value="cancelled">Cancelled / Inactive</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  Assigned Clinician
                </label>
                <input
                  type="text"
                  value={assignedTo}
                  onChange={(e) => setAssignedTo(e.target.value)}
                  placeholder="e.g. Dr. Rajesh Sharma"
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                Internal Assessment & Follow-up Notes
              </label>
              <textarea
                rows={3}
                value={internalNotes}
                onChange={(e) => setInternalNotes(e.target.value)}
                placeholder="Log phone calls, amputee level details, check socket dates, or prescription instructions..."
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden bg-white"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              if (confirm('Delete this consultation enquiry record?')) {
                onDelete(enquiry.id);
                onClose();
              }
            }}
            className="text-xs font-semibold text-rose-600 hover:text-rose-700 inline-flex items-center space-x-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete Lead</span>
          </button>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg shadow-sm transition-colors inline-flex items-center space-x-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Save & Update</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

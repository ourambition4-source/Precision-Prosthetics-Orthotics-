import React from 'react';
import { 
  Phone, 
  MessageCircle, 
  Calendar, 
  MapPin, 
  Clock, 
  Star, 
  ChevronRight,
  MoreVertical,
  Activity
} from 'lucide-react';
import { ClinicalEnquiry, EnquiryStatus } from '../../types';
import { enquiryStore } from '../../services/enquiryStore';

interface EnquiryKanbanViewProps {
  enquiries: ClinicalEnquiry[];
  onSelectEnquiry: (enquiry: ClinicalEnquiry) => void;
  onUpdate: () => void;
}

const COLUMNS: { id: EnquiryStatus; title: string; badgeColor: string; headerBg: string }[] = [
  { id: 'new', title: 'New / Triage', badgeColor: 'bg-amber-100 text-amber-900 border-amber-300', headerBg: 'border-t-4 border-amber-500' },
  { id: 'reviewing', title: 'In Screening', badgeColor: 'bg-sky-100 text-sky-900 border-sky-300', headerBg: 'border-t-4 border-sky-500' },
  { id: 'scheduled', title: 'Appt Scheduled', badgeColor: 'bg-purple-100 text-purple-900 border-purple-300', headerBg: 'border-t-4 border-purple-500' },
  { id: 'evaluated', title: 'Evaluation & Sizing', badgeColor: 'bg-teal-100 text-teal-900 border-teal-300', headerBg: 'border-t-4 border-teal-500' },
  { id: 'fabricating', title: 'In Fabrication', badgeColor: 'bg-blue-100 text-blue-900 border-blue-300', headerBg: 'border-t-4 border-blue-500' },
  { id: 'completed', title: 'Fitted & Delivered', badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300', headerBg: 'border-t-4 border-emerald-500' }
];

export const EnquiryKanbanView: React.FC<EnquiryKanbanViewProps> = ({
  enquiries,
  onSelectEnquiry,
  onUpdate
}) => {
  const handleQuickAdvance = (e: React.MouseEvent, enquiry: ClinicalEnquiry, nextStatus: EnquiryStatus) => {
    e.stopPropagation();
    enquiryStore.updateEnquiry(enquiry.id, { status: nextStatus });
    enquiryStore.addNote(enquiry.id, `Advanced status to ${nextStatus}`, 'Kanban Board', 'system');
    onUpdate();
  };

  const getNextStatus = (current: EnquiryStatus): EnquiryStatus | null => {
    const order: EnquiryStatus[] = ['new', 'reviewing', 'scheduled', 'evaluated', 'fabricating', 'completed'];
    const idx = order.indexOf(current);
    if (idx !== -1 && idx < order.length - 1) {
      return order[idx + 1];
    }
    return null;
  };

  return (
    <div className="overflow-x-auto pb-4 pt-2">
      <div className="flex gap-4 min-w-[1200px] items-start">
        {COLUMNS.map((col) => {
          const colItems = enquiries.filter((e) => e.status === col.id);
          return (
            <div
              key={col.id}
              className={`flex-1 bg-slate-100/90 rounded-xl p-3 shadow-xs border border-slate-200/80 flex flex-col max-h-[75vh] ${col.headerBg}`}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 mb-3 shrink-0">
                <div className="flex items-center space-x-2">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800">
                    {col.title}
                  </h4>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${col.badgeColor}`}>
                    {colItems.length}
                  </span>
                </div>
              </div>

              {/* Column Cards List */}
              <div className="space-y-2.5 overflow-y-auto flex-1 pr-1">
                {colItems.length === 0 ? (
                  <div className="py-8 text-center text-xs text-slate-400 italic">
                    No enquiries in this stage
                  </div>
                ) : (
                  colItems.map((item) => {
                    const nextStatus = getNextStatus(item.status);
                    return (
                      <div
                        key={item.id}
                        onClick={() => onSelectEnquiry(item)}
                        className="bg-white rounded-lg p-3.5 border border-slate-200 shadow-xs hover:shadow-md hover:border-[#315c73] transition-all cursor-pointer space-y-2.5 group"
                      >
                        {/* Card Header: ID & Priority */}
                        <div className="flex items-center justify-between text-[11px]">
                          <div className="flex items-center space-x-1.5">
                            <span className="font-mono font-bold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">
                              {item.id}
                            </span>
                            {item.isStarred && <Star className="w-3 h-3 fill-amber-400 text-amber-400" />}
                          </div>

                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                            item.priority === 'urgent' 
                              ? 'bg-rose-100 text-rose-800' 
                              : item.priority === 'high' 
                                ? 'bg-amber-100 text-amber-800' 
                                : 'bg-slate-100 text-slate-600'
                          }`}>
                            {item.priority}
                          </span>
                        </div>

                        {/* Patient Name */}
                        <div>
                          <h5 className="font-bold text-xs text-[#081b2a] group-hover:text-[#315c73] transition-colors leading-snug">
                            {item.patientName}
                          </h5>
                          <p className="text-[11px] text-slate-500 truncate flex items-center mt-0.5">
                            <MapPin className="w-3 h-3 mr-1 text-slate-400 shrink-0" />
                            {item.city}
                          </p>
                        </div>

                        {/* Discipline Tag */}
                        <div className="text-[11px] font-medium text-slate-700 bg-[#faf9f6] p-1.5 rounded border border-slate-100 line-clamp-2">
                          {item.subCategory || item.discipline}
                        </div>

                        {/* Appointment preview if present */}
                        {item.appointmentDate && (
                          <div className="text-[10px] text-purple-800 bg-purple-50 px-2 py-1 rounded border border-purple-200 flex items-center">
                            <Calendar className="w-3 h-3 mr-1 text-purple-600" />
                            <span>{item.appointmentDate} • {item.appointmentTime || '11:00 AM'}</span>
                          </div>
                        )}

                        {/* Card Footer */}
                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                          <span className="text-slate-400 text-[10px] truncate max-w-[120px]">
                            {item.assignedClinician.split(' ')[0]} {item.assignedClinician.split(' ')[1]}
                          </span>

                          {nextStatus && (
                            <button
                              onClick={(e) => handleQuickAdvance(e, item, nextStatus)}
                              className="inline-flex items-center text-[10px] font-bold text-sky-800 bg-sky-50 hover:bg-sky-100 px-2 py-0.5 rounded transition-colors"
                              title={`Move to next stage`}
                            >
                              <span>Advance</span>
                              <ChevronRight className="w-3 h-3 ml-0.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

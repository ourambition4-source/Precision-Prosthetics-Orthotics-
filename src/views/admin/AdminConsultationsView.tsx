import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Download, 
  Calendar, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Eye, 
  Trash2, 
  Filter,
  UserCheck
} from 'lucide-react';
import { ConsultationEnquiry, ConsultationStatus } from '../../types';

interface AdminConsultationsViewProps {
  enquiries: ConsultationEnquiry[];
  onSelectEnquiry: (enquiry: ConsultationEnquiry) => void;
  onUpdateStatus: (id: string, status: ConsultationStatus) => void;
  onDeleteEnquiry: (id: string) => void;
}

export const AdminConsultationsView: React.FC<AdminConsultationsViewProps> = ({
  enquiries,
  onSelectEnquiry,
  onUpdateStatus,
  onDeleteEnquiry
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ConsultationStatus>('all');

  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
      const matchesSearch = 
        (item.patientName || item.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.email || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.serviceType || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.city || '').toLowerCase().includes(searchQuery.toLowerCase());

      return matchesStatus && matchesSearch;
    });
  }, [enquiries, statusFilter, searchQuery]);

  const handleExportCsv = () => {
    const headers = ['ID', 'Date', 'Patient Name', 'Phone', 'Email', 'Service', 'City', 'Preferred Date', 'Status', 'Notes'];
    const rows = filteredEnquiries.map((e) => [
      e.id,
      new Date(e.createdAt).toLocaleDateString(),
      `"${e.patientName || e.name}"`,
      `"${e.phone}"`,
      `"${e.email || ''}"`,
      `"${e.serviceType || ''}"`,
      `"${e.city || ''}"`,
      `"${e.preferredDate || ''}"`,
      e.status,
      `"${(e.message || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `ppo_consultations_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex-1 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, phone, service, city..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-hidden shadow-xs"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-hidden shadow-xs text-slate-700 font-medium"
          >
            <option value="all">Status: All Leads ({enquiries.length})</option>
            <option value="new">Status: New</option>
            <option value="contacted">Status: Contacted</option>
            <option value="scheduled">Status: Scheduled</option>
            <option value="completed">Status: Completed</option>
            <option value="cancelled">Status: Cancelled</option>
          </select>
        </div>

        <button
          onClick={handleExportCsv}
          className="px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-xl text-xs font-semibold shadow-xs transition-colors inline-flex items-center justify-center space-x-1.5"
        >
          <Download className="w-4 h-4 text-slate-500" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Consultations Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-700 uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3.5">Patient Details</th>
                <th className="px-4 py-3.5">Service Requested</th>
                <th className="px-4 py-3.5">Location</th>
                <th className="px-4 py-3.5">Date Received</th>
                <th className="px-4 py-3.5">Workflow Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEnquiries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-slate-400">
                    <Calendar className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    <p className="text-xs font-semibold">No consultation enquiries found matching your filters.</p>
                  </td>
                </tr>
              ) : (
                filteredEnquiries.map((item) => (
                  <tr 
                    key={item.id} 
                    className="hover:bg-slate-50/70 transition-colors cursor-pointer"
                    onClick={() => onSelectEnquiry(item)}
                  >
                    {/* Patient */}
                    <td className="px-5 py-3.5">
                      <div className="font-bold text-slate-900">
                        {item.patientName || item.name}
                      </div>
                      <div className="text-[11px] text-slate-500 flex items-center space-x-2 mt-0.5">
                        <span className="font-mono text-slate-700 font-semibold">{item.phone}</span>
                        {item.email && (
                          <>
                            <span>•</span>
                            <span className="truncate max-w-[150px]">{item.email}</span>
                          </>
                        )}
                      </div>
                    </td>

                    {/* Service */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-sky-50 text-sky-800 border border-sky-100">
                        {item.serviceType || 'Clinical Consultation'}
                      </span>
                    </td>

                    {/* Location */}
                    <td className="px-4 py-3.5 whitespace-nowrap text-slate-700">
                      {item.city || 'Greater Noida'}
                    </td>

                    {/* Date */}
                    <td className="px-4 py-3.5 whitespace-nowrap text-slate-500 text-[11px]">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3.5 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                      <select
                        value={item.status}
                        onChange={(e) => onUpdateStatus(item.id, e.target.value as ConsultationStatus)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-colors ${
                          item.status === 'new' ? 'bg-amber-100 text-amber-800 border-amber-300' :
                          item.status === 'contacted' ? 'bg-blue-100 text-blue-800 border-blue-300' :
                          item.status === 'scheduled' ? 'bg-purple-100 text-purple-800 border-purple-300' :
                          item.status === 'completed' ? 'bg-emerald-100 text-emerald-800 border-emerald-300' :
                          'bg-slate-100 text-slate-700 border-slate-300'
                        }`}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="scheduled">Scheduled</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-3.5 whitespace-nowrap text-right space-x-1" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => onSelectEnquiry(item)}
                        className="p-1.5 text-slate-500 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors"
                        title="View Full Lead Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => {
                          if (confirm('Delete this consultation enquiry record?')) {
                            onDeleteEnquiry(item.id);
                          }
                        }}
                        className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Delete Lead"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

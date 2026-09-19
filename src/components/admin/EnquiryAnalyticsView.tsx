import React from 'react';
import { 
  TrendingUp, 
  Users, 
  Calendar, 
  CheckCircle, 
  Clock, 
  Activity, 
  PieChart, 
  MapPin,
  Sparkles
} from 'lucide-react';
import { ClinicalEnquiry } from '../../types';

interface EnquiryAnalyticsViewProps {
  enquiries: ClinicalEnquiry[];
}

export const EnquiryAnalyticsView: React.FC<EnquiryAnalyticsViewProps> = ({ enquiries }) => {
  const total = enquiries.length;
  const newCount = enquiries.filter((e) => e.status === 'new').length;
  const scheduledCount = enquiries.filter((e) => e.status === 'scheduled').length;
  const completedCount = enquiries.filter((e) => e.status === 'completed').length;
  const fabricatingCount = enquiries.filter((e) => e.status === 'fabricating').length;

  // Discipline breakdown
  const disciplineCounts: Record<string, number> = {};
  enquiries.forEach((e) => {
    let key = 'Other / General';
    if (e.discipline.includes('Prosthetics') && e.discipline.includes('Lower')) key = 'Lower-Limb Prosthetics';
    else if (e.discipline.includes('Upper')) key = 'Upper-Limb Prosthetics';
    else if (e.discipline.includes('Orthotics') || e.discipline.includes('AFO')) key = 'Lower-Limb Orthotics';
    else if (e.discipline.includes('Spinal') || e.discipline.includes('Scoliosis')) key = 'Spinal & Pediatric Bracing';
    else if (e.discipline.includes('Gait') || e.discipline.includes('Rehab')) key = 'Gait & Rehab Training';
    else if (e.discipline.includes('Second Opinion') || e.discipline.includes('Socket')) key = 'Socket & Alignment Review';

    disciplineCounts[key] = (disciplineCounts[key] || 0) + 1;
  });

  // Source breakdown
  const sourceCounts: Record<string, number> = {};
  enquiries.forEach((e) => {
    const s = e.source.replace('_', ' ').toUpperCase();
    sourceCounts[s] = (sourceCounts[s] || 0) + 1;
  });

  // City breakdown
  const cityCounts: Record<string, number> = {};
  enquiries.forEach((e) => {
    let c = e.city.split(',')[0].trim();
    cityCounts[c] = (cityCounts[c] || 0) + 1;
  });

  const conversionRate = total > 0 ? Math.round(((completedCount + fabricatingCount + scheduledCount) / total) * 100) : 0;

  return (
    <div className="space-y-6 pt-2">
      
      {/* KPI Highlight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total Enquiries</span>
            <Users className="w-4 h-4 text-[#315c73]" />
          </div>
          <p className="text-3xl font-editorial font-bold text-[#081b2a]">{total}</p>
          <p className="text-[11px] text-emerald-600 font-semibold flex items-center">
            <TrendingUp className="w-3 h-3 mr-1" />
            +18% from last month
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Clinical Conversion</span>
            <CheckCircle className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-3xl font-editorial font-bold text-emerald-700">{conversionRate}%</p>
          <p className="text-[11px] text-slate-500">
            {scheduledCount + fabricatingCount + completedCount} active in clinical pipeline
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Consultations Booked</span>
            <Calendar className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-3xl font-editorial font-bold text-purple-900">{scheduledCount}</p>
          <p className="text-[11px] text-purple-700">Scheduled with Lead CPO & Team</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Avg First Response</span>
            <Clock className="w-4 h-4 text-sky-600" />
          </div>
          <p className="text-3xl font-editorial font-bold text-sky-900">&lt; 45 min</p>
          <p className="text-[11px] text-slate-500">Fast clinical triage commitment</p>
        </div>
      </div>

      {/* Grid: Discipline + Channel Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Discipline Breakdown */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-[#081b2a] uppercase tracking-wider flex items-center justify-between">
            <span>Enquiries by Clinical Discipline</span>
            <Activity className="w-4 h-4 text-[#315c73]" />
          </h3>

          <div className="space-y-3 pt-2">
            {Object.entries(disciplineCounts).map(([name, count]) => {
              const percent = Math.round((count / total) * 100);
              return (
                <div key={name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                    <span>{name}</span>
                    <span className="font-bold text-[#081b2a]">{count} ({percent}%)</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#315c73] rounded-full transition-all duration-500"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Lead Source Breakdown */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-[#081b2a] uppercase tracking-wider flex items-center justify-between">
            <span>Inflow Channel Distribution</span>
            <PieChart className="w-4 h-4 text-[#315c73]" />
          </h3>

          <div className="space-y-3 pt-2">
            {Object.entries(sourceCounts).map(([name, count]) => {
              const percent = Math.round((count / total) * 100);
              return (
                <div key={name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                    <span>{name}</span>
                    <span className="font-bold text-[#081b2a]">{count} leads ({percent}%)</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Top Patient Geographies */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-[#081b2a] uppercase tracking-wider flex items-center justify-between">
          <span>Top Patient Geographic Locations (NCR Catchment)</span>
          <MapPin className="w-4 h-4 text-[#315c73]" />
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pt-2">
          {Object.entries(cityCounts).map(([city, count]) => (
            <div key={city} className="p-3 bg-[#faf9f6] rounded-lg border border-slate-200/80 text-xs">
              <span className="font-bold text-[#081b2a] block truncate">{city}</span>
              <span className="text-slate-500 text-[11px]">{count} patient enquiries</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

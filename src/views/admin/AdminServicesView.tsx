import React from 'react';
import { Activity, Edit3, CheckCircle2, HelpCircle, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { ServiceItem } from '../../types';

interface AdminServicesViewProps {
  services: ServiceItem[];
  onEditService: (service: ServiceItem) => void;
}

export const AdminServicesView: React.FC<AdminServicesViewProps> = ({
  services,
  onEditService
}) => {
  return (
    <div className="space-y-6">
      <div className="bg-sky-50/50 border border-sky-100 p-4 rounded-2xl flex items-start space-x-3 text-xs text-sky-950">
        <Activity className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
        <div>
          <h4 className="font-bold text-sky-900">Clinical Services Content Engine</h4>
          <p className="text-slate-600 mt-0.5 leading-relaxed">
            Manage public descriptions, clinical features, diagnostic check socket highlights, and patient FAQs for each core clinical discipline.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between hover:shadow-md transition-all"
          >
            <div>
              {/* Service Hero Image */}
              <div className="h-44 w-full relative overflow-hidden bg-slate-100">
                <img
                  src={service.heroImage}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-4">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/90 text-slate-900 backdrop-blur-xs">
                    {service.category.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Service Details */}
              <div className="p-5 space-y-3">
                <h3 className="text-base font-bold text-slate-900 leading-snug">
                  {service.title}
                </h3>
                
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {service.shortDescription}
                </p>

                {/* Features count & FAQ count */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{service.features?.length || 0} Core Features</span>
                  </span>

                  <span className="flex items-center space-x-1">
                    <HelpCircle className="w-3.5 h-3.5 text-sky-600" />
                    <span>{service.faqs?.length || 0} FAQs</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Edit Button */}
            <div className="p-4 bg-slate-50 border-t border-slate-100">
              <button
                onClick={() => onEditService(service)}
                className="w-full py-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 rounded-xl text-xs font-bold transition-colors inline-flex items-center justify-center space-x-2 shadow-xs"
              >
                <Edit3 className="w-3.5 h-3.5 text-sky-600" />
                <span>Edit Service Content</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

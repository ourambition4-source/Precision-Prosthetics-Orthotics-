import React, { useState } from 'react';
import { 
  Quote, 
  MessageSquareQuote, 
  Star, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  UserCheck, 
  Activity,
  HeartHandshake
} from 'lucide-react';
import { PATIENT_TESTIMONIALS, PatientTestimonial } from '../data/testimonialsData';

interface TestimonialSectionProps {
  onOpenConsultation?: () => void;
  title?: string;
  subtitle?: string;
  showFilters?: boolean;
}

export const TestimonialSection: React.FC<TestimonialSectionProps> = ({
  onOpenConsultation,
  title = "Real Patient Experiences & Clinical Outcomes",
  subtitle = "Evidence-based prosthetic and orthotic care measured by restored mobility, daily comfort, and patient independence across Delhi NCR.",
  showFilters = true
}) => {
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('all');
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredTestimonials = PATIENT_TESTIMONIALS.filter((item) => {
    if (selectedDiscipline === 'all') return true;
    return item.discipline.toLowerCase().includes(selectedDiscipline.toLowerCase());
  });

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? filteredTestimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === filteredTestimonials.length - 1 ? 0 : prev + 1));
  };

  const activeTestimonial = filteredTestimonials[activeIndex] || filteredTestimonials[0];

  return (
    <section id="patient-testimonials" className="py-20 lg:py-28 bg-[#faf9f6] border-b border-slate-200/70 relative overflow-hidden">
      
      {/* Background Decorative Testimonial Icon Watermark */}
      <div className="absolute right-4 top-8 -mr-12 opacity-[0.03] pointer-events-none select-none">
        <MessageSquareQuote className="w-96 h-96 text-[#081b2a]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Header with Testimonial Icon Pill */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            
            {/* Prominent Testimonial Icon Badge */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#081b2a]/5 border border-[#081b2a]/10 text-xs font-bold text-[#081b2a] uppercase tracking-wider">
              <Quote className="w-3.5 h-3.5 text-[#315c73] fill-[#315c73]/20" />
              <span>Verified Patient Testimonials</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#081b2a] tracking-tight leading-tight">
              {title}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              {subtitle}
            </p>
          </div>

          {/* Aggregate Rating Badge with Star Icons */}
          <div className="flex items-center space-x-3 bg-white px-4 py-3 rounded-xl border border-slate-200/90 shadow-xs shrink-0 self-start md:self-auto">
            <div className="p-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-600">
              <MessageSquareQuote className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
                <span className="text-xs font-bold text-slate-800 ml-1">4.9 / 5.0</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">Clinical Satisfaction & Fitting Accuracy</p>
            </div>
          </div>
        </div>

        {/* Discipline Filters */}
        {showFilters && (
          <div className="flex flex-wrap items-center gap-2 pt-2 text-xs border-b border-slate-200/60 pb-4">
            <span className="font-semibold text-slate-500 mr-2 flex items-center">
              <Activity className="w-3.5 h-3.5 mr-1 text-slate-400" />
              Filter by Area:
            </span>
            {[
              { id: 'all', label: 'All Testimonials' },
              { id: 'prosthetics', label: 'Prosthetics (Limb Loss)' },
              { id: 'orthotics', label: 'Orthotics (Bracing & AFO)' },
              { id: 'pediatric', label: 'Spinal & Pediatric' },
              { id: 'rehabilitation', label: 'Gait Training' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setSelectedDiscipline(tab.id);
                  setActiveIndex(0);
                }}
                className={`px-3 py-1.5 rounded-full font-semibold transition-colors ${
                  selectedDiscipline === tab.id
                    ? 'bg-[#081b2a] text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* Featured Large Hero Testimonial Card */}
        {activeTestimonial && (
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-10 relative overflow-hidden">
            
            {/* Top Row: Quote Icon & Stars & Verified Badge */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
              
              <div className="flex items-center space-x-3">
                {/* Large Testimonial Quote Icon Badge */}
                <div className="w-12 h-12 rounded-xl bg-[#081b2a] text-white flex items-center justify-center shadow-xs">
                  <Quote className="w-6 h-6 fill-white/20 text-white" />
                </div>

                <div>
                  <div className="flex items-center space-x-1.5">
                    {[...Array(activeTestimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="text-xs font-bold text-slate-700 ml-1">5.0 Verified Review</span>
                  </div>
                  <span className="text-[11px] font-medium text-slate-400">{activeTestimonial.date}</span>
                </div>
              </div>

              {/* Verified Clinical Outcome Tag with Icon */}
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Verified Fitting & Clinical Follow-up</span>
              </div>
            </div>

            {/* Testimonial Quote Body */}
            <div className="py-8 space-y-6">
              <blockquote className="text-lg sm:text-xl lg:text-2xl font-editorial font-normal text-[#081b2a] leading-relaxed italic">
                "{activeTestimonial.quote}"
              </blockquote>

              {/* Functional Outcome Callout */}
              <div className="bg-[#faf9f6] p-4 rounded-xl border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="space-y-1">
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px] block">
                    Clinical Milestone Achieved
                  </span>
                  <p className="font-semibold text-[#081b2a]">
                    {activeTestimonial.clinicalOutcome}
                  </p>
                </div>
                <div className="inline-flex items-center space-x-1 text-slate-700 bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-[11px] font-medium self-start sm:self-auto shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" />
                  <span>{activeTestimonial.recoveryMilestone}</span>
                </div>
              </div>
            </div>

            {/* Bottom Row: Patient Profile & Navigation Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-slate-100">
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 text-[#081b2a] font-bold text-xs flex items-center justify-center border border-slate-200">
                  {activeTestimonial.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h4 className="font-bold text-[#081b2a] text-sm flex items-center">
                    {activeTestimonial.name}
                    {activeTestimonial.age && <span className="text-slate-400 font-normal ml-1">({activeTestimonial.age} yrs)</span>}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {activeTestimonial.location} • <span className="font-medium text-[#315c73]">{activeTestimonial.deviceFitted}</span>
                  </p>
                </div>
              </div>

              {/* Carousel Controls */}
              <div className="flex items-center space-x-2 self-end sm:self-auto">
                <span className="text-xs text-slate-400 mr-2">
                  {activeIndex + 1} of {filteredTestimonials.length}
                </span>
                <button
                  onClick={handlePrev}
                  className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-colors shadow-2xs"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-colors shadow-2xs"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        )}

        {/* 3 Grid Mini-Cards for quick scanning */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {PATIENT_TESTIMONIALS.slice(0, 3).map((item, idx) => (
            <div 
              key={item.id}
              onClick={() => setActiveIndex(PATIENT_TESTIMONIALS.indexOf(item))}
              className={`p-6 rounded-xl border bg-white transition-all cursor-pointer relative group ${
                activeTestimonial?.id === item.id 
                  ? 'border-[#081b2a] ring-2 ring-[#081b2a]/10 shadow-xs' 
                  : 'border-slate-200/90 hover:border-slate-300 shadow-2xs'
              }`}
            >
              {/* Card Testimonial Icon */}
              <div className="flex items-center justify-between mb-3">
                <div className="p-1.5 rounded-md bg-slate-100 text-[#081b2a] group-hover:bg-[#081b2a] group-hover:text-white transition-colors">
                  <Quote className="w-3.5 h-3.5 fill-current" />
                </div>
                <div className="flex items-center space-x-0.5">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>

              <p className="text-xs text-slate-700 line-clamp-3 leading-relaxed mb-4 italic">
                "{item.quote}"
              </p>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
                <span className="font-bold text-[#081b2a]">{item.name}</span>
                <span className="text-slate-400">{item.discipline}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA to Book */}
        {onOpenConsultation && (
          <div className="pt-4 text-center">
            <p className="text-xs text-slate-500 mb-3">
              Experience the difference that scientific socket fit and dedicated gait rehabilitation make.
            </p>
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#081b2a] hover:bg-[#0b2235] transition-colors shadow-xs"
            >
              <HeartHandshake className="w-4 h-4 mr-2 text-sky-400" />
              <span>Schedule Your Clinical Evaluation</span>
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

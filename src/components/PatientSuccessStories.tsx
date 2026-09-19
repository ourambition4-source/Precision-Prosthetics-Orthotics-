import React, { useState } from 'react';
import { 
  Quote, 
  Star, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Calendar, 
  Activity, 
  UserCheck, 
  Clock, 
  TrendingUp, 
  Sparkles, 
  X, 
  HeartHandshake, 
  Layers, 
  Award,
  ChevronRight,
  Stethoscope
} from 'lucide-react';
import { PATIENT_SUCCESS_STORIES, PatientStory } from '../data/testimonialsData';

interface PatientSuccessStoriesProps {
  onOpenConsultation?: () => void;
  title?: string;
  subtitle?: string;
}

export const PatientSuccessStories: React.FC<PatientSuccessStoriesProps> = ({
  onOpenConsultation,
  title = "Patient Success Stories & Clinical Recoveries",
  subtitle = "Real patient journeys from initial mobility challenges to verified daily comfort, active ambulation, and restored independence across Delhi NCR."
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeStoryModal, setActiveStoryModal] = useState<PatientStory | null>(null);

  const categories = [
    { id: 'all', label: 'All Stories (6)' },
    { id: 'prosthetics', label: 'Prosthetics & Amputee Care' },
    { id: 'orthotics', label: 'Custom Bracing & AFOs' },
    { id: 'pediatric', label: 'Pediatric & Scoliosis' },
    { id: 'gait', label: 'Gait Lab Retraining' }
  ];

  const filteredStories = PATIENT_SUCCESS_STORIES.filter((story) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'prosthetics') return story.discipline === 'Prosthetics';
    if (selectedCategory === 'orthotics') return story.discipline === 'Orthotics';
    if (selectedCategory === 'pediatric') return story.discipline === 'Spinal & Pediatric';
    if (selectedCategory === 'gait') return story.discipline === 'Rehabilitation';
    return true;
  });

  return (
    <section 
      id="patient-success-stories" 
      className="py-20 lg:py-28 bg-[#faf9f6] border-b border-slate-200/80 relative overflow-hidden"
    >
      {/* Background Decorative Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#081b2a]/[0.02] rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header & Social Proof Trust Banner */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-4">
            
            {/* Pill Header with Testimonial Quote Icon */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#081b2a]/5 border border-[#081b2a]/10 text-xs font-bold text-[#081b2a] uppercase tracking-wider">
              <Quote className="w-3.5 h-3.5 text-[#315c73] fill-[#315c73]/20" />
              <span>Evidence-Based Social Proof</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#081b2a] tracking-tight leading-tight">
              {title}
            </h2>
            
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Social Proof Metric Highlights Ribbon */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs shrink-0 self-start lg:self-auto">
            <div className="p-2.5">
              <div className="flex items-center space-x-1 text-amber-500 mb-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <p className="text-lg font-editorial font-bold text-[#081b2a]">4.9 / 5.0</p>
              <p className="text-[11px] text-slate-500">Verified Patient Rating</p>
            </div>

            <div className="p-2.5 border-l border-slate-100">
              <div className="flex items-center text-sky-700 mb-0.5">
                <ShieldCheck className="w-4 h-4 mr-1" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Check Socket</span>
              </div>
              <p className="text-lg font-editorial font-bold text-[#081b2a]">100% Protocol</p>
              <p className="text-[11px] text-slate-500">Zero Guesswork Fitting</p>
            </div>

            <div className="p-2.5 border-l border-slate-100 col-span-2 sm:col-span-1">
              <div className="flex items-center text-emerald-700 mb-0.5">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Outcomes</span>
              </div>
              <p className="text-lg font-editorial font-bold text-[#081b2a]">1,450+</p>
              <p className="text-[11px] text-slate-500">Patients Mobile Again</p>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-b border-slate-200/70 pb-4">
          <span className="text-xs font-semibold text-slate-500 mr-2 flex items-center">
            <Activity className="w-3.5 h-3.5 mr-1 text-slate-400" />
            Filter by Discipline:
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#081b2a] text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Success Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStories.map((story) => (
            <div
              key={story.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group hover:border-slate-300"
            >
              {/* Card Header with Patient Photo, Name & Verified Badge */}
              <div className="p-6 space-y-5">
                
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center space-x-3.5">
                    {/* Patient Photo (with rounded styling and fallback) */}
                    <div className="relative shrink-0">
                      <img
                        src={story.photoUrl}
                        alt={story.name}
                        referrerPolicy="no-referrer"
                        className="w-14 h-14 rounded-full object-cover border-2 border-[#081b2a]/10 shadow-2xs group-hover:scale-105 transition-transform"
                        onError={(e) => {
                          // Fallback to initials if image fails to load
                          const target = e.currentTarget;
                          target.style.display = 'none';
                          if (target.nextElementSibling) {
                            (target.nextElementSibling as HTMLElement).style.display = 'flex';
                          }
                        }}
                      />
                      <div className="hidden w-14 h-14 rounded-full bg-slate-100 text-[#081b2a] font-bold text-sm items-center justify-center border-2 border-slate-200">
                        {story.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-0.5 shadow-xs" title="Verified Fitting">
                        <CheckCircle2 className="w-3.5 h-3.5 fill-emerald-500 text-white" />
                      </div>
                    </div>

                    {/* Patient Name & Location */}
                    <div>
                      <h3 className="font-bold text-[#081b2a] text-base leading-tight group-hover:text-[#315c73] transition-colors">
                        {story.name}
                        {story.age && <span className="text-slate-400 font-normal text-xs ml-1.5">({story.age} yrs)</span>}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {story.location}
                      </p>
                      <div className="flex items-center space-x-1 mt-1">
                        {[...Array(story.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                        ))}
                        <span className="text-[10px] font-bold text-slate-600 ml-1">5.0</span>
                      </div>
                    </div>
                  </div>

                  {/* Discipline Pill */}
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#faf9f6] text-[#315c73] border border-slate-200/80 shrink-0">
                    {story.discipline}
                  </span>
                </div>

                {/* Patient Quote with Distinctive Icon */}
                <div className="relative pl-3 border-l-2 border-[#315c73]/30">
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic line-clamp-4">
                    "{story.quote}"
                  </p>
                </div>

                {/* Recovery Outcome Summary Box */}
                <div className="bg-[#faf9f6] rounded-xl p-4 border border-slate-200/80 space-y-2.5">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    <span className="flex items-center text-slate-600">
                      <Award className="w-3.5 h-3.5 mr-1 text-amber-600" />
                      Recovery Outcome
                    </span>
                    <span className="text-slate-400">{story.timelineWeeks}</span>
                  </div>

                  <p className="text-xs font-semibold text-[#081b2a] leading-snug">
                    {story.clinicalOutcome}
                  </p>

                  <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
                    <span className="text-slate-500 text-[10px]">Milestone:</span>
                    <span className="font-semibold text-[#315c73] text-right truncate max-w-[200px]" title={story.recoveryMilestone}>
                      {story.recoveryMilestone}
                    </span>
                  </div>
                </div>

                {/* Device Fitted Tag */}
                <div className="text-[11px] text-slate-600">
                  <span className="font-bold text-slate-700">Device Fitted: </span>
                  <span className="text-slate-600 line-clamp-1">{story.deviceFitted}</span>
                </div>

              </div>

              {/* Card Footer: Click for Clinical Case Details */}
              <div className="px-6 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => setActiveStoryModal(story)}
                  className="inline-flex items-center text-xs font-bold text-[#081b2a] hover:text-[#315c73] transition-colors group/btn"
                >
                  <span>View Complete Case & Metrics</span>
                  <ChevronRight className="w-3.5 h-3.5 ml-1 text-slate-400 group-hover/btn:translate-x-0.5 group-hover/btn:text-[#315c73] transition-all" />
                </button>
                <span className="text-[10px] text-slate-400">{story.date}</span>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Booking Invitation CTA */}
        {onOpenConsultation && (
          <div className="bg-[#081b2a] rounded-2xl p-8 sm:p-10 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center space-x-1.5 text-sky-400 text-xs font-bold uppercase tracking-wider">
                <Stethoscope className="w-4 h-4" />
                <span>Begin Your Recovery Pathway</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-editorial font-medium text-white">
                Every successful recovery starts with an unhurried clinical evaluation.
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Consult with our certified prosthetists and orthotists at Gaur City Centre, Greater Noida West. Experience 3D precision scanning, test socket trials, and structured gait retraining.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                onClick={onOpenConsultation}
                id="success-stories-book-btn"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider text-[#081b2a] bg-white hover:bg-slate-100 transition-colors shadow-xs"
              >
                <HeartHandshake className="w-4 h-4 mr-2 text-sky-700" />
                <span>Book Free Clinical Assessment</span>
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Complete Clinical Case Study Modal */}
      {activeStoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto backdrop-blur-xs animate-in fade-in">
          <div 
            className="bg-white rounded-2xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#081b2a] text-white p-6 relative">
              <button
                onClick={() => setActiveStoryModal(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-4">
                <img
                  src={activeStoryModal.photoUrl}
                  alt={activeStoryModal.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-full object-cover border-2 border-white/30 shadow-md"
                />
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-xl font-bold font-editorial text-white">
                      {activeStoryModal.name}
                    </h3>
                    {activeStoryModal.age && (
                      <span className="text-xs text-slate-300">({activeStoryModal.age} years)</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {activeStoryModal.location} • <span className="text-sky-400 font-semibold">{activeStoryModal.discipline}</span>
                  </p>
                  <div className="inline-flex items-center space-x-1.5 mt-2 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-semibold border border-emerald-500/30">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Verified Patient Fitting • {activeStoryModal.timelineWeeks}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
              
              {/* Quote Block */}
              <div className="bg-[#faf9f6] p-5 rounded-xl border border-slate-200/90 relative">
                <Quote className="w-8 h-8 text-[#081b2a]/10 absolute right-4 top-4" />
                <p className="text-sm sm:text-base text-[#081b2a] font-editorial italic leading-relaxed">
                  "{activeStoryModal.quote}"
                </p>
              </div>

              {/* Initial Challenge vs Clinical Outcome */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-rose-50/60 border border-rose-100 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-800">
                    Initial Clinical Challenge
                  </span>
                  <p className="text-xs text-rose-950 font-medium leading-relaxed">
                    {activeStoryModal.initialChallenge}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-100 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                    Restored Functional Outcome
                  </span>
                  <p className="text-xs text-emerald-950 font-medium leading-relaxed">
                    {activeStoryModal.clinicalOutcome}
                  </p>
                </div>
              </div>

              {/* Quantitative Objective Recovery Metrics */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center">
                  <TrendingUp className="w-3.5 h-3.5 mr-1.5 text-sky-700" />
                  Objective Measured Metrics (Before vs. After)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeStoryModal.metrics.map((metric, i) => (
                    <div key={i} className="p-3 bg-white rounded-xl border border-slate-200 text-xs space-y-1 shadow-2xs">
                      <span className="text-[10px] text-slate-500 font-bold block">{metric.label}</span>
                      <div className="text-[11px] text-slate-400">Baseline: <span className="line-through">{metric.before}</span></div>
                      <div className="text-xs font-bold text-emerald-700">Outcome: {metric.after}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Device Fitted Description */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                <span className="font-bold text-slate-700 text-[10px] uppercase tracking-wider block">
                  Prescribed & Fabricated Solution:
                </span>
                <p className="text-slate-800 font-semibold">
                  {activeStoryModal.deviceFitted}
                </p>
              </div>

              {/* Full Case Narrative */}
              <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
                <span className="font-bold text-[#081b2a] text-xs block">Clinical Case Summary:</span>
                <p>{activeStoryModal.fullStory}</p>
              </div>

              {/* Clinician Note */}
              <div className="p-3.5 rounded-lg bg-sky-50/70 border border-sky-100 text-xs text-sky-950 space-y-1">
                <div className="flex items-center space-x-1.5 font-bold text-sky-900 text-[11px]">
                  <Stethoscope className="w-3.5 h-3.5 text-sky-700" />
                  <span>Certified Clinician Note</span>
                </div>
                <p className="text-[11px] text-sky-800 italic">
                  "{activeStoryModal.clinicianNote}"
                </p>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-6 bg-[#faf9f6] border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-slate-500">
                Fitting completed at Gaur City Centre, Greater Noida West
              </span>
              <div className="flex items-center space-x-2 w-full sm:w-auto">
                <button
                  onClick={() => setActiveStoryModal(null)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-200 transition-colors w-full sm:w-auto"
                >
                  Close
                </button>
                {onOpenConsultation && (
                  <button
                    onClick={() => {
                      setActiveStoryModal(null);
                      onOpenConsultation();
                    }}
                    className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-[#081b2a] hover:bg-[#0b2235] transition-colors w-full sm:w-auto shadow-xs"
                  >
                    Book Similar Evaluation
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};

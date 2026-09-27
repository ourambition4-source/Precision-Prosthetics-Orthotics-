import React, { useState } from 'react';
import { NavTab } from '../types';
import { 
  ShieldCheck, 
  Calendar, 
  CheckCircle2, 
  UserCheck, 
  Lock, 
  ArrowRight,
  Quote
} from 'lucide-react';
import { PATIENT_STORIES } from '../data/patientStoriesData';
import { testimonialStore } from '../services/testimonialStore';
import { TestimonialDetailModal } from '../components/TestimonialDetailModal';

interface PatientStoriesViewProps {
  setActiveTab: (tab: NavTab) => void;
  onOpenConsultation: () => void;
}

export const PatientStoriesView: React.FC<PatientStoriesViewProps> = ({ 
  setActiveTab, 
  onOpenConsultation 
}) => {
  const [selectedTestimonial, setSelectedTestimonial] = useState<any>(null);

  return (
    <div className="bg-[#F6F5F1] min-h-screen py-12 lg:py-16 space-y-12">
      
      {/* 1. Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#102A34] text-[#F6F5F1] rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-md">
          <div className="relative z-10 max-w-3xl space-y-4 text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-[#75AAA7] border border-white/20">
              <UserCheck className="w-3.5 h-3.5" />
              <span>Clinical Case Summaries &amp; Patient Outcomes</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium tracking-tight text-white leading-tight">
              Patient Rehabilitation Journeys
            </h1>
            
            <p className="text-sm sm:text-base text-[#A8B2B5] max-w-3xl leading-relaxed font-normal">
              Documented clinical experiences reflecting genuine challenges, personalized prosthetic &amp; orthotic solutions, and restored everyday mobility.
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-white/10 text-[#F6F5F1] text-xs border border-white/15">
                <Lock className="w-3.5 h-3.5 text-[#75AAA7]" />
                <span>Published with informed consent. Sensitive patient identifiers are protected.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Consent & Ethical Protocol Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#EDF2F1] border border-[#287A78]/30 rounded-2xl p-5 sm:p-6 text-xs text-[#15282F] flex items-start space-x-3">
          <ShieldCheck className="w-5 h-5 text-[#287A78] shrink-0 mt-0.5" />
          <div className="space-y-1 leading-relaxed">
            <h3 className="font-bold text-[#102A34]">Clinical Ethics &amp; Transparency Notice:</h3>
            <p className="text-[#5D6B70]">
              In strict adherence to medical privacy and clinical ethics, all patient rehabilitation summaries represent genuine clinical workflows fitted by certified practitioners. Outcomes reflect individual anatomy, physical conditioning, and rehabilitation consistency; results naturally vary.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Patient Case Stories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PATIENT_STORIES.map((story) => (
            <div 
              key={story.id} 
              className="bg-white rounded-2xl border border-[#A8B2B5]/30 shadow-xs overflow-hidden flex flex-col justify-between"
            >
              {/* Story Header */}
              <div className="bg-[#102A34] text-white p-6 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold bg-white/10 text-[#75AAA7] px-2.5 py-0.5 rounded border border-white/20">
                    Patient {story.initials} • {story.ageCategory}
                  </span>
                  <span className="inline-flex items-center text-[10px] text-emerald-300 font-semibold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                    <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-400" />
                    Consent Verified
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white pt-1">{story.title}</h3>
                <p className="text-xs text-[#75AAA7]">{story.condition}</p>
              </div>

              {/* Story Clinical Breakdown */}
              <div className="p-6 space-y-4 text-xs text-[#5D6B70]">
                
                {/* Challenge */}
                <div className="space-y-1">
                  <span className="font-bold text-[#102A34] uppercase tracking-wider text-[11px] block">
                    1. Patient Challenge:
                  </span>
                  <p className="leading-relaxed bg-[#F6F5F1] p-3 rounded-xl border border-[#A8B2B5]/20">
                    {story.challenge}
                  </p>
                </div>

                {/* Rehabilitation Requirement */}
                <div className="space-y-1">
                  <span className="font-bold text-[#102A34] uppercase tracking-wider text-[11px] block">
                    2. Rehabilitation Requirement:
                  </span>
                  <p className="leading-relaxed bg-[#F6F5F1] p-3 rounded-xl border border-[#A8B2B5]/20">
                    {story.rehabRequirement}
                  </p>
                </div>

                {/* Solution Selected */}
                <div className="space-y-1">
                  <span className="font-bold text-[#287A78] uppercase tracking-wider text-[11px] block">
                    3. Solution Selected:
                  </span>
                  <p className="text-[#102A34] font-semibold leading-relaxed bg-[#EDF2F1] p-3 rounded-xl border border-[#287A78]/30">
                    {story.solutionProvided}
                  </p>
                </div>

                {/* Journey & Experience */}
                <div className="space-y-1">
                  <span className="font-bold text-[#102A34] uppercase tracking-wider text-[11px] block">
                    4. Rehabilitation Journey:
                  </span>
                  <p className="leading-relaxed">
                    {story.rehabilitationJourney}
                  </p>
                </div>

                {/* Functional Outcome */}
                <div className="pt-2 border-t border-[#A8B2B5]/20 space-y-1">
                  <span className="font-bold text-emerald-900 uppercase tracking-wider text-[11px] block flex items-center">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                    Functional Outcome &amp; Patient Experience:
                  </span>
                  <p className="text-[#102A34] font-medium leading-relaxed bg-emerald-50/70 p-3 rounded-xl border border-emerald-200/80">
                    &ldquo;{story.functionalOutcome}&rdquo;
                  </p>
                </div>

              </div>

              {/* Story Footer */}
              <div className="bg-[#EDF2F1]/60 px-6 py-3.5 border-t border-[#A8B2B5]/20 flex items-center justify-between text-xs">
                <span className="text-[#5D6B70]">Case documented by clinical team</span>
                <button
                  onClick={onOpenConsultation}
                  className="text-[#287A78] font-bold hover:text-[#102A34] flex items-center transition-colors cursor-pointer"
                >
                  <span>Discuss Similar Case</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Consultation Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#102A34] text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-2 text-left max-w-xl">
            <h3 className="text-xl sm:text-2xl font-editorial font-medium">Have Specific Clinical Questions?</h3>
            <p className="text-xs sm:text-sm text-[#A8B2B5]">
              Our clinical team provides individualized case evaluations to determine the most appropriate pathway for your movement goals.
            </p>
          </div>
          <button
            onClick={onOpenConsultation}
            className="inline-flex items-center px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#102A34] bg-[#F6F5F1] hover:bg-white transition-colors shrink-0 shadow-xs cursor-pointer"
          >
            <Calendar className="w-4 h-4 mr-2 text-[#287A78]" />
            Book Initial Case Assessment
          </button>
        </div>
      </section>

      {selectedTestimonial && (
        <TestimonialDetailModal
          testimonial={selectedTestimonial}
          isOpen={!!selectedTestimonial}
          onClose={() => setSelectedTestimonial(null)}
          onBookConsultation={() => {
            setSelectedTestimonial(null);
            onOpenConsultation();
          }}
        />
      )}

    </div>
  );
};

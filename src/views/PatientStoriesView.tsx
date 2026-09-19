import React, { useState } from 'react';
import { NavTab } from '../types';
import { 
  ShieldCheck, 
  Heart, 
  Calendar, 
  CheckCircle2, 
  UserCheck, 
  Lock, 
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { PATIENT_STORIES } from '../data/patientStoriesData';

interface PatientStoriesViewProps {
  setActiveTab: (tab: NavTab) => void;
  onOpenConsultation: () => void;
}

export const PatientStoriesView: React.FC<PatientStoriesViewProps> = ({ 
  setActiveTab, 
  onOpenConsultation 
}) => {
  return (
    <div className="space-y-16 sm:space-y-20 pb-16">
      
      {/* 1. Header Banner */}
      <section className="bg-slate-900 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-left">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-sky-950 text-sky-300 border border-sky-800">
            <UserCheck className="w-3.5 h-3.5 text-sky-400" />
            <span>Clinical Case Summaries</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Patient Rehabilitation Journeys
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Documented clinical experiences reflecting patient challenges, personalized prosthetic & orthotic solutions, and restored functional independence.
          </p>

          <div className="pt-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-800/90 text-slate-300 text-xs border border-slate-700">
              <Lock className="w-3.5 h-3.5 text-sky-400" />
              <span>Published exclusively with written informed consent. Sensitive identifiers are anonymized.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Consent & Ethical Protocol Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sky-50 border border-sky-100 rounded-xl p-4 sm:p-5 text-xs text-sky-950 flex items-start space-x-3">
          <ShieldCheck className="w-5 h-5 text-sky-800 shrink-0 mt-0.5" />
          <div className="space-y-1 leading-relaxed">
            <h3 className="font-bold text-slate-900">Clinical Consent & Ethical Transparency Notice:</h3>
            <p>
              In strict adherence to medical privacy and ethics regulations, all patient rehabilitation stories presented below represent genuine clinical cases published with patient permission. Outcomes reflect individual anatomy, physical conditioning, and rehabilitation adherence; individual results will naturally vary.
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
              className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between"
            >
              {/* Story Header */}
              <div className="bg-slate-900 text-white p-6 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold bg-sky-950 text-sky-300 px-2.5 py-0.5 rounded border border-sky-800">
                    Patient {story.initials} • {story.ageCategory}
                  </span>
                  <span className="inline-flex items-center text-[10px] text-emerald-300 font-semibold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                    <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-400" />
                    Consent Verified
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white pt-1">{story.title}</h3>
                <p className="text-xs text-sky-200">{story.condition}</p>
              </div>

              {/* Story Clinical Breakdown */}
              <div className="p-6 space-y-4 text-xs text-slate-700">
                
                {/* Challenge */}
                <div className="space-y-1">
                  <span className="font-bold text-slate-900 uppercase tracking-wider text-[11px] block">
                    1. Patient Challenge:
                  </span>
                  <p className="text-slate-600 leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    {story.challenge}
                  </p>
                </div>

                {/* Rehabilitation Requirement */}
                <div className="space-y-1">
                  <span className="font-bold text-slate-900 uppercase tracking-wider text-[11px] block">
                    2. Rehabilitation Requirement:
                  </span>
                  <p className="text-slate-600 leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    {story.rehabRequirement}
                  </p>
                </div>

                {/* Solution Selected */}
                <div className="space-y-1">
                  <span className="font-bold text-sky-950 uppercase tracking-wider text-[11px] block">
                    3. Solution Selected:
                  </span>
                  <p className="text-sky-900 font-semibold leading-relaxed bg-sky-50/70 p-2.5 rounded-lg border border-sky-100">
                    {story.solutionProvided}
                  </p>
                </div>

                {/* Journey & Experience */}
                <div className="space-y-1">
                  <span className="font-bold text-slate-900 uppercase tracking-wider text-[11px] block">
                    4. Rehabilitation Journey:
                  </span>
                  <p className="text-slate-600 leading-relaxed">
                    {story.rehabilitationJourney}
                  </p>
                </div>

                {/* Functional Outcome */}
                <div className="pt-2 border-t border-slate-100 space-y-1">
                  <span className="font-bold text-emerald-900 uppercase tracking-wider text-[11px] block flex items-center">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                    Functional Outcome & Patient Experience:
                  </span>
                  <p className="text-slate-800 font-medium leading-relaxed bg-emerald-50/50 p-3 rounded-lg border border-emerald-100">
                    "{story.functionalOutcome}"
                  </p>
                </div>

              </div>

              {/* Story Footer */}
              <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">Case documented by CPO team</span>
                <button
                  onClick={onOpenConsultation}
                  className="text-sky-800 font-bold hover:text-sky-950 flex items-center"
                >
                  Discuss Similar Case
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Consultation Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sky-900 text-white rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-left">
            <h3 className="text-xl sm:text-2xl font-bold">Have Specific Clinical Questions?</h3>
            <p className="text-xs sm:text-sm text-sky-100 max-w-xl">
              Our clinical team provides individualized case evaluations to determine the most appropriate pathway for your needs.
            </p>
          </div>
          <button
            onClick={onOpenConsultation}
            className="inline-flex items-center px-6 py-3 rounded-xl text-xs font-bold text-sky-950 bg-white hover:bg-slate-100 transition-colors shrink-0 shadow-sm"
          >
            <Calendar className="w-4 h-4 mr-2 text-sky-900" />
            Book Initial Case Assessment
          </button>
        </div>
      </section>

    </div>
  );
};

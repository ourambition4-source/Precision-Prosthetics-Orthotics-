import React from 'react';
import { NavTab, FAQItem } from '../types';
import { 
  Calendar, 
  ArrowRight
} from 'lucide-react';
import { ConsultationCTA } from '../components/ConsultationCTA';
import { FAQAccordion } from '../components/FAQAccordion';

interface RehabilitationViewProps {
  setActiveTab: (tab: NavTab) => void;
  onOpenConsultation: () => void;
}

export const RehabilitationView: React.FC<RehabilitationViewProps> = ({
  setActiveTab,
  onOpenConsultation,
}) => {
  const rehabFAQs: FAQItem[] = [
    {
      question: 'Why is gait training necessary after getting a prosthetic leg?',
      answer: 'Walking with a prosthesis requires learning new muscle recruitment patterns, weight-shifting balance, and timing for knee flexion and heel-strike. Gait training prevents compensatory habits (such as hip hiking or circumduction) that can lead to chronic back and hip pain.',
      category: 'rehabilitation'
    },
    {
      question: 'How long does the rehabilitation phase usually take?',
      answer: 'Initial gait training and device adaptation typically span 2 to 6 weeks, depending on residual limb condition, overall physical fitness, and prior mobility level. We design individual sessions progressing from parallel bars to independent community walking.',
      category: 'rehabilitation'
    },
    {
      question: 'What exercises help prepare for a prosthetic fitting?',
      answer: 'Pre-fitting exercises focus on hip and knee extension stretching (to prevent flexion contractures), core strengthening, residual limb desensitization, and upper-body strengthening with crutches or parallel bars.',
      category: 'rehabilitation'
    },
    {
      question: 'How often should I return for follow-up reviews?',
      answer: 'We schedule checkups at 2 weeks, 1 month, 3 months, 6 months, and annually thereafter. Follow-ups allow us to inspect socket fit against limb volume shrinkage, evaluate alignment, and replace worn bushings, foot shells, or suspension sleeves.',
      category: 'rehabilitation'
    }
  ];

  return (
    <div className="w-full bg-[#faf9f6]">
      
      {/* 1. HERO */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block">
              Gait Rehabilitation & Clinical Coaching
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-editorial font-medium text-[#081b2a] tracking-tight leading-tight">
              Rehabilitation <br />
              <span className="italic text-[#315c73]">beyond the device.</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed font-normal pt-2">
              Providing a prosthesis or orthosis is only the first step. Guided training, biomechanical gait adaptation, and ongoing clinical care ensure safe, confident mobility in everyday life.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#081b2a] hover:bg-[#0b2235] transition-colors shadow-xs group"
              >
                <span>Book Rehabilitation Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 ml-2 arrow-shift text-slate-300" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. REHABILITATION CORE MODULES */}
      <section className="py-24 lg:py-32 bg-[#faf9f6] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Structured Pathway
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#081b2a] leading-tight">
              A comprehensive clinical recovery pathway
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Our clinicians coach patients through progressive milestones from initial weight acceptance to navigating stairs, ramps, and uneven outdoor terrain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            
            <div className="space-y-3 border-t border-slate-200/80 pt-6">
              <span className="text-2xl font-editorial font-light text-slate-400 block">01</span>
              <h3 className="text-lg font-bold text-[#081b2a]">Initial Clinical Assessment</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Evaluating residual limb shape, joint range of motion, muscle strength, pelvic tilt, and balance to establish baseline recovery metrics.
              </p>
            </div>

            <div className="space-y-3 border-t border-slate-200/80 pt-6">
              <span className="text-2xl font-editorial font-light text-slate-400 block">02</span>
              <h3 className="text-lg font-bold text-[#081b2a]">Parallel Bar Gait Training</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Structured weight-shifting drills, equal step length development, stance-phase stabilization, and controlled heel-strike to toe-off roll.
              </p>
            </div>

            <div className="space-y-3 border-t border-slate-200/80 pt-6">
              <span className="text-2xl font-editorial font-light text-slate-400 block">03</span>
              <h3 className="text-lg font-bold text-[#081b2a]">Donning & Doffing Education</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Mastering independent silicone liner application without air pockets, pin-lock engagement, suspension sleeve sealing, and sock adjustment.
              </p>
            </div>

            <div className="space-y-3 border-t border-slate-200/80 pt-6">
              <span className="text-2xl font-editorial font-light text-slate-400 block">04</span>
              <h3 className="text-lg font-bold text-[#081b2a]">Balance & Terrain Navigation</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Transitioning beyond flat floors: coaching on ramp ascent/descent, curb navigation, stepping over obstacles, and stair climbing techniques.
              </p>
            </div>

            <div className="space-y-3 border-t border-slate-200/80 pt-6">
              <span className="text-2xl font-editorial font-light text-slate-400 block">05</span>
              <h3 className="text-lg font-bold text-[#081b2a]">Skin & Volume Management</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Training patients to recognize early friction hotspots, maintain residual limb hygiene, manage daily volume swelling, and avoid skin breakdown.
              </p>
            </div>

            <div className="space-y-3 border-t border-slate-200/80 pt-6">
              <span className="text-2xl font-editorial font-light text-slate-400 block">06</span>
              <h3 className="text-lg font-bold text-[#081b2a]">Long-Term Follow-Up</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Scheduled reviews at 2 weeks, 1 month, 3 months, 6 months, and annually to realign components, evaluate wear, and replace consumable parts.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. REHABILITATION FAQ */}
      <section className="py-24 lg:py-32 bg-white border-b border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Rehabilitation Guidance
            </span>
            <h2 className="text-3xl sm:text-4xl font-editorial font-medium text-[#081b2a]">
              Frequently asked questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Clinical insights on recovery duration, gait exercises, and follow-up schedules.
            </p>
          </div>

          <div className="bg-[#faf9f6] p-6 sm:p-10 rounded-lg border border-slate-200/80">
            <FAQAccordion items={rehabFAQs} />
          </div>

        </div>
      </section>

      {/* 4. CONSULTATION CTA */}
      <ConsultationCTA
        onOpenConsultation={onOpenConsultation}
        setActiveTab={setActiveTab}
        title="Start your rehabilitation journey."
        subtitle="Speak with our team to schedule an in-person gait evaluation and personalized rehabilitation training plan."
      />

    </div>
  );
};

import React from 'react';
import { NavTab, FAQItem } from '../types';
import { ArrowRight, Activity } from 'lucide-react';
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
    <div className="w-full bg-[#F6F5F1]">
      
      {/* 1. HERO */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78] block">
              Gait Rehabilitation &amp; Clinical Coaching
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-editorial font-medium text-[#102A34] tracking-tight leading-tight">
              Rehabilitation <br />
              <span className="italic text-[#287A78]">beyond the device.</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-[#5D6B70] leading-relaxed font-normal pt-2">
              Providing a prosthesis or orthosis is only the first step. Guided training, biomechanical gait adaptation, and ongoing clinical care ensure safe, confident mobility in everyday life.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenConsultation}
                id="rehab-hero-consult-btn"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider text-[#F6F5F1] bg-[#102A34] hover:bg-[#15282F] transition-colors shadow-xs group"
              >
                <span>Book Rehabilitation Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 ml-2 transition-transform group-hover:translate-x-1 text-[#75AAA7]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. REHABILITATION CORE MODULES */}
      <section className="py-20 lg:py-28 bg-[#F6F5F1] border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78]">
              Structured Pathway
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#102A34] leading-tight">
              A comprehensive clinical recovery pathway
            </h2>
            <p className="text-sm sm:text-base text-[#5D6B70] leading-relaxed">
              Our clinicians coach patients through progressive milestones from initial weight acceptance to navigating stairs, ramps, and uneven outdoor terrain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#A8B2B5]/30 space-y-3 shadow-xs">
              <span className="text-2xl font-editorial font-light text-[#287A78] block">01</span>
              <h3 className="text-base font-bold text-[#102A34]">Initial Clinical Assessment</h3>
              <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                Evaluating residual limb shape, joint range of motion, muscle strength, pelvic tilt, and balance to establish baseline recovery metrics.
              </p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#A8B2B5]/30 space-y-3 shadow-xs">
              <span className="text-2xl font-editorial font-light text-[#287A78] block">02</span>
              <h3 className="text-base font-bold text-[#102A34]">Parallel Bar Gait Training</h3>
              <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                Structured weight-shifting drills, equal step length development, stance-phase stabilization, and controlled heel-strike to toe-off roll.
              </p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#A8B2B5]/30 space-y-3 shadow-xs">
              <span className="text-2xl font-editorial font-light text-[#287A78] block">03</span>
              <h3 className="text-base font-bold text-[#102A34]">Donning &amp; Doffing Education</h3>
              <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                Mastering independent silicone liner application without air pockets, pin-lock engagement, suspension sleeve sealing, and sock adjustment.
              </p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#A8B2B5]/30 space-y-3 shadow-xs">
              <span className="text-2xl font-editorial font-light text-[#287A78] block">04</span>
              <h3 className="text-base font-bold text-[#102A34]">Balance &amp; Terrain Navigation</h3>
              <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                Transitioning beyond flat floors: coaching on ramp ascent/descent, curb navigation, stepping over obstacles, and stair climbing techniques.
              </p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#A8B2B5]/30 space-y-3 shadow-xs">
              <span className="text-2xl font-editorial font-light text-[#287A78] block">05</span>
              <h3 className="text-base font-bold text-[#102A34]">Skin &amp; Volume Management</h3>
              <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                Training patients to recognize early friction hotspots, maintain residual limb hygiene, manage daily volume swelling, and avoid skin breakdown.
              </p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#A8B2B5]/30 space-y-3 shadow-xs">
              <span className="text-2xl font-editorial font-light text-[#287A78] block">06</span>
              <h3 className="text-base font-bold text-[#102A34]">Long-Term Follow-Up</h3>
              <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                Scheduled reviews at 2 weeks, 1 month, 3 months, 6 months, and annually to realign components, evaluate wear, and replace consumable parts.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. REHABILITATION FAQ */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#A8B2B5]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78]">
              Rehabilitation Guidance
            </span>
            <h2 className="text-3xl sm:text-4xl font-editorial font-medium text-[#102A34]">
              Frequently asked questions
            </h2>
            <p className="text-xs sm:text-sm text-[#5D6B70]">
              Clinical insights on recovery duration, gait exercises, and follow-up schedules.
            </p>
          </div>

          <div className="bg-[#F6F5F1] p-6 sm:p-10 rounded-2xl border border-[#A8B2B5]/30 shadow-xs">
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

import React from 'react';
import { NavTab, FAQItem } from '../types';
import { 
  ArrowRight, 
  FileText
} from 'lucide-react';
import { ConsultationCTA } from '../components/ConsultationCTA';
import { FAQAccordion } from '../components/FAQAccordion';
import { TestimonialSection } from '../components/TestimonialSection';

interface PatientJourneyViewProps {
  setActiveTab: (tab: NavTab) => void;
  onOpenConsultation: () => void;
  onOpenPreVisitGuide?: () => void;
}

export const PatientJourneyView: React.FC<PatientJourneyViewProps> = ({
  setActiveTab,
  onOpenConsultation,
  onOpenPreVisitGuide,
}) => {
  const journeyFAQs: FAQItem[] = [
    {
      question: 'How many appointments are typically needed from consultation to final fitting?',
      answer: 'Typically 4 to 6 clinic visits are required: 1) Initial clinical consultation & assessment, 2) Precise 3D scanning/casting, 3) Diagnostic check socket fitting & dynamic alignment trial, 4) Definitive device delivery, followed by 5–6) Structured gait training sessions and first scheduled follow-up review.',
      category: 'consultation'
    },
    {
      question: 'Can family members or caregivers accompany me during appointments?',
      answer: 'Yes, absolutely. We strongly encourage family members or caregivers to attend consultations, check socket trials, and training sessions so they can learn proper donning/doffing assistance, skin care, and home exercises.',
      category: 'consultation'
    },
    {
      question: 'What should I wear or bring to my first appointment?',
      answer: 'Wear loose, comfortable clothing (such as shorts or loose trousers for lower-limb evaluations, or a sleeveless shirt for upper-limb/spinal evaluations). Bring your hospital discharge summaries, operating surgeon’s notes, any prior X-rays/scans, and the shoes you wear most frequently.',
      category: 'consultation'
    },
    {
      question: 'What happens if the check socket feels tight or uncomfortable during the trial?',
      answer: 'That is the exact purpose of the diagnostic check socket. Because it is made of thermoformable transparent plastic, our prosthetists can immediately spot pressure blanching, apply heat modifications, or adjust relief zones on the spot until the socket feels comfortable and stable before final lamination.',
      category: 'consultation'
    }
  ];

  const steps = [
    {
      num: '01',
      title: 'Initial Consultation',
      whatHappens: 'A relaxed, thorough conversation where our certified clinicians review your medical history, operating surgeon’s notes, recovery timeline, daily routine, and personal mobility goals.',
      whatToExpect: 'Discussion of everyday activities, home environment, work requirements, and answering all questions for you and your family.',
      whyItMatters: 'Ensures clinical recommendations are built around your real-life needs rather than generic prescriptions.'
    },
    {
      num: '02',
      title: 'Biomechanical & Clinical Assessment',
      whatHappens: 'Detailed physical examination of the residual limb or affected joint, assessing skin condition, scar tissue, volume stability, joint range of motion, muscle power, and sound-side stability.',
      whatToExpect: 'Gentle physical assessment, palpation of bony prominences, and measurement of joint flexibility.',
      whyItMatters: 'Identifies critical anatomical landmarks and biomechanical challenges that dictate socket shape and component selection.'
    },
    {
      num: '03',
      title: 'Solution Planning & Component Selection',
      whatHappens: 'Selecting the exact prosthetic or orthotic design, suspension mechanism (pin-lock, suction, vacuum), and componentry (K-Level matched feet, knees, or joints).',
      whatToExpect: 'Clear explanation of recommended components, functional advantages, weight-bearing characteristics, and timeline.',
      whyItMatters: 'Ensures optimal synergy between device capability, user weight, durability, and lifestyle demands.'
    },
    {
      num: '04',
      title: 'Measurement & 3D Scanning / Casting',
      whatHappens: 'Capturing the exact 3D geometry of your limb using non-invasive digital surface scanners or precise anatomical plaster impression casting.',
      whatToExpect: 'A quick, comfortable measurement session taking approximately 30–45 minutes.',
      whyItMatters: 'Precision measurement is the foundation of total surface contact and even pressure distribution.'
    },
    {
      num: '05',
      title: 'Diagnostic Check Socket Fitting & Alignment',
      whatHappens: 'Fitting a transparent test socket. You stand and walk on parallel bars while the prosthetist visually evaluates skin contact and adjusts bench alignment angles.',
      whatToExpect: 'Walking under clinician supervision, feeling initial weight transfer, and providing feedback on pressure points.',
      whyItMatters: 'Prevents painful pressure hotspots before the final composite lamination is cured.'
    },
    {
      num: '06',
      title: 'Definitive Delivery & Rehabilitation Training',
      whatHappens: 'Handover of your final carbon-composite prosthesis or orthosis, combined with intensive parallel bar gait training and donning/doffing education.',
      whatToExpect: 'Practicing step symmetry, weight acceptance, liner hygiene, and sock management.',
      whyItMatters: 'Builds muscle memory, prevents bad walking habits, and builds real-world confidence.'
    },
    {
      num: '07',
      title: 'Long-Term Follow-Up & Review',
      whatHappens: 'Scheduled review appointments at 2 weeks, 1 month, 3 months, 6 months, and annually to inspect socket fit, volume changes, and component wear.',
      whatToExpect: 'Quick checks to verify alignment, adjust socks, or replace consumable wear parts.',
      whyItMatters: 'Guarantees your device continues to fit comfortably and perform safely as your limb matures over years of use.'
    }
  ];

  return (
    <div className="w-full bg-[#F6F5F1]">
      
      {/* 1. HERO */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78] block">
              Clinical Process &amp; Pathway
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-editorial font-medium text-[#102A34] tracking-tight leading-tight">
              The patient journey. <br />
              <span className="italic text-[#287A78]">Step by measured step.</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-[#5D6B70] leading-relaxed font-normal pt-2">
              A structured 7-stage rehabilitation pathway designed to make every step transparent, supportive, and grounded in clinical precision.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenConsultation}
                id="journey-hero-consult-btn"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider text-[#F6F5F1] bg-[#102A34] hover:bg-[#15282F] transition-colors shadow-xs group"
              >
                <span>Book Initial Assessment</span>
                <ArrowRight className="w-3.5 h-3.5 ml-2 transition-transform group-hover:translate-x-1 text-[#75AAA7]" aria-hidden="true" />
              </button>

              {onOpenPreVisitGuide && (
                <button
                  onClick={onOpenPreVisitGuide}
                  className="inline-flex items-center px-5 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider text-[#102A34] bg-[#EDF2F1] hover:bg-[#A8B2B5]/30 border border-[#A8B2B5]/30 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 mr-2 text-[#287A78]" />
                  <span>Pre-Visit Preparation Checklist</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. 7-STAGE PROGRESSION */}
      <section className="py-20 lg:py-28 bg-[#F6F5F1] border-b border-[#A8B2B5]/25">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="divide-y divide-[#A8B2B5]/30">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="py-10 space-y-6 first:pt-0 last:pb-0"
              >
                <div className="flex items-baseline space-x-4">
                  <span className="text-3xl sm:text-4xl font-editorial font-light text-[#287A78]">
                    {step.num}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-editorial font-medium text-[#102A34]">
                    {step.title}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm">
                  <div className="space-y-1.5 bg-white p-5 rounded-xl border border-[#A8B2B5]/20 shadow-xs">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#102A34] block">
                      What Happens
                    </span>
                    <p className="text-[#5D6B70] leading-relaxed">
                      {step.whatHappens}
                    </p>
                  </div>

                  <div className="space-y-1.5 bg-white p-5 rounded-xl border border-[#A8B2B5]/20 shadow-xs">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#102A34] block">
                      What to Expect
                    </span>
                    <p className="text-[#5D6B70] leading-relaxed">
                      {step.whatToExpect}
                    </p>
                  </div>

                  <div className="space-y-1.5 bg-white p-5 rounded-xl border border-[#A8B2B5]/20 shadow-xs">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#287A78] block">
                      Why It Matters
                    </span>
                    <p className="text-[#5D6B70] leading-relaxed">
                      {step.whyItMatters}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. PATIENT JOURNEY FAQ */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#A8B2B5]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78]">
              Appointment Guidance
            </span>
            <h2 className="text-3xl sm:text-4xl font-editorial font-medium text-[#102A34]">
              Frequently asked questions
            </h2>
            <p className="text-xs sm:text-sm text-[#5D6B70]">
              What to expect regarding appointment frequency, caregiver involvement, and fitting timelines.
            </p>
          </div>

          <div className="bg-[#F6F5F1] p-6 sm:p-10 rounded-2xl border border-[#A8B2B5]/30 shadow-xs">
            <FAQAccordion items={journeyFAQs} />
          </div>

        </div>
      </section>

      {/* 4. VERIFIED PATIENT OUTCOMES & TESTIMONIALS */}
      <TestimonialSection 
        onOpenConsultation={onOpenConsultation} 
        title="Patient Recovery Journeys & Clinical Outcomes"
        subtitle="Real stories from patients who walked through our 7-stage rehabilitation pathway in Greater Noida West."
      />

      {/* 5. CONSULTATION CTA */}
      <ConsultationCTA
        onOpenConsultation={onOpenConsultation}
        setActiveTab={setActiveTab}
        title="Begin stage 01 with a clinical consultation."
        subtitle="Book your initial evaluation session at our clinic in Greater Noida West to discuss personalized mobility solutions."
      />

    </div>
  );
};

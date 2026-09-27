import React from 'react';
import { NavTab, FAQItem } from '../types';
import { 
  ArrowRight, 
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { ConsultationCTA } from '../components/ConsultationCTA';
import { FAQAccordion } from '../components/FAQAccordion';

interface ProstheticsViewProps {
  setActiveTab: (tab: NavTab) => void;
  onOpenConsultation: () => void;
  onOpenKLevelGuide?: () => void;
}

export const ProstheticsView: React.FC<ProstheticsViewProps> = ({
  setActiveTab,
  onOpenConsultation,
  onOpenKLevelGuide,
}) => {
  const prostheticFAQs: FAQItem[] = [
    {
      question: 'How soon after amputation can I be evaluated for a prosthesis?',
      answer: 'Initial clinical evaluation can occur as soon as surgical incisions have healed and initial limb edema has reduced, typically between 6 to 12 weeks post-surgery. We coordinate closely with your operating surgeon and physiotherapist.',
      category: 'prosthetics'
    },
    {
      question: 'What is a diagnostic check socket and why is it important?',
      answer: 'A diagnostic check socket is a transparent test socket made from clear thermoplastic. It allows our clinicians to visually examine the exact contact of your residual limb, identify pressure areas or air pockets, and make immediate adjustments before fabricating the final carbon composite socket.',
      category: 'prosthetics'
    },
    {
      question: 'How do you choose between different prosthetic knees and feet?',
      answer: 'Component selection is based on your K-Level (functional mobility level), body weight, residual limb length, and everyday activities. Low-activity users need lightweight stability and stumble-recovery, while active users benefit from energy-storing carbon fiber feet and multi-axis hydraulic knee units.',
      category: 'prosthetics'
    },
    {
      question: 'What happens when my residual limb changes size?',
      answer: 'Limb volume naturally fluctuates, especially during the first 12–18 months after amputation. We train you in prosthetic sock management (adding 1-ply, 3-ply, or 5-ply socks) and provide periodic socket refits or new socket fabrications when volume stabilizes.',
      category: 'prosthetics'
    },
    {
      question: 'How do I care for my silicone liner and prosthetic socket?',
      answer: 'Liners should be washed daily with warm water and mild, fragrance-free antibacterial soap, then thoroughly air-dried. Sockets should be wiped clean with a damp cloth and inspected regularly for signs of wear, cracks, or mechanical looseness.',
      category: 'prosthetics'
    }
  ];

  return (
    <div className="w-full bg-[#F6F5F1]">
      
      {/* 1. HERO */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78] block">
              Prosthetic Care
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-editorial font-medium text-[#102A34] tracking-tight leading-tight">
              Prosthetic solutions <br />
              <span className="italic text-[#287A78]">engineered around your movement.</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-[#5D6B70] leading-relaxed font-normal pt-2">
              Individualized upper and lower-limb prosthetic systems engineered for anatomical comfort, physiological balance, and everyday independence following limb loss.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenConsultation}
                id="prosthetics-hero-consult-btn"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider text-[#F6F5F1] bg-[#102A34] hover:bg-[#15282F] transition-colors shadow-xs group"
              >
                <span>Book Prosthetic Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 ml-2 transition-transform group-hover:translate-x-1 text-[#75AAA7]" aria-hidden="true" />
              </button>
              {onOpenKLevelGuide && (
                <button
                  onClick={onOpenKLevelGuide}
                  id="prosthetics-hero-klevel-btn"
                  className="inline-flex items-center px-5 py-3.5 rounded-lg text-xs font-semibold tracking-wider text-[#102A34] bg-transparent hover:bg-[#EDF2F1] border border-[#A8B2B5]/50 transition-colors"
                >
                  <span>K-Level Mobility Matrix</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-1.5 text-[#287A78]" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROSTHETIC DISCIPLINES */}
      <section className="py-20 lg:py-28 bg-[#F6F5F1] border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78]">
              Limb Replacement
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#102A34] leading-tight">
              Comprehensive clinical prosthetic systems
            </h2>
            <p className="text-sm sm:text-base text-[#5D6B70] leading-relaxed">
              Every system is customized based on residual limb geometry, range of motion, muscle strength, and personal mobility goals.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Lower Limb */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#A8B2B5]/30 space-y-6 shadow-xs">
              <div className="rounded-xl overflow-hidden aspect-[16/10] bg-[#EDF2F1]">
                <img
                  src="https://images.unsplash.com/photo-1583912267670-6575ad472688?auto=format&fit=crop&w=1200&q=85"
                  alt="Lower limb prosthetic socket alignment and carbon foot dynamics"
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>

              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-[#287A78] block">
                  Weight-Bearing &amp; Mobility
                </span>
                <h3 className="text-2xl sm:text-3xl font-editorial font-medium text-[#102A34]">
                  Lower-Limb Prosthetics
                </h3>
                <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                  Engineered to restore stable balance, energy-efficient walking, and step-to-step confidence across diverse terrains.
                </p>

                <div className="divide-y divide-[#A8B2B5]/20 pt-2 text-xs text-[#5D6B70]">
                  <div className="py-2.5">
                    <span className="font-bold text-[#102A34] block">Below-Knee (Transtibial)</span>
                    Total surface bearing (TSB) sockets, silicone pin-lock or suction suspension, and energy-return carbon fiber feet.
                  </div>
                  <div className="py-2.5">
                    <span className="font-bold text-[#102A34] block">Above-Knee (Transfemoral)</span>
                    Ischial containment and sub-ischial geometries paired with mechanical polycentric, hydraulic single-axis, or microprocessor knee units.
                  </div>
                  <div className="py-2.5">
                    <span className="font-bold text-[#102A34] block">Disarticulation &amp; Partial Foot</span>
                    Knee/hip disarticulation low-profile linkages, Chopart and Syme&apos;s carbon footplates with anatomical silicone contours.
                  </div>
                </div>
              </div>
            </div>

            {/* Upper Limb */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#A8B2B5]/30 space-y-6 shadow-xs">
              <div className="rounded-xl overflow-hidden aspect-[16/10] bg-[#EDF2F1]">
                <img
                  src="https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=1200&q=85"
                  alt="Upper limb prosthetic technology and precision bionic grip"
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>

              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-[#287A78] block">
                  Function &amp; Daily Grasp
                </span>
                <h3 className="text-2xl sm:text-3xl font-editorial font-medium text-[#102A34]">
                  Upper-Limb Prosthetics
                </h3>
                <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                  Restoring essential grasping capability, bimanual coordination, reach, and natural aesthetic appearance.
                </p>

                <div className="divide-y divide-[#A8B2B5]/20 pt-2 text-xs text-[#5D6B70]">
                  <div className="py-2.5">
                    <span className="font-bold text-[#102A34] block">Below-Elbow (Transradial)</span>
                    Custom forearm sockets with body-powered harness cable control or dual-site myoelectric EMG sensors.
                  </div>
                  <div className="py-2.5">
                    <span className="font-bold text-[#102A34] block">Above-Elbow (Transhumeral)</span>
                    Mechanical or electric elbow mechanisms combined with multi-articulating terminal hands.
                  </div>
                  <div className="py-2.5">
                    <span className="font-bold text-[#102A34] block">Cosmetic &amp; Silicone Restorations</span>
                    High-definition medical-grade silicone restorations for fingers, hands, and partial limb aesthetic match.
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CHECK SOCKET METHODOLOGY */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78]">
              Socket Science
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#102A34] leading-tight">
              The diagnostic check socket standard
            </h2>
            <p className="text-sm sm:text-base text-[#5D6B70] leading-relaxed">
              Why we never rush into final composite lamination without direct visual confirmation of fit and pressure distribution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-[#F6F5F1] p-6 rounded-2xl border border-[#A8B2B5]/30 space-y-3">
              <span className="text-2xl font-editorial font-light text-[#287A78] block">01</span>
              <h3 className="text-base font-bold text-[#102A34]">Visual Pressure Inspection</h3>
              <p className="text-xs text-[#5D6B70] leading-relaxed">
                The clear diagnostic socket allows our clinicians to visually inspect skin contact, verify total surface contact, and confirm relief over sensitive bony landmarks.
              </p>
            </div>

            <div className="bg-[#F6F5F1] p-6 rounded-2xl border border-[#A8B2B5]/30 space-y-3">
              <span className="text-2xl font-editorial font-light text-[#287A78] block">02</span>
              <h3 className="text-base font-bold text-[#102A34]">Dynamic Bench Alignment</h3>
              <p className="text-xs text-[#5D6B70] leading-relaxed">
                The patient walks in the diagnostic socket on parallel bars. Our prosthetists adjust bench tilt, height, and rotation angles in real time to correct gait deviations.
              </p>
            </div>

            <div className="bg-[#F6F5F1] p-6 rounded-2xl border border-[#A8B2B5]/30 space-y-3">
              <span className="text-2xl font-editorial font-light text-[#287A78] block">03</span>
              <h3 className="text-base font-bold text-[#102A34]">Definitive Carbon Lamination</h3>
              <p className="text-xs text-[#5D6B70] leading-relaxed">
                Only after the patient and clinician agree on comfort and stability is the definitive lightweight carbon fiber composite socket laminated and assembled.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. FAQS */}
      <section className="py-20 lg:py-28 bg-[#F6F5F1] border-b border-[#A8B2B5]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78]">
              Questions &amp; Answers
            </span>
            <h2 className="text-3xl sm:text-4xl font-editorial font-medium text-[#102A34]">
              Prosthetic clinical guidance
            </h2>
            <p className="text-xs sm:text-sm text-[#5D6B70]">
              Clear clinical answers about prosthetic limb fitting, adjustment timelines, and daily care.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-10 rounded-2xl border border-[#A8B2B5]/30 shadow-xs">
            <FAQAccordion items={prostheticFAQs} />
          </div>

        </div>
      </section>

      {/* 5. CONSULTATION CTA */}
      <ConsultationCTA
        onOpenConsultation={onOpenConsultation}
        setActiveTab={setActiveTab}
        title="Discuss your prosthetic fitting."
        subtitle="Schedule a comprehensive clinical assessment at our Greater Noida West clinic to explore customized prosthetic solutions."
      />

    </div>
  );
};

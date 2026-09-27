import React from 'react';
import { NavTab, FAQItem } from '../types';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { ConsultationCTA } from '../components/ConsultationCTA';
import { FAQAccordion } from '../components/FAQAccordion';

interface OrthoticsViewProps {
  setActiveTab: (tab: NavTab) => void;
  onOpenConsultation: () => void;
}

export const OrthoticsView: React.FC<OrthoticsViewProps> = ({
  setActiveTab,
  onOpenConsultation,
}) => {
  const orthoticFAQs: FAQItem[] = [
    {
      question: 'What is the difference between a custom orthosis and an over-the-counter brace?',
      answer: 'Over-the-counter braces provide generic compression and are sized in standard small/medium/large. A custom orthosis is molded directly to your anatomical contours via 3D scanning or plaster cast, engineered with specific biomechanical correction angles to stabilize unstable joints, prevent contractures, or correct gait abnormalities.',
      category: 'orthotics'
    },
    {
      question: 'How long will I need to wear my AFO or spinal brace each day?',
      answer: 'Wear schedules are tailored to your medical condition and doctor’s prescription. For gait AFOs, we typically recommend a gradual break-in schedule starting with 1–2 hours per day, increasing over 1–2 weeks to full daytime use. Spinal braces for trauma or scoliosis must follow the surgeon’s strict protocol.',
      category: 'orthotics'
    },
    {
      question: 'How do you check for skin breakdown or red marks?',
      answer: 'After removing the brace, inspect your skin immediately under good lighting. Slight pinkness that disappears within 15–20 minutes is normal. Persistent deep redness, blisters, or skin breaks indicate excessive focal pressure, and the orthosis must be brought to our clinic for immediate heat adjustment or relief padding.',
      category: 'orthotics'
    },
    {
      question: 'Can children outgrow their orthotic braces?',
      answer: 'Yes. Pediatric patients undergo rapid skeletal growth. We recommend routine orthotic reviews every 4 to 6 months for growing children to verify fit, heel seating, and joint alignment, and to adjust or recast before the brace causes pressure points.',
      category: 'orthotics'
    }
  ];

  return (
    <div className="w-full bg-[#F6F5F1]">
      
      {/* 1. HERO */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78] block">
              Orthotic Bracing &amp; Biomechanics
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-editorial font-medium text-[#102A34] tracking-tight leading-tight">
              Support. Stability. <br />
              <span className="italic text-[#287A78]">Natural movement.</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-[#5D6B70] leading-relaxed font-normal pt-2">
              Custom-molded orthoses and precision corrective bracing designed to stabilize unstable joints, correct deformities, reduce pain, and restore safe physiological mobility.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenConsultation}
                id="orthotics-hero-consult-btn"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider text-[#F6F5F1] bg-[#102A34] hover:bg-[#15282F] transition-colors shadow-xs group"
              >
                <span>Book Orthotic Assessment</span>
                <ArrowRight className="w-3.5 h-3.5 ml-2 transition-transform group-hover:translate-x-1 text-[#75AAA7]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CLINICAL OVERVIEW */}
      <section className="py-20 lg:py-28 bg-[#F6F5F1] border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#287A78]">
                Biomechanical Alignment
              </span>
              <h2 className="text-3xl sm:text-4xl font-editorial font-medium text-[#102A34] leading-tight">
                Anatomical alignment tailored to your clinical diagnosis
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#5D6B70] leading-relaxed font-normal">
                <p>
                  Orthoses are externally applied devices designed to modify the structural and functional characteristics of the neuromuscular and skeletal systems. They are prescribed to control joint alignment, protect healing segments, assist weak musculature, and offload pain-sensitive tissues.
                </p>
                <p>
                  Whether managing stroke rehabilitation, cerebral palsy, post-polio syndrome, ligament instability, or spinal trauma, custom fabrication ensures proper force distribution without causing skin breakdown.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 border border-[#A8B2B5]/30 bg-white p-8 sm:p-10 rounded-2xl shadow-xs space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#102A34] block border-b border-[#A8B2B5]/20 pb-3">
                Conditions Frequently Managed:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#5D6B70] pt-1">
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#287A78]" />
                  <span>Foot Drop / Peroneal Palsy</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#287A78]" />
                  <span>Stroke &amp; Hemiplegic Gait</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#287A78]" />
                  <span>Pediatric Cerebral Palsy</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#287A78]" />
                  <span>Post-Polio Weakness</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#287A78]" />
                  <span>Spinal Fusion &amp; Fractures</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#287A78]" />
                  <span>Diabetic Foot Offloading</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. ORTHOTIC DISCIPLINES */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78]">
              Bracing Disciplines
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#102A34] leading-tight">
              Comprehensive clinical bracing categories
            </h2>
            <p className="text-sm sm:text-base text-[#5D6B70] leading-relaxed">
              Custom lower-limb, upper-limb, spinal, and pediatric orthotic systems engineered with medical-grade thermoplastics and lightweight carbon composites.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Lower Limb */}
            <div className="bg-[#F6F5F1] p-6 sm:p-8 rounded-2xl border border-[#A8B2B5]/30 space-y-4">
              <span className="text-2xl font-editorial font-light text-[#287A78] block">01</span>
              <h3 className="text-xl font-editorial font-medium text-[#102A34]">
                AFOs &amp; KAFOs
              </h3>
              <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                Custom Ankle-Foot Orthoses (rigid, articulating Tamarack joints, ground reaction FROs) and Knee-Ankle-Foot Orthoses with stance-control or drop-lock knee joints.
              </p>
              <div className="pt-2 text-xs text-[#5D6B70] space-y-1 border-t border-[#A8B2B5]/20">
                <p>• Solid ankle AFO for spasticity</p>
                <p>• Dynamic carbon leaf-spring for foot drop</p>
                <p>• Free-motion dorsiflexion-assist hinges</p>
              </div>
            </div>

            {/* Spinal */}
            <div className="bg-[#F6F5F1] p-6 sm:p-8 rounded-2xl border border-[#A8B2B5]/30 space-y-4">
              <span className="text-2xl font-editorial font-light text-[#287A78] block">02</span>
              <h3 className="text-xl font-editorial font-medium text-[#102A34]">
                Spinal Bracing (TLSO / LSO)
              </h3>
              <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                Thoracolumbosacral and lumbosacral orthoses custom-molded to immobilize spinal vertebrae, control scoliosis progression, or support post-surgical fusions.
              </p>
              <div className="pt-2 text-xs text-[#5D6B70] space-y-1 border-t border-[#A8B2B5]/20">
                <p>• Custom bivalve TLSO jackets</p>
                <p>• Hyperextension Jewett / CASH frames</p>
                <p>• Rigid cervical collars &amp; SOMI braces</p>
              </div>
            </div>

            {/* Foot & Upper Limb */}
            <div className="bg-[#F6F5F1] p-6 sm:p-8 rounded-2xl border border-[#A8B2B5]/30 space-y-4">
              <span className="text-2xl font-editorial font-light text-[#287A78] block">03</span>
              <h3 className="text-xl font-editorial font-medium text-[#102A34]">
                Pediatric &amp; Foot Orthotics
              </h3>
              <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                Custom functional foot orthoses (CFOs), diabetic offloading insoles, dynamic wrist-hand splints (WHO), and pediatric Tone-Reducing DAFOs.
              </p>
              <div className="pt-2 text-xs text-[#5D6B70] space-y-1 border-t border-[#A8B2B5]/20">
                <p>• Multi-density arch &amp; metatarsal offloaders</p>
                <p>• Pediatric supramalleolar orthoses (SMO)</p>
                <p>• Restorative resting hand splints</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. ORTHOTIC FAQ */}
      <section className="py-20 lg:py-28 bg-[#F6F5F1] border-b border-[#A8B2B5]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78]">
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-editorial font-medium text-[#102A34]">
              Orthotic support &amp; care guidelines
            </h2>
            <p className="text-xs sm:text-sm text-[#5D6B70]">
              Clinical guidance regarding brace break-in, skin inspection, footwear pairing, and pediatric growth management.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-10 rounded-2xl border border-[#A8B2B5]/30 shadow-xs">
            <FAQAccordion items={orthoticFAQs} />
          </div>

        </div>
      </section>

      {/* 5. CONSULTATION CTA */}
      <ConsultationCTA
        onOpenConsultation={onOpenConsultation}
        setActiveTab={setActiveTab}
        title="Schedule an orthotic assessment."
        subtitle="Bring your physician’s prescription or visit us for a comprehensive biomechanical gait and joint assessment."
      />

    </div>
  );
};

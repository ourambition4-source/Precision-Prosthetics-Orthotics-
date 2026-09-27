import React from 'react';
import { NavTab } from '../types';
import { 
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Building2,
  Award,
  Sparkles,
  Upload
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { ConsultationCTA } from '../components/ConsultationCTA';

interface AboutViewProps {
  setActiveTab: (tab: NavTab) => void;
  onOpenConsultation: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ setActiveTab, onOpenConsultation }) => {
  return (
    <div className="w-full bg-[#F6F5F1]">
      
      {/* 1. HERO */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78] block">
              About PRECIZON
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-editorial font-medium text-[#102A34] tracking-tight leading-tight">
              Clinical care. <br />
              <span className="italic text-[#287A78]">Biomechanical precision.</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-[#5D6B70] leading-relaxed font-normal pt-2">
              A specialized rehabilitation and prosthetic-orthotic center dedicated to helping individuals restore mobility, rebuild independence, and resume active everyday lives.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenConsultation}
                id="about-hero-consult-btn"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider text-[#F6F5F1] bg-[#102A34] hover:bg-[#15282F] transition-colors shadow-xs group"
              >
                <span>Book Clinical Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 ml-2 transition-transform group-hover:translate-x-1 text-[#75AAA7]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE (Editorial Split) */}
      <section className="py-20 lg:py-28 bg-[#F6F5F1] border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#287A78]">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-editorial font-medium text-[#102A34] leading-tight">
                Specialized Clinical Center in Greater Noida West &amp; Delhi NCR
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#5D6B70] leading-relaxed font-normal">
                <p>
                  PRECIZON (Precision Prosthetics &amp; Orthotics) is an established clinical facility providing custom prosthetic limbs, orthotic support bracing, and gait rehabilitation. We serve individuals recovering from amputations, congenital limb differences, stroke, musculoskeletal trauma, and neuromuscular conditions.
                </p>
                <p>
                  Our clinic was established on the conviction that a prosthetic or orthotic device should never be treated as an off-the-shelf product. Every human body, residual limb, gait pattern, and lifestyle is distinct, demanding individual assessment and personalized craftsmanship.
                </p>
              </div>

              <div className="pt-4 border-t border-[#A8B2B5]/25 grid grid-cols-2 gap-6 text-xs text-[#5D6B70]">
                <div>
                  <span className="block font-bold text-[#102A34] uppercase tracking-wider mb-1">Clinical Discipline</span>
                  <span>Prosthetics, Orthotics &amp; Gait Training</span>
                </div>
                <div>
                  <span className="block font-bold text-[#102A34] uppercase tracking-wider mb-1">Clinic Location</span>
                  <span>Gaur City Centre, Greater Noida West</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-[#A8B2B5]/30 aspect-[4/3] bg-[#EDF2F1] shadow-xs">
                <img
                  src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=1200&q=85"
                  alt="Clinical workspace and prosthetics alignment workshop"
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2.5 BRAND EMBLEM & CLINICAL IDENTITY */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FAF9F5] rounded-3xl p-8 sm:p-12 border border-[#E3E0D8] shadow-xs flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="lg:max-w-xl space-y-4">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#8DC63F]/20 text-[#287A78] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#8DC63F]" />
                <span>The PRECIZON Emblem</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102A34] tracking-tight">
                Vitality, Freedom &amp; Biomechanical Precision
              </h3>
              <p className="text-sm text-[#5D6B70] leading-relaxed">
                The official PRECIZON symbol portrays a human figure soaring forward in mid-stride. The vibrant spring-green silhouette represents vitality and natural human capability, while the deep medical teal limb signifies cutting-edge prosthetic and orthotic technology restoring complete mobility.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
                <div className="p-3 bg-white rounded-xl border border-[#E3E0D8] space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-[#8DC63F]" />
                    <span className="font-bold text-[#102A34]">Spring Green</span>
                  </div>
                  <p className="text-[#5D6B70]">Living vitality, patient empowerment &amp; natural mobility.</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-[#E3E0D8] space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-[#23889B]" />
                    <span className="font-bold text-[#102A34]">Deep Medical Teal</span>
                  </div>
                  <p className="text-[#5D6B70]">Clinical precision, carbon engineering &amp; socket stability.</p>
                </div>
              </div>
            </div>

            {/* Display Official Logo */}
            <div className="p-8 bg-white rounded-2xl border border-[#D5D0C3] shadow-sm flex flex-col items-center justify-center shrink-0 space-y-4">
              <Logo size="xl" vertical={true} />
              <button
                type="button"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('ppo_open_logo_upload'));
                }}
                className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-[#FAF9F5] hover:bg-[#F0EEE6] border border-[#D5D0C3] text-xs font-bold text-[#102A34] transition-colors cursor-pointer shadow-xs"
              >
                <Upload className="w-3.5 h-3.5 text-[#287A78]" />
                <span>Upload Custom Logo</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CLINICAL PILLARS */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78]">
              Our Principles
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#102A34] leading-tight">
              A structured, patient-centred approach
            </h2>
            <p className="text-sm sm:text-base text-[#5D6B70] leading-relaxed">
              We guide every patient through evidence-based biomechanical principles and respectful, transparent communication.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-[#F6F5F1] p-6 sm:p-8 rounded-2xl border border-[#A8B2B5]/30 space-y-4">
              <span className="text-3xl font-editorial font-light text-[#287A78] block">01</span>
              <h3 className="text-xl font-editorial font-medium text-[#102A34]">
                Assessment &amp; Fitting Philosophy
              </h3>
              <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                We believe socket comfort is the foundation of prosthetic success. By using transparent check sockets, our clinicians visually inspect pressure distribution, relief zones over sensitive bony anatomy, and skin blanching before final composite lamination.
              </p>
            </div>

            <div className="bg-[#F6F5F1] p-6 sm:p-8 rounded-2xl border border-[#A8B2B5]/30 space-y-4">
              <span className="text-3xl font-editorial font-light text-[#287A78] block">02</span>
              <h3 className="text-xl font-editorial font-medium text-[#102A34]">
                Rehabilitation Beyond the Device
              </h3>
              <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                Handing over a device is never the end of treatment. We incorporate parallel bar gait training, balance coordination, liner hygiene education, and volume-management training to help patients transition safely into their daily routines.
              </p>
            </div>

            <div className="bg-[#F6F5F1] p-6 sm:p-8 rounded-2xl border border-[#A8B2B5]/30 space-y-4">
              <span className="text-3xl font-editorial font-light text-[#287A78] block">03</span>
              <h3 className="text-xl font-editorial font-medium text-[#102A34]">
                Long-Term Patient Relationships
              </h3>
              <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                Limb volume changes, socket wear, and evolving mobility levels require continuous care. We establish long-term checkup schedules to ensure devices remain comfortable, secure, and aligned over years of use.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. FACILITY & WORKSHOP CAPABILITY */}
      <section className="py-20 lg:py-28 bg-[#F6F5F1] border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="rounded-2xl overflow-hidden border border-[#A8B2B5]/30 aspect-[4/3] bg-[#EDF2F1] shadow-xs">
                <img
                  src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=85"
                  alt="Modern clinical evaluation room with precision measurement equipment"
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6 order-1 lg:order-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#287A78]">
                Clinical Workshop
              </span>
              <h2 className="text-3xl sm:text-4xl font-editorial font-medium text-[#102A34] leading-tight">
                Equipped for in-house precision
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#5D6B70] leading-relaxed font-normal">
                <p>
                  Our facility at Gaur City Centre features dedicated clinical consultation suites, diagnostic trial areas, parallel bar training pathways, and an in-house fabrication workshop.
                </p>
                <p>
                  By managing custom socket fabrication, vacuum forming, dynamic alignment, and component assembly under one roof, our prosthetists maintain direct quality control at every stage.
                </p>
              </div>

              <div className="pt-4 border-t border-[#A8B2B5]/25 space-y-2 text-xs text-[#5D6B70]">
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#287A78]" />
                  <span>Private, comfortable evaluation and consultation rooms</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#287A78]" />
                  <span>Parallel bar gait training and mobility testing space</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#287A78]" />
                  <span>Custom thermoforming, composite lamination &amp; alignment benches</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. MULTIDISCIPLINARY COLLABORATION */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78]">
              Healthcare Network
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#102A34] leading-tight">
              Collaborative medical partnerships
            </h2>
            <p className="text-sm sm:text-base text-[#5D6B70] leading-relaxed">
              We work in close coordination with referring orthopedic surgeons, physiatrists, and physical therapy departments across Delhi NCR.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="bg-[#F6F5F1] p-6 rounded-2xl border border-[#A8B2B5]/30 space-y-3">
              <span className="text-xs font-bold text-[#287A78] uppercase tracking-wider block">01</span>
              <h3 className="text-base font-bold text-[#102A34]">Orthopaedic Surgeons</h3>
              <p className="text-xs text-[#5D6B70] leading-relaxed">
                Coordinating on post-amputation residual limb healing, suture line integrity, and early mobilization schedules.
              </p>
            </div>

            <div className="bg-[#F6F5F1] p-6 rounded-2xl border border-[#A8B2B5]/30 space-y-3">
              <span className="text-xs font-bold text-[#287A78] uppercase tracking-wider block">02</span>
              <h3 className="text-base font-bold text-[#102A34]">Physiotherapists</h3>
              <p className="text-xs text-[#5D6B70] leading-relaxed">
                Aligning strength conditioning, range-of-motion protocols, and joint contracture management.
              </p>
            </div>

            <div className="bg-[#F6F5F1] p-6 rounded-2xl border border-[#A8B2B5]/30 space-y-3">
              <span className="text-xs font-bold text-[#287A78] uppercase tracking-wider block">03</span>
              <h3 className="text-base font-bold text-[#102A34]">Trauma Centers</h3>
              <p className="text-xs text-[#5D6B70] leading-relaxed">
                Providing urgent spinal orthoses (TLSO), cervical collars, and fracture bracing for inpatient stability.
              </p>
            </div>

            <div className="bg-[#F6F5F1] p-6 rounded-2xl border border-[#A8B2B5]/30 space-y-3">
              <span className="text-xs font-bold text-[#287A78] uppercase tracking-wider block">04</span>
              <h3 className="text-base font-bold text-[#102A34]">Support Groups</h3>
              <p className="text-xs text-[#5D6B70] leading-relaxed">
                Promoting community peer mentoring, amputee support resources, and accessible mobility assistive technology.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 6. CONSULTATION CTA */}
      <ConsultationCTA
        onOpenConsultation={onOpenConsultation}
        setActiveTab={setActiveTab}
        title="Schedule a clinical consultation."
        subtitle="Meet our certified clinical team in Greater Noida West to discuss your prosthetic, orthotic, or rehabilitation needs."
      />

    </div>
  );
};

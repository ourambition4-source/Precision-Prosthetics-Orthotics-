import React from 'react';
import { NavTab } from '../types';
import { 
  ArrowRight
} from 'lucide-react';
import { ConsultationCTA } from '../components/ConsultationCTA';

interface AboutViewProps {
  setActiveTab: (tab: NavTab) => void;
  onOpenConsultation: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ setActiveTab, onOpenConsultation }) => {
  return (
    <div className="w-full bg-[#faf9f6]">
      
      {/* 1. HERO */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block">
              About Precision Prosthetics & Orthotics
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-editorial font-medium text-[#081b2a] tracking-tight leading-tight">
              Clinical care. <br />
              <span className="italic text-[#315c73]">Biomechanical precision.</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed font-normal pt-2">
              A specialized rehabilitation and prosthetic-orthotic center dedicated to helping individuals restore mobility, rebuild independence, and resume active everyday lives.
            </p>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE (Editorial Split) */}
      <section className="py-24 lg:py-32 bg-[#faf9f6] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-editorial font-medium text-[#081b2a] leading-tight">
                Specialized Clinical Center in Greater Noida West & Delhi NCR
              </h2>
              <div className="space-y-4 text-base text-slate-600 leading-relaxed font-normal">
                <p>
                  Precision Prosthetics and Orthotics is an established clinical facility providing custom prosthetic limbs, orthotic support bracing, and gait rehabilitation. We serve individuals recovering from amputations, congenital limb differences, stroke, musculoskeletal trauma, and neuromuscular conditions.
                </p>
                <p>
                  Our clinic was established on the conviction that a prosthetic or orthotic device should never be treated as an off-the-shelf product. Every human body, residual limb, gait pattern, and lifestyle is distinct, demanding individual assessment and personalized craftsmanship.
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200/80 grid grid-cols-2 gap-6 text-xs text-slate-700">
                <div>
                  <span className="block font-bold text-[#081b2a] uppercase tracking-wider mb-1">Clinical Discipline</span>
                  <span>Prosthetics, Orthotics & Gait Training</span>
                </div>
                <div>
                  <span className="block font-bold text-[#081b2a] uppercase tracking-wider mb-1">Clinic Location</span>
                  <span>Gaur City Centre, Greater Noida West</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-slate-200/80 aspect-[4/3] bg-slate-100 group">
                <img
                  src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=1200&q=85"
                  alt="Clinical workspace and prosthetics alignment workshop"
                  className="w-full h-full object-cover object-center img-editorial"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CLINICAL PILLARS */}
      <section className="py-24 lg:py-32 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Our Principles
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#081b2a] leading-tight">
              A structured, patient-centred approach
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              We guide every patient through evidence-based biomechanical principles and respectful, transparent communication.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            
            <div className="space-y-4 border-t border-slate-200/80 pt-6">
              <span className="text-3xl font-editorial font-light text-slate-400 block">01</span>
              <h3 className="text-xl font-editorial font-medium text-[#081b2a]">
                Assessment & Fitting Philosophy
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                We believe socket comfort is the foundation of prosthetic success. By using transparent check sockets, our clinicians visually inspect pressure distribution, relief zones over sensitive bony anatomy, and skin blanching before final composite lamination.
              </p>
            </div>

            <div className="space-y-4 border-t border-slate-200/80 pt-6">
              <span className="text-3xl font-editorial font-light text-slate-400 block">02</span>
              <h3 className="text-xl font-editorial font-medium text-[#081b2a]">
                Rehabilitation Beyond the Device
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Handing over a device is never the end of treatment. We incorporate parallel bar gait training, balance coordination, liner hygiene education, and volume-management training to help patients transition safely into their daily routines.
              </p>
            </div>

            <div className="space-y-4 border-t border-slate-200/80 pt-6">
              <span className="text-3xl font-editorial font-light text-slate-400 block">03</span>
              <h3 className="text-xl font-editorial font-medium text-[#081b2a]">
                Long-Term Patient Relationships
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Limb volume changes, socket wear, and evolving mobility levels require continuous care. We establish long-term checkup schedules to ensure devices remain comfortable, secure, and aligned over years of use.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. FACILITY & WORKSHOP CAPABILITY */}
      <section className="py-24 lg:py-32 bg-[#faf9f6] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="rounded-lg overflow-hidden border border-slate-200/80 aspect-[4/3] bg-slate-100 group">
                <img
                  src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=85"
                  alt="Modern clinical evaluation room with precision measurement equipment"
                  className="w-full h-full object-cover object-center img-editorial"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6 order-1 lg:order-2">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                Clinical Workshop
              </span>
              <h2 className="text-3xl sm:text-4xl font-editorial font-medium text-[#081b2a] leading-tight">
                Equipped for in-house precision
              </h2>
              <div className="space-y-4 text-base text-slate-600 leading-relaxed font-normal">
                <p>
                  Our facility at Gaur City Centre features dedicated clinical consultation suites, diagnostic trial areas, parallel bar training pathways, and an in-house fabrication workshop.
                </p>
                <p>
                  By managing custom socket fabrication, vacuum forming, dynamic alignment, and component assembly under one roof, our prosthetists maintain direct quality control at every stage.
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200/80 space-y-2 text-xs text-slate-600">
                <p>• Private, comfortable evaluation and consultation rooms</p>
                <p>• Parallel bar gait training and mobility testing space</p>
                <p>• Custom thermoforming, composite lamination & alignment benches</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. MULTIDISCIPLINARY COLLABORATION */}
      <section className="py-24 lg:py-32 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Healthcare Network
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#081b2a] leading-tight">
              Collaborative medical partnerships
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              We work in close coordination with referring orthopedic surgeons, physiatrists, and physical therapy departments across Delhi NCR.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="space-y-3 pb-6 border-b border-slate-200/80">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">01</span>
              <h3 className="text-base font-bold text-[#081b2a]">Orthopaedic & Vascular Surgeons</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Coordinating on post-amputation residual limb healing, suture line integrity, and early mobilization schedules.
              </p>
            </div>

            <div className="space-y-3 pb-6 border-b border-slate-200/80">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">02</span>
              <h3 className="text-base font-bold text-[#081b2a]">Physiotherapists & Physiatrists</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Aligning strength conditioning, range-of-motion protocols, and joint contracture management.
              </p>
            </div>

            <div className="space-y-3 pb-6 border-b border-slate-200/80">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">03</span>
              <h3 className="text-base font-bold text-[#081b2a]">Trauma Centers & Hospitals</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Providing urgent spinal orthoses (TLSO), cervical collars, and fracture bracing for inpatient stability.
              </p>
            </div>

            <div className="space-y-3 pb-6 border-b border-slate-200/80">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">04</span>
              <h3 className="text-base font-bold text-[#081b2a]">Patient Advocacy & Support Groups</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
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

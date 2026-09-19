import React from 'react';
import { NavTab } from '../types';
import { 
  ArrowRight, 
  Calendar, 
  ArrowUpRight
} from 'lucide-react';
import { ConsultationCTA } from '../components/ConsultationCTA';
import { PatientSuccessStories } from '../components/PatientSuccessStories';
import { COMPANY_CONFIG } from '../data/companyConfig';

interface HomeViewProps {
  setActiveTab: (tab: NavTab) => void;
  onOpenConsultation: () => void;
  onOpenKLevelGuide?: () => void;
  onOpenPreVisitGuide?: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  setActiveTab,
  onOpenConsultation,
  onOpenKLevelGuide,
  onOpenPreVisitGuide,
}) => {
  const navigateTo = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-[#faf9f6]">
      
      {/* 1. PREMIUM EDITORIAL HERO (80–90vh on Desktop) */}
      <section className="relative w-full min-h-[80vh] lg:min-h-[85vh] flex items-center pt-8 pb-16 lg:py-20 border-b border-slate-200/70 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Refined Editorial Typography */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-500 block">
                  PRECISION PROSTHETICS & ORTHOTICS
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-editorial font-medium tracking-tight text-[#081b2a] leading-[1.08]">
                  Move with confidence. <br />
                  <span className="italic text-[#315c73]">Live with independence.</span>
                </h1>
              </div>

              <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-xl leading-relaxed font-normal">
                Personalised prosthetic, orthotic and rehabilitation care designed around your body, movement and everyday life.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  onClick={onOpenConsultation}
                  id="hero-book-btn"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#081b2a] hover:bg-[#0b2235] transition-colors shadow-xs group"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-2 arrow-shift text-slate-300" aria-hidden="true" />
                </button>

                <button
                  onClick={() => {
                    const servicesEl = document.getElementById('services-overview');
                    if (servicesEl) {
                      servicesEl.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      navigateTo('prosthetics');
                    }
                  }}
                  id="hero-explore-btn"
                  className="inline-flex items-center justify-center px-7 py-4 rounded-lg text-xs font-semibold tracking-wider text-slate-800 bg-transparent hover:bg-slate-200/50 border border-slate-300 transition-colors"
                >
                  <span>Explore Our Care</span>
                </button>
              </div>

              {/* Minimal clinical subtext */}
              <div className="pt-6 border-t border-slate-200/60 flex flex-wrap items-center gap-x-8 gap-y-2 text-xs text-slate-500">
                <span>Certified Clinical Prosthetist-Orthotists</span>
                <span className="hidden sm:inline">•</span>
                <span>Diagnostic Check Socket Protocols</span>
                <span className="hidden sm:inline">•</span>
                <span>Rehabilitation & Gait Training</span>
              </div>
            </div>

            {/* Right Column: Large Immersive Photograph */}
            <div className="lg:col-span-5 relative group">
              <div className="relative rounded-lg overflow-hidden border border-slate-200/80 bg-slate-100 aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] shadow-xs">
                <img
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=85"
                  alt="Certified prosthetist carefully aligning prosthetic limb with patient in modern rehabilitation clinic"
                  className="w-full h-full object-cover object-center img-editorial"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081b2a]/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-sky-300 block">
                    Clinical Alignment & Fitting
                  </span>
                  <p className="text-xs text-slate-200 leading-snug">
                    Precision fitting ensures anatomical balance, weight distribution, and comfortable movement.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. EDITORIAL STATEMENT / PHILOSOPHY */}
      <section className="py-20 lg:py-28 bg-[#faf9f6] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-3">
                Clinical Philosophy
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#081b2a] leading-tight">
                Care designed around the person, not just the device.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-slate-600 leading-relaxed font-normal pt-2">
              <p>
                A prosthesis or orthosis is only as effective as the clinical expertise, anatomical understanding, and ongoing care that accompanies it. Successful mobility outcomes require thorough evaluation, precision fitting, biomechanical alignment, guided training, and dedicated follow-up.
              </p>
              <p className="text-slate-500 text-sm sm:text-base">
                At Precision Prosthetics and Orthotics, our goal is to help each individual achieve their personal functional potential—whether that is standing independently, walking with stability, returning to work, or pursuing daily activities with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THREE LARGE EDITORIAL SERVICE BLOCKS (NOT 3 CARDS) */}
      <section id="services-overview" className="py-24 lg:py-32 bg-[#faf9f6] border-b border-slate-200/70 scroll-mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28 lg:space-y-36">
          
          {/* Header */}
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Areas of Care
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#081b2a] tracking-tight">
              Comprehensive disciplines tailored to your anatomy
            </h2>
          </div>

          {/* Block 01: Prosthetics (Image Left, Text Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7 relative group">
              <div className="rounded-lg overflow-hidden border border-slate-200/80 aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10] bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1583912267670-6575ad472688?auto=format&fit=crop&w=1200&q=85"
                  alt="Custom lower-limb prosthetic device fitting and socket evaluation"
                  className="w-full h-full object-cover object-center img-editorial"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <span className="text-4xl sm:text-5xl font-editorial font-light text-slate-400 block">
                01
              </span>
              <div className="space-y-3">
                <h3 className="text-3xl sm:text-4xl font-editorial font-medium text-[#081b2a]">
                  Prosthetics
                </h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  Custom lower-limb and upper-limb prostheses designed for anatomical comfort, stability, and everyday mobility. Every socket is custom-sculpted and tested through diagnostic check socket protocols.
                </p>
              </div>

              <div className="space-y-2 text-xs text-slate-600 border-l border-slate-300 pl-4 py-1">
                <p>• Transtibial (Below-Knee) & Transfemoral (Above-Knee) Solutions</p>
                <p>• Body-Powered & Myoelectric Upper-Limb Restorations</p>
                <p>• Energy-Return Carbon Feet & Multi-Axis Knee Units</p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => navigateTo('prosthetics')}
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#081b2a] hover:text-[#315c73] transition-colors group"
                >
                  <span>Explore Prosthetics</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-2 arrow-shift" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Block 02: Orthotics (Reversed: Text Left, Image Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
              <span className="text-4xl sm:text-5xl font-editorial font-light text-slate-400 block">
                02
              </span>
              <div className="space-y-3">
                <h3 className="text-3xl sm:text-4xl font-editorial font-medium text-[#081b2a]">
                  Orthotics
                </h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  Precision bracing designed to stabilise, support, align, or improve physiological movement. Custom fabricated to manage neurological conditions, musculoskeletal weakness, and spinal stability.
                </p>
              </div>

              <div className="space-y-2 text-xs text-slate-600 border-l border-slate-300 pl-4 py-1">
                <p>• Custom AFOs (Ankle-Foot) & KAFOs (Knee-Ankle-Foot)</p>
                <p>• Rigid & Semi-Rigid Spinal Orthoses (TLSO / LSO)</p>
                <p>• Pediatric Dynamic Posture Bracing & Foot Orthoses</p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => navigateTo('orthotics')}
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#081b2a] hover:text-[#315c73] transition-colors group"
                >
                  <span>Explore Orthotics</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-2 arrow-shift" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 relative group order-1 lg:order-2">
              <div className="rounded-lg overflow-hidden border border-slate-200/80 aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10] bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=85"
                  alt="Clinical orthotic brace fitting and biomechanical alignment measurement"
                  className="w-full h-full object-cover object-center img-editorial"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Block 03: Rehabilitation (Asymmetrical Layout with Wide Image) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7 relative group">
              <div className="rounded-lg overflow-hidden border border-slate-200/80 aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10] bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=85"
                  alt="Gait training and balance rehabilitation in modern physical therapy facility"
                  className="w-full h-full object-cover object-center img-editorial"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <span className="text-4xl sm:text-5xl font-editorial font-light text-slate-400 block">
                03
              </span>
              <div className="space-y-3">
                <h3 className="text-3xl sm:text-4xl font-editorial font-medium text-[#081b2a]">
                  Rehabilitation
                </h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  Structured gait coaching and physiological adaptation. Guiding patients from initial weight-bearing and parallel bar training to confident outdoor navigation.
                </p>
              </div>

              <div className="space-y-2 text-xs text-slate-600 border-l border-slate-300 pl-4 py-1">
                <p>• Step-by-Step Parallel Bar & Balance Drills</p>
                <p>• Residual Limb Volume & Liner Hygiene Education</p>
                <p>• Periodic Biomechanical & Wear Reviews</p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => navigateTo('rehabilitation')}
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#081b2a] hover:text-[#315c73] transition-colors group"
                >
                  <span>Explore Rehabilitation</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-2 arrow-shift" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. PROSTHETIC ENGINEERING SECTION */}
      <section className="py-24 lg:py-32 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Technical Precision
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#081b2a] leading-tight">
              Where clinical care meets precision engineering.
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              A high-performing prosthesis requires scientific socket design, micro-adjustable alignment, and matched component dynamics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="space-y-3 pb-4 border-b border-slate-200/80">
              <span className="text-xs font-bold text-slate-400 tracking-wider">01</span>
              <h3 className="text-lg font-bold text-[#081b2a]">Measurement & Scanning</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                3D surface topology scanning and anatomical plaster cast impressions to capture bony contours and pressure-tolerant areas.
              </p>
            </div>

            <div className="space-y-3 pb-4 border-b border-slate-200/80">
              <span className="text-xs font-bold text-slate-400 tracking-wider">02</span>
              <h3 className="text-lg font-bold text-[#081b2a]">Diagnostic Socket Trials</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Clear thermoform test sockets allow our clinicians to visually confirm skin contact and relieve pressure points before final lamination.
              </p>
            </div>

            <div className="space-y-3 pb-4 border-b border-slate-200/80">
              <span className="text-xs font-bold text-slate-400 tracking-wider">03</span>
              <h3 className="text-lg font-bold text-[#081b2a]">Dynamic Alignment</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Laser bench calibration followed by active weight-bearing tuning to balance center-of-mass and ground reaction forces.
              </p>
            </div>

            <div className="space-y-3 pb-4 border-b border-slate-200/80">
              <span className="text-xs font-bold text-slate-400 tracking-wider">04</span>
              <h3 className="text-lg font-bold text-[#081b2a]">Component Matching</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Scientific selection of carbon fiber feet, hydraulic or polycentric knees, and suspension sleeves calibrated to your activity level.
              </p>
            </div>

          </div>

          <div className="flex flex-wrap items-center gap-6 pt-4 text-xs">
            {onOpenKLevelGuide && (
              <button
                onClick={onOpenKLevelGuide}
                className="inline-flex items-center font-semibold text-[#081b2a] hover:text-[#315c73] transition-colors"
              >
                <span>Understand K-Level Mobility Classification</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
              </button>
            )}
            {onOpenPreVisitGuide && (
              <button
                onClick={onOpenPreVisitGuide}
                className="inline-flex items-center font-semibold text-slate-500 hover:text-slate-800 transition-colors"
              >
                <span>Download First-Visit Clinical Guide</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
              </button>
            )}
          </div>

        </div>
      </section>

      {/* 5. HUMAN STORY SECTION */}
      <section className="py-24 lg:py-32 bg-[#faf9f6] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-6 relative group">
              <div className="rounded-lg overflow-hidden border border-slate-200/80 aspect-[4/3] bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=85"
                  alt="Clinician guiding patient with empathy and hands-on gait support during rehabilitation"
                  className="w-full h-full object-cover object-center img-editorial"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                Individualised Care
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#081b2a] leading-tight">
                Every person moves differently.
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                That is why every assessment, fitting and rehabilitation plan begins with the individual. No two residual limbs or gait biomechanics are identical.
              </p>
              <p className="text-sm text-slate-500 leading-relaxed">
                We work collaboratively with patients, families, and orthopedic surgeons to build solutions that fit seamlessly into daily routines, work environments, and long-term aspirations.
              </p>

              <div className="pt-2">
                <button
                  onClick={() => navigateTo('journey')}
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#081b2a] hover:text-[#315c73] transition-colors group"
                >
                  <span>Explore the Patient Journey</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-2 arrow-shift" aria-hidden="true" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. DARK FEATURE SECTION (Midnight Navy #081B2A for Cinematic Contrast) */}
      <section className="py-24 lg:py-32 bg-[#081b2a] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
                Engineering Standard
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium tracking-tight text-white leading-tight">
                Built around movement. <br />
                <span className="italic text-slate-300">Refined around you.</span>
              </h2>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
                Modern prosthetic technology pairs advanced lightweight composites with physiological alignment. The result is a device that feels like a natural extension of your body.
              </p>
              
              <div className="pt-4">
                <button
                  onClick={onOpenConsultation}
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider text-[#081b2a] bg-white hover:bg-slate-100 transition-colors shadow-xs group"
                >
                  <span>Request Clinical Evaluation</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-2 arrow-shift text-[#081b2a]" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-slate-700/80 aspect-[16/11] bg-slate-900 group">
                <img
                  src="https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=1200&q=85"
                  alt="Precision engineering craftsmanship of high-performance carbon prosthetic componentry"
                  className="w-full h-full object-cover object-center img-editorial"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. PATIENT JOURNEY (Editorial Process) */}
      <section className="py-24 lg:py-32 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Structured Pathway
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#081b2a] leading-tight">
              A transparent, step-by-step clinical journey
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              From your initial consultation to long-term follow-up, our 7-stage pathway ensures complete comfort, accurate alignment, and confidence.
            </p>
          </div>

          {/* 7 Editorial Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-6">
            {[
              { num: '01', title: 'Consultation', desc: 'Understanding your medical history, lifestyle, and functional mobility goals.' },
              { num: '02', title: 'Assessment', desc: 'In-depth residual limb evaluation, range of motion, and strength profiling.' },
              { num: '03', title: 'Planning', desc: 'Selecting socket geometry, componentry, and biomechanical specifications.' },
              { num: '04', title: 'Measurement', desc: '3D anatomical scanning or plaster casting for millimeter-accurate fabrication.' },
              { num: '05', title: 'Check Socket', desc: 'Visual verification of pressure distribution via transparent test socket.' },
              { num: '06', title: 'Gait Training', desc: 'Parallel bar coaching, balance development, and everyday adaptation.' },
              { num: '07', title: 'Follow-Up', desc: 'Ongoing reviews for limb volume shifts, socket adjustments, and wear inspection.' },
            ].map((step, idx) => (
              <div key={idx} className="space-y-3 pb-6 border-b lg:border-b-0 lg:border-t border-slate-200/80 lg:pt-6">
                <span className="text-2xl font-editorial font-light text-slate-400 block">
                  {step.num}
                </span>
                <h3 className="text-base font-bold text-[#081b2a]">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <button
              onClick={() => navigateTo('journey')}
              className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#081b2a] hover:text-[#315c73] transition-colors group"
            >
              <span>Read Full Patient Journey Guide</span>
              <ArrowRight className="w-3.5 h-3.5 ml-2 arrow-shift" aria-hidden="true" />
            </button>
          </div>

        </div>
      </section>

      {/* 8. PATIENT SUCCESS STORIES & RECOVERY OUTCOMES */}
      <PatientSuccessStories onOpenConsultation={onOpenConsultation} />

      {/* 9. WHY PRECISION (Large Heading Left, Editorial List Right) */}
      <section className="py-24 lg:py-32 bg-[#faf9f6] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                Clinical Principles
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#081b2a] leading-tight">
                Why Precision?
              </h2>
              <p className="text-base text-slate-600 leading-relaxed font-normal">
                We adhere strictly to evidence-based clinical protocols, avoiding marketing exaggeration and prioritizing long-term patient comfort.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200/80">
              
              <div className="py-5 first:pt-0 space-y-1.5">
                <div className="flex items-baseline space-x-4">
                  <span className="text-sm font-bold text-slate-400">01</span>
                  <h3 className="text-lg font-bold text-[#081b2a]">Personalised Assessment</h3>
                </div>
                <p className="text-xs text-slate-600 pl-8 leading-relaxed">
                  Comprehensive anatomical examination and lifestyle profiling before selecting any device.
                </p>
              </div>

              <div className="py-5 space-y-1.5">
                <div className="flex items-baseline space-x-4">
                  <span className="text-sm font-bold text-slate-400">02</span>
                  <h3 className="text-lg font-bold text-[#081b2a]">Precision Fitting</h3>
                </div>
                <p className="text-xs text-slate-600 pl-8 leading-relaxed">
                  Custom diagnostic check socket trials to visually verify pressure relief over sensitive bony anatomy.
                </p>
              </div>

              <div className="py-5 space-y-1.5">
                <div className="flex items-baseline space-x-4">
                  <span className="text-sm font-bold text-slate-400">03</span>
                  <h3 className="text-lg font-bold text-[#081b2a]">Clinical Alignment</h3>
                </div>
                <p className="text-xs text-slate-600 pl-8 leading-relaxed">
                  Dynamic bench and gait alignment ensuring optimal weight distribution and joint preservation.
                </p>
              </div>

              <div className="py-5 space-y-1.5">
                <div className="flex items-baseline space-x-4">
                  <span className="text-sm font-bold text-slate-400">04</span>
                  <h3 className="text-lg font-bold text-[#081b2a]">Rehabilitation Support</h3>
                </div>
                <p className="text-xs text-slate-600 pl-8 leading-relaxed">
                  Guided gait training, skin care education, and gradual adaptation to real-world environments.
                </p>
              </div>

              <div className="py-5 last:pb-0 space-y-1.5">
                <div className="flex items-baseline space-x-4">
                  <span className="text-sm font-bold text-slate-400">05</span>
                  <h3 className="text-lg font-bold text-[#081b2a]">Continued Follow-Up</h3>
                </div>
                <p className="text-xs text-slate-600 pl-8 leading-relaxed">
                  Structured post-fitting reviews to manage limb volume fluctuations, component wear, and socket refits.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 9. CONSULTATION SECTION */}
      <ConsultationCTA
        onOpenConsultation={onOpenConsultation}
        setActiveTab={setActiveTab}
        title="Your next step starts with a conversation."
        subtitle="Speak with our clinical team about your prosthetic, orthotic or rehabilitation needs."
      />

    </div>
  );
};

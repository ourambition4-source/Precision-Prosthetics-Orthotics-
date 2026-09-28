import React, { useState, useEffect } from 'react';
import { NavTab, Product, TestimonialItem } from '../types';
import { 
  ArrowRight, 
  Eye, 
  Plus, 
  Quote, 
  Star, 
  CheckCircle2, 
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  Sliders
} from 'lucide-react';
import { productStore } from '../services/productStore';
import { testimonialStore } from '../services/testimonialStore';
import { ProductQuickViewModal } from '../components/ProductQuickViewModal';
import { TestimonialDetailModal } from '../components/TestimonialDetailModal';
import { WhatsAppAction, LocationAction } from '../components/InteractiveContactPopovers';
import { CinematicHero } from '../components/CinematicHero';

interface HomeViewProps {
  setActiveTab: (tab: NavTab) => void;
  onOpenConsultation: (productName?: string) => void;
  onOpenKLevelGuide?: () => void;
  onOpenPreVisitGuide?: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  setActiveTab,
  onOpenConsultation
}) => {
  // CMS state subscriptions
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [patientTestimonials, setPatientTestimonials] = useState<TestimonialItem[]>([]);

  // Interactive modal states
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedTestimonial, setSelectedTestimonial] = useState<TestimonialItem | null>(null);

  useEffect(() => {
    const updateData = () => {
      // Get up to 3 published products (featured prioritized)
      const allPub = productStore.getPublished();
      const feat = allPub.filter((p) => p.featured);
      const displayProds = feat.length >= 3 ? feat.slice(0, 3) : allPub.slice(0, 3);
      setFeaturedProducts(displayProds);

      // Get up to 3 approved testimonials
      const allTests = testimonialStore.getPublished();
      setPatientTestimonials(allTests.slice(0, 3));
    };

    updateData();
    const unsubProd = productStore.subscribe(updateData);
    const unsubTest = testimonialStore.subscribe(updateData);
    // Refresh published products for public visitors so newly added CMS
    // products appear across devices without relying on local storage.
    void productStore.syncFromCloud();
    return () => {
      unsubProd();
      unsubTest();
    };
  }, []);

  const navigateTo = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToCoreCare = () => {
    const el = document.getElementById('core-care');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-[#F6F5F1] text-[#15282F] flex flex-col">
      
      {/* -------------------------------------------------------------
          01. CINEMATIC FULL-SCREEN VIDEO HERO (100svh, min 760px desktop)
          Movement + Precision Engineering + Rehabilitation + Confidence
      -------------------------------------------------------------- */}
      <CinematicHero
        onOpenConsultation={() => onOpenConsultation()}
        onExploreCare={scrollToCoreCare}
        onOpenProsthetics={() => navigateTo('prosthetics')}
        onOpenVisualizer={() => navigateTo('visualizer')}
      />

      {/* -------------------------------------------------------------
          02. CORE CARE (3 Large Panels: Prosthetics, Orthotics, Rehab)
      -------------------------------------------------------------- */}
      <section 
        id="core-care" 
        className="order-2 py-20 lg:py-24 border-b border-[#A8B2B5]/30 scroll-mt-20"
        aria-label="Our Clinical Care"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="max-w-2xl mb-12">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#287A78] block mb-2">
              OUR CARE
            </span>
            <h2 className="text-3xl sm:text-4xl font-editorial font-medium text-[#102A34] tracking-tight">
              Solutions built around movement.
            </h2>
          </div>

          {/* Three Large Image Panels */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Panel 1: Prosthetics */}
            <article 
              onClick={() => navigateTo('prosthetics')}
              className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-[#A8B2B5]/30 hover:border-[#287A78]/50 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col"
              id="card-care-prosthetics"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#F3F1EA]">
                <img
                  src="/assets/precizon_custom_prosthetic_leg.jpeg"
                  alt="Custom prosthetic leg and clinical support"
                  className="w-full h-full object-contain group-hover:scale-[1.01] transition-transform duration-500"
                />
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-[#102A34] group-hover:text-[#287A78] transition-colors">
                    Prosthetics
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                    Custom prosthetic solutions designed around individual mobility and daily life.
                  </p>
                </div>
                <div className="pt-6 flex items-center text-xs font-bold text-[#287A78] group-hover:text-[#102A34] transition-colors">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </article>

            {/* Panel 2: Orthotics */}
            <article 
              onClick={() => navigateTo('orthotics')}
              className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-[#A8B2B5]/30 hover:border-[#287A78]/50 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col"
              id="card-care-orthotics"
            >
              <div className="aspect-4/3 w-full overflow-hidden bg-[#EDF2F1]">
                <img
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000"
                  alt="Custom orthotic ankle brace and mobility support"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-[#102A34] group-hover:text-[#287A78] transition-colors">
                    Orthotics
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                    Personalised orthotic solutions supporting stability, alignment and movement.
                  </p>
                </div>
                <div className="pt-6 flex items-center text-xs font-bold text-[#287A78] group-hover:text-[#102A34] transition-colors">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </article>

            {/* Panel 3: Rehabilitation */}
            <article 
              onClick={() => navigateTo('rehabilitation')}
              className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-[#A8B2B5]/30 hover:border-[#287A78]/50 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col"
              id="card-care-rehabilitation"
            >
              <div className="aspect-4/3 w-full overflow-hidden bg-[#EDF2F1]">
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000"
                  alt="Clinical gait training and rehabilitation therapy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-[#102A34] group-hover:text-[#287A78] transition-colors">
                    Rehabilitation
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                    Guided adaptation, gait and mobility support throughout rehabilitation.
                  </p>
                </div>
                <div className="pt-6 flex items-center text-xs font-bold text-[#287A78] group-hover:text-[#102A34] transition-colors">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          03. WHY PRECISION (Merged Clinical Care & Engineering Section)
      -------------------------------------------------------------- */}
      <section 
        className="order-4 py-20 lg:py-24 bg-[#EDF2F1] border-b border-[#A8B2B5]/30"
        aria-label="Clinical care meets precision engineering"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left: Fitting Image */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-md border border-[#A8B2B5]/40 bg-white aspect-4/3 lg:aspect-5/6">
                <img
                  src="https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=1000"
                  alt="Prosthetist performing socket fitting and alignment"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right: Exactly Three Items */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#287A78] block mb-2">
                  WHY PRECISION
                </span>
                <h2 className="text-3xl sm:text-4xl font-editorial font-medium text-[#102A34] tracking-tight leading-tight">
                  Clinical care meets precision engineering.
                </h2>
              </div>

              <div className="space-y-6">
                {/* Item 01 */}
                <div className="flex items-start space-x-4">
                  <span className="text-base font-mono font-bold text-[#287A78] mt-0.5">
                    01
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#102A34] mb-1">
                      Personalised Assessment
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                      Detailed anatomical assessment, joint range-of-motion evaluation, and personal lifestyle profiling before device recommendation.
                    </p>
                  </div>
                </div>

                {/* Item 02 */}
                <div className="flex items-start space-x-4">
                  <span className="text-base font-mono font-bold text-[#287A78] mt-0.5">
                    02
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#102A34] mb-1">
                      Precision Fitting &amp; Alignment
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                      Diagnostic check socket trials visually verify pressure distribution, followed by dynamic alignment balancing ground reaction forces.
                    </p>
                  </div>
                </div>

                {/* Item 03 */}
                <div className="flex items-start space-x-4">
                  <span className="text-base font-mono font-bold text-[#287A78] mt-0.5">
                    03
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#102A34] mb-1">
                      Rehabilitation &amp; Follow-Up
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                      Structured gait coaching, limb volume adaptation, and ongoing component maintenance ensure confident long-term movement.
                    </p>
                  </div>
                </div>
              </div>

              {/* Approach Action */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigateTo('about')}
                  className="inline-flex items-center text-xs font-bold text-[#102A34] hover:text-[#287A78] transition-colors group"
                >
                  <span>Learn About Our Approach</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1 text-[#287A78]" />
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          03.5 VIRTUAL FITTING STUDIO (Wear Directly on Hand & Leg)
      -------------------------------------------------------------- */}
      <section 
        className="order-5 py-20 lg:py-24 bg-[#102A34] text-white border-b border-[#2C5765] relative overflow-hidden"
        aria-label="AI Virtual Fitting Studio"
      >
        {/* Background ambient medical grid */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#75AAA7_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#75AAA7]/20 border border-[#75AAA7]/40 text-[#75AAA7] text-xs font-semibold tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>New: AI Virtual Try-On Technology</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-white tracking-tight leading-tight">
                Wear directly on your hand or leg to visualize before your visit.
              </h2>

              <p className="text-sm sm:text-base text-[#C5D2D6] leading-relaxed">
                Upload a photo of your hand, arm, leg or foot—or choose from anatomical presets. Experience how bionic hands, carbon running blades, microprocessor knees, and dynamic AFO braces fit and align with real-time 360° controls and NVIDIA NIM vision analysis.
              </p>

              {/* Feature Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-[#E2E8F0]">
                <div className="flex items-center space-x-2 bg-white/5 p-2.5 rounded-xl border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-[#75AAA7] flex-shrink-0" />
                  <span>Wear directly on patient photo</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/5 p-2.5 rounded-xl border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-[#75AAA7] flex-shrink-0" />
                  <span>Carbon, Titanium &amp; Skin finishes</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/5 p-2.5 rounded-xl border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-[#75AAA7] flex-shrink-0" />
                  <span>NVIDIA Vision AI alignment</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/5 p-2.5 rounded-xl border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-[#75AAA7] flex-shrink-0" />
                  <span>Download fitting prescription</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigateTo('visualizer')}
                  className="px-6 py-3.5 bg-[#75AAA7] hover:bg-[#5E9592] text-[#102A34] font-bold rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center space-x-2 text-sm group"
                >
                  <Sliders className="w-4 h-4 text-[#102A34]" />
                  <span>Launch Virtual Fitting Studio</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenConsultation('Inquiry from Virtual Fitting Studio showcase')}
                  className="px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-sm transition-colors border border-white/20 text-center"
                >
                  <span>Book In-Person Scan</span>
                </button>
              </div>
            </div>

            {/* Right Interactive Preview Card */}
            <div className="lg:col-span-6">
              <div 
                onClick={() => navigateTo('visualizer')}
                className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#2C5765] bg-[#0A181E] aspect-[4/3] group cursor-pointer"
              >
                {/* Visualizer Mock Composite */}
                <img
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000"
                  alt="Patient limb with carbon running blade visualizer"
                  className="w-full h-full object-cover opacity-85 group-hover:scale-102 transition-transform duration-500"
                />

                {/* Overlay Badge Bar */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="bg-[#102A34]/85 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-white/20 flex items-center space-x-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>Live AR Overlay</span>
                  </span>
                  <span className="bg-[#75AAA7] text-[#102A34] text-xs font-bold px-3 py-1 rounded-full shadow">
                    Interactive
                  </span>
                </div>

                {/* Bottom Callout */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 bg-[#102A34]/90 backdrop-blur-md rounded-xl border border-white/20 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-white">Cheetah Carbon Running Blade</p>
                    <p className="text-[11px] text-[#A8B4B8]">Aligned with 5° flexion angle &amp; active suction socket</p>
                  </div>
                  <span className="text-xs font-bold text-[#75AAA7] flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                    <span>Try On</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          04. FEATURED PRODUCTS (CMS-driven, max 3 desktop)
      -------------------------------------------------------------- */}
      <section 
        className="order-3 py-20 lg:py-24 border-b border-[#A8B2B5]/30"
        aria-label="Featured Mobility Solutions"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#287A78] block mb-2">
                PRODUCTS
              </span>
              <h2 className="text-3xl sm:text-4xl font-editorial font-medium text-[#102A34] tracking-tight">
                Mobility solutions
              </h2>
            </div>
            <button
              onClick={() => navigateTo('products')}
              className="inline-flex items-center text-xs font-bold text-[#287A78] hover:text-[#102A34] transition-colors group self-start sm:self-auto"
            >
              <span>View All Products</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Products Grid (Max 3) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {featuredProducts.map((prod) => (
              <div
                key={prod.id}
                className="group bg-white rounded-2xl overflow-hidden border border-[#A8B2B5]/30 hover:border-[#287A78]/50 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                {/* Product Image + Quick View Button */}
                <div className="relative aspect-4/3 bg-[#EDF2F1] overflow-hidden">
                  <img
                    src={prod.featuredImage}
                    alt={prod.imageAltText || prod.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  {/* Category Pill */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#102A34]/80 text-[#F6F5F1] backdrop-blur-xs">
                      {prod.category}
                    </span>
                  </div>
                  {/* Quick View Button */}
                  <button
                    onClick={() => setSelectedProduct(prod)}
                    className="absolute bottom-3 right-3 p-2 rounded-lg bg-white/90 text-[#102A34] hover:bg-[#102A34] hover:text-[#F6F5F1] shadow-md transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                    title="Quick view product details"
                    aria-label={`Quick view ${prod.name}`}
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>

                {/* Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-[#102A34] line-clamp-1 group-hover:text-[#287A78] transition-colors">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-[#5D6B70] leading-relaxed line-clamp-2">
                      {prod.shortDescription}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#A8B2B5]/20 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProduct(prod)}
                      className="inline-flex items-center text-xs font-bold text-[#287A78] hover:text-[#102A34] transition-colors"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </button>
                    <button
                      onClick={() => onOpenConsultation(prod.name)}
                      className="text-[11px] font-semibold text-[#5D6B70] hover:text-[#102A34] transition-colors"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          05. SIMPLIFIED 4-STEP PATIENT JOURNEY
      -------------------------------------------------------------- */}
      <section 
        className="order-6 py-20 lg:py-24 bg-[#EDF2F1] border-b border-[#A8B2B5]/30"
        aria-label="Patient Journey"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="max-w-2xl mb-14">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#287A78] block mb-2">
              PATIENT JOURNEY
            </span>
            <h2 className="text-3xl sm:text-4xl font-editorial font-medium text-[#102A34] tracking-tight">
              A guided path to independent mobility.
            </h2>
          </div>

          {/* 4 Macro Stages Connected by Subtle Line */}
          <div className="relative">
            {/* Desktop Connector Line */}
            <div className="hidden lg:block absolute top-7 left-8 right-8 h-[2px] bg-[#A8B2B5]/40 -z-0" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              
              {/* Step 01 */}
              <div className="bg-white lg:bg-transparent p-6 lg:p-0 rounded-xl lg:rounded-none border lg:border-none border-[#A8B2B5]/30 space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#102A34] text-[#F6F5F1] font-mono font-bold flex items-center justify-center text-sm shadow-xs border-2 border-white lg:border-[#EDF2F1]">
                  01
                </div>
                <h3 className="text-base font-bold text-[#102A34]">
                  Consultation
                </h3>
                <p className="text-xs text-[#5D6B70] leading-relaxed">
                  Initial discussion of your mobility goals, medical history, and everyday functional needs.
                </p>
              </div>

              {/* Step 02 */}
              <div className="bg-white lg:bg-transparent p-6 lg:p-0 rounded-xl lg:rounded-none border lg:border-none border-[#A8B2B5]/30 space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#102A34] text-[#F6F5F1] font-mono font-bold flex items-center justify-center text-sm shadow-xs border-2 border-white lg:border-[#EDF2F1]">
                  02
                </div>
                <h3 className="text-base font-bold text-[#102A34]">
                  Assessment &amp; Planning
                </h3>
                <p className="text-xs text-[#5D6B70] leading-relaxed">
                  Comprehensive limb measurements, anatomical evaluation, and personalized device architecture.
                </p>
              </div>

              {/* Step 03 */}
              <div className="bg-white lg:bg-transparent p-6 lg:p-0 rounded-xl lg:rounded-none border lg:border-none border-[#A8B2B5]/30 space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#287A78] text-[#F6F5F1] font-mono font-bold flex items-center justify-center text-sm shadow-xs border-2 border-white lg:border-[#EDF2F1]">
                  03
                </div>
                <h3 className="text-base font-bold text-[#102A34]">
                  Fitting &amp; Rehabilitation
                </h3>
                <p className="text-xs text-[#5D6B70] leading-relaxed">
                  Diagnostic socket verification, dynamic gait alignment, and clinician-guided mobility coaching.
                </p>
              </div>

              {/* Step 04 */}
              <div className="bg-white lg:bg-transparent p-6 lg:p-0 rounded-xl lg:rounded-none border lg:border-none border-[#A8B2B5]/30 space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#102A34] text-[#F6F5F1] font-mono font-bold flex items-center justify-center text-sm shadow-xs border-2 border-white lg:border-[#EDF2F1]">
                  04
                </div>
                <h3 className="text-base font-bold text-[#102A34]">
                  Follow-Up
                </h3>
                <p className="text-xs text-[#5D6B70] leading-relaxed">
                  Scheduled follow-ups to adapt to limb changes, maintain components, and ensure long-term comfort.
                </p>
              </div>

            </div>
          </div>

          {/* Journey Action Link */}
          <div className="mt-12 pt-6 border-t border-[#A8B2B5]/30">
            <button
              onClick={() => navigateTo('journey')}
              className="inline-flex items-center text-xs font-bold text-[#102A34] hover:text-[#287A78] transition-colors group"
            >
              <span>View Complete Patient Journey</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1 text-[#287A78]" />
            </button>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          06. TESTIMONIALS (Max 3 Approved Testimonials)
      -------------------------------------------------------------- */}
      <section 
        className="order-7 py-20 lg:py-24 border-b border-[#A8B2B5]/30"
        aria-label="Patient Testimonials"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#287A78] block mb-2">
                PATIENT STORIES
              </span>
              <h2 className="text-3xl sm:text-4xl font-editorial font-medium text-[#102A34] tracking-tight">
                Experiences from our patients
              </h2>
            </div>
            <button
              onClick={() => navigateTo('testimonials')}
              className="inline-flex items-center text-xs font-bold text-[#287A78] hover:text-[#102A34] transition-colors group self-start sm:self-auto"
            >
              <span>View All Patient Stories</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* 3 Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {patientTestimonials.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedTestimonial(item)}
                className="group cursor-pointer bg-white rounded-2xl p-6 sm:p-7 border border-[#A8B2B5]/30 hover:border-[#287A78]/50 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Rating + Quote icon */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-amber-500">
                      {Array.from({ length: item.rating || 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <Quote className="w-4 h-4 text-[#287A78]/50 group-hover:text-[#287A78] transition-colors" />
                  </div>

                  {/* Short Quote */}
                  <p className="text-xs sm:text-sm text-[#15282F] leading-relaxed line-clamp-4 italic">
                    "{item.quote}"
                  </p>
                </div>

                {/* Patient Bio */}
                <div className="pt-6 mt-4 border-t border-[#A8B2B5]/20 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-[#102A34] group-hover:text-[#287A78] transition-colors">
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-[#5D6B70]">
                      {item.service} {item.city ? `• ${item.city}` : ''}
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold text-[#287A78] group-hover:underline">
                    Read Story
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          07. FINAL CONSULTATION CTA
      -------------------------------------------------------------- */}
      <section 
        className="order-8 py-20 lg:py-24 bg-[#102A34] text-[#F6F5F1]"
        aria-label="Request Consultation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#75AAA7] block">
              START YOUR JOURNEY
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium tracking-tight text-[#F6F5F1] leading-tight">
              Your next step starts with a conversation.
            </h2>

            <p className="text-xs sm:text-sm text-[#F6F5F1]/80 max-w-lg mx-auto leading-relaxed">
              Speak with our clinical team about your prosthetic, orthotic or rehabilitation needs.
            </p>

            {/* Interactive Actions */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onOpenConsultation()}
                id="cta-book-consultation"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider text-[#102A34] bg-[#F6F5F1] hover:bg-white transition-colors shadow-md group"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </button>

              <div className="w-full sm:w-auto">
                <WhatsAppAction 
                  customLabel="WhatsApp Us"
                  buttonClassName="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-xs font-bold bg-[#25D366] hover:bg-[#1ebd59] text-white transition-colors shadow-md"
                />
              </div>
            </div>

            {/* Small tertiary action */}
            <div className="pt-2">
              <LocationAction 
                buttonClassName="text-xs font-semibold text-[#75AAA7] hover:text-[#F6F5F1] transition-colors"
                customLabel="Get Directions to Clinic →"
                align="center"
              />
            </div>

          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          MODALS FOR QUICK VIEW & COMPLETE TESTIMONIAL
      -------------------------------------------------------------- */}
      <ProductQuickViewModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onViewFullProduct={(prod) => {
          setSelectedProduct(null);
          navigateTo('products');
        }}
        onAskAboutProduct={(prodName) => {
          setSelectedProduct(null);
          onOpenConsultation(prodName);
        }}
      />

      <TestimonialDetailModal
        testimonial={selectedTestimonial}
        isOpen={!!selectedTestimonial}
        onClose={() => setSelectedTestimonial(null)}
        onOpenConsultation={() => {
          setSelectedTestimonial(null);
          onOpenConsultation();
        }}
      />

    </div>
  );
};

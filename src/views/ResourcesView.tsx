import React, { useState } from 'react';
import { NavTab } from '../types';
import { 
  FileText, 
  Activity, 
  Search,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { ConsultationCTA } from '../components/ConsultationCTA';
import { FAQAccordion } from '../components/FAQAccordion';
import { ClinicalAnswerEngine } from '../components/ClinicalAnswerEngine';
import { FAQ_ITEMS } from '../data/faqData';

interface ResourcesViewProps {
  setActiveTab: (tab: NavTab) => void;
  onOpenConsultation: () => void;
  onOpenKLevelGuide?: () => void;
  onOpenPreVisitGuide?: () => void;
}

export const ResourcesView: React.FC<ResourcesViewProps> = ({
  setActiveTab,
  onOpenConsultation,
  onOpenKLevelGuide,
  onOpenPreVisitGuide,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredFAQs = FAQ_ITEMS.filter(faq => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full bg-[#F6F5F1]">
      
      {/* 1. HERO */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78] block">
              Patient Education &amp; Clinical Knowledge
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-editorial font-medium text-[#102A34] tracking-tight leading-tight">
              Resources &amp; <br />
              <span className="italic text-[#287A78]">clinical insights.</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-[#5D6B70] leading-relaxed font-normal pt-2">
              Practical guides on residual limb care, liner hygiene, volume fluctuations, appointment preparation, and mobility classification.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              {onOpenPreVisitGuide && (
                <button
                  onClick={onOpenPreVisitGuide}
                  className="inline-flex items-center px-5 py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-[#102A34] bg-[#EDF2F1] hover:bg-[#A8B2B5]/30 border border-[#A8B2B5]/30 transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 mr-2 text-[#287A78]" />
                  <span>Pre-Visit Preparation Checklist</span>
                </button>
              )}
              {onOpenKLevelGuide && (
                <button
                  onClick={onOpenKLevelGuide}
                  className="inline-flex items-center px-5 py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-[#102A34] bg-[#EDF2F1] hover:bg-[#A8B2B5]/30 border border-[#A8B2B5]/30 transition-colors cursor-pointer"
                >
                  <Activity className="w-3.5 h-3.5 mr-2 text-[#287A78]" />
                  <span>K-Level Mobility Matrix</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CLINICAL CARE GUIDES */}
      <section className="py-20 lg:py-28 bg-[#F6F5F1] border-b border-[#A8B2B5]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78]">
              Essential Care
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#102A34] leading-tight">
              Daily living &amp; device maintenance
            </h2>
            <p className="text-sm sm:text-base text-[#5D6B70] leading-relaxed">
              Standard clinical recommendations to protect skin health and preserve device performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#A8B2B5]/30 space-y-3 shadow-xs">
              <span className="text-2xl font-editorial font-light text-[#287A78] block">01</span>
              <h3 className="text-base font-bold text-[#102A34]">Residual Limb Skin Care</h3>
              <ul className="space-y-2 text-xs text-[#5D6B70] leading-relaxed">
                <li>• Wash the residual limb nightly with mild, fragrance-free soap.</li>
                <li>• Inspect daily for pressure redness, blisters, or ingrown hairs.</li>
                <li>• Clean silicone and gel liners daily on the inside and dry completely.</li>
              </ul>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#A8B2B5]/30 space-y-3 shadow-xs">
              <span className="text-2xl font-editorial font-light text-[#287A78] block">02</span>
              <h3 className="text-base font-bold text-[#102A34]">Volume &amp; Sock Adjustments</h3>
              <ul className="space-y-2 text-xs text-[#5D6B70] leading-relaxed">
                <li>• Add a 1-ply or 3-ply sock if your limb sinks too deep into the socket.</li>
                <li>• Remove a ply if the limb feels excessively tight or pinched at the brim.</li>
                <li>• If consistently needing 10+ ply socks, schedule a clinic visit for socket relining.</li>
              </ul>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#A8B2B5]/30 space-y-3 shadow-xs">
              <span className="text-2xl font-editorial font-light text-[#287A78] block">03</span>
              <h3 className="text-base font-bold text-[#102A34]">What to Bring to the Clinic</h3>
              <ul className="space-y-2 text-xs text-[#5D6B70] leading-relaxed">
                <li>• Hospital discharge summaries &amp; surgeon prescription notes.</li>
                <li>• Comfortable shorts or loose trousers for unrestricted limb access.</li>
                <li>• Your primary daily footwear for precise heel-height alignment.</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 2.5. CLINICAL ANSWER ENGINE (AEO & KNOWLEDGE RETRIEVAL) */}
      <ClinicalAnswerEngine
        onOpenConsultation={(concern) => onOpenConsultation()}
        onOpenVisualizer={() => setActiveTab('visualizer')}
      />

      {/* 3. FAQ SECTION */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#A8B2B5]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#287A78]">
              Knowledge Base
            </span>
            <h2 className="text-3xl sm:text-4xl font-editorial font-medium text-[#102A34]">
              Frequently asked questions
            </h2>
            <p className="text-xs sm:text-sm text-[#5D6B70]">
              Search by keyword or filter questions across clinical categories.
            </p>
          </div>

          {/* Filter Bar & Search */}
          <div className="space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-[#5D6B70] absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search topics (e.g. check socket, liner, K-level, AFO, timeline)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs sm:text-sm pl-10 pr-4 py-3 rounded-xl border border-[#A8B2B5]/40 bg-[#F6F5F1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#287A78] transition-colors text-[#15282F]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'All Topics' },
                { id: 'prosthetics', label: 'Prosthetics' },
                { id: 'orthotics', label: 'Orthotics' },
                { id: 'rehabilitation', label: 'Rehabilitation' },
                { id: 'consultation', label: 'Consultations' },
                { id: 'general', label: 'General' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#102A34] text-[#F6F5F1]'
                      : 'bg-[#EDF2F1] text-[#15282F] hover:bg-[#A8B2B5]/30'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* FAQs list */}
          <div className="bg-[#F6F5F1] p-6 sm:p-10 rounded-2xl border border-[#A8B2B5]/30 shadow-xs">
            {filteredFAQs.length > 0 ? (
              <FAQAccordion items={filteredFAQs} />
            ) : (
              <div className="text-center py-8 text-[#5D6B70] text-xs sm:text-sm">
                No questions found matching your search. Please reach out to our clinic team directly.
              </div>
            )}
          </div>

        </div>
      </section>

      {/* 4. CONSULTATION CTA */}
      <ConsultationCTA
        onOpenConsultation={onOpenConsultation}
        setActiveTab={setActiveTab}
        title="Have questions about your rehabilitation?"
        subtitle="Our Certified Prosthetist-Orthotists are available to guide you through initial assessments, second opinions, and device adjustments."
      />

    </div>
  );
};

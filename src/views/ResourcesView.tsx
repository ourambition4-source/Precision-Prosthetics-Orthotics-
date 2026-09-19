import React, { useState } from 'react';
import { NavTab } from '../types';
import { 
  FileText, 
  Activity, 
  Search
} from 'lucide-react';
import { ConsultationCTA } from '../components/ConsultationCTA';
import { FAQAccordion } from '../components/FAQAccordion';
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
    <div className="w-full bg-[#faf9f6]">
      
      {/* 1. HERO */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block">
              Patient Education & Clinical Knowledge
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-editorial font-medium text-[#081b2a] tracking-tight leading-tight">
              Resources & <br />
              <span className="italic text-[#315c73]">clinical insights.</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed font-normal pt-2">
              Practical guides on residual limb care, liner hygiene, volume fluctuations, appointment preparation, and mobility classification.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              {onOpenPreVisitGuide && (
                <button
                  onClick={onOpenPreVisitGuide}
                  className="inline-flex items-center px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wider text-slate-700 bg-transparent hover:bg-slate-100 border border-slate-300 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 mr-2 text-[#315c73]" />
                  <span>Pre-Visit Preparation Checklist</span>
                </button>
              )}
              {onOpenKLevelGuide && (
                <button
                  onClick={onOpenKLevelGuide}
                  className="inline-flex items-center px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wider text-slate-700 bg-transparent hover:bg-slate-100 border border-slate-300 transition-colors"
                >
                  <Activity className="w-3.5 h-3.5 mr-2 text-[#315c73]" />
                  <span>K-Level Mobility Matrix</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CLINICAL CARE GUIDES */}
      <section className="py-24 lg:py-32 bg-[#faf9f6] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Essential Care
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium text-[#081b2a] leading-tight">
              Daily living & device maintenance
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Standard clinical recommendations to protect skin health and preserve device performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            
            <div className="space-y-3 border-t border-slate-200/80 pt-6">
              <span className="text-2xl font-editorial font-light text-slate-400 block">01</span>
              <h3 className="text-lg font-bold text-[#081b2a]">Residual Limb Skin Care</h3>
              <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
                <li>• Wash the residual limb every night with mild, fragrance-free antibacterial soap.</li>
                <li>• Inspect daily for pressure redness, blisters, or ingrown hairs using a mirror.</li>
                <li>• Wash silicone and gel liners daily on the inner surface and dry completely.</li>
              </ul>
            </div>

            <div className="space-y-3 border-t border-slate-200/80 pt-6">
              <span className="text-2xl font-editorial font-light text-slate-400 block">02</span>
              <h3 className="text-lg font-bold text-[#081b2a]">Volume & Sock Adjustments</h3>
              <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
                <li>• Add a 1-ply or 3-ply sock if you feel your limb sinking too deep into the socket.</li>
                <li>• Remove a ply if the limb feels excessively tight or pinched at the brim.</li>
                <li>• If consistently needing 10+ ply socks, schedule a clinic visit for socket relining.</li>
              </ul>
            </div>

            <div className="space-y-3 border-t border-slate-200/80 pt-6">
              <span className="text-2xl font-editorial font-light text-slate-400 block">03</span>
              <h3 className="text-lg font-bold text-[#081b2a]">What to Bring to the Clinic</h3>
              <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
                <li>• Hospital discharge summaries & operating surgeon prescription notes.</li>
                <li>• Comfortable shorts or loose trousers for unrestricted limb access.</li>
                <li>• Your primary daily footwear for precise heel-height alignment.</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 3. FAQ SECTION */}
      <section className="py-24 lg:py-32 bg-white border-b border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Knowledge Base
            </span>
            <h2 className="text-3xl sm:text-4xl font-editorial font-medium text-[#081b2a]">
              Frequently asked questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Search by keyword or filter questions across clinical categories.
            </p>
          </div>

          {/* Filter Bar & Search */}
          <div className="space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search topics (e.g. check socket, liner, K-level, AFO, timeline)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs sm:text-sm pl-10 pr-4 py-3 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-[#315c73] transition-colors"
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
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-[#081b2a] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* FAQs list */}
          <div className="bg-[#faf9f6] p-6 sm:p-10 rounded-lg border border-slate-200/80">
            {filteredFAQs.length > 0 ? (
              <FAQAccordion items={filteredFAQs} />
            ) : (
              <div className="text-center py-8 text-slate-500 text-xs sm:text-sm">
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

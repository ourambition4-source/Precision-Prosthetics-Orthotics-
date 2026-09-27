import React, { useState, useMemo } from 'react';
import { 
  HelpCircle, 
  Search, 
  Volume2, 
  Copy, 
  Check, 
  MapPin, 
  Phone, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  ExternalLink,
  ChevronDown,
  BookOpen
} from 'lucide-react';
import { AEO_CLINICAL_KNOWLEDGE, AeoKnowledgeEntry } from '../data/seoData';
import { announceToScreenReader } from './ScreenReaderAnnouncer';
import { COMPANY_CONFIG } from '../data/companyConfig';

interface ClinicalAnswerEngineProps {
  onOpenConsultation: (initialConcern?: string) => void;
  onOpenVisualizer?: () => void;
}

export const ClinicalAnswerEngine: React.FC<ClinicalAnswerEngineProps> = ({
  onOpenConsultation,
  onOpenVisualizer
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(AEO_CLINICAL_KNOWLEDGE[0].id);

  const categories = ['All', 'Clinic & Costs', 'Prosthetics', 'Orthotics', 'Fitting Process'];

  const filteredEntries = useMemo(() => {
    return AEO_CLINICAL_KNOWLEDGE.filter((entry) => {
      const matchesCategory = selectedCategory === 'All' || entry.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || (
        entry.question.toLowerCase().includes(q) ||
        entry.shortAnswer.toLowerCase().includes(q) ||
        entry.detailedClinicalAnswer.toLowerCase().includes(q) ||
        entry.keywords.some(k => k.toLowerCase().includes(q))
      );
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const handleSpeakAnswer = (entry: AeoKnowledgeEntry) => {
    const textToSpeak = `${entry.question}. Answer: ${entry.shortAnswer}`;
    announceToScreenReader(textToSpeak, 'assertive');

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(entry.shortAnswer);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleCopyAnswer = (entry: AeoKnowledgeEntry) => {
    const text = `Q: ${entry.question}\n\nA: ${entry.detailedClinicalAnswer}\n\nClinical Source: ${entry.citationSource} - PRECIZON Prosthetics & Orthotics (Gaur City Centre, Greater Noida West). Contact: ${COMPANY_CONFIG.phone.primaryDisplay}`;
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(entry.id);
      announceToScreenReader('Answer copied to clipboard.');
      setTimeout(() => setCopiedId(null), 2500);
    });
  };

  return (
    <section 
      id="clinical-answer-engine" 
      className="py-16 sm:py-20 bg-[#F6F5F1] text-[#102A34] relative overflow-hidden border-t border-[#E3E0D8]"
      aria-labelledby="aeo-engine-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#75AAA7]/20 border border-[#75AAA7]/40 text-[#287A78] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#287A78]" aria-hidden="true" />
            <span>Clinical Answer Engine &amp; Knowledge Base (AEO)</span>
          </div>

          <h2 id="aeo-engine-heading" className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#102A34]">
            Clear Answers to Your Prosthetic &amp; Orthotic Questions
          </h2>

          <p className="text-sm sm:text-base text-[#556970] leading-relaxed">
            Direct, medically grounded explanations for patients, caregivers, and referring physicians across Greater Noida West, Noida, and Delhi NCR.
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="max-w-3xl mx-auto mb-8 space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-[#75AAA7] absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ask any question (e.g. 'Prosthetic cost in Delhi NCR', 'Foot drop AFO', 'Bionic hand')..."
              className="w-full pl-12 pr-4 py-3.5 text-sm bg-white border-2 border-[#D5D0C3] rounded-2xl focus:border-[#287A78] focus:ring-2 focus:ring-[#75AAA7]/30 focus:outline-hidden shadow-xs text-[#102A34]"
              aria-label="Search clinical questions and answers"
            />
          </div>

          {/* Category Chips */}
          <div className="flex items-center justify-center space-x-2 overflow-x-auto pb-1 text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full font-bold transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#102A34] text-white shadow-xs'
                    : 'bg-white border border-[#D5D0C3] text-[#556970] hover:bg-[#F0EEE6] hover:text-[#102A34]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Answer Cards Accordion */}
        <div className="max-w-3xl mx-auto space-y-3.5">
          {filteredEntries.length > 0 ? (
            filteredEntries.map((entry) => {
              const isExpanded = expandedId === entry.id;
              return (
                <div 
                  key={entry.id}
                  className="bg-white rounded-2xl border border-[#E3E0D8] shadow-xs hover:border-[#75AAA7]/60 transition-all overflow-hidden"
                >
                  {/* Question Summary Bar */}
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                    aria-expanded={isExpanded}
                    className="w-full p-4 sm:p-5 text-left flex items-start justify-between gap-4 cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#287A78]"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-7 h-7 rounded-lg bg-[#75AAA7]/15 border border-[#75AAA7]/30 flex items-center justify-center text-[#287A78] shrink-0 mt-0.5">
                        <HelpCircle className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#75AAA7] block mb-0.5">
                          {entry.category}
                        </span>
                        <h3 className="text-sm sm:text-base font-extrabold text-[#102A34] leading-snug">
                          {entry.question}
                        </h3>
                      </div>
                    </div>

                    <div className={`w-6 h-6 rounded-full bg-[#FAF9F5] border border-[#D5D0C3] flex items-center justify-center text-[#556970] shrink-0 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180 bg-[#102A34] text-white' : ''
                    }`}>
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                  </button>

                  {/* Expanded Direct Answer */}
                  {isExpanded && (
                    <div className="px-5 pb-5 pt-1 space-y-4 border-t border-[#F0EEE6] animate-in fade-in duration-200">
                      
                      {/* Short Executive Summary (Featured Snippet style) */}
                      <div className="p-3.5 bg-[#FAF9F5] border-l-4 border-[#287A78] rounded-r-xl text-xs sm:text-sm font-semibold text-[#102A34] leading-relaxed">
                        <span className="font-extrabold text-[#287A78] block text-[11px] uppercase tracking-wider mb-1">
                          Direct Answer Summary:
                        </span>
                        {entry.shortAnswer}
                      </div>

                      {/* Detailed Clinical Explanation */}
                      <div className="text-xs sm:text-sm text-[#556970] leading-relaxed space-y-2">
                        <p>{entry.detailedClinicalAnswer}</p>
                      </div>

                      {/* Source Citation & Actions Bar */}
                      <div className="flex flex-wrap items-center justify-between pt-3 border-t border-[#F0EEE6] gap-2 text-xs">
                        <div className="flex items-center space-x-1.5 text-[11px] text-[#75AAA7] font-medium">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#287A78]" aria-hidden="true" />
                          <span>Source: {entry.citationSource}</span>
                        </div>

                        <div className="flex items-center space-x-2">
                          <button
                            type="button"
                            onClick={() => handleSpeakAnswer(entry)}
                            className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md bg-[#FAF9F5] hover:bg-[#F0EEE6] border border-[#D5D0C3] text-[#102A34] font-semibold text-xs cursor-pointer"
                            aria-label={`Listen to spoken answer for ${entry.question}`}
                          >
                            <Volume2 className="w-3.5 h-3.5 text-[#287A78]" aria-hidden="true" />
                            <span>Listen</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleCopyAnswer(entry)}
                            className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md bg-[#FAF9F5] hover:bg-[#F0EEE6] border border-[#D5D0C3] text-[#102A34] font-semibold text-xs cursor-pointer"
                            aria-label="Copy answer to clipboard"
                          >
                            {copiedId === entry.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                            ) : (
                              <Copy className="w-3.5 h-3.5 text-[#556970]" aria-hidden="true" />
                            )}
                            <span>{copiedId === entry.id ? 'Copied' : 'Copy'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onOpenConsultation(entry.question)}
                            className="inline-flex items-center space-x-1 px-3 py-1 rounded-md bg-[#102A34] hover:bg-[#163845] text-white font-bold text-xs cursor-pointer"
                          >
                            <span>Book Consultation</span>
                            <ArrowRight className="w-3 h-3 text-[#75AAA7]" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center bg-white rounded-2xl border border-[#E3E0D8] space-y-2">
              <HelpCircle className="w-10 h-10 text-[#75AAA7] mx-auto" aria-hidden="true" />
              <h3 className="text-sm font-bold text-[#102A34]">No specific answer entry found</h3>
              <p className="text-xs text-[#556970]">
                Have a unique clinical or custom device requirement? Speak directly with our clinical team at 08062757180.
              </p>
              <button
                type="button"
                onClick={() => onOpenConsultation(searchQuery)}
                className="inline-flex items-center space-x-1.5 px-4 py-2 mt-2 rounded-lg bg-[#287A78] text-white font-bold text-xs cursor-pointer"
              >
                <span>Ask Our Clinicians Directly</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* GEO Local Clinic Callout Card */}
        <div className="mt-12 max-w-3xl mx-auto p-5 sm:p-6 bg-white rounded-2xl border border-[#287A78]/30 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#287A78]/15 border border-[#287A78]/30 flex items-center justify-center text-[#287A78] shrink-0 mt-0.5">
              <MapPin className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-[#102A34]">
                Local Clinical Centre: Gaur City Centre, Greater Noida West
              </h4>
              <p className="text-xs text-[#556970] mt-0.5">
                Shop LG-289 &amp; 298, Lower Ground Floor, near Char Murti Chowk. Step-free wheelchair access &amp; dedicated gait lab.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <a
              href={`tel:${COMPANY_CONFIG.phone.primaryRaw}`}
              className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-lg bg-[#287A78] hover:bg-[#206361] text-white text-xs font-bold transition-colors"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Call 08062757180</span>
            </a>
            {onOpenVisualizer && (
              <button
                type="button"
                onClick={onOpenVisualizer}
                className="inline-flex items-center space-x-1.5 px-3 py-2.5 rounded-lg border border-[#D5D0C3] hover:bg-[#F6F5F1] text-[#102A34] text-xs font-bold transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#287A78]" aria-hidden="true" />
                <span>AI Try-On</span>
              </button>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};

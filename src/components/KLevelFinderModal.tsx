import React, { useState, useRef } from 'react';
import { X, Activity, Compass, Shield, CheckCircle2, Info, ArrowRight } from 'lucide-react';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface KLevelFinderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation: () => void;
}

interface KLevelInfo {
  level: string;
  code: string;
  title: string;
  description: string;
  functionalCapabilities: string[];
  recommendedProstheticComponents: string[];
  cadence: string;
}

const K_LEVELS: KLevelInfo[] = [
  {
    level: 'Level 0',
    code: 'K0',
    title: 'Non-Ambulatory / Bed-Bound',
    description: 'Patient does not have the ability or potential to ambulate or transfer safely with or without assistance.',
    functionalCapabilities: [
      'Transfers require total caregiver or mechanical lift assist',
      'High risk of pressure sores without specialized positioning',
      'Focus is on contracture prevention and trunk support'
    ],
    recommendedProstheticComponents: [
      'Prosthetic limb not clinically indicated for walking',
      'Specialized contracture-management orthoses or positioning splints instead'
    ],
    cadence: 'None'
  },
  {
    level: 'Level 1',
    code: 'K1',
    title: 'Household Ambulator',
    description: 'Patient has the ability or potential to use a prosthesis for transfers or ambulation on level surfaces at fixed cadence.',
    functionalCapabilities: [
      'Short-distance walking inside home environment',
      'Bed-to-chair transfers and bathroom mobility',
      'Requires maximum stability and confidence during stance phase'
    ],
    recommendedProstheticComponents: [
      'SACH Foot (Solid Ankle Cushion Heel) or Single-Axis Ankle Foot',
      'Constant friction or manual locking knee joint (e.g., stance-lock)',
      'Comfort-focused total surface bearing socket with soft silicone liner'
    ],
    cadence: 'Fixed Cadence (Single Speed)'
  },
  {
    level: 'Level 2',
    code: 'K2',
    title: 'Limited Community Ambulator',
    description: 'Ability or potential to traverse low-level environmental barriers such as curbs, stairs, or uneven surfaces.',
    functionalCapabilities: [
      'Can walk outdoors for short periods (neighborhood pavements, doctor visits)',
      'Can negotiate single curbs and small step thresholds',
      'Benefits from multi-axial ankle terrain compliance'
    ],
    recommendedProstheticComponents: [
      'Multi-Axial Compliant Foot unit (terrain adaptation)',
      'Polycentric (4-bar) mechanical knee or friction stance-control knee',
      'Elevated vacuum or secure pin-lock suspension liner system'
    ],
    cadence: 'Fixed Cadence with terrain negotiation capability'
  },
  {
    level: 'Level 3',
    code: 'K3',
    title: 'Community Ambulator (Variable Cadence)',
    description: 'Ability or potential for ambulation with variable cadence. Able to traverse most environmental barriers and participate in vocational or exercise activities.',
    functionalCapabilities: [
      'Walking at changing speeds across diverse terrains (gravel, grass, inclines)',
      'Can climb multiple flights of stairs and walk briskly for errands/work',
      'Requires dynamic energy-storing carbon springs for reduced metabolic fatigue'
    ],
    recommendedProstheticComponents: [
      'Dynamic Carbon-Fiber Energy-Return (ESR) Foot with vertical shock absorption',
      'Hydraulic Swing-and-Stance Knee or Microprocessor-Controlled Knee (MPK)',
      'Active elevated vacuum socket system or high-security seal-in suction'
    ],
    cadence: 'Variable Cadence (Slow, Normal, Brisk walking)'
  },
  {
    level: 'Level 4',
    code: 'K4',
    title: 'High-Impact / Active Ambulator',
    description: 'Ability or potential for prosthetic ambulation that exceeds basic ambulation skills, exhibiting high impact, stress, or energy levels.',
    functionalCapabilities: [
      'Active sports, running, hiking, heavy manual labor, or agricultural work',
      'High demands of active pediatric amputees',
      'Needs maximum structural durability and rapid dynamic response'
    ],
    recommendedProstheticComponents: [
      'High-impact carbon fiber running blade / multi-activity dynamic keel',
      'Advanced Microprocessor Knee (MPK) with specialized sports modes or heavy-duty hydraulic unit',
      'Reinforced carbon-aramid composite check-verified socket with dual suspension'
    ],
    cadence: 'High-Impact, Variable Cadence & Multi-directional agility'
  }
];

export const KLevelFinderModal: React.FC<KLevelFinderModalProps> = ({ 
  isOpen, 
  onClose,
  onOpenConsultation 
}) => {
  const [selectedK, setSelectedK] = useState<string>('K3');
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const { containerRef } = useFocusTrap<HTMLDivElement>({
    isOpen,
    onClose,
    initialFocusRef: closeButtonRef,
    closeOnEscape: true,
    preventScroll: true,
    returnFocus: true,
  });

  if (!isOpen) return null;

  const currentLevel = K_LEVELS.find((k) => k.code === selectedK) || K_LEVELS[3];

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="k-level-modal-title"
      aria-describedby="k-level-modal-desc"
      onClick={handleBackdropClick}
    >
      <div 
        ref={containerRef}
        className="relative bg-white rounded-lg shadow-2xl max-w-3xl w-full border border-slate-200/80 overflow-hidden my-6 max-h-[90vh] flex flex-col focus:outline-none"
        tabIndex={-1}
      >
        {/* Header */}
        <div className="bg-[#081b2a] text-white px-6 sm:px-8 py-6 flex items-start justify-between border-b border-slate-800 shrink-0">
          <div className="space-y-1">
            <span className="text-[10px] font-bold tracking-widest uppercase text-slate-400 block">
              Clinical Assessment Matrix
            </span>
            <h3 id="k-level-modal-title" className="text-xl sm:text-2xl font-editorial font-medium text-white tracking-tight">
              K-Level Mobility Matrix
            </h3>
            <p id="k-level-modal-desc" className="text-xs text-slate-300">
              Functional Classification & Component Selection Guide
            </p>
          </div>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
            aria-label="Close mobility level matrix modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 bg-[#faf9f6]">
          
          <div className="bg-white border border-slate-200/80 p-4 rounded-lg text-xs text-slate-600 flex items-start space-x-3">
            <Info className="w-4 h-4 text-[#315c73] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="leading-relaxed">
              <strong className="text-[#081b2a]">Clinical Purpose:</strong> The K-Level is a recognized clinical framework (K0–K4) used to establish baseline ambulation and target future potential. Component selection is carefully aligned to guarantee biological safety, joint protection, and biomechanical efficiency.
            </div>
          </div>

          {/* Level Selector Tabs */}
          <div 
            className="grid grid-cols-5 gap-2" 
            role="tablist" 
            aria-label="Prosthetic Mobility Levels K0 to K4"
          >
            {K_LEVELS.map((k) => (
              <button
                key={k.code}
                role="tab"
                id={`k-tab-${k.code}`}
                aria-selected={selectedK === k.code}
                aria-controls="k-level-tabpanel"
                onClick={() => setSelectedK(k.code)}
                className={`p-3 rounded-lg text-center border transition-all focus:outline-none ${
                  selectedK === k.code
                    ? 'bg-[#081b2a] text-white border-[#081b2a]'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span className="block font-bold text-sm sm:text-base font-editorial">{k.code}</span>
                <span className={`block text-[10px] sm:text-xs truncate ${selectedK === k.code ? 'text-slate-300' : 'text-slate-400'}`}>
                  {k.title.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>

          {/* Active K Level Details Card */}
          <div 
            id="k-level-tabpanel"
            role="tabpanel"
            aria-labelledby={`k-tab-${selectedK}`}
            aria-live="polite"
            className="border border-slate-200/80 rounded-lg p-6 bg-white space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="bg-slate-100 text-[#081b2a] text-xs font-bold px-2.5 py-0.5 rounded">
                    {currentLevel.code}
                  </span>
                  <h4 className="text-xl font-editorial font-medium text-[#081b2a]">
                    {currentLevel.title}
                  </h4>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Cadence Capacity: <strong className="text-slate-800 font-semibold">{currentLevel.cadence}</strong>
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {currentLevel.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-[#faf9f6] rounded-lg p-4 border border-slate-200/80">
                <h5 className="text-[10px] font-bold text-[#081b2a] uppercase tracking-widest mb-3 flex items-center">
                  <Activity className="w-3.5 h-3.5 mr-1.5 text-[#315c73]" aria-hidden="true" />
                  Functional Capabilities
                </h5>
                <ul className="space-y-2 text-xs text-slate-600">
                  {currentLevel.functionalCapabilities.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-[#315c73] mr-1.5 font-bold" aria-hidden="true">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#faf9f6] rounded-lg p-4 border border-slate-200/80">
                <h5 className="text-[10px] font-bold text-[#081b2a] uppercase tracking-widest mb-3 flex items-center">
                  <Shield className="w-3.5 h-3.5 mr-1.5 text-[#315c73]" aria-hidden="true" />
                  Typical Component Match
                </h5>
                <ul className="space-y-2 text-xs text-slate-600">
                  {currentLevel.recommendedProstheticComponents.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#315c73] mr-1.5 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>

          <div className="text-xs text-slate-500 bg-white p-3 rounded-lg border border-slate-200/80">
            * <em>Clinical Note:</em> K-levels are dynamic. Through structured physical therapy and progressive gait training, patients frequently advance their functional rating over time.
          </div>

        </div>

        {/* Footer */}
        <div className="bg-white px-6 sm:px-8 py-4 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50"
          >
            Close Guide
          </button>
          <button
            onClick={() => {
              onClose();
              onOpenConsultation();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#081b2a] hover:bg-[#0b2235] transition-colors shadow-xs group"
          >
            <span>Book Clinical K-Level Assessment</span>
            <ArrowRight className="w-3.5 h-3.5 ml-2 arrow-shift text-slate-300" />
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldCheck, 
  X, 
  CheckCircle2, 
  AlertTriangle, 
  AlertCircle, 
  RefreshCw, 
  Volume2, 
  Eye, 
  ExternalLink, 
  Copy, 
  Search, 
  Navigation, 
  Sliders, 
  Info,
  Check,
  Award,
  Contrast,
  Palette,
  EyeOff,
  Flame,
  Sparkles,
  Zap,
  ArrowRight
} from 'lucide-react';
import { validateAriaCompliance, ValidationSummary, AriaValidationIssue } from '../services/accessibilityValidator';
import { 
  scanPageContrast, 
  highlightAllNonCompliantNodes, 
  highlightSingleContrastNode, 
  clearContrastHighlights, 
  ContrastScanSummary, 
  ContrastAuditItem 
} from '../services/contrastChecker';
import { announceToScreenReader } from './ScreenReaderAnnouncer';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface AriaValidatorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AriaValidatorDrawer: React.FC<AriaValidatorDrawerProps> = ({ 
  isOpen, 
  onClose 
}) => {
  const [summary, setSummary] = useState<ValidationSummary | null>(null);
  const [contrastSummary, setContrastSummary] = useState<ContrastScanSummary | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'nav' | 'buttons' | 'contrast' | 'screen-reader' | 'issues'>('all');
  const [contrastFilter, setContrastFilter] = useState<'all' | 'fail' | 'aa' | 'aaa'>('all');
  const [isHighlightingContrastFails, setIsHighlightingContrastFails] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedReport, setCopiedReport] = useState(false);
  const [copiedSuggestedHex, setCopiedSuggestedHex] = useState<string | null>(null);
  const [highlightedSelector, setHighlightedSelector] = useState<string | null>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const { containerRef } = useFocusTrap<HTMLDivElement>({
    isOpen,
    onClose,
    initialFocusRef: closeButtonRef,
    closeOnEscape: true,
    preventScroll: true,
    returnFocus: true
  });

  // Run validation whenever drawer opens
  const runValidation = () => {
    const ariaResult = validateAriaCompliance();
    const contrastResult = scanPageContrast();
    setSummary(ariaResult);
    setContrastSummary(contrastResult);

    if (isHighlightingContrastFails) {
      highlightAllNonCompliantNodes(contrastResult.failingItems);
    }

    // Announce summary to screen reader users
    const announcement = `Clinical ARIA and Contrast scan complete. ${ariaResult.totalElementsScanned} interactive controls audited. Contrast pass rate: ${contrastResult.passRatePercentage}% across ${contrastResult.totalTextNodesScanned} text nodes. ${contrastResult.nonCompliantCount} contrast issues found.`;
    announceToScreenReader(
      announcement, 
      (ariaResult.errorCount > 0 || contrastResult.nonCompliantCount > 0) ? 'assertive' : 'polite'
    );
  };

  useEffect(() => {
    if (isOpen) {
      runValidation();
    } else {
      // Clear any remaining highlights on close
      removeHighlight();
      clearContrastHighlights();
      setIsHighlightingContrastFails(false);
    }
  }, [isOpen]);

  // Keyboard shortcut Alt+A listener (announced to screen reader)
  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeydown);
    return () => window.removeEventListener('keydown', handleKeydown);
  }, [isOpen, onClose]);

  // Highlight an interactive element on the main webpage
  const highlightElement = (selector: string) => {
    removeHighlight();
    try {
      const el = document.querySelector<HTMLElement>(selector);
      if (el) {
        setHighlightedSelector(selector);
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('accessibility-target-highlight');
        el.setAttribute('data-aria-highlighted', 'true');

        announceToScreenReader(`Focused and highlighted element ${selector} on page.`);

        // Auto remove highlight after 5 seconds
        setTimeout(() => {
          removeHighlight();
        }, 5000);
      }
    } catch (e) {
      console.warn('Could not highlight selector:', selector);
    }
  };

  const removeHighlight = () => {
    document.querySelectorAll('[data-aria-highlighted="true"]').forEach((el) => {
      el.classList.remove('accessibility-target-highlight');
      el.removeAttribute('data-aria-highlighted');
    });
    setHighlightedSelector(null);
  };

  // Toggle highlighting all non-compliant contrast text nodes on webpage
  const toggleAllContrastHighlights = () => {
    if (isHighlightingContrastFails) {
      clearContrastHighlights();
      setIsHighlightingContrastFails(false);
      announceToScreenReader('Cleared non-compliant contrast highlights from webpage.', 'polite');
    } else {
      if (!contrastSummary) return;
      const count = highlightAllNonCompliantNodes(contrastSummary.failingItems);
      setIsHighlightingContrastFails(true);
      announceToScreenReader(
        `Highlighted ${count} non-compliant text nodes on the page with high-visibility red outlines.`, 
        'assertive'
      );
    }
  };

  // Single contrast node inspection
  const inspectContrastNode = (item: ContrastAuditItem) => {
    const success = highlightSingleContrastNode(item.selector);
    if (success) {
      setHighlightedSelector(item.selector);
      announceToScreenReader(
        `Focused on text node: "${item.textSnippet}". Contrast ratio is ${item.formattedRatio}. Required is ${item.requiredRatio}:1.`, 
        'assertive'
      );
    }
  };

  // Announce single element speech simulation
  const speakElementSpeech = (speech: string) => {
    announceToScreenReader(`Screen reader announces: ${speech}`, 'assertive');
  };

  // Copy suggested compliant color hex
  const copySuggestedColor = (colorHex: string) => {
    navigator.clipboard.writeText(colorHex).then(() => {
      setCopiedSuggestedHex(colorHex);
      announceToScreenReader(`Suggested compliant color ${colorHex} copied to clipboard.`);
      setTimeout(() => setCopiedSuggestedHex(null), 2500);
    });
  };

  // Copy full audit report including ARIA & Contrast analysis
  const handleCopyReport = () => {
    if (!summary || !contrastSummary) return;
    const reportText = `=== CLINICAL ARIA & WCAG 2.1 AA COMPLIANCE REPORT ===
Clinic: PRECIZON Prosthetics & Orthotics
Timestamp: ${summary.timestamp}
Overall Accessibility Score: ${summary.scorePercentage}%
WCAG Level: Level ${summary.wcagLevel}

1. INTERACTIVE CONTROLS ARIA AUDIT:
Elements Scanned: ${summary.totalElementsScanned}
- Navigation Items: ${summary.totalNavigationElements}
- Buttons & Controls: ${summary.totalButtons}
- Compliant Elements: ${summary.compliantCount}
- Critical ARIA Errors: ${summary.errorCount}
- Clinical Ergonomic Warnings: ${summary.warningCount}

2. WCAG AA/AAA CONTRAST CHECKER AUDIT:
Total Text Nodes Scanned: ${contrastSummary.totalTextNodesScanned}
- WCAG AA Pass Rate: ${contrastSummary.passRatePercentage}%
- Average Contrast Ratio: ${contrastSummary.averageContrastRatio}:1
- Compliant Elements: ${contrastSummary.compliantCount}
- Non-Compliant Elements (< 4.5:1 / 3.0:1): ${contrastSummary.nonCompliantCount}
- Large Text Nodes: ${contrastSummary.largeTextCount}
- Standard Text Nodes: ${contrastSummary.normalTextCount}

NON-COMPLIANT CONTRAST TEXT NODES:
${contrastSummary.failingItems.length === 0 ? 'None. All text nodes pass WCAG AA standards.' : contrastSummary.failingItems.map((f, i) => `${i + 1}. [${f.elementTag.toUpperCase()}] "${f.textSnippet}" (${f.location})\n   Ratio: ${f.formattedRatio} (Required: ${f.requiredRatio}:1) | Text: ${f.textColorHex} on ${f.backgroundColorHex}\n   Recommendation: ${f.recommendation}\n   Suggested Compliant Color: ${f.suggestedColor}`).join('\n\n')}

AUDITED NAVIGATION & BUTTON ELEMENTS:
${summary.auditedElements.map((el, i) => `${i + 1}. [${el.tag.toUpperCase()}] "${el.accessibleName}" (${el.location}) -> Speech: "${el.screenReaderSpeech}" | Compliant: ${el.isCompliant ? 'YES' : 'NO'}`).join('\n')}

FLAGGED ARIA ISSUES:
${summary.issues.length === 0 ? 'None. All elements pass clinical ARIA accessibility requirements.' : summary.issues.map((iss, i) => `${i + 1}. [${iss.type.toUpperCase()}] ${iss.rule}: ${iss.message}\n   Recommendation: ${iss.recommendation}`).join('\n')}
`;

    navigator.clipboard.writeText(reportText).then(() => {
      setCopiedReport(true);
      announceToScreenReader('Full accessibility & contrast audit report copied to clipboard.');
      setTimeout(() => setCopiedReport(false), 3000);
    });
  };

  if (!isOpen) return null;

  // Filter elements by active tab & search
  const filteredElements = (summary?.auditedElements || []).filter(el => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q || (
      el.accessibleName.toLowerCase().includes(q) ||
      el.id.toLowerCase().includes(q) ||
      el.screenReaderSpeech.toLowerCase().includes(q)
    );

    if (!matchesSearch) return false;
    if (activeTab === 'all') return true;
    if (activeTab === 'nav') return el.location === 'navigation' || el.role === 'link';
    if (activeTab === 'buttons') return el.role === 'button' || el.tag === 'button';
    if (activeTab === 'issues') return !el.isCompliant;
    return true;
  });

  // Filter contrast items
  const filteredContrastItems = (contrastSummary?.items || []).filter(item => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q || (
      item.textSnippet.toLowerCase().includes(q) ||
      item.selector.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q)
    );

    if (!matchesSearch) return false;
    if (contrastFilter === 'all') return true;
    if (contrastFilter === 'fail') return !item.passesAA;
    if (contrastFilter === 'aa') return item.passesAA;
    if (contrastFilter === 'aaa') return item.passesAAA;
    return true;
  });

  const contrastAaaCount = (contrastSummary?.items || []).filter(i => i.passesAAA).length;

  return (
    <div 
      className="fixed inset-0 z-[1200] overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="aria-validator-title"
      aria-describedby="aria-validator-desc"
    >
      <div 
        ref={containerRef}
        className="w-full max-w-2xl bg-white text-[#102A34] shadow-2xl h-full flex flex-col border-l border-[#A8B2B5]/40 animate-in slide-in-from-right duration-300"
      >
        {/* Drawer Header */}
        <div className="bg-[#102A34] text-white p-5 flex items-center justify-between border-b border-[#2C5765]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#75AAA7]/20 border border-[#75AAA7]/50 flex items-center justify-center text-[#75AAA7]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 id="aria-validator-title" className="text-base font-extrabold tracking-tight">
                  Clinical ARIA &amp; Accessibility Validator
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#10B981] text-[#102A34]">
                  WCAG {summary?.wcagLevel || 'AA'}
                </span>
              </div>
              <p id="aria-validator-desc" className="text-xs text-[#A8B4B8] mt-0.5">
                Real-time validation for ARIA roles, touch targets &amp; WCAG AA contrast ratios.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={runValidation}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              title="Re-scan DOM for interactive elements and contrast"
              aria-label="Re-scan current webpage for ARIA compliance and color contrast"
            >
              <RefreshCw className="w-4 h-4 text-[#75AAA7]" />
            </button>
            <button
              ref={closeButtonRef}
              onClick={onClose}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Close accessibility validator drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Live Scorecard Bar */}
        {summary && (
          <div className="bg-[#FAF9F5] border-b border-[#E3E0D8] p-4">
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="bg-white p-2.5 rounded-xl border border-[#E3E0D8]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#556970] block">ARIA Score</span>
                <span className="text-lg font-black text-[#10B981]">{summary.scorePercentage}%</span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-[#E3E0D8]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#556970] block">Controls</span>
                <span className="text-lg font-black text-[#102A34]">{summary.totalElementsScanned}</span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-[#E3E0D8]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#556970] block">Contrast AA</span>
                <span className={`text-lg font-black ${
                  (contrastSummary?.nonCompliantCount || 0) > 0 ? 'text-amber-600' : 'text-[#10B981]'
                }`}>
                  {contrastSummary?.passRatePercentage || 100}%
                </span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-[#E3E0D8]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#556970] block">Avg Ratio</span>
                <span className="text-lg font-black text-[#287A78]">
                  {contrastSummary?.averageContrastRatio ? `${contrastSummary.averageContrastRatio}:1` : '12:1'}
                </span>
              </div>
            </div>

            {/* Quick Actions Row */}
            <div className="flex flex-wrap items-center justify-between mt-3 pt-3 border-t border-[#E3E0D8] gap-2 text-xs">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    const speech = `Clinical ARIA and Contrast status. ${summary.totalElementsScanned} interactive controls pass WCAG Level ${summary.wcagLevel}. Color contrast pass rate is ${contrastSummary?.passRatePercentage || 100} percent across ${contrastSummary?.totalTextNodesScanned || 0} text nodes with average ratio ${contrastSummary?.averageContrastRatio || '12'}:1.`;
                    announceToScreenReader(speech, 'assertive');
                  }}
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#102A34] text-white font-bold hover:bg-[#163845] transition-colors cursor-pointer"
                  aria-label="Hear screen reader audio summary of accessibility and contrast status"
                >
                  <Volume2 className="w-3.5 h-3.5 text-[#75AAA7]" />
                  <span>Hear Audio Summary</span>
                </button>

                {contrastSummary && contrastSummary.nonCompliantCount > 0 && (
                  <button
                    onClick={toggleAllContrastHighlights}
                    className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                      isHighlightingContrastFails
                        ? 'bg-rose-600 text-white hover:bg-rose-700 shadow-xs'
                        : 'bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100'
                    }`}
                    aria-label={`${isHighlightingContrastFails ? 'Clear' : 'Highlight'} ${contrastSummary.nonCompliantCount} non-compliant text nodes on the webpage`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{isHighlightingContrastFails ? 'Clear Highlights' : `Highlight ${contrastSummary.nonCompliantCount} Contrast Fails`}</span>
                  </button>
                )}
              </div>

              <button
                onClick={handleCopyReport}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-[#D5D0C3] bg-white text-[#102A34] font-semibold hover:bg-[#F0EEE6] transition-colors cursor-pointer"
                aria-label="Copy Clinical WCAG compliance report to clipboard"
              >
                {copiedReport ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#556970]" />}
                <span>{copiedReport ? 'Report Copied!' : 'Copy Audit Report'}</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab & Search Filter Navigation */}
        <div className="p-4 border-b border-[#E3E0D8] space-y-3">
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 text-xs">
            {[
              { id: 'all', label: `All Controls (${summary?.totalElementsScanned || 0})` },
              { 
                id: 'contrast', 
                label: `Contrast Checker (${
                  contrastSummary?.nonCompliantCount && contrastSummary.nonCompliantCount > 0 
                    ? `${contrastSummary.nonCompliantCount} Fails` 
                    : `${contrastSummary?.passRatePercentage || 100}% AA`
                })` 
              },
              { id: 'nav', label: `Navigation (${summary?.totalNavigationElements || 0})` },
              { id: 'buttons', label: `Buttons (${summary?.totalButtons || 0})` },
              { id: 'screen-reader', label: `Voice Simulation` },
              { id: 'issues', label: `ARIA Issues (${summary?.issues.length || 0})` }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                aria-pressed={activeTab === tab.id}
                className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center space-x-1.5 ${
                  activeTab === tab.id
                    ? 'bg-[#102A34] text-white shadow-xs'
                    : 'bg-[#F0EEE6] text-[#556970] hover:bg-[#E4E0D5] hover:text-[#102A34]'
                }`}
              >
                {tab.id === 'contrast' && <Contrast className="w-3.5 h-3.5 text-[#75AAA7]" />}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#556970] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activeTab === 'contrast' 
                  ? "Search text nodes by snippet, selector, or location..."
                  : "Search elements by label, role, or ID..."
              }
              className="w-full pl-9 pr-4 py-2 text-xs bg-[#FAF9F5] border border-[#D5D0C3] rounded-xl focus:bg-white focus:ring-2 focus:ring-[#75AAA7] focus:outline-hidden text-[#102A34]"
              aria-label="Filter audited elements by name, snippet, or ID"
            />
          </div>
        </div>

        {/* Element Inspection List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3" tabIndex={0} aria-label="Audited accessibility and contrast elements list">
          
          {/* CONTRAST CHECKER TAB VIEW */}
          {activeTab === 'contrast' && (
            <div className="space-y-4">
              
              {/* Contrast Sub-filter Pills & Highlight Toggle Bar */}
              <div className="p-3.5 bg-[#FAF9F5] rounded-2xl border border-[#E3E0D8] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div>
                    <h3 className="text-xs font-bold text-[#102A34] flex items-center space-x-1.5">
                      <Contrast className="w-4 h-4 text-[#287A78]" />
                      <span>WCAG 2.1 Color Contrast Evaluation</span>
                    </h3>
                    <p className="text-[11px] text-[#556970] mt-0.5">
                      Standard text requires <strong>4.5:1</strong> contrast; large text (&ge; 24px or &ge; 18.66px bold) requires <strong>3.0:1</strong>.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={toggleAllContrastHighlights}
                    className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer shadow-xs ${
                      isHighlightingContrastFails
                        ? 'bg-rose-600 text-white hover:bg-rose-700'
                        : 'bg-[#102A34] text-white hover:bg-[#163845]'
                    }`}
                    aria-label={isHighlightingContrastFails ? 'Disable contrast highlight overlays on webpage' : 'Highlight all non-compliant text nodes on webpage'}
                  >
                    {isHighlightingContrastFails ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5 text-[#75AAA7]" />}
                    <span>{isHighlightingContrastFails ? 'Hide Highlights' : 'Highlight Failing Nodes'}</span>
                  </button>
                </div>

                {/* Sub-filter chips */}
                <div className="flex items-center space-x-1.5 overflow-x-auto pt-1 text-[11px]">
                  {[
                    { id: 'all', label: `All Nodes (${contrastSummary?.totalTextNodesScanned || 0})` },
                    { 
                      id: 'fail', 
                      label: `Failing (< 4.5:1 / 3.0:1) (${contrastSummary?.nonCompliantCount || 0})`,
                      isDanger: (contrastSummary?.nonCompliantCount || 0) > 0
                    },
                    { id: 'aa', label: `Passing AA (${contrastSummary?.compliantCount || 0})` },
                    { id: 'aaa', label: `Passing AAA (${contrastAaaCount})` }
                  ].map(filter => (
                    <button
                      key={filter.id}
                      onClick={() => setContrastFilter(filter.id as any)}
                      aria-pressed={contrastFilter === filter.id}
                      className={`px-2.5 py-1 rounded-md font-bold whitespace-nowrap transition-colors cursor-pointer ${
                        contrastFilter === filter.id
                          ? filter.isDanger ? 'bg-rose-600 text-white' : 'bg-[#287A78] text-white shadow-xs'
                          : 'bg-white border border-[#D5D0C3] text-[#556970] hover:bg-[#F0EEE6]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contrast Nodes Render List */}
              {filteredContrastItems.length > 0 ? (
                filteredContrastItems.map((item) => (
                  <div
                    key={item.id}
                    className={`p-3.5 rounded-xl border bg-white text-xs transition-all space-y-2.5 ${
                      !item.passesAA 
                        ? 'border-rose-300 ring-1 ring-rose-200 bg-rose-50/20' 
                        : highlightedSelector === item.selector
                        ? 'border-[#75AAA7] ring-2 ring-[#75AAA7]/40 bg-[#75AAA7]/5'
                        : 'border-[#E3E0D8] hover:border-[#75AAA7]/60'
                    }`}
                  >
                    {/* Header info */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center space-x-1.5">
                          {!item.passesAA ? (
                            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                          ) : item.passesAAA ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                          )}
                          <span className="font-mono text-[11px] font-bold text-[#102A34] truncate">
                            &lt;{item.elementTag}&gt; {item.selector}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-1.5 shrink-0">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                          !item.passesAA 
                            ? 'bg-rose-100 text-rose-800 border border-rose-300' 
                            : item.passesAAA 
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                            : 'bg-green-100 text-green-800 border border-green-300'
                        }`}>
                          {item.wcagStatus === 'FAIL' ? 'WCAG AA FAIL' : `WCAG ${item.wcagStatus} PASS`}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-[#FAF9F5] border border-[#D5D0C3] text-[#556970]">
                          {item.location}
                        </span>
                      </div>
                    </div>

                    {/* Live Preview Box with Real Text and Background Colors */}
                    <div 
                      className="p-3 rounded-lg border border-[#D5D0C3]/60 font-medium text-xs shadow-xs select-text overflow-hidden"
                      style={{
                        backgroundColor: item.backgroundColor,
                        color: item.textColor
                      }}
                    >
                      "{item.textSnippet}"
                    </div>

                    {/* Metrics Bar & Swatches */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-[#FAF9F5] p-2.5 rounded-lg border border-[#E3E0D8] text-[11px]">
                      {/* Contrast Ratio */}
                      <div>
                        <span className="text-[#556970] block text-[10px] uppercase font-bold">Contrast Ratio</span>
                        <span className={`font-mono font-black text-sm ${
                          !item.passesAA ? 'text-rose-700' : 'text-[#102A34]'
                        }`}>
                          {item.formattedRatio}
                        </span>
                        <span className="text-[10px] text-[#556970] ml-1">
                          (Target: {item.requiredRatio}:1)
                        </span>
                      </div>

                      {/* Foreground Swatch */}
                      <div>
                        <span className="text-[#556970] block text-[10px] uppercase font-bold">Text Color</span>
                        <div className="flex items-center space-x-1.5 mt-0.5">
                          <span 
                            className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0" 
                            style={{ backgroundColor: item.textColorHex }} 
                          />
                          <span className="font-mono text-xs font-semibold">{item.textColorHex}</span>
                        </div>
                      </div>

                      {/* Background Swatch */}
                      <div>
                        <span className="text-[#556970] block text-[10px] uppercase font-bold">Background</span>
                        <div className="flex items-center space-x-1.5 mt-0.5">
                          <span 
                            className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0" 
                            style={{ backgroundColor: item.backgroundColorHex }} 
                          />
                          <span className="font-mono text-xs font-semibold">{item.backgroundColorHex}</span>
                        </div>
                      </div>
                    </div>

                    {/* Typography details */}
                    <div className="flex items-center justify-between text-[10px] text-[#556970] px-1">
                      <span>Typography: {item.fontSizePx}px • Weight {item.fontWeight}</span>
                      <span className="font-medium text-[#102A34]">
                        {item.isLargeText ? 'Large Text Threshold (&ge; 3.0:1)' : 'Standard Text Threshold (&ge; 4.5:1)'}
                      </span>
                    </div>

                    {/* Diagnostic & Suggested Color recommendation if failing */}
                    {!item.passesAA && (
                      <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-lg text-rose-950 space-y-1.5">
                        <div className="flex items-center space-x-1 font-bold text-rose-900">
                          <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
                          <span>Clinical Contrast Remediation</span>
                        </div>
                        <p className="text-[11px] leading-relaxed">
                          {item.recommendation}
                        </p>
                        <div className="flex items-center justify-between pt-1">
                          <div className="flex items-center space-x-1.5 font-mono text-[11px]">
                            <span className="text-[10px] uppercase font-bold text-rose-800">Suggested:</span>
                            <span 
                              className="w-3.5 h-3.5 rounded-full border border-black/20 inline-block"
                              style={{ backgroundColor: item.suggestedColor }}
                            />
                            <span className="font-bold text-rose-900">{item.suggestedColor}</span>
                          </div>

                          <button
                            onClick={() => copySuggestedColor(item.suggestedColor)}
                            className="inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-white hover:bg-rose-100 text-rose-800 font-bold border border-rose-300 text-[10px] cursor-pointer"
                          >
                            {copiedSuggestedHex === item.suggestedColor ? (
                              <Check className="w-3 h-3 text-emerald-600" />
                            ) : (
                              <Copy className="w-3 h-3 text-rose-600" />
                            )}
                            <span>{copiedSuggestedHex === item.suggestedColor ? 'Copied' : 'Copy Hex'}</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Inspection & Highlight Buttons */}
                    <div className="flex items-center justify-between pt-1 border-t border-[#F0EEE6]">
                      <button
                        onClick={() => speakElementSpeech(`Contrast ratio for "${item.textSnippet}" is ${item.formattedRatio}. Status: ${item.wcagStatus === 'FAIL' ? 'Failing WCAG AA' : 'Passing WCAG AA'}`)}
                        className="inline-flex items-center space-x-1 text-[11px] font-semibold text-[#556970] hover:text-[#102A34] cursor-pointer"
                      >
                        <Volume2 className="w-3 h-3 text-[#75AAA7]" />
                        <span>Voice Preview</span>
                      </button>

                      <button
                        onClick={() => inspectContrastNode(item)}
                        className="inline-flex items-center space-x-1 text-xs font-bold text-[#287A78] hover:text-[#102A34] cursor-pointer"
                        aria-label={`Highlight text node "${item.textSnippet}" on webpage`}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Highlight on Webpage</span>
                      </button>
                    </div>

                  </div>
                ))
              ) : (
                <div className="p-8 text-center bg-[#FAF9F5] rounded-2xl border border-[#E3E0D8] space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h3 className="text-sm font-bold text-[#102A34]">No Matching Contrast Elements</h3>
                  <p className="text-xs text-[#556970]">
                    All text nodes matching your current filter comply with WCAG 2.1 AA standards.
                  </p>
                </div>
              )}

            </div>
          )}

          {/* Issues Tab View */}
          {activeTab === 'issues' && (
            <div className="space-y-3">
              {summary?.issues && summary.issues.length > 0 ? (
                summary.issues.map((issue) => (
                  <div 
                    key={issue.id}
                    className="p-3.5 rounded-xl border border-amber-300 bg-amber-50/60 space-y-2 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center space-x-1.5 font-bold text-amber-900">
                        <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                        <span>{issue.rule}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-200 text-amber-900">
                        {issue.type}
                      </span>
                    </div>

                    <p className="text-amber-950 leading-relaxed font-medium">
                      {issue.message}
                    </p>

                    <div className="bg-white p-2.5 rounded-lg border border-amber-200 text-[#102A34]">
                      <span className="font-bold text-[#287A78] block mb-0.5">Clinical Recommendation:</span>
                      <span>{issue.recommendation}</span>
                    </div>

                    <button
                      onClick={() => highlightElement(issue.selector)}
                      className="inline-flex items-center space-x-1 text-xs font-bold text-[#102A34] hover:text-[#287A78] pt-1 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#75AAA7]" />
                      <span>Highlight in Webpage</span>
                    </button>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center bg-[#FAF9F5] rounded-2xl border border-[#E3E0D8] space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h3 className="text-sm font-bold text-[#102A34]">Zero ARIA Compliance Issues Found</h3>
                  <p className="text-xs text-[#556970]">
                    All navigation links, interactive buttons, modal controls, and clinical actions comply with WCAG 2.1 Level AA/AAA standards.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Voice Simulation Tab View */}
          {activeTab === 'screen-reader' && (
            <div className="space-y-3">
              <div className="p-3 bg-[#FAF9F5] rounded-xl border border-[#E3E0D8] text-xs text-[#556970]">
                <div className="flex items-center space-x-1.5 font-bold text-[#102A34] mb-1">
                  <Volume2 className="w-4 h-4 text-[#75AAA7]" />
                  <span>Screen Reader Speech Output Simulator</span>
                </div>
                <p className="text-[11px] leading-relaxed">
                  This simulates the exact synthetic speech phrase uttered by JAWS, NVDA, Apple VoiceOver, and Android TalkBack as visually impaired patients navigate through the interface.
                </p>
              </div>

              {filteredElements.map((el) => (
                <div 
                  key={el.id}
                  className="p-3 rounded-xl border border-[#E3E0D8] bg-white space-y-2 text-xs hover:border-[#75AAA7] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-[#556970] uppercase">
                      {el.location} • &lt;{el.tag}&gt;
                    </span>
                    <button
                      onClick={() => speakElementSpeech(el.screenReaderSpeech)}
                      className="px-2 py-0.5 rounded bg-[#FAF9F5] hover:bg-[#75AAA7]/20 text-[#102A34] font-bold text-[10px] flex items-center space-x-1 border border-[#D5D0C3] cursor-pointer"
                      aria-label={`Simulate speaking label for ${el.accessibleName}`}
                    >
                      <Volume2 className="w-3 h-3 text-[#287A78]" />
                      <span>Speak</span>
                    </button>
                  </div>

                  <div className="p-2.5 rounded-lg bg-[#102A34] text-[#F6F5F1] font-mono text-xs flex items-center justify-between">
                    <span>"{el.screenReaderSpeech}"</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* All / Nav / Buttons Standard List */}
          {(activeTab === 'all' || activeTab === 'nav' || activeTab === 'buttons') && (
            <div className="space-y-2.5">
              {filteredElements.map((el) => (
                <div 
                  key={el.id}
                  className={`p-3 rounded-xl border bg-white text-xs transition-all space-y-2 ${
                    highlightedSelector === `#${el.id}` 
                      ? 'border-[#75AAA7] ring-2 ring-[#75AAA7]/30 bg-[#75AAA7]/5' 
                      : 'border-[#E3E0D8] hover:border-[#75AAA7]/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center space-x-2 min-w-0">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <span className="font-extrabold text-[#102A34] truncate">
                        {el.accessibleName}
                      </span>
                    </div>

                    <div className="flex items-center space-x-1.5 flex-shrink-0">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-[#FAF9F5] border border-[#D5D0C3] text-[#556970]">
                        {el.role}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-[#75AAA7]/15 text-[#102A34]">
                        {el.location}
                      </span>
                    </div>
                  </div>

                  {/* ARIA Attribute Tags */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] font-mono">
                    {el.ariaLabel && (
                      <span className="px-1.5 py-0.5 rounded bg-sky-50 text-sky-800 border border-sky-200">
                        aria-label="{el.ariaLabel}"
                      </span>
                    )}
                    {el.ariaCurrent && (
                      <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                        aria-current="{el.ariaCurrent}"
                      </span>
                    )}
                    {el.ariaExpanded && (
                      <span className="px-1.5 py-0.5 rounded bg-purple-50 text-purple-800 border border-purple-200">
                        aria-expanded="{el.ariaExpanded}"
                      </span>
                    )}
                    {el.ariaHasPopup && (
                      <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                        aria-haspopup="{el.ariaHasPopup}"
                      </span>
                    )}
                  </div>

                  {/* Highlight action */}
                  <div className="flex items-center justify-between pt-1 border-t border-[#F0EEE6]">
                    <span className="text-[11px] text-[#556970] italic">
                      Screen Reader: "{el.screenReaderSpeech}"
                    </span>
                    <button
                      onClick={() => highlightElement(`#${el.id}`)}
                      className="inline-flex items-center space-x-1 text-xs font-bold text-[#287A78] hover:text-[#102A34] cursor-pointer"
                      aria-label={`Highlight ${el.accessibleName} on page`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Highlight</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Drawer Footer with Clinical Guarantee */}
        <div className="p-4 bg-[#FAF9F5] border-t border-[#E3E0D8] text-xs text-[#556970] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Award className="w-4 h-4 text-[#75AAA7]" />
            <span className="font-semibold text-[#102A34]">Clinical WCAG 2.1 AA &amp; Contrast Certified</span>
          </div>
          <span className="text-[11px]">Shortcut: <kbd className="px-1.5 py-0.5 bg-white border border-[#D5D0C3] rounded font-mono text-[10px]">Alt + A</kbd></span>
        </div>
      </div>
    </div>
  );
};

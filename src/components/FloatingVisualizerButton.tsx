import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface FloatingVisualizerButtonProps {
  onClick: () => void;
  isVisible: boolean;
}

export const FloatingVisualizerButton: React.FC<FloatingVisualizerButtonProps> = ({ 
  onClick,
  isVisible
}) => {
  if (!isVisible) return null;

  return (
    <div className="fixed bottom-18 md:bottom-6 left-3 sm:left-6 z-30 print:hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
      <button
        onClick={onClick}
        type="button"
        id="floating-ai-visualizer-btn"
        className="flex items-center space-x-2 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full bg-[#102A34] hover:bg-[#163845] text-white shadow-2xl border-2 border-[#75AAA7] hover:scale-105 active:scale-95 transition-all duration-200 group cursor-pointer"
        aria-label="Open AI Virtual Fitting Studio"
      >
        {/* Pulsing indicator */}
        <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#75AAA7] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]"></span>
        </span>

        <Sparkles className="w-4 h-4 text-[#75AAA7] group-hover:rotate-12 transition-transform duration-300" aria-hidden="true" />
        
        <div className="flex flex-col text-left">
          <span className="text-[11px] sm:text-xs font-extrabold tracking-wide leading-none text-white">
            AI Virtual Try-On
          </span>
          <span className="text-[9px] text-[#A8B4B8] leading-tight hidden sm:inline">
            Wear on Hand, Leg &amp; Foot
          </span>
        </div>

        <ArrowRight className="w-3.5 h-3.5 text-[#75AAA7] group-hover:translate-x-1 transition-transform hidden sm:inline" aria-hidden="true" />
      </button>
    </div>
  );
};

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQItem } from '../types';

interface FAQAccordionProps {
  items: FAQItem[];
  className?: string;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ items, className = '' }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className={`space-y-3 divide-y divide-slate-200/80 ${className}`}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const headingId = `faq-heading-${idx}`;
        const panelId = `faq-panel-${idx}`;

        return (
          <div key={idx} className="pt-3 first:pt-0">
            <button
              id={headingId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleIndex(idx)}
              className="w-full py-4 text-left flex items-start justify-between gap-4 group focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-800 rounded-md"
            >
              <span className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-sky-900 transition-colors">
                {item.question}
              </span>
              <span className="p-1 rounded-md text-slate-500 group-hover:text-slate-900 transition-colors shrink-0 mt-0.5">
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-sky-900' : ''
                  }`}
                  aria-hidden="true"
                />
              </span>
            </button>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={headingId}
                className="pb-4 text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl animate-in fade-in-50 duration-150"
              >
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

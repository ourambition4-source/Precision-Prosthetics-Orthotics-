import React, { useRef } from 'react';
import { X, CheckCircle2, ArrowRight, MessageSquare, ExternalLink, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface ProductQuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onViewFullProduct: (product: Product) => void;
  onAskAboutProduct: (productName: string) => void;
  onTryOnProduct?: (product: Product) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  isOpen,
  onClose,
  onViewFullProduct,
  onAskAboutProduct,
  onTryOnProduct
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const { containerRef } = useFocusTrap<HTMLDivElement>({
    isOpen,
    onClose,
    initialFocusRef: closeBtnRef,
    closeOnEscape: true,
    preventScroll: true,
    returnFocus: true
  });

  if (!isOpen || !product) return null;

  return (
    <div 
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-[#102A34]/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div 
        ref={containerRef}
        className="bg-[#F6F5F1] text-[#15282F] rounded-2xl shadow-2xl border border-[#A8B2B5]/30 w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#102A34] text-[#F6F5F1] flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs">
            <span className="px-2.5 py-0.5 rounded-full font-semibold bg-[#287A78]/30 text-[#75AAA7] border border-[#287A78]/50">
              {product.category}
            </span>
            <span className="text-[#A8B2B5]">•</span>
            <span className="text-[#A8B2B5]">Clinical Device</span>
          </div>
          <button
            ref={closeBtnRef}
            onClick={onClose}
            className="p-1 rounded-lg text-[#A8B2B5] hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close quick view"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
            <div className="aspect-4/3 bg-white rounded-xl overflow-hidden border border-[#A8B2B5]/30">
              <img
                src={product.featuredImage}
                alt={product.imageAltText || product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="space-y-3">
              <h3 id="quick-view-title" className="text-lg sm:text-xl font-bold text-[#102A34] leading-tight">
                {product.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#5D6B70] leading-relaxed">
                {product.shortDescription}
              </p>
              {product.material && (
                <div className="pt-2 border-t border-[#A8B2B5]/20 text-xs">
                  <span className="text-[#5D6B70] block font-medium">Composition</span>
                  <span className="text-[#102A34]">{product.material}</span>
                </div>
              )}
            </div>
          </div>

          {/* Key Features */}
          {product.keyFeatures && product.keyFeatures.length > 0 && (
            <div className="bg-white p-4 rounded-xl border border-[#A8B2B5]/30">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#287A78] mb-3">
                Key Clinical Features
              </h4>
              <ul className="space-y-2 text-xs text-[#15282F]">
                {product.keyFeatures.slice(0, 3).map((feat, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-[#287A78] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Actions Footer */}
        <div className="px-6 py-4 bg-white border-t border-[#A8B2B5]/30 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => {
                onClose();
                onViewFullProduct(product);
              }}
              className="flex-1 sm:flex-none inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-xs font-bold text-[#102A34] bg-[#EDF2F1] hover:bg-[#A8B2B5]/30 transition-colors border border-[#A8B2B5]/40"
            >
              <span>View Full Specs</span>
              <ExternalLink className="w-3.5 h-3.5 ml-1.5 text-[#5D6B70]" />
            </button>

            {onTryOnProduct && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onTryOnProduct(product);
                }}
                className="flex-1 sm:flex-none inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-xs font-bold text-[#102A34] bg-[#75AAA7] hover:bg-[#5E9592] transition-colors shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                <span>Wear on Limb</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onAskAboutProduct(product.name);
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-xs font-bold text-[#F6F5F1] bg-[#102A34] hover:bg-[#15282F] transition-colors shadow-xs"
          >
            <MessageSquare className="w-3.5 h-3.5 mr-1.5 text-[#287A78]" />
            <span>Ask About This Product</span>
          </button>
        </div>
      </div>
    </div>
  );
};

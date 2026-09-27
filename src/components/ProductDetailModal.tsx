import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  Layers, 
  Sparkles, 
  Calendar, 
  Phone, 
  Info,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { Product } from '../types';
import { productStore } from '../services/productStore';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct?: (product: Product) => void;
  onOpenConsultation: (productName?: string) => void;
  onTryOnProduct?: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
  onSelectProduct,
  onOpenConsultation,
  onTryOnProduct
}) => {
  const [activeImage, setActiveImage] = useState<string>('');

  if (!isOpen || !product) return null;

  const currentImage = activeImage || product.featuredImage;
  const allImages = [product.featuredImage, ...(product.additionalImages || [])].filter(Boolean);

  const relatedProducts = productStore
    .getPublished()
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl my-8 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
        role="dialog"
      >
        {/* Header Bar */}
        <div className="px-6 py-4 bg-[#081b2a] text-white flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs">
            <span className="px-2.5 py-0.5 rounded-full font-semibold bg-sky-500/20 text-sky-400 border border-sky-400/30">
              {product.category}
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-300 font-medium">Custom Clinical Device</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 overflow-y-auto flex-1 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Images */}
            <div className="lg:col-span-5 space-y-3">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 aspect-4/3 relative shadow-xs">
                <img
                  src={currentImage}
                  alt={product.imageAltText || product.name}
                  className="w-full h-full object-cover transition-all duration-300"
                  referrerPolicy="no-referrer"
                />
                {product.featured && (
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#081b2a]/90 text-amber-400 border border-amber-400/30 backdrop-blur-xs">
                    ★ Featured Solution
                  </span>
                )}
              </div>

              {allImages.length > 1 && (
                <div className="flex space-x-2 overflow-x-auto pb-1">
                  {allImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(img)}
                      className={`w-16 h-16 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all ${
                        currentImage === img ? 'border-sky-600 scale-95' : 'border-slate-200 hover:border-slate-300 opacity-70'
                      }`}
                    >
                      <img src={img} alt="Thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              )}

              {/* Verified Clinical Protocol Notice */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
                <div className="flex items-center space-x-1.5 font-bold text-slate-800">
                  <ShieldCheck className="w-4 h-4 text-sky-600" />
                  <span>Clinical Customization Guarantee</span>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-500">
                  Fitted exclusively through 3D optical scanning, diagnostic transparent check socket evaluation, and computerized gait lab alignment.
                </p>
              </div>
            </div>

            {/* Right: Device Specs & Info */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-slate-900 leading-snug">
                  {product.name}
                </h1>
                <p className="text-xs md:text-sm text-slate-600 mt-2 leading-relaxed">
                  {product.shortDescription}
                </p>
              </div>

              {/* Indication */}
              {product.indication && (
                <div className="p-3.5 bg-sky-50/70 border border-sky-100 rounded-xl text-xs text-sky-950 leading-relaxed">
                  <strong className="font-bold text-sky-900 block mb-0.5">Clinical Indication:</strong>
                  {product.indication}
                </div>
              )}

              {/* Key Features */}
              {product.keyFeatures && product.keyFeatures.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                    Key Features & Biomechanical Benefits
                  </h3>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {product.keyFeatures.map((feat, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Specs Table */}
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-200 text-xs">
                {product.material && (
                  <div>
                    <span className="text-slate-400 block text-[11px]">Material Composition</span>
                    <span className="font-semibold text-slate-800">{product.material}</span>
                  </div>
                )}
                {product.availableSizes && (
                  <div>
                    <span className="text-slate-400 block text-[11px]">Sizes / Capacity</span>
                    <span className="font-semibold text-slate-800">{product.availableSizes}</span>
                  </div>
                )}
                {product.side && product.side !== 'Not Applicable' && (
                  <div>
                    <span className="text-slate-400 block text-[11px]">Anatomical Configuration</span>
                    <span className="font-semibold text-slate-800">{product.side}</span>
                  </div>
                )}
                {product.suitableFor && (
                  <div>
                    <span className="text-slate-400 block text-[11px]">Patient Mobility Range</span>
                    <span className="font-semibold text-slate-800">{product.suitableFor}</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 flex flex-col sm:flex-row items-center gap-3">
                {onTryOnProduct && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onTryOnProduct(product);
                    }}
                    className="w-full sm:w-auto px-5 py-3 bg-[#75AAA7] hover:bg-[#5E9592] text-[#102A34] rounded-xl text-xs font-bold shadow-md transition-all inline-flex items-center justify-center space-x-2"
                  >
                    <Sparkles className="w-4 h-4 text-[#102A34]" />
                    <span>Wear on My Limb (AI Try-On)</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenConsultation(product.name);
                  }}
                  className="w-full sm:w-auto flex-1 px-5 py-3 bg-[#081b2a] hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-md transition-all inline-flex items-center justify-center space-x-2"
                >
                  <Calendar className="w-4 h-4 text-sky-400" />
                  <span>Book Consultation for this Device</span>
                </button>
              </div>
            </div>
          </div>

          {/* Full description and care instructions */}
          {(product.description || product.careInstructions) && (
            <div className="pt-6 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-700">
              {product.description && (
                <div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                    Detailed Clinical Profile
                  </h3>
                  <p className="leading-relaxed whitespace-pre-line text-slate-600">
                    {product.description}
                  </p>
                </div>
              )}

              {product.careInstructions && (
                <div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                    Care & Maintenance Protocol
                  </h3>
                  <p className="leading-relaxed whitespace-pre-line text-slate-600">
                    {product.careInstructions}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Related Devices */}
          {relatedProducts.length > 0 && (
            <div className="pt-6 border-t border-slate-200">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
                Related {product.category} Solutions
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {relatedProducts.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => {
                      if (onSelectProduct) onSelectProduct(rel);
                    }}
                    className="p-3 rounded-xl border border-slate-200 hover:border-sky-400 bg-slate-50/50 hover:bg-white cursor-pointer transition-all flex items-center space-x-3 group"
                  >
                    <img
                      src={rel.featuredImage}
                      alt={rel.name}
                      className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs font-semibold text-slate-900 group-hover:text-sky-700 truncate">
                        {rel.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 truncate">{rel.category}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 flex-shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

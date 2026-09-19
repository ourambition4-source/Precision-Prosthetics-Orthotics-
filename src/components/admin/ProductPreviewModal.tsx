import React from 'react';
import { 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  Layers, 
  Calendar, 
  Phone, 
  Info,
  Sparkles,
  Award
} from 'lucide-react';
import { Product } from '../../types';

interface ProductPreviewModalProps {
  isOpen: boolean;
  product: Partial<Product> | null;
  onClose: () => void;
}

export const ProductPreviewModal: React.FC<ProductPreviewModalProps> = ({
  isOpen,
  product,
  onClose
}) => {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl my-8 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
        role="dialog"
      >
        {/* Banner */}
        <div className="px-6 py-3 bg-[#081b2a] text-slate-200 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold text-white">Live Website Preview Mode</span>
            <span className="text-slate-400">({product.status === 'published' ? 'Published' : 'Draft'})</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 overflow-y-auto flex-1 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Product Images */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 aspect-4/3 relative shadow-xs">
                <img
                  src={product.featuredImage || 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800'}
                  alt={product.name || 'Product preview'}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {product.featured && (
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold bg-[#081b2a] text-amber-400 border border-amber-400/30">
                    ★ Featured Device
                  </span>
                )}
              </div>

              {product.additionalImages && product.additionalImages.length > 0 && (
                <div className="grid grid-cols-3 gap-2">
                  {product.additionalImages.map((img, idx) => (
                    <div key={idx} className="rounded-lg overflow-hidden border border-slate-200 aspect-video">
                      <img
                        src={img}
                        alt="Gallery preview"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Info */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-100 text-sky-800">
                    {product.category || 'Prosthetics'}
                  </span>
                  {product.side && product.side !== 'Not Applicable' && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700">
                      Side: {product.side}
                    </span>
                  )}
                </div>

                <h1 className="text-xl md:text-2xl font-bold text-slate-900 leading-tight">
                  {product.name || 'Untitled Clinical Product'}
                </h1>
                
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {product.shortDescription || 'No short description provided.'}
                </p>
              </div>

              {/* Indication */}
              {product.indication && (
                <div className="p-3.5 bg-sky-50/70 border border-sky-100 rounded-xl text-xs text-sky-900 leading-relaxed">
                  <strong className="font-bold text-sky-950 block mb-0.5">Clinical Indication:</strong>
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

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-200 text-xs">
                {product.material && (
                  <div>
                    <span className="text-slate-400 block text-[11px]">Material Composition</span>
                    <span className="font-semibold text-slate-800">{product.material}</span>
                  </div>
                )}
                {product.availableSizes && (
                  <div>
                    <span className="text-slate-400 block text-[11px]">Sizes / Weight Ratings</span>
                    <span className="font-semibold text-slate-800">{product.availableSizes}</span>
                  </div>
                )}
              </div>

              {/* Consultation CTA Banner */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-[#081b2a] to-[#123652] text-white flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md">
                <div>
                  <h4 className="text-xs font-bold text-slate-100">Prescription & Custom Fitting</h4>
                  <p className="text-[11px] text-slate-300">
                    Includes dynamic check socket diagnostics & gait calibration.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white rounded-lg text-xs font-bold whitespace-nowrap transition-colors"
                >
                  Book Clinical Assessment
                </button>
              </div>
            </div>
          </div>

          {/* Full description & care */}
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
        </div>
      </div>
    </div>
  );
};

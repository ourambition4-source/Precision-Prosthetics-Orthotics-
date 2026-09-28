import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  Layers, 
  ShieldCheck, 
  Sparkles, 
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { NavTab, Product, ProductCategory } from '../types';
import { productStore } from '../services/productStore';
import { ProductQuickViewModal } from '../components/ProductQuickViewModal';

interface ProductsViewProps {
  setActiveTab: (tab: NavTab) => void;
  onOpenConsultation: () => void;
}

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Prosthetics',
  'Orthotics',
  'Rehabilitation',
  'Pediatric & Spinal',
  'Components',
  'Accessories'
];

export const ProductsView: React.FC<ProductsViewProps> = ({
  setActiveTab,
  onOpenConsultation
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [selectedSide, setSelectedSide] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    setProducts(productStore.getPublished());
    const unsub = productStore.subscribe(() => {
      setProducts(productStore.getPublished());
    });
    // Retry the cloud hydration when visitors open the catalog. This keeps
    // products published by an admin visible even if the initial store boot
    // request completed before this view mounted or was temporarily offline.
    void productStore.syncFromCloud();
    return unsub;
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSide = selectedSide === 'all' || p.side === selectedSide || p.side === 'Bilateral';
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || (
        p.name.toLowerCase().includes(q) ||
        (p.indication && p.indication.toLowerCase().includes(q)) ||
        (p.material && p.material.toLowerCase().includes(q)) ||
        (p.shortDescription && p.shortDescription.toLowerCase().includes(q))
      );

      return matchesCategory && matchesSide && matchesSearch;
    });
  }, [products, selectedCategory, selectedSide, searchQuery]);

  return (
    <div className="bg-[#F6F5F1] min-h-screen py-12 lg:py-16 space-y-12">
      
      {/* 1. Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#102A34] text-[#F6F5F1] rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-md">
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-[#75AAA7] uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>Medical-Grade Clinical Solutions</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium tracking-tight text-[#F6F5F1] leading-tight">
              Prosthetics, Orthotics &amp; Rehabilitation Devices
            </h1>

            <p className="text-sm sm:text-base text-[#A8B2B5] leading-relaxed max-w-2xl font-normal">
              Explore our comprehensive range of custom-fabricated lower &amp; upper limb prostheses, spinal orthoses, dynamic carbon AFOs, and assistive mobility technologies.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-[#A8B2B5]">
              <span className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-[#75AAA7]" />
                <span className="text-[#F6F5F1]">Diagnostic Check Socket Protocols</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4 text-[#75AAA7]" />
                <span className="text-[#F6F5F1]">Custom Molded to Patient Anatomy</span>
              </span>
              <span>•</span>
              <button
                onClick={() => setActiveTab('visualizer')}
                className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#75AAA7] text-[#102A34] font-bold hover:bg-[#5E9592] transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Try On Virtually on Hand or Leg</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Filters & Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#A8B2B5]/30 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#5D6B70] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by device name, clinical indication (e.g., foot drop, stroke, amputation)..."
                className="w-full pl-10 pr-4 py-2.5 text-xs bg-[#F6F5F1] border border-[#A8B2B5]/40 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#287A78] focus:outline-hidden transition-all text-[#15282F]"
              />
            </div>

            {/* Side Selection */}
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold text-[#5D6B70] whitespace-nowrap">Side / Laterality:</span>
              <select
                value={selectedSide}
                onChange={(e) => setSelectedSide(e.target.value)}
                className="px-3 py-2 text-xs bg-[#F6F5F1] border border-[#A8B2B5]/40 rounded-xl text-[#15282F] font-medium focus:ring-2 focus:ring-[#287A78] focus:outline-hidden"
              >
                <option value="all">All Sides</option>
                <option value="Left">Left</option>
                <option value="Right">Right</option>
                <option value="Bilateral">Bilateral</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-1 pt-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#102A34] text-[#F6F5F1] shadow-xs'
                    : 'bg-[#EDF2F1] hover:bg-[#A8B2B5]/30 text-[#15282F]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#A8B2B5]/30 p-12 text-center text-[#5D6B70] space-y-3">
            <Layers className="w-10 h-10 mx-auto text-[#A8B2B5]" />
            <h3 className="text-base font-bold text-[#102A34]">No clinical devices found</h3>
            <p className="text-xs text-[#5D6B70] max-w-md mx-auto">
              No products matched your search or category filter. Try clearing your search term.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedSide('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-[#EDF2F1] hover:bg-[#A8B2B5]/30 text-[#102A34] rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className="bg-white rounded-2xl border border-[#A8B2B5]/30 shadow-xs hover:shadow-md hover:border-[#287A78] transition-all flex flex-col justify-between overflow-hidden group cursor-pointer"
              >
                <div>
                  {/* Image Container */}
                  <div className="aspect-[4/3] w-full bg-[#EDF2F1] relative overflow-hidden">
                    <img
                      src={product.featuredImage}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/95 text-[#102A34] shadow-xs backdrop-blur-xs">
                        {product.category}
                      </span>
                    </div>
                    {product.side && (
                      <div className="absolute top-3 right-3">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#102A34]/85 text-[#F6F5F1] backdrop-blur-xs">
                          {product.side}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Body Info */}
                  <div className="p-6 space-y-3">
                    <h3 className="text-base font-bold text-[#102A34] group-hover:text-[#287A78] transition-colors leading-snug">
                      {product.name}
                    </h3>

                    <p className="text-xs text-[#5D6B70] line-clamp-2 leading-relaxed">
                      {product.shortDescription}
                    </p>

                    {product.indication && (
                      <div className="bg-[#F6F5F1] p-2.5 rounded-xl border border-[#A8B2B5]/20 text-[11px] text-[#5D6B70]">
                        <span className="font-bold text-[#102A34]">Indication: </span>
                        <span>{product.indication}</span>
                      </div>
                    )}

                    {product.material && (
                      <div className="text-[11px] text-[#5D6B70]">
                        <span className="font-semibold text-[#102A34]">Material: </span>
                        <span>{product.material}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div className="px-6 py-3.5 bg-[#EDF2F1]/50 border-t border-[#A8B2B5]/20 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#102A34] group-hover:text-[#287A78] transition-colors inline-flex items-center">
                    <span>Clinical Specs</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5 text-[#5D6B70] group-hover:translate-x-0.5 group-hover:text-[#287A78] transition-all" />
                  </span>
                  
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveTab('visualizer');
                    }}
                    className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-[#102A34] text-[#F6F5F1] hover:bg-[#287A78] transition-colors flex items-center space-x-1"
                  >
                    <Sparkles className="w-3 h-3 text-[#75AAA7]" />
                    <span>Wear on Limb</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Consultation Bottom Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#102A34] text-[#F6F5F1] rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-editorial font-medium">
              Need assistance determining the appropriate prescription device?
            </h3>
            <p className="text-xs sm:text-sm text-[#A8B2B5] leading-relaxed">
              Our certified Prosthetist-Orthotists perform comprehensive biomechanical examinations, 3D laser casting, and diagnostic check socket trials at Gaur City Centre, Greater Noida.
            </p>
          </div>

          <button
            onClick={onOpenConsultation}
            className="px-6 py-3.5 bg-[#F6F5F1] hover:bg-white text-[#102A34] rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-xs whitespace-nowrap cursor-pointer"
          >
            Schedule Assessment
          </button>
        </div>
      </section>

      {/* Product Quick View Modal */}
      <ProductQuickViewModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onViewFullProduct={(prod) => {
          setSelectedProduct(null);
          onOpenConsultation();
        }}
        onAskAboutProduct={(name) => {
          setSelectedProduct(null);
          onOpenConsultation();
        }}
      />
    </div>
  );
};

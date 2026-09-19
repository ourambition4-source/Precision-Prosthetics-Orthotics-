import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Activity, 
  Sparkles, 
  SlidersHorizontal,
  ChevronRight,
  Info
} from 'lucide-react';
import { NavTab, Product, ProductCategory, ProductSide } from '../types';
import { productStore } from '../services/productStore';
import { ProductDetailModal } from '../components/ProductDetailModal';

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
    // Only fetch published products for public catalog
    setProducts(productStore.getPublished());
    const unsub = productStore.subscribe(() => {
      setProducts(productStore.getPublished());
    });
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
    <div className="bg-[#faf9f6] min-h-screen py-12 lg:py-16 space-y-12">
      {/* 1. Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#081b2a] text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-md">
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-sky-300 uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>Medical-Grade Clinical Solutions</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-medium tracking-tight text-white leading-tight">
              Prosthetics, Orthotics & Rehabilitation Devices
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl font-normal">
              Explore our comprehensive range of custom-fabricated lower & upper limb prostheses, spinal orthoses, dynamic carbon AFOs, and assistive mobility technologies.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <span className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Diagnostic Check Socket Protocols</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4 text-sky-400" />
                <span>Custom Molded to Patient Anatomy</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Filters & Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/90 shadow-2xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by device name, clinical indication (e.g., foot drop, stroke, amputation)..."
                className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-sky-500 focus:outline-hidden transition-all text-slate-800"
              />
            </div>

            {/* Side Selection */}
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">Side / Laterality:</span>
              <select
                value={selectedSide}
                onChange={(e) => setSelectedSide(e.target.value)}
                className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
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
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#081b2a] text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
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
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500 space-y-3">
            <Layers className="w-10 h-10 mx-auto text-slate-300" />
            <h3 className="text-base font-bold text-slate-800">No clinical devices found</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              No products matched your search or category filter. Try clearing your search term.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedSide('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors"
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
                className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between overflow-hidden group cursor-pointer"
              >
                <div>
                  {/* Image Container */}
                  <div className="aspect-[4/3] w-full bg-slate-100 relative overflow-hidden">
                    <img
                      src={product.featuredImage}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/90 text-[#081b2a] shadow-xs backdrop-blur-xs">
                        {product.category}
                      </span>
                    </div>
                    {product.side && (
                      <div className="absolute top-3 right-3">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#081b2a]/80 text-white backdrop-blur-xs">
                          {product.side}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Body Info */}
                  <div className="p-6 space-y-3">
                    <h3 className="text-base font-bold text-[#081b2a] group-hover:text-sky-800 transition-colors leading-snug">
                      {product.name}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {product.shortDescription}
                    </p>

                    {product.indication && (
                      <div className="bg-[#faf9f6] p-2.5 rounded-xl border border-slate-200/70 text-[11px] text-slate-700">
                        <span className="font-bold text-[#081b2a]">Indication: </span>
                        <span>{product.indication}</span>
                      </div>
                    )}

                    {product.material && (
                      <div className="text-[11px] text-slate-500">
                        <span className="font-semibold text-slate-700">Material: </span>
                        <span>{product.material}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#081b2a] group-hover:text-sky-800 transition-colors inline-flex items-center">
                    <span>Clinical Specs & Fitting</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-1 text-slate-400 group-hover:translate-x-0.5 group-hover:text-sky-800 transition-all" />
                  </span>
                  
                  <span className="text-[11px] font-bold text-sky-700">
                    Custom Fabricated
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Consultation Bottom Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#081b2a] text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-editorial font-medium">
              Need assistance determining the appropriate prescription device?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Our certified Prosthetist-Orthotists perform comprehensive biomechanical examinations, 3D laser casting, and diagnostic check socket trials at Gaur City Centre, Greater Noida.
            </p>
          </div>

          <button
            onClick={onOpenConsultation}
            className="px-6 py-3.5 bg-white hover:bg-slate-100 text-[#081b2a] rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-xs whitespace-nowrap"
          >
            Schedule Assessment
          </button>
        </div>
      </section>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onBookConsultation={() => {
            setSelectedProduct(null);
            onOpenConsultation();
          }}
        />
      )}
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { 
  X, 
  Save, 
  Plus, 
  Trash2, 
  Eye, 
  FileText, 
  Activity, 
  Sparkles, 
  Globe, 
  Layers, 
  Image as ImageIcon,
  CheckCircle2
} from 'lucide-react';
import { Product, ProductCategory, ProductSide, ProductStatus } from '../../types';
import { ImageUploader } from './ImageUploader';

interface ProductFormModalProps {
  isOpen: boolean;
  product?: Product | null;
  onClose: () => void;
  onSave: (data: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onPreview?: (data: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

const CATEGORIES: ProductCategory[] = [
  'Prosthetics',
  'Orthotics',
  'Rehabilitation',
  'Components',
  'Accessories',
  'Pediatric & Spinal'
];

const SIDES: ProductSide[] = ['Left', 'Right', 'Bilateral', 'Not Applicable'];

export const ProductFormModal: React.FC<ProductFormModalProps> = ({
  isOpen,
  product,
  onClose,
  onSave,
  onPreview
}) => {
  const [activeFormTab, setActiveFormTab] = useState<'basic' | 'clinical' | 'display' | 'media'>('basic');
  
  // Form State
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Prosthetics');
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [additionalImages, setAdditionalImages] = useState<string[]>([]);
  const [newGalleryImage, setNewGalleryImage] = useState('');

  // Clinical Details
  const [indication, setIndication] = useState('');
  const [keyFeatures, setKeyFeatures] = useState<string[]>(['']);
  const [material, setMaterial] = useState('');
  const [availableSizes, setAvailableSizes] = useState('');
  const [side, setSide] = useState<ProductSide>('Bilateral');
  const [suitableFor, setSuitableFor] = useState('');
  const [careInstructions, setCareInstructions] = useState('');
  const [notes, setNotes] = useState('');

  // Display & SEO
  const [featured, setFeatured] = useState(false);
  const [status, setStatus] = useState<ProductStatus>('published');
  const [displayOrder, setDisplayOrder] = useState(1);
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [imageAltText, setImageAltText] = useState('');

  // Validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setNewGalleryImage('');
    if (product) {
      setName(product.name || '');
      setSlug(product.slug || '');
      setCategory(product.category || 'Prosthetics');
      setShortDescription(product.shortDescription || '');
      setDescription(product.description || '');
      setFeaturedImage(product.featuredImage || '');
      setAdditionalImages(product.additionalImages || []);
      setIndication(product.indication || '');
      setKeyFeatures(product.keyFeatures && product.keyFeatures.length > 0 ? product.keyFeatures : ['']);
      setMaterial(product.material || '');
      setAvailableSizes(product.availableSizes || '');
      setSide(product.side || 'Bilateral');
      setSuitableFor(product.suitableFor || '');
      setCareInstructions(product.careInstructions || '');
      setNotes(product.notes || '');
      setFeatured(!!product.featured);
      setStatus(product.status || 'published');
      setDisplayOrder(product.displayOrder || 1);
      setSeoTitle(product.seoTitle || '');
      setSeoDescription(product.seoDescription || '');
      setImageAltText(product.imageAltText || '');
    } else {
      // Reset defaults for new item
      setName('');
      setSlug('');
      setCategory('Prosthetics');
      setShortDescription('');
      setDescription('');
      setFeaturedImage('https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800');
      setAdditionalImages([]);
      setIndication('');
      setKeyFeatures(['']);
      setMaterial('');
      setAvailableSizes('');
      setSide('Bilateral');
      setSuitableFor('');
      setCareInstructions('');
      setNotes('');
      setFeatured(false);
      setStatus('published');
      setDisplayOrder(10);
      setSeoTitle('');
      setSeoDescription('');
      setImageAltText('');
    }
    setErrors({});
    setActiveFormTab('basic');
  }, [product, isOpen]);

  // Auto-generate slug when name changes (if not manually altered)
  const handleNameChange = (val: string) => {
    setName(val);
    if (!product) {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-');
      setSlug(generatedSlug);
      if (!seoTitle) {
        setSeoTitle(`${val} | Precision Prosthetics`);
      }
    }
  };

  const handleAddFeature = () => {
    setKeyFeatures([...keyFeatures, '']);
  };

  const handleUpdateFeature = (index: number, val: string) => {
    const updated = [...keyFeatures];
    updated[index] = val;
    setKeyFeatures(updated);
  };

  const handleRemoveFeature = (index: number) => {
    setKeyFeatures(keyFeatures.filter((_, i) => i !== index));
  };

  const handleAddAdditionalImage = () => {
    if (newGalleryImage.trim()) {
      setAdditionalImages([...additionalImages, newGalleryImage.trim()]);
      setNewGalleryImage('');
    }
  };

  const handleRemoveAdditionalImage = (index: number) => {
    setAdditionalImages(additionalImages.filter((_, i) => i !== index));
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Product name is required.';
    if (!slug.trim()) newErrors.slug = 'URL slug is required.';
    if (!shortDescription.trim()) newErrors.shortDescription = 'Short description is required for catalog preview.';
    if (!featuredImage.trim()) newErrors.featuredImage = 'Product image is required.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getFormData = (): Omit<Product, 'id' | 'createdAt' | 'updatedAt'> => {
    return {
      name: name.trim(),
      slug: slug.trim().toLowerCase(),
      category,
      shortDescription: shortDescription.trim(),
      description: description.trim() || shortDescription.trim(),
      featuredImage: featuredImage.trim(),
      additionalImages: additionalImages.filter((img) => img.trim().length > 0),
      indication: indication.trim(),
      keyFeatures: keyFeatures.filter((f) => f.trim().length > 0),
      material: material.trim(),
      availableSizes: availableSizes.trim(),
      side,
      suitableFor: suitableFor.trim(),
      careInstructions: careInstructions.trim(),
      notes: notes.trim(),
      featured,
      status,
      displayOrder: Number(displayOrder) || 1,
      seoTitle: seoTitle.trim() || `${name} | Precision Prosthetics`,
      seoDescription: seoDescription.trim() || shortDescription.trim(),
      imageAltText: imageAltText.trim() || name
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setActiveFormTab('basic');
      return;
    }
    onSave(getFormData());
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl my-8 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
        role="dialog"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#081b2a] text-sky-400 flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {product ? `Edit Product: ${product.name}` : 'Add New Clinical Product'}
              </h2>
              <p className="text-xs text-slate-500">
                Configure clinical specifications, materials, imagery, and public catalog status.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {onPreview && (
              <button
                type="button"
                onClick={() => onPreview(getFormData())}
                className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors inline-flex items-center space-x-1.5"
              >
                <Eye className="w-3.5 h-3.5 text-slate-500" />
                <span>Live Preview</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 pt-3 bg-white border-b border-slate-200 flex space-x-2 overflow-x-auto text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveFormTab('basic')}
            className={`pb-3 px-3 border-b-2 transition-colors inline-flex items-center space-x-1.5 ${
              activeFormTab === 'basic'
                ? 'border-sky-600 text-sky-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Basic Information</span>
            {errors.name && <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />}
          </button>

          <button
            type="button"
            onClick={() => setActiveFormTab('clinical')}
            className={`pb-3 px-3 border-b-2 transition-colors inline-flex items-center space-x-1.5 ${
              activeFormTab === 'clinical'
                ? 'border-sky-600 text-sky-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Clinical & Biomechanical Details</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveFormTab('media')}
            className={`pb-3 px-3 border-b-2 transition-colors inline-flex items-center space-x-1.5 ${
              activeFormTab === 'media'
                ? 'border-sky-600 text-sky-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Gallery & Imagery</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveFormTab('display')}
            className={`pb-3 px-3 border-b-2 transition-colors inline-flex items-center space-x-1.5 ${
              activeFormTab === 'display'
                ? 'border-sky-600 text-sky-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Website Display & SEO</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* TAB 1: BASIC INFORMATION */}
          {activeFormTab === 'basic' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Product Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="e.g. Dynamic Response Carbon Fiber Prosthetic Foot"
                    className={`w-full px-3 py-2 text-xs border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden ${
                      errors.name ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300'
                    }`}
                  />
                  {errors.name && <p className="text-[11px] text-rose-500 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Category <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ProductCategory)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden bg-white"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  URL Slug <span className="text-rose-500">*</span>
                </label>
                <div className="flex items-center">
                  <span className="px-3 py-2 bg-slate-100 border border-r-0 border-slate-300 rounded-l-lg text-xs text-slate-500 select-none">
                    /products/
                  </span>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                    placeholder="dynamic-response-carbon-foot"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-r-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                  />
                </div>
                {errors.slug && <p className="text-[11px] text-rose-500 mt-1">{errors.slug}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  Short Description (Catalog Preview) <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={2}
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Brief summary of indication, mobility level, and primary benefit (under 160 characters)..."
                  className={`w-full px-3 py-2 text-xs border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden ${
                    errors.shortDescription ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300'
                  }`}
                />
                {errors.shortDescription && <p className="text-[11px] text-rose-500 mt-1">{errors.shortDescription}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  Full Clinical Description
                </label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Comprehensive clinical details, engineering mechanism, and socket interface specifications..."
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                />
              </div>

              <div>
                <ImageUploader
                  label="Primary Featured Image"
                  value={featuredImage}
                  onChange={setFeaturedImage}
                  altText={imageAltText}
                  onAltTextChange={setImageAltText}
                  folder="Products"
                />
                {errors.featuredImage && (
                  <p className="text-[11px] text-rose-500 mt-1">{errors.featuredImage}</p>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: CLINICAL & BIOMECHANICAL DETAILS */}
          {activeFormTab === 'clinical' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Clinical Indication / Intended Use
                  </label>
                  <textarea
                    rows={2}
                    value={indication}
                    onChange={(e) => setIndication(e.target.value)}
                    placeholder="e.g. Transtibial and Transfemoral amputees requiring energy return and terrain compliance."
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Suitable For (Patient Profile)
                  </label>
                  <textarea
                    rows={2}
                    value={suitableFor}
                    onChange={(e) => setSuitableFor(e.target.value)}
                    placeholder="e.g. Active community ambulators, sports, outdoor occupations, K3-K4 mobility."
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Key Features Bullet List */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-semibold text-slate-800">
                    Key Clinical Features & Benefits
                  </label>
                  <button
                    type="button"
                    onClick={handleAddFeature}
                    className="text-xs text-sky-600 hover:text-sky-700 font-semibold inline-flex items-center space-x-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Bullet Feature</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {keyFeatures.map((feat, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <span className="text-xs text-slate-400 font-mono w-5 text-right">{index + 1}.</span>
                      <input
                        type="text"
                        value={feat}
                        onChange={(e) => handleUpdateFeature(index, e.target.value)}
                        placeholder="e.g. Dual carbon C-spring architecture with split-toe compliance"
                        className="flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                      />
                      {keyFeatures.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveFeature(index)}
                          className="p-1 text-slate-400 hover:text-rose-600 rounded-md"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Material Composition
                  </label>
                  <input
                    type="text"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    placeholder="e.g. Pre-preg Carbon Fiber, Titanium Adapter"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Available Sizes / Ratings
                  </label>
                  <input
                    type="text"
                    value={availableSizes}
                    onChange={(e) => setAvailableSizes(e.target.value)}
                    placeholder="e.g. 22 cm to 30 cm (Cat 1 to Cat 8)"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Anatomical Side
                  </label>
                  <select
                    value={side}
                    onChange={(e) => setSide(e.target.value as ProductSide)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden bg-white"
                  >
                    {SIDES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Care & Maintenance Instructions
                  </label>
                  <textarea
                    rows={2}
                    value={careInstructions}
                    onChange={(e) => setCareInstructions(e.target.value)}
                    placeholder="e.g. Inspect shell every 6 months. Clean with mild soap. Avoid harsh solvents."
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Clinical Notes / Assessment Requirements
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Requires dynamic alignment in our gait lab before definitive delivery."
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: GALLERY & IMAGERY */}
          {activeFormTab === 'media' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                <h4 className="text-xs font-bold text-slate-800">Additional Gallery Images</h4>
                <p className="text-[11px] text-slate-500">
                  Add supplementary clinical views, close-up details, or socket integration photos.
                </p>

                <ImageUploader
                  label="Upload Gallery Image"
                  value={newGalleryImage}
                  onChange={setNewGalleryImage}
                  folder="Products"
                  helperText="Upload JPG, PNG, or WEBP, or paste a direct image URL."
                />
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleAddAdditionalImage}
                    disabled={!newGalleryImage.trim()}
                    className="px-3 py-1.5 bg-sky-600 hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg text-xs font-semibold inline-flex items-center space-x-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add to Gallery</span>
                  </button>
                </div>

                {additionalImages.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    {additionalImages.map((img, idx) => (
                      <div key={idx} className="relative group rounded-lg overflow-hidden border border-slate-200 bg-white aspect-video">
                        <img
                          src={img}
                          alt={`Gallery item ${idx + 1}`}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveAdditionalImage(idx)}
                          className="absolute top-1 right-1 p-1 bg-rose-600 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 text-xs text-slate-400">
                    No additional gallery images added yet.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: DISPLAY & SEO */}
          {activeFormTab === 'display' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-xl">
                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Publication Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ProductStatus)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden bg-white"
                  >
                    <option value="published">Published (Visible on Website)</option>
                    <option value="draft">Draft (Hidden from Public)</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Featured Product
                  </label>
                  <label className="flex items-center space-x-2 mt-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={featured}
                      onChange={(e) => setFeatured(e.target.checked)}
                      className="w-4 h-4 text-sky-600 rounded-sm border-slate-300 focus:ring-sky-500"
                    />
                    <span className="text-xs text-slate-700 font-medium">
                      Show in Homepage Featured Devices
                    </span>
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Catalog Display Order
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={displayOrder}
                    onChange={(e) => setDisplayOrder(parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="space-y-3 p-4 border border-slate-200 rounded-xl bg-white">
                <h4 className="text-xs font-bold text-slate-800 flex items-center space-x-1.5">
                  <Globe className="w-3.5 h-3.5 text-sky-600" />
                  <span>Search Engine Optimization (SEO)</span>
                </h4>

                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    SEO Meta Title
                  </label>
                  <input
                    type="text"
                    value={seoTitle}
                    onChange={(e) => setSeoTitle(e.target.value)}
                    placeholder="e.g. Dynamic Carbon Fiber Prosthetic Foot | Precision Prosthetics Noida"
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    SEO Meta Description
                  </label>
                  <textarea
                    rows={2}
                    value={seoDescription}
                    onChange={(e) => setSeoDescription(e.target.value)}
                    placeholder="Search snippet summary (150-160 characters)..."
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Modal Footer */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>

            <div className="flex items-center space-x-2">
              <button
                type="submit"
                className="px-5 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg shadow-sm transition-colors inline-flex items-center space-x-1.5"
              >
                <Save className="w-4 h-4" />
                <span>{product ? 'Update Product' : 'Create & Publish Product'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

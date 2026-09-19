import React, { useState, useEffect } from 'react';
import { X, Save, BookOpen, Globe, Image as ImageIcon } from 'lucide-react';
import { ResourceArticle, ResourceCategory } from '../../types';
import { ImageUploader } from './ImageUploader';

interface ResourceFormModalProps {
  isOpen: boolean;
  article?: ResourceArticle | null;
  onClose: () => void;
  onSave: (data: Omit<ResourceArticle, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

const CATEGORIES: ResourceCategory[] = [
  'Prosthetics',
  'Orthotics',
  'Rehabilitation',
  'Patient Education',
  'Device Care',
  'Appointment Preparation'
];

export const ResourceFormModal: React.FC<ResourceFormModalProps> = ({
  isOpen,
  article,
  onClose,
  onSave
}) => {
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState<ResourceCategory>('Patient Education');
  const [featuredImage, setFeaturedImage] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [mainContent, setMainContent] = useState('');
  const [author, setAuthor] = useState('Dr. Rajesh Sharma (Lead CPO)');
  const [publishDate, setPublishDate] = useState('');
  const [readTime, setReadTime] = useState('4 min read');
  const [status, setStatus] = useState<'draft' | 'published'>('published');
  const [featured, setFeatured] = useState(false);
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (article) {
      setTitle(article.title || '');
      setSlug(article.slug || '');
      setCategory(article.category || 'Patient Education');
      setFeaturedImage(article.featuredImage || '');
      setExcerpt(article.excerpt || '');
      setMainContent(article.mainContent || '');
      setAuthor(article.author || 'Dr. Rajesh Sharma (Lead CPO)');
      setPublishDate(article.publishDate || new Date().toISOString().split('T')[0]);
      setReadTime(article.readTime || '4 min read');
      setStatus(article.status || 'published');
      setFeatured(!!article.featured);
      setSeoTitle(article.seoTitle || '');
      setSeoDescription(article.seoDescription || '');
    } else {
      setTitle('');
      setSlug('');
      setCategory('Patient Education');
      setFeaturedImage('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800');
      setExcerpt('');
      setMainContent('');
      setAuthor('Dr. Rajesh Sharma (Lead CPO)');
      setPublishDate(new Date().toISOString().split('T')[0]);
      setReadTime('4 min read');
      setStatus('published');
      setFeatured(false);
      setSeoTitle('');
      setSeoDescription('');
    }
    setErrors({});
  }, [article, isOpen]);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!article) {
      const genSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-');
      setSlug(genSlug);
      if (!seoTitle) {
        setSeoTitle(`${val} | Patient Education Guide`);
      }
    }
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!title.trim()) errs.title = 'Article title is required.';
    if (!slug.trim()) errs.slug = 'Slug is required.';
    if (!excerpt.trim()) errs.excerpt = 'Brief summary excerpt is required.';
    if (!mainContent.trim()) errs.mainContent = 'Article body content is required.';
    if (!featuredImage.trim()) errs.featuredImage = 'Featured image is required.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      title: title.trim(),
      slug: slug.trim().toLowerCase(),
      category,
      featuredImage: featuredImage.trim(),
      excerpt: excerpt.trim(),
      mainContent: mainContent.trim(),
      author: author.trim(),
      publishDate: publishDate || new Date().toISOString().split('T')[0],
      readTime: readTime.trim() || '4 min read',
      status,
      featured,
      seoTitle: seoTitle.trim() || `${title} | Precision Prosthetics`,
      seoDescription: seoDescription.trim() || excerpt.trim()
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl my-8 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
        role="dialog"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 flex items-center justify-center font-bold">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {article ? 'Edit Patient Resource Article' : 'Create New Patient Education Resource'}
              </h2>
              <p className="text-xs text-slate-500">
                Author clinical guides, maintenance instructions, and appointment preparation tips.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                Article Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Understanding K-Level Mobility Scores in Lower-Limb Prosthetics"
                className={`w-full px-3 py-2 text-xs border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden ${
                  errors.title ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300'
                }`}
              />
              {errors.title && <p className="text-[11px] text-rose-500 mt-1">{errors.title}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ResourceCategory)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden bg-white"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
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
                /resources/
              </span>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                placeholder="understanding-k-level-scores"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-r-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
              />
            </div>
            {errors.slug && <p className="text-[11px] text-rose-500 mt-1">{errors.slug}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Summary Excerpt (Card Preview) <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={2}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Brief 1-2 sentence overview for patient education library card..."
              className={`w-full px-3 py-2 text-xs border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden ${
                errors.excerpt ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300'
              }`}
            />
            {errors.excerpt && <p className="text-[11px] text-rose-500 mt-1">{errors.excerpt}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Main Article Content (Full Text / Markdown) <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={8}
              value={mainContent}
              onChange={(e) => setMainContent(e.target.value)}
              placeholder="Comprehensive clinical guidance, patient advice, bullet points..."
              className={`w-full px-3 py-2 text-xs border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden font-mono ${
                errors.mainContent ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300'
              }`}
            />
            {errors.mainContent && <p className="text-[11px] text-rose-500 mt-1">{errors.mainContent}</p>}
          </div>

          <div>
            <ImageUploader
              label="Article Hero Image"
              value={featuredImage}
              onChange={setFeaturedImage}
              folder="Resources"
            />
            {errors.featuredImage && <p className="text-[11px] text-rose-500 mt-1">{errors.featuredImage}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                Clinical Author / Reviewer
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Dr. Rajesh Sharma (Lead CPO)"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                Publish Date
              </label>
              <input
                type="date"
                value={publishDate}
                onChange={(e) => setPublishDate(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                Read Time
              </label>
              <input
                type="text"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                placeholder="e.g. 4 min read"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
              />
            </div>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                Publication Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'draft' | 'published')}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden bg-white"
              >
                <option value="published">Published (Visible on Website)</option>
                <option value="draft">Draft (Hidden)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                Featured Guide
              </label>
              <label className="flex items-center space-x-2 mt-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="w-4 h-4 text-sky-600 rounded-sm border-slate-300 focus:ring-sky-500"
                />
                <span className="text-xs text-slate-700 font-medium">
                  Pin to Top of Patient Resources
                </span>
              </label>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg shadow-sm transition-colors inline-flex items-center space-x-1.5"
            >
              <Save className="w-4 h-4" />
              <span>{article ? 'Update Article' : 'Publish Resource'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  Search, 
  Star, 
  CheckCircle2, 
  XCircle, 
  Trash2, 
  Edit3, 
  MessageSquareQuote, 
  ShieldCheck, 
  AlertCircle,
  Eye,
  UserCheck
} from 'lucide-react';
import { TestimonialItem, TestimonialStatus } from '../../types';

interface AdminTestimonialsViewProps {
  testimonials: TestimonialItem[];
  onAddTestimonial: () => void;
  onEditTestimonial: (item: TestimonialItem) => void;
  onApproveTestimonial: (id: string) => void;
  onRejectTestimonial: (id: string) => void;
  onDeleteTestimonial: (item: TestimonialItem) => void;
  onToggleFeatured: (id: string) => void;
}

export const AdminTestimonialsView: React.FC<AdminTestimonialsViewProps> = ({
  testimonials,
  onAddTestimonial,
  onEditTestimonial,
  onApproveTestimonial,
  onRejectTestimonial,
  onDeleteTestimonial,
  onToggleFeatured
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'published' | 'rejected'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const pendingCount = testimonials.filter((t) => t.status === 'pending').length;
  const publishedCount = testimonials.filter((t) => t.status === 'published').length;

  const filteredTestimonials = useMemo(() => {
    return testimonials.filter((item) => {
      const matchesTab = activeTab === 'all' || item.status === activeTab;
      const matchesSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.quote.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.service.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesTab && matchesSearch;
    });
  }, [testimonials, activeTab, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Top Header & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Status Filter Tabs */}
        <div className="flex items-center space-x-1 p-1 bg-slate-200/60 rounded-xl text-xs font-semibold overflow-x-auto">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'all'
                ? 'bg-white text-slate-900 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All ({testimonials.length})
          </button>
          
          <button
            onClick={() => setActiveTab('pending')}
            className={`px-3 py-1.5 rounded-lg transition-all inline-flex items-center space-x-1.5 ${
              activeTab === 'pending'
                ? 'bg-amber-500 text-slate-950 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>Pending Review</span>
            {pendingCount > 0 && (
              <span className="px-1.5 py-0.2 bg-amber-900/30 text-slate-900 rounded-full text-[10px] font-bold">
                {pendingCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('published')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'published'
                ? 'bg-white text-slate-900 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Published ({publishedCount})
          </button>

          <button
            onClick={() => setActiveTab('rejected')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'rejected'
                ? 'bg-white text-slate-900 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Rejected
          </button>
        </div>

        {/* Search and Add Button */}
        <div className="flex items-center space-x-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search reviews & patients..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-hidden shadow-xs"
            />
          </div>

          <button
            onClick={onAddTestimonial}
            className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold shadow-sm transition-colors inline-flex items-center space-x-1.5 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Add Testimonial</span>
          </button>
        </div>
      </div>

      {/* Testimonials List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTestimonials.length === 0 ? (
          <div className="col-span-2 text-center py-12 bg-white rounded-2xl border border-slate-200 text-slate-400">
            <MessageSquareQuote className="w-8 h-8 mx-auto mb-2 text-slate-300" />
            <p className="text-xs font-semibold">No testimonials found matching your filters.</p>
          </div>
        ) : (
          filteredTestimonials.map((item) => (
            <div
              key={item.id}
              className={`p-5 rounded-2xl border transition-all bg-white shadow-xs flex flex-col justify-between ${
                item.status === 'pending'
                  ? 'border-amber-300 bg-amber-50/20'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={item.imageUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300'}
                      alt={item.name}
                      className="w-11 h-11 rounded-full object-cover border border-slate-200 flex-shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="font-bold text-slate-900 text-xs flex items-center space-x-1.5">
                        <span>{item.name}</span>
                        {item.displayNamePreference && item.displayNamePreference !== 'full_name' && (
                          <span className="text-[10px] font-normal text-slate-400">
                            (Display: {item.displayNamePreference.replace('_', ' ')})
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {item.city} • {item.service}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    <button
                      onClick={() => onToggleFeatured(item.id)}
                      className={`p-1 rounded-md transition-colors ${
                        item.featured
                          ? 'text-amber-500 bg-amber-50'
                          : 'text-slate-300 hover:text-slate-400'
                      }`}
                      title={item.featured ? 'Featured on Homepage' : 'Pin to Homepage'}
                    >
                      <Star className={`w-4 h-4 ${item.featured ? 'fill-amber-400' : ''}`} />
                    </button>

                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      item.status === 'published' ? 'bg-emerald-100 text-emerald-800' :
                      item.status === 'pending' ? 'bg-amber-100 text-amber-800 animate-pulse' :
                      'bg-rose-100 text-rose-800'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center text-amber-400">
                  {[...Array(item.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-xs text-slate-700 leading-relaxed italic bg-slate-50 p-3 rounded-xl border border-slate-100">
                  "{item.quote}"
                </p>

                {/* Clinical Outcome Highlight */}
                {item.clinicalOutcome && (
                  <div className="text-[11px] text-sky-900 bg-sky-50 px-2.5 py-1.5 rounded-lg border border-sky-100 flex items-center space-x-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-sky-600 flex-shrink-0" />
                    <span><strong>Outcome:</strong> {item.clinicalOutcome}</span>
                  </div>
                )}
              </div>

              {/* Bottom Actions & Moderation */}
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-1.5 text-slate-400 text-[11px]">
                  <span>Source: {item.submissionSource === 'public_form' ? 'Website Patient' : 'Admin'}</span>
                </div>

                <div className="flex items-center space-x-2">
                  {item.status === 'pending' && (
                    <>
                      <button
                        onClick={() => onApproveTestimonial(item.id)}
                        className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-[11px] shadow-xs"
                      >
                        Approve & Publish
                      </button>
                      <button
                        onClick={() => onRejectTestimonial(item.id)}
                        className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium text-[11px]"
                      >
                        Reject
                      </button>
                    </>
                  )}

                  <button
                    onClick={() => onEditTestimonial(item)}
                    className="p-1.5 text-slate-500 hover:text-sky-600 hover:bg-slate-100 rounded-lg"
                    title="Edit Testimonial"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onDeleteTestimonial(item)}
                    className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-slate-100 rounded-lg"
                    title="Delete Record"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

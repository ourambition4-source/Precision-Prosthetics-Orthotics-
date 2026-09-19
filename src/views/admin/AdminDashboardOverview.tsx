import React from 'react';
import { 
  Layers, 
  MessageSquareQuote, 
  CalendarCheck, 
  BookOpen, 
  Plus, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Star, 
  Phone, 
  ExternalLink,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import { Product, TestimonialItem, ConsultationEnquiry, ResourceArticle } from '../../types';
import { AdminTab } from '../../components/admin/AdminSidebar';

interface AdminDashboardOverviewProps {
  products: Product[];
  testimonials: TestimonialItem[];
  enquiries: ConsultationEnquiry[];
  resources: ResourceArticle[];
  onNavigateTab: (tab: AdminTab) => void;
  onOpenAddProduct: () => void;
  onOpenAddTestimonial: () => void;
  onOpenAddResource: () => void;
  onApproveTestimonial: (id: string) => void;
  onRejectTestimonial: (id: string) => void;
  onSelectEnquiry: (enquiry: ConsultationEnquiry) => void;
}

export const AdminDashboardOverview: React.FC<AdminDashboardOverviewProps> = ({
  products,
  testimonials,
  enquiries,
  resources,
  onNavigateTab,
  onOpenAddProduct,
  onOpenAddTestimonial,
  onOpenAddResource,
  onApproveTestimonial,
  onRejectTestimonial,
  onSelectEnquiry
}) => {
  const publishedProducts = products.filter((p) => p.status === 'published').length;
  const pendingTestimonials = testimonials.filter((t) => t.status === 'pending');
  const publishedTestimonials = testimonials.filter((t) => t.status === 'published').length;
  const newEnquiries = enquiries.filter((e) => e.status === 'new');
  const publishedResources = resources.filter((r) => r.status === 'published').length;

  return (
    <div className="space-y-6">
      {/* Alert Banner for Pending Moderation */}
      {pendingTestimonials.length > 0 && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold flex-shrink-0">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-amber-950">
                {pendingTestimonials.length} Patient Review{pendingTestimonials.length > 1 ? 's' : ''} Awaiting Clinical Approval
              </h4>
              <p className="text-[11px] text-amber-800">
                New submissions are kept confidential and hidden until approved by an admin.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigateTab('testimonials')}
            className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shadow-sm"
          >
            Review Submissions
          </button>
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Products */}
        <div 
          onClick={() => onNavigateTab('products')}
          className="p-5 bg-white rounded-2xl border border-slate-200 shadow-xs hover:border-sky-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500">Products Catalog</span>
            <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white transition-colors">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-slate-900">{products.length}</span>
            <span className="text-xs text-emerald-600 font-semibold">{publishedProducts} published</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Prosthetics & Orthotics devices</p>
        </div>

        {/* Testimonials */}
        <div 
          onClick={() => onNavigateTab('testimonials')}
          className="p-5 bg-white rounded-2xl border border-slate-200 shadow-xs hover:border-amber-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500">Testimonials</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-colors">
              <MessageSquareQuote className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-slate-900">{testimonials.length}</span>
            {pendingTestimonials.length > 0 ? (
              <span className="text-xs text-amber-600 font-bold">
                {pendingTestimonials.length} pending
              </span>
            ) : (
              <span className="text-xs text-emerald-600 font-semibold">100% verified</span>
            )}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Patient success stories</p>
        </div>

        {/* Consultations */}
        <div 
          onClick={() => onNavigateTab('consultations')}
          className="p-5 bg-white rounded-2xl border border-slate-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500">Inbound Consultations</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <CalendarCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-slate-900">{enquiries.length}</span>
            {newEnquiries.length > 0 && (
              <span className="text-xs text-emerald-600 font-bold animate-pulse">
                +{newEnquiries.length} new
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Gait lab & fitting requests</p>
        </div>

        {/* Resources */}
        <div 
          onClick={() => onNavigateTab('resources')}
          className="p-5 bg-white rounded-2xl border border-slate-200 shadow-xs hover:border-purple-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500">Patient Resources</span>
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-slate-900">{resources.length}</span>
            <span className="text-xs text-slate-500">{publishedResources} published</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Clinical education guides</p>
        </div>
      </div>

      {/* Quick Actions Bar */}
      <div className="p-4 bg-slate-900 text-white rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center">
            <Plus className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-white">Quick CMS Actions</h3>
            <p className="text-[11px] text-slate-400">Instantly create or edit website content</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onOpenAddProduct}
            className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-semibold inline-flex items-center space-x-1.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add New Product</span>
          </button>
          <button
            onClick={onOpenAddTestimonial}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold inline-flex items-center space-x-1.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Testimonial</span>
          </button>
          <button
            onClick={onOpenAddResource}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold inline-flex items-center space-x-1.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Publish Article</span>
          </button>
        </div>
      </div>

      {/* Two Column Layout: Recent Leads & Recent Reviews */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Inbound Consultation Leads (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <CalendarCheck className="w-4 h-4 text-sky-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Recent Consultation Leads
              </h3>
            </div>
            <button
              onClick={() => onNavigateTab('consultations')}
              className="text-xs font-semibold text-sky-600 hover:text-sky-700 inline-flex items-center space-x-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {enquiries.slice(0, 4).map((enq) => (
              <div
                key={enq.id}
                onClick={() => onSelectEnquiry(enq)}
                className="p-4 hover:bg-slate-50/80 transition-colors cursor-pointer flex items-center justify-between"
              >
                <div className="min-w-0 flex-1 pr-3">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-xs font-bold text-slate-900 truncate">
                      {enq.patientName || enq.name}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                      enq.status === 'new' ? 'bg-amber-100 text-amber-800' :
                      enq.status === 'contacted' ? 'bg-blue-100 text-blue-800' :
                      enq.status === 'scheduled' ? 'bg-purple-100 text-purple-800' :
                      enq.status === 'completed' ? 'bg-emerald-100 text-emerald-800' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {enq.status}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 truncate flex items-center space-x-2">
                    <span>{enq.phone}</span>
                    <span>•</span>
                    <span>{enq.serviceType || 'Consultation'}</span>
                    <span>•</span>
                    <span>{enq.city || 'NCR'}</span>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <span className="text-[10px] text-slate-400">
                    {new Date(enq.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Testimonials Pending/Approved (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <MessageSquareQuote className="w-4 h-4 text-amber-500" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Patient Testimonials
              </h3>
            </div>
            <button
              onClick={() => onNavigateTab('testimonials')}
              className="text-xs font-semibold text-sky-600 hover:text-sky-700 inline-flex items-center space-x-1"
            >
              <span>Manage</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100 flex-1">
            {testimonials.slice(0, 3).map((item) => (
              <div key={item.id} className="p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-slate-900">{item.name}</span>
                    <span className={`px-2 py-0.2 rounded-full text-[9px] font-bold ${
                      item.status === 'published' ? 'bg-emerald-100 text-emerald-800' :
                      item.status === 'pending' ? 'bg-amber-100 text-amber-800 animate-pulse' :
                      'bg-rose-100 text-rose-800'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  <div className="flex items-center text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400" />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2 italic">
                  "{item.quote}"
                </p>

                {item.status === 'pending' && (
                  <div className="flex items-center space-x-2 pt-1">
                    <button
                      onClick={() => onApproveTestimonial(item.id)}
                      className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold rounded-md"
                    >
                      Approve & Publish
                    </button>
                    <button
                      onClick={() => onRejectTestimonial(item.id)}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-medium rounded-md"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

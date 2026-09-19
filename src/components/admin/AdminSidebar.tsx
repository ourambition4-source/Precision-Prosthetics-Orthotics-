import React from 'react';
import { 
  LayoutDashboard, 
  Layers, 
  MessageSquareQuote, 
  Activity, 
  BookOpen, 
  CalendarCheck, 
  Image as ImageIcon, 
  Settings as SettingsIcon, 
  ExternalLink, 
  LogOut, 
  ShieldCheck, 
  UserCheck, 
  X,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { AdminUser } from '../../types';

export type AdminTab = 
  | 'dashboard' 
  | 'products' 
  | 'testimonials' 
  | 'services' 
  | 'resources' 
  | 'consultations' 
  | 'media' 
  | 'settings';

interface AdminSidebarProps {
  currentTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  currentUser: AdminUser;
  onLogout: () => void;
  onViewPublicSite: () => void;
  pendingTestimonialsCount: number;
  newEnquiriesCount: number;
  totalProductsCount: number;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  currentTab,
  onSelectTab,
  currentUser,
  onLogout,
  onViewPublicSite,
  pendingTestimonialsCount,
  newEnquiriesCount,
  totalProductsCount,
  isMobileOpen,
  onCloseMobile
}) => {
  const navItems: {
    id: AdminTab;
    label: string;
    icon: React.ElementType;
    badge?: { count: number; color: string };
    roles?: ('admin' | 'editor')[];
  }[] = [
    {
      id: 'dashboard',
      label: 'Dashboard Overview',
      icon: LayoutDashboard
    },
    {
      id: 'products',
      label: 'Products & Devices',
      icon: Layers,
      badge: totalProductsCount > 0 ? { count: totalProductsCount, color: 'bg-slate-700 text-slate-300' } : undefined
    },
    {
      id: 'testimonials',
      label: 'Patient Testimonials',
      icon: MessageSquareQuote,
      badge: pendingTestimonialsCount > 0 
        ? { count: pendingTestimonialsCount, color: 'bg-amber-500 text-slate-950 font-bold animate-pulse' } 
        : undefined
    },
    {
      id: 'services',
      label: 'Clinical Services',
      icon: Activity
    },
    {
      id: 'resources',
      label: 'Patient Resources',
      icon: BookOpen
    },
    {
      id: 'consultations',
      label: 'Consultations & Leads',
      icon: CalendarCheck,
      badge: newEnquiriesCount > 0 
        ? { count: newEnquiriesCount, color: 'bg-emerald-500 text-white font-bold' } 
        : undefined
    },
    {
      id: 'media',
      label: 'Media Library',
      icon: ImageIcon
    },
    {
      id: 'settings',
      label: 'Site & SEO Settings',
      icon: SettingsIcon,
      roles: ['admin']
    }
  ];

  const filteredNavItems = navItems.filter((item) => {
    if (!item.roles) return true;
    return item.roles.includes(currentUser.role);
  });

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/70 z-40 lg:hidden backdrop-blur-xs"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-[#081b2a] text-slate-300 border-r border-slate-800 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-400/30 flex items-center justify-center font-bold text-base shadow-inner">
              P
            </div>
            <div>
              <h1 className="text-sm font-bold text-white tracking-tight leading-tight">
                Precision P&O
              </h1>
              <p className="text-[11px] font-medium text-sky-400 uppercase tracking-wider">
                Clinical CMS
              </p>
            </div>
          </div>

          <button
            onClick={onCloseMobile}
            className="p-1.5 text-slate-400 hover:text-white lg:hidden rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Profile Card */}
        <div className="p-4 mx-3 my-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3 min-w-0">
            <div className="w-8 h-8 rounded-full bg-sky-600/30 border border-sky-500/40 text-sky-300 flex items-center justify-center font-bold text-xs flex-shrink-0">
              {currentUser.name.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold text-white truncate">
                {currentUser.name}
              </div>
              <div className="text-[10px] text-slate-400 truncate">
                {currentUser.email}
              </div>
            </div>
          </div>
          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
            currentUser.role === 'admin' 
              ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30' 
              : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
          }`}>
            {currentUser.role}
          </span>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          {filteredNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-950/40 font-bold'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/60'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400 group-hover:text-sky-400'
                  }`} />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${item.badge.color}`}>
                    {item.badge.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer Actions */}
        <div className="p-3 border-t border-slate-800 space-y-1 bg-slate-950/40">
          <button
            onClick={onViewPublicSite}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
          >
            <div className="flex items-center space-x-2.5">
              <ExternalLink className="w-4 h-4 text-slate-400" />
              <span>View Live Website</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
          </button>

          <button
            onClick={onLogout}
            className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-950/30 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out of CMS</span>
          </button>
        </div>
      </aside>
    </>
  );
};

import React from 'react';
import { Menu, Globe, Shield, RefreshCw, Bell, ExternalLink } from 'lucide-react';
import { AdminUser } from '../../types';
import { AdminTab } from './AdminSidebar';

interface AdminHeaderProps {
  currentTab: AdminTab;
  currentUser?: AdminUser | null;
  onOpenMobileMenu?: () => void;
  onOpenMobileSidebar?: () => void;
  onViewPublicSite?: () => void;
  onLogout?: () => void;
}

const TAB_TITLES: Record<AdminTab, { title: string; subtitle: string }> = {
  dashboard: {
    title: 'Dashboard Overview',
    subtitle: 'Operational summary of products, patient testimonials, and clinical enquiries.'
  },
  products: {
    title: 'Products & Clinical Devices',
    subtitle: 'Manage prosthetic and orthotic device specifications, gallery images, and catalog status.'
  },
  testimonials: {
    title: 'Patient Success Stories & Reviews',
    subtitle: 'Moderate patient submissions, verify consent agreements, and publish verified outcomes.'
  },
  services: {
    title: 'Clinical Services',
    subtitle: 'Update service descriptions, hero graphics, capabilities, and clinical FAQs.'
  },
  resources: {
    title: 'Patient Education & Blog',
    subtitle: 'Author patient guides, amputation preparation instructions, and device care articles.'
  },
  consultations: {
    title: 'Consultations & Inbound Leads',
    subtitle: 'Review clinical consultation bookings, assign practitioners, and log internal notes.'
  },
  media: {
    title: 'Media Asset Library',
    subtitle: 'Upload and organize clinical photography, prosthetic component renders, and banners.'
  },
  settings: {
    title: 'Site Settings & SEO',
    subtitle: 'Configure clinic contact details, working hours, social links, and search metadata.'
  }
};

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  currentTab,
  currentUser,
  onOpenMobileMenu,
  onOpenMobileSidebar,
  onViewPublicSite,
  onLogout
}) => {
  const currentMeta = TAB_TITLES[currentTab] || { title: 'Admin CMS', subtitle: '' };
  const handleOpenMenu = onOpenMobileSidebar || onOpenMobileMenu || (() => {});

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 py-3.5 flex items-center justify-between shadow-xs">
      <div className="flex items-center space-x-3">
        <button
          onClick={handleOpenMenu}
          className="p-2 -ml-1 text-slate-600 hover:text-slate-900 rounded-lg lg:hidden hover:bg-slate-100"
          aria-label="Open Navigation Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h2 className="text-base font-bold text-slate-900 leading-tight">
            {currentMeta.title}
          </h2>
          <p className="hidden sm:block text-xs text-slate-500 leading-tight">
            {currentMeta.subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <div className="hidden md:flex items-center space-x-1.5 px-2.5 py-1 bg-emerald-50 border border-emerald-200 rounded-full text-[11px] font-semibold text-emerald-800">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Live CMS Mode</span>
        </div>

        <button
          type="button"
          onClick={onViewPublicSite}
          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-lg transition-colors inline-flex items-center space-x-1.5 border border-slate-200"
        >
          <Globe className="w-3.5 h-3.5 text-slate-600" />
          <span className="hidden sm:inline">Preview Website</span>
        </button>
      </div>
    </header>
  );
};

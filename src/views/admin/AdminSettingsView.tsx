import React, { useState } from 'react';
import { 
  Save, 
  Building2, 
  Share2, 
  LayoutTemplate, 
  Globe, 
  Users, 
  CheckCircle2, 
  ShieldCheck, 
  ExternalLink,
  Phone,
  Mail,
  MapPin,
  Clock,
  Sparkles
} from 'lucide-react';
import { 
  BusinessContactSettings, 
  HomepageContentSettings, 
  SeoSettings, 
  SocialLinksSettings 
} from '../../types';
import { FullSiteSettings } from '../../services/settingsStore';
import { useAdminToast } from '../../components/admin/AdminToast';
import { ImageUploader } from '../../components/admin/ImageUploader';

interface AdminSettingsViewProps {
  settings: FullSiteSettings;
  onSaveSettings: (settings: FullSiteSettings) => void;
}

export const AdminSettingsView: React.FC<AdminSettingsViewProps> = ({
  settings,
  onSaveSettings
}) => {
  const [activeTab, setActiveTab] = useState<'business' | 'social' | 'homepage' | 'seo' | 'accounts'>('business');
  
  // Local state copy
  const [business, setBusiness] = useState<BusinessContactSettings>({ ...settings.business });
  const [social, setSocial] = useState<SocialLinksSettings>({ ...settings.social });
  const [homepage, setHomepage] = useState<HomepageContentSettings>({ ...settings.homepage });
  const [seo, setSeo] = useState<SeoSettings>({ ...settings.seo });

  const { showToast } = useAdminToast();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings({
      business,
      social,
      homepage,
      seo
    });
    showToast('Settings Saved Successfully', 'Site configuration and contact information updated.', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Sub-tab Navigation */}
      <div className="flex items-center space-x-1 p-1 bg-slate-200/60 rounded-xl text-xs font-semibold overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('business')}
          className={`px-3.5 py-2 rounded-lg transition-all inline-flex items-center space-x-1.5 whitespace-nowrap ${
            activeTab === 'business'
              ? 'bg-white text-slate-900 shadow-xs font-bold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>Business & Clinic Contact</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('social')}
          className={`px-3.5 py-2 rounded-lg transition-all inline-flex items-center space-x-1.5 whitespace-nowrap ${
            activeTab === 'social'
              ? 'bg-white text-slate-900 shadow-xs font-bold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Social Media Links</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('homepage')}
          className={`px-3.5 py-2 rounded-lg transition-all inline-flex items-center space-x-1.5 whitespace-nowrap ${
            activeTab === 'homepage'
              ? 'bg-white text-slate-900 shadow-xs font-bold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <LayoutTemplate className="w-3.5 h-3.5" />
          <span>Homepage Hero & Copy</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('seo')}
          className={`px-3.5 py-2 rounded-lg transition-all inline-flex items-center space-x-1.5 whitespace-nowrap ${
            activeTab === 'seo'
              ? 'bg-white text-slate-900 shadow-xs font-bold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>SEO & Metadata</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('accounts')}
          className={`px-3.5 py-2 rounded-lg transition-all inline-flex items-center space-x-1.5 whitespace-nowrap ${
            activeTab === 'accounts'
              ? 'bg-white text-slate-900 shadow-xs font-bold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>Admin Team & Roles</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
        {/* TAB 1: BUSINESS & CONTACT */}
        {activeTab === 'business' && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Clinic Identity & Contact Numbers</h3>
              <p className="text-xs text-slate-500">
                These values control the contact header, footer, appointment booking, and WhatsApp action buttons across the entire website.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">Clinic Brand Name</label>
                <input
                  type="text"
                  value={business.companyName}
                  onChange={(e) => setBusiness({ ...business, companyName: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">Tagline / Mission</label>
                <input
                  type="text"
                  value={business.tagline}
                  onChange={(e) => setBusiness({ ...business, tagline: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">Primary Clinical Phone</label>
                <input
                  type="text"
                  value={business.phonePrimary}
                  onChange={(e) => setBusiness({ ...business, phonePrimary: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">WhatsApp Direct Number (Raw Digits with Country Code)</label>
                <input
                  type="text"
                  value={business.whatsappRaw}
                  onChange={(e) => setBusiness({ ...business, whatsappRaw: e.target.value })}
                  placeholder="919310454228"
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">Official Clinical Email</label>
                <input
                  type="email"
                  value={business.emailOfficial}
                  onChange={(e) => setBusiness({ ...business, emailOfficial: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">Patient Care Email</label>
                <input
                  type="email"
                  value={business.emailCare}
                  onChange={(e) => setBusiness({ ...business, emailCare: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-900 mb-3">Clinic Address & Google Maps</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-800 mb-1">Address Line 1</label>
                  <input
                    type="text"
                    value={business.addressLine1}
                    onChange={(e) => setBusiness({ ...business, addressLine1: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">Address Line 2 / Landmark</label>
                  <input
                    type="text"
                    value={business.addressLine2}
                    onChange={(e) => setBusiness({ ...business, addressLine2: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">City, State, Postal Code</label>
                  <input
                    type="text"
                    value={`${business.city}, ${business.state} ${business.postalCode}`}
                    onChange={(e) => {
                      const parts = e.target.value.split(',');
                      setBusiness({
                        ...business,
                        city: parts[0]?.trim() || business.city,
                        state: parts[1]?.trim() || business.state
                      });
                    }}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-800 mb-1">Google Maps Embed URL</label>
                  <input
                    type="url"
                    value={business.googleMapsEmbedUrl}
                    onChange={(e) => setBusiness({ ...business, googleMapsEmbedUrl: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">Working Hours (Mon - Sat)</label>
                <input
                  type="text"
                  value={business.workingHoursWeekday}
                  onChange={(e) => setBusiness({ ...business, workingHoursWeekday: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">Sunday Schedule</label>
                <input
                  type="text"
                  value={business.workingHoursSunday}
                  onChange={(e) => setBusiness({ ...business, workingHoursSunday: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SOCIAL MEDIA LINKS */}
        {activeTab === 'social' && (
          <div className="space-y-4 animate-in fade-in">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Social Media & Channel Links</h3>
              <p className="text-xs text-slate-500">Configure clinic channels for footer icons and outreach links.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">LinkedIn Page</label>
                <input
                  type="url"
                  value={social.linkedin || ''}
                  onChange={(e) => setSocial({ ...social, linkedin: e.target.value })}
                  placeholder="https://linkedin.com/company/..."
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">Instagram Profile</label>
                <input
                  type="url"
                  value={social.instagram || ''}
                  onChange={(e) => setSocial({ ...social, instagram: e.target.value })}
                  placeholder="https://instagram.com/..."
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">Facebook Page</label>
                <input
                  type="url"
                  value={social.facebook || ''}
                  onChange={(e) => setSocial({ ...social, facebook: e.target.value })}
                  placeholder="https://facebook.com/..."
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">YouTube Channel</label>
                <input
                  type="url"
                  value={social.youtube || ''}
                  onChange={(e) => setSocial({ ...social, youtube: e.target.value })}
                  placeholder="https://youtube.com/@..."
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: HOMEPAGE HERO & COPY */}
        {activeTab === 'homepage' && (
          <div className="space-y-4 animate-in fade-in">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Homepage Hero & Key Messaging</h3>
              <p className="text-xs text-slate-500">Edit the headline, subtitle, hero image, and CTA text on the public homepage.</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">Hero Pill Badge</label>
              <input
                type="text"
                value={homepage.heroBadge}
                onChange={(e) => setHomepage({ ...homepage, heroBadge: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">Hero Main Headline</label>
              <textarea
                rows={2}
                value={homepage.heroHeadline}
                onChange={(e) => setHomepage({ ...homepage, heroHeadline: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">Hero Subtitle</label>
              <textarea
                rows={3}
                value={homepage.heroSubtitle}
                onChange={(e) => setHomepage({ ...homepage, heroSubtitle: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
              />
            </div>

            <div>
              <ImageUploader
                label="Hero Background / Banner Visual"
                value={homepage.heroImage}
                onChange={(img) => setHomepage({ ...homepage, heroImage: img })}
                folder="Website"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">Primary CTA Button</label>
                <input
                  type="text"
                  value={homepage.primaryCtaText}
                  onChange={(e) => setHomepage({ ...homepage, primaryCtaText: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">Secondary CTA Button</label>
                <input
                  type="text"
                  value={homepage.secondaryCtaText}
                  onChange={(e) => setHomepage({ ...homepage, secondaryCtaText: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SEO & METADATA */}
        {activeTab === 'seo' && (
          <div className="space-y-4 animate-in fade-in">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Search Engine Optimization (SEO)</h3>
              <p className="text-xs text-slate-500">Configure global metadata tags, search titles, and OpenGraph social previews.</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">Global Site Title Template</label>
              <input
                type="text"
                value={seo.defaultTitle}
                onChange={(e) => setSeo({ ...seo, defaultTitle: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">Global Meta Description</label>
              <textarea
                rows={3}
                value={seo.defaultMetaDescription}
                onChange={(e) => setSeo({ ...seo, defaultMetaDescription: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
              />
            </div>

            <div>
              <ImageUploader
                label="OpenGraph Social Share Image (1200 × 630)"
                value={seo.openGraphImage || ''}
                onChange={(img) => setSeo({ ...seo, openGraphImage: img })}
                folder="Website"
              />
            </div>
          </div>
        )}

        {/* TAB 5: ADMIN ACCOUNTS & ROLES */}
        {activeTab === 'accounts' && (
          <div className="space-y-4 animate-in fade-in">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Administrator Accounts & Access Control</h3>
              <p className="text-xs text-slate-500">
                Current active administrative roles for managing clinic content.
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-sky-600/20 text-sky-700 font-bold flex items-center justify-center text-sm">
                    DR
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-xs flex items-center space-x-2">
                      <span>Dr. Rajesh Sharma</span>
                      <span className="px-2 py-0.2 bg-sky-100 text-sky-800 rounded-full text-[10px] font-bold">
                        Super Admin
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500">admin@precisionprosthetics.in</div>
                  </div>
                </div>
                <span className="text-xs text-emerald-600 font-semibold flex items-center">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Active
                </span>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-600/20 text-emerald-700 font-bold flex items-center justify-center text-sm">
                    PN
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-xs flex items-center space-x-2">
                      <span>Priya Nair</span>
                      <span className="px-2 py-0.2 bg-emerald-100 text-emerald-800 rounded-full text-[10px] font-bold">
                        Content Editor
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500">editor@precisionprosthetics.in</div>
                  </div>
                </div>
                <span className="text-xs text-emerald-600 font-semibold flex items-center">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Active
                </span>
              </div>
            </div>

            <div className="p-4 bg-sky-50/60 border border-sky-100 rounded-xl text-xs text-slate-700 leading-relaxed">
              <div className="font-bold text-sky-950 flex items-center space-x-1.5 mb-1">
                <ShieldCheck className="w-4 h-4 text-sky-600" />
                <span>Supabase Auth & Storage Integration Readiness</span>
              </div>
              <p className="text-[11px] text-slate-600">
                The session and store architecture has been designed to connect directly to Supabase Auth tables and RLS security rules without altering the front-end user interface.
              </p>
            </div>
          </div>
        )}

        {/* Save Bar */}
        <div className="pt-4 border-t border-slate-200 flex items-center justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors inline-flex items-center space-x-1.5"
          >
            <Save className="w-4 h-4" />
            <span>Save All Configuration</span>
          </button>
        </div>
      </form>
    </div>
  );
};

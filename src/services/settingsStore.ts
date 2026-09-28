import { BusinessContactSettings, HomepageContentSettings, SeoSettings, SocialLinksSettings } from '../types';
import { COMPANY_CONFIG } from '../data/companyConfig';
import { pullCmsCollection, pushCmsCollection } from './cmsSync';

const SETTINGS_STORAGE_KEY = 'ppo_cms_site_settings_v1';
const SETTINGS_EVENT = 'ppo_cms_site_settings_updated';

export interface FullSiteSettings {
  business: BusinessContactSettings;
  social: SocialLinksSettings;
  homepage: HomepageContentSettings;
  seo: SeoSettings;
}

export const INITIAL_SETTINGS: FullSiteSettings = {
  business: {
    companyName: 'PRECIZON Prosthetics & Orthotics',
    legalName: 'PRECIZON Prosthetics and Orthotics Clinic',
    tagline: 'PRECIZON in Care. Personalised for Every Patient.',
    phonePrimary: '08062757180',
    phonePrimaryRaw: '08062757180',
    phoneSecondary: '+91 8047683785',
    phoneSecondaryRaw: '+918047683785',
    whatsappDisplay: '+91 8062757180',
    whatsappRaw: '918062757180',
    emailOfficial: 'contact@precizonpo.in',
    emailCare: 'care@precizonpo.in',
    emailReferrals: 'referrals@precizonpo.in',
    addressLine1: 'Shop No. LG-289 & LG-298, Gaur City Centre',
    addressLine2: 'Char Murti Chowk, Sector 4, Greater Noida West',
    landmark: 'Near Char Murti Chowk / Kishan Chowk',
    city: 'Greater Noida West',
    state: 'Uttar Pradesh',
    postalCode: '201306',
    country: 'India',
    googleMapsEmbedUrl: 'https://maps.google.com/?q=Gaur+City+Centre+Greater+Noida+West',
    googleMapsLink: 'https://maps.google.com/?q=Gaur+City+Centre+Greater+Noida+West',
    workingHoursWeekday: 'Monday – Saturday: 9:30 AM – 6:30 PM',
    workingHoursSunday: 'Sunday: By Prior Appointment Only',
    appointmentNotice: 'Prior clinical appointment recommended for check socket fittings & gait analysis.'
  },
  social: {
    linkedin: 'https://linkedin.com/company/precision-prosthetics-orthotics',
    facebook: 'https://facebook.com/precisionprostheticsindia',
    instagram: 'https://instagram.com/precisionprosthetics_india',
    youtube: 'https://youtube.com/@precisionprosthetics',
    whatsapp: 'https://wa.me/919310454228'
  },
  homepage: {
    heroHeadline: 'Restoring Mobility, Dignity & Independence with Biomechanical Precision',
    heroSubtitle: 'Leading prosthetics, custom orthotics, and clinical gait rehabilitation in Delhi NCR. Every device is custom-scanned and verified with our mandatory transparent check socket protocol before definitive carbon lamination.',
    heroBadge: 'ISO 13485 Certified Clinical Protocol • Gaur City Centre',
    heroImage: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=1200',
    primaryCtaText: 'Schedule Clinical Consultation',
    secondaryCtaText: 'Explore Our Solutions',
    consultationCtaHeading: 'Begin Your Journey Toward Pain-Free, Independent Mobility',
    consultationCtaSubheading: 'Speak directly with our Lead Prosthetist & Orthotist. Comprehensive biomechanical evaluation, transparent check-socket verification, and clear rehabilitation roadmap.',
    consultationCtaButton: 'Book In-Person Consultation',
    featuredProductIds: ['prod-01', 'prod-02', 'prod-03', 'prod-04'],
    featuredTestimonialIds: ['t-01', 't-02', 't-03']
  },
  seo: {
    defaultTitle: 'Precision Prosthetics & Orthotics | Restoring Mobility & Independence | Noida NCR',
    defaultMetaDescription: 'Specialized clinical prosthetics, custom carbon AFOs, 3D scoliosis braces, and amputee gait retraining at Gaur City Centre, Greater Noida West.',
    openGraphImage: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=1200',
    businessName: 'Precision Prosthetics and Orthotics',
    siteUrl: 'https://precisionprosthetics.in'
  }
};

class SettingsStore {
  private settings: FullSiteSettings = INITIAL_SETTINGS;

  constructor() {
    this.load();
    void this.syncFromCloud();
  }

  private load() {
    try {
      const stored = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        this.settings = {
          business: { ...INITIAL_SETTINGS.business, ...(parsed.business || {}) },
          social: { ...INITIAL_SETTINGS.social, ...(parsed.social || {}) },
          homepage: { ...INITIAL_SETTINGS.homepage, ...(parsed.homepage || {}) },
          seo: { ...INITIAL_SETTINGS.seo, ...(parsed.seo || {}) }
        };
      } else {
        this.settings = { ...INITIAL_SETTINGS };
        this.save();
      }
    } catch (e) {
      console.error('Failed to load site settings', e);
      this.settings = { ...INITIAL_SETTINGS };
    }
  }

  private save() {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(this.settings));
      void pushCmsCollection('site_settings', [{ id: 'site-settings', ...this.settings }]);
      this.notify();
    } catch (e) {
      console.error('Failed to save settings', e);
    }
  }

  public async syncFromCloud() {
    const remote = await pullCmsCollection<FullSiteSettings & { id: string }>('site_settings');
    if (remote && remote.length > 0) {
      const { id: _id, ...settings } = remote[0];
      this.settings = {
        business: { ...INITIAL_SETTINGS.business, ...(settings.business || {}) },
        social: { ...INITIAL_SETTINGS.social, ...(settings.social || {}) },
        homepage: { ...INITIAL_SETTINGS.homepage, ...(settings.homepage || {}) },
        seo: { ...INITIAL_SETTINGS.seo, ...(settings.seo || {}) }
      };
      this.notify();
    } else {
      await pushCmsCollection('site_settings', [{ id: 'site-settings', ...this.settings }]);
    }
  }

  public getSettings(): FullSiteSettings {
    return { ...this.settings };
  }

  public getAllSettings(): FullSiteSettings {
    return this.getSettings();
  }

  public saveAll(newSettings: FullSiteSettings): FullSiteSettings {
    this.settings = { ...newSettings };
    this.save();
    return { ...this.settings };
  }

  public getBusiness(): BusinessContactSettings {
    return { ...this.settings.business };
  }

  public getSocial(): SocialLinksSettings {
    return { ...this.settings.social };
  }

  public getHomepage(): HomepageContentSettings {
    return { ...this.settings.homepage };
  }

  public getSeo(): SeoSettings {
    return { ...this.settings.seo };
  }

  public updateBusiness(businessUpdates: Partial<BusinessContactSettings>): BusinessContactSettings {
    this.settings.business = {
      ...this.settings.business,
      ...businessUpdates
    };
    this.save();
    return { ...this.settings.business };
  }

  public updateSocial(socialUpdates: Partial<SocialLinksSettings>): SocialLinksSettings {
    this.settings.social = {
      ...this.settings.social,
      ...socialUpdates
    };
    this.save();
    return { ...this.settings.social };
  }

  public updateHomepage(homepageUpdates: Partial<HomepageContentSettings>): HomepageContentSettings {
    this.settings.homepage = {
      ...this.settings.homepage,
      ...homepageUpdates
    };
    this.save();
    return { ...this.settings.homepage };
  }

  public updateSeo(seoUpdates: Partial<SeoSettings>): SeoSettings {
    this.settings.seo = {
      ...this.settings.seo,
      ...seoUpdates
    };
    this.save();
    return { ...this.settings.seo };
  }

  public subscribe(callback: () => void): () => void {
    const handler = () => callback();
    window.addEventListener(SETTINGS_EVENT, handler);
    return () => window.removeEventListener(SETTINGS_EVENT, handler);
  }

  private notify() {
    window.dispatchEvent(new CustomEvent(SETTINGS_EVENT));
  }
}

export const settingsStore = new SettingsStore();

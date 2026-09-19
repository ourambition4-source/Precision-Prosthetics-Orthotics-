import { BusinessContactSettings, HomepageContentSettings, SeoSettings, SocialLinksSettings } from '../types';
import { COMPANY_CONFIG } from '../data/companyConfig';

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
    companyName: 'Precision Prosthetics and Orthotics',
    legalName: 'Precision Prosthetics and Orthotics Clinic',
    tagline: 'Precision in Care. Personalised for Every Patient.',
    phonePrimary: '+91 93104 54228',
    phonePrimaryRaw: '+919310454228',
    phoneSecondary: '+91 93104 54229',
    phoneSecondaryRaw: '+919310454229',
    whatsappDisplay: '+91 93104 54228',
    whatsappRaw: '919310454228',
    emailOfficial: 'info@precisionprosthetics.in',
    emailCare: 'care@precisionprosthetics.in',
    emailReferrals: 'clinical@precisionprosthetics.in',
    addressLine1: 'Shop No. LG-289 & LG-298, Lower Ground Floor, Gaur City Centre',
    addressLine2: 'Char Murti Chowk, Greater Noida West',
    landmark: 'Opposite Gaur City Mall Entrance',
    city: 'Greater Noida',
    state: 'Uttar Pradesh',
    postalCode: '201009',
    country: 'India',
    googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.208753234934!2d77.4278453!3d28.6085189!2m3!1f0!2f0!3f0!3m2!1i1024!2f768!4f13.1!3m3!1m2!1s0x390cee22c676d1e3%3A0xb3a82f3ef423bc2e!2sGaur%20City%20Center!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
    googleMapsLink: 'https://maps.app.goo.gl/uP9f6YgV81zFv7QQA',
    workingHoursWeekday: 'Monday – Saturday: 10:00 AM – 7:00 PM',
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
      this.notify();
    } catch (e) {
      console.error('Failed to save settings', e);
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

import { supabase } from '../lib/supabase';

const LOGO_STORAGE_KEY = 'ppo_custom_brand_logo_v1';
const LOGO_SCALE_KEY = 'ppo_custom_brand_logo_scale_v1';
const LOGO_EVENT = 'ppo_brand_logo_updated';

export interface LogoConfig {
  customLogoUrl: string | null;
  scalePercent: number; // e.g. 100
  updatedAt: string | null;
}

class LogoStore {
  private customLogoUrl: string | null = null;
  private scalePercent: number = 100;
  private updatedAt: string | null = null;

  constructor() {
    this.load();
    void this.syncFromCloud();
  }

  private async syncFromCloud() {
    const { data, error } = await supabase
      .from('cms_documents')
      .select('data')
      .eq('entity_type', 'media')
      .eq('id', 'brand-logo')
      .maybeSingle();
    if (error || !data?.data) return;
    const remote = data.data as LogoConfig;
    this.customLogoUrl = remote.customLogoUrl || null;
    this.scalePercent = remote.scalePercent || 100;
    this.updatedAt = remote.updatedAt || null;
    if (this.customLogoUrl) this.updateFavicon(this.customLogoUrl);
    this.notify();
  }

  private load() {
    try {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem(LOGO_STORAGE_KEY);
        const storedScale = localStorage.getItem(LOGO_SCALE_KEY);
        if (stored) {
          this.customLogoUrl = stored;
        }
        if (storedScale) {
          const parsedScale = parseInt(storedScale, 10);
          if (!isNaN(parsedScale) && parsedScale >= 50 && parsedScale <= 200) {
            this.scalePercent = parsedScale;
          }
        }
      }
    } catch (e) {
      console.warn('Could not read logo from localStorage', e);
    }
  }

  public getLogoConfig(): LogoConfig {
    return {
      customLogoUrl: this.customLogoUrl,
      scalePercent: this.scalePercent,
      updatedAt: this.updatedAt
    };
  }

  public setCustomLogo(dataUrl: string, scale: number = 100) {
    this.customLogoUrl = dataUrl;
    this.scalePercent = scale;
    this.updatedAt = new Date().toISOString();

    try {
      localStorage.setItem(LOGO_STORAGE_KEY, dataUrl);
      localStorage.setItem(LOGO_SCALE_KEY, scale.toString());
      void this.persistToCloud();
      this.updateFavicon(dataUrl);
    } catch (e) {
      console.warn('Failed to save logo to localStorage', e);
    }

    this.notify();
  }

  public setScale(scale: number) {
    this.scalePercent = scale;
    try {
      localStorage.setItem(LOGO_SCALE_KEY, scale.toString());
      void this.persistToCloud();
    } catch (e) {
      // ignore
    }
    this.notify();
  }

  public resetToDefault() {
    this.customLogoUrl = null;
    this.scalePercent = 100;
    this.updatedAt = null;

    try {
      localStorage.removeItem(LOGO_STORAGE_KEY);
      localStorage.removeItem(LOGO_SCALE_KEY);
      void supabase.from('cms_documents').delete().eq('entity_type', 'media').eq('id', 'brand-logo');
      this.restoreDefaultFavicon();
    } catch (e) {
      // ignore
    }

    this.notify();
  }

  private async persistToCloud() {
    const { data: session } = await supabase.auth.getSession();
    if (!session.session) return;
    const { error } = await supabase.from('cms_documents').upsert({
      id: 'brand-logo',
      entity_type: 'media',
      status: 'published',
      data: this.getLogoConfig()
    }, { onConflict: 'id' });
    if (error) console.warn('[CMS] Could not save brand logo', error.message);
  }

  private updateFavicon(iconUrl: string) {
    if (typeof document === 'undefined') return;
    let link = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = iconUrl;
  }

  private restoreDefaultFavicon() {
    if (typeof document === 'undefined') return;
    const link = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
    if (link) {
      link.href = '/favicon.svg';
    }
  }

  private notify() {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(LOGO_EVENT, { 
        detail: this.getLogoConfig() 
      }));
    }
  }

  public subscribe(callback: (config: LogoConfig) => void): () => void {
    if (typeof window === 'undefined') return () => {};

    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<LogoConfig>;
      callback(customEvent.detail || this.getLogoConfig());
    };

    window.addEventListener(LOGO_EVENT, handler);
    return () => window.removeEventListener(LOGO_EVENT, handler);
  }
}

export const logoStore = new LogoStore();

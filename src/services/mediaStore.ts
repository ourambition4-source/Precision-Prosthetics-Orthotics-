import { MediaFolder, MediaItem } from '../types';
import { deleteCmsDocument, pushCmsCollection, syncCmsCollection } from './cmsSync';

const MEDIA_STORAGE_KEY = 'ppo_cms_media_v1';
const MEDIA_EVENT = 'ppo_cms_media_updated';

export const INITIAL_MEDIA: MediaItem[] = [
  {
    id: 'med-01',
    title: 'Carbon Dynamic Prosthetic Foot Assembly',
    url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800',
    folder: 'Products',
    fileType: 'image/jpeg',
    fileSize: '342 KB',
    dimensions: '1920 × 1280',
    altText: 'Dynamic carbon fiber prosthetic foot with multi-axial split-toe',
    createdAt: '2026-01-10T10:00:00.000Z'
  },
  {
    id: 'med-02',
    title: 'Microprocessor Smart Knee Unit',
    url: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=800',
    folder: 'Products',
    fileType: 'image/jpeg',
    fileSize: '418 KB',
    dimensions: '1920 × 1080',
    altText: 'Hydraulic sensor microprocessor knee chassis',
    createdAt: '2026-01-12T14:20:00.000Z'
  },
  {
    id: 'med-03',
    title: 'Custom Carbon Fiber Dynamic AFO',
    url: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=800',
    folder: 'Orthotics',
    fileType: 'image/jpeg',
    fileSize: '290 KB',
    dimensions: '1600 × 1200',
    altText: 'Carbon composite dynamic ankle-foot orthosis for drop foot',
    createdAt: '2026-01-20T11:00:00.000Z'
  },
  {
    id: 'med-04',
    title: '3D CAD/CAM Scoliosis TLSO Spinal Brace',
    url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
    folder: 'Orthotics',
    fileType: 'image/jpeg',
    fileSize: '315 KB',
    dimensions: '1800 × 1200',
    altText: 'Asymmetric 3D CAD scoliosis brace for adolescent curve correction',
    createdAt: '2026-02-01T09:30:00.000Z'
  },
  {
    id: 'med-05',
    title: 'Gait Training & Clinical Parallel Bars',
    url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200',
    folder: 'Rehabilitation',
    fileType: 'image/jpeg',
    fileSize: '512 KB',
    dimensions: '2048 × 1365',
    altText: 'Clinician assisting patient in gait retraining parallel bars',
    createdAt: '2026-02-05T16:00:00.000Z'
  },
  {
    id: 'med-06',
    title: 'Transparent Diagnostic Check Socket Fitting',
    url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
    folder: 'Prosthetics',
    fileType: 'image/jpeg',
    fileSize: '280 KB',
    dimensions: '1500 × 1000',
    altText: 'Transparent check socket evaluation of residual limb pressure points',
    createdAt: '2026-02-10T12:00:00.000Z'
  },
  {
    id: 'med-07',
    title: 'Verified Patient Portrait - Rajeshwar Sharma',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    folder: 'Testimonials',
    fileType: 'image/jpeg',
    fileSize: '115 KB',
    dimensions: '600 × 600',
    altText: 'Portrait of patient Rajeshwar Sharma',
    createdAt: '2026-02-15T15:00:00.000Z'
  },
  {
    id: 'med-08',
    title: 'Verified Patient Portrait - Sunita Mehra',
    url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400',
    folder: 'Testimonials',
    fileType: 'image/jpeg',
    fileSize: '128 KB',
    dimensions: '600 × 600',
    altText: 'Portrait of patient Sunita Mehra',
    createdAt: '2026-02-18T10:00:00.000Z'
  }
];

class MediaStore {
  private media: MediaItem[] = [];

  constructor() {
    this.load();
    void this.syncFromCloud();
  }

  private load() {
    try {
      const stored = localStorage.getItem(MEDIA_STORAGE_KEY);
      if (stored) {
        this.media = JSON.parse(stored);
      } else {
        this.media = [...INITIAL_MEDIA];
        this.save();
      }
    } catch (e) {
      console.error('Failed to load media', e);
      this.media = [...INITIAL_MEDIA];
    }
  }

  private save() {
    try {
      localStorage.setItem(MEDIA_STORAGE_KEY, JSON.stringify(this.media));
      void pushCmsCollection('media', this.media);
      this.notify();
    } catch (e) {
      console.error('Failed to save media', e);
    }
  }

  public async syncFromCloud() {
    await syncCmsCollection('media', this.media, (items) => {
      this.media = items.filter((item) => item.id !== 'brand-logo');
      this.notify();
    });
  }

  public getAll(): MediaItem[] {
    return [...this.media].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public getByFolder(folder: MediaFolder): MediaItem[] {
    return this.getAll().filter((m) => m.folder === folder);
  }

  public add(data: Omit<MediaItem, 'id' | 'createdAt'>): MediaItem {
    const item: MediaItem = {
      ...data,
      id: `med-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`,
      createdAt: new Date().toISOString()
    };
    this.media.unshift(item);
    this.save();
    return item;
  }

  public update(id: string, updates: Partial<MediaItem>): MediaItem | null {
    const idx = this.media.findIndex((m) => m.id === id);
    if (idx === -1) return null;

    this.media[idx] = {
      ...this.media[idx],
      ...updates
    };
    this.save();
    return this.media[idx];
  }

  public delete(id: string): boolean {
    const len = this.media.length;
    this.media = this.media.filter((m) => m.id !== id);
    if (this.media.length !== len) {
      this.save();
      void deleteCmsDocument('media', id);
      return true;
    }
    return false;
  }

  public subscribe(callback: () => void): () => void {
    const handler = () => callback();
    window.addEventListener(MEDIA_EVENT, handler);
    return () => window.removeEventListener(MEDIA_EVENT, handler);
  }

  private notify() {
    window.dispatchEvent(new CustomEvent(MEDIA_EVENT));
  }
}

export const mediaStore = new MediaStore();

import { ResourceArticle, ResourceCategory } from '../types';
import { deleteCmsDocument, pushCmsCollection, syncCmsCollection } from './cmsSync';

const RESOURCES_STORAGE_KEY = 'ppo_cms_resources_v1';
const RESOURCES_EVENT = 'ppo_cms_resources_updated';

export const INITIAL_RESOURCES: ResourceArticle[] = [
  {
    id: 'res-01',
    title: 'Understanding K-Level Mobility Scores in Lower-Limb Prosthetics',
    slug: 'understanding-k-level-mobility-scores',
    category: 'Prosthetics',
    featuredImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
    excerpt: 'A clinical guide explaining how prosthetic mobility levels (K0 to K4) determine component selection, energy return, and long-term functional goals.',
    mainContent: `The Medicare Functional Classification Level (commonly referred to as "K-Level") is a standardized clinical metric used by prosthetists and orthopedic surgeons worldwide to determine a patient's current ambulation potential and future functional capacity.

### The Five Mobility Levels:
- **K0 (Non-Ambulatory):** Patient does not possess the ability or potential to ambulate or transfer safely with or without assistance.
- **K1 (Household Ambulator):** Patient has the ability or potential to use a prosthesis for transfers or ambulation on level surfaces at fixed cadence. Typically prescribed single-axis feet and stability-locked knees.
- **K2 (Limited Community Ambulator):** Ability to navigate low-level environmental barriers such as curbs, stairs, or uneven surfaces. Multiaxial feet and lightweight polycentric knees are indicated.
- **K3 (Community Ambulator):** Ability to traverse most environmental barriers with variable cadence. Demands dynamic energy-storing carbon fiber feet and hydraulic or microprocessor knees.
- **K4 (High-Impact / Active):** Exceeds basic ambulation skills; exhibits high-impact, stress, or energy levels typical of athletic youth or rigorous manual occupations.

At Precision Prosthetics and Orthotics, we conduct comprehensive biomechanical assessments to ensure you are never under-prescribed or restricted by outdated hardware.`,
    author: 'Dr. Rajesh Sharma (Lead CPO)',
    publishDate: '2026-01-15',
    readTime: '4 min read',
    status: 'published',
    featured: true,
    seoTitle: 'Prosthetic K-Level Mobility Scores Explained | Precision Prosthetics',
    seoDescription: 'Learn how K0 to K4 mobility levels determine your prosthetic feet and knee components.',
    createdAt: '2026-01-15T09:00:00.000Z',
    updatedAt: '2026-01-20T10:00:00.000Z'
  },
  {
    id: 'res-02',
    title: 'Why the Check Socket Protocol Is Essential for Pain-Free Ambulation',
    slug: 'check-socket-fitting-protocol-essential-guide',
    category: 'Patient Education',
    featuredImage: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800',
    excerpt: 'Discover why our clinic strictly enforces a transparent diagnostic check socket before fabricating permanent carbon fiber sockets.',
    mainContent: `The residual limb is composed of soft muscular tissue, fluid, and vulnerable bony landmarks. Directly laminating a final carbon socket from a raw cast without an intermediate dynamic diagnostic stage frequently leads to pressure ulcers, distal pain, and wasted device expense.

### The Check Socket Workflow:
1. **Digital 3D Scan / Impression:** Precision non-contact optical scanning maps millimeter residual limb geometry.
2. **Transparent Diagnostic Thermoplastic Socket:** A clear test socket is formed and fitted with temporary alignment components.
3. **Static & Dynamic Weight-Bearing Verification:** Under dynamic walking load, the certified prosthetist directly observes skin blanching through the transparent plastic walls.
4. **Heat-Relief Modifications:** Any contact points on the fibular head, tibial crest, or distal bone are modified in real time.
5. **Definitive Carbon Lamination:** Only when total surface contact and zero focal pressure are confirmed is the ultra-light definitive carbon device laminated.`,
    author: 'Dr. Rajesh Sharma (Lead CPO)',
    publishDate: '2026-02-01',
    readTime: '5 min read',
    status: 'published',
    featured: true,
    seoTitle: 'Prosthetic Check Socket Protocol | Precision Prosthetics Noida',
    seoDescription: 'Why transparent check sockets guarantee skin health and pain-free prosthetic walking.',
    createdAt: '2026-02-01T11:00:00.000Z',
    updatedAt: '2026-02-05T14:30:00.000Z'
  },
  {
    id: 'res-03',
    title: 'Care and Maintenance Guide for Carbon Fiber Ankle-Foot Orthoses (AFO)',
    slug: 'care-and-maintenance-carbon-fiber-afo',
    category: 'Device Care',
    featuredImage: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=800',
    excerpt: 'Step-by-step practical tips to extend the lifespan of your custom dynamic carbon AFO and protect your skin.',
    mainContent: `Custom pre-impregnated carbon composite AFOs provide dynamic energy return and featherweight support. Follow these clinical guidelines to maintain maximum structural performance:

- **Daily Liner Hygiene:** Remove the inner padding every evening. Hand wash with lukewarm water and mild, fragrance-free soap. Air dry thoroughly away from heaters or direct scorching sun.
- **Footwear Matching:** Always wear your AFO with shoes having a heel height identical to what was calibrated during your clinic alignment. Altering heel height changes the tibia-to-vertical angle and can induce knee hyperextension or instability.
- **Skin Inspection Protocol:** Inspect your foot, ankle malleoli, and tibial crest for localized redness after removing the brace. Redness that persists for more than 20 minutes indicates a fit modification is needed at the clinic.
- **Avoid Solvents:** Never clean the carbon composite shell with acetone, bleach, or harsh industrial chemicals. Use a simple damp microfiber cloth.`,
    author: 'Dr. Sunita Varma (Senior Orthotist)',
    publishDate: '2026-02-14',
    readTime: '3 min read',
    status: 'published',
    featured: false,
    seoTitle: 'Carbon AFO Care & Maintenance Tips | Precision Orthotics',
    seoDescription: 'How to clean, inspect, and maintain your dynamic carbon ankle-foot orthosis.',
    createdAt: '2026-02-14T08:00:00.000Z',
    updatedAt: '2026-02-20T12:00:00.000Z'
  },
  {
    id: 'res-04',
    title: 'Adolescent Scoliosis Bracing: What Parents Need to Know About 3D CAD/CAM Braces',
    slug: 'adolescent-scoliosis-bracing-parents-guide',
    category: 'Appointment Preparation',
    featuredImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
    excerpt: 'How non-contact 3D scanning and modern asymmetric TLSO designs eliminate traumatic plaster casts while halting spinal curve progression.',
    mainContent: `When an orthopedic surgeon prescribes a spinal brace for Adolescent Idiopathic Scoliosis (AIS), parents are often worried about their child's comfort, emotional well-being, and compliance.

### Modern Advancements in Scoliosis Braces:
1. **Digital 3D Optical Capture:** We capture exact spinal contours using a high-precision handheld 3D laser scanner in under 90 seconds, completely avoiding traumatic wet plaster jackets.
2. **Asymmetric Derotation vs Simple Compression:** Modern CAD/CAM braces do not just squeeze the spine; they provide targeted rotational vectors and expansion chambers that guide natural spinal alignment during every breath.
3. **Concealable Profiles:** Modern low-profile polymers fit smoothly underneath school shirts and casual clothes without drawing unwanted attention.

Consistent wear during rapid growth spurts is the single most decisive factor in preventing surgical spinal fusion.`,
    author: 'Dr. Sunita Varma (Senior Orthotist)',
    publishDate: '2026-02-22',
    readTime: '6 min read',
    status: 'published',
    featured: true,
    seoTitle: 'Scoliosis TLSO Bracing for Parents | Precision Orthotics Noida',
    seoDescription: 'Parent guide to 3D scanned scoliosis braces and non-surgical curve management.',
    createdAt: '2026-02-22T13:00:00.000Z',
    updatedAt: '2026-02-28T09:00:00.000Z'
  }
];

class ResourcesStore {
  private articles: ResourceArticle[] = [];

  constructor() {
    this.load();
    void this.syncFromCloud();
  }

  private load() {
    try {
      const stored = localStorage.getItem(RESOURCES_STORAGE_KEY);
      if (stored) {
        this.articles = JSON.parse(stored);
      } else {
        this.articles = [...INITIAL_RESOURCES];
        this.save();
      }
    } catch (e) {
      console.error('Failed to load resources', e);
      this.articles = [...INITIAL_RESOURCES];
    }
  }

  private save() {
    try {
      localStorage.setItem(RESOURCES_STORAGE_KEY, JSON.stringify(this.articles));
      void pushCmsCollection('resource', this.articles, (item) => item.slug);
      this.notify();
    } catch (e) {
      console.error('Failed to save resources', e);
    }
  }

  public async syncFromCloud() {
    await syncCmsCollection('resource', this.articles, (items) => {
      this.articles = items;
      this.notify();
    }, (item) => item.slug);
  }

  public getAll(): ResourceArticle[] {
    return [...this.articles].sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());
  }

  public getPublished(): ResourceArticle[] {
    return this.getAll().filter((a) => a.status === 'published');
  }

  public getById(id: string): ResourceArticle | undefined {
    return this.articles.find((a) => a.id === id);
  }

  public getBySlug(slug: string): ResourceArticle | undefined {
    return this.articles.find((a) => a.slug === slug);
  }

  public add(data: Omit<ResourceArticle, 'id' | 'createdAt' | 'updatedAt'>): ResourceArticle {
    const item: ResourceArticle = {
      ...data,
      id: `res-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.articles.unshift(item);
    this.save();
    return item;
  }

  public create(data: Omit<ResourceArticle, 'id' | 'createdAt' | 'updatedAt'>): ResourceArticle {
    return this.add(data);
  }

  public toggleStatus(id: string): ResourceArticle | null {
    return this.togglePublish(id);
  }

  public update(id: string, updates: Partial<ResourceArticle>): ResourceArticle | null {
    const idx = this.articles.findIndex((a) => a.id === id);
    if (idx === -1) return null;

    this.articles[idx] = {
      ...this.articles[idx],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    this.save();
    return this.articles[idx];
  }

  public togglePublish(id: string): ResourceArticle | null {
    const item = this.getById(id);
    if (!item) return null;
    return this.update(id, { status: item.status === 'published' ? 'draft' : 'published' });
  }

  public delete(id: string): boolean {
    const len = this.articles.length;
    this.articles = this.articles.filter((a) => a.id !== id);
    if (this.articles.length !== len) {
      this.save();
      void deleteCmsDocument('resource', id);
      return true;
    }
    return false;
  }

  public subscribe(callback: () => void): () => void {
    const handler = () => callback();
    window.addEventListener(RESOURCES_EVENT, handler);
    return () => window.removeEventListener(RESOURCES_EVENT, handler);
  }

  private notify() {
    window.dispatchEvent(new CustomEvent(RESOURCES_EVENT));
  }
}

export const resourcesStore = new ResourcesStore();

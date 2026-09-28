import { DisplayNamePreference, TestimonialItem, TestimonialStatus } from '../types';
import { deleteCmsDocument, pushCmsCollection, syncCmsCollection } from './cmsSync';

const TESTIMONIAL_STORAGE_KEY = 'ppo_cms_testimonials_v1';
const TESTIMONIAL_EVENT = 'ppo_cms_testimonials_updated';

export const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-01',
    name: 'Rajeshwar Sharma',
    displayNamePreference: 'full_name',
    city: 'Noida Sector 62',
    service: 'Prosthetics',
    rating: 5,
    quote: 'The suction check-socket protocol was a turning point. After 8 months of skin breakdown from another clinic, Dr. Rajesh Sharma refitted me with a high-activity carbon foot. I can now walk 8,000+ daily steps pain-free at construction job sites.',
    fullStory: 'I suffered a transtibial amputation following an industrial accident. For nearly a year, I experienced terrible friction and blisters. Precision Prosthetics built a transparent check socket first, allowing us to pinpoint pressure on my tibial crest before making the final carbon socket. Now my gait is smooth and stable.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    clinicalOutcome: 'Daily steps increased from 1,200 to 8,400 with zero distal pressure sores.',
    recoveryMilestone: 'Returned to active on-site civil engineering supervision.',
    consent: true,
    status: 'published',
    featured: true,
    submissionSource: 'admin_manual',
    createdAt: '2026-01-10T11:00:00.000Z',
    updatedAt: '2026-02-01T14:20:00.000Z',
    createdBy: 'Dr. Rajesh Sharma'
  },
  {
    id: 't-02',
    name: 'Sunita Mehra',
    displayNamePreference: 'first_name_only',
    city: 'Greater Noida West',
    service: 'Orthotics',
    rating: 5,
    quote: 'Post-stroke foot drop made me fearful of stepping outside alone. The custom dynamic pre-preg carbon AFO fits smoothly inside normal walking shoes without bulky straps. I can walk unassisted to the community park again.',
    fullStory: 'After my ischemic stroke, I could not clear my left toes during walking, resulting in repeated stumbles. Standard plastic braces were hot and cumbersome. The lightweight carbon AFO from Precision gives me a springy push-off and complete walking confidence.',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300',
    clinicalOutcome: '10-Meter Walk Test speed increased by 58%; 100% elimination of toe scuffing.',
    recoveryMilestone: 'Independent outdoor community ambulation without walking stick.',
    consent: true,
    status: 'published',
    featured: true,
    submissionSource: 'admin_manual',
    createdAt: '2026-01-18T09:30:00.000Z',
    updatedAt: '2026-02-10T16:00:00.000Z',
    createdBy: 'Dr. Sunita Varma'
  },
  {
    id: 't-03',
    name: 'Harish Chandra Gupta',
    displayNamePreference: 'initials',
    city: 'Ghaziabad, Indirapuram',
    service: 'Prosthetics',
    rating: 5,
    quote: 'Transitioning from a mechanical knee to a microprocessor knee was life changing. Walking down highway overpass ramps and descending stairs step-over-step no longer terrifies me.',
    fullStory: 'As an above-knee amputee, I lived with constant anxiety of my knee joint buckling on slight slopes. The sensor-driven knee unit at Precision provides instant hydraulic stance resistance if I lose balance. The gait training in their clinic made all the difference.',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300',
    clinicalOutcome: 'Timed Up and Go (TUG) score improved from 24.6s to 12.8s.',
    recoveryMilestone: 'Confident bi-pedal navigation of stairs and Delhi Metro stations.',
    consent: true,
    status: 'published',
    featured: true,
    submissionSource: 'admin_manual',
    createdAt: '2026-02-05T15:15:00.000Z',
    updatedAt: '2026-02-20T10:45:00.000Z',
    createdBy: 'Dr. Rajesh Sharma'
  },
  {
    id: 't-04',
    name: 'Ananya Roy (Mother of Aarav, 13 yrs)',
    displayNamePreference: 'full_name',
    city: 'Noida Sector 50',
    service: 'Spinal & Pediatric',
    rating: 5,
    quote: 'Our orthopedic surgeon recommended a 3D CAD/CAM scoliosis TLSO brace when Aarav’s thoracic curve hit 32°. In 9 months of brace wear, curve progression was completely arrested to 21° in-brace.',
    fullStory: 'We were anxious about plaster casting, but Precision used a digital non-contact 3D surface scanner that took less than 2 minutes. The brace is trimmed discreetly and Aarav wears it under his school uniform without discomfort.',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    clinicalOutcome: 'Cobb angle reduced by 11 degrees with 96% sensor-verified compliance.',
    recoveryMilestone: 'Maintained active badminton training with full thoracic expansion.',
    consent: true,
    status: 'published',
    featured: false,
    submissionSource: 'admin_manual',
    createdAt: '2026-02-12T13:40:00.000Z',
    updatedAt: '2026-02-28T17:00:00.000Z',
    createdBy: 'Dr. Sunita Varma'
  },
  {
    id: 't-05',
    name: 'Vikramjit Singh',
    displayNamePreference: 'full_name',
    city: 'Delhi, Karol Bagh',
    service: 'Rehabilitation',
    rating: 5,
    quote: 'The clinical team here does not just hand you a prosthesis and send you home. Their parallel bar gait retraining, weight-bearing biofeedback, and stair drills made my recovery smooth and steady.',
    fullStory: 'Following my femoral amputation, I had developed a severe hip flexion contracture. The dedicated physiotherapy and gait conditioning protocol over 6 weeks enabled optimal alignment and posture before final device delivery.',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300',
    clinicalOutcome: 'Gait symmetry index improved from 64% to 94%.',
    recoveryMilestone: 'Driving modified vehicle and independent morning jogs.',
    consent: true,
    status: 'pending', // Seed a pending submission to demonstrate moderation flow
    featured: false,
    submissionSource: 'public_form',
    createdAt: '2026-03-08T16:20:00.000Z',
    updatedAt: '2026-03-08T16:20:00.000Z'
  },
  {
    id: 't-06',
    name: 'Priyanka Sen',
    displayNamePreference: 'first_name_only',
    city: 'Gurugram',
    service: 'Orthotics',
    rating: 5,
    quote: 'The silicone foot orthotics and diabetic pressure relief insoles saved my feet from recurring plantar ulcers.',
    consent: true,
    status: 'pending',
    featured: false,
    submissionSource: 'public_form',
    createdAt: '2026-03-09T10:15:00.000Z',
    updatedAt: '2026-03-09T10:15:00.000Z'
  }
];

class TestimonialStore {
  private testimonials: TestimonialItem[] = [];

  constructor() {
    this.load();
    void this.syncFromCloud();
  }

  private load() {
    try {
      const stored = localStorage.getItem(TESTIMONIAL_STORAGE_KEY);
      if (stored) {
        this.testimonials = JSON.parse(stored);
      } else {
        this.testimonials = [...INITIAL_TESTIMONIALS];
        this.save();
      }
    } catch (e) {
      console.error('Failed to load testimonials', e);
      this.testimonials = [...INITIAL_TESTIMONIALS];
    }
  }

  private save() {
    try {
      localStorage.setItem(TESTIMONIAL_STORAGE_KEY, JSON.stringify(this.testimonials));
      void pushCmsCollection('testimonial', this.testimonials);
      this.notify();
    } catch (e) {
      console.error('Failed to save testimonials', e);
    }
  }

  public async syncFromCloud() {
    await syncCmsCollection('testimonial', this.testimonials, (items) => {
      this.testimonials = items;
      this.notify();
    });
  }

  public getAll(): TestimonialItem[] {
    return [...this.testimonials].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public getPublished(): TestimonialItem[] {
    return this.getAll().filter((t) => t.status === 'published' && t.consent);
  }

  public getPending(): TestimonialItem[] {
    return this.getAll().filter((t) => t.status === 'pending');
  }

  public getFeatured(): TestimonialItem[] {
    return this.getPublished().filter((t) => t.featured);
  }

  public getById(id: string): TestimonialItem | undefined {
    return this.testimonials.find((t) => t.id === id);
  }

  // Public website patient submission (strictly saved as 'pending' with consent)
  public submitPublicReview(data: {
    name: string;
    city: string;
    service: TestimonialItem['service'];
    rating: number;
    quote: string;
    imageUrl?: string;
    consent: boolean;
  }): { success: boolean; item?: TestimonialItem; error?: string } {
    if (!data.consent) {
      return { success: false, error: 'Consent to display is required for submission.' };
    }
    if (!data.name.trim() || !data.quote.trim()) {
      return { success: false, error: 'Name and testimonial text are required.' };
    }

    const newTestimonial: TestimonialItem = {
      id: `t-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`,
      name: data.name.trim(),
      displayNamePreference: 'full_name',
      city: data.city.trim() || 'Delhi NCR',
      service: data.service,
      rating: Math.min(5, Math.max(1, data.rating || 5)),
      quote: data.quote.trim(),
      imageUrl: data.imageUrl,
      consent: true,
      status: 'pending', // NEVER published automatically
      featured: false,
      submissionSource: 'public_form',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.testimonials.unshift(newTestimonial);
    this.save();
    return { success: true, item: newTestimonial };
  }

  // Admin manual entry
  public addManual(data: Omit<TestimonialItem, 'id' | 'createdAt' | 'updatedAt'>): TestimonialItem {
    const item: TestimonialItem = {
      ...data,
      id: `t-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.testimonials.unshift(item);
    this.save();
    return item;
  }

  public create(data: Omit<TestimonialItem, 'id' | 'createdAt' | 'updatedAt'>): TestimonialItem {
    return this.addManual(data);
  }

  public update(id: string, updates: Partial<TestimonialItem>): TestimonialItem | null {
    const idx = this.testimonials.findIndex((t) => t.id === id);
    if (idx === -1) return null;

    this.testimonials[idx] = {
      ...this.testimonials[idx],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    this.save();
    return this.testimonials[idx];
  }

  public approve(id: string): TestimonialItem | null {
    return this.update(id, { status: 'published' });
  }

  public reject(id: string, adminNotes?: string): TestimonialItem | null {
    return this.update(id, { status: 'rejected', adminNotes: adminNotes || 'Rejected by moderator' });
  }

  public toggleFeatured(id: string): TestimonialItem | null {
    const item = this.getById(id);
    if (!item) return null;
    return this.update(id, { featured: !item.featured });
  }

  public delete(id: string): boolean {
    const len = this.testimonials.length;
    this.testimonials = this.testimonials.filter((t) => t.id !== id);
    if (this.testimonials.length !== len) {
      this.save();
      void deleteCmsDocument('testimonial', id);
      return true;
    }
    return false;
  }

  public subscribe(callback: () => void): () => void {
    const handler = () => callback();
    window.addEventListener(TESTIMONIAL_EVENT, handler);
    return () => window.removeEventListener(TESTIMONIAL_EVENT, handler);
  }

  private notify() {
    window.dispatchEvent(new CustomEvent(TESTIMONIAL_EVENT));
  }
}

export const testimonialStore = new TestimonialStore();

export function getPublicDisplayName(item: TestimonialItem): string {
  switch (item.displayNamePreference) {
    case 'first_name_only':
      return item.name.split(' ')[0];
    case 'initials':
      return item.name
        .split(' ')
        .filter(Boolean)
        .map((p) => p[0].toUpperCase() + '.')
        .join(' ');
    case 'anonymous':
      return 'Verified Patient';
    case 'full_name':
    default:
      return item.name;
  }
}

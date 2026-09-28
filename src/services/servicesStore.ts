import { ServiceItem } from '../types';
import { pushCmsCollection, syncCmsCollection } from './cmsSync';

const SERVICES_STORAGE_KEY = 'ppo_cms_services_v1';
const SERVICES_EVENT = 'ppo_cms_services_updated';

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'prosthetics',
    title: 'Advanced Prosthetic Solutions',
    slug: 'prosthetics',
    shortDescription: 'Custom lower-limb and upper-limb prosthetic engineering with verified transparent check socket protocol.',
    fullDescription: 'Our clinical prosthetics department specializes in restoring biomechanically sound, pain-free ambulation and upper-extremity grasp function. We utilize non-contact 3D digital shape scanning, multi-stage check socket diagnostics, vacuum-assisted suspension, and microprocessor components from world-leading manufacturers.',
    heroImage: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=1200',
    supportingImages: [
      'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800'
    ],
    features: [
      '100% Mandatory Check Socket Protocol before definitive carbon lamination',
      'Vacuum-assisted & pin-lock suspension liner customization',
      'Microprocessor knees (MPK) & bionic multi-grip terminal devices',
      'Targeted K-Level mobility assessment & cadence optimization'
    ],
    faqs: [
      {
        question: 'How long after amputation surgery can I be fitted with a prosthesis?',
        answer: 'Initial compression bandaging and residual limb shaping start within weeks. Once surgical incisions are fully healed, sutures removed, and edema stabilized (typically 6-8 weeks post-surgery), prosthetic check socket evaluation begins.'
      },
      {
        question: 'What is a check socket and why is it essential?',
        answer: 'A check socket is a clear, transparent diagnostic socket that allows our lead prosthetist to visually monitor skin blanching, total surface contact, and bone clearances under actual dynamic weight-bearing before crafting your final carbon fiber device.'
      }
    ],
    ctaText: 'Schedule Prosthetic Clinical Evaluation',
    seoTitle: 'Prosthetic Rehabilitation & Fitting | Precision Prosthetics Greater Noida',
    seoDescription: 'Specialized lower and upper limb prosthetic fittings with transparent check sockets and microprocessor technology in Delhi NCR.',
    status: 'published',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'orthotics',
    title: 'Custom Orthotic & Biomechanical Solutions',
    slug: 'orthotics',
    shortDescription: 'Ultra-light carbon AFOs, knee-ankle-foot orthoses, and spinal bracing engineered to correct alignment and restore gait efficiency.',
    fullDescription: 'Precision Orthotics designs custom biomechanical support systems that correct musculoskeletal deformity, stabilize neurological weakness, and offload vulnerable joints. Every brace is fabricated to 3D anatomical contours following video gait analysis and computerized joint torque calculations.',
    heroImage: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=1200',
    supportingImages: [
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800'
    ],
    features: [
      'Pre-preg carbon fiber composite AFOs weighing under 210g',
      'Ground Reaction and Stance-Control KAFO orthoses',
      'Non-contact 3D optical body scanning (no messy plaster)',
      'Pressure-offloading diabetic footwear & total contact insoles'
    ],
    faqs: [
      {
        question: 'Will a custom carbon AFO fit inside regular footwear?',
        answer: 'Yes. Our ultra-thin pre-impregnated carbon composite dynamic AFOs are specifically engineered with a low-profile footplate that fits seamlessly into standard athletic and casual shoes without requiring oversized modifications.'
      }
    ],
    ctaText: 'Book Orthotic Assessment',
    seoTitle: 'Custom Orthotics & Biomechanics | Precision Orthotics Noida',
    seoDescription: 'Advanced custom AFO, KAFO, and spinal bracing designed with 3D optical scanning in Greater Noida West.',
    status: 'published',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'rehabilitation',
    title: 'Clinical Rehabilitation & Gait Retraining',
    slug: 'rehabilitation',
    shortDescription: 'Dedicated amputee pre/post-prosthetic conditioning, balance training, and sensorimotor gait education.',
    fullDescription: 'A world-class device achieves full potential only when paired with structured clinical rehabilitation. Our in-house gait training facility features parallel bars, biofeedback weight scales, obstacle obstacle ramps, and dual-camera video gait tracking to teach symmetrical, fatigue-free movement.',
    heroImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200',
    supportingImages: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800'
    ],
    features: [
      'Pre-prosthetic contracture prevention & muscle strengthening',
      'Parallel bar weight-transfer & balance biofeedback drills',
      'Stair, ramp, and uneven terrain community obstacle training',
      'Dual-camera sagittal & coronal video gait analysis'
    ],
    faqs: [
      {
        question: 'Is gait training included in the prosthetic fitting package?',
        answer: 'Yes. Comprehensive initial gait retraining, balance drills, and donning/doffing education are core components of our complete clinical prosthetic fitting protocol.'
      }
    ],
    ctaText: 'Schedule Gait Assessment',
    seoTitle: 'Amputee Gait Retraining & Physiotherapy | Precision Rehab Noida',
    seoDescription: 'Clinical gait training lab and physiotherapy rehabilitation for prosthetic and orthotic patients.',
    status: 'published',
    updatedAt: new Date().toISOString()
  }
];

class ServicesStore {
  private services: ServiceItem[] = [];

  constructor() {
    this.load();
    void this.syncFromCloud();
  }

  private load() {
    try {
      const stored = localStorage.getItem(SERVICES_STORAGE_KEY);
      if (stored) {
        this.services = JSON.parse(stored);
      } else {
        this.services = [...INITIAL_SERVICES];
        this.save();
      }
    } catch (e) {
      console.error('Failed to load services', e);
      this.services = [...INITIAL_SERVICES];
    }
  }

  private save() {
    try {
      localStorage.setItem(SERVICES_STORAGE_KEY, JSON.stringify(this.services));
      void pushCmsCollection('service', this.services, (item) => item.slug);
      this.notify();
    } catch (e) {
      console.error('Failed to save services', e);
    }
  }

  public async syncFromCloud() {
    await syncCmsCollection('service', this.services, (items) => {
      this.services = items;
      this.notify();
    }, (item) => item.slug);
  }

  public getAll(): ServiceItem[] {
    return [...this.services];
  }

  public getById(id: string): ServiceItem | undefined {
    return this.services.find((s) => s.id === id);
  }

  public update(id: string, updates: Partial<ServiceItem>): ServiceItem | null {
    const idx = this.services.findIndex((s) => s.id === id);
    if (idx === -1) return null;

    this.services[idx] = {
      ...this.services[idx],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    this.save();
    return this.services[idx];
  }

  public subscribe(callback: () => void): () => void {
    const handler = () => callback();
    window.addEventListener(SERVICES_EVENT, handler);
    return () => window.removeEventListener(SERVICES_EVENT, handler);
  }

  private notify() {
    window.dispatchEvent(new CustomEvent(SERVICES_EVENT));
  }
}

export const servicesStore = new ServicesStore();

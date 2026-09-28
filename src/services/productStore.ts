import { Product, ProductCategory, ProductSide, ProductStatus } from '../types';
import { deleteCmsDocument, pushCmsCollection, syncCmsCollection } from './cmsSync';

const PRODUCT_STORAGE_KEY = 'ppo_cms_products_v1';
const PRODUCT_EVENT = 'ppo_cms_products_updated';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    name: 'Dynamic Response Carbon Fiber Prosthetic Foot',
    slug: 'carbon-fiber-dynamic-response-foot',
    category: 'Prosthetics',
    shortDescription: 'Multi-axial energy-storing carbon fiber foot designed for active community ambulation (K3/K4 mobility).',
    description: 'Engineered with aerospace-grade carbon composite laminates, this dynamic prosthetic foot provides dual-stage energy deflection and smooth progression from heel-strike to toe-off. Designed to absorb ground reaction impacts and adapt seamlessly to uneven terrain, slopes, and active occupational requirements.',
    featuredImage: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=800'
    ],
    indication: 'Transtibial and Transfemoral amputees requiring high energy return, variable cadence, and terrain compliance.',
    keyFeatures: [
      'Dual carbon C-spring energy storage architecture',
      'Multi-axial inversion/eversion compliance (±12°)',
      'Split-toe design for stability on irregular gravel and slopes',
      'Integrated lightweight titanium pyramid adapter',
      'Waterproof and corrosion-resistant seals'
    ],
    material: 'High-modulus carbon fiber matrix, aerospace grade titanium pyramid, polyurethane foot shell',
    availableSizes: '22 cm to 30 cm (Cat 1 to Cat 8 stiffness ratings based on patient weight and activity level)',
    side: 'Bilateral',
    suitableFor: 'Active adults and young amputees engaged in sports, prolonged standing, and outdoor occupations.',
    careInstructions: 'Inspect cosmetics shell every 6 months. Clean foot shell with mild soapy water; dry thoroughly. Avoid direct exposure to solvent-based chemicals.',
    notes: 'Requires dynamic alignment calibration in our Gaur City gait lab for optimal roll-over geometry.',
    featured: true,
    status: 'published',
    displayOrder: 1,
    seoTitle: 'Dynamic Carbon Fiber Prosthetic Foot | Precision Prosthetics Noida',
    seoDescription: 'High-energy return carbon prosthetic foot for active community mobility. Customized fitting at Gaur City Centre clinic.',
    imageAltText: 'Carbon fiber dynamic prosthetic foot assembly with multi-axial split-toe',
    createdAt: '2025-11-10T10:00:00.000Z',
    updatedAt: '2026-02-15T14:30:00.000Z',
    createdBy: 'Dr. Rajesh Sharma'
  },
  {
    id: 'prod-02',
    name: 'Microprocessor-Controlled Hydraulic Knee (MPK)',
    slug: 'microprocessor-controlled-hydraulic-knee',
    category: 'Prosthetics',
    shortDescription: 'Intelligent sensor-driven prosthetic knee offering real-time stumble recovery and stance stability.',
    description: 'This advanced microprocessor knee continuously monitors knee angle and axial ground loads 100 times per second. By actively regulating hydraulic resistance across stance and swing phases, it eliminates fear of buckling during stair descent, slopes, and crowded public navigation.',
    featuredImage: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800'
    ],
    indication: 'Transfemoral and Knee Disarticulation amputees (K2 to K4) requiring stumble protection.',
    keyFeatures: [
      'Real-time stumble recovery resistance triggered in 15 milliseconds',
      'Step-over-step stair and ramp descent algorithm',
      'Bluetooth clinician telemetry & customizable patient mobile app modes',
      'Long-life lithium battery (up to 48 hours continuous runtime)',
      'Sitting yield function for natural knee flexion'
    ],
    material: 'Aircraft-grade anodized aluminum alloy, carbon housing, hydraulic micro-valves',
    availableSizes: 'Universal adult chassis (Weight rated up to 136 kg / 300 lbs)',
    side: 'Bilateral',
    suitableFor: 'Adults with transfemoral limb loss seeking confidence on unpredictable outdoor surfaces.',
    careInstructions: 'Charge overnight every 2 days. Keep charging port clean and dry. Annual clinical software recalibration recommended.',
    notes: 'Fitted paired with custom anatomical ischial containment carbon socket.',
    featured: true,
    status: 'published',
    displayOrder: 2,
    seoTitle: 'Microprocessor Knee Unit (MPK) | Precision Prosthetics Greater Noida',
    seoDescription: 'Smart sensor-driven prosthetic knee for stumble recovery and smooth stair descent in Delhi NCR.',
    imageAltText: 'Microprocessor prosthetic knee unit with hydraulic sensor module',
    createdAt: '2025-12-01T11:00:00.000Z',
    updatedAt: '2026-01-20T09:15:00.000Z',
    createdBy: 'Dr. Rajesh Sharma'
  },
  {
    id: 'prod-03',
    name: 'Custom Carbon Fiber Dynamic Ankle-Foot Orthosis (AFO)',
    slug: 'custom-carbon-fiber-dynamic-afo',
    category: 'Orthotics',
    shortDescription: 'Ultra-lightweight dynamic energy-storing AFO for drop foot, hemiparesis, and gait asymmetry.',
    description: 'Custom-molded from high-strength pre-impregnated carbon composite, this dynamic AFO controls ankle equinus (foot drop) during swing phase while providing propulsion assistance at toe-off. Fits cleanly into standard athletic and dress footwear without bulky shoe modifications.',
    featuredImage: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800'
    ],
    indication: 'Foot drop secondary to stroke, multiple sclerosis, peroneal nerve injury, or Charcot-Marie-Tooth disease.',
    keyFeatures: [
      'Pre-preg carbon fiber composite construction weighs under 210 grams',
      'Posterior dynamic leaf strut returns energy to assist push-off',
      'Eliminates compensatory hip-hiking and circumduction gait',
      'Low-profile anterior tibial shell fits inside standard shoes',
      'Breathable, washable microfiber calf padding'
    ],
    material: 'High-modulus aerospace carbon fiber, epoxy resin, antimicrobial thermoformable padding',
    availableSizes: 'Custom fabricated to individual 3D optical scan & patient gait dynamics',
    side: 'Left',
    suitableFor: 'Neurological and orthopedic patients recovering walking autonomy without heavy plastic braces.',
    careInstructions: 'Wipe shell with damp cloth. Detach and hand-wash microfiber padding with gentle detergent. Air dry away from direct heat.',
    notes: 'Prescribed following video gait analysis in our biomechanics evaluation suite.',
    featured: true,
    status: 'published',
    displayOrder: 3,
    seoTitle: 'Custom Dynamic Carbon AFO | Precision Orthotics Noida',
    seoDescription: 'Ultra-light carbon fiber AFO for foot drop and stroke gait recovery. Custom 3D scanned in Greater Noida.',
    imageAltText: 'Custom carbon fiber dynamic AFO brace for drop foot restoration',
    createdAt: '2026-01-05T08:30:00.000Z',
    updatedAt: '2026-03-01T16:45:00.000Z',
    createdBy: 'Dr. Sunita Varma'
  },
  {
    id: 'prod-04',
    name: '3D CAD/CAM Corrective Scoliosis TLSO Brace',
    slug: '3d-cad-cam-scoliosis-tlso-brace',
    category: 'Pediatric & Spinal',
    shortDescription: 'Asymmetric 3D-scanned thoracolumbosacral orthosis for adolescent idiopathic scoliosis (AIS).',
    description: 'Designed using non-contact 3D digital surface scanning and CAD/CAM biomechanical modeling, this corrective TLSO applies targeted de-rotational three-point forces while creating expansion voids for breathing comfort. Delivers proven in-brace Cobb angle reduction with enhanced patient compliance.',
    featuredImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800'
    ],
    indication: 'Adolescent Idiopathic Scoliosis (Cobb angle 20° to 45°) during active skeletal growth stages (Risser 0-3).',
    keyFeatures: [
      'Digital optical 3D scan capture with zero traumatic plaster casting',
      'Asymmetric de-rotational vector forces tailored to specific curve apex',
      'Strategic expansion cavities allow thoracic chest expansion',
      'Low-profile copolymer construction concealed under everyday school uniform',
      'Integrated compliance logging sensor compatibility'
    ],
    material: 'Medical grade thermo-formable polypropylene/polyethylene copolymer, hypoallergenic foam liners',
    availableSizes: '100% custom fabricated to patient 3D anatomical scan',
    side: 'Not Applicable',
    suitableFor: 'Children and adolescents with progressive spinal curvature seeking non-surgical curve halt.',
    careInstructions: 'Clean interior shell daily with isopropyl alcohol wipes. Wear with 100% seamless cotton undershirt to protect skin.',
    notes: 'Routine 3-month orthopedic radiological review coordination provided.',
    featured: true,
    status: 'published',
    displayOrder: 4,
    seoTitle: 'Scoliosis TLSO Brace CAD/CAM | Precision Spinal Orthotics',
    seoDescription: 'Custom 3D scanned asymmetric scoliosis brace for pediatric and adolescent spinal curve correction in Delhi NCR.',
    imageAltText: '3D CAD/CAM customized corrective TLSO scoliosis spinal brace',
    createdAt: '2026-01-15T12:00:00.000Z',
    updatedAt: '2026-02-28T11:20:00.000Z',
    createdBy: 'Dr. Sunita Varma'
  },
  {
    id: 'prod-05',
    name: 'Multi-Articulating Myoelectric Bionic Hand',
    slug: 'multi-articulating-myoelectric-bionic-hand',
    category: 'Prosthetics',
    shortDescription: 'Advanced bionic hand with individually motorized digits and multi-channel EMG muscle sensor control.',
    description: 'Restoring functional grasp dexterity and intuitive movement, this myoelectric prosthetic hand features five independently motorized fingers with proportional speed control. Select between precision pinch, tripod, power grip, and key grasp through subtle forearm muscle contractions.',
    featuredImage: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=800',
    additionalImages: [],
    indication: 'Transradial, transhumeral, and wrist-disarticulation upper limb absence.',
    keyFeatures: [
      '5 independent DC micro-motors with compliant stall protection',
      '14 selectable pre-programmed functional grip patterns',
      'Proportional EMG surface electrode signal processing',
      'Durable silicone cosmetic glove or rugged black techno finish',
      'Quick-disconnect active wrist rotator attachment'
    ],
    material: 'Titanium and aircraft aluminum skeleton, carbon socket frame, silicone skin overlay',
    availableSizes: 'Small, Medium, Large hand sizes (Left and Right configurations)',
    side: 'Bilateral',
    suitableFor: 'Adults with upper extremity amputation seeking bi-manual workplace and fine-motor independence.',
    careInstructions: 'Protect electrical contacts from direct water immersion unless using waterproof silicone outer glove. Charge battery daily.',
    notes: 'Includes dedicated occupational therapy training package with biofeedback EMG simulator.',
    featured: false,
    status: 'published',
    displayOrder: 5,
    seoTitle: 'Bionic Myoelectric Hand Prosthesis | Precision Prosthetics',
    seoDescription: 'Myoelectric bionic upper limb prosthesis with multi-grip dexterity in Greater Noida West.',
    imageAltText: 'Multi-articulating myoelectric bionic prosthetic hand',
    createdAt: '2026-02-01T15:00:00.000Z',
    updatedAt: '2026-03-05T10:00:00.000Z',
    createdBy: 'Dr. Rajesh Sharma'
  },
  {
    id: 'prod-06',
    name: 'Bilateral Carbon Floor Reaction Orthosis (FRO)',
    slug: 'carbon-floor-reaction-orthosis-fro',
    category: 'Orthotics',
    shortDescription: 'Ground reaction orthosis engineered to control crouch gait and stabilize knee extensor weakness.',
    description: 'The Floor Reaction Orthosis utilizes ground reaction forces generated at heel contact to produce a powerful knee extension moment. Fabricated in ultra-rigid carbon fiber, it resists stance-phase knee collapse without requiring heavy metal locking joints.',
    featuredImage: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800',
    additionalImages: [],
    indication: 'Crouch gait in Cerebral Palsy, spina bifida, post-polio syndrome, and severe quad weakness.',
    keyFeatures: [
      'Rigid anterior tibial plate creates knee extension torque',
      'Solid ankle setting calibrated precisely to patient tibia-to-vertical angle',
      'Featherweight carbon composite saves metabolic walking energy',
      'Reinforced heel and plantar longitudinal arch support'
    ],
    material: 'Multi-layered carbon fiber and Kevlar composite, closed-cell plastazote lining',
    availableSizes: 'Custom molded from non-weight-bearing cast or 3D scan',
    side: 'Bilateral',
    suitableFor: 'Pediatric and adult patients with crouch posture seeking upright stance stability.',
    careInstructions: 'Inspect anterior strap tension regularly. Clean with damp cloth and dry before wear.',
    notes: 'Tuning of heel height and footwear rocker essential for optimal moment arm generation.',
    featured: false,
    status: 'published',
    displayOrder: 6,
    seoTitle: 'Carbon Floor Reaction Orthosis (FRO) | Precision Orthotics',
    seoDescription: 'Custom carbon FRO braces to correct crouch gait and stabilize quadriceps weakness.',
    imageAltText: 'Floor Reaction Orthosis (FRO) carbon brace',
    createdAt: '2026-02-10T14:20:00.000Z',
    updatedAt: '2026-02-25T17:00:00.000Z',
    createdBy: 'Dr. Sunita Varma'
  },
  {
    id: 'prod-07',
    name: 'Medical Silicone Suspension Prosthetic Liner',
    slug: 'silicone-suspension-prosthetic-liner',
    category: 'Components',
    shortDescription: 'Skin-friendly medical grade silicone liner with distal matrix stabilization to prevent elongations.',
    description: 'Designed to cushion sensitive bony prominences and protect fragile residual limb skin, this silicone liner features a stabilizing distal matrix that eliminates longitudinal pistoning during ambulation. Compatible with locking pin systems and active suction sockets.',
    featuredImage: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
    additionalImages: [],
    indication: 'Transtibial and transfemoral residual limbs requiring pressure distribution and skin lubrication.',
    keyFeatures: [
      'Medical grade platinum-cured silicone infused with mineral oils',
      'Distal stabilizing matrix controls tissue stretch and pistoning',
      'Seamless knitted fabric cover for effortless donning/doffing',
      'Available in locking pin and uniform cushion configurations'
    ],
    material: 'Platinum-cured medical silicone, high-stretch nylon/elastane exterior textile',
    availableSizes: 'Sizes 18 cm to 40 cm distal circumference (3 mm to 6 mm thickness profiles)',
    side: 'Not Applicable',
    suitableFor: 'Diabetic, vascular, and trauma amputees with sensitive residual limb tissue.',
    careInstructions: 'Wash inside-out daily with pH-neutral soap and warm water. Dry thoroughly with a clean towel; do not dry on heaters.',
    notes: 'Accurate residual limb circumference measurement 4 cm from distal end is mandatory.',
    featured: false,
    status: 'published',
    displayOrder: 7,
    seoTitle: 'Silicone Prosthetic Suspension Liner | Precision Components',
    seoDescription: 'Medical silicone cushioning liners for transtibial and transfemoral amputees in Greater Noida.',
    imageAltText: 'Silicone suspension prosthetic liner with distal locking attachment',
    createdAt: '2026-02-15T09:00:00.000Z',
    updatedAt: '2026-03-01T11:00:00.000Z',
    createdBy: 'Dr. Rajesh Sharma'
  },
  {
    id: 'prod-08',
    name: 'Pediatric Ponseti CTEV Abduction Splint (Clubfoot)',
    slug: 'pediatric-ponseti-ctev-abduction-splint',
    category: 'Accessories',
    shortDescription: 'Standard-of-care adjustable abduction bar and soft silicone booties for maintaining clubfoot correction.',
    description: 'Following serial casting correction for Congenital Talipes Equinovarus (CTEV), this specialized abduction bar maintains the prescribed 60°-70° external rotation and 15° dorsiflexion to prevent relapse while allowing gentle kicking movements.',
    featuredImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
    additionalImages: [],
    indication: 'Post-Ponseti casting phase for infant clubfoot (CTEV) maintenance protocol.',
    keyFeatures: [
      'Adjustable telescoping bar width matching infant shoulder distance',
      'Soft silicone-lined booties prevent heel slippage and friction sores',
      'Clinically locked 60°/70° external rotation bracket',
      'Quick-click snap-in boot detachment for diaper changes'
    ],
    material: 'Lightweight anodized aluminum bar, soft silicone footwear, leather straps',
    availableSizes: 'Boot sizes 00 to 8 (Infant 0 months to 4 years)',
    side: 'Bilateral',
    suitableFor: 'Infants and toddlers undergoing Ponseti CTEV maintenance protocol.',
    careInstructions: 'Check infant heels for redness during every removal. Keep boots fastened securely with cotton socks.',
    notes: 'Strict night-and-nap wear schedule recommended until age 4 to prevent deformity relapse.',
    featured: false,
    status: 'published',
    displayOrder: 8,
    seoTitle: 'Ponseti Clubfoot Abduction Splint | Precision Pediatric Orthotics',
    seoDescription: 'Pediatric CTEV abduction bar and booties for clubfoot correction maintenance in Noida NCR.',
    imageAltText: 'Pediatric Ponseti CTEV clubfoot abduction splint assembly',
    createdAt: '2026-02-20T10:00:00.000Z',
    updatedAt: '2026-03-02T13:30:00.000Z',
    createdBy: 'Dr. Sunita Varma'
  }
];

class ProductStore {
  private products: Product[] = [];

  constructor() {
    this.load();
    void this.syncFromCloud();
  }

  private load() {
    try {
      const stored = localStorage.getItem(PRODUCT_STORAGE_KEY);
      if (stored) {
        this.products = JSON.parse(stored);
      } else {
        this.products = [...INITIAL_PRODUCTS];
        this.save();
      }
    } catch (e) {
      console.error('Failed to load products from storage', e);
      this.products = [...INITIAL_PRODUCTS];
    }
  }

  private save() {
    try {
      localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(this.products));
      void pushCmsCollection('product', this.products, (item) => item.slug);
      this.notify();
    } catch (e) {
      console.error('Failed to save products', e);
    }
  }

  public async syncFromCloud() {
    await syncCmsCollection('product', this.products, (items) => {
      this.products = items;
      this.notify();
    }, (item) => item.slug);
  }

  public getAll(): Product[] {
    return [...this.products].sort((a, b) => a.displayOrder - b.displayOrder);
  }

  public getPublished(): Product[] {
    return this.getAll().filter((p) => p.status === 'published');
  }

  public getFeatured(): Product[] {
    return this.getPublished().filter((p) => p.featured);
  }

  public getById(id: string): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  public getBySlug(slug: string): Product | undefined {
    return this.products.find((p) => p.slug === slug);
  }

  public add(productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product {
    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.products.push(newProduct);
    this.save();
    return newProduct;
  }

  public create(productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product {
    return this.add(productData);
  }

  public toggleStatus(id: string, status?: ProductStatus): Product | null {
    if (status) {
      return this.update(id, { status });
    }
    return this.togglePublish(id);
  }

  public update(id: string, updates: Partial<Product>): Product | null {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) return null;

    this.products[index] = {
      ...this.products[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    this.save();
    return this.products[index];
  }

  public delete(id: string): boolean {
    const initialLen = this.products.length;
    this.products = this.products.filter((p) => p.id !== id);
    if (this.products.length !== initialLen) {
      this.save();
      void deleteCmsDocument('product', id);
      return true;
    }
    return false;
  }

  public togglePublish(id: string): Product | null {
    const p = this.getById(id);
    if (!p) return null;
    const nextStatus: ProductStatus = p.status === 'published' ? 'draft' : 'published';
    return this.update(id, { status: nextStatus });
  }

  public toggleFeatured(id: string): Product | null {
    const p = this.getById(id);
    if (!p) return null;
    return this.update(id, { featured: !p.featured });
  }

  public reorder(orderedIds: string[]) {
    this.products.forEach((p) => {
      const idx = orderedIds.indexOf(p.id);
      if (idx !== -1) {
        p.displayOrder = idx + 1;
      }
    });
    this.save();
  }

  public subscribe(callback: () => void): () => void {
    const handler = () => callback();
    window.addEventListener(PRODUCT_EVENT, handler);
    return () => window.removeEventListener(PRODUCT_EVENT, handler);
  }

  private notify() {
    window.dispatchEvent(new CustomEvent(PRODUCT_EVENT));
  }
}

export const productStore = new ProductStore();

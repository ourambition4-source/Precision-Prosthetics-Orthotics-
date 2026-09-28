import { ClinicalEnquiry, EnquiryNote, EnquiryPriority, EnquirySource, EnquiryStatus } from '../types';
import { deleteCmsDocument, pushCmsCollection, syncCmsCollection } from './cmsSync';

const STORAGE_KEY = 'ppo_clinical_enquiries_v1';
const EVENT_NAME = 'ppo_enquiry_store_updated';

// Clinician team list for assignments
export const CLINICIAN_LIST = [
  'Dr. Rajesh Sharma (Lead CPO)',
  'Dr. Sunita Varma (Senior Orthotist)',
  'Anil Kumar (Gait & Rehab Therapist)',
  'Pooja Mishra (Clinical Coordinator)',
  'Unassigned'
];

export const DISCIPLINE_OPTIONS = [
  'Lower-Limb Prosthetics (Transtibial / Below Knee)',
  'Lower-Limb Prosthetics (Transfemoral / Above Knee)',
  'Upper-Limb Prosthetics (Transradial / Transhumeral / Bionic)',
  'Lower-Limb Orthotics (Custom AFO / KAFO / Foot Braces)',
  'Spinal Orthotics (TLSO / LSO / Scoliosis Boston Brace)',
  'Pediatric Orthotics & CTEV Ponseti Splints',
  'Gait Training & Amputee Rehabilitation',
  'Socket Fit Assessment & Second Opinion',
  'General Clinical Enquiry'
];

// Seed realistic clinical enquiries for initial intake
const INITIAL_SEED_ENQUIRIES: ClinicalEnquiry[] = [
  {
    id: 'PPO-40912',
    patientName: 'Rameshwar Dayal',
    phone: '+91 98112 34567',
    email: 'rameshwar.dayal@gmail.com',
    city: 'Greater Noida West, Sector 1',
    discipline: 'Lower-Limb Prosthetics (Transtibial / Below Knee)',
    subCategory: 'Transtibial BK - Vacuum Suspension',
    conditionNotes: 'Right below-knee amputation 4 months ago following road trauma. Wound healed, seeking high-mobility carbon foot with silicon pin/vacuum liner. Currently using wheelchair.',
    kLevelEstimate: 'K3',
    source: 'consultation_modal',
    status: 'new',
    priority: 'urgent',
    assignedClinician: 'Dr. Rajesh Sharma (Lead CPO)',
    preferredContact: 'Phone',
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(), // 45 mins ago
    estimatedBudget: '₹1,20,000 - ₹1,80,000',
    isStarred: true,
    notes: [
      {
        id: 'n-1',
        author: 'System',
        text: 'Intake form submitted via website Consultation Booking portal.',
        createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
        type: 'system'
      }
    ]
  },
  {
    id: 'PPO-40898',
    patientName: 'Kavita Sundaram',
    phone: '+91 99201 88412',
    email: 'kavita.s@outlook.com',
    city: 'Noida Sector 62',
    discipline: 'Lower-Limb Orthotics (Custom AFO / KAFO / Foot Braces)',
    subCategory: 'Dynamic Carbon AFO - Foot Drop',
    conditionNotes: 'Left hemiparesis post-stroke 8 months ago. Experiencing severe toe drag and circumduction gait. Prescribed dynamic ankle-foot orthosis by neurologist.',
    kLevelEstimate: 'K2',
    source: 'lead_popup',
    status: 'reviewing',
    priority: 'high',
    assignedClinician: 'Dr. Sunita Varma (Senior Orthotist)',
    preferredContact: 'WhatsApp',
    createdAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(), // 2 hours ago
    lastContactedAt: new Date(Date.now() - 1 * 3600 * 1000).toISOString(),
    estimatedBudget: '₹28,000 - ₹45,000',
    notes: [
      {
        id: 'n-2',
        author: 'Pooja Mishra (Clinical Coordinator)',
        text: 'Reviewed discharge summary on WhatsApp. Recommended in-clinic gait video analysis for energy-storing pre-preg carbon AFO.',
        createdAt: new Date(Date.now() - 1 * 3600 * 1000).toISOString(),
        type: 'followup'
      }
    ]
  },
  {
    id: 'PPO-40854',
    patientName: 'Devendra Singhal',
    phone: '+91 97188 90214',
    email: 'd.singhal@yahoo.co.in',
    city: 'Ghaziabad, Indirapuram',
    discipline: 'Lower-Limb Prosthetics (Transfemoral / Above Knee)',
    subCategory: 'Transfemoral AK - Hydraulic / MPK Knee',
    conditionNotes: 'Left above-knee amputee for 5 years. Existing mechanical 4-bar knee worn out, experiencing knee buckling on slopes. Inquiring about hydraulic or microprocessor knee upgrade.',
    kLevelEstimate: 'K3',
    source: 'contact_page',
    status: 'scheduled',
    priority: 'high',
    assignedClinician: 'Dr. Rajesh Sharma (Lead CPO)',
    preferredContact: 'Phone',
    appointmentDate: new Date(Date.now() + 24 * 3600 * 1000).toISOString().split('T')[0],
    appointmentTime: '11:30 AM',
    createdAt: new Date(Date.now() - 18 * 3600 * 1000).toISOString(),
    estimatedBudget: '₹3,50,000 - ₹5,80,000',
    isStarred: true,
    notes: [
      {
        id: 'n-3',
        author: 'Dr. Rajesh Sharma (Lead CPO)',
        text: 'Consultation scheduled for tomorrow at 11:30 AM. Prepared hydraulic trial knee setup and check socket sizing kit.',
        createdAt: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
        type: 'clinical'
      }
    ]
  },
  {
    id: 'PPO-40810',
    patientName: 'Master Aarav (Guardian: Vikrant Mehra)',
    phone: '+91 98711 44520',
    email: 'vikrant.mehra@gmail.com',
    city: 'East Delhi, Mayur Vihar',
    discipline: 'Spinal Orthotics (TLSO / LSO / Scoliosis Boston Brace)',
    subCategory: 'Scoliosis TLSO Custom Thermoplastic',
    conditionNotes: '11-year-old child diagnosed with Adolescent Idiopathic Scoliosis (Cobb angle 28°). Prescribed 20-hour daily wearing custom TLSO brace by pediatric orthopedic surgeon.',
    kLevelEstimate: 'Pending Assessment',
    source: 'doctor_referral',
    status: 'fabricating',
    priority: 'high',
    assignedClinician: 'Dr. Sunita Varma (Senior Orthotist)',
    preferredContact: 'Phone',
    createdAt: new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString(),
    estimatedBudget: '₹35,000 - ₹48,000',
    notes: [
      {
        id: 'n-4',
        author: 'Dr. Sunita Varma (Senior Orthotist)',
        text: '3D body scan and cast measurements completed on Sep 17. CAD-CAM positive model milled. Thermoplastic lamination currently underway in workshop.',
        createdAt: new Date(Date.now() - 1 * 24 * 3600 * 1000).toISOString(),
        type: 'clinical'
      }
    ]
  },
  {
    id: 'PPO-40788',
    patientName: 'Mohd. Zubair Khan',
    phone: '+91 93100 78234',
    city: 'Bulandshahr / Greater Noida',
    discipline: 'Gait Training & Amputee Rehabilitation',
    subCategory: 'Bilateral Transtibial Gait Retraining',
    conditionNotes: 'Bilateral transtibial prostheses fitted elsewhere 6 months back. Suffers from severe lower back pain and asymmetric stride lengths. Seeking professional gait lab rehabilitation.',
    kLevelEstimate: 'K2',
    source: 'whatsapp_direct',
    status: 'evaluated',
    priority: 'medium',
    assignedClinician: 'Anil Kumar (Gait & Rehab Therapist)',
    preferredContact: 'WhatsApp',
    createdAt: new Date(Date.now() - 4 * 24 * 3600 * 1000).toISOString(),
    estimatedBudget: '₹18,000 (10 Sessions + Alignment Tuning)',
    notes: [
      {
        id: 'n-5',
        author: 'Anil Kumar (Gait & Rehab Therapist)',
        text: 'Initial gait analysis showed 15mm height discrepancy between left and right pylons. Adjusted pylon clamp alignment. Enrolled in 2-week daily balance & weight-bearing retraining.',
        createdAt: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString(),
        type: 'clinical'
      }
    ]
  },
  {
    id: 'PPO-40742',
    patientName: 'Sunita Chawla',
    phone: '+91 98104 55678',
    email: 'chawla.s@rediffmail.com',
    city: 'Noida Sector 50',
    discipline: 'Upper-Limb Prosthetics (Transradial / Transhumeral / Bionic)',
    subCategory: 'Transradial Myoelectric Bionic Hand',
    conditionNotes: 'Below elbow limb loss on dominant right hand. Interested in multi-articulating bionic hand with multi-grip modes for computer typing and daily cooking tasks.',
    kLevelEstimate: 'Pending Assessment',
    source: 'consultation_modal',
    status: 'scheduled',
    priority: 'urgent',
    assignedClinician: 'Dr. Rajesh Sharma (Lead CPO)',
    preferredContact: 'Phone',
    appointmentDate: new Date(Date.now() + 2 * 24 * 3600 * 1000).toISOString().split('T')[0],
    appointmentTime: '03:00 PM',
    createdAt: new Date(Date.now() - 5 * 24 * 3600 * 1000).toISOString(),
    estimatedBudget: '₹4,50,000 - ₹8,00,000',
    isStarred: true,
    notes: [
      {
        id: 'n-6',
        author: 'Pooja Mishra (Clinical Coordinator)',
        text: 'Scheduled trial myo-tester appointment for Friday 3:00 PM. Electromyographic signal strength test arranged.',
        createdAt: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString(),
        type: 'followup'
      }
    ]
  },
  {
    id: 'PPO-40690',
    patientName: 'Subhash Chandra Bose',
    phone: '+91 96540 12890',
    city: 'Meerut, UP',
    discipline: 'Socket Fit Assessment & Second Opinion',
    subCategory: 'Residual Limb Pressure Sore & Revision Socket',
    conditionNotes: 'Existing hard acrylic socket causes recurring distolateral fibular head ulceration. Unable to bear weight for more than 30 minutes.',
    kLevelEstimate: 'K2',
    source: 'phone_walkin',
    status: 'completed',
    priority: 'medium',
    assignedClinician: 'Dr. Rajesh Sharma (Lead CPO)',
    preferredContact: 'Phone',
    createdAt: new Date(Date.now() - 9 * 24 * 3600 * 1000).toISOString(),
    estimatedBudget: '₹45,000 (Transparent Check Socket + Flexible Inner Lamination)',
    notes: [
      {
        id: 'n-7',
        author: 'Dr. Rajesh Sharma (Lead CPO)',
        text: 'Fabricated flexible silicone inner socket with carbon frame cutouts over fibular head. Pressure mapped under dynamic load. Patient reports zero localized pain. Final delivery verified.',
        createdAt: new Date(Date.now() - 1 * 24 * 3600 * 1000).toISOString(),
        type: 'clinical'
      }
    ]
  }
];

class EnquiryStore {
  private enquiries: ClinicalEnquiry[] = [];
  private initialized = false;

  constructor() {
    this.init();
    void this.syncFromCloud();
  }

  private init() {
    if (this.initialized) return;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        this.enquiries = JSON.parse(stored);
      } else {
        this.enquiries = INITIAL_SEED_ENQUIRIES;
        this.persist();
      }
    } catch {
      this.enquiries = INITIAL_SEED_ENQUIRIES;
    }
    this.initialized = true;
  }

  private persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.enquiries));
      void pushCmsCollection('consultation', this.enquiries);
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { count: this.enquiries.length } }));
      }
    } catch (e) {
      console.error('Failed to persist enquiries', e);
    }
  }

  public async syncFromCloud() {
    await syncCmsCollection('consultation', this.enquiries, (items) => {
      this.enquiries = items;
      this.initialized = true;
      if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent(EVENT_NAME));
    });
  }

  public getAll(): ClinicalEnquiry[] {
    this.init();
    return [...this.enquiries];
  }

  public getById(id: string): ClinicalEnquiry | undefined {
    this.init();
    return this.enquiries.find((e) => e.id === id);
  }

  public addEnquiry(data: Partial<ClinicalEnquiry>): ClinicalEnquiry {
    this.init();
    const newId = `PPO-${Math.floor(10000 + Math.random() * 90000)}`;
    const newEnquiry: ClinicalEnquiry = {
      id: newId,
      patientName: data.patientName || 'Unknown Patient',
      phone: data.phone || '',
      email: data.email || '',
      city: data.city || 'Greater Noida West',
      discipline: data.discipline || 'Prosthetics',
      subCategory: data.subCategory || '',
      conditionNotes: data.conditionNotes || '',
      kLevelEstimate: data.kLevelEstimate || 'Pending Assessment',
      source: data.source || 'consultation_modal',
      status: 'new',
      priority: data.priority || 'high',
      assignedClinician: data.assignedClinician || 'Unassigned',
      preferredContact: data.preferredContact || 'Phone',
      createdAt: new Date().toISOString(),
      notes: [
        {
          id: `note-${Date.now()}`,
          author: 'Clinical Intake Desk',
          text: `Enquiry logged via ${data.source || 'Website'}. Initial request: ${data.discipline || 'General'}`,
          createdAt: new Date().toISOString(),
          type: 'system'
        }
      ]
    };

    this.enquiries = [newEnquiry, ...this.enquiries];
    this.persist();
    return newEnquiry;
  }

  public updateEnquiry(id: string, updates: Partial<ClinicalEnquiry>): ClinicalEnquiry | null {
    this.init();
    const index = this.enquiries.findIndex((e) => e.id === id);
    if (index === -1) return null;

    const current = this.enquiries[index];
    const updated: ClinicalEnquiry = {
      ...current,
      ...updates
    };

    this.enquiries[index] = updated;
    this.persist();
    return updated;
  }

  public updateStatus(id: string, status: EnquiryStatus): ClinicalEnquiry | null {
    return this.updateEnquiry(id, {
      status,
      lastContactedAt: status === 'contacted' ? new Date().toISOString() : undefined
    });
  }

  public delete(id: string): boolean {
    return this.deleteEnquiry(id);
  }

  public addNote(id: string, text: string, author = 'Clinical Team', type: 'clinical' | 'followup' | 'system' = 'clinical'): boolean {
    this.init();
    const enquiry = this.enquiries.find((e) => e.id === id);
    if (!enquiry) return false;

    const newNote: EnquiryNote = {
      id: `n-${Date.now()}`,
      author,
      text,
      createdAt: new Date().toISOString(),
      type
    };

    enquiry.notes = [newNote, ...(enquiry.notes || [])];
    this.persist();
    return true;
  }

  public deleteEnquiry(id: string): boolean {
    this.init();
    const initialLen = this.enquiries.length;
    this.enquiries = this.enquiries.filter((e) => e.id !== id);
    if (this.enquiries.length !== initialLen) {
      this.persist();
      void deleteCmsDocument('consultation', id);
      return true;
    }
    return false;
  }

  public batchUpdateStatus(ids: string[], status: EnquiryStatus): void {
    this.init();
    this.enquiries = this.enquiries.map((e) => {
      if (ids.includes(e.id)) {
        return {
          ...e,
          status,
          lastContactedAt: status === 'contacted' ? new Date().toISOString() : e.lastContactedAt
        };
      }
      return e;
    });
    this.persist();
  }

  public toggleStar(id: string): void {
    this.init();
    const item = this.enquiries.find((e) => e.id === id);
    if (item) {
      item.isStarred = !item.isStarred;
      this.persist();
    }
  }

  public resetToDefault(): void {
    this.enquiries = INITIAL_SEED_ENQUIRIES;
    this.persist();
  }

  public getNewEnquiriesCount(): number {
    this.init();
    return this.enquiries.filter((e) => e.status === 'new').length;
  }

  public subscribe(callback: () => void): () => void {
    if (typeof window === 'undefined') return () => {};
    const handler = () => callback();
    window.addEventListener(EVENT_NAME, handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener(EVENT_NAME, handler);
      window.removeEventListener('storage', handler);
    };
  }
}

export const enquiryStore = new EnquiryStore();

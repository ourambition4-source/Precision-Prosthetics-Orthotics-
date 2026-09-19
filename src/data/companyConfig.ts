export interface CompanyConfig {
  companyName: string;
  legalName: string;
  businessType: string;
  tagline: string;
  address: {
    line1: string;
    line2: string;
    landmark: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    fullDisplay: string;
  };
  phone: {
    primaryDisplay: string;
    primaryRaw: string;
    secondaryDisplay: string;
    secondaryRaw: string;
  };
  whatsapp: {
    display: string;
    raw: string;
    defaultPrefilledMessage: string;
    chatUrl: string;
  };
  email: {
    official: string;
    care: string;
    referrals: string;
  };
  workingHours: {
    mondayToSaturday: string;
    sunday: string;
    holidays: string;
    appointmentNote: string;
  };
  website: {
    domain: string;
    url: string;
  };
  maps: {
    embedQuery: string;
    url: string;
    locationNote: string;
  };
  socialLinks: {
    linkedin?: string;
    facebook?: string;
    instagram?: string;
    youtube?: string;
  };
  about: {
    mission: string;
    vision: string;
    clinicalApproach: string;
    rehabilitationPhilosophy: string;
    patientCarePhilosophy: string;
    fabricationApproach: string;
  };
}

export const COMPANY_CONFIG: CompanyConfig = {
  companyName: 'Precision Prosthetics and Orthotics',
  legalName: 'Precision Prosthetics and Orthotics',
  businessType: 'Prosthetic, Orthotic & Rehabilitation Clinical Centre',
  tagline: 'Precision in Care. Personalised for Every Patient.',
  address: {
    line1: 'Shop No. LG-289 & LG-298, Gaur City Centre',
    line2: 'Sector 4, Gaur City 1',
    landmark: 'Near Char Murti Chowk / Kishan Chowk',
    city: 'Greater Noida West',
    state: 'Uttar Pradesh',
    postalCode: '201306',
    country: 'India',
    fullDisplay: 'Shop No. LG-289 & LG-298, Gaur City Centre, Near Char Murti Chowk, Sector 4, Greater Noida West, Uttar Pradesh 201306, India'
  },
  phone: {
    primaryDisplay: '08062757180',
    primaryRaw: '08062757180',
    secondaryDisplay: '+91 8047683785',
    secondaryRaw: '+918047683785'
  },
  whatsapp: {
    display: '+91 8062757180',
    raw: '918062757180',
    defaultPrefilledMessage: 'Hello, I would like to enquire about prosthetic/orthotic services at Precision Prosthetics and Orthotics.',
    chatUrl: 'https://wa.me/918062757180?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20prosthetic%2Forthotic%20services%20at%20Precision%20Prosthetics%20and%20Orthotics.'
  },
  email: {
    official: 'contact@precizonpo.in',
    care: 'care@precizonpo.in',
    referrals: 'referrals@precizonpo.in'
  },
  workingHours: {
    mondayToSaturday: 'Monday – Saturday: 9:30 AM – 6:30 PM',
    sunday: 'Sunday: Prior Appointment Only',
    holidays: 'Closed on Major Public Holidays',
    appointmentNote: 'Prior appointment recommended for thorough clinical assessments and socket alignment reviews.'
  },
  website: {
    domain: 'www.precizonpo.in',
    url: 'https://www.precizonpo.in'
  },
  maps: {
    embedQuery: 'Precision Prosthetics and Orthotics, Gaur City Centre, Greater Noida West',
    url: 'https://maps.google.com/?q=Gaur+City+Centre+Greater+Noida+West',
    locationNote: 'Easily accessible via Char Murti Chowk with dedicated patient elevator access to the Lower Ground floor.'
  },
  socialLinks: {
    linkedin: 'https://www.linkedin.com/company/precision-prosthetics-and-orthotics',
    facebook: '',
    instagram: '',
    youtube: ''
  },
  about: {
    mission: 'To restore mobility and enhance independence for individuals with limb absence or musculoskeletal impairments through individualized, high-precision prosthetic, orthotic, and rehabilitation care.',
    vision: 'To be a trusted center of clinical excellence where anatomical precision meets empathetic patient care, enabling every individual to realize their functional mobility goals.',
    clinicalApproach: 'Every patient evaluation begins with detailed anatomical assessment, range-of-motion testing, limb volume review, and lifestyle alignment. Devices are customized to the individual rather than offering one-size-fits-all options.',
    rehabilitationPhilosophy: 'A prosthesis or orthosis is only as effective as the rehabilitation and training accompanying it. We provide structured gait training, balance development, and ongoing socket adjustments to ensure safe, confident daily use.',
    patientCarePhilosophy: 'We prioritize patient dignity, comfort, and transparency throughout every stage of care. We encourage family participation and provide clear communication without unrealistic guarantees.',
    fabricationApproach: 'Utilizing precision 3D surface scanning, transparent diagnostic check socket trials to visually inspect fit and pressure distribution, and lightweight durable composite lamination.'
  }
};

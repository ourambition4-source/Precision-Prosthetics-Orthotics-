import { FAQItem } from '../types';
import { COMPANY_CONFIG } from './companyConfig';

export const FAQ_ITEMS: FAQItem[] = [
  {
    category: 'consultation',
    question: 'How do I prepare for my first prosthetic or orthotic assessment at Precision?',
    answer: 'Bring any recent medical discharge summaries, operative notes, X-rays, and current prescriptions from your orthopedic doctor or physiotherapist. Wear comfortable, loose-fitting clothing that allows easy inspection of the residual limb or affected joint. We encourage you to bring a family member or caregiver to the session.'
  },
  {
    category: 'prosthetics',
    question: 'When can I be fitted with a prosthesis after amputation surgery?',
    answer: 'Fitting typically begins after surgical incisions have completely healed, sutures have been removed, and the initial swelling has subsided—usually 4 to 8 weeks post-surgery depending on healing. Pre-prosthetic limb shaping with silicone shrinkers or elastic bandaging can begin earlier under clinical supervision.'
  },
  {
    category: 'prosthetics',
    question: 'What is a diagnostic check socket, and why is it essential?',
    answer: 'A check socket is a transparent, test socket made from medical-grade thermoplastic. It allows our clinical team to visually inspect your skin against the socket, evaluate pressure points, check for blanching, and verify total surface contact before we laminate the final permanent carbon fiber device.'
  },
  {
    category: 'prosthetics',
    question: 'How often will my prosthetic socket need adjustment?',
    answer: 'During the first 6 to 12 months, residual limbs naturally decrease in volume as edema resolves and muscles tone. We provide scheduled adjustments, volume-compensating prosthetic sock regimens, and liner revisions. We recommend routine clinical reviews every 3 to 6 months.'
  },
  {
    category: 'orthotics',
    question: 'What is the difference between a custom orthosis and a prefabricated brace?',
    answer: 'Prefabricated braces are off-the-shelf sizes designed for temporary or generic support. Custom orthoses (like custom AFOs, KAFOs, or spinal jackets) are individually fabricated from a 3D scan or plaster cast of your unique anatomy, offering precise biomechanical leverage, pressure relief over sensitive areas, and superior long-term durability.'
  },
  {
    category: 'orthotics',
    question: 'How long should I wear my custom AFO or spinal orthosis each day?',
    answer: 'Your wearing schedule is prescribed by your clinician depending on your condition. For new orthoses, we usually recommend a gradual break-in schedule (e.g., 1–2 hours on day one, checking skin for redness, and adding 1–2 hours daily) to ensure skin tolerance before full-day wear.'
  },
  {
    category: 'rehabilitation',
    question: 'Does Precision provide walking and gait training?',
    answer: 'Yes. Supplying the device is only part of the journey. We conduct structured in-clinic gait retraining, balance and weight-shifting exercises, stairs and ramp navigation training, and collaborate with your local physiotherapist for continuous progress.'
  },
  {
    category: 'general',
    question: 'Do you offer home visit assessments in Greater Noida and NCR for restricted mobility patients?',
    answer: 'Yes, for patients who face mobility challenges traveling to our Gaur City Centre clinical facility, our team provides scheduled home evaluation visits within Greater Noida, Noida, and surrounding NCR areas. You can select "Home Visit Evaluation" in our consultation booking form.'
  }
];

export const CLINIC_CONTACT_DETAILS = {
  name: COMPANY_CONFIG.companyName,
  legalName: COMPANY_CONFIG.legalName,
  centerName: COMPANY_CONFIG.businessType,
  addressLine1: COMPANY_CONFIG.address.line1,
  addressLine2: `${COMPANY_CONFIG.address.line2}, ${COMPANY_CONFIG.address.landmark}`,
  city: COMPANY_CONFIG.address.city,
  stateZip: `${COMPANY_CONFIG.address.state} ${COMPANY_CONFIG.address.postalCode}, ${COMPANY_CONFIG.address.country}`,
  phoneDisplay: COMPANY_CONFIG.phone.primaryDisplay,
  phoneRaw: COMPANY_CONFIG.phone.primaryRaw,
  altPhoneDisplay: COMPANY_CONFIG.phone.secondaryDisplay,
  altPhoneRaw: COMPANY_CONFIG.phone.secondaryRaw,
  whatsappDisplay: COMPANY_CONFIG.whatsapp.display,
  whatsappRaw: COMPANY_CONFIG.whatsapp.raw,
  whatsappChatUrl: COMPANY_CONFIG.whatsapp.chatUrl,
  email: COMPANY_CONFIG.email.official,
  referralsEmail: COMPANY_CONFIG.email.referrals,
  careEmail: COMPANY_CONFIG.email.care,
  website: COMPANY_CONFIG.website.url,
  websiteDisplay: COMPANY_CONFIG.website.domain,
  hours: {
    weekdays: COMPANY_CONFIG.workingHours.mondayToSaturday,
    sunday: COMPANY_CONFIG.workingHours.sunday,
    holidays: COMPANY_CONFIG.workingHours.holidays,
    appointmentNote: COMPANY_CONFIG.workingHours.appointmentNote
  },
  mapsUrl: COMPANY_CONFIG.maps.url,
  locationNote: COMPANY_CONFIG.maps.locationNote
};


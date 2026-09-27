export type NavTab = 
  | 'home' 
  | 'about' 
  | 'prosthetics' 
  | 'orthotics' 
  | 'rehabilitation' 
  | 'journey' 
  | 'products'
  | 'testimonials'
  | 'resources' 
  | 'contact'
  | 'visualizer'
  | 'admin';

export type AdminSubRoute = 
  | 'dashboard'
  | 'products'
  | 'testimonials'
  | 'services'
  | 'resources'
  | 'consultations'
  | 'media'
  | 'settings';

export type AdminRole = 'admin' | 'editor';

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  avatarUrl?: string;
  lastLogin?: string;
}

export interface AdminSession {
  token: string;
  user: AdminUser;
  expiresAt: number;
}

// -------------------------------------------------------------
// Product Management
// -------------------------------------------------------------
export type ProductCategory = 
  | 'Prosthetics' 
  | 'Orthotics' 
  | 'Rehabilitation' 
  | 'Components' 
  | 'Accessories'
  | 'Pediatric & Spinal';

export type ProductSide = 'Left' | 'Right' | 'Bilateral' | 'Not Applicable';
export type ProductStatus = 'draft' | 'published' | 'archived';

export interface ProductImage {
  id: string;
  url: string;
  altText: string;
  isFeatured?: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  featuredImage: string;
  additionalImages: string[];
  
  // Clinical / Product Details
  indication: string;
  keyFeatures: string[];
  material: string;
  availableSizes: string;
  side: ProductSide;
  suitableFor: string;
  careInstructions: string;
  notes?: string;

  // Display & SEO
  featured: boolean;
  status: ProductStatus;
  displayOrder: number;
  seoTitle?: string;
  seoDescription?: string;
  imageAltText?: string;

  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
}

// -------------------------------------------------------------
// Testimonial System
// -------------------------------------------------------------
export type TestimonialStatus = 'pending' | 'published' | 'rejected';
export type DisplayNamePreference = 'full_name' | 'first_name_only' | 'initials' | 'anonymous';

export interface TestimonialItem {
  id: string;
  name: string;
  displayNamePreference: DisplayNamePreference;
  city: string;
  service: 'Prosthetics' | 'Orthotics' | 'Rehabilitation' | 'Spinal & Pediatric' | 'Other';
  rating: number; // 1-5
  quote: string;
  fullStory?: string;
  imageUrl?: string;
  clinicalOutcome?: string;
  recoveryMilestone?: string;
  consent: boolean;
  status: TestimonialStatus;
  featured: boolean;
  submissionSource: 'public_form' | 'admin_manual';
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
}

// -------------------------------------------------------------
// Services Management
// -------------------------------------------------------------
export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string; // e.g. 'prosthetics', 'orthotics', 'rehabilitation'
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  heroImage: string;
  supportingImages: string[];
  features: string[];
  faqs: ServiceFAQ[];
  ctaText: string;
  seoTitle?: string;
  seoDescription?: string;
  status: 'draft' | 'published';
  updatedAt: string;
}

// -------------------------------------------------------------
// Resources & Patient Education
// -------------------------------------------------------------
export type ResourceCategory = 
  | 'Prosthetics'
  | 'Orthotics'
  | 'Rehabilitation'
  | 'Patient Education'
  | 'Device Care'
  | 'Appointment Preparation';

export interface ResourceArticle {
  id: string;
  title: string;
  slug: string;
  category: ResourceCategory;
  featuredImage: string;
  excerpt: string;
  mainContent: string;
  author: string;
  publishDate: string;
  readTime: string;
  status: 'draft' | 'published';
  seoTitle?: string;
  seoDescription?: string;
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
}

// -------------------------------------------------------------
// Media Library
// -------------------------------------------------------------
export type MediaFolder = 
  | 'All'
  | 'Products'
  | 'Prosthetics'
  | 'Orthotics'
  | 'Rehabilitation'
  | 'Testimonials'
  | 'Resources'
  | 'Website';

export interface MediaItem {
  id: string;
  title: string;
  url: string;
  folder: MediaFolder;
  fileType: string;
  fileSize: string;
  dimensions?: string;
  altText: string;
  createdAt: string;
}

// -------------------------------------------------------------
// Site Settings & Homepage Control
// -------------------------------------------------------------
export interface BusinessContactSettings {
  companyName: string;
  legalName: string;
  tagline: string;
  phonePrimary: string;
  phonePrimaryRaw: string;
  phoneSecondary: string;
  phoneSecondaryRaw: string;
  whatsappDisplay: string;
  whatsappRaw: string;
  emailOfficial: string;
  emailCare: string;
  emailReferrals: string;
  addressLine1: string;
  addressLine2: string;
  landmark: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  googleMapsEmbedUrl: string;
  googleMapsLink: string;
  workingHoursWeekday: string;
  workingHoursSunday: string;
  appointmentNotice: string;
}

export interface SocialLinksSettings {
  instagram?: string;
  facebook?: string;
  linkedin?: string;
  youtube?: string;
  whatsapp?: string;
}

export interface HomepageContentSettings {
  heroHeadline: string;
  heroSubtitle: string;
  heroBadge: string;
  heroImage: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  consultationCtaHeading: string;
  consultationCtaSubheading: string;
  consultationCtaButton: string;
  featuredProductIds: string[];
  featuredTestimonialIds: string[];
}

export interface SeoSettings {
  defaultTitle: string;
  defaultMetaDescription: string;
  openGraphImage: string;
  businessName: string;
  siteUrl: string;
}

// -------------------------------------------------------------
// Clinical Enquiries & Consultations
// -------------------------------------------------------------
export type EnquiryStatus = 
  | 'new'
  | 'contacted'
  | 'followup'
  | 'converted'
  | 'closed'
  | 'reviewing'
  | 'scheduled'
  | 'evaluated'
  | 'fabricating'
  | 'completed'
  | 'archived';

export type EnquiryPriority = 'urgent' | 'high' | 'medium' | 'low';

export type EnquirySource = 
  | 'consultation_modal' 
  | 'lead_popup' 
  | 'contact_page' 
  | 'whatsapp_direct' 
  | 'phone_walkin' 
  | 'product_enquiry'
  | 'doctor_referral';

export interface EnquiryNote {
  id: string;
  author: string;
  text: string;
  createdAt: string;
  type: 'clinical' | 'followup' | 'system';
}

export interface ClinicalEnquiry {
  id: string; // e.g. "PPO-10842"
  patientName: string;
  name?: string;
  phone: string;
  email?: string;
  city: string;
  discipline: string;
  serviceType?: string;
  preferredDate?: string;
  message?: string;
  subCategory?: string;
  conditionNotes?: string;
  kLevelEstimate?: 'K0' | 'K1' | 'K2' | 'K3' | 'K4' | 'Pending Assessment';
  source: EnquirySource;
  status: EnquiryStatus;
  priority: EnquiryPriority;
  assignedClinician: string;
  preferredContact: 'Phone' | 'WhatsApp' | 'Email';
  createdAt: string; // ISO string
  lastContactedAt?: string;
  appointmentDate?: string;
  appointmentTime?: string;
  estimatedBudget?: string;
  isStarred?: boolean;
  notes: EnquiryNote[];
}

export type ConsultationEnquiry = ClinicalEnquiry;
export type ConsultationStatus = EnquiryStatus;

export interface SolutionCategory {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  badge: string;
  imageUrl: string;
  categories: {
    name: string;
    description: string;
    features: string[];
  }[];
}

export interface PatientJourneyStep {
  step: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  keyActivities: string[];
  patientTips: string;
  iconName: string;
}

export interface PatientStory {
  id: string;
  initials?: string;
  name?: string;
  title?: string;
  condition: string;
  ageCategory?: string;
  solutionProvided?: string;
  challenge?: string;
  rehabRequirement?: string;
  rehabilitationJourney?: string;
  functionalOutcome: string;
  consentVerified?: boolean;
  photoUrl?: string;
  discipline?: 'Prosthetics' | 'Orthotics' | 'Rehabilitation' | 'Spinal & Pediatric';
  category?: 'Lower Limb Prosthetics' | 'Upper Limb' | 'Custom Orthotics' | 'Pediatric & Spinal' | 'Gait Training';
  initialChallenge?: string;
  deviceFitted?: string;
  recoveryMilestone?: string;
  timelineWeeks?: string;
  rating?: number;
  date?: string;
  quote?: string;
  fullStory?: string;
  verified?: boolean;
  metrics?: {
    label: string;
    before: string;
    after: string;
  }[];
  clinicianNote?: string;
}

export interface TeamMember {
  name: string;
  title: string;
  qualification: string;
  focusArea: string;
  bio: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'prosthetics' | 'orthotics' | 'rehabilitation' | 'consultation' | 'general';
}

export interface ConsultationFormData {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  serviceRequired: string;
  preferredContactMethod: 'Phone' | 'WhatsApp' | 'Email';
  message: string;
  consentAgreed: boolean;
}

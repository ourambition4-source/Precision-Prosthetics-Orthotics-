import { TeamMember } from '../types';
import { COMPANY_CONFIG } from './companyConfig';

export const COMPANY_INFO = {
  name: COMPANY_CONFIG.companyName,
  legalName: COMPANY_CONFIG.legalName,
  tagline: COMPANY_CONFIG.tagline,
  portal: COMPANY_CONFIG.website.domain,
  establishedContext: 'Established in Greater Noida West to provide high-precision, individualized artificial limbs, custom orthoses, and structured rehabilitation care under the clinical guidance of certified prosthetists and orthotists.',
  mission: COMPANY_CONFIG.about.mission,
  vision: COMPANY_CONFIG.about.vision,
  clinicalPhilosophy: COMPANY_CONFIG.about.clinicalApproach,
  rehabilitationPhilosophy: COMPANY_CONFIG.about.rehabilitationPhilosophy,
  patientCarePhilosophy: COMPANY_CONFIG.about.patientCarePhilosophy,
  fabricationApproach: COMPANY_CONFIG.about.fabricationApproach
};

export const CORE_VALUES = [
  {
    title: 'Clinical Integrity',
    description: 'We prescribe components strictly based on clinical necessity, anatomical indication, and individual functional potential—never on commercial bias.',
    icon: 'Award'
  },
  {
    title: 'Anatomical Precision',
    description: 'Combining millimeter-accurate 3D scanning, diagnostic check socket trials, and laser-guided biomechanical alignment for optimal fit.',
    icon: 'Target'
  },
  {
    title: 'Continuum of Care',
    description: 'We integrate pre-prosthetic conditioning, physiotherapy coordination, gait retraining, and lifelong maintenance under one unified care model.',
    icon: 'Heart'
  },
  {
    title: 'Patient-Centered Empathy',
    description: 'Listening closely to individual aspirations, lifestyle realities, and family concerns to craft solutions that genuinely empower daily life.',
    icon: 'Users'
  }
];

export const FABRICATION_CAPABILITIES = [
  {
    name: '3D Optical Surface Scanning & Precision Modeling',
    detail: 'Non-contact digital topography capture for sensitive residual limbs, generating exact digital models for sub-millimeter cast rectification.'
  },
  {
    name: 'Transparent Diagnostic Check Sockets',
    detail: 'Every patient is fitted with a transparent test socket to visually inspect skin blanching, total surface contact, and bony pressure relief under dynamic load before final cure.'
  },
  {
    name: 'Advanced Carbon-Fiber & Composite Lamination',
    detail: 'High-pressure vacuum-infused carbon fiber layups engineered with directional stiffness, delivering high structural rigidity while minimizing device tare weight.'
  },
  {
    name: 'Dynamic Alignment Bench & Laser Plumb Verification',
    detail: 'In-clinic laser alignment platforms to ensure the ground reaction force line passes precisely through anatomical joint centers for effortless gait kinetics.'
  }
];

export const CLINICAL_TEAM: TeamMember[] = [
  {
    name: 'Lead Prosthetist & Orthotist',
    title: 'Certified Prosthetist & Orthotist (CPO)',
    qualification: 'Certified Clinical Practitioner',
    focusArea: 'Lower-limb alignment, anatomical socket geometry, vacuum suspension systems, and functional gait restoration.',
    bio: 'Oversees clinical evaluations, diagnostic check socket trials, component selection, and individualized rehabilitation protocols at Precision Prosthetics and Orthotics.'
  },
  {
    name: 'Senior Orthotist',
    title: 'Custom Orthotic Specialist',
    qualification: 'Certified Orthotic Practitioner',
    focusArea: 'Custom AFOs, stance-control KAFOs, spinal orthoses, and neuromuscular mobility support.',
    bio: 'Focuses on custom orthotic biomechanics, joint stabilization, pressure offloading, and collaborative rehabilitation care.'
  },
  {
    name: 'Rehabilitation & Gait Coordinator',
    title: 'Mobility & Physical Therapy Liaison',
    qualification: 'Rehabilitation Specialist',
    focusArea: 'Pre-prosthetic residual limb conditioning, parallel-bar gait training, balance development, and community adaptation.',
    bio: 'Coordinates closely with prosthetists and external physical therapy teams to guide each patient through structured mobility milestones.'
  }
];



import { PatientJourneyStep } from '../types';

export const PATIENT_JOURNEY_STEPS: PatientJourneyStep[] = [
  {
    step: '01',
    title: 'Consultation',
    shortDesc: 'Understand the patient’s clinical condition, lifestyle, and mobility requirements.',
    fullDesc: 'The initial consultation is an open, compassionate discussion between the patient, their family, and our certified prosthetist-orthotist (CPO). We review medical history, surgical notes, occupational goals, home environment, and personal aspirations.',
    keyActivities: [
      'Comprehensive clinical history and surgical review',
      'Discussion of daily routine, work demands, and personal mobility goals',
      'Explanation of potential prosthetic or orthotic treatment pathways',
      'Answering patient and family questions with realistic timelines'
    ],
    patientTips: 'Bring any recent hospital discharge summaries, X-rays, referral letters, and a list of questions you or your family wish to discuss.',
    iconName: 'MessagesSquare'
  },
  {
    step: '02',
    title: 'Assessment',
    shortDesc: 'Evaluate anatomy, strength, range of motion, and rehabilitation goals.',
    fullDesc: 'A rigorous hands-on clinical and biomechanical examination. We assess the residual limb contour or musculoskeletal condition, joint mobility, muscle power, skin integrity, sensation, and vascular status.',
    keyActivities: [
      'Biomechanical evaluation of joint range of motion (ROM) and muscle manual muscle testing (MMT)',
      'Detailed inspection of residual limb skin, scar tissue, and bony prominences',
      'Determination of Medicare/Rehabilitation K-level mobility baseline (K1–K4)',
      'Gait analysis or posture assessment for orthotic candidates'
    ],
    patientTips: 'Wear comfortable, loose-fitting clothing that allows easy exposure of the affected limb or joint.',
    iconName: 'Stethoscope'
  },
  {
    step: '03',
    title: 'Solution Planning',
    shortDesc: 'Determine an appropriate prosthetic or orthotic solution.',
    fullDesc: 'Using our clinical findings, we formulate a personalized device prescription. We select socket design architectures, suspension mechanisms, knee/ankle components, and structural materials tailored precisely to the patient’s clinical profile.',
    keyActivities: [
      'Multi-disciplinary alignment with referring surgeons and physiotherapists',
      'Selection of socket interface (vacuum, pin-lock, suction, or anatomical suspension)',
      'Component selection matching patient weight, impact level, and environmental exposure',
      'Clear transparent cost estimation and component specification documentation'
    ],
    patientTips: 'We will present different component options clearly, discussing weight, durability, and function so you make an informed decision.',
    iconName: 'ClipboardList'
  },
  {
    step: '04',
    title: 'Measurement & Design',
    shortDesc: 'Take the measurements required for a personalized device.',
    fullDesc: 'Capturing exact anatomical contours using precision plaster casting, optical 3D non-contact scanning, and metric caliper measurements to ensure a millimeter-accurate anatomical model.',
    keyActivities: [
      'High-precision plaster impression casting or handheld 3D surface scanning',
      'Circumferential and longitudinal anatomical mapping at 2 cm intervals',
      'Positive cast rectifications to ensure pressure relief over sensitive bony landmarks',
      'Selection of composite fiber orientation for maximum strength-to-weight ratio'
    ],
    patientTips: 'The casting process takes approximately 30–45 minutes and is completely painless. Relaxing the muscles helps obtain an accurate impression.',
    iconName: 'Ruler'
  },
  {
    step: '05',
    title: 'Fabrication & Fitting',
    shortDesc: 'Prepare and fit the device while evaluating comfort, alignment, and function.',
    fullDesc: 'In our in-house specialized fabrication lab, we craft a transparent thermoplastic check socket first. This allows direct visual inspection of skin blanching and pressure distribution before the final carbon fiber lamination is cured.',
    keyActivities: [
      'Diagnostic check socket trial to observe skin contact and volume stability',
      'Laser-guided bench and static alignment setup for balanced weight distribution',
      'Dynamic alignment optimization while walking in parallel bars',
      'Precision structural lamination using high-grade aerospace carbon fibers and acrylic resins'
    ],
    patientTips: 'Tell your clinician immediately if you feel localized pinching, numbness, or pressure during the test fitting so we can adjust it on the spot.',
    iconName: 'Wrench'
  },
  {
    step: '06',
    title: 'Training',
    shortDesc: 'Support the patient in learning to use the device safely and effectively.',
    fullDesc: 'We guide you through structured prosthetic and orthotic training. We coordinate with your physical therapist to develop correct muscle activation, symmetric gait, balance recovery, and donning/doffing independence.',
    keyActivities: [
      'Step-by-step guidance on independent donning, doffing, and sock ply adjustments',
      'Weight-shifting, proprioceptive balance exercises, and parallel bar gait training',
      'Progression to level ground, stairs, ramps, and obstacle negotiation',
      'Education on daily silicone liner cleaning and skin inspection routines'
    ],
    patientTips: 'Start with the recommended wearing schedule (e.g., 1–2 hours twice daily) and gradually increase wearing time as your skin builds tolerance.',
    iconName: 'GraduationCap'
  },
  {
    step: '07',
    title: 'Follow-up',
    shortDesc: 'Provide adjustments, maintenance, and periodic reassessment as requirements change.',
    fullDesc: 'Rehabilitation is an ongoing relationship. We schedule structured check-ups at 2 weeks, 1 month, 3 months, 6 months, and annually to adjust for limb volume maturation, replace wearable liners, and service mechanical joints.',
    keyActivities: [
      'Evaluation of residual limb volumetric shrinkage and socket adjustment',
      'Mechanical inspection of screws, torque values, bushings, and safety latches',
      'Periodic K-level reassessment for potential component upgrades as mobility improves',
      'Prompt emergency walk-in assistance for socket discomfort or unexpected wear'
    ],
    patientTips: 'Never attempt to alter alignment screws or grind socket plastic at home. Contact our clinic whenever you notice loose fitting or unusual sounds.',
    iconName: 'HeartHandshake'
  }
];

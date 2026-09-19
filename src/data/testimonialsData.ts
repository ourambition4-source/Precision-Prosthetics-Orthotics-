export interface PatientStory {
  id: string;
  name: string;
  age?: number;
  location: string;
  photoUrl: string;
  discipline: 'Prosthetics' | 'Orthotics' | 'Rehabilitation' | 'Spinal & Pediatric';
  category: 'Lower Limb Prosthetics' | 'Upper Limb' | 'Custom Orthotics' | 'Pediatric & Spinal' | 'Gait Training';
  condition: string;
  initialChallenge: string;
  deviceFitted: string;
  clinicalOutcome: string;
  recoveryMilestone: string;
  timelineWeeks: string;
  rating: number;
  date: string;
  quote: string;
  fullStory: string;
  verified: boolean;
  metrics: {
    label: string;
    before: string;
    after: string;
  }[];
  clinicianNote: string;
}

export type PatientTestimonial = PatientStory;

export const PATIENT_SUCCESS_STORIES: PatientStory[] = [
  {
    id: 'story-1',
    name: 'Rajesh Sharma',
    age: 44,
    location: 'Noida Sector 62',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    discipline: 'Prosthetics',
    category: 'Lower Limb Prosthetics',
    condition: 'Below-Knee (Transtibial) Amputation post-industrial trauma',
    initialChallenge: 'Severe distal tibial bone pressure and recurrent stump skin blisters from rigid generic socket.',
    deviceFitted: 'Custom Carbon Fiber Dynamic Response Prosthesis with Harmony Elevated Vacuum Suspension & Total Surface Bearing Socket',
    clinicalOutcome: 'Restored K3 high-activity community ambulation with symmetrical step length and zero pressure ulcers.',
    recoveryMilestone: 'Returned to full-time active civil engineering site inspections',
    timelineWeeks: '4 Weeks (3 Check-Socket Revisions)',
    rating: 5,
    date: 'February 2026',
    quote: 'The diagnostic check socket process was life-changing. In my previous prosthesis elsewhere, I could barely manage 500 meters before agony. At Precision, they modified the test socket three times until the pressure was completely off-loaded. Now I log 7,000 steps daily at construction sites.',
    fullStory: 'Rajesh was referred to our Gaur City clinic suffering from chronic skin breakdown at the distal end of his residual limb caused by an ill-fitting conventional socket. Our prosthetists fabricated an initial transparent diagnostic check socket to dynamically visualize weight distribution under weight-bearing. Through three iterations of distal relief and elevated vacuum suspension, total limb-socket contact was achieved. Today Rajesh walks independently without gait aids or pain medication.',
    verified: true,
    metrics: [
      { label: 'Daily Step Count', before: '450 steps (pain limit)', after: '7,200+ steps daily' },
      { label: 'Mobility Classification', before: 'K1 (household only)', after: 'K3 (active community)' },
      { label: 'Socket Comfort Score', before: '2 / 10', after: '9.5 / 10' }
    ],
    clinicianNote: 'Elevated vacuum suspension reduced residual limb volume fluctuations to under 2% across 8-hour workdays.'
  },
  {
    id: 'story-2',
    name: 'Pooja Verma',
    age: 36,
    location: 'Greater Noida West',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    discipline: 'Orthotics',
    category: 'Custom Orthotics',
    condition: 'Post-Stroke Hemiparesis with Spastic Foot Drop & Knee Hyperextension',
    initialChallenge: 'Severe circumduction gait, toe drag, and recurring near-fall incidents on stairs.',
    deviceFitted: 'Custom Pre-Preg Carbon Composite Dynamic Ankle-Foot Orthosis (AFO) with Posterior Leaf Spring Energy Return',
    clinicalOutcome: 'Eliminated compensatory hip hitching, increased cadence by 42%, and restored smooth heel-to-toe gait.',
    recoveryMilestone: 'Independent outdoor mobility without walking stick or companion assistance',
    timelineWeeks: '3 Weeks + 6 Gait Rehab Sessions',
    rating: 5,
    date: 'January 2026',
    quote: 'Before getting this custom carbon AFO, I was terrified of stepping on uneven pavement or escalators. Bulky off-the-shelf braces never fit inside my work shoes. This featherweight carbon brace slides right into sneakers and propels me forward effortlessly.',
    fullStory: 'Pooja presented 9 months post-cerebral ischemic stroke with residual lower motor neuron weakness causing ankle drop. Off-the-shelf plastic orthoses failed to control her mild genu recurvatum (knee hyperextension) during midstance. Using 3D optical surface scanning, we contoured a multi-axial carbon fiber matrix with graded stiffness along the strut. In the gait lab, parallel bar retraining fine-tuned her initial foot contact angle.',
    verified: true,
    metrics: [
      { label: 'Walking Velocity', before: '0.42 m/s', after: '0.88 m/s (+109%)' },
      { label: 'Fall Incidence Rate', before: '3-4 trips / week', after: '0 falls recorded in 6 mos' },
      { label: 'Orthosis Weight', before: '680g (plastic brace)', after: '195g (carbon matrix)' }
    ],
    clinicianNote: 'Dynamic ground reaction force alignment prevented hyperextension moments at terminal stance.'
  },
  {
    id: 'story-3',
    name: 'Col. Arvind Kapoor (Retd.)',
    age: 62,
    location: 'Indirapuram, Ghaziabad',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    discipline: 'Prosthetics',
    category: 'Lower Limb Prosthetics',
    condition: 'Above-Knee (Transfemoral) Diabetic Vascular Amputation',
    initialChallenge: 'Extreme fear of knee collapse during stance phase on inclines and unpaved park surfaces.',
    deviceFitted: 'Microprocessor-Controlled Hydraulic Stance-Yielding Knee Unit (MPK) with Carbon Ischial Containment Socket',
    clinicalOutcome: 'Safe variable-cadence ambulation, stumble recovery resistance, and balanced bilateral load distribution.',
    recoveryMilestone: 'Navigating stairs step-over-step and walking with grandchildren in public parks',
    timelineWeeks: '6 Weeks (Comprehensive Fitting & Gait Lab Pathway)',
    rating: 5,
    date: 'December 2025',
    quote: 'Losing my leg above the knee at 62 was emotionally daunting. But the clinical team was methodical. They trained me on stumble recovery, ramp descent, and ramp ascent on the clinic obstacle ramps. The microprocessor knee offers rock-solid stability.',
    fullStory: 'Col. Kapoor required an advanced transfemoral solution capable of active stumble recovery to protect his contralateral arthritic knee. We engineered an anatomical carbon ischial containment socket lined with custom silicone cushioning and paired it with a high-speed sensor microprocessor knee. After six structured gait retraining sessions focused on weight transfer, Col. Kapoor achieved seamless step-over-step stair descent.',
    verified: true,
    metrics: [
      { label: 'Timed Up & Go (TUG)', before: '28.4 seconds', after: '12.6 seconds' },
      { label: 'Confidence Score (ABC Scale)', before: '34%', after: '88%' },
      { label: 'Terrain Adaptability', before: 'Flat indoors only', after: 'Ramps, gravel, grass' }
    ],
    clinicianNote: 'Microprocessor stance resistance reliably triggered within 15 milliseconds of stumble perturbation.'
  },
  {
    id: 'story-4',
    name: 'Aarav Mishra (represented by Sunita M., Mother)',
    age: 11,
    location: 'Crossing Republik, NH-24',
    photoUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=400',
    discipline: 'Spinal & Pediatric',
    category: 'Pediatric & Spinal',
    condition: 'Adolescent Idiopathic Scoliosis (Thoracolumbar Cobb Angle 28°)',
    initialChallenge: 'Rapid spinal curve progression during growth spurt and severe compliance resistance to rigid old braces.',
    deviceFitted: 'Low-Profile CAD/CAM Asymmetric Dynamic TLSO Night-and-Day Corrective Scoliosis Orthosis',
    clinicalOutcome: 'Reduced in-brace Cobb angle from 28° to 9°; halted skeletal curve progression over 6-month orthopedic review.',
    recoveryMilestone: 'Maintained 18+ hrs daily brace compliance with full school and active playground participation',
    timelineWeeks: '2 Weeks Custom Fabrication & Growth Relief Adjustments',
    rating: 5,
    date: 'November 2025',
    quote: 'Pediatric orthotics requires deep empathy. Aarav was initially so self-conscious about wearing a back brace. The clinicians used non-contact 3D optical scanning (no scary plaster wraps) and tailored breathable padding. Aarav wears it faithfully to school without discomfort.',
    fullStory: '11-year-old Aarav presented with progressive thoracolumbar scoliosis measuring 28 degrees Cobb angle during a peak height velocity phase. We performed high-precision digital optical surface scanning to model corrective de-rotational pressure vectors without causing skin impingement. Aarav showed immediate in-brace correction to 9 degrees on post-fitting X-ray checks.',
    verified: true,
    metrics: [
      { label: 'Out-of-Brace Cobb Angle', before: '28° (Progressive)', after: '18° (Stabilized)' },
      { label: 'In-Brace Immediate Correction', before: '0%', after: '68% (Reduced to 9°)' },
      { label: 'Daily Wear Compliance', before: 'Under 4 hrs/day', after: '19 hrs/day consistently' }
    ],
    clinicianNote: '3D CAD/CAM corrective derotation vector achieved optimal three-point coronal and sagittal balancing.'
  },
  {
    id: 'story-5',
    name: 'Vikramaditya Nair',
    age: 29,
    location: 'Noida Extension (TechZone IV)',
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400',
    discipline: 'Rehabilitation',
    category: 'Gait Training',
    condition: 'Bilateral Lower Limb Peripheral Neuropathy with Severe Proprioceptive Balance Deficit',
    initialChallenge: 'Frequent stumbling, inability to maintain posture in dim light, and severe crouch gait compensation.',
    deviceFitted: 'Bilateral Carbon Floor Reaction Orthoses (FRO) + Targeted Biofeedback Gait Retraining',
    clinicalOutcome: 'Restored knee extension moment during stance phase; Berg Balance Scale score improved from 32 to 51/56.',
    recoveryMilestone: 'Independent 4 km morning fitness walks and return to daily corporate office commuting',
    timelineWeeks: '4 Weeks Combined Orthotics & Parallel-Bar Proprioceptive Retraining',
    rating: 5,
    date: 'March 2026',
    quote: 'The scientific rigour here is unmatched. They do not just hand you a brace and wish you luck—they analyze your heel rocker, center of pressure trajectory, and step symmetry on parallel bars. My balance and stamina feel completely restored.',
    fullStory: 'Vikramaditya, a software architect, experienced persistent foot drop and quad fatigue secondary to neuropathy. We designed bilateral carbon composite Floor Reaction Orthoses configured to produce an anterior tibial ground reaction force to assist knee extension during stance. Coupled with 8 sessions in our gait retraining corridor, Vikramaditya regained confidence on uneven urban surfaces.',
    verified: true,
    metrics: [
      { label: 'Berg Balance Score', before: '32 / 56 (Fall Risk)', after: '51 / 56 (Low Risk)' },
      { label: 'Stance Knee Angle', before: '18° crouch', after: '3° near-anatomical' },
      { label: 'Continuous Walking Distance', before: '200 meters', after: '4,000+ meters' }
    ],
    clinicianNote: 'Ground reaction force line successfully shifted anterior to the knee joint center during loading response.'
  },
  {
    id: 'story-6',
    name: 'Meenakshi Iyer',
    age: 51,
    location: 'Noida Sector 50',
    photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
    discipline: 'Orthotics',
    category: 'Custom Orthotics',
    condition: 'Severe Medial Compartment Knee Osteoarthritis (Grade 3) with Varus Malalignment',
    initialChallenge: 'Severe joint pain during sit-to-stand transitions and inability to walk more than 10 minutes without stopping.',
    deviceFitted: 'Custom 3-Point Unloader Osteoarthritis Knee Brace with Dynamic Telescopic Condyle Angle Adjustment',
    clinicalOutcome: '45% reduction in medial joint compartment peak loading pressure; WOMAC Pain Score reduced by 62%.',
    recoveryMilestone: 'Able to complete daily temple stairs and 30-minute community morning walks pain-free',
    timelineWeeks: '2 Weeks (Precision Fitting & Alignment Calibration)',
    rating: 5,
    date: 'January 2026',
    quote: 'I had been advised total knee replacement but wanted to delay surgery safely. The unloader brace custom made by Precision took the acute bone-on-bone pain away almost instantly when walking. It has given me back my daily morning walks with friends.',
    fullStory: 'Meenakshi presented with severe medial knee pain that restricted her daily activities. Our orthotists casted and calibrated a dynamic unloader knee orthosis designed to apply a gentle valgus corrective force during single-limb support. Post-fitting pressure mapping confirmed substantial unloading of the worn medial compartment.',
    verified: true,
    metrics: [
      { label: 'WOMAC Knee Pain Score', before: '76 / 100 (Severe)', after: '24 / 100 (Mild)' },
      { label: 'Walking Duration Without Rest', before: '8 minutes', after: '45+ minutes' },
      { label: 'Need for Daily Analgesics', before: 'Daily NSAIDs', after: 'Occasional / As-needed only' }
    ],
    clinicianNote: 'Valgus unloading angle dialed precisely to 4.5 degrees to optimize articular joint space opening.'
  }
];

// Retain legacy export for backwards compatibility
export const PATIENT_TESTIMONIALS = PATIENT_SUCCESS_STORIES.map(s => ({
  id: s.id,
  name: s.name,
  age: s.age,
  location: s.location,
  discipline: s.discipline,
  condition: s.condition,
  deviceFitted: s.deviceFitted,
  rating: s.rating,
  date: s.date,
  quote: s.quote,
  clinicalOutcome: s.clinicalOutcome,
  verified: s.verified,
  recoveryMilestone: s.recoveryMilestone
}));


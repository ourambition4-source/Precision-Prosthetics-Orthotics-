export interface UpperLimbItem {
  id: string;
  name: string;
  indication: string;
  description: string;
  socketDesign: string;
  controlMechanisms: string[];
  keyBenefits: string[];
}

export interface LowerLimbItem {
  id: string;
  name: string;
  level: string;
  description: string;
  socketSystems: string[];
  componentOptions: string[];
  mobilityGoal: string;
}

export interface OrthoticItem {
  id: string;
  name: string;
  category: 'Lower-Limb' | 'Spinal' | 'Upper-Limb' | 'Pediatric';
  clinicalIndications: string[];
  description: string;
  mechanism: string;
  materialComposition: string;
}

export const UPPER_LIMB_SOLUTIONS: UpperLimbItem[] = [
  {
    id: 'transradial',
    name: 'Transradial Prostheses (Below-Elbow)',
    indication: 'Forearm or wrist-level limb absence',
    description: 'Custom-fabricated socket and distal functional terminal devices engineered to restore grasp, bi-manual task handling, and anatomical symmetry.',
    socketDesign: 'Self-suspending Muenster or Northwestern socket contours, flexible inner liner with rigid carbon-fiber composite frame.',
    controlMechanisms: ['Myoelectric dual-channel EMG electrode control', 'Body-powered figure-of-eight harness & cable system', 'High-definition passive anatomical silicone restoration'],
    keyBenefits: ['Targeted pinch and grasp force', 'Lightweight distal weight distribution', 'Independent wrist rotation adaptors']
  },
  {
    id: 'transhumeral',
    name: 'Transhumeral Prostheses (Above-Elbow)',
    indication: 'Limb absence between the shoulder and elbow joint',
    description: 'Coordinated prosthetic elbow joint with wrist and hand unit integration, customized for controlled flexion-extension and positioning in space.',
    socketDesign: 'Custom full-contact socket with supraspinatus/infraspinatus stabilization wings to securely anchor against rotational torque.',
    controlMechanisms: ['Hybrid electric elbow with myoelectric terminal hand', 'Body-powered dual-cable harness for simultaneous elbow lock and terminal operation', 'Passive positionable articulation'],
    keyBenefits: ['Multi-position mechanical locking elbow', 'Synchronized joint sequencing', 'Ergonomic shoulder harness padding']
  },
  {
    id: 'partial-hand',
    name: 'Partial-Hand & Finger Restorations',
    indication: 'Single or multi-digit absence, transmetacarpal level',
    description: 'Functional mechanical linkages or multi-articulating bionic digits designed to re-establish opposition, pinch grip, and digit dexterity.',
    socketDesign: 'Precision silicone suction interface or palm-conforming carbon structural shell.',
    controlMechanisms: ['Wrist-motion-driven mechanical linkage articulation', 'Individual motorized micro-actuators', 'Passive high-grade silicone positionable digits'],
    keyBenefits: ['Preserves natural residual wrist range of motion', 'Custom skin-tone matched cosmetic finish available', 'Precise fingertip grip pads']
  },
  {
    id: 'cosmetic-silicone',
    name: 'High-Definition Silicone Restorations',
    indication: 'Passive cosmetic and protective restoration across all levels',
    description: 'Hand-sculpted medical-grade silicone matched to patient dermal pigmentation, vein structure, and nail bed geometry for natural appearance.',
    socketDesign: 'Direct skin-adhesion silicone suction interface without external straps.',
    controlMechanisms: ['Passive anatomical stabilization and bi-manual assist'],
    keyBenefits: ['Stain-resistant medical-grade silicone', 'Restores anatomical body image and psychological comfort', 'Provides soft tissue protection']
  },
  {
    id: 'functional-cable',
    name: 'Body-Powered & Heavy-Duty Functional Options',
    indication: 'Occupational, agricultural, or high-durability operational demands',
    description: 'Robust cable-operated split hooks and work-specific terminal devices designed for high grip strength, harsh environment resilience, and direct proprioceptive feedback.',
    socketDesign: 'Reinforced heavy-duty carbon fiber laminate with ventilated inner sleeve.',
    controlMechanisms: ['Body-powered steel cable harness and voluntary opening/closing hooks'],
    keyBenefits: ['Impervious to dust, water, and rough handling', 'Direct mechanical tension feedback to the shoulder', 'Low maintenance requirements']
  }
];

export const LOWER_LIMB_SOLUTIONS: LowerLimbItem[] = [
  {
    id: 'transtibial',
    name: 'Transtibial Prostheses (Below-Knee)',
    level: 'Below-Knee (Transtibial)',
    description: 'Individually molded total surface-bearing (TSB) or patellar-tendon-bearing (PTB) socket configurations paired with energy-storing carbon fiber dynamic feet.',
    socketSystems: ['Total Surface Bearing (TSB)', 'Elevated Vacuum Suspension (EVS)', 'Silicone / Polyurethane Pin-Lock Liner', 'Anatomical Seal-In Suction'],
    componentOptions: ['Dynamic Carbon Fiber Energy-Return Foot', 'Multi-Axial Terrain Adaptive Ankle', 'Hydraulic Micro-Dampening Ankle Unit', 'Lightweight Endoskeletal Titanium Pylons'],
    mobilityGoal: 'Optimized energy expenditure, stable roll-over during terminal stance, and natural cadence modulation.'
  },
  {
    id: 'transfemoral',
    name: 'Transfemoral Prostheses (Above-Knee)',
    level: 'Above-Knee (Transfemoral)',
    description: 'High-precision ischial containment (IC) or Marlo Anatomical Socket (MAS) architectures combined with advanced prosthetic knee joints matched to mobility K-level.',
    socketSystems: ['Ischial Containment (IC) Socket', 'Sub-Ischial Vacuum Assisted Socket', 'Direct Skin Suction Valve with Hypobaric Sealing', 'Dual-Wall Check Socket System'],
    componentOptions: ['Microprocessor-Controlled Knees (MPK) with Stumble Recovery', 'Hydraulic Multi-Phase Swing and Stance Knees', 'Polycentric 4-Bar Mechanical Knees', 'Carbon Composite Energy Storage Feet'],
    mobilityGoal: 'Stance stability on uneven ground, controlled descent on ramps/stairs, and biomechanically balanced stride length.'
  },
  {
    id: 'partial-foot-symes',
    name: 'Partial-Foot & Syme’s Restorations',
    level: 'Ankle & Foot Complex (Chopart, Lisfranc, Syme’s)',
    description: 'Custom anatomical carbon fiber chassis designed to accommodate sensitive surgical scars, restore push-off leverage, and prevent equinus contractures.',
    socketSystems: ['Medial Opening Syme’s Socket', 'Custom Dynamic Carbon Spring Footplate', 'Silicone Partial-Foot Prosthesis with Integrated Insole'],
    componentOptions: ['Integrated Carbon Keel Spring', 'Silicone Toe Filler with Longitudinal Arch Support', 'Soft Plastazote Pressure-Relief Lining'],
    mobilityGoal: 'Protection of residual heel pad, restoration of full forefoot lever arm, and symmetric step initiation.'
  },
  {
    id: 'hip-disarticulation',
    name: 'Hip-Disarticulation & Hemipelvectomy Systems',
    level: 'Hip Joint & Pelvis',
    description: 'Complete pelvic containment basket integrating a tri-axial hip joint unit, prosthetic knee, and dynamic foot for coordinated swing initiation and pelvic clearance.',
    socketSystems: ['Custom Laminated Pelvic Basket with Flexible Iliac Crest Liners', 'Diagonal Pelvic Socket Geometry for Optimal Weight Distribution'],
    componentOptions: ['Polycentric Hydraulic Hip Joint', 'Synchronized Microprocessor or Hydraulic Knee Unit', 'Multiaxial Energy Storing Foot'],
    mobilityGoal: 'Controlled pelvic tilt, stable heel strike without hyperextension, and comfortable sitting transition.'
  }
];

export const CUSTOMISATION_FACTORS = [
  {
    title: 'Amputation Level & Anatomy',
    description: 'Careful assessment of residual limb length, bone contour, distal padding, and soft tissue mobility to determine optimal socket geometry.',
    icon: 'Activity'
  },
  {
    title: 'Residual Limb Condition',
    description: 'Skin integrity, scar tissue location, vascular health, and sensitivity mapping ensure friction-free interface liner selection.',
    icon: 'HeartPulse'
  },
  {
    title: 'Functional Goals & K-Level',
    description: 'Clinical evaluation of community ambulation potential—from indoor transfers (K1) to variable cadence over rough terrain (K3/K4).',
    icon: 'Compass'
  },
  {
    title: 'Lifestyle & Vocation',
    description: 'Specific environmental demands, occupational lifting, agricultural terrains, water resistance, or sedentary workstation postures.',
    icon: 'Briefcase'
  },
  {
    title: 'Volumetric Stability',
    description: 'Managing postoperative and long-term limb volume fluctuation through multi-ply sock management, adjustable socket panels, and vacuum systems.',
    icon: 'Layers'
  },
  {
    title: 'Comfort & Weight Distribution',
    description: 'Total contact pressure distribution across pressure-tolerant areas while relieving sensitive bony prominences.',
    icon: 'ShieldCheck'
  }
];

export const PROSTHETIC_FOLLOWUP_STEPS = [
  {
    phase: 'Initial 14-30 Days',
    focus: 'Socket Fit & Skin Integrity',
    details: 'Inspection for pressure points, redness lasting over 15 minutes, initial volume changes, and alignment fine-tuning.'
  },
  {
    phase: '3-Month Review',
    focus: 'Dynamic Alignment & Gait Analysis',
    details: 'Evaluating walking cadence, step symmetry, torque adjustments at the knee/ankle, and checking suspension tightness.'
  },
  {
    phase: '6-Month Assessment',
    focus: 'Liner & Component Wear Audit',
    details: 'Inspecting silicone liner elasticity, wear on foot cosmetic shell, bolt torque values, and vacuum valve seals.'
  },
  {
    phase: 'Annual / Continuous Follow-up',
    focus: 'Limb Volume Reassessment & Servicing',
    details: 'Comprehensive review of mobility progression, K-level re-evaluation, structural socket refabrication if volume changed significantly.'
  }
];

export const ORTHOTIC_SOLUTIONS: OrthoticItem[] = [
  {
    id: 'afo',
    name: 'Ankle-Foot Orthoses (AFO)',
    category: 'Lower-Limb',
    clinicalIndications: ['Foot drop (Peroneal nerve injury)', 'Post-stroke hemiplegia', 'Cerebral palsy', 'Severe ankle instability', 'Charcot-Marie-Tooth'],
    description: 'Custom-molded orthoses extending from below the knee to the toes, designed to control sagittal and coronal ankle alignment during stance and swing phases.',
    mechanism: 'Provides dorsiflexion assist during swing phase and mediolateral subtalar joint stability during single-limb support.',
    materialComposition: 'Pre-preg Carbon Fiber, Copolymer Polypropylene, or Hybrid Thermoplastic with Tamarack/Oklahoma joints.'
  },
  {
    id: 'kafo',
    name: 'Knee-Ankle-Foot Orthoses (KAFO)',
    category: 'Lower-Limb',
    clinicalIndications: ['Quadriceps weakness or paralysis', 'Post-polio syndrome', 'Spinal cord injury (incomplete)', 'Severe knee genu recurvatum'],
    description: 'Full lower-limb orthosis spanning the thigh, knee, calf, and foot to stabilize the knee during weight-bearing and prevent collapse.',
    mechanism: 'Stance-control knee joints (SCKJ) that automatically lock during weight-bearing stance phase and unlock during swing phase for natural knee flexion.',
    materialComposition: 'Ultralight carbon composite uprights with CNC-machined titanium stance-control joints and breathable thigh cuffs.'
  },
  {
    id: 'knee-braces',
    name: 'Functional Knee Braces & Unloaders',
    category: 'Lower-Limb',
    clinicalIndications: ['Unicompartmental Osteoarthritis (Medial/Lateral)', 'ACL/PCL/MCL ligamentous reconstruction recovery', 'Patellofemoral tracking disorders'],
    description: 'Biomechanically engineered braces delivering targeted 3-point leverage to decompress affected joint compartments and stabilize ligamentous laxity.',
    mechanism: 'Dynamic telescoping condyle pads apply unloading moment during peak weight-bearing angles to alleviate joint pain and preserve cartilage.',
    materialComposition: 'Aircraft-grade aluminum or carbon-composite rigid frame with antimicrobial moisture-wicking condensation pads.'
  },
  {
    id: 'foot-orthoses',
    name: 'Custom Foot Orthoses & Insoles',
    category: 'Lower-Limb',
    clinicalIndications: ['Diabetic foot pressure offloading', 'Plantar fasciitis', 'Severe pes planus / cavus', 'Metatarsalgia', 'Post-surgical rearfoot stabilization'],
    description: '3D-scanned, custom-milled multidensity orthotic insoles tailored to redistribute plantar pressure peaks and correct sub-talar pronation/supination.',
    mechanism: 'Total contact arch contouring with targeted metatarsal pads, deep heel cups, and localized shock-absorbing cutouts.',
    materialComposition: 'Dual-density EVA, Poron medical microcellular urethane, Plastazote top cover, with rigid polypropylene or carbon base reinforcements.'
  },
  {
    id: 'spinal-orthoses',
    name: 'Spinal Orthoses (TLSO, LSO, Cervical)',
    category: 'Spinal',
    clinicalIndications: ['Vertebral compression fractures', 'Post-operative spinal fusion stabilization', 'Idiopathic scoliosis (Boston/Cheneau style)', 'Spondylolisthesis'],
    description: 'Custom-molded or modular spinal jackets engineered to limit flexion, extension, and lateral rotation of the thoracic and lumbar spine.',
    mechanism: 'Multi-planar kinetic restriction providing hydrostatic abdominal pressure and thoracic counter-force to offload vertebral bodies.',
    materialComposition: 'Perforated low-density polyethylene with plush hypoallergenic foam lining and quick-release ratchet closure straps.'
  },
  {
    id: 'upper-limb-orthoses',
    name: 'Upper-Limb Orthoses (WHO, EWHO, Dynamic Splints)',
    category: 'Upper-Limb',
    clinicalIndications: ['Radial nerve palsy (wrist drop)', 'Carpal tunnel syndrome', 'Spasticity following neurological injury', 'Post-trauma tendon repairs'],
    description: 'Static and dynamic orthoses designed to position the wrist and fingers in functional resting positions, prevent contractures, or facilitate active grasp.',
    mechanism: 'Elastic outrigger coils or spring-loaded pivots provide low-load prolonged stretch to maintain tendon glide and joint mobility.',
    materialComposition: 'Low-temperature moldable thermoplastics, memory foam straps, and adjustable stainless steel outriggers.'
  }
];

export const REHABILITATION_PILLARS = [
  {
    number: '01',
    title: 'Pre-Prosthetic Assessment & Limb Conditioning',
    description: 'Evaluation of muscle strength, joint range of motion, scar maturation, desensitization therapy, and elastic bandage/silicone shrinker compression for residual limb shaping.',
    details: ['Residual limb volume management', 'Contracture prevention stretching', 'Desensitization techniques', 'Core and contralateral limb strengthening']
  },
  {
    number: '02',
    title: 'Physiotherapy Coordination & Check Socket Trials',
    description: 'Collaborating closely with the patient’s physiotherapist during transparent diagnostic check socket walking trials to verify socket pressure distribution before final lamination.',
    details: ['Static & dynamic pressure review', 'Initial weight-bearing balance exercises', 'Trunk alignment and posture correction', 'Real-time alignment adjustments']
  },
  {
    number: '03',
    title: 'Gait Training & Prosthetic Control',
    description: 'Structured parallel-bar progression to open-floor ambulation, training pelvic rotation, heel strike roll-over, stance phase stability, and step length symmetry.',
    details: ['Heel-to-toe roll-over mechanics', 'Even weight distribution drills', 'Obstacle clearance and turns', 'Stumble-recovery reaction coaching']
  },
  {
    number: '04',
    title: 'Real-World Functional Adaptation & Long-Term Care',
    description: 'Training on everyday environmental challenges including stairs, ramps, uneven surfaces, sitting transitions, vehicle boarding, and sports/occupational activities.',
    details: ['Incline and stair ascent/descent techniques', 'Safe falling and floor recovery strategies', 'Device cleaning and liner hygiene education', 'Lifetime periodic reassessment schedule']
  }
];

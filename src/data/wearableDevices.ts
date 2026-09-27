export interface WearableFinish {
  id: string;
  name: string;
  hex: string;
  badge: string;
  gradient: string;
}

export interface WearableDevice {
  id: string;
  name: string;
  category: 'Prosthetic Hand' | 'Prosthetic Leg (Below-Knee)' | 'Prosthetic Leg (Above-Knee)' | 'Orthotic AFO Brace' | 'Pediatric Bionic';
  limbType: 'hand' | 'arm' | 'lower-leg' | 'upper-leg' | 'foot';
  kLevel: string;
  weightRating: string;
  description: string;
  defaultScale: number;
  defaultRotation: number;
  aspectRatio: number; // width / height
  availableFinishes: WearableFinish[];
  clinicalHighlights: string[];
  specs: {
    material: string;
    warranty: string;
    clearance: string;
    suspension: string;
  };
  svgDataUri: (finishHex: string) => string;
}

export interface PatientPreset {
  id: string;
  title: string;
  subtitle: string;
  limbType: 'hand' | 'arm' | 'lower-leg' | 'upper-leg' | 'foot';
  imageUrl: string;
  recommendedDeviceId: string;
  defaultPosition: {
    x: number; // percentage (0 to 100)
    y: number;
    scale: number;
    rotation: number;
    flipX: boolean;
  };
}

export const WEARABLE_FINISHES: WearableFinish[] = [
  { id: 'carbon', name: 'Stealth 3K Carbon', hex: '#1C1E22', badge: 'Aerospace Carbon', gradient: 'linear-gradient(135deg, #1C1E22, #32383E)' },
  { id: 'titanium', name: 'Brushed Titanium', hex: '#8E9AA0', badge: 'Surgical Alloy', gradient: 'linear-gradient(135deg, #707A80, #A8B4BB)' },
  { id: 'blue', name: 'Cosmic Electric Blue', hex: '#0D82DF', badge: 'High Gloss Metallic', gradient: 'linear-gradient(135deg, #075997, #26A0FC)' },
  { id: 'crimson', name: 'Crimson Sport Racer', hex: '#D92338', badge: 'Dynamic Athletics', gradient: 'linear-gradient(135deg, #991424, #F23D52)' },
  { id: 'skin', name: 'Anatomical Skin-Tone', hex: '#D29B77', badge: 'Silicone Cosmetic', gradient: 'linear-gradient(135deg, #BA8260, #E4B393)' },
  { id: 'hero', name: 'Pediatric Hero Gold', hex: '#F59E0B', badge: 'Youth Superhero', gradient: 'linear-gradient(135deg, #D97706, #FBBF24)' }
];

export const WEARABLE_DEVICES: WearableDevice[] = [
  {
    id: 'bionic-hand',
    name: 'Bionic Multi-Articulated Myoelectric Hand',
    category: 'Prosthetic Hand',
    limbType: 'hand',
    kLevel: 'K3 / K4 (High Dexterity & Activity)',
    weightRating: '460 grams (Ultra-light)',
    description: 'Five independently motorized bionic fingers with proportional speed control, adaptive grip compliance, and 14 selectable functional patterns.',
    defaultScale: 1.0,
    defaultRotation: 0,
    aspectRatio: 0.52,
    availableFinishes: WEARABLE_FINISHES,
    clinicalHighlights: [
      'Dual-site EMG micro-sensors detect subtle muscle twitch',
      'Stall-detection auto-grip lock prevents dropping objects',
      'Rotatable wrist collar with manual and powered flexion'
    ],
    specs: {
      material: 'Aircraft Aluminum, Carbon Fiber, Medical Grade Silicone Tips',
      warranty: '3 Years Full Clinical Warranty',
      clearance: '185 mm build height from wrist axis',
      suspension: 'Supracondylar Anatomical Suspension Cuff'
    },
    svgDataUri: (finishHex: string) => `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 500" width="260" height="500">
      <defs>
        <linearGradient id="socketGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="${finishHex}" stop-opacity="0.95" />
          <stop offset="50%" stop-color="#4B5563" stop-opacity="0.8" />
          <stop offset="100%" stop-color="${finishHex}" stop-opacity="0.95" />
        </linearGradient>
        <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#D1D5DB" />
          <stop offset="50%" stop-color="#6B7280" />
          <stop offset="100%" stop-color="#374151" />
        </linearGradient>
        <linearGradient id="bladeAccent" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#00F0FF" />
          <stop offset="100%" stop-color="#0D82DF" />
        </linearGradient>
        <filter id="dropGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000" flood-opacity="0.45" />
        </filter>
      </defs>
      <!-- Socket Forearm Cuff -->
      <g filter="url(#dropGlow)">
        <path d="M 50 490 C 45 420 52 350 70 310 L 190 310 C 208 350 215 420 210 490 Z" fill="url(#socketGrad)" stroke="#111827" stroke-width="2.5" />
        <!-- Carbon fiber weave texture lines -->
        <line x1="60" y1="360" x2="200" y2="360" stroke="#FFFFFF" stroke-opacity="0.15" stroke-dasharray="3,3" stroke-width="2" />
        <line x1="55" y1="410" x2="205" y2="410" stroke="#FFFFFF" stroke-opacity="0.15" stroke-dasharray="3,3" stroke-width="2" />
        <line x1="52" y1="460" x2="208" y2="460" stroke="#FFFFFF" stroke-opacity="0.15" stroke-dasharray="3,3" stroke-width="2" />
        
        <!-- Forearm Anatomical Contours -->
        <path d="M 85 330 Q 130 340 175 330" fill="none" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="3" />
        <!-- EMG Sensor Contact Port -->
        <circle cx="100" cy="400" r="10" fill="#1F2937" stroke="#38BDF8" stroke-width="2" />
        <circle cx="100" cy="400" r="4" fill="#38BDF8" />
        <circle cx="160" cy="400" r="10" fill="#1F2937" stroke="#38BDF8" stroke-width="2" />
        <circle cx="160" cy="400" r="4" fill="#38BDF8" />
      </g>
      <!-- Wrist Rotator Collar -->
      <rect x="75" y="280" width="110" height="32" rx="8" fill="url(#metalGrad)" stroke="#111827" stroke-width="2" />
      <circle cx="130" cy="296" r="6" fill="#38BDF8" />
      <line x1="90" y1="296" x2="115" y2="296" stroke="#9CA3AF" stroke-width="3" />
      <line x1="145" y1="296" x2="170" y2="296" stroke="#9CA3AF" stroke-width="3" />

      <!-- Metacarpal Palm Chassis -->
      <path d="M 68 280 C 65 240 75 190 85 175 L 175 175 C 185 190 195 240 192 280 Z" fill="url(#socketGrad)" stroke="#111827" stroke-width="2.5" />
      <!-- Palm LED Power Bar -->
      <rect x="110" y="210" width="40" height="8" rx="4" fill="#10B981" filter="url(#dropGlow)" />

      <!-- Thumb Assembly -->
      <g filter="url(#dropGlow)">
        <!-- Thumb MCP Base -->
        <path d="M 68 245 L 35 210 Q 25 185 35 160 L 52 170 Q 55 195 72 225 Z" fill="url(#metalGrad)" stroke="#111827" stroke-width="2" />
        <!-- Thumb Distal Phalanx -->
        <path d="M 35 160 Q 28 135 40 115 Q 52 110 58 130 L 52 170 Z" fill="${finishHex}" stroke="#111827" stroke-width="2" />
        <!-- Thumb Silicone Grip Pad -->
        <path d="M 45 118 Q 54 116 56 128 L 52 145" fill="none" stroke="#F43F5E" stroke-width="4" stroke-linecap="round" />
        <circle cx="35" cy="160" r="4.5" fill="#38BDF8" />
      </g>

      <!-- Index Finger -->
      <g filter="url(#dropGlow)">
        <!-- Proximal -->
        <rect x="82" y="115" width="20" height="60" rx="6" fill="${finishHex}" stroke="#111827" stroke-width="2" />
        <circle cx="92" cy="145" r="4" fill="#9CA3AF" />
        <!-- Intermediate & Distal -->
        <rect x="83" y="60" width="18" height="55" rx="6" fill="url(#metalGrad)" stroke="#111827" stroke-width="2" />
        <!-- Tip -->
        <path d="M 84 60 C 84 45 100 45 100 60 Z" fill="#1F2937" />
        <line x1="87" y1="48" x2="97" y2="48" stroke="#F43F5E" stroke-width="3" stroke-linecap="round" />
        <circle cx="92" cy="115" r="4" fill="#38BDF8" />
      </g>

      <!-- Middle Finger (Longest) -->
      <g filter="url(#dropGlow)">
        <rect x="108" y="95" width="20" height="80" rx="6" fill="${finishHex}" stroke="#111827" stroke-width="2" />
        <circle cx="118" cy="135" r="4" fill="#9CA3AF" />
        <rect x="109" y="35" width="18" height="60" rx="6" fill="url(#metalGrad)" stroke="#111827" stroke-width="2" />
        <path d="M 110 35 C 110 20 126 20 126 35 Z" fill="#1F2937" />
        <line x1="113" y1="24" x2="123" y2="24" stroke="#F43F5E" stroke-width="3" stroke-linecap="round" />
        <circle cx="118" cy="95" r="4" fill="#38BDF8" />
      </g>

      <!-- Ring Finger -->
      <g filter="url(#dropGlow)">
        <rect x="134" y="110" width="20" height="65" rx="6" fill="${finishHex}" stroke="#111827" stroke-width="2" />
        <circle cx="144" cy="140" r="4" fill="#9CA3AF" />
        <rect x="135" y="55" width="18" height="55" rx="6" fill="url(#metalGrad)" stroke="#111827" stroke-width="2" />
        <path d="M 136 55 C 136 40 152 40 152 55 Z" fill="#1F2937" />
        <line x1="139" y1="44" x2="149" y2="44" stroke="#F43F5E" stroke-width="3" stroke-linecap="round" />
        <circle cx="144" cy="110" r="4" fill="#38BDF8" />
      </g>

      <!-- Little Finger -->
      <g filter="url(#dropGlow)">
        <rect x="160" y="130" width="18" height="48" rx="6" fill="${finishHex}" stroke="#111827" stroke-width="2" />
        <rect x="161" y="85" width="16" height="45" rx="6" fill="url(#metalGrad)" stroke="#111827" stroke-width="2" />
        <path d="M 162 85 C 162 72 176 72 176 85 Z" fill="#1F2937" />
        <line x1="165" y1="75" x2="173" y2="75" stroke="#F43F5E" stroke-width="3" stroke-linecap="round" />
        <circle cx="169" cy="130" r="3.5" fill="#38BDF8" />
      </g>
    </svg>`
  },
  {
    id: 'running-blade',
    name: 'Cheetah Dynamic Carbon Fiber Running Blade',
    category: 'Prosthetic Leg (Below-Knee)',
    limbType: 'lower-leg',
    kLevel: 'K3 / K4 (Athletic & High Energy Return)',
    weightRating: 'Rated to 145 kg (Dynamic Impact)',
    description: 'Iconic swept-back parabolic J-curve carbon blade providing tremendous energy rebound, shock attenuation, and fluid roll-over on tracks and roads.',
    defaultScale: 1.0,
    defaultRotation: 0,
    aspectRatio: 0.48,
    availableFinishes: WEARABLE_FINISHES,
    clinicalHighlights: [
      'Layered aerospace carbon pre-preg absorbs up to 92% impact',
      'Dual-density running sole with aggressive spike traction',
      'Custom patellar tendon bearing carbon socket'
    ],
    specs: {
      material: 'Continuous Carbon Fiber Matrix & Polyurethane Sole',
      warranty: '2 Years Dynamic Impact Warranty',
      clearance: '380 mm to 460 mm adjustable pylon',
      suspension: 'Elevated Active Vacuum & Silicone Grip Ring'
    },
    svgDataUri: (finishHex: string) => `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 540" width="260" height="540">
      <defs>
        <linearGradient id="bladeCarbon" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${finishHex}" />
          <stop offset="60%" stop-color="#1E293B" />
          <stop offset="100%" stop-color="#0F172A" />
        </linearGradient>
        <linearGradient id="titaniumKeel" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#94A3B8" />
          <stop offset="50%" stop-color="#CBD5E1" />
          <stop offset="100%" stop-color="#64748B" />
        </linearGradient>
        <filter id="shadowBlade" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="3" dy="8" stdDeviation="7" flood-color="#000" flood-opacity="0.5" />
        </filter>
      </defs>

      <!-- Anatomical Transtibial Socket Top -->
      <g filter="url(#shadowBlade)">
        <path d="M 60 20 C 50 70 55 120 70 160 C 85 185 175 185 190 160 C 205 120 210 70 200 20 Z" fill="${finishHex}" stroke="#1E293B" stroke-width="3" />
        <!-- Patellar Tendon Bar & Supracondylar relief contours -->
        <path d="M 90 60 Q 130 75 170 60" fill="none" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="4" stroke-linecap="round" />
        <ellipse cx="130" cy="115" rx="35" ry="15" fill="#0F172A" fill-opacity="0.4" stroke="#38BDF8" stroke-width="1.5" />
        <circle cx="130" cy="115" r="5" fill="#38BDF8" />
        <!-- Suspension Seal Lines -->
        <line x1="72" y1="40" x2="188" y2="40" stroke="#38BDF8" stroke-width="3" stroke-opacity="0.8" />
      </g>

      <!-- Distal Adapter / Titanium Pyramid Connector -->
      <g filter="url(#shadowBlade)">
        <rect x="105" y="160" width="50" height="25" rx="4" fill="url(#titaniumKeel)" stroke="#0F172A" stroke-width="2" />
        <rect x="115" y="185" width="30" height="20" fill="#334155" />
        <circle cx="130" cy="172" r="5" fill="#0F172A" />
      </g>

      <!-- Swept C-Curve Spring Carbon Blade -->
      <g filter="url(#shadowBlade)">
        <!-- Outer High-Modulus Deflection Curve -->
        <path d="M 120 205 
                 C 105 240, 80 290, 68 340 
                 C 55 390, 60 450, 100 485 
                 C 130 510, 195 515, 230 495
                 C 215 508, 150 522, 110 500
                 C 78 480, 72 430, 82 385
                 C 95 330, 120 270, 135 205 Z" 
              fill="url(#bladeCarbon)" stroke="#0F172A" stroke-width="2.5" />

        <!-- High-contrast Speed Accent Line -->
        <path d="M 125 220 C 105 275, 80 345, 78 410 C 76 455, 95 480, 135 498" 
              fill="none" stroke="#F59E0B" stroke-width="4" stroke-linecap="round" />

        <!-- Lower Sole Spikes & Ground Impact Pad -->
        <path d="M 115 500 C 145 520, 190 512, 228 495 L 222 510 C 185 528, 140 535, 110 515 Z" 
              fill="#DC2626" stroke="#0F172A" stroke-width="1.5" />
        <rect x="140" y="522" width="12" height="6" rx="2" fill="#F8FAFC" />
        <rect x="165" y="520" width="12" height="6" rx="2" fill="#F8FAFC" />
        <rect x="190" y="515" width="12" height="6" rx="2" fill="#F8FAFC" />
      </g>

      <!-- Laser Alignment Datum Plumb Marks -->
      <circle cx="130" cy="205" r="4" fill="#10B981" />
      <line x1="130" y1="20" x2="130" y2="520" stroke="#10B981" stroke-opacity="0.25" stroke-dasharray="4,4" stroke-width="1.5" />
    </svg>`
  },
  {
    id: 'c-leg-mpk',
    name: 'Microprocessor C-Leg Intelligent Knee System',
    category: 'Prosthetic Leg (Above-Knee)',
    limbType: 'upper-leg',
    kLevel: 'K3 / K4 (Stumble Recovery & Stair Descent)',
    weightRating: 'Rated to 136 kg',
    description: 'Active hydraulic microprocessor knee with real-time stumble detection, step-over-step stair descent, and dynamic multi-axial energy foot.',
    defaultScale: 1.0,
    defaultRotation: 0,
    aspectRatio: 0.44,
    availableFinishes: WEARABLE_FINISHES,
    clinicalHighlights: [
      'Monitors knee angles & axial ground load 100 times per second',
      'Instant 15ms stumble recovery resistance prevents falls',
      'Paired with carbon shank and dynamic energy-return foot'
    ],
    specs: {
      material: 'High-Strength Anodized Alloy, Carbon Chassis, Hydraulic Microvalves',
      warranty: '5 Years Manufacturer & Clinic Warranty',
      clearance: '420 mm to 510 mm full system height',
      suspension: 'Sub-Ischial Anatomical Carbon Socket'
    },
    svgDataUri: (finishHex: string) => `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 580" width="260" height="580">
      <defs>
        <linearGradient id="chassisGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#334155" />
          <stop offset="50%" stop-color="${finishHex}" />
          <stop offset="100%" stop-color="#0F172A" />
        </linearGradient>
        <linearGradient id="metalPylon" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#64748B" />
          <stop offset="50%" stop-color="#E2E8F0" />
          <stop offset="100%" stop-color="#475569" />
        </linearGradient>
        <filter id="mpkGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="2" dy="6" stdDeviation="6" flood-color="#000" flood-opacity="0.45" />
        </filter>
      </defs>

      <!-- Transfemoral Ischial Containment Socket -->
      <g filter="url(#mpkGlow)">
        <path d="M 45 15 C 40 70 50 130 75 160 C 95 180 165 180 185 160 C 210 130 220 70 215 15 Z" fill="${finishHex}" stroke="#0F172A" stroke-width="2.5" />
        <!-- Brim Contours -->
        <path d="M 55 35 Q 130 55 205 35" fill="none" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="3" />
        <ellipse cx="130" cy="110" rx="40" ry="18" fill="#1E293B" stroke="#38BDF8" stroke-width="2" />
        <text x="130" y="114" fill="#38BDF8" font-size="10" font-family="sans-serif" text-anchor="middle" font-weight="bold">ISCHIAL FIT</text>
      </g>

      <!-- Proximal Knee Joint Connector -->
      <rect x="105" y="160" width="50" height="25" rx="5" fill="url(#metalPylon)" stroke="#0F172A" stroke-width="2" />

      <!-- Smart Microprocessor Knee Unit (MPK) -->
      <g filter="url(#mpkGlow)">
        <!-- Knee Housing -->
        <rect x="80" y="185" width="100" height="110" rx="14" fill="url(#chassisGrad)" stroke="#0F172A" stroke-width="3" />
        <!-- Circular Hydraulic Cylinder Axis -->
        <circle cx="130" cy="225" r="28" fill="#1E293B" stroke="url(#metalPylon)" stroke-width="4" />
        <circle cx="130" cy="225" r="16" fill="${finishHex}" />
        <!-- LED Status Halo Ring -->
        <circle cx="130" cy="225" r="8" fill="#10B981" />
        <circle cx="130" cy="225" r="12" fill="none" stroke="#10B981" stroke-width="2" stroke-dasharray="3,3" />

        <!-- Sensor Status Display & Vent Grille -->
        <rect x="98" y="265" width="64" height="18" rx="4" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5" />
        <line x1="108" y1="274" x2="124" y2="274" stroke="#38BDF8" stroke-width="2" />
        <circle cx="148" cy="274" r="3" fill="#38BDF8" />
      </g>

      <!-- Carbon Fiber Shank Tube / Pylon -->
      <g filter="url(#mpkGlow)">
        <rect x="114" y="295" width="32" height="180" rx="6" fill="${finishHex}" stroke="#0F172A" stroke-width="2" />
        <!-- Height adjustment calibration tick marks -->
        <line x1="114" y1="330" x2="124" y2="330" stroke="#94A3B8" stroke-width="2" />
        <line x1="114" y1="360" x2="124" y2="360" stroke="#94A3B8" stroke-width="2" />
        <line x1="114" y1="390" x2="124" y2="390" stroke="#94A3B8" stroke-width="2" />
        <line x1="114" y1="420" x2="124" y2="420" stroke="#94A3B8" stroke-width="2" />
        <line x1="114" y1="450" x2="124" y2="450" stroke="#94A3B8" stroke-width="2" />
        <!-- Titanium Ankle Clamp -->
        <rect x="108" y="475" width="44" height="22" rx="4" fill="url(#metalPylon)" stroke="#0F172A" stroke-width="2" />
      </g>

      <!-- Multi-Axial Energy Storage Prosthetic Foot -->
      <g filter="url(#mpkGlow)">
        <!-- Heel carbon spring -->
        <path d="M 125 497 C 105 510 65 525 60 550 C 58 565 85 570 120 570 L 130 550 Z" fill="#1E293B" stroke="#0F172A" stroke-width="2" />
        <!-- Forefoot & Split Toe dynamic keel -->
        <path d="M 125 497 C 150 515 180 540 220 545 C 235 548 240 565 210 570 L 105 570 C 130 550 135 520 125 497 Z" fill="${finishHex}" stroke="#0F172A" stroke-width="2.5" />
        <!-- Split toe line -->
        <line x1="180" y1="560" x2="225" y2="560" stroke="#0F172A" stroke-width="2" />
        <!-- High-traction sole plate -->
        <rect x="65" y="566" width="165" height="8" rx="3" fill="#0F172A" />
      </g>
    </svg>`
  },
  {
    id: 'carbon-afo',
    name: 'Custom Dynamic Carbon Energy-Storing AFO Brace',
    category: 'Orthotic AFO Brace',
    limbType: 'foot',
    kLevel: 'Neurological & Orthopedic Gait Restoration',
    weightRating: 'Only 195 grams (Fits Inside Normal Shoes)',
    description: 'Custom pre-preg carbon fiber dynamic orthosis designed for foot drop, stroke rehabilitation, and peroneal nerve weakness. Restores natural rollover without clumsy plastic bulk.',
    defaultScale: 1.0,
    defaultRotation: 0,
    aspectRatio: 0.50,
    availableFinishes: WEARABLE_FINISHES,
    clinicalHighlights: [
      'Posterior leaf dynamic strut returns energy during toe-off push',
      'Eliminates swing-phase toe dragging and dangerous trips',
      'Ultra-thin carbon footplate slips effortlessly under standard insoles'
    ],
    specs: {
      material: 'Pre-Impregnated High-Modulus Carbon Fiber & Microfiber Liner',
      warranty: '2 Years Clinical Fit & Structural Warranty',
      clearance: 'Low-profile 3mm thickness footplate',
      suspension: 'Padded Anterior Calf Micro-Velcro Strap'
    },
    svgDataUri: (finishHex: string) => `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 500" width="250" height="500">
      <defs>
        <linearGradient id="afoCarbon" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${finishHex}" />
          <stop offset="50%" stop-color="#334155" />
          <stop offset="100%" stop-color="#0F172A" />
        </linearGradient>
        <filter id="afoDrop" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="3" dy="6" stdDeviation="6" flood-color="#000" flood-opacity="0.4" />
        </filter>
      </defs>

      <!-- Anterior / Posterior Padded Calf Band -->
      <g filter="url(#afoDrop)">
        <rect x="50" y="45" width="150" height="50" rx="12" fill="#1E293B" stroke="#0F172A" stroke-width="2.5" />
        <!-- Breathable Padded Cushion Mesh -->
        <rect x="60" y="53" width="130" height="34" rx="8" fill="#3B82F6" fill-opacity="0.25" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="4,3" />
        <!-- Micro-Velcro Quick Tension Strap -->
        <rect x="70" y="60" width="110" height="20" rx="6" fill="${finishHex}" stroke="#0F172A" stroke-width="1.5" />
        <text x="125" y="74" fill="#F8FAFC" font-size="10" font-family="sans-serif" text-anchor="middle" font-weight="bold">PRECISION DYNAMIC</text>
      </g>

      <!-- Posterior Dynamic Energy-Storing Carbon Leaf Strut -->
      <g filter="url(#afoDrop)">
        <!-- Anatomical lateral strut sweeping behind ankle -->
        <path d="M 125 95 
                 C 125 150, 110 230, 95 300 
                 C 80 370, 70 410, 85 450 
                 L 115 450 
                 C 100 415, 108 375, 122 305 
                 C 136 235, 150 150, 150 95 Z" 
              fill="url(#afoCarbon)" stroke="#0F172A" stroke-width="2.5" />

        <!-- High-strength Spine Rib for deflection response -->
        <path d="M 137 105 C 137 165, 122 245, 108 315 C 95 380, 90 415, 100 445" 
              fill="none" stroke="#38BDF8" stroke-width="3" stroke-linecap="round" />
      </g>

      <!-- Ankle Malleolar Relief Contour -->
      <circle cx="100" cy="390" r="14" fill="none" stroke="#F59E0B" stroke-width="2" stroke-dasharray="3,3" />

      <!-- Ultra-Thin Carbon Fiber Footplate (Fits Inside Shoe) -->
      <g filter="url(#afoDrop)">
        <path d="M 75 450 
                 C 70 470, 80 488, 115 490 
                 C 155 492, 195 488, 225 470 
                 C 235 464, 230 450, 210 448 
                 C 160 445, 120 448, 75 450 Z" 
              fill="${finishHex}" stroke="#0F172A" stroke-width="2" />
        <!-- Forefoot Flex Zone -->
        <line x1="165" y1="447" x2="165" y2="489" stroke="#38BDF8" stroke-width="2" stroke-dasharray="3,2" />
        <ellipse cx="140" cy="468" rx="20" ry="10" fill="#1E293B" stroke="#94A3B8" stroke-width="1" />
      </g>
    </svg>`
  },
  {
    id: 'transtibial-modular',
    name: 'Total Surface Vacuum Transtibial Prosthesis',
    category: 'Prosthetic Leg (Below-Knee)',
    limbType: 'lower-leg',
    kLevel: 'K2 to K4 (Comfortable All-Day Community Ambulation)',
    weightRating: 'Rated to 125 kg',
    description: 'Elevated vacuum suspension socket integrated with multi-axial carbon foot. Eliminates limb slippage and creates optimal pressure distribution.',
    defaultScale: 1.0,
    defaultRotation: 0,
    aspectRatio: 0.46,
    availableFinishes: WEARABLE_FINISHES,
    clinicalHighlights: [
      'Active vacuum pump expels air for zero pistoning',
      'Split-toe carbon keel adapts to slopes and broken ground',
      'Anatomical distal end relief for sensitive residual bone'
    ],
    specs: {
      material: 'Carbon Fiber, Titanium Connectors, Polyurethane Liner',
      warranty: '3 Years Comprehensive Warranty',
      clearance: '310 mm to 410 mm system height',
      suspension: 'Harmony Active Vacuum Suspension'
    },
    svgDataUri: (finishHex: string) => `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 520" width="260" height="520">
      <defs>
        <linearGradient id="tsbCarbon" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="${finishHex}" />
          <stop offset="50%" stop-color="#475569" />
          <stop offset="100%" stop-color="${finishHex}" />
        </linearGradient>
        <filter id="tsbGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="2" dy="6" stdDeviation="6" flood-color="#000" flood-opacity="0.45" />
        </filter>
      </defs>

      <!-- Transtibial Socket Body -->
      <g filter="url(#tsbGlow)">
        <path d="M 55 25 C 48 90 52 165 72 215 C 88 245 168 245 186 215 C 208 165 212 90 205 25 Z" fill="url(#tsbCarbon)" stroke="#0F172A" stroke-width="2.5" />
        <!-- Supracondylar Wing Highlights -->
        <path d="M 70 50 Q 130 65 190 50" fill="none" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="3" />
        <!-- Vacuum Evacuation Valve Port -->
        <circle cx="130" cy="180" r="12" fill="#0F172A" stroke="#38BDF8" stroke-width="2" />
        <circle cx="130" cy="180" r="6" fill="#10B981" />
      </g>

      <!-- 4-Hole Modular Distal Adapter -->
      <rect x="105" y="245" width="50" height="24" rx="4" fill="#94A3B8" stroke="#0F172A" stroke-width="2" />
      <circle cx="118" cy="257" r="3.5" fill="#0F172A" />
      <circle cx="142" cy="257" r="3.5" fill="#0F172A" />

      <!-- Modular Carbon Pylon -->
      <g filter="url(#tsbGlow)">
        <rect x="116" y="269" width="28" height="155" rx="5" fill="${finishHex}" stroke="#0F172A" stroke-width="2" />
        <rect x="110" y="424" width="40" height="22" rx="4" fill="#94A3B8" stroke="#0F172A" stroke-width="2" />
      </g>

      <!-- Multi-Axial Low-Profile Carbon Foot -->
      <g filter="url(#tsbGlow)">
        <path d="M 125 446 C 105 460 65 470 55 500 C 50 515 80 518 115 518 L 130 495 Z" fill="#1E293B" stroke="#0F172A" stroke-width="2" />
        <path d="M 125 446 C 150 465 185 485 225 490 C 235 492 238 515 205 518 L 105 518 C 130 500 135 470 125 446 Z" fill="${finishHex}" stroke="#0F172A" stroke-width="2.5" />
        <rect x="60" y="514" width="165" height="6" rx="2" fill="#0F172A" />
      </g>
    </svg>`
  },
  {
    id: 'pediatric-hero-arm',
    name: 'Pediatric Superhero 3D Bionic Arm & Hand',
    category: 'Pediatric Bionic',
    limbType: 'arm',
    kLevel: 'Youth Mobility & School Independence',
    weightRating: 'Super-lightweight 290 grams',
    description: 'Designed specifically for children and adolescents with congenital upper limb difference or trauma. Features interchangeable hero faceplates and proportional soft-touch grip.',
    defaultScale: 1.0,
    defaultRotation: 0,
    aspectRatio: 0.50,
    availableFinishes: WEARABLE_FINISHES,
    clinicalHighlights: [
      'Empowering superhero aesthetics boost self-confidence and peer connection',
      'Impact-resistant lightweight casing withstands playground activities',
      'Grows with child via modular expansion socket inserts'
    ],
    specs: {
      material: 'Biocompatible Tough Nylon Polymer & Carbon Accents',
      warranty: '2 Years Child Growth & Clinical Care Warranty',
      clearance: '150 mm custom pediatric forearm length',
      suspension: 'Soft Gel Flexible Supracondylar Liner'
    },
    svgDataUri: (finishHex: string) => `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 480" width="250" height="480">
      <defs>
        <linearGradient id="pediatricGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${finishHex}" />
          <stop offset="50%" stop-color="#F59E0B" />
          <stop offset="100%" stop-color="#DC2626" />
        </linearGradient>
        <filter id="kidGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="2" dy="5" stdDeviation="5" flood-color="#000" flood-opacity="0.4" />
        </filter>
      </defs>

      <!-- Pediatric Forearm Shell with Superhero Emblem -->
      <g filter="url(#kidGlow)">
        <path d="M 60 460 C 55 380 62 310 80 270 L 170 270 C 188 310 195 380 190 460 Z" fill="${finishHex}" stroke="#0F172A" stroke-width="2.5" />
        <!-- Superhero Star / Lightning Emblem -->
        <polygon points="125,320 135,345 160,345 140,360 148,385 125,370 102,385 110,360 90,345 115,345" fill="#F59E0B" stroke="#0F172A" stroke-width="1.5" />
        <circle cx="125" cy="355" r="14" fill="none" stroke="#F8FAFC" stroke-width="2" />
      </g>

      <!-- Wrist Collar -->
      <rect x="75" y="240" width="100" height="30" rx="8" fill="#1E293B" stroke="#0F172A" stroke-width="2" />
      <circle cx="125" cy="255" r="6" fill="#F59E0B" />

      <!-- Pediatric Hand Metacarpal Palm -->
      <g filter="url(#kidGlow)">
        <path d="M 70 240 C 68 200 78 160 88 150 L 162 150 C 172 160 182 200 180 240 Z" fill="${finishHex}" stroke="#0F172A" stroke-width="2" />
        <!-- Soft Grip Silicone Pads -->
        <circle cx="100" cy="190" r="10" fill="#F43F5E" />
        <circle cx="150" cy="190" r="10" fill="#F43F5E" />
      </g>

      <!-- Pediatric Thumb -->
      <path d="M 70 205 L 45 175 Q 35 150 48 130 L 62 140 L 75 185 Z" fill="#F59E0B" stroke="#0F172A" stroke-width="2" />
      <circle cx="50" cy="135" r="5" fill="#F43F5E" />

      <!-- 4 Pediatric Bionic Digits -->
      <g filter="url(#kidGlow)">
        <!-- Index -->
        <rect x="85" y="90" width="16" height="60" rx="6" fill="#F59E0B" stroke="#0F172A" stroke-width="2" />
        <rect x="86" y="50" width="14" height="42" rx="5" fill="${finishHex}" stroke="#0F172A" stroke-width="2" />
        <circle cx="93" cy="50" r="5" fill="#F43F5E" />
        <!-- Middle -->
        <rect x="107" y="75" width="16" height="75" rx="6" fill="#F59E0B" stroke="#0F172A" stroke-width="2" />
        <rect x="108" y="30" width="14" height="48" rx="5" fill="${finishHex}" stroke="#0F172A" stroke-width="2" />
        <circle cx="115" cy="30" r="5" fill="#F43F5E" />
        <!-- Ring -->
        <rect x="129" y="85" width="16" height="65" rx="6" fill="#F59E0B" stroke="#0F172A" stroke-width="2" />
        <rect x="130" y="42" width="14" height="45" rx="5" fill="${finishHex}" stroke="#0F172A" stroke-width="2" />
        <circle cx="137" cy="42" r="5" fill="#F43F5E" />
        <!-- Little -->
        <rect x="151" y="105" width="14" height="45" rx="5" fill="#F59E0B" stroke="#0F172A" stroke-width="2" />
        <rect x="152" y="70" width="12" height="38" rx="4" fill="${finishHex}" stroke="#0F172A" stroke-width="2" />
        <circle cx="158" cy="70" r="4.5" fill="#F43F5E" />
      </g>
    </svg>`
  }
];

export const PATIENT_PRESETS: PatientPreset[] = [
  {
    id: 'preset-transtibial',
    title: 'Lower Leg (Transtibial Below-Knee)',
    subtitle: 'Clinical standing lateral presentation with preserved knee joint',
    limbType: 'lower-leg',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=900',
    recommendedDeviceId: 'running-blade',
    defaultPosition: {
      x: 50,
      y: 52,
      scale: 1.05,
      rotation: 0,
      flipX: false
    }
  },
  {
    id: 'preset-transradial-arm',
    title: 'Forearm & Upper Extremity',
    subtitle: 'Anterior forearm view for bionic multi-articulated hand fitting',
    limbType: 'arm',
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=900',
    recommendedDeviceId: 'bionic-hand',
    defaultPosition: {
      x: 50,
      y: 48,
      scale: 1.1,
      rotation: 0,
      flipX: false
    }
  },
  {
    id: 'preset-transfemoral',
    title: 'Above-Knee (Transfemoral)',
    subtitle: 'Sagittal view for Microprocessor C-Leg & dynamic foot alignment',
    limbType: 'upper-leg',
    imageUrl: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=900',
    recommendedDeviceId: 'c-leg-mpk',
    defaultPosition: {
      x: 50,
      y: 54,
      scale: 1.0,
      rotation: 0,
      flipX: false
    }
  },
  {
    id: 'preset-foot-drop',
    title: 'Ankle & Foot (Drop Foot / AFO)',
    subtitle: 'Neurological gait presentation requiring dynamic carbon leaf spring',
    limbType: 'foot',
    imageUrl: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=900',
    recommendedDeviceId: 'carbon-afo',
    defaultPosition: {
      x: 52,
      y: 50,
      scale: 1.0,
      rotation: 0,
      flipX: false
    }
  },
  {
    id: 'preset-pediatric',
    title: 'Pediatric Youth Limb',
    subtitle: 'Young patient limb for lightweight custom bionic hero prosthetic',
    limbType: 'arm',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=900',
    recommendedDeviceId: 'pediatric-hero-arm',
    defaultPosition: {
      x: 50,
      y: 46,
      scale: 0.95,
      rotation: 0,
      flipX: false
    }
  }
];

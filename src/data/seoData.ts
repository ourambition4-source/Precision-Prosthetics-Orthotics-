export interface PageSEOMetadata {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  ogType: 'website' | 'article';
  breadcrumbs: { name: string; item: string }[];
  clinicalFocus: string;
}

export const SEO_PAGE_REGISTRY: Record<string, PageSEOMetadata> = {
  home: {
    title: 'PRECIZON Prosthetics & Orthotics | Greater Noida West & Delhi NCR',
    description: 'Personalized bionic hands, Cheetah running blades, carbon AFO braces & amputee rehabilitation at Gaur City Centre, Greater Noida West. Call 08062757180.',
    keywords: 'prosthetics, prosthetic limb, prosthetic leg, artificial limb, custom prosthesis, prosthetic socket, orthotics, orthotic brace, AFO brace, bionic hand, microprocessor knee, amputee rehabilitation, gait training, prosthetics Greater Noida West, artificial limbs Noida, orthotics clinic Gaur City',
    canonicalPath: '/',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', item: 'https://precizon.in/' }
    ],
    clinicalFocus: 'Full-spectrum personalized prosthetic, orthotic, and gait rehabilitation care.'
  },
  prosthetics: {
    title: 'Prosthetic Limbs & Bionic Solutions | PRECIZON Greater Noida',
    description: 'Advanced myoelectric bionic hands, microprocessor C-Leg knees, Cheetah running blades & elevated vacuum transtibial sockets in Greater Noida West.',
    keywords: 'prosthetic leg, artificial leg, below knee prosthesis, above knee prosthesis, custom prosthetic limb, prosthetic socket, bionic hand, myoelectric hand, microprocessor knee, running blade, Cheetah running blade, amputee socket clinic, prosthetic leg Greater Noida',
    canonicalPath: '/prosthetics',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', item: 'https://precizon.in/' },
      { name: 'Prosthetics', item: 'https://precizon.in/prosthetics' }
    ],
    clinicalFocus: 'Upper & lower limb prosthetics, myoelectric sensors, dynamic carbon keels, and custom silicone sockets.'
  },
  orthotics: {
    title: 'Custom Orthotic Braces & Foot Drop AFOs | PRECIZON Noida',
    description: 'Custom carbon fiber AFOs, knee braces, pediatric orthoses & spinal braces custom-fabricated for foot drop, stroke, and musculoskeletal recovery.',
    keywords: 'orthotics, orthotic brace, AFO brace, ankle foot orthosis, carbon AFO, foot drop brace, KAFO brace, knee orthosis, spinal brace, scoliosis brace, pediatric orthotics, custom carbon AFO, foot drop brace Greater Noida West',
    canonicalPath: '/orthotics',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', item: 'https://precizon.in/' },
      { name: 'Orthotics', item: 'https://precizon.in/orthotics' }
    ],
    clinicalFocus: 'Dynamic energy-storing AFOs, pediatric supramalleolar orthoses, and biomechanical gait correction.'
  },
  products: {
    title: 'Prosthetic & Orthotic Device Catalog | PRECIZON Clinical Solutions',
    description: 'Explore precision bionic hands, running blades, microprocessor knees, dynamic carbon AFOs and superhero pediatric prosthetics in Gaur City.',
    keywords: 'prosthetic products, prosthetic catalog, artificial limb models, prosthetic leg types, bionic hand, myoelectric hand, microprocessor knee, running blade, dynamic AFO, orthotic brace, prosthetic device selection',
    canonicalPath: '/products',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', item: 'https://precizon.in/' },
      { name: 'Products', item: 'https://precizon.in/products' }
    ],
    clinicalFocus: 'High-impact carbon fiber, microprocessor hydraulics, and personalized aesthetic silicone finishes.'
  },
  visualizer: {
    title: 'AI Virtual Fitting Studio | Try Prosthetics on Your Limb | PRECIZON',
    description: 'Virtually wear bionic hands, running blades & carbon AFOs on your own photo with our AI vision fitting visualizer. Powered by clinical biomechanics.',
    keywords: 'virtual prosthetic fitting, try on prosthetic online, bionic hand preview, AI limb visualizer, artificial limb simulation',
    canonicalPath: '/visualizer',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', item: 'https://precizon.in/' },
      { name: 'Virtual Fitting', item: 'https://precizon.in/visualizer' }
    ],
    clinicalFocus: 'AI-assisted pre-consultation visual fitting, socket alignment, and K-level mobility rating.'
  },
  rehabilitation: {
    title: 'Gait Training & Amputee Rehabilitation | PRECIZON Clinic',
    description: 'Structured amputee rehabilitation, parallel bar gait training, prosthetic desensitization & muscle strengthening at Gaur City Centre clinic.',
    keywords: 'amputee rehabilitation, prosthetic rehabilitation, gait training, prosthetic walking training, balance training after amputation, physical therapy after amputation, parallel bar walking, mobility training, residual limb care, gait correction',
    canonicalPath: '/rehabilitation',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', item: 'https://precizon.in/' },
      { name: 'Rehabilitation', item: 'https://precizon.in/rehabilitation' }
    ],
    clinicalFocus: 'Phase 1–4 amputee gait restoration, stumble recovery drills, and daily mobility coaching.'
  },
  stories: {
    title: 'Patient Stories & Mobility Outcomes | PRECIZON Greater Noida',
    description: 'Inspiring recovery journeys of amputees, stroke survivors, and pediatric patients walking, running, and working with custom PRECIZON prostheses.',
    keywords: 'amputee success stories India, prosthetic patient testimonials Noida, artificial limb reviews Delhi NCR, carbon running blade runner story',
    canonicalPath: '/testimonials',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', item: 'https://precizon.in/' },
      { name: 'Patient Stories', item: 'https://precizon.in/testimonials' }
    ],
    clinicalFocus: 'Documented functional outcomes, return-to-work case studies, and athletic milestones.'
  },
  journey: {
    title: 'The Patient Fitting Journey | Clinical Protocols at PRECIZON',
    description: 'Step-by-step clinical prosthetic fitting process: 3D scanning, diagnostic test sockets, laser biomechanical alignment, and lifelong care.',
    keywords: 'prosthetic fitting process, how to get artificial limb, diagnostic test socket, 3D limb casting Noida, prosthetic alignment steps',
    canonicalPath: '/journey',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', item: 'https://precizon.in/' },
      { name: 'Patient Journey', item: 'https://precizon.in/journey' }
    ],
    clinicalFocus: 'Transparent 5-step clinical methodology prioritizing socket comfort and residual limb health.'
  },
  resources: {
    title: 'Clinical Knowledge & Answer Engine | FAQs & Guidance | PRECIZON',
    description: 'Authoritative answers to prosthetic costs, skin care, phantom limb pain, foot drop recovery & insurance reimbursement in Greater Noida West.',
    keywords: 'prosthetic FAQs India, artificial limb cost Delhi NCR, phantom pain relief, foot drop exercise guide, amputee skin hygiene',
    canonicalPath: '/resources',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', item: 'https://precizon.in/' },
      { name: 'Resources & AEO', item: 'https://precizon.in/resources' }
    ],
    clinicalFocus: 'Evidence-based patient education, clinical FAQs, and voice-search optimized knowledge base.'
  },
  about: {
    title: 'About PRECIZON Prosthetics & Orthotics | Gaur City Centre Clinic',
    description: 'Meet the clinical prosthetic and orthotic specialists at Gaur City Centre, Greater Noida West. Anatomical precision, empathetic care & certified prosthetists.',
    keywords: 'about PRECIZON, prosthetist Greater Noida West, orthotist Gaur City, certified prosthetic clinic Noida, artificial limb specialist Delhi NCR',
    canonicalPath: '/about',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', item: 'https://precizon.in/' },
      { name: 'About Clinic', item: 'https://precizon.in/about' }
    ],
    clinicalFocus: 'Clinical certifications, ethical transparency, custom fabrication lab, and multidisciplinary care.'
  },
  contact: {
    title: 'Contact & Clinic Directions | Gaur City Centre, Greater Noida West',
    description: 'Visit Shop LG-289 & 298, Gaur City Centre, Sector 4, Greater Noida West. Call 08062757180 or chat on WhatsApp for consultation bookings.',
    keywords: 'prosthetic clinic near me, Gaur City Centre clinic address, Greater Noida West artificial limb contact, book prosthetic appointment Noida',
    canonicalPath: '/contact',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', item: 'https://precizon.in/' },
      { name: 'Contact & Directions', item: 'https://precizon.in/contact' }
    ],
    clinicalFocus: 'Clinic appointments, accessible elevator entrance, emergency socket repairs, and direct contact channels.'
  }
};

/**
 * Structured AEO (Answer Engine Optimization) Direct Questions & Answers
 * Designed for generative search engines (Perplexity, ChatGPT, Claude, Google AI Overviews)
 * and voice queries (Siri, Google Assistant).
 */
export interface AeoKnowledgeEntry {
  id: string;
  category: 'Prosthetics' | 'Orthotics' | 'Clinic & Costs' | 'Fitting Process' | 'Rehabilitation';
  question: string;
  shortAnswer: string;
  detailedClinicalAnswer: string;
  keywords: string[];
  citationSource: string;
}

export const AEO_CLINICAL_KNOWLEDGE: AeoKnowledgeEntry[] = [
  {
    id: 'aeo-cost-greater-noida',
    category: 'Clinic & Costs',
    question: 'How much does a prosthetic limb cost in Greater Noida West and Delhi NCR?',
    shortAnswer: 'Prosthetic limb costs range from ₹35,000 for standard functional modular systems to ₹3,50,000–₹12,00,000+ for microprocessor knees and bionic myoelectric hands.',
    detailedClinicalAnswer: 'At PRECIZON (Gaur City Centre, Greater Noida West), prosthetic pricing is tailored to the patient\'s amputation level, residual limb profile, and K-Level functional goals. Basic mechanical below-knee prostheses start around ₹35,000–₹65,000, dynamic carbon fiber walking systems range between ₹90,000–₹2,50,000, and advanced microprocessor bionics (such as C-Leg knees or multi-articulated myoelectric hands) range from ₹4,50,000 to ₹15,00,000+. All fittings include diagnostic test socket trials, dynamic gait alignment, and post-fit rehabilitation reviews.',
    keywords: ['cost', 'price', 'artificial limb cost', 'bionic hand price', 'Greater Noida', 'Delhi NCR', 'affordable prosthesis'],
    citationSource: 'PRECIZON Clinical Fee Guidelines & Biomechanical Mobility Index 2026'
  },
  {
    id: 'aeo-location-directions',
    category: 'Clinic & Costs',
    question: 'Where is PRECIZON Prosthetics and Orthotics clinic located in Gaur City?',
    shortAnswer: 'PRECIZON is located at Shop No. LG-289 & LG-298, Gaur City Centre, Sector 4, Greater Noida West, Uttar Pradesh 201306, near Char Murti Chowk (Kishan Chowk).',
    detailedClinicalAnswer: 'The clinic is situated on the Lower Ground (LG) floor of Gaur City Centre mall right at the junction of Char Murti Chowk in Greater Noida West. The facility offers dedicated wheelchair-accessible parking, step-free elevator access directly to LG-289 & LG-298, parallel-bar gait assessment tracks, and an in-house fabrication lab for same-day socket adjustments. Telephone: 08062757180.',
    keywords: ['location', 'address', 'directions', 'Gaur City Centre', 'Char Murti Chowk', 'Greater Noida West', 'Sector 4'],
    citationSource: 'PRECIZON Facility Registry & Google Maps Verified Location'
  },
  {
    id: 'aeo-ai-fitting-visualizer',
    category: 'Fitting Process',
    question: 'How does PRECIZON\'s AI Virtual Fitting Visualizer work?',
    shortAnswer: 'Patients upload or capture a photo of their residual limb or leg, and our system overlays an anatomical AR prosthetic device with real-time 360° scaling, socket blend, and NVIDIA vision biomechanical analysis.',
    detailedClinicalAnswer: 'The PRECIZON AI Virtual Fitting Studio uses advanced browser vision and clinical biomechanics logic. Patients can upload a smartphone photo or use live webcam capture. They select their desired prosthetic device (such as the Cheetah Running Blade or Bionic Hand), drag and scale it directly over their limb, adjust socket opacity, and test different carbon finishes. An AI vision microservice inspects the limb contours, recommends socket suspension types, and assigns a K-Level mobility rating.',
    keywords: ['AI visualizer', 'virtual try on', 'augmented reality', 'wear prosthetic on photo', 'NVIDIA NIM', 'biomechanical prescription'],
    citationSource: 'PRECIZON Digital Biomechanics & AR Fitting Studio Protocol'
  },
  {
    id: 'aeo-bionic-vs-mechanical',
    category: 'Prosthetics',
    question: 'What is the difference between myoelectric bionic hands and mechanical body-powered prostheses?',
    shortAnswer: 'Myoelectric bionic hands detect micro-electrical signals (EMG) from your residual arm muscles to motorize individual fingers, whereas body-powered prostheses rely on shoulder harness cables.',
    detailedClinicalAnswer: 'Body-powered mechanical prostheses operate via a cable-and-harness system activated by scapular abduction or chest expansion. In contrast, PRECIZON myoelectric bionic hands use non-invasive surface EMG sensors embedded in the custom carbon socket. When the patient thinks about closing or opening their hand, the electrodes capture the forearm muscle contraction and activate brushless micro-motors in each finger, enabling multiple grip patterns (pinch, lateral key, power grasp, and pointer mode) with natural proportional speed control.',
    keywords: ['myoelectric hand', 'bionic vs mechanical', 'EMG sensors', 'upper limb prosthesis', 'muscle control', 'bionic fingers'],
    citationSource: 'W3C Clinical Orthotic & Prosthetic Rehabilitation Standards'
  },
  {
    id: 'aeo-foot-drop-carbon-afo',
    category: 'Orthotics',
    question: 'Can a custom dynamic carbon AFO brace cure or treat foot drop after a stroke or nerve injury?',
    shortAnswer: 'Yes. A custom dynamic carbon AFO dynamically lifts the foot during the swing phase, preventing toe-drag, tripping, and compensatory hip hiking while restoring symmetrical gait cadence.',
    detailedClinicalAnswer: 'Foot drop caused by peroneal nerve injury, stroke, multiple sclerosis, or lumbar disc herniation prevents active ankle dorsiflexion. PRECIZON custom dynamic carbon AFOs (Ankle-Foot Orthoses) feature an energy-storing posterior or lateral carbon strut. As the patient steps down, the carbon spring compresses and stores kinetic energy; as the heel lifts, the strut recoils, propelling the leg forward and holding the foot at 90 degrees to ensure clear ground clearance and reduce fatigue by up to 40%.',
    keywords: ['foot drop', 'carbon AFO', 'ankle foot orthosis', 'stroke recovery', 'peroneal nerve injury', 'gait correction'],
    citationSource: 'Clinical Journal of Prosthetics & Orthotics (CJPO) Gait Restoration'
  },
  {
    id: 'aeo-cheetah-running-blade',
    category: 'Prosthetics',
    question: 'Can I use a Cheetah dynamic carbon running blade for everyday walking and running?',
    shortAnswer: 'Cheetah blades are optimized specifically for high-impact running and sprint athletics; for everyday walking, a versatile multi-axial split-toe dynamic carbon foot is recommended.',
    detailedClinicalAnswer: 'Cheetah running blades feature an aggressive parabolic J-curve without a traditional heel cushion, engineered specifically to compress under heavy sprinting load and return explosive energy. Because they lack a standing heel, using them for prolonged static standing or slow walking causes excessive pelvic tilt. At PRECIZON, we frequently fit active athletes with a dual-system quick-disconnect pylon, allowing patients to interchange their everyday walking foot with their athletic Cheetah running blade in seconds.',
    keywords: ['Cheetah running blade', 'running prosthesis', 'sprint blade', 'amputee running', 'carbon fiber blade', 'sports prosthesis'],
    citationSource: 'PRECIZON High-Performance Athletics & Biomechanics Division'
  },
  {
    id: 'aeo-diagnostic-check-socket',
    category: 'Fitting Process',
    question: 'What is a diagnostic check socket and why is it essential for prosthetic comfort?',
    shortAnswer: 'A diagnostic check socket is a transparent trial socket that allows the prosthetist to visually inspect skin pressure points, bony clearances, and blood flow before fabricating the final carbon fiber device.',
    detailedClinicalAnswer: 'Residual limb anatomy is dynamic and intolerant of improper pressure distribution over bony landmarks like the fibular head or tibial crest. At PRECIZON, we never fabricate a permanent carbon prosthesis from a raw plaster mold. Instead, we fabricate a transparent thermoplastic check socket. The patient walks on this test socket while our prosthetist visually observes tissue blanching, vacuum seal, and patellar tendon loading. Adjustments are heated and modified immediately until complete comfort is verified.',
    keywords: ['check socket', 'diagnostic socket', 'test socket', 'socket comfort', 'blanching', 'amputee pain relief', 'custom fitting'],
    citationSource: 'International Society for Prosthetics and Orthotics (ISPO) Clinical Guidelines'
  }
];

export type ConfidenceLevel = 'VERIFIED' | 'ESTIMATED' | 'INTERPRETIVE';

export type TimeOfDayPreset = 'dawn' | 'morning' | 'golden' | 'night';

export interface TempleStructureInfo {
  id: string;
  name: string;
  traditionalName?: string;
  category: 'Exterior' | 'Seven Doors' | 'Sampangi Pradakshinam' | 'Vimana Pradakshinam' | 'Inner Sanctum' | 'Presiding Deity';
  doorNumber?: number;
  doorClassification?: string;
  description: string;
  dimensions: string;
  relativePosition: string;
  sources: string;
  confidence: ConfidenceLevel;
  confidenceNote: string;
}

export interface CameraStop {
  id: string;
  label: string;
  shortLabel: string;
  structureId: string;
  doorNumber?: number;
  position: [number, number, number];
  lookAt: [number, number, number];
  fov?: number;
  requiresInterpretiveAccess?: boolean;
  narration: string;
}

export const TEMPLE_METRICS = {
  // Exact real-world scale in meters (1 ft = 0.3048 m)
  // +X = East, -X = West, +Z = South, -Z = North, +Y = Up
  mahaPrakaramLengthX: 126.5, // 415 ft
  mahaPrakaramWidthZ: 80.2,   // 263 ft
  mahaPrakaramHeight: 9.15,   // 30 ft
  mahaPrakaramThickness: 1.22,// 4 ft

  innerPrakaramEastX: 22.0,
  innerPrakaramWestX: -42.0,
  innerPrakaramNorthZ: -24.0,
  innerPrakaramSouthZ: 24.0,
  innerPrakaramHeight: 6.8,
  innerPrakaramThickness: 1.0,

  mahadwaramX: 63.25,
  mahadwaramWidthZ: 11.58,    // 38 ft
  mahadwaramDepthX: 9.75,     // 32 ft
  mahadwaramHeight: 15.24,    // 50 ft (5 tiers)

  vendiVakiliX: 22.0,
  vendiVakiliHeight: 15.24,   // ~50 ft (3 tiers)

  bangaruVakiliX: 3.5,
  snapanaEastX: 3.5,
  snapanaWestX: -4.0,
  ramulavariWestX: -9.5,
  sayanaWestX: -15.5,         // Kulasekhara Padi
  garbhagrihaWestX: -24.0,
  garbhagrihaHalfZ: 4.25,     // ~8.35 m = 27.4 ft square matching Ananda Nilayam

  anandaNilayamCenterX: -19.75,
  anandaNilayamBase: 8.35,    // 27.4 ft
  anandaNilayamTerraceY: 6.0,
  anandaNilayamHeight: 11.52, // 37.8 ft
} as const;

export const TEMPLE_STRUCTURES: Record<string, TempleStructureInfo> = {
  'EXT-PLAZA': {
    id: 'EXT-PLAZA',
    name: 'East Mada Street & Akhilandam',
    traditionalName: 'Thiru Mada Veedhi / Akhandam',
    category: 'Exterior',
    description:
      'Pilgrims emerge from the Vaikuntam Queue Complex approach onto the grand East Mada Street processional corridor encircling the Maha Prakaram. Directly east of Mahadwaram stands Akhilandam, where devotees light camphor and break coconuts before the towering multi-wick Akhanda Jyothi oil lamp posts.',
    dimensions: 'Mada Street width ~18 m (modeled); Seshachalam plateau ~853 m (2,799 ft) MSL',
    relativePosition: 'East forecourt outside Maha Prakaram (+X = 64–112 m)',
    sources: 'TTD Official Portal (tirumala.org), Wikimedia Commons',
    confidence: 'ESTIMATED',
    confidenceNote: 'Elevation and Mada Street ring are verified; exact street width, gallery heights, and canopy spacing are modeled proportionally.'
  },
  'DOOR-1': {
    id: 'DOOR-1',
    name: 'Mahadwaram (Outer Gopuram)',
    traditionalName: 'Padi Kavali / Simhadwaram',
    category: 'Seven Doors',
    doorNumber: 1,
    doorClassification: 'Major Architectural Gateway (1 of 3 Compound Gateways)',
    description:
      'The principal east-facing entrance piercing the 30-ft Maha Prakaram wall. Rising five Dravidian tiers crowned by seven golden kalasams, it features ivory-cream lime stucco, subtle gold trim, flanking panchaloha statues of Sankanidhi and Padmanidhi, and brass-studded teak doors. Outer walls bear iconic alternating white and terracotta-red Thirunamam stripes.',
    dimensions: 'Base: 38 ft N-S × 32 ft E-W (11.6 × 9.75 m); Height: 50 ft (15.24 m); Prakaram: 415 × 263 ft (126.5 × 80.2 m)',
    relativePosition: 'East Maha Prakaram centerline (x = +63.25 m, z = 0)',
    sources: 'REF-TTD-01, REF-PUB-01, REF-COMMONS-03',
    confidence: 'VERIFIED',
    confidenceNote: 'Overall footprint, 5 tiers, 7 kalasams, and 50 ft height are well-documented; individual upper stucco sculpture profiles are procedurally stylized.'
  },
  'SAM-COURTYARD': {
    id: 'SAM-COURTYARD',
    name: 'Sampangi Pradakshinam',
    traditionalName: 'Outer Circumambulatory Courtyard',
    category: 'Sampangi Pradakshinam',
    description:
      'The historic outer courtyard between the Maha Prakaram and inner enclosure, historically named for fragrant Sampangi (Magnolia champaca) blossoms. On the right (north) sit Pratima Mandapam (life-size bronze statues of Emperor Krishnadevaraya & queens Tirumaladevi and Chinnadevi, installed 1517) and Addala Mandapam / Aina Mahal (12 ft further north). On the left (south) rise Ranga Mandapam (SE, 1320–1360 CE) and Tirumala Raya Mandapam with musical pillars.',
    dimensions: 'Compound interior: ~124 m × 77.7 m; Addala Mandapam 12 ft (3.66 m) north of Pratima',
    relativePosition: 'Between x = +22 m and +62 m, encircling the middle enclosure',
    sources: 'REF-TTD-01, REF-WIKI-01',
    confidence: 'ESTIMATED',
    confidenceNote: 'Mandapam names, relative directions, and historical statues are verified; individual pavilion bay sizes and pillar spacing are estimated.'
  },
  'SAM-DWAJA': {
    id: 'SAM-DWAJA',
    name: 'Dwajasthambha Mandapam & Balipeetham',
    traditionalName: 'Golden Flagstaff Pavilion',
    category: 'Sampangi Pradakshinam',
    description:
      'A 20-pillared square open pavilion housing the gold-plated flagstaff (Dwajasthambham), hoisted with the Garuda banner during the annual Brahmotsavams. Immediately east of the flagstaff sits the stepped granite and gold-capped Balipeetham altar where prasadam offerings are placed for guardian deities.',
    dimensions: '20 pillars (verified); Flagstaff ~10.5 m / ~34 ft (estimated height)',
    relativePosition: 'Central axis east of Vendi Vakili (Dwajasthambham x = +29.5 m; Balipeetham x = +34.5 m)',
    sources: 'REF-TTD-01, REF-PUB-01',
    confidence: 'ESTIMATED',
    confidenceNote: '20-pillar configuration and relative East-West ordering are verified; exact flagstaff height is estimated visually.'
  },
  'DOOR-2': {
    id: 'DOOR-2',
    name: 'Vendi Vakili (Silver Doorway)',
    traditionalName: 'Nadimi Padi Kavali',
    category: 'Seven Doors',
    doorNumber: 2,
    doorClassification: 'Major Architectural Gateway (2 of 3 Compound Gateways)',
    description:
      'The second major gateway piercing the inner enclosure wall into Vimana Pradakshinam. Topped by a three-tiered Dravidian Gopuram with seven kalasams, its heavy wooden double doors are completely plated in embossed silver sheets (Vendi), symbolizing purity of mind. Stone jambs carry centuries-old inscriptions alongside a Rama Pattabhishekam lintel relief.',
    dimensions: '3 tiers, 7 kalasams, ~50 ft (15.24 m) height; door aperture ~3.8 m wide (estimated)',
    relativePosition: 'East wall of Middle Prakaram (x = +22.0 m, z = 0)',
    sources: 'REF-TTD-01, REF-COMMONS-03',
    confidence: 'VERIFIED',
    confidenceNote: '3-tiered gopuram, 7 kalasams, silver plating, and position are verified; interior relief panels are interpretively textured (photography prohibited).'
  },
  'VIM-COURTYARD': {
    id: 'VIM-COURTYARD',
    name: 'Vimana Pradakshinam',
    traditionalName: 'Inner Circumambulatory Corridor',
    category: 'Vimana Pradakshinam',
    description:
      'The sacred inner granite circumambulation path tightly encircling Ananda Nilayam, where devotees perform Angapradakshinam (rolling prostrations). Houses sub-shrines to Sri Varadaraja Swamy (east, south of Vendi Vakili, facing west), Sri Yoga Narasimha Swamy (NE corner, facing west), Sri Ramanuja (north corridor), Potu (SE sacred kitchen) with the Vakula Mata oversight window, and the gilded Bangaru Bavi (Golden Well).',
    dimensions: 'Enclosure ~64 m × 48 m; wall height ~6.8 m (estimated)',
    relativePosition: 'Inside Vendi Vakili encircling the core sanctum block',
    sources: 'REF-TTD-01, REF-WIKI-01',
    confidence: 'ESTIMATED',
    confidenceNote: 'Sub-shrine cardinal positions and orientations are verified; corridor widths and inner wall heights are modeled proportionally.'
  },
  'COR-TIRUMAMANI': {
    id: 'COR-TIRUMAMANI',
    name: 'Tirumamani Mandapam & Garuda Shrine',
    traditionalName: 'Mahamani / Ghanta Mandapam',
    category: 'Inner Sanctum',
    description:
      'Historic 15th-century pillared hall (1417–1461 CE) immediately fronting Bangaru Vakili. Houses large suspended temple bells (Ghanta), the standing ~6 ft bronze statue of Lord Garuda facing west in Anjali posture gazing eternally toward the Lord, and the iconic white-cloth-wrapped Srivari Hundi (Koppari) offering vessel.',
    dimensions: 'Garuda statue ~6 ft (1.83 m); hall ~11.5 m × 19 m (estimated)',
    relativePosition: 'x = +3.5 m to +15.0 m, z = -9.5 m to +9.5 m',
    sources: 'REF-TTD-01, REF-WIKI-01',
    confidence: 'ESTIMATED',
    confidenceNote: 'Garuda height, facing, Hundi placement, and bells are verified; hall footprint and pillar layouts are reconstructed proportionally.'
  },
  'DOOR-3': {
    id: 'DOOR-3',
    name: 'Bangaru Vakili (Golden Doorway)',
    traditionalName: 'The Golden Entrance',
    category: 'Seven Doors',
    doorNumber: 3,
    doorClassification: 'Major Sacred Portal (3 of 3 Major Gateways)',
    description:
      'The revered golden portal leading into the inner sanctum halls, where dawn Suprabhatam chants are recited. Heavy timber doors are completely clad in embossed gilt-copper plates depicting the Dasavatara (ten avatars of Lord Vishnu), guarded outside by towering ~10 ft Panchaloha statues of Jaya and Vijaya (Chanda & Prachanda) behind protective timber-brass grilles.',
    dimensions: 'Jaya & Vijaya: ~10 ft (3.05 m); door aperture ~2.4 m × 3.8 m (estimated)',
    relativePosition: 'x = +3.5 m, z = 0',
    sources: 'REF-TTD-01, REF-PUB-01',
    confidence: 'VERIFIED',
    confidenceNote: 'Gold plating, Dashavatara motifs, and 10 ft Panchaloha Jaya-Vijaya guardians are verified; exact embossed plate relief is interpretive (restricted interior).'
  },
  'DOOR-4': {
    id: 'DOOR-4',
    name: 'Snapana Mandapam',
    traditionalName: 'Thiruvilasa Koil (Door 4 Threshold)',
    category: 'Seven Doors',
    doorNumber: 4,
    doorClassification: 'Inner Ritual Hall Threshold (Not a Freestanding Wall)',
    description:
      'Square ceremonial hall entered immediately inside Bangaru Vakili, historically attributed to Pallava Queen Samavai (614 CE). Features four richly carved central granite pillars depicting Bala Krishna, Kaliya Mardana, and Yoga Narasimha motifs, where periodic sacred ablutions (Abhishekam) for the silver Bhoga Srinivasa idol are performed.',
    dimensions: 'Chamber ~7.5 m × 11.0 m (interpretive)',
    relativePosition: 'x = -4.0 m to +3.5 m, z = -5.5 m to +5.5 m',
    sources: 'REF-TTD-01',
    confidence: 'INTERPRETIVE',
    confidenceNote: 'Existence, function, and 4 central pillars are verified by TTD; interior measurements, ceiling height, and carvings are an interpretive reconstruction (photography prohibited).'
  },
  'DOOR-5': {
    id: 'DOOR-5',
    name: 'Ramulavari Meda',
    traditionalName: "Lord Rama's Mansion (Door 5 Threshold)",
    category: 'Seven Doors',
    doorNumber: 5,
    doorClassification: 'Inner Corridor Transition (Not a Freestanding Wall)',
    description:
      'A solemn, narrower sacred passage following Snapana Mandapam characterized by two raised stone platforms (meda) flanking north and south. Historically these ledges hosted processional deities of Lord Rama’s entourage alongside ancillary bronze icons.',
    dimensions: 'Corridor ~5.5 m × 8.4 m; platforms 0.75 m high (interpretive)',
    relativePosition: 'x = -9.5 m to -4.0 m, z = -4.2 m to +4.2 m',
    sources: 'REF-TTD-01',
    confidence: 'INTERPRETIVE',
    confidenceNote: 'Passage sequence and dual raised platforms are documented; exact dimensions, lighting brackets, and niche geometry are interpretive.'
  },
  'DOOR-6': {
    id: 'DOOR-6',
    name: 'Sayana Mandapam',
    traditionalName: 'Ardha Mandapam (Door 6 Threshold)',
    category: 'Seven Doors',
    doorNumber: 6,
    doorClassification: 'Ardha Mandapam Threshold (Not a Freestanding Wall)',
    description:
      'The hall immediately fronting Kulasekhara Padi where nightly Ekanta Seva is performed. Houses a gold-plated swinging cot suspended by gilded/silver chains where the Lord’s replica icon is gently laid to rest to the lullabies of Annamacharya and Divya Prabandha.',
    dimensions: 'Chamber ~6.0 m × 9.6 m (interpretive)',
    relativePosition: 'x = -15.5 m to -9.5 m, z = -4.8 m to +4.8 m',
    sources: 'REF-TTD-01',
    confidence: 'INTERPRETIVE',
    confidenceNote: 'Function and suspended golden cot are officially documented by TTD; interior masonry and dimensions are an interpretive reconstruction.'
  },
  'DOOR-7': {
    id: 'DOOR-7',
    name: 'Kulasekhara Padi',
    traditionalName: 'Sacred Sanctum Threshold (Door 7)',
    category: 'Seven Doors',
    doorNumber: 7,
    doorClassification: 'Final Sacred Stone Threshold into Garbhagriha',
    description:
      'The venerated raised stone doorstep separating Sayana Mandapam from the Garbhagriha. Named after the Alwar saint Kulasekhara Perumal, who devoutly prayed to remain forever as this threshold stone gazing eternally upon the Lord. Ordinary pilgrims pause behind it; only chief priests (archakas) cross inward.',
    dimensions: 'Aperture ~1.85 m × 2.9 m, sill ~0.18 m (interpretive)',
    relativePosition: 'x = -15.5 m, z = 0',
    sources: 'REF-TTD-01, REF-PUB-01',
    confidence: 'INTERPRETIVE',
    confidenceNote: 'Existence and deep religious significance are verified; exact threshold stonework, brass cladding, and aperture dimensions are interpretive.'
  },
  'DEI-SANCTUM': {
    id: 'DEI-SANCTUM',
    name: 'Garbhagriha & Sri Venkateswara Swamy',
    traditionalName: 'Moolavirat / Dhruva Beram (Interpretive Visualization)',
    category: 'Presiding Deity',
    description:
      'The dark, awe-inspiring stone womb-chamber directly beneath the golden Ananda Nilayam Vimana. Lit solely by flickering ghee deepams and camphor warmth stands the self-manifested (Swayambhu) Dhruva Beram of Lord Sri Venkateswara (~8 ft tall on an 18-in lotus peetham), facing east. Iconography faithfully depicts the tall Vajra Kiritam crown, broad white pachakarpuram Urdhva Pundra Namam with vermilion Srichurnam, four arms (Sudarshana Chakra, Panchajanya Shanka, Varada Hasta, Kati Hasta), coiled Nagabharana serpent armlets, Vyuha Lakshmi relief on the right chest, Saligrama & Lakshmi Kasu harams, silk Pitambaram, floral garlands, and golden Prabhavali arch.',
    dimensions: 'Sanctum outer square: 27.4 ft (8.35 m); Deity: ~8 ft (2.44 m) + 18 in (0.46 m) peetham',
    relativePosition: 'Center of Garbhagriha (x = -21.2 m, z = 0, facing +X East)',
    sources: 'REF-TTD-01, REF-WIKI-01',
    confidence: 'INTERPRETIVE',
    confidenceNote: 'Explicitly marked as an Interpretive Sacred Visualization. Iconography adheres strictly to documented tradition, while restricted sanctum interior details cannot be photogrammetrically verified.'
  },
  'COR-VIMANA': {
    id: 'COR-VIMANA',
    name: 'Ananda Nilayam Vimana',
    traditionalName: 'Abode of Bliss — Golden Tower',
    category: 'Inner Sanctum',
    description:
      'The iconic three-tiered gold-plated Dravidian vimana crowning the Garbhagriha. Reinforced and gilded between 1953–1958 with ~12 tons of copper plates and 12,000 tulas of fine Aparanji gold (sanctified in 1964), adorned with ~64 relief deities including the revered Vimana Venkateswara on the second tier, corner kutas, barrel shalas, griva, fluted golden shikhara, and crowning kalasam.',
    dimensions: 'Square base: 27.4 ft (8.35 m); Height: 37.8 ft (11.52 m) above sanctum roof (~31–33 ft gilded core)',
    relativePosition: 'Centered directly above Garbhagriha (x = -19.75 m, z = 0, apex y = 17.52 m)',
    sources: 'REF-TTD-01, REF-COMMONS-02, REF-PUB-01',
    confidence: 'VERIFIED',
    confidenceNote: 'Base dimensions, height, 3-tiered structure, Vimana Venkateswara, and gold plating history are verified; individual relief micro-sculptures are procedurally articulated.'
  },
  'EXT-PUSHKARINI': {
    id: 'EXT-PUSHKARINI',
    name: 'Swami Pushkarini & Bhu Varahaswamy',
    traditionalName: 'Sacred Temple Tank & Adi Varaha Kshetra',
    category: 'Exterior',
    description:
      'Located north of the main temple, Swami Pushkarini spans roughly 1.5 acres with stepped stone ghats and the central 15th-century Neerata Mandapam (built 1468 CE by Saluva Narasimha Raya). On its north-western bank stands Sri Bhu Varahaswamy Temple, where pilgrims traditionally offer first reverence before darshan of Lord Venkateswara.',
    dimensions: 'Tank area ~1.5 acres (modeled 78 × 56 m for cohesive framing)',
    relativePosition: 'North of North Mada Street (x = -22 m, z = -102 m)',
    sources: 'REF-TTD-01, REF-WIKI-01',
    confidence: 'ESTIMATED',
    confidenceNote: 'Existence, ~1.5 acre area, Neerata Mandapam, and Bhu Varahaswamy placement are verified; exact tank proportions and surrounding skyline are generalized.'
  }
};

export const SEVEN_DOORS_ORDER: string[] = [
  'DOOR-1',
  'DOOR-2',
  'DOOR-3',
  'DOOR-4',
  'DOOR-5',
  'DOOR-6',
  'DOOR-7'
];

export const CAMERA_STOPS: CameraStop[] = [
  {
    id: 'stop-exterior',
    label: 'East Mada Street & Mahadwaram',
    shortLabel: 'Exterior',
    structureId: 'EXT-PLAZA',
    position: [98, 7.2, 16],
    lookAt: [46, 8.2, 0],
    fov: 50,
    narration: 'Begin outside on East Mada Street facing the 50-ft ivory-and-gold Mahadwaram, red-and-white Thirunamam Maha Prakaram walls, Akhilandam lamps, and the distant gleam of Ananda Nilayam.'
  },
  {
    id: 'stop-door1',
    label: 'Door 1 — Mahadwaram (Padi Kavali)',
    shortLabel: '1. Mahadwaram',
    structureId: 'DOOR-1',
    doorNumber: 1,
    position: [77.5, 4.4, 2.2],
    lookAt: [59, 6.2, 0],
    fov: 52,
    narration: 'Cross the first of the three major compound gateways: the five-tiered Mahadwaram guarded by Sankanidhi and Padmanidhi.'
  },
  {
    id: 'stop-sampangi',
    label: 'Sampangi Pradakshinam & Mandapams',
    shortLabel: 'Sampangi',
    structureId: 'SAM-COURTYARD',
    position: [54.5, 3.6, 5.2],
    lookAt: [33, 4.0, -9],
    fov: 56,
    narration: 'Inside the outer courtyard: Pratima Mandapam (Krishnadevaraya & queens) and Addala Mandapam to the right (north); Ranga & Tirumala Raya Mandapams to the left (south).'
  },
  {
    id: 'stop-dwaja',
    label: 'Dwajasthambham & Balipeetham',
    shortLabel: 'Flagstaff',
    structureId: 'SAM-DWAJA',
    position: [34.8, 2.2, 3.7],
    lookAt: [29.6, 4.6, 0],
    fov: 62,
    narration: 'The 20-pillared open-sky pavilion sheltering the gilded Dwajasthambham flagstaff and stepped Balipeetham altar directly aligned along the eastern axis.'
  },
  {
    id: 'stop-door2',
    label: 'Door 2 — Vendi Vakili (Silver Door)',
    shortLabel: '2. Vendi Vakili',
    structureId: 'DOOR-2',
    doorNumber: 2,
    position: [28.2, 2.8, 0.8],
    lookAt: [20.5, 3.2, 0],
    fov: 50,
    narration: 'Approach the second major gateway: Vendi Vakili, whose doors are clad in embossed silver sheets beneath a 3-tiered gopuram with 7 kalasams.'
  },
  {
    id: 'stop-vimana-path',
    label: 'Vimana Pradakshinam',
    shortLabel: 'Vimana Path',
    structureId: 'VIM-COURTYARD',
    position: [18.5, 3.4, 15.5],
    lookAt: [-16, 8.8, -2],
    fov: 56,
    narration: 'Inside the inner circumambulatory path encircling the gleaming golden Ananda Nilayam Vimana, lined with Varadaraja, Yoga Narasimha, Ramanuja, Potu, and Bangaru Bavi.'
  },
  {
    id: 'stop-tirumamani',
    label: 'Tirumamani Mandapam & Garuda',
    shortLabel: 'Tirumamani',
    structureId: 'COR-TIRUMAMANI',
    position: [14.8, 2.2, 2.8],
    lookAt: [3.2, 2.2, 0],
    fov: 54,
    narration: 'Enter the 15th-century bell hall passing Lord Garuda facing west in eternal devotion and the cloth-draped Srivari Hundi along the exit bay.'
  },
  {
    id: 'stop-door3',
    label: 'Door 3 — Bangaru Vakili (Golden Door)',
    shortLabel: '3. Bangaru Vakili',
    structureId: 'DOOR-3',
    doorNumber: 3,
    position: [8.4, 2.1, 0],
    lookAt: [2.8, 2.4, 0],
    fov: 50,
    narration: 'The sacred third major portal: gold-plated Dashavatara doors guarded by 10-ft Panchaloha statues of Jaya and Vijaya behind protective timber grilles.'
  },
  {
    id: 'stop-door4',
    label: 'Door 4 — Snapana Mandapam',
    shortLabel: '4. Snapana',
    structureId: 'DOOR-4',
    doorNumber: 4,
    position: [2.6, 1.9, 0.9],
    lookAt: [-4.5, 2.0, 0],
    fov: 56,
    requiresInterpretiveAccess: true,
    narration: 'Interpretive inner threshold leading past Bangaru Vakili into the four-pillared ceremonial Snapana Mandapam lit by hanging brass oil lamps.'
  },
  {
    id: 'stop-door5',
    label: 'Door 5 — Ramulavari Meda',
    shortLabel: '5. Ramulavari',
    structureId: 'DOOR-5',
    doorNumber: 5,
    position: [-3.8, 1.85, 0],
    lookAt: [-10.5, 1.9, 0],
    fov: 56,
    requiresInterpretiveAccess: true,
    narration: 'Interpretive passage transitioning into Ramulavari Meda, flanked by twin raised granite platforms lined with flickering deepams.'
  },
  {
    id: 'stop-door6',
    label: 'Door 6 — Sayana Mandapam',
    shortLabel: '6. Sayana',
    structureId: 'DOOR-6',
    doorNumber: 6,
    position: [-9.2, 1.85, 0.55],
    lookAt: [-15.8, 1.95, 0],
    fov: 56,
    requiresInterpretiveAccess: true,
    narration: 'Interpretive resting chamber housing the suspended golden Ekanta Seva swinging cot, directly facing the final sacred stone threshold.'
  },
  {
    id: 'stop-door7',
    label: 'Door 7 — Kulasekhara Padi & Darshan',
    shortLabel: '7. Kulasekhara',
    structureId: 'DOOR-7',
    doorNumber: 7,
    position: [-14.2, 1.78, 0],
    lookAt: [-21.2, 2.05, 0],
    fov: 48,
    requiresInterpretiveAccess: true,
    narration: 'Pause respectfully at Kulasekhara Padi, the traditional threshold only archakas cross, beholding Sri Venkateswara Swamy illuminated by ghee deepams.'
  },
  {
    id: 'stop-sanctum',
    label: 'Sri Venkateswara Swamy (Interpretive Sanctum)',
    shortLabel: 'Sanctum',
    structureId: 'DEI-SANCTUM',
    position: [-16.3, 2.02, 0],
    lookAt: [-21.2, 2.38, 0],
    fov: 56,
    requiresInterpretiveAccess: true,
    narration: 'Close-up Interpretive Sacred Visualization of Dhruva Beram inside Garbhagriha: standing ~8 ft Sthanaka form, Vajra Kiritam, Urdhva Pundra Namam, four arms, Nagabharana, and Prabhavali.'
  },
  {
    id: 'stop-vimana-aerial',
    label: 'Ananda Nilayam Vimana (Aerial)',
    shortLabel: 'Vimana Aerial',
    structureId: 'COR-VIMANA',
    position: [12, 26.5, 36],
    lookAt: [-19.75, 11.4, 0],
    fov: 44,
    narration: 'Elevated view of the three-tiered gold-plated Ananda Nilayam Vimana crowning the Garbhagriha above the red-and-white inner cloister.'
  },
  {
    id: 'stop-overview',
    label: 'Complex Aerial & Swami Pushkarini',
    shortLabel: 'Complex',
    structureId: 'EXT-PUSHKARINI',
    position: [98, 72, -162],
    lookAt: [-14, 3, -38],
    fov: 48,
    narration: 'Full aerial digital twin overview spanning Swami Pushkarini, Neerata Mandapam, Bhu Varahaswamy, the four Mada Streets, and the Maha Prakaram compound.'
  }
];

# Tirumala Sri Venkateswara Swamy Temple — Architectural Reference Database

> **Purpose**: Pre-modeling architectural source ledger for the interactive 3D digital twin. Every structure modeled in 3D maps to an entry below with explicit confidence classification so **verified measurements**, **estimated proportions**, and **interpretive reconstructions** of restricted interiors are never conflated.

---

## 1. Coordinate System & Modeling Conventions

- **Units**: Meters (`1 ft = 0.3048 m`)
- **Cardinal Alignment** (right-handed Y-up, standard map plan when viewed from `+Y`):
  - `+X` = **East** (Main entrance *Mahadwaram* faces East; *Dhruva Beram* faces East)
  - `-X` = **West** (*Garbhagriha* & *Ananda Nilayam* inner axis)
  - `+Z` = **South** (Left side when entering *Mahadwaram* heading West; *Ranga Mandapam*, *Kalyana Mandapam*, *Potu*)
  - `-Z` = **North** (Right side when entering *Mahadwaram* heading West; *Pratima Mandapam*, *Aina Mahal*, *Ramanuja Shrine*, *Swami Pushkarini*)
  - `+Y` = **Up** (`y = 0` is courtyard granite ground plane; Tirumala sits at ~853 m / 2,799 ft above MSL on Venkatadri hill)
- **Origin `(0, 0, 0)`**: Approximate geometric center of the outer *Maha Prakaram* enclosure (`126.5 m × 80.2 m`).
- **Confidence Levels**:
  - **HIGH (Verified)**: Directly corroborated by TTD (`tirumala.org`), historical/epigraphic records, and published temple plans/encyclopedic references.
  - **MEDIUM (Estimated)**: Layout/existence verified, but exact linear dimension or spacing inferred from aerial proportions, photographs, and comparative Dravidian/Vijayanagara norms.
  - **LOW / INTERPRETIVE (Restricted)**: Interior photography is strictly prohibited by TTD and measured public drawings are unavailable. Geometry is an explicitly labeled, respectful *interpretive reconstruction* grounded in traditional textual descriptions.

---

## 2. Primary Source & Photograph Reference Index

| Ref ID | Source / Repository | Content Covered |
| :--- | :--- | :--- |
| **REF-TTD-01** | TTD Official Portal (`tirumala.org` — Temple Architecture, *Bangaru Vakili*, *Snapana/Sayana Mandapams*, *Mada Streets*, *Swami Pushkarini*) | Official descriptions of Mahadwaram, Vendi Vakili, Bangaru Vakili, Jaya-Vijaya, Snapana, Ramulavari Meda, Sayana, Garbhagriha, Mandapams, and Ananda Nilayam gold-plating history (1953–1958 renovation, 1964 Samprokshanam). |
| **REF-WIKI-01** | Wikipedia — *Venkateswara Temple, Tirumala* & *Ananda Nilayam* | Historical timelines, structure counts, Moolavirat iconography, Pratima statues, Garuda shrine, Bangaru Bavi. |
| **REF-COMMONS-01** | Wikimedia Commons — `Category:Tirumala Venkateswara Temple` | Public exterior photographs of Maha Prakaram white-and-red *Thirunamam* walls, Mahadwaram 5-tier cream-white Gopuram, Mada streets, and crowd context. |
| **REF-COMMONS-02** | Wikimedia Commons — `Category:Ananda Nilayam` | Public telephoto photographs of the 3-tiered gold-plated Ananda Nilayam Vimana, corner kutas, shalas, griva, shikhara, and kalasam. |
| **REF-COMMONS-03** | Wikimedia Commons — `Category:Gopurams of the Tirumala Venkateswara Temple` | Public exterior reference views of the outer Mahadwaram (5 tiers, 7 kalasams) and inner Vendi Vakili Gopuram (3 tiers, 7 kalasams). |
| **REF-PUB-01** | TTD & scholarly guides (*tirupatitirumalainfo.com*, *gotirupati.com*, *hindu-blog.com*, *tirumalatirupatiyatra.in*) | Published approximate dimensions: Maha Prakaram `415 × 263 ft`, wall `30 ft × 4 ft`, Mahadwaram base `38 × 32 ft`, height `50 ft`, Ananda Nilayam base `27.4 ft` square, height `37.8 ft`, Jaya-Vijaya `~10 ft`, Garuda `~6 ft`, Dhruva Beram `~8 ft`. |

> **Photography Restriction Note**: TTD strictly prohibits photography and videography inside the temple complex past the outer entrance perimeter. Consequently, no unauthorized photographs of *Vendi Vakili* interior, *Bangaru Vakili*, *Snapana Mandapam*, *Ramulavari Meda*, *Sayana Mandapam*, or *Garbhagriha* are claimed as exact photogrammetric references.

---

## 3. Master Architectural Reference Table

### A. Exterior Context & Precinct

| ID | Structure Name | Architectural Description | Verified / Modeled Dimensions | Photo Refs | Relative Position (World m) | Confidence | Modeling Requirements |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **EXT-01** | **Seshachalam Hills (Venkatadri Horizon)** | Gently undulating wooded Eastern Ghats hills encircling Tirumala plateau (853 m MSL) with subtropical canopy silhouette and warm atmospheric mist. | Horizon ring radius `260–420 m` (stylized distant terrain) | REF-COMMONS-01 | Surrounding temple in all directions | MEDIUM (terrain generalized) | Layered ridge mesh, atmospheric haze, soft vertex/height coloration. |
| **EXT-02** | **Four Mada Streets (*Thiru Mada Veedhi*)** | Broad paved processional ring surrounding the Maha Prakaram used for *Brahmotsavam* Vahana processions, flanked by colonnaded pilgrim galleries and stepped viewing platforms. | Street width `~18 m` (modeled); galleries `~6 m` high | REF-TTD-01, REF-COMMONS-01 | Ring outside Maha Prakaram (`±82 m` E-W, `±58 m` N-S) | MEDIUM | Granite/cobble paving with subtle drainage curbs, covered colonnade galleries, street lamps, festive brass brackets. |
| **EXT-03** | **Swami Pushkarini & Neerata Mandapam** | Sacred temple tank (~1.5 acres) with stepped stone ghats and a central 15th-c. Vijayanagara pillared pavilion (*Neerata Mandapam*, Saluva Narasimha Raya, 1468 CE). | Area `~1.5 acres (~6,070 m²)`; modeled `78 m × 56 m` (approx `4,368 m²` compressed slightly for courtyard framing) | REF-TTD-01, REF-WIKI-01 | North of temple (`x = -22`, `z = -102`) | HIGH (existence & area), MEDIUM (exact sides) | Stepped granite ghats, animated reflective teal-jade water shader, central 4-pillared pavilion. |
| **EXT-04** | **Sri Bhu Varahaswamy Temple (Exterior Silhouette)** | Historic Adi Varaha Kshetra shrine situated on the north-western bank of Swami Pushkarini where pilgrims traditionally pray first. | Exterior courtyard & single-tier vimana (`~14 m × 12 m`) | REF-TTD-01, REF-WIKI-01 | NW bank of Swami Pushkarini (`x = -70`, `z = -124`) | MEDIUM (site verified; exterior simplified) | Dravidian perimeter wall with red-white stripes, modest tiered gopuram & gilded kalasam. |
| **EXT-05** | **Akhilandam (*Akhandam*) & Coconut Area** | Outdoor ceremonial lighting structure directly east of *Mahadwaram* featuring tall multi-wick brass oil lamp posts (*Akhanda Jyothi*) and protective iron coconut-breaking rail enclosure. | Modeled plaza `~18 m × 14 m` | REF-PUB-01 | Directly east of Mahadwaram (`x = +84`, `z = +11`) | MEDIUM | Multi-tier stone & brass *Akhanda Deepam* with flickering flames, coconut shrine rails, warm camphor glow. |
| **EXT-06** | **Vaikuntam Queue Complex Approach & Steel/Brass Queue Canopy** | Traditional organized serpentine Darshan entry path leading from Vaikuntam Queue Complex halls toward *Mahadwaram* with overhead tiled/corrugated shelter canopy, brass/stainless steel railings, directional TTD boards (*Sarva Darshan / Special Entry*). | Approach corridor extending East & NE from Mahadwaram (`x = +66..+112`) | REF-TTD-01, REF-COMMONS-01 | East & NE forecourt outside Mahadwaram | MEDIUM | Multi-lane railings, overhead sun-shade shelter, traditional granite floor mats, subtle signboards (English/Telugu style). |
| **EXT-07** | **Maha Prakaram (Outer Compound Wall)** | Monumental rectangular granite fortification wall painted in classic Vaishnavite vertical alternating **white & terracotta-red stripes (*Thirunamam*)** above dressed grey-granite plinth, capped with stone coping and merlons/parapet cornice. | Verified: **`415 ft × 263 ft` (`126.5 m × 80.2 m`)**, height **`30 ft` (`9.15 m`)**, thickness **`4 ft` (`1.22 m`)** | REF-PUB-01, REF-COMMONS-01 | `x = ±63.25`, `z = ±40.1` | **HIGH (Verified)** | Procedural granite ashlar base + crisp white/red vertical *Thirunamam* canvas PBR texture, projecting granite cornices, recessed pilasters, subtle corner towers. |

---

### B. The Seven-Door Tradition (*Sapta Dwaras*) vs. Physical Gateways

> **Critical Historical & Architectural Distinction**:
> Popular Tirumala pilgrimage lore refers to the **"Seven Doors" (*Sapta Dwaras*)** leading to Lord Venkateswara. Architecturally, however, there are **NOT seven identical freestanding compound walls**. Scholarly/TTD documentation distinguishes:
> - **3 major architectural gateways / compound portals** (*Mahadwaram*, *Vendi Vakili*, and the golden inner portal *Bangaru Vakili*)
> - **4 inner sequential hall thresholds / sacred boundaries** (*Snapana Mandapam* inner portal, *Ramulavari Meda* corridor transition, *Sayana Mandapam* inner portal, and the sacred stone threshold *Kulasekhara Padi* at the *Garbhagriha*).
>
> All 7 thresholds are modeled **individually** in their authentic spatial forms rather than fabricating generic consecutive doors.

| Door # | Traditional Name | Structural Classification | Architectural & Material Description | Verified / Modeled Dimensions | Position (`x`, `z`) | Confidence |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Mahadwaram** (*Padi Kavali* / *Simhadwaram*) | Major Outer Gopuram Gateway (East *Maha Prakaram*) | 5-tiered cream-white Dravidian Gopuram with stucco relief figures, gold trim, 7 golden *kalasams*, granite plinth with *Sankanidhi* & *Padmanidhi* (2 ft panchaloha guardians), heavy brass-studded teak double doors. | Base: **`38 ft N-S × 32 ft E-W` (`11.6 m × 9.75 m`)**; Height: **`50 ft` (`15.24 m`)**; 5 tiers, 7 kalasams | `x = +63.25`, `z = 0` | **HIGH (Verified)** |
| **2** | **Vendi Vakili** (*Nadimi Padi Kavali* / Silver Door) | Major Inner Gopuram Gateway (Middle Enclosure wall) | 3-tiered white-cream & gold-trimmed Gopuram topped by 7 *kalasams*. Thick wooden doors entirely clad in embossed **silver plates** (*Vendi*) with deity/lotus motifs, historical stone inscriptions on jambs, *Rama Pattabhishekam* relief above. | Height: **`~50 ft` (`15.24 m`)** total (3 tiers, 7 kalasams); passage width `~3.8 m` (est.) | `x = +22.0`, `z = 0` | **HIGH (type/tiers/silver)**, MEDIUM (door aperture) |
| **3** | **Bangaru Vakili** (Golden Door) | Major Sacred Inner Sanctum Portal (*Tirumamani* → *Snapana*) | Heavy wooden doors fully plated in embossed **gold-gilt copper** with **Dashavatara** (10 Vishnu avatars) medallions, gilded architrave, *Kirtimukha* lintel crest. Flanked by **`~10 ft` (`3.05 m`) Panchaloha statues of Jaya & Vijaya** behind protective timber/brass grilles. | Jaya & Vijaya: **`~10 ft` (`3.05 m`)**; door aperture `~2.4 m × 3.8 m` (est.) | `x = +3.5`, `z = 0` | **HIGH (material/motifs/guardians)**, LOW (exact relief geometry) |
| **4** | **Snapana Mandapam Inner Threshold** | Ceremonial Hall Transition (Inner Door) | Carved granite doorway with lotus jambs & gilded brass threshold plate opening past the *Bangaru Vakili* vestibule into the central 4-pillared *Snapana Mandapam* (*Thiruvilasa Koil*). | Aperture `~2.4 m × 3.4 m` (interpretive) | `x = +1.8`, `z = 0` (vestibule entry) / `-3.8` exit | **LOW / INTERPRETIVE** |
| **5** | **Ramulavari Meda Passage Arch** | Narrow Inner Corridor Threshold | Granite pilastered portal opening into the narrow *Ramulavari Meda* ("Lord Rama's Mansion") corridor flanked by two raised stone platforms (*meda*) for entourage deities. | Aperture `~2.1 m × 3.2 m` (interpretive) | `x = -4.0`, `z = 0` | **LOW / INTERPRETIVE** |
| **6** | **Sayana Mandapam Portal** | Ardha Mandapam / Resting Hall Threshold | Low, solemn sculpted granite doorway with brass hanging bells and lamp brackets leading into *Sayana Mandapam* where nightly *Ekanta Seva* is performed. | Aperture `~2.0 m × 3.1 m` (interpretive) | `x = -9.5`, `z = 0` | **LOW / INTERPRETIVE** |
| **7** | **Kulasekhara Padi** | Sacred Sanctum Threshold (*Garbhagriha* Entrance) | The venerated raised stone doorstep separating *Sayana Mandapam* from *Garbhagriha*—named after Alwar saint Kulasekhara. General devotees do not step upon it; only *archakas* cross inward. Brass-edged stone sill & dark granite surround framed by oil lamps. | Aperture `~1.85 m × 2.9 m`, step `~0.18 m` (interpretive) | `x = -15.5`, `z = 0` | **HIGH (tradition/existence)**, **LOW (exact dimensions)** |

---

### C. Outer Courtyard — *Sampangi Pradakshinam*

| ID | Structure Name | Architectural Description | Dimensions (m) | Relative Position | Confidence | Modeling Requirements |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **SAM-01** | **Pratima Mandapam (Krishnadevaraya Mandapam)** | Vijayanagara raised pillared porch immediately inside Mahadwaram (north/right of axis), housing life-size copper/bronze statues of Emperor **Krishnadevaraya** flanked by queens **Tirumaladevi** and **Chinnadevi** in *Anjali* posture (installed Jan 1517). | `~12 m × 10 m` (est.) | `x = +49`, `z = -11` | HIGH (location/statues), MEDIUM (size) | Raised granite adhishthana plinth, carved pillars, 3 sculptural bronze figures with crowns & silk drapery folds. |
| **SAM-02** | **Addala Mandapam (Aina Mahal / Mirror Hall)** | Built c. 1831, situated **`12 ft` (`3.66 m`) north** of Pratima Mandapam. Features recessed mirror-lined arches used for daily *Dolotsavam* swing ritual with a central ornate *unjal* swing. | `~11 m × 11 m` (est.) | `x = +49`, `z = -24.5` | HIGH (distance north & function), MEDIUM (size) | Reflective glass/mirror arch panels (high metalness/low roughness), gilded swing suspended by chains. |
| **SAM-03** | **Ranga Mandapam (Ranganayakula Mandapam)** | Historic 14th-c. (1320–1360 CE) Vijayanagara pavilion in SE corner of Sampangi Pradakshinam; sheltered Srirangam's deity historically. Features tall carved composite pillars with Yali/rearing horse brackets. | `~22 m × 20 m` (est.) | `x = +44`, `z = +23` | HIGH (location/era), MEDIUM (size) | Multi-bay stone plinth, high cornice (*kapota*), rows of composite Yali pillars, deep stone beam ceiling. |
| **SAM-04** | **Tirumala Raya Mandapam (Anna Unjal Mandapam)** | Immediately west of Ranga Mandapam along southern courtyard; dual-level stone floor and renowned carved composite **musical pillars**. | `~20 m × 16 m` (est.) | `x = +22`, `z = +25` | HIGH (location/features), MEDIUM (size) | Dual-level raised granite dais, cluster-shaft musical pillars, lotus ceiling medallions. |
| **SAM-05** | **Dwajasthambha Mandapam, Dwajasthambham & Balipeetham** | 20-pillared square open pavilion housing the **gold-plated flagstaff (*Dwajasthambham*)** and, directly east of it, the stepped granite & gold-capped **Balipeetham** (altar). | Pavilion `~13 m × 13 m`; flagstaff `~10.5 m` tall (est.) | Flagstaff `x = +29.5, z = 0`; Balipeetham `x = +34.5, z = 0` | HIGH (20 pillars & relative order), MEDIUM (height) | 20 carved pillars (perimeter grid around central open roof bay), ringed gilded copper flagstaff with 3-tier banner top, stepped lotus altar. |
| **SAM-06** | **Kalyana Mandapam** | Pillared wedding pavilion on the southern side of Sampangi Pradakshinam used for *Kalyanotsavam*. | `~28 m × 10 m` (est.) | `x = -12`, `z = +31` | HIGH (south placement), MEDIUM (size) | Raised platform, perimeter colonnade, festive floral torana garlands. |
| **SAM-07** | **Middle Prakaram Enclosure Wall** | Inner granite compound wall separating *Sampangi Pradakshinam* from *Vimana Pradakshinam*, pierced on the east by *Vendi Vakili*. | `64 m × 48 m` (`x = -42..+22`, `z = -24..+24`), `h = 6.8 m` (est.) | Concentric inner rectangle | MEDIUM (proportions inferred) | Dressed grey granite with red-white striped upper parapet & carved pillared interior cloister. |

---

### D. Inner Courtyard — *Vimana Pradakshinam*

| ID | Structure Name | Architectural Description | Dimensions (m) | Relative Position | Confidence | Modeling Requirements |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **VIM-01** | **Vimana Pradakshinam Path & Cloister** | Sacred granite circumambulatory path encircling the main shrine (*Ananda Nilayam*), used for *Angapradakshinam*. Lined with carved colonnades, oil lamps, and Tamil/Telugu/Sanskrit stone inscriptions. | Path width `~5–8 m` inside `64 × 48 m` enclosure | Circling core sanctum block | HIGH (existence/ritual), MEDIUM (width) | Polished worn granite flagstones with slight wet reflection sheen, pillared cloister, brass lamps, inscribed granite slabs. |
| **VIM-02** | **Sri Varadaraja Swamy Shrine** | Sub-shrine inside East side of Vimana Pradakshinam just south of Vendi Vakili; deity faces West. | `~6 m × 5 m` (est.) | `x = +17.5`, `z = +10.5` | HIGH (location/orientation) | Compact Dravidian shrine with small vimana, gilded finial, brass doorway lamp. |
| **VIM-03** | **Sri Yoga Narasimha Swamy Shrine** | Sub-shrine in the **NE corner** of Vimana Pradakshinam; deity seated in *yoga-patta* facing West. | `~6.5 m × 5.5 m` (est.) | `x = +16.5`, `z = -17.5` | HIGH (location/orientation) | Stone shrine porch, miniature shikharam, warm lamp lighting. |
| **VIM-04** | **Sri Ramanuja (Bhashyakara) Shrine** | Sub-shrine along the **northern corridor** of Vimana Pradakshinam. | `~6.5 m × 5.5 m` (est.) | `x = -14`, `z = -18.0` | HIGH (north placement) | White-washed/granite Vaishnavite shrine with curved portico cornice. |
| **VIM-05** | **Potu (Main Kitchen) & Vakula Mata Window** | Traditional *Agni* (SE) sacred kitchen wing where *Naivedyams* and *Tirupati Laddus* are prepared; **Vakula Devi** oversight aperture faces south corridor. | `~14 m × 8 m` (est.) | `x = +6`, `z = +19.5` | HIGH (SE Vastu location) | Stone wall bays with brass-grilled *Vakula Mata* oversight shrine niche & subtle warm hearth chimney vents. |
| **VIM-06** | **Bangaru Bavi (Golden Well)** | Sacred gold-clad parapet well on the southern side near *Potu*, drawing water for temple rituals & sanctum cleansing. | Diameter `~2.8 m` (est.) | `x = -4.5`, `z = +18.0` | HIGH (south near Potu) | Octagonal gilded/brass-clad stone parapet, dark deep reflective water surface, brass pulley arch. |

---

### E. Inner Core Sequence — *Tirumamani Mandapam* to *Garbhagriha* & *Ananda Nilayam*

| ID | Structure Name | Architectural Description | Dimensions (m) | Relative Position | Confidence | Modeling Requirements |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **COR-01** | **Tirumamani Mandapam (Mahamani / Ghanta Mandapam)** | Built 1417–1461 CE; pillared hall between *Vendi Vakili* walkway and *Bangaru Vakili*. Contains large temple bells (*Ghanta*), **Garuda Shrine**, and **Srivari Hundi**. | `~11.5 m × 19 m` (est.) | `x = +3.5..+15.0`, `z = -9.5..+9.5` | HIGH (features/era), MEDIUM (size) | Carved Dravidian pillars, hanging brass temple bells on chains, coffered granite lotus ceiling, floral doorway *toranas*. |
| **COR-02** | **Garuda Shrine (*Garudalwar Mandir*)** | Facing **West** opposite *Bangaru Vakili*, housing a **`~6 ft` (`1.83 m`)** standing statue of Lord Garuda in *Anjali* posture gazing toward the Lord. | Shrine `~2.6 m × 2.6 m`; statue **`~6 ft` (`1.83 m`)** | `x = +12.5`, `z = 0` (offset/compact shrine so sightline remains explorable) | HIGH (statue height/facing) | Wings, folded *Anjali* arms, beak profile, brass frame enclosure, flanking queue lanes. |
| **COR-03** | **Srivari Hundi (*Koppari*)** | Iconic large cylindrical offering vessel draped tightly in **white linen cloth** with brass rim and coin slot mouth, positioned along pilgrim post-darshan path. | Height `~1.7 m`, diameter `~1.2 m` (est.) | `x = +9.2`, `z = -4.8` (exit lane) | HIGH (existence/appearance) | Draped white cloth cylinder with folded rope tie, steel/brass guardrail & subtle signage. |
| **COR-04** | **Snapana Mandapam (*Thiruvilasa Koil*)** | Square ceremonial hall immediately west of *Bangaru Vakili* (historically attributed to Pallava Queen Samavai, 614 CE); 4 central carved granite pillars with *Bala Krishna*, *Kaliya Mardana*, & *Yoga Narasimha* relief motifs; venue for *Bhoga Srinivasa* abhishekam. | `~7.5 m × 11 m` (interpretive) | `x = -4.0..+3.5`, `z = -5.5..+5.5` | HIGH (existence/4 pillars), **LOW (exact dims & interiors)** | 4 richly carved granite pillars with relief panels, warm ghee *deepam* sconces, recessed stone abhishekam drain channels. |
| **COR-05** | **Ramulavari Meda** | Narrow inner corridor west of *Snapana Mandapam* featuring **two raised stone platforms** (*meda*) on North and South sides (historically holding Rama's entourage idols). | `~5.5 m × 8.4 m` (interpretive) | `x = -9.5..-4.0`, `z = -4.2..+4.2` | HIGH (layout type), **LOW (exact dims & statues)** | Flanking `0.75 m` raised granite dais platforms, recessed arched niches, bronze devotional figures, oil lamps. |
| **COR-06** | **Sayana Mandapam (*Ardha Mandapam*)** | Chamber immediately east of *Kulasekhara Padi*. Venue for nightly **Ekanta Seva** where the Lord's replica rests on a **gold-plated swinging cot** suspended by gilded/silver chains. | `~6.0 m × 9.6 m` (interpretive) | `x = -15.5..-9.5`, `z = -4.8..+4.8` | HIGH (function/cot), **LOW (exact dims)** | Suspended golden/silk swinging cot (*Ekanta Seva* cradle), warm hanging brass lamps, low-glare granite masonry reflecting flickering amber light. |
| **COR-07** | **Garbhagriha (Inner Sanctum)** | Womb-chamber directly beneath *Ananda Nilayam Vimana*. Thick dark granite walls, quiet reverence, lit by multi-tiered **ghee *deepams*, *kuthuvilakku* standing lamps, and camphor warmth**. | Outer square **`27.4 ft` (`8.35 m`)** (matches Vimana base); wall `~1.1 m` (est.) | `x = -24.0..-15.5`, `z = -4.25..+4.25` | HIGH (base/position), **LOW (restricted interior walls)** | Dark weathered granite ashlar interior, stepped *peetham* altar base, brass floor lamps, subtle incense haze, zero harsh white electric lighting. |
| **COR-08** | **Ananda Nilayam Vimana (Golden Tower)** | Iconic **3-tiered (*tala*) Dravidian golden tower** built directly atop *Garbhagriha*. Replaced/reinforced in 1953–1958 with ~12 tons copper sheets & 12,000 tulas fine gold (*Aparanji*). Decorated with ~64 deity reliefs including **Vimana Venkateswara** on the 2nd tier, corner *kutas*, barrel *shalas*, *griva*, fluted *shikhara*, and single crowning *kalasam*. | Base: **`27.4 ft` (`8.35 m`) square**; Height: **`37.8 ft` (`11.52 m`)** total (`~31–33 ft` gilded upper core) | Centered above Garbhagriha (`x = -19.75`, `z = 0`, terrace `y = 6.0` → apex `y = 17.52`) | **HIGH (Verified dims, tiers, material)** | Dedicated high-detail gilded PBR shader (micro-hammered gold leaf normal + warm copper-gold edge patina), full 3-tier sculptural *kuta/shala/panjara/kudu* geometry, niche pilasters with gilded relief figurines, *Vimana Venkateswara* alcove on 2nd tier, corner lions/Garudas, fluted dome & *kalasam*. |

---

### F. Presiding Deity — *Moolavirat / Dhruva Beram*

| ID | Element | Traditional / Verified Description | Confidence | Modeling Requirements |
| :--- | :--- | :--- | :--- | :--- |
| **DEI-01** | **Sri Venkateswara Swamy (*Dhruva Beram*)** | **Swayambhu** standing *Sthanaka* stone idol facing **East**, height **`~8 ft` (`2.44 m`)** standing atop **`~18 in` (`0.46 m`)** gilded lotus *peetham*. Iconic features: tall **Vajra Kiritam** (gold/diamond crown); broad white raw-camphor (**pachakarpuram**) **Urdhva Pundra *Namam*** with fine red *Srichurnam* central stroke; **4 arms** — upper right **Sudarshana Chakra**, upper left **Panchajanya Shanka**, lower right **Varada Hasta** (open downward grace palm), lower left **Kati Hasta** (resting on hip); **Nagabharana** serpent armlets; **Vyuha Lakshmi** gold relief on right chest; **Makarakundalas** earrings; layered **Saligrama, Lakshmi & Kasu Harams**, silk *Pitambaram* lower drapery & crimson borders, cascading jasmine/marigold/rose/tulasi garlands; framed by glowing golden **Prabhavali / Makara Torana** arch. | **HIGH** (traditional iconography), **INTERPRETIVE VISUALIZATION** (restricted direct sanctum appearance) | Sculpted multi-part anatomical proportions, polished dark *Krishna Shila* granite material for exposed stone regions, ornate layered gold-and-gem filigree, crisp canvas-painted *Namam* texture on contoured brow, fluttering silk garland highlights, explicitly badged **"Interpretive Sacred Visualization"** in the UI. |

---

### G. Authentic Atmosphere & Devotee Queue System

| Component | Traditional / Real-World Reference | Modeling Requirements |
| :--- | :--- | :--- |
| **Pilgrim Demographics** | Men in white/cream *dhoti/pancha* with *angavastram*, saffron/pastel *kurtas*, shirts/trousers; women in vibrant *Kanjeevaram/silk sarees* (maroon, emerald, mustard, royal blue, magenta, temple border) and *salwar kameez*; **elderly devotees** (walking posture, grey hair, slight stoop, walking stick); **children** accompanied by adults (holding hands or walking right alongside); **families** moving in tight groups. | Articulated procedural human generator (torso, head, hair/bun/turban/cap, arms, hands, legs, draped saree/dhoti skirts) with **wide parametric randomization** in height, build, skin tone, garment type, color palette, border pattern, and subtle accessory variation — avoiding clones. |
| **Temple Staff & Security** | **TTD Archakas / Priests** (white *pancha*, bare chest with *yagnopavitam*, vermilion/namam forehead mark); **TTD Security / Vigilance & Queue Guides** (khaki/navy uniforms & badges) gently coordinating lines. | Distinct uniforms & roles positioned near *Mahadwaram*, *Vendi Vakili*, *Bangaru Vakili*, and *Hundi*. |
| **Queue System** | Organized serpentine stainless/brass railings leading from outside *Vaikuntam* approach → *Mahadwaram* → *Sampangi* queue bridge → *Vendi Vakili* → *Vimana Pradakshinam* queue lane → *Tirumamani Mandapam* → darshan view at *Bangaru Vakili* / *Kulasekhara Padi* → *Hundi* → clockwise exit. | Dual-rail stanchions, overhead brass fans/lamps, gentle smooth queue progression with natural spacing, head-turn gaze toward the shrine, *Anjali* (folded palms) gesture near the sanctum, realistic staggered walking/idle animation cycles. |

import * as THREE from 'three';
import { TEMPLE_METRICS } from '../../data/templeData';
import { MaterialLibrary } from '../materials';
import {
  AnimatedFlame,
  buildAdhishthanaPlinth,
  buildDravidianPillar,
  buildFloralTorana,
  buildHangingLamp,
  buildKalasam,
  buildKuthuvilakku
} from './helpers';

/**
 * Helper to construct a bronze/copper royal standing statue in Anjali pose
 * (used for Emperor Krishnadevaraya & queens Tirumaladevi and Chinnadevi).
 */
function buildRoyalStatue(height: number, isMale: boolean, mats: MaterialLibrary): THREE.Group {
  const g = new THREE.Group();
  const ped = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.58, 0.68), mats.graniteWall);
  ped.position.y = 0.29;
  g.add(ped);

  const y0 = 0.58;
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(isMale ? 0.19 : 0.16, isMale ? 0.24 : 0.27, height * 0.58, 12),
    mats.panchaloha
  );
  body.position.y = y0 + height * 0.29;
  body.castShadow = true;
  g.add(body);

  const chest = new THREE.Mesh(
    new THREE.SphereGeometry(isMale ? 0.21 : 0.17, 10, 8),
    mats.panchaloha
  );
  chest.scale.set(1.05, 0.9, 0.78);
  chest.position.y = y0 + height * 0.66;
  g.add(chest);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.135, 12, 10), mats.panchaloha);
  head.position.y = y0 + height * 0.85;
  g.add(head);

  const crown = new THREE.Mesh(
    new THREE.ConeGeometry(isMale ? 0.12 : 0.095, isMale ? 0.34 : 0.18, 10),
    mats.goldOrnament
  );
  crown.position.y = y0 + height * (isMale ? 1.03 : 0.96);
  g.add(crown);

  // Folded Anjali forearms
  for (const s of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.36, 8), mats.panchaloha);
    arm.position.set(s * 0.14, y0 + height * 0.62, 0.14);
    arm.rotation.x = Math.PI * 0.42;
    arm.rotation.z = s * 0.34;
    g.add(arm);
  }
  return g;
}

/**
 * Helper to construct a compact sub-shrine (Varadaraja, Yoga Narasimha, Ramanuja)
 */
function buildSubShrine(
  w: number,
  d: number,
  h: number,
  mats: MaterialLibrary,
  flames: AnimatedFlame[],
  phase: number
): THREE.Group {
  const g = new THREE.Group();
  const plinth = buildAdhishthanaPlinth(w, 0.65, d, mats.graniteWall);
  g.add(plinth);
  const body = new THREE.Mesh(new THREE.BoxGeometry(w - 0.5, h, d - 0.5), mats.graniteWall);
  body.position.y = 0.65 + h * 0.5;
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Front doorway recess (+X local)
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.35, h * 0.66, 1.85), mats.brass);
  frame.position.set((w - 0.5) * 0.5 + 0.06, 0.65 + h * 0.33, 0);
  g.add(frame);
  const darkRecess = new THREE.Mesh(new THREE.BoxGeometry(0.26, h * 0.56, 1.38), mats.darkWood);
  darkRecess.position.set((w - 0.5) * 0.5 + 0.12, 0.65 + h * 0.28, 0);
  g.add(darkRecess);

  // Small gilded Vimana dome
  const tier = new THREE.Mesh(new THREE.BoxGeometry(w * 0.62, 1.15, d * 0.62), mats.gopuramIvory);
  tier.position.y = 0.65 + h + 0.58;
  g.add(tier);
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(Math.min(w, d) * 0.24, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.65),
    mats.goldOrnament
  );
  dome.position.y = 0.65 + h + 1.15;
  g.add(dome);
  const kal = buildKalasam(0.75, mats.goldOrnament);
  kal.position.y = 0.65 + h + 1.9;
  g.add(kal);

  const lamp = buildKuthuvilakku(1.05, mats, flames, true, 0xffad42, 2.0, 7, phase);
  lamp.position.set(w * 0.5 + 0.55, 0, 1.25);
  g.add(lamp);

  return g;
}

export function buildCourtyardsAndMandapams(
  mats: MaterialLibrary,
  flames: AnimatedFlame[]
): THREE.Group {
  const group = new THREE.Group();
  group.name = 'SampangiAndVimanaCourtyards';

  // === SAMPANGI PRADAKSHINAM (OUTER COURTYARD) ===

  // 1. PRATIMA MANDAPAM (Krishnadevaraya Mandapam — North/Right inside Mahadwaram)
  const pratima = new THREE.Group();
  pratima.name = 'PratimaMandapam';
  pratima.position.set(49, 0, -11.5);
  pratima.add(buildAdhishthanaPlinth(11.5, 0.72, 9.2, mats.graniteWall));
  const pRoof = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.62, 9.8), mats.graniteWall);
  pRoof.position.y = 5.1;
  pRoof.castShadow = true;
  pRoof.receiveShadow = true;
  pratima.add(pRoof);
  for (const px of [-4.8, -1.6, 1.6, 4.8]) {
    for (const pz of [-3.8, 3.8]) {
      const pil = buildDravidianPillar(4.1, 0.28, mats.graniteWall, 'yali');
      pil.position.set(px, 0.72, pz);
      pratima.add(pil);
    }
  }
  // Bronze statues of Krishnadevaraya & queens Tirumaladevi and Chinnadevi (facing south/west)
  const king = buildRoyalStatue(1.78, true, mats);
  king.position.set(0, 0.72, -1.0);
  king.rotation.y = Math.PI * 0.5;
  pratima.add(king);
  const q1 = buildRoyalStatue(1.56, false, mats);
  q1.position.set(-1.35, 0.72, -1.0);
  q1.rotation.y = Math.PI * 0.5;
  pratima.add(q1);
  const q2 = buildRoyalStatue(1.54, false, mats);
  q2.position.set(1.35, 0.72, -1.0);
  q2.rotation.y = Math.PI * 0.5;
  pratima.add(q2);
  const pLamp = buildHangingLamp(1.15, mats, flames, true, 2.2, 9, 0.8);
  pLamp.position.set(0, 4.79, 0.9);
  pratima.add(pLamp);
  group.add(pratima);

  // 2. ADDALA MANDAPAM (Aina Mahal / Mirror Hall — 12 ft / 3.66 m north of Pratima)
  const aina = new THREE.Group();
  aina.name = 'AddalaMandapam_AinaMahal';
  aina.position.set(49, 0, -25.2);
  aina.add(buildAdhishthanaPlinth(11.0, 0.75, 10.6, mats.graniteWall));
  const aBack = new THREE.Mesh(new THREE.BoxGeometry(10.6, 4.4, 0.6), mats.gopuramIvory);
  aBack.position.set(0, 2.95, -4.8);
  aina.add(aBack);
  // Mirror-lined arched backdrop panels
  for (let i = -2; i <= 2; i++) {
    const mir = new THREE.Mesh(new THREE.BoxGeometry(1.65, 2.8, 0.12), mats.mirrorPanel);
    mir.position.set(i * 1.9, 2.6, -4.45);
    aina.add(mir);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.85, 3.0, 0.08), mats.goldOrnament);
    frame.position.set(i * 1.9, 2.6, -4.48);
    aina.add(frame);
  }
  const aRoof = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.6, 11.2), mats.graniteWall);
  aRoof.position.y = 5.2;
  aRoof.castShadow = true;
  aina.add(aRoof);
  for (const px of [-4.6, 0, 4.6]) {
    for (const pz of [-4.2, 4.2]) {
      const pil = buildDravidianPillar(4.15, 0.25, mats.gopuramIvory);
      pil.position.set(px, 0.75, pz);
      aina.add(pil);
    }
  }
  // Central Unjal gilded swing for Dolotsavam
  const swingSeat = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.18, 0.95), mats.goldOrnament);
  swingSeat.position.set(0, 1.85, 0);
  aina.add(swingSeat);
  for (const sx of [-0.95, 0.95]) {
    const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 3.05, 6), mats.brass);
    ch.position.set(sx, 3.38, 0);
    aina.add(ch);
  }
  group.add(aina);

  // 3. RANGA MANDAPAM (Ranganayakula Mandapam — SE corner, 1320–1360 CE)
  const ranga = new THREE.Group();
  ranga.name = 'RangaMandapam';
  ranga.position.set(44.5, 0, 23.0);
  ranga.add(buildAdhishthanaPlinth(21.5, 0.95, 19.0, mats.graniteWall));
  const rRoof = new THREE.Mesh(new THREE.BoxGeometry(22.4, 0.72, 20.0), mats.graniteWall);
  rRoof.position.y = 6.1;
  rRoof.castShadow = true;
  rRoof.receiveShadow = true;
  ranga.add(rRoof);
  // Cornice band
  const rCorn = new THREE.Mesh(new THREE.BoxGeometry(23.2, 0.28, 20.8), mats.gopuramIvory);
  rCorn.position.y = 5.65;
  ranga.add(rCorn);
  for (let ix = 0; ix < 5; ix++) {
    for (let iz = 0; iz < 4; iz++) {
      // Leave central bay open
      if (ix === 2 && (iz === 1 || iz === 2)) continue;
      const px = -8.6 + ix * 4.3;
      const pz = -7.2 + iz * 4.8;
      const variant = iz === 0 || iz === 3 ? 'yali' : 'standard';
      const p = buildDravidianPillar(4.8, 0.3, mats.graniteWall, variant);
      p.position.set(px, 0.95, pz);
      ranga.add(p);
    }
  }
  ranga.add(
    buildFloralTorana(
      new THREE.Vector3(-8.5, 5.4, -7.8),
      new THREE.Vector3(8.5, 5.4, -7.8),
      0.55,
      20
    )
  );
  group.add(ranga);

  // 4. TIRUMALA RAYA MANDAPAM (Anna Unjal — west of Ranga, dual-level + musical pillars)
  const trm = new THREE.Group();
  trm.name = 'TirumalaRayaMandapam';
  trm.position.set(22.5, 0, 29.8);
  trm.add(buildAdhishthanaPlinth(18.5, 0.7, 13.0, mats.graniteWall));
  // Raised rear upper dais (dual-level floor)
  const dais = buildAdhishthanaPlinth(11.0, 0.52, 6.2, mats.graniteDark);
  dais.position.set(0, 0.7, 2.6);
  trm.add(dais);
  const trRoof = new THREE.Mesh(new THREE.BoxGeometry(19.2, 0.62, 13.8), mats.graniteWall);
  trRoof.position.y = 5.45;
  trRoof.castShadow = true;
  trm.add(trRoof);
  for (let ix = 0; ix < 5; ix++) {
    for (const pz of [-4.8, 0.0, 4.8]) {
      const px = -7.4 + ix * 3.7;
      const p = buildDravidianPillar(4.45, 0.28, mats.graniteWall, 'musical');
      p.position.set(px, 0.7, pz);
      trm.add(p);
    }
  }
  group.add(trm);

  // 5. KALYANA MANDAPAM (South side of Sampangi Pradakshinam)
  const kal = new THREE.Group();
  kal.name = 'KalyanaMandapam';
  kal.position.set(-14, 0, 32.0);
  kal.add(buildAdhishthanaPlinth(26.0, 0.65, 9.6, mats.graniteWall));
  const kRoof = new THREE.Mesh(new THREE.BoxGeometry(26.8, 0.55, 10.4), mats.graniteWall);
  kRoof.position.y = 4.9;
  kRoof.castShadow = true;
  kal.add(kRoof);
  for (let ix = 0; ix < 7; ix++) {
    for (const pz of [-3.6, 3.6]) {
      const p = buildDravidianPillar(3.98, 0.25, mats.graniteWall);
      p.position.set(-11.4 + ix * 3.8, 0.65, pz);
      kal.add(p);
    }
  }
  group.add(kal);

  // 6. DWAJASTHAMBHA MANDAPAM (20 pillars), GOLDEN DWAJASTHAMBHAM & BALIPEETHAM
  const dwaja = new THREE.Group();
  dwaja.name = 'DwajasthambhaMandapam';
  dwaja.position.set(30.8, 0, 0);
  // 20-pillar perimeter pavilion (6×6 ring omitting interior = 20 exact!)
  const ringCoords: Array<[number, number]> = [];
  for (let ix = 0; ix < 6; ix++) {
    for (let iz = 0; iz < 6; iz++) {
      if (ix === 0 || ix === 5 || iz === 0 || iz === 5) {
        ringCoords.push([-6.0 + ix * 2.4, -6.0 + iz * 2.4]);
      }
    }
  }
  for (const [px, pz] of ringCoords) {
    const p = buildDravidianPillar(4.95, 0.22, mats.graniteWall);
    p.position.set(px, 0, pz);
    dwaja.add(p);
  }
  // Roof beams with wide central skylight opening for the towering golden flagstaff!
  const bLen = 13.4;
  for (const sz of [-5.8, 5.8]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(bLen, 0.62, 2.2), mats.graniteWall);
    beam.position.set(0, 5.26, sz);
    beam.castShadow = true;
    dwaja.add(beam);
  }
  for (const sx of [-5.8, 5.8]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.62, 9.6), mats.graniteWall);
    beam.position.set(sx, 5.26, 0);
    beam.castShadow = true;
    dwaja.add(beam);
  }

  // Decorative gilded rim framing the intentional open-sky Dwajasthambham aperture
  for (const sz of [-4.68, 4.68]) {
    const rim = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.22, 0.28), mats.goldOrnament);
    rim.position.set(0, 5.64, sz);
    dwaja.add(rim);
  }
  for (const sx of [-4.68, 4.68]) {
    const rim = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 9.6), mats.goldOrnament);
    rim.position.set(sx, 5.64, 0);
    dwaja.add(rim);
  }

  // Golden Flagstaff (Dwajasthambham, ~10.5 m tall, centered at world x ≈ 29.5)
  const staff = new THREE.Group();
  staff.position.set(-1.3, 0, 0);
  staff.add(buildAdhishthanaPlinth(2.2, 1.05, 2.2, mats.anandaGold));
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.31, 9.2, 20),
    mats.anandaGold
  );
  pole.position.y = 5.65;
  pole.castShadow = true;
  staff.add(pole);
  // Gilded copper joint rings
  for (let i = 0; i < 8; i++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.28 - i * 0.014, 0.042, 8, 18),
      mats.goldOrnament
    );
    ring.rotation.x = Math.PI * 0.5;
    ring.position.y = 1.8 + i * 1.02;
    staff.add(ring);
  }
  // 3-tier golden banner arms (Kodimaram crown)
  for (let k = 0; k < 3; k++) {
    const arm = new THREE.Mesh(
      new THREE.BoxGeometry(1.15 - k * 0.22, 0.09, 0.09),
      mats.goldOrnament
    );
    arm.position.set(0.32, 9.6 + k * 0.3, 0);
    staff.add(arm);
  }
  const sKal = buildKalasam(0.75, mats.goldOrnament);
  sKal.position.y = 10.3;
  staff.add(sKal);
  dwaja.add(staff);

  // Balipeetham stepped altar (east of Dwajasthambham at world x ≈ 34.5)
  const bali = new THREE.Group();
  bali.position.set(3.7, 0, 0);
  bali.add(buildAdhishthanaPlinth(1.75, 0.92, 1.75, mats.graniteWall));
  const bCap = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.65, 0.38, 12), mats.anandaGold);
  bCap.position.y = 1.1;
  bali.add(bCap);
  const bLotus = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 10), mats.goldOrnament);
  bLotus.scale.set(1, 0.68, 1);
  bLotus.position.y = 1.4;
  bali.add(bLotus);
  dwaja.add(bali);
  group.add(dwaja);

  // Axial Sampangi Darshan queue railing lane guiding pilgrims from Mahadwaram toward Vendi Vakili
  // (split respectfully around Balipeetham & Dwajasthambham!)
  const addAxialRail = (x1: number, z1: number, x2: number, z2: number) => {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const angle = Math.atan2(dz, dx);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, len, 6), mats.brass);
    bar.rotation.z = Math.PI * 0.5;
    bar.rotation.y = -angle;
    bar.position.set((x1 + x2) * 0.5, 0.92, (z1 + z2) * 0.5);
    group.add(bar);
    const bar2 = bar.clone();
    bar2.position.y = 0.52;
    group.add(bar2);
    const n = Math.max(2, Math.floor(len / 2.6));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.035, 0.96, 6), mats.brass);
      p.position.set(x1 + dx * t, 0.48, z1 + dz * t);
      group.add(p);
    }
  };
  addAxialRail(38, 1.85, 58, 1.85);
  addAxialRail(38, -1.85, 58, -1.85);
  addAxialRail(26, 2.3, 38, 2.3);
  addAxialRail(26, -2.3, 38, -2.3);

  // === VIMANA PRADAKSHINAM (INNER COURTYARD) ===
  const iFloor = new THREE.Mesh(new THREE.PlaneGeometry(63.2, 47.2), mats.graniteFloorInner);
  iFloor.rotation.x = -Math.PI * 0.5;
  iFloor.position.set(-10, 0.04, 0);
  iFloor.receiveShadow = true;
  group.add(iFloor);

  // Inner colonnaded cloister roof around all 4 inner prakaram walls
  const addCloister = (x: number, z: number, len: number, rotY: number) => {
    const c = new THREE.Group();
    c.position.set(x, 0, z);
    c.rotation.y = rotY;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(len, 0.45, 4.2), mats.graniteDark);
    roof.position.y = 4.25;
    roof.castShadow = true;
    roof.receiveShadow = true;
    c.add(roof);
    const n = Math.max(3, Math.floor(len / 4.2));
    for (let i = 0; i <= n; i++) {
      const px = -len * 0.5 + (i / n) * len;
      const pil = buildDravidianPillar(3.98, 0.2, mats.graniteWall);
      pil.position.set(px, 0, 1.85);
      c.add(pil);
    }
    group.add(c);
  };
  addCloister(-10, TEMPLE_METRICS.innerPrakaramNorthZ + 2.3, 60, 0);
  addCloister(-10, TEMPLE_METRICS.innerPrakaramSouthZ - 2.3, 60, Math.PI);
  addCloister(TEMPLE_METRICS.innerPrakaramWestX + 2.3, 0, 42, Math.PI * 0.5);

  // Inscribed granite slabs along north inner corridor
  for (let i = 0; i < 4; i++) {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.9, 0.14), mats.inscriptionSlab);
    slab.position.set(-22 + i * 7.8, 1.75, TEMPLE_METRICS.innerPrakaramNorthZ + 0.62);
    group.add(slab);
  }

  // Sri Varadaraja Swamy Shrine (East side, south of Vendi Vakili, facing West)
  const varada = buildSubShrine(5.4, 4.8, 3.8, mats, flames, 1.4);
  varada.name = 'VaradarajaSwamyShrine';
  varada.position.set(17.5, 0, 11.2);
  varada.rotation.y = Math.PI; // Facing West
  group.add(varada);

  // Sri Yoga Narasimha Swamy Shrine (NE corner, facing West)
  const narasimha = buildSubShrine(5.8, 5.0, 4.0, mats, flames, 2.8);
  narasimha.name = 'YogaNarasimhaShrine';
  narasimha.position.set(16.8, 0, -17.5);
  narasimha.rotation.y = Math.PI; // Facing West
  group.add(narasimha);

  // Sri Ramanuja / Bhashyakara Shrine (North corridor of Vimana Pradakshinam)
  const ramanuja = buildSubShrine(6.0, 4.8, 3.6, mats, flames, 4.1);
  ramanuja.name = 'RamanujaShrine';
  ramanuja.position.set(-14, 0, -18.2);
  ramanuja.rotation.y = -Math.PI * 0.5; // Facing South
  group.add(ramanuja);

  // Potu (Main Sacred Kitchen — SE sector) + Vakula Mata oversight window
  const potu = new THREE.Group();
  potu.name = 'Potu_Kitchen_VakulaMata';
  potu.position.set(5.5, 0, 19.6);
  const potuWall = new THREE.Mesh(new THREE.BoxGeometry(14.5, 4.6, 6.2), mats.graniteWall);
  potuWall.position.y = 2.3;
  potuWall.castShadow = true;
  potu.add(potuWall);
  const potuRoof = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.5, 6.8), mats.roofTile);
  potuRoof.position.y = 4.8;
  potu.add(potuRoof);
  // Traditional hearth smoke vents
  for (const vx of [-3.5, 0, 3.5]) {
    const ch = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.1, 0.95), mats.graniteDark);
    ch.position.set(vx, 5.4, 0.4);
    potu.add(ch);
  }
  // Vakula Mata brass-grilled oversight shrine niche facing North toward courtyard
  const vakFrame = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.9, 0.3), mats.brass);
  vakFrame.position.set(-4.2, 2.2, -3.15);
  potu.add(vakFrame);
  const vakIn = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.4, 0.25), mats.darkWood);
  vakIn.position.set(-4.2, 2.2, -3.22);
  potu.add(vakIn);
  group.add(potu);

  // Bangaru Bavi (Golden Well — south side near Potu)
  const bavi = new THREE.Group();
  bavi.name = 'BangaruBavi';
  bavi.position.set(-4.8, 0, 17.5);
  const wellRim = new THREE.Mesh(
    new THREE.CylinderGeometry(1.65, 1.8, 1.05, 8, 1, true),
    mats.anandaGold
  );
  wellRim.position.y = 0.525;
  wellRim.material.side = THREE.DoubleSide;
  wellRim.castShadow = true;
  bavi.add(wellRim);
  const wellCap = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.14, 8, 8), mats.goldOrnament);
  wellCap.rotation.x = Math.PI * 0.5;
  wellCap.position.y = 1.06;
  bavi.add(wellCap);
  const wellWater = new THREE.Mesh(
    new THREE.CircleGeometry(1.52, 16),
    new THREE.MeshStandardMaterial({ color: 0x0e2a30, roughness: 0.08, metalness: 0.6 })
  );
  wellWater.rotation.x = -Math.PI * 0.5;
  wellWater.position.y = 0.35;
  bavi.add(wellWater);
  // Brass pulley arch
  const arch = new THREE.Mesh(
    new THREE.TorusGeometry(1.62, 0.06, 8, 20, Math.PI),
    mats.brass
  );
  arch.position.y = 1.1;
  bavi.add(arch);
  group.add(bavi);

  return group;
}

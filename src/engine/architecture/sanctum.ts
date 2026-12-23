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
  buildKuthuvilakku,
  buildTempleBell
} from './helpers';

export interface SanctumBuildResult {
  group: THREE.Group;
  ekantaCotPivot: THREE.Group;
  doorPositions: Array<{ door: number; label: string; pos: THREE.Vector3; interpretive: boolean }>;
  incenseGroup: THREE.Group;
}

/**
 * Towering ~10 ft (3.05 m) Panchaloha Dvarapalaka guardian statue (Jaya / Vijaya)
 * behind authentic wooden & brass protective grille flanking Bangaru Vakili.
 */
function buildDvarapalaka(side: -1 | 1, mats: MaterialLibrary): THREE.Group {
  const g = new THREE.Group();
  const ped = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.56, 1.15), mats.graniteDark);
  ped.position.y = 0.28;
  g.add(ped);

  const y0 = 0.56;
  const h = 2.48; // total ~3.04 m ≈ 10 ft!
  // Legs in slight heroic stance
  for (const s of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, h * 0.44, 10), mats.panchaloha);
    leg.position.set(0, y0 + h * 0.22, s * 0.22);
    leg.rotation.x = s * -0.09;
    g.add(leg);
  }
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, h * 0.34, 12), mats.panchaloha);
  torso.scale.set(0.75, 1, 1.08);
  torso.position.y = y0 + h * 0.58;
  g.add(torso);
  const chestBand = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.045, 6, 16), mats.goldOrnament);
  chestBand.rotation.x = Math.PI * 0.5;
  chestBand.position.y = y0 + h * 0.56;
  g.add(chestBand);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 12, 10), mats.panchaloha);
  head.position.y = y0 + h * 0.82;
  g.add(head);
  // Crown band + tall Kiritam seated solidly onto skull (zero float gap!)
  const headBand = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.032, 8, 16), mats.goldOrnament);
  headBand.rotation.x = Math.PI * 0.5;
  headBand.position.y = y0 + h * 0.82 + 0.1;
  g.add(headBand);
  const crown = new THREE.Mesh(new THREE.ConeGeometry(0.195, 0.5, 12), mats.goldOrnament);
  crown.position.y = y0 + h * 0.82 + 0.34;
  g.add(crown);

  // Helper to connect two 3D points with a solid cylinder limb + joint spheres
  const addLimb = (p1: THREE.Vector3, p2: THREE.Vector3, r1: number, r2: number, mat: THREE.Material) => {
    const dir = p2.clone().sub(p1);
    const len = dir.length();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, len, 10), mat);
    m.position.copy(p1).addScaledVector(dir, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    g.add(m);
    const j1 = new THREE.Mesh(new THREE.SphereGeometry(r1 * 1.06, 8, 8), mat);
    j1.position.copy(p1);
    g.add(j1);
    const j2 = new THREE.Mesh(new THREE.SphereGeometry(r2 * 1.06, 8, 8), mat);
    j2.position.copy(p2);
    g.add(j2);
  };

  // Connected 4 arms (zero air gaps!)
  for (const s of [-1, 1]) {
    const sh = new THREE.Vector3(0.02, y0 + h * 0.69, s * 0.28);
    // Upper rear arm raised
    const uEl = new THREE.Vector3(-0.02, y0 + h * 0.62, s * 0.52);
    const uHand = new THREE.Vector3(0.08, y0 + h * 0.8, s * 0.56);
    addLimb(sh, uEl, 0.085, 0.072, mats.panchaloha);
    addLimb(uEl, uHand, 0.072, 0.06, mats.panchaloha);

    // Lower front arm gripping mace on outer side or Tarjani mudra
    const lEl = new THREE.Vector3(0.1, y0 + h * 0.53, s * 0.42);
    const lHand =
      s === side
        ? new THREE.Vector3(0.24, y0 + 1.52, side * 0.48)
        : new THREE.Vector3(0.32, y0 + h * 0.58, s * 0.26);
    addLimb(sh.clone().add(new THREE.Vector3(0.04, -0.05, 0)), lEl, 0.08, 0.068, mats.panchaloha);
    addLimb(lEl, lHand, 0.068, 0.056, mats.panchaloha);
  }
  // Tall Panchaloha Gada (mace) firmly resting in guardian's hand & pedestal
  const maceShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.058, 1.55, 8), mats.panchaloha);
  maceShaft.position.set(0.24, y0 + 0.84, side * 0.48);
  g.add(maceShaft);
  const maceHead = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 8), mats.goldOrnament);
  maceHead.position.set(0.24, y0 + 0.2, side * 0.48);
  g.add(maceHead);

  // Authentic dark timber & brass protective lattice grille enclosing guardian niche
  const frameX = 0.62;
  for (const gz of [-0.62, -0.22, 0.22, 0.62]) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 3.1, 6), mats.darkWood);
    bar.position.set(frameX, 1.55, gz);
    g.add(bar);
  }
  for (const gy of [0.6, 1.5, 2.4, 3.1]) {
    const hbar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 1.32), mats.brass);
    hbar.position.set(frameX, gy, 0);
    g.add(hbar);
  }
  return g;
}

/**
 * Standing ~6 ft (1.83 m) bronze Garuda statue in Anjali pose facing West (-X)
 */
function buildGarudaStatue(mats: MaterialLibrary): THREE.Group {
  const g = new THREE.Group();
  const ped = buildAdhishthanaPlinth(1.45, 0.62, 1.45, mats.graniteWall);
  g.add(ped);
  const y0 = 0.62;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 1.02, 12), mats.panchaloha);
  body.position.y = y0 + 0.56;
  g.add(body);
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), mats.panchaloha);
  chest.scale.set(0.86, 0.9, 1.1);
  chest.position.y = y0 + 1.14;
  g.add(chest);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), mats.panchaloha);
  head.position.y = y0 + 1.48;
  g.add(head);
  // Garuda aquiline beak facing -X (West toward the Lord!)
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.2, 8), mats.goldOrnament);
  beak.rotation.z = Math.PI * 0.5;
  beak.position.set(-0.2, y0 + 1.45, 0);
  g.add(beak);
  const crown = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.34, 10), mats.goldOrnament);
  crown.position.y = y0 + 1.76;
  g.add(crown);
  // Swept golden wings
  for (const s of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.78, 0.52), mats.brass);
    wing.position.set(0.22, y0 + 1.25, s * 0.34);
    wing.rotation.y = s * -0.42;
    wing.rotation.x = s * 0.14;
    g.add(wing);
    // Anjali folded arms reaching slightly west
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.42, 8), mats.panchaloha);
    arm.position.set(-0.18, y0 + 1.1, s * 0.12);
    arm.rotation.z = Math.PI * 0.42;
    arm.rotation.y = s * -0.35;
    g.add(arm);
  }
  return g;
}

/**
 * Iconographic reconstruction of Sri Venkateswara Swamy (Moolavirat / Dhruva Beram)
 * EXPLICITLY LABELED as an Interpretive Sacred Visualization in UI & documentation.
 * Standing ~8 ft (2.44 m) Sthanaka Murthy on 18-in (0.46 m) lotus peetham facing East (+X).
 */
function buildSriVenkateswaraSwamy(
  mats: MaterialLibrary,
  flames: AnimatedFlame[]
): THREE.Group {
  const g = new THREE.Group();
  g.name = 'SriVenkateswaraSwamy_InterpretiveVisualization';

  // 1. Stepped gilded Lotus Peetham (~0.46 m ≈ 18 in tall!)
  const pBase = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.22, 1.95), mats.graniteDark);
  pBase.position.y = 0.11;
  g.add(pBase);
  const pGold = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.86, 0.24, 24), mats.anandaGold);
  pGold.position.y = 0.34;
  g.add(pGold);
  // Lotus petal ring around peetham
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), mats.goldOrnament);
    petal.scale.set(0.8, 1.35, 0.5);
    petal.position.set(Math.cos(a) * 0.74, 0.36, Math.sin(a) * 0.74);
    petal.rotation.y = -a;
    g.add(petal);
  }

  const y0 = 0.46; // feet rest on lotus peetham at y = 0.46 m!

  // 2. Standing Sthanaka feet & lower Pitambaram silk drapery
  for (const sz of [-0.17, 0.17]) {
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.15), mats.deityStone);
    foot.position.set(0.06, y0 + 0.04, sz);
    g.add(foot);
    const anklet = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.024, 8, 14), mats.goldOrnament);
    anklet.rotation.x = Math.PI * 0.5;
    anklet.position.set(0.0, y0 + 0.11, sz);
    g.add(anklet);
  }

  const lowerRobe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.38, 1.06, 20),
    mats.deitySilkCrimson
  );
  lowerRobe.scale.set(0.76, 1, 1.12);
  lowerRobe.position.y = y0 + 0.62;
  g.add(lowerRobe);

  // Gold zari central pleated drape
  const frontDrape = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 1.02, 0.24),
    mats.deitySilkGold
  );
  frontDrape.position.set(0.24, y0 + 0.62, 0);
  g.add(frontDrape);

  // Ornate gilded Oddiyanam waist belt with ruby/emerald gems
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.055, 10, 24), mats.goldOrnament);
  belt.rotation.x = Math.PI * 0.5;
  belt.scale.set(0.82, 1.15, 1);
  belt.position.y = y0 + 1.12;
  g.add(belt);
  const buckle = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), mats.rubyGem);
  buckle.position.set(0.29, y0 + 1.12, 0);
  g.add(buckle);

  // 3. Broad sacred Torso (Krishna Shila dark stone + golden shoulder kavacha/harams)
  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.41, 0.28, 0.72, 20),
    mats.deityStone
  );
  torso.scale.set(0.68, 1, 1.18);
  torso.position.y = y0 + 1.48;
  g.add(torso);

  // Vyuha Lakshmi gold relief pendant on RIGHT chest (world +Z when facing +X East!)
  const lakshmi = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.16), mats.goldOrnament);
  lakshmi.position.set(0.26, y0 + 1.62, 0.22);
  g.add(lakshmi);
  const lGem = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), mats.rubyGem);
  lGem.position.set(0.3, y0 + 1.62, 0.22);
  g.add(lGem);

  // Layered Saligrama / Lakshmi Kasu Malas draped DOWNWARD over the chest (well below the chin!)
  for (let i = 0; i < 4; i++) {
    const drop = 0.24 + i * 0.11;
    const spreadZ = 0.26 + i * 0.05;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.08, y0 + 1.72, -spreadZ),
      new THREE.Vector3(0.24 + i * 0.014, y0 + 1.66 - drop * 0.55, -spreadZ * 0.72),
      new THREE.Vector3(0.28 + i * 0.018, y0 + 1.66 - drop, 0),
      new THREE.Vector3(0.24 + i * 0.014, y0 + 1.66 - drop * 0.55, spreadZ * 0.72),
      new THREE.Vector3(0.08, y0 + 1.72, spreadZ)
    ]);
    const mala = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 24, 0.022 + i * 0.004, 8, false),
      i === 1 ? mats.diamondGem : mats.goldOrnament
    );
    g.add(mala);
  }

  // Broad draped floral garlands (jasmine white, marigold amber, rose crimson, tulasi green)
  // Draped neatly across chest & thighs — keeping face & Namam 100% clear!
  const garlandDefs: Array<[number, number, number, number]> = [
    [0.39, 0.92, 0.048, 0xff8c1a], // marigold
    [0.34, 0.74, 0.042, 0xf7f2e3], // jasmine
    [0.29, 0.58, 0.036, 0xd43131], // rose
    [0.44, 1.12, 0.038, 0x2e6d32]  // tulasi
  ];
  for (const [radZ, dropY, bRad, color] of garlandDefs) {
    const fMat = new THREE.MeshStandardMaterial({ color, roughness: 0.78 });
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.04, y0 + 1.72, -radZ * 0.92),
      new THREE.Vector3(0.28, y0 + 1.48 - dropY * 0.48, -radZ * 0.85),
      new THREE.Vector3(0.36, y0 + 1.48 - dropY, 0),
      new THREE.Vector3(0.28, y0 + 1.48 - dropY * 0.48, radZ * 0.85),
      new THREE.Vector3(0.04, y0 + 1.72, radZ * 0.92)
    ]);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, bRad, 8, false), fMat);
    g.add(tube);
  }

  // 4. Sacred Head with crisp painted pachakarpuram Urdhva Pundra Namam facing EAST (+X!)
  const headGroup = new THREE.Group();
  headGroup.position.set(0.02, y0 + 2.02, 0);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.15, 0.22, 12), mats.deityStone);
  neck.position.set(0, -0.18, 0);
  headGroup.add(neck);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.245, 22, 18), mats.deityStone);
  head.scale.set(0.95, 1.06, 0.96);
  headGroup.add(head);

  // Curved face plate rotated +PI so Three.js sphere UV center points straight +X (East)!
  const faceGeo = new THREE.SphereGeometry(
    0.252,
    28,
    20,
    -Math.PI * 0.34,
    Math.PI * 0.68,
    0.34,
    2.18
  );
  const face = new THREE.Mesh(faceGeo, mats.deityNamamFace);
  face.rotation.y = Math.PI;
  face.scale.set(0.95, 1.06, 0.96);
  headGroup.add(face);

  // Makara Kundalas (ornate hanging golden earrings)
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.022, 8, 14), mats.goldOrnament);
    ear.rotation.y = Math.PI * 0.5;
    ear.position.set(0.02, -0.06, s * 0.255);
    headGroup.add(ear);
    const drop = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), mats.emeraldGem);
    drop.position.set(0.02, -0.14, s * 0.255);
    headGroup.add(drop);
  }

  // Tall ornate Vajra Kiritam (gold & diamond crown seated cleanly on brow)
  const kPts = [
    new THREE.Vector2(0.23, 0.0),
    new THREE.Vector2(0.255, 0.08),
    new THREE.Vector2(0.21, 0.22),
    new THREE.Vector2(0.23, 0.36),
    new THREE.Vector2(0.175, 0.52),
    new THREE.Vector2(0.13, 0.68),
    new THREE.Vector2(0.055, 0.78),
    new THREE.Vector2(0.015, 0.88)
  ];
  const crown = new THREE.Mesh(new THREE.LatheGeometry(kPts, 20), mats.anandaGold);
  crown.position.y = 0.16;
  headGroup.add(crown);
  // Jewel bands studded across Vajra Kiritam
  for (let r = 0; r < 3; r++) {
    const rad = 0.25 - r * 0.032;
    const bandY = 0.23 + r * 0.17;
    for (let j = 0; j < 8; j++) {
      const a = (j / 8) * Math.PI * 2;
      const gMat = j % 3 === 0 ? mats.diamondGem : j % 3 === 1 ? mats.rubyGem : mats.emeraldGem;
      const gem = new THREE.Mesh(new THREE.SphereGeometry(0.026, 7, 7), gMat);
      gem.position.set(Math.cos(a) * rad, bandY, Math.sin(a) * rad);
      headGroup.add(gem);
    }
  }
  g.add(headGroup);

  // 5. FOUR FULLY CONNECTED ARMS (zero floating cylinders or detached attributes!)
  const connectSegment = (p1: THREE.Vector3, p2: THREE.Vector3, r1: number, r2: number, mat: THREE.Material) => {
    const dir = p2.clone().sub(p1);
    const len = dir.length();
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, len, 12), mat);
    cyl.position.copy(p1).addScaledVector(dir, 0.5);
    cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    g.add(cyl);
    const j1 = new THREE.Mesh(new THREE.SphereGeometry(r1 * 1.06, 10, 8), mat);
    j1.position.copy(p1);
    g.add(j1);
    const j2 = new THREE.Mesh(new THREE.SphereGeometry(r2 * 1.06, 10, 8), mat);
    j2.position.copy(p2);
    g.add(j2);
  };

  for (const s of [-1, 1]) {
    // Upper shoulder Nagabharana coiled serpent armlet
    const naga = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.028, 8, 16), mats.goldOrnament);
    naga.rotation.y = Math.PI * 0.5;
    naga.position.set(0.02, y0 + 1.69, s * 0.42);
    g.add(naga);

    const sh = new THREE.Vector3(-0.02, y0 + 1.71, s * 0.36);
    const elbow = new THREE.Vector3(-0.04, y0 + 1.84, s * 0.68);
    const wrist = new THREE.Vector3(0.04, y0 + 2.26, s * 0.75);
    connectSegment(sh, elbow, 0.092, 0.078, mats.deityStone);
    connectSegment(elbow, wrist, 0.078, 0.064, mats.deityStone);

    const bangle = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.022, 8, 14), mats.goldOrnament);
    bangle.rotation.x = Math.PI * 0.5;
    bangle.position.copy(wrist);
    g.add(bangle);
    // Open sculpted palm gripping sacred emblem
    const palm = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), mats.goldOrnament);
    palm.position.set(wrist.x, wrist.y + 0.06, wrist.z);
    g.add(palm);
  }

  // SUDARSHANA CHAKRA (Upper RIGHT hand, +Z when facing +X East — connected directly to wrist!)
  const chakra = new THREE.Group();
  chakra.position.set(0.04, y0 + 2.48, 0.75);
  chakra.rotation.y = Math.PI * 0.5;
  chakra.add(new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.042, 10, 24), mats.goldOrnament));
  chakra.add(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 12), mats.anandaGold));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.42, 0.03), mats.goldOrnament);
    spoke.rotation.z = a;
    chakra.add(spoke);
    const prong = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.11, 6), mats.goldOrnament);
    prong.position.set(Math.cos(a) * 0.29, Math.sin(a) * 0.29, 0);
    prong.rotation.z = a - Math.PI * 0.5;
    chakra.add(prong);
  }
  g.add(chakra);

  // PANCHAJANYA SHANKA (Upper LEFT hand, -Z when facing +X East — connected directly to wrist!)
  const shanka = new THREE.Group();
  shanka.position.set(0.04, y0 + 2.43, -0.75);
  const sBody = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), mats.diamondGem);
  sBody.scale.set(0.95, 1.38, 0.95);
  shanka.add(sBody);
  const sTip = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.26, 12), mats.goldOrnament);
  sTip.position.y = 0.22;
  shanka.add(sTip);
  const sBand = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.025, 8, 16), mats.goldOrnament);
  sBand.rotation.x = Math.PI * 0.5;
  shanka.add(sBand);
  g.add(shanka);

  // Lower RIGHT arm (+Z): VARADA HASTA (continuous from shoulder to open downward palm!)
  connectSegment(
    new THREE.Vector3(0.06, y0 + 1.66, 0.36),
    new THREE.Vector3(0.14, y0 + 1.32, 0.46),
    0.088,
    0.074,
    mats.deityStone
  );
  connectSegment(
    new THREE.Vector3(0.14, y0 + 1.32, 0.46),
    new THREE.Vector3(0.24, y0 + 1.0, 0.42),
    0.074,
    0.062,
    mats.deityStone
  );
  const rPalm = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.21, 0.13), mats.goldOrnament);
  rPalm.position.set(0.26, y0 + 0.9, 0.42);
  rPalm.rotation.z = -0.18;
  g.add(rPalm);

  // Lower LEFT arm (-Z): KATI HASTA (continuous resting gracefully on left hip!)
  connectSegment(
    new THREE.Vector3(0.06, y0 + 1.66, -0.36),
    new THREE.Vector3(0.08, y0 + 1.38, -0.5),
    0.088,
    0.074,
    mats.deityStone
  );
  connectSegment(
    new THREE.Vector3(0.08, y0 + 1.38, -0.5),
    new THREE.Vector3(0.22, y0 + 1.12, -0.34),
    0.074,
    0.062,
    mats.deityStone
  );
  const lHand = new THREE.Mesh(new THREE.SphereGeometry(0.078, 10, 8), mats.goldOrnament);
  lHand.position.set(0.24, y0 + 1.12, -0.31);
  g.add(lHand);

  // 6. Radiant Golden PRABHAVALI / MAKARA TORANA Arch framing the Lord
  const prab = new THREE.Group();
  prab.position.set(-0.22, y0, 0);
  const archPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 28; i++) {
    const t = i / 28;
    const a = t * Math.PI;
    const z = Math.cos(a) * 1.42;
    const y = 0.2 + Math.pow(Math.sin(a), 0.72) * 3.45;
    archPts.push(new THREE.Vector3(0, y, z));
  }
  const archCurve = new THREE.CatmullRomCurve3(archPts);
  const archMain = new THREE.Mesh(
    new THREE.TubeGeometry(archCurve, 40, 0.14, 12, false),
    mats.anandaGold
  );
  prab.add(archMain);
  const archInner = new THREE.Mesh(
    new THREE.TubeGeometry(archCurve, 40, 0.06, 8, false),
    mats.goldOrnament
  );
  archInner.position.x = 0.08;
  prab.add(archInner);

  // Outer flame-ray finials studded along the Prabhavali arch
  for (let i = 1; i < 19; i++) {
    const t = i / 19;
    const pt = archCurve.getPoint(t);
    const dir = pt.clone().sub(new THREE.Vector3(0, 1.4, 0)).normalize();
    const ray = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.24, 6), mats.goldOrnament);
    ray.position.copy(pt).addScaledVector(dir, 0.2);
    ray.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    prab.add(ray);
    if (i % 2 === 0) {
      const gem = new THREE.Mesh(
        new THREE.SphereGeometry(0.04, 7, 7),
        i % 4 === 0 ? mats.rubyGem : mats.emeraldGem
      );
      gem.position.set(pt.x + 0.14, pt.y, pt.z);
      prab.add(gem);
    }
  }
  // Kirtimukha crest at crown
  const kirti = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), mats.goldOrnament);
  kirti.scale.set(0.55, 1.0, 1.25);
  kirti.position.set(0.08, 3.72, 0);
  prab.add(kirti);
  // Subtle warm golden aura backdrop glow disk
  const aura = new THREE.Mesh(
    new THREE.CircleGeometry(1.38, 28),
    new THREE.MeshBasicMaterial({
      color: 0xffa838,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide
    })
  );
  aura.rotation.y = Math.PI * 0.5;
  aura.position.set(-0.18, 2.05, 0);
  prab.add(aura);
  g.add(prab);

  // Twin multi-tier Akhanda Deepam lamps illuminating the Lord's face & jewels!
  for (const s of [-1, 1]) {
    const lamp = buildKuthuvilakku(1.48, mats, flames, true, 0xffb24a, 6.5, 9.5, s * 1.4);
    lamp.position.set(1.25, 0, s * 1.28);
    g.add(lamp);
  }
  // Focused warm sanctuary harathi key light grazing face, Namam, & golden crown
  const faceLight = new THREE.PointLight(0xffd088, 9.0, 7.5, 1.8);
  faceLight.position.set(1.65, 2.55, 0.25);
  g.add(faceLight);

  const rimLight = new THREE.PointLight(0xffa438, 5.2, 6.0, 2);
  rimLight.position.set(-0.35, 3.1, 0);
  g.add(rimLight);

  return g;
}

/**
 * Iconic 3-tiered gold-plated ANANDA NILAYAM VIMANA
 * VERIFIED: square base 27.4 ft (8.35 m), total height 37.8 ft (11.52 m)
 * Directly crowns Garbhagriha (centered at x = -19.75, z = 0, terrace y = 6.0 → apex 17.52 m)
 */
function buildAnandaNilayamVimana(mats: MaterialLibrary): THREE.Group {
  const g = new THREE.Group();
  g.name = 'AnandaNilayamVimana_GoldenTower';
  const base = TEMPLE_METRICS.anandaNilayamBase; // 8.35 m
  const totalH = TEMPLE_METRICS.anandaNilayamHeight; // 11.52 m

  // Molded gilded base plinth over Garbhagriha terrace
  const pl = buildAdhishthanaPlinth(base, 1.05, base, mats.anandaGold);
  g.add(pl);

  // 3 ornate Dravidian Talas (tiers)
  let y = 1.05;
  const tierDefs = [
    { size: base * 0.94, h: totalH * 0.28 },
    { size: base * 0.72, h: totalH * 0.22 },
    { size: base * 0.5, h: totalH * 0.16 }
  ];

  tierDefs.forEach((t, idx) => {
    const core = new THREE.Mesh(
      new THREE.BoxGeometry(t.size, t.h, t.size),
      mats.anandaGold
    );
    core.position.y = y + t.h * 0.5;
    core.castShadow = true;
    core.receiveShadow = true;
    g.add(core);

    // Projecting gilded cornice band (kapota)
    const corn = new THREE.Mesh(
      new THREE.BoxGeometry(t.size + 0.52, t.h * 0.18, t.size + 0.52),
      mats.goldOrnament
    );
    corn.position.y = y + t.h * 0.88;
    corn.castShadow = true;
    g.add(corn);

    // Corner Kuta pavilions grounded solidly atop the projecting cornice ledge
    const ks = t.size * 0.22;
    const kBaseY = y + t.h * 0.92;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const kuta = new THREE.Mesh(
          new THREE.BoxGeometry(ks, t.h * 0.48, ks),
          mats.anandaGold
        );
        kuta.position.set(
          sx * (t.size * 0.5 - ks * 0.42),
          kBaseY + t.h * 0.2,
          sz * (t.size * 0.5 - ks * 0.42)
        );
        g.add(kuta);
        const cap = new THREE.Mesh(
          new THREE.ConeGeometry(ks * 0.72, t.h * 0.3, 4),
          mats.goldOrnament
        );
        cap.rotation.y = Math.PI * 0.25;
        cap.position.set(kuta.position.x, kBaseY + t.h * 0.58, kuta.position.z);
        g.add(cap);
      }
    }

    // Central Shala projections & deity relief niches on all 4 cardinal faces (~64 relief figures overall!)
    const niches = idx === 0 ? 5 : idx === 1 ? 3 : 3;
    for (let f = 0; f < 4; f++) {
      const faceGroup = new THREE.Group();
      faceGroup.rotation.y = (f * Math.PI) / 2;
      for (let i = 0; i < niches; i++) {
        const frac = i / (niches - 1) - 0.5;
        const nz = frac * (t.size * 0.66);
        const isCenter = Math.abs(frac) < 0.01;
        const nFrame = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, t.h * (isCenter ? 0.82 : 0.62), t.size * (isCenter ? 0.26 : 0.14)),
          mats.goldOrnament
        );
        nFrame.position.set(t.size * 0.5 + 0.12, y + t.h * 0.42, nz);
        faceGroup.add(nFrame);

        // Sculptural gilded deity relief silhouette (Vimana Venkateswara highlighted on tier 2 East/NE!)
        const isVimanaVenk = idx === 1 && isCenter && f === 0;
        const deity = new THREE.Mesh(
          new THREE.CylinderGeometry(isVimanaVenk ? 0.15 : 0.09, 0.14, t.h * 0.48, 8),
          isVimanaVenk ? mats.rubyGem : mats.copperDark
        );
        deity.position.set(t.size * 0.5 + 0.28, y + t.h * 0.36, nz);
        faceGroup.add(deity);
        const dHead = new THREE.Mesh(
          new THREE.SphereGeometry(isVimanaVenk ? 0.14 : 0.09, 8, 8),
          mats.goldOrnament
        );
        dHead.position.set(t.size * 0.5 + 0.28, y + t.h * 0.65, nz);
        faceGroup.add(dHead);
      }
      g.add(faceGroup);
    }

    y += t.h;
  });

  // Griva necking with 4 corner gilded Garudas/Simhas (Lions)
  const grivaW = base * 0.38;
  const grivaH = totalH * 0.095;
  const griva = new THREE.Mesh(new THREE.BoxGeometry(grivaW, grivaH, grivaW), mats.anandaGold);
  griva.position.y = y + grivaH * 0.5;
  g.add(griva);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lion = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), mats.goldOrnament);
      lion.scale.set(0.85, 1.15, 0.85);
      lion.position.set(sx * (grivaW * 0.56), y + grivaH * 0.35, sz * (grivaW * 0.56));
      g.add(lion);
    }
  }
  y += grivaH;

  // Bulbous fluted golden Shikhara dome + lotus petal collar
  const shikharaH = totalH * 0.175;
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(base * 0.27, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.64),
    mats.anandaGold
  );
  dome.scale.set(1, 0.92, 1);
  dome.position.y = y + shikharaH * 0.18;
  dome.castShadow = true;
  g.add(dome);
  // Subtle square corner Maha-Nasika golden dormer arches on Shikhara
  for (let f = 0; f < 4; f++) {
    const kudu = new THREE.Mesh(
      new THREE.TorusGeometry(base * 0.09, 0.11, 8, 16, Math.PI),
      mats.goldOrnament
    );
    const a = (f * Math.PI) / 2;
    kudu.rotation.y = a + Math.PI * 0.5;
    kudu.position.set(Math.cos(a) * base * 0.24, y + shikharaH * 0.28, Math.sin(a) * base * 0.24);
    g.add(kudu);
  }
  // Radiant crowning Golden Kalasam finial
  const kal = buildKalasam(1.55, mats.goldOrnament);
  kal.position.y = y + shikharaH * 0.98;
  g.add(kal);

  return g;
}

/**
 * Helper for an inner doorway partition wall (East-West axis) with carved portal frame
 */
function buildInnerPortalWall(
  x: number,
  totalZ: number,
  wallH: number,
  thick: number,
  doorW: number,
  doorH: number,
  wallMat: THREE.Material,
  frameMat: THREE.Material,
  thresholdGold = false
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, 0, 0);
  const sideW = (totalZ - doorW) * 0.5;
  for (const s of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(thick, wallH, sideW), wallMat);
    p.position.set(0, wallH * 0.5, s * (doorW * 0.5 + sideW * 0.5));
    p.castShadow = true;
    p.receiveShadow = true;
    g.add(p);

    // Door jamb moulding
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.22, doorH + 0.2, 0.26), frameMat);
    jamb.position.set(0, (doorH + 0.2) * 0.5, s * (doorW * 0.5 + 0.1));
    g.add(jamb);
  }
  const top = new THREE.Mesh(
    new THREE.BoxGeometry(thick, wallH - doorH, doorW + 0.04),
    wallMat
  );
  top.position.set(0, doorH + (wallH - doorH) * 0.5, 0);
  g.add(top);

  const lintel = new THREE.Mesh(
    new THREE.BoxGeometry(thick + 0.26, 0.34, doorW + 0.6),
    frameMat
  );
  lintel.position.set(0, doorH + 0.12, 0);
  g.add(lintel);

  if (thresholdGold) {
    // Raised revered Kulasekhara Padi stone & brass/gold threshold step!
    const step = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.18, doorW + 0.4),
      frameMat
    );
    step.position.set(0, 0.09, 0);
    g.add(step);
  }

  return g;
}

export function buildCoreSanctumSequence(
  mats: MaterialLibrary,
  flames: AnimatedFlame[]
): SanctumBuildResult {
  const group = new THREE.Group();
  group.name = 'CoreSanctumAndSevenDoors';
  const doorPositions: SanctumBuildResult['doorPositions'] = [];
  const incenseGroup = new THREE.Group();

  // =========================================================================
  // 1. TIRUMAMANI MANDAPAM (Mahamani / Ghanta Mandapam, x = +3.5..+15.0, z = -9.5..+9.5)
  // =========================================================================
  const tmFloor = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.08, 19.2), mats.graniteFloorInner);
  tmFloor.position.set(9.25, 0.04, 0);
  tmFloor.receiveShadow = true;
  group.add(tmFloor);

  const tmRoof = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.68, 19.4), mats.graniteWall);
  tmRoof.position.set(9.25, 5.45, 0);
  tmRoof.castShadow = true;
  tmRoof.receiveShadow = true;
  group.add(tmRoof);

  // Corner cornice trim & exterior gold frieze over Bangaru Vakili hall
  const tmCorn = new THREE.Mesh(new THREE.BoxGeometry(12.4, 0.25, 20.0), mats.gopuramIvory);
  tmCorn.position.set(9.25, 5.08, 0);
  group.add(tmCorn);

  // Carved North & South side enclosure walls of Tirumamani (with open East entrance portal)
  for (const s of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(11.5, 5.1, 0.72), mats.graniteWall);
    wall.position.set(9.25, 2.55, s * 9.3);
    wall.castShadow = true;
    wall.receiveShadow = true;
    group.add(wall);
  }
  // Open pillared East facade of Tirumamani
  for (let pz = -7.6; pz <= 7.6; pz += 3.8) {
    if (Math.abs(pz) < 1.2) continue; // Keep central Darshan lane open!
    const pil = buildDravidianPillar(5.05, 0.28, mats.graniteDark, 'yali');
    pil.position.set(14.8, 0.08, pz);
    group.add(pil);
  }
  // Interior carved granite colonnade flanking the central Darshan sightline
  for (const px of [6.8, 10.6]) {
    for (const pz of [-5.8, -3.2, 3.2, 5.8]) {
      const pil = buildDravidianPillar(5.05, 0.26, mats.graniteDark);
      pil.position.set(px, 0.08, pz);
      group.add(pil);
    }
  }
  // Hanging large brass temple bells (Ghanta)
  for (const [bx, bz, bs] of [
    [11.8, -2.5, 0.95],
    [11.8, 2.5, 0.95],
    [7.2, -2.6, 0.72],
    [7.2, 2.6, 0.72]
  ]) {
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.35, 6), mats.brass);
    chain.position.set(bx, 4.45, bz);
    group.add(chain);
    const bell = buildTempleBell(bs, mats);
    bell.position.set(bx, 3.22, bz);
    group.add(bell);
  }
  // Warm hanging oil lamps in Tirumamani Mandapam
  for (const [lx, lz] of [
    [12.2, -2.1],
    [12.2, 2.1],
    [6.6, -2.0],
    [6.6, 2.0]
  ]) {
    const hl = buildHangingLamp(1.5, mats, flames, true, 3.4, 11, lx + lz);
    hl.position.set(lx, 5.1, lz);
    group.add(hl);
  }

  // Garuda Shrine (Garudalwar Mandir — ~6 ft standing bronze Garuda facing West opposite Bangaru Vakili!)
  // Positioned slightly offset to +Z = 1.9 m? No, keep Garuda centered on a slightly low pedestal at x = 13.8 m OR north of axial camera path so devotees/camera clearly see BOTH Garuda and straight through Bangaru Vakili!
  // Placing Garuda in a delicate open brass canopy at x = 12.6, z = 2.05? Wait: document says "opposite Bangaru Vakili" — let's put him at x = 13.4, z = 0 facing West (-X) and place camera stop inside at x = 14.8, z = 2.8 looking past Garuda, AND stop-door3 at x = 8.4 straight down z = 0!
  const garuda = buildGarudaStatue(mats);
  garuda.position.set(13.2, 0.08, 0);
  group.add(garuda);

  // Srivari Hundi (iconic white-linen-cloth draped Koppari vessel along NE exit bay)
  const hundi = new THREE.Group();
  hundi.name = 'SrivariHundi_Koppari';
  hundi.position.set(9.4, 0.08, -5.0);
  const hBase = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.72, 1.55, 20), mats.hundiCloth);
  hBase.position.y = 0.775;
  hundi.add(hBase);
  const hRope = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.045, 8, 20), mats.teakWood);
  hRope.rotation.x = Math.PI * 0.5;
  hRope.position.y = 1.32;
  hundi.add(hRope);
  const hRim = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.055, 8, 20), mats.brass);
  hRim.rotation.x = Math.PI * 0.5;
  hRim.position.y = 1.56;
  hundi.add(hRim);
  const hMouth = new THREE.Mesh(new THREE.CircleGeometry(0.52, 20), mats.darkWood);
  hMouth.rotation.x = -Math.PI * 0.5;
  hMouth.position.y = 1.565;
  hundi.add(hMouth);
  // Steel queue rail protecting Hundi
  for (const rz of [-0.95, 0.95]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.035, 1.0, 8), mats.steelRail);
    post.position.set(0.95, 0.5, rz);
    hundi.add(post);
  }
  const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.9, 8), mats.steelRail);
  rail.rotation.x = Math.PI * 0.5;
  rail.position.set(0.95, 0.96, 0);
  hundi.add(rail);
  group.add(hundi);

  // =========================================================================
  // 2. DOOR 3 — BANGARU VAKILI (Golden Doorway, x = +3.5, z = 0)
  // =========================================================================
  const bvWall = buildInnerPortalWall(
    TEMPLE_METRICS.bangaruVakiliX,
    19.2,
    5.4,
    0.92,
    2.55,
    3.85,
    mats.graniteDark,
    mats.anandaGold,
    true
  );
  bvWall.name = 'Door3_BangaruVakili';
  group.add(bvWall);

  // Gilded facade surround wall flanking Bangaru Vakili opening (flush, zero vertical light slits)
  const bvGoldPlate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.9, 5.8), mats.anandaGold);
  bvGoldPlate.position.set(TEMPLE_METRICS.bangaruVakiliX + 0.44, 2.45, -4.18);
  group.add(bvGoldPlate);
  const bvGoldPlate2 = bvGoldPlate.clone();
  bvGoldPlate2.position.z = 4.18;
  group.add(bvGoldPlate2);

  // Heavy embossed Gold Dashavatara double doors (swung open inward so warm inner glow greets devotees!)
  for (const s of [-1, 1]) {
    const piv = new THREE.Group();
    piv.position.set(TEMPLE_METRICS.bangaruVakiliX - 0.15, 0.08, s * 1.24);
    piv.rotation.y = s * -1.18;
    const leaf = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 3.68, 1.2),
      mats.goldBangaruDoor
    );
    leaf.position.set(0, 1.84, s * -0.6);
    piv.add(leaf);
    group.add(piv);
  }

  // Kirtimukha golden crest arch & floral Torana over Bangaru Vakili
  const bvKirti = new THREE.Mesh(
    new THREE.TorusGeometry(1.42, 0.16, 10, 24, Math.PI),
    mats.goldOrnament
  );
  bvKirti.rotation.y = Math.PI * 0.5;
  bvKirti.position.set(TEMPLE_METRICS.bangaruVakiliX + 0.54, 3.72, 0);
  group.add(bvKirti);
  group.add(
    buildFloralTorana(
      new THREE.Vector3(TEMPLE_METRICS.bangaruVakiliX + 0.68, 3.9, -1.55),
      new THREE.Vector3(TEMPLE_METRICS.bangaruVakiliX + 0.68, 3.9, 1.55),
      0.34,
      14
    )
  );

  // Towering ~10 ft Panchaloha Guardians JAYA & VIJAYA behind wooden/brass grilles!
  const jaya = buildDvarapalaka(-1, mats);
  jaya.position.set(TEMPLE_METRICS.bangaruVakiliX + 0.95, 0.08, -2.18);
  group.add(jaya);
  const vijaya = buildDvarapalaka(1, mats);
  vijaya.position.set(TEMPLE_METRICS.bangaruVakiliX + 0.95, 0.08, 2.18);
  group.add(vijaya);

  doorPositions.push({
    door: 3,
    label: '3. Bangaru Vakili (Gold)',
    pos: new THREE.Vector3(TEMPLE_METRICS.bangaruVakiliX + 1.0, 4.35, 0),
    interpretive: false
  });

  // =========================================================================
  // 3. INNER ENCLOSURE SHELL — SNAPANA, RAMULAVARI MEDA, SAYANA, GARBHAGRIHA
  // =========================================================================
  const addChamberBox = (
    xMin: number,
    xMax: number,
    halfZ: number,
    height: number,
    roofY: number,
    wallMat: THREE.Material
  ) => {
    const cx = (xMin + xMax) * 0.5;
    const lx = xMax - xMin + 0.9; // overlap adjacent portal walls cleanly to prevent sky slits!
    const f = new THREE.Mesh(new THREE.BoxGeometry(lx, 0.14, halfZ * 2 + 1.2), mats.graniteFloorInner);
    f.position.set(cx, 0.06, 0);
    f.receiveShadow = true;
    group.add(f);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(lx + 0.6, 1.05, halfZ * 2 + 2.4), wallMat);
    roof.position.set(cx, roofY - 0.1, 0);
    roof.castShadow = true;
    roof.receiveShadow = true;
    group.add(roof);
    for (const s of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.BoxGeometry(lx, height + 0.4, 1.05), wallMat);
      w.position.set(cx, (height + 0.4) * 0.5, s * (halfZ + 0.42));
      w.castShadow = true;
      w.receiveShadow = true;
      group.add(w);
    }
  };

  // --- DOOR 4: SNAPANA MANDAPAM (x = -4.0..+3.5, z = -5.5..+5.5, interpretive) ---
  addChamberBox(-4.0, 3.5, 5.5, 5.2, 5.4, mats.graniteDark);
  // 4 iconic central carved granite pillars
  for (const px of [-2.1, 1.4]) {
    for (const pz of [-2.55, 2.55]) {
      const p = buildDravidianPillar(4.95, 0.3, mats.graniteDark, 'yali', mats.brass);
      p.position.set(px, 0.12, pz);
      group.add(p);
    }
  }
  // Bronze abhishekam urn & recessed channel hint
  const urn = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.48, 12), mats.brass);
  urn.position.set(-0.3, 0.36, -3.9);
  group.add(urn);
  const sLampL = buildHangingLamp(1.55, mats, flames, true, 4.2, 9.5, 0.5);
  sLampL.position.set(-0.3, 4.98, -1.7);
  group.add(sLampL);
  const sLampR = buildHangingLamp(1.55, mats, flames, true, 4.2, 9.5, 2.7);
  sLampR.position.set(-0.3, 4.98, 1.7);
  group.add(sLampR);
  doorPositions.push({
    door: 4,
    label: '4. Snapana Threshold (Interpretive)',
    pos: new THREE.Vector3(2.4, 3.5, 0),
    interpretive: true
  });

  // --- DOOR 5: RAMULAVARI MEDA (x = -9.5..-4.0, z = -4.2..+4.2, interpretive) ---
  group.add(
    buildInnerPortalWall(-4.0, 11.4, 5.2, 0.72, 2.25, 3.3, mats.graniteDark, mats.brass)
  );
  addChamberBox(-9.5, -4.0, 4.2, 4.9, 5.1, mats.graniteDark);
  // Twin raised stone platforms (meda) flanking narrow passage
  for (const s of [-1, 1]) {
    const meda = buildAdhishthanaPlinth(5.0, 0.75, 2.05, mats.graniteWall);
    meda.position.set(-6.75, 0.12, s * 3.05);
    group.add(meda);
    // Recessed bronze devotional silhouettes honoring Rama entourage
    for (const dx of [-1.2, 0.2, 1.3]) {
      const fig = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.72, 10), mats.panchaloha);
      fig.position.set(-6.75 + dx, 1.23, s * 3.35);
      group.add(fig);
      const fh = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), mats.goldOrnament);
      fh.position.set(-6.75 + dx, 1.66, s * 3.35);
      group.add(fh);
    }
  }
  const rmLamp = buildHangingLamp(1.5, mats, flames, true, 3.8, 8.5, 1.7);
  rmLamp.position.set(-6.75, 4.68, 0);
  group.add(rmLamp);
  doorPositions.push({
    door: 5,
    label: '5. Ramulavari Meda (Interpretive)',
    pos: new THREE.Vector3(-4.0, 3.25, 0),
    interpretive: true
  });

  // --- DOOR 6: SAYANA MANDAPAM / ARDHA MANDAPAM (x = -15.5..-9.5, z = -4.8..+4.8, interpretive) ---
  group.add(
    buildInnerPortalWall(-9.5, 9.6, 5.0, 0.72, 2.15, 3.2, mats.graniteDark, mats.brass)
  );
  addChamberBox(-15.5, -9.5, 4.8, 5.0, 5.2, mats.graniteDark);

  // Iconic gold-plated EKANTA SEVA swinging cot suspended on gilded chains (gently animated!)
  const ekantaCotPivot = new THREE.Group();
  ekantaCotPivot.position.set(-12.5, 4.75, -2.55);
  for (const cx of [-0.95, 0.95]) {
    for (const cz of [-0.36, 0.36]) {
      const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 3.05, 6), mats.goldOrnament);
      chain.position.set(cx, -1.525, cz);
      ekantaCotPivot.add(chain);
    }
  }
  const cotBase = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.16, 0.92), mats.anandaGold);
  cotBase.position.y = -3.05;
  ekantaCotPivot.add(cotBase);
  const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.18, 0.78), mats.deitySilkCrimson);
  mattress.position.y = -2.88;
  ekantaCotPivot.add(mattress);
  const pillow = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.72, 10), mats.deitySilkGold);
  pillow.rotation.x = Math.PI * 0.5;
  pillow.position.set(-0.78, -2.74, 0);
  ekantaCotPivot.add(pillow);
  group.add(ekantaCotPivot);

  const syLamp = buildHangingLamp(1.5, mats, flames, true, 4.4, 9.0, 3.1);
  syLamp.position.set(-12.5, 4.78, 1.3);
  group.add(syLamp);
  doorPositions.push({
    door: 6,
    label: '6. Sayana Mandapam (Interpretive)',
    pos: new THREE.Vector3(-9.5, 3.15, 0),
    interpretive: true
  });

  // --- DOOR 7: KULASEKHARA PADI (Sanctum Threshold, x = -15.5, z = 0) ---
  group.add(
    buildInnerPortalWall(-15.5, 10.4, 5.4, 0.95, 1.98, 3.02, mats.graniteDark, mats.anandaGold, true)
  );
  // Twin revered Kuthuvilakku lamps flanking Kulasekhara Padi
  for (const s of [-1, 1]) {
    const kl = buildKuthuvilakku(1.22, mats, flames, true, 0xffb348, 3.8, 7.5, s * 2.2);
    kl.position.set(-14.75, 0.12, s * 1.48);
    group.add(kl);
  }
  doorPositions.push({
    door: 7,
    label: '7. Kulasekhara Padi (Threshold)',
    pos: new THREE.Vector3(-15.1, 3.05, 0),
    interpretive: true
  });

  // =========================================================================
  // 4. GARBHAGRIHA (Inner Sanctum — outer square 8.35 m = 27.4 ft matching Ananda Nilayam!)
  // =========================================================================
  const gHalfZ = TEMPLE_METRICS.garbhagrihaHalfZ; // 4.25 m
  const gWestX = TEMPLE_METRICS.garbhagrihaWestX; // -24.0 m
  const gEastX = TEMPLE_METRICS.sayanaWestX;      // -15.5 m
  const gCx = (gWestX + gEastX) * 0.5;            // -19.75 m
  const gLenX = gEastX - gWestX;                  // 8.5 m

  // Thick dark Krishna Shila stone walls + heavy roof slab supporting Ananda Nilayam at y = 6.0 m
  const gFloor = new THREE.Mesh(
    new THREE.BoxGeometry(gLenX + 0.6, 0.16, gHalfZ * 2 + 1.0),
    mats.graniteFloorInner
  );
  gFloor.position.set(gCx, 0.08, 0);
  gFloor.receiveShadow = true;
  group.add(gFloor);

  const gRoof = new THREE.Mesh(
    new THREE.BoxGeometry(gLenX + 0.8, 1.15, gHalfZ * 2 + 1.0),
    mats.graniteDark
  );
  gRoof.position.set(gCx, 5.45, 0);
  gRoof.castShadow = true;
  gRoof.receiveShadow = true;
  group.add(gRoof);

  // West back sanctum wall & N/S side sanctum walls
  const gBack = new THREE.Mesh(new THREE.BoxGeometry(1.15, 5.6, gHalfZ * 2 + 1.0), mats.graniteDark);
  gBack.position.set(gWestX - 0.3, 2.8, 0);
  gBack.castShadow = true;
  group.add(gBack);
  for (const s of [-1, 1]) {
    const sw = new THREE.Mesh(new THREE.BoxGeometry(gLenX + 0.6, 5.6, 1.15), mats.graniteDark);
    sw.position.set(gCx, 2.8, s * (gHalfZ + 0.35));
    sw.castShadow = true;
    group.add(sw);
  }

  // Exterior gilded frieze wrapping the Garbhagriha outer wall (visible from Vimana Pradakshinam!)
  const extBase = buildAdhishthanaPlinth(gLenX + 1.4, 1.1, gHalfZ * 2 + 1.8, mats.graniteWall);
  extBase.position.set(gCx, 0, 0);
  group.add(extBase);
  const extParapet = new THREE.Mesh(
    new THREE.BoxGeometry(gLenX + 1.4, 0.52, gHalfZ * 2 + 1.8),
    mats.anandaGold
  );
  extParapet.position.set(gCx, 5.88, 0);
  group.add(extParapet);

  // === SRI VENKATESWARA SWAMY (INTERPRETIVE SACRED VISUALIZATION) ===
  const deity = buildSriVenkateswaraSwamy(mats, flames);
  deity.position.set(-21.2, 0.16, 0);
  group.add(deity);

  // Subtle drifting incense / camphor wisps kept softly behind the twin lamps (no bokeh clutter)
  const wispMat = new THREE.MeshBasicMaterial({
    color: 0xffebd0,
    transparent: true,
    opacity: 0.025,
    depthWrite: false
  });
  for (let i = 0; i < 8; i++) {
    const wisp = new THREE.Mesh(new THREE.SphereGeometry(0.11 + (i % 2) * 0.04, 8, 6), wispMat);
    wisp.position.set(
      -20.3 + ((i % 2) - 0.5) * 0.45,
      1.3 + (i / 8) * 2.2,
      (i % 2 === 0 ? -1 : 1) * (1.2 + Math.sin(i * 1.4) * 0.2)
    );
    wisp.userData = { baseY: wisp.position.y, phase: i * 0.72 };
    incenseGroup.add(wisp);
  }
  group.add(incenseGroup);

  // =========================================================================
  // 5. ANANDA NILAYAM VIMANA (VERIFIED: 27.4 ft base, 37.8 ft height, 3 gold tiers!)
  // =========================================================================
  const vimana = buildAnandaNilayamVimana(mats);
  vimana.position.set(
    TEMPLE_METRICS.anandaNilayamCenterX,
    TEMPLE_METRICS.anandaNilayamTerraceY,
    0
  );
  group.add(vimana);

  return { group, ekantaCotPivot, doorPositions, incenseGroup };
}

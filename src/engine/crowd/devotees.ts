export interface QueueWalker {
  root: THREE.Group;
  leftLeg: THREE.Mesh;
  rightLeg: THREE.Mesh;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  headGroup: THREE.Group;
  path: THREE.CatmullRomCurve3;
  u: number;
  speed: number;
  phase: number;
  role: 'devotee' | 'elderly' | 'child' | 'priest' | 'security';
  stopsForDarshan?: boolean;
}

import * as THREE from 'three';

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SAREE_COLORS = [
  0x8c1d32, // Kanjeevaram maroon
  0x1b5c4f, // Emerald teal
  0xd49b24, // Turmeric gold
  0x1c4587, // Peacock royal blue
  0x9e1f63, // Rani magenta
  0xc84b26, // Temple rust orange
  0x5f2d6d, // Royal plum
  0xb86e7d, // Lotus rose
  0x366942, // Leaf green
  0xd9b37c, // Sandal cream
  0x7a2b2b, // Deep sindoor
  0x2c6e8a  // Cerulean
];

const SHIRT_COLORS = [
  0xf2ede0, 0xded4bf, 0xc3d5e6, 0xe8c99b, 0xb8ccb5, 0x7d8ea3, 0xe6e0d4, 0xcfa57a, 0xd9a77e, 0x6e857a
];

const SKIN_TONES = [0x8b5e3c, 0x784f30, 0x9c6e4b, 0x664126, 0xab7c57, 0x70482b];

export interface CrowdSystem {
  group: THREE.Group;
  update: (elapsed: number, dt: number) => void;
  setVisible: (v: boolean) => void;
  dispose: () => void;
}

export function buildDevoteeQueueSystem(): CrowdSystem {
  const group = new THREE.Group();
  group.name = 'DevoteeQueueSystem';
  const rng = mulberry32(2026);
  const walkers: QueueWalker[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const matCache = new Map<string, THREE.MeshStandardMaterial>();

  const getMat = (color: number, roughness = 0.85) => {
    const key = `${color}_${roughness}`;
    let m = matCache.get(key);
    if (!m) {
      m = new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.04 });
      matCache.set(key, m);
    }
    return m;
  };

  // Shared human part geometries for smooth 60 fps performance across ~160 unique devotees
  const headGeo = new THREE.SphereGeometry(0.11, 10, 8);
  const bunGeo = new THREE.SphereGeometry(0.065, 8, 6);
  const torsoGeo = new THREE.CylinderGeometry(0.155, 0.135, 0.44, 10);
  const skirtGeo = new THREE.CylinderGeometry(0.145, 0.225, 0.82, 12);
  const dhotiGeo = new THREE.CylinderGeometry(0.145, 0.175, 0.72, 10);
  const legGeo = new THREE.CylinderGeometry(0.052, 0.046, 0.72, 7);
  const armGeo = new THREE.CylinderGeometry(0.04, 0.036, 0.5, 7);
  const stickGeo = new THREE.CylinderGeometry(0.014, 0.018, 0.88, 6);
  const garlandGeo = new THREE.TorusGeometry(0.068, 0.018, 6, 12);
  geometries.push(headGeo, bunGeo, torsoGeo, skirtGeo, dhotiGeo, legGeo, armGeo, stickGeo, garlandGeo);

  const createHuman = (
    role: QueueWalker['role'],
    path: THREE.CatmullRomCurve3,
    uStart: number,
    speed: number,
    lateralOffset: number,
    stopsForDarshan: boolean
  ): QueueWalker => {
    const root = new THREE.Group();
    const isFemale = role === 'devotee' ? rng() > 0.46 : role === 'child' ? rng() > 0.5 : role === 'elderly' ? rng() > 0.5 : false;

    const scaleBase =
      role === 'child'
        ? 0.56 + rng() * 0.14
        : role === 'elderly'
          ? 0.88 + rng() * 0.08
          : isFemale
            ? 0.9 + rng() * 0.08
            : 0.96 + rng() * 0.1;

    const skinMat = getMat(SKIN_TONES[Math.floor(rng() * SKIN_TONES.length)], 0.72);
    const hairMat = getMat(role === 'elderly' ? 0xbcbab5 : 0x1e1714, 0.88);
    const goldZari = getMat(0xdca83b, 0.45);

    let topColor = SHIRT_COLORS[Math.floor(rng() * SHIRT_COLORS.length)];
    let botColor = 0xf2ede0;
    let wearingSaree = false;
    let wearingDhoti = false;

    if (role === 'priest') {
      topColor = SKIN_TONES[2];
      botColor = 0xf6f0e2;
      wearingDhoti = true;
    } else if (role === 'security') {
      topColor = rng() > 0.4 ? 0x9b8658 : 0x354a66; // Khaki / navy vigilance uniform
      botColor = rng() > 0.4 ? 0x6e5f40 : 0x263447;
    } else if (isFemale) {
      wearingSaree = true;
      topColor = SAREE_COLORS[Math.floor(rng() * SAREE_COLORS.length)];
      botColor = topColor;
    } else {
      wearingDhoti = rng() > 0.42;
      botColor = wearingDhoti ? 0xf5efe0 : 0x3d434f;
      if (role === 'devotee' && rng() < 0.22) {
        topColor = 0xd98a32; // saffron kurta / devotional vest
      }
    }

    const topMat = getMat(topColor, 0.82);
    const botMat = getMat(botColor, 0.86);

    // Legs (visible for pants/children/walk motion)
    const leftLeg = new THREE.Mesh(legGeo, wearingSaree || wearingDhoti ? botMat : botMat);
    leftLeg.position.set(-0.075, 0.36, 0);
    leftLeg.castShadow = true;
    root.add(leftLeg);

    const rightLeg = new THREE.Mesh(legGeo, wearingSaree || wearingDhoti ? botMat : botMat);
    rightLeg.position.set(0.075, 0.36, 0);
    rightLeg.castShadow = true;
    root.add(rightLeg);

    // Lower garment drape (pleated saree / white pancha dhoti)
    if (wearingSaree) {
      const sk = new THREE.Mesh(skirtGeo, botMat);
      sk.position.y = 0.46;
      sk.castShadow = true;
      root.add(sk);
      // Zari temple border trim at saree hem
      const border = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.015, 6, 14), goldZari);
      border.rotation.x = Math.PI * 0.5;
      border.position.y = 0.09;
      root.add(border);
    } else if (wearingDhoti) {
      const dh = new THREE.Mesh(dhotiGeo, botMat);
      dh.position.y = 0.5;
      dh.castShadow = true;
      root.add(dh);
      if (role === 'priest') {
        // Sacred crimson-gold border on Archaka pancha
        const pb = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.018, 6, 12), getMat(0xa62e26));
        pb.rotation.x = Math.PI * 0.5;
        pb.position.y = 0.16;
        root.add(pb);
      }
    }

    // Torso
    const torso = new THREE.Mesh(torsoGeo, role === 'priest' ? skinMat : topMat);
    torso.position.y = 1.04;
    if (role === 'elderly') torso.rotation.x = 0.11; // gentle stooped posture
    torso.castShadow = true;
    root.add(torso);

    // Angavastram shawl / Saree pallu diagonal drape
    if (wearingSaree) {
      const pallu = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.46, 0.3), goldZari);
      pallu.position.set(0.06, 1.08, 0);
      pallu.rotation.z = -0.5;
      root.add(pallu);
    } else if (role === 'priest') {
      // Sacred Yagnopavitam white thread
      const thread = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.009, 6, 14), getMat(0xf5efe0));
      thread.position.set(0, 1.08, 0);
      thread.rotation.y = Math.PI * 0.5;
      thread.rotation.z = 0.55;
      root.add(thread);
    } else if (wearingDhoti && rng() > 0.35) {
      const shawl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.12), getMat(0xf5e9c8));
      shawl.position.set(0, 1.24, 0.04);
      root.add(shawl);
    }

    // Head + hair / bun + jasmine gajra / iconic Tirumala tonsured look for some male devotees
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.4, role === 'elderly' ? 0.04 : 0);
    const head = new THREE.Mesh(headGeo, skinMat);
    head.castShadow = true;
    headGroup.add(head);

    const isTonsured = !isFemale && role === 'devotee' && rng() < 0.24;
    if (!isTonsured) {
      const hair = new THREE.Mesh(headGeo, hairMat);
      hair.scale.set(1.04, 0.72, 1.04);
      hair.position.set(0, 0.04, -0.02);
      headGroup.add(hair);
    }
    if (isFemale) {
      const bun = new THREE.Mesh(bunGeo, hairMat);
      bun.position.set(0, -0.01, -0.11);
      headGroup.add(bun);
      if (rng() > 0.25) {
        const gajra = new THREE.Mesh(garlandGeo, getMat(0xfaf6ec));
        gajra.position.set(0, -0.01, -0.1);
        gajra.rotation.x = 0.35;
        headGroup.add(gajra);
      }
    }
    root.add(headGroup);

    // Articulated arms (capable of walking swing OR raising into Anjali namaskaram!)
    const makeArm = (side: -1 | 1) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.19, 1.22, 0);
      const sleeve = new THREE.Mesh(armGeo, role === 'priest' || role === 'devotee' && rng() < 0.1 ? skinMat : topMat);
      sleeve.scale.set(1, 0.55, 1);
      sleeve.position.y = -0.13;
      pivot.add(sleeve);
      const fore = new THREE.Mesh(armGeo, skinMat);
      fore.scale.set(0.85, 0.55, 0.85);
      fore.position.y = -0.34;
      pivot.add(fore);
      if (role === 'elderly' && side === 1) {
        const stick = new THREE.Mesh(stickGeo, getMat(0x5c3c24));
        stick.position.set(0.02, -0.58, 0.08);
        pivot.add(stick);
      }
      root.add(pivot);
      return pivot;
    };
    const leftArm = makeArm(-1);
    const rightArm = makeArm(1);

    root.scale.setScalar(scaleBase);
    root.userData.lateralOffset = lateralOffset;
    group.add(root);

    return {
      root,
      leftLeg,
      rightLeg,
      leftArm,
      rightArm,
      headGroup,
      path,
      u: uStart,
      speed,
      phase: rng() * Math.PI * 2,
      role,
      stopsForDarshan
    };
  };

  // 1. PRIMARY DARSHAN QUEUE SPLINE:
  // Vaikuntam approach -> Mahadwaram -> Sampangi axis (skirting Balipeetham & Dwajasthambham!) ->
  // Vendi Vakili -> Vimana Pradakshinam -> Tirumamani Mandapam (Garuda & Bangaru Vakili viewing) ->
  // Hundi exit lane -> north out
  const mainQueuePath = new THREE.CatmullRomCurve3([
    new THREE.Vector3(106, 0, -12.5),
    new THREE.Vector3(84, 0, -12.5),
    new THREE.Vector3(73, 0, -4.5),
    new THREE.Vector3(68, 0, 0),
    new THREE.Vector3(56, 0, 0),
    new THREE.Vector3(42, 0, 0),
    new THREE.Vector3(35.5, 0, 2.8),
    new THREE.Vector3(28.0, 0, 2.9),
    new THREE.Vector3(24.0, 0, 0.9),
    new THREE.Vector3(19.0, 0, 0.9),
    new THREE.Vector3(14.5, 0, 2.2),
    new THREE.Vector3(9.5, 0, 1.5),
    new THREE.Vector3(6.2, 0, 0.4),   // Closest queue viewing toward Bangaru Vakili & sanctum!
    new THREE.Vector3(6.4, 0, -1.8),
    new THREE.Vector3(8.5, 0, -4.0),  // Pass Srivari Hundi
    new THREE.Vector3(13.0, 0, -6.5),
    new THREE.Vector3(18.5, 0, -5.5),
    new THREE.Vector3(23.5, 0, -2.5),
    new THREE.Vector3(33.0, 0, -5.5),
    new THREE.Vector3(52.0, 0, -3.6),
    new THREE.Vector3(70.0, 0, -1.8)
  ]);

  // Populate organized main Darshan queue with natural family clusters, elderly, & children
  const qCount = 104;
  for (let i = 0; i < qCount; i++) {
    const uBase = i / qCount;
    const isChild = i % 9 === 4;
    const isElderly = i % 11 === 7;
    const role: QueueWalker['role'] = isChild ? 'child' : isElderly ? 'elderly' : 'devotee';
    // Natural twin-file line offset inside railings
    const lat = (i % 2 === 0 ? -0.45 : 0.45) + (rng() - 0.5) * 0.24;
    walkers.push(createHuman(role, mainQueuePath, uBase, 0.0085, lat, true));
  }

  // 2. VIMANA PRADAKSHINAM CIRCUMAMBULATION STREAM (clockwise!)
  const vimanaLoop = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(14, 0, 13.5),
      new THREE.Vector3(-4, 0, 13.5),
      new THREE.Vector3(-28, 0, 13.5),
      new THREE.Vector3(-34, 0, 0),
      new THREE.Vector3(-28, 0, -13.5),
      new THREE.Vector3(-4, 0, -13.5),
      new THREE.Vector3(14, 0, -13.5),
      new THREE.Vector3(17.5, 0, -6)
    ],
    true
  );
  for (let i = 0; i < 24; i++) {
    const role: QueueWalker['role'] = i % 8 === 0 ? 'elderly' : i % 7 === 0 ? 'child' : 'devotee';
    walkers.push(createHuman(role, vimanaLoop, i / 24, 0.015 + rng() * 0.004, (rng() - 0.5) * 1.4, false));
  }

  // 3. EAST MADA STREET & AKHILANDAM AMBIENT PILGRIMS
  const madaLoop = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(78, 0, -28),
      new THREE.Vector3(86, 0, 0),
      new THREE.Vector3(88, 0, 22),
      new THREE.Vector3(76, 0, 32),
      new THREE.Vector3(74, 0, 10),
      new THREE.Vector3(80, 0, -18)
    ],
    true
  );
  for (let i = 0; i < 26; i++) {
    const role: QueueWalker['role'] = i % 6 === 0 ? 'child' : i % 9 === 0 ? 'elderly' : 'devotee';
    walkers.push(createHuman(role, madaLoop, i / 26, 0.016 + rng() * 0.008, (rng() - 0.5) * 2.5, false));
  }

  // 4. STATIC/GENTLY IDLE TTD ARCHAKAS (PRIESTS) & SECURITY / VIGILANCE STAFF
  const staticStaff: Array<{ pos: [number, number, number]; rot: number; role: 'priest' | 'security' }> = [
    { pos: [-17.2, 0.16, 1.35], rot: Math.PI, role: 'priest' },     // Inside Garbhagriha attending deepams
    { pos: [-13.4, 0.12, -1.25], rot: Math.PI * 0.5, role: 'priest' }, // Sayana Mandapam
    { pos: [6.8, 0.08, -2.5], rot: 0.4, role: 'security' },         // Guiding Darshan queue past Bangaru Vakili
    { pos: [10.4, 0.08, -3.9], rot: -0.6, role: 'security' },       // Near Srivari Hundi
    { pos: [25.6, 0.04, -2.6], rot: 0.2, role: 'security' },        // Outside Vendi Vakili
    { pos: [69.0, 0.02, 2.7], rot: -0.5, role: 'security' }         // Outside Mahadwaram
  ];
  const staffGroups: THREE.Group[] = [];
  for (const st of staticStaff) {
    const dummyPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(...st.pos),
      new THREE.Vector3(st.pos[0] + 0.01, st.pos[1], st.pos[2])
    ]);
    const w = createHuman(st.role, dummyPath, 0, 0, 0, false);
    w.root.position.set(...st.pos);
    w.root.rotation.y = st.rot;
    staffGroups.push(w.root);
    walkers.push(w);
  }

  const tmpPos = new THREE.Vector3();
  const tmpTan = new THREE.Vector3();
  const tmpRight = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);

  const update = (elapsed: number, dt: number) => {
    for (const w of walkers) {
      if (w.speed > 0) {
        w.u = (w.u + w.speed * dt) % 1;
        w.path.getPointAt(w.u, tmpPos);
        w.path.getTangentAt(w.u, tmpTan);
        tmpRight.crossVectors(tmpTan, up).normalize();
        const lat = (w.root.userData.lateralOffset as number) || 0;
        w.root.position.set(
          tmpPos.x + tmpRight.x * lat,
          tmpPos.y + Math.abs(Math.sin(elapsed * 5.2 + w.phase)) * 0.022,
          tmpPos.z + tmpRight.z * lat
        );
        w.root.rotation.y = Math.atan2(tmpTan.x, tmpTan.z);

        // Walking stride
        const s = Math.sin(elapsed * 4.8 + w.phase);
        w.leftLeg.rotation.x = s * 0.34;
        w.rightLeg.rotation.x = -s * 0.34;

        // Near Bangaru Vakili (x ≈ 5.5..12.5, |z| < 3.6): devotees respectfully turn gaze West & fold hands in Anjali!
        const nearSanctum =
          w.stopsForDarshan &&
          w.root.position.x > 4.0 &&
          w.root.position.x < 12.8 &&
          Math.abs(w.root.position.z) < 3.8;

        if (nearSanctum) {
          w.leftArm.rotation.x = -1.18;
          w.leftArm.rotation.z = -0.32;
          w.rightArm.rotation.x = -1.18;
          w.rightArm.rotation.z = 0.32;
          w.headGroup.rotation.y = 0.38;
        } else {
          w.leftArm.rotation.x = -s * 0.25;
          w.leftArm.rotation.z = 0;
          w.rightArm.rotation.x = s * 0.25;
          w.rightArm.rotation.z = 0;
          w.headGroup.rotation.y = Math.sin(elapsed * 0.7 + w.phase) * 0.14;
        }
      } else {
        // Gentle idle breathing & head gaze for stationary archakas/security
        w.headGroup.rotation.y = Math.sin(elapsed * 0.6 + w.phase) * 0.16;
        if (w.role === 'priest') {
          w.rightArm.rotation.x = -0.55 + Math.sin(elapsed * 1.4 + w.phase) * 0.14;
        }
      }
    }
  };

  return {
    group,
    update,
    setVisible: (v: boolean) => {
      group.visible = v;
    },
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      matCache.forEach((m) => m.dispose());
    }
  };
}

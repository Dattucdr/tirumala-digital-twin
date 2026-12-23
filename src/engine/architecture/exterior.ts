import * as THREE from 'three';
import { TEMPLE_METRICS } from '../../data/templeData';
import { MaterialLibrary } from '../materials';
import {
  AnimatedFlame,
  addFlameSprite,
  buildAdhishthanaPlinth,
  buildDravidianPillar,
  buildFloralTorana,
  buildGopuramTiers,
  buildKalasam,
  buildKuthuvilakku
} from './helpers';

export interface ExteriorBuildResult {
  group: THREE.Group;
  waterMaterial: THREE.ShaderMaterial;
  doorPositions: Array<{ door: number; label: string; pos: THREE.Vector3; interpretive: boolean }>;
}

/**
 * Generates Maha Prakaram / Middle Prakaram wall segments with granite plinth,
 * Thirunamam vertical white-and-red stripes, projecting cornice, and merlons.
 */
function buildPrakaramWallSegment(
  len: number,
  height: number,
  thick: number,
  mats: MaterialLibrary
): THREE.Group {
  const g = new THREE.Group();
  const baseH = height * 0.28;
  const bodyH = height * 0.62;
  const capH = height * 0.1;

  // Granite ashlar plinth
  const base = new THREE.Mesh(new THREE.BoxGeometry(len, baseH, thick + 0.26), mats.graniteWall);
  base.position.y = baseH * 0.5;
  base.castShadow = true;
  base.receiveShadow = true;
  g.add(base);

  // Thirunamam striped wall body
  const stripeMat = mats.thirunamamWall.clone();
  if (stripeMat.map) {
    stripeMat.map = stripeMat.map.clone();
    stripeMat.map.repeat.set(Math.max(1, len / 9), 1);
    stripeMat.map.needsUpdate = true;
  }
  const body = new THREE.Mesh(new THREE.BoxGeometry(len, bodyH, thick), stripeMat);
  body.position.y = baseH + bodyH * 0.5;
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Top coping cornice
  const cornice = new THREE.Mesh(
    new THREE.BoxGeometry(len + 0.1, capH * 0.65, thick + 0.42),
    mats.graniteWall
  );
  cornice.position.y = baseH + bodyH + capH * 0.32;
  cornice.castShadow = true;
  g.add(cornice);

  // Parapet coping merlons (traditional subtle crenellations)
  const count = Math.max(2, Math.floor(len / 3.4));
  for (let i = 0; i < count; i++) {
    const x = -len * 0.5 + ((i + 0.5) / count) * len;
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, capH * 0.72, thick * 0.72),
      mats.gopuramIvory
    );
    m.position.set(x, baseH + bodyH + capH * 0.96, 0);
    g.add(m);
  }

  return g;
}

/**
 * Generates a stylized TTD directional sign canvas board.
 */
function buildSignBoard(title: string, subtitle: string, w: number, h: number): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 192;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#5e1812';
  ctx.fillRect(0, 0, 768, 192);
  ctx.strokeStyle = '#e7be6a';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 748, 172);
  ctx.fillStyle = '#f8e6bd';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 384, 84, 690);
  ctx.fillStyle = '#f0cc78';
  ctx.font = '24px sans-serif';
  ctx.fillText(subtitle, 384, 138, 690);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return new THREE.Mesh(
    new THREE.BoxGeometry(w, h, 0.16),
    new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.44,
      metalness: 0.16,
      emissive: 0x220c05,
      emissiveIntensity: 0.4
    })
  );
}

/**
 * Small iconic guardian statue (Sankanidhi / Padmanidhi ~2 ft at Mahadwaram threshold)
 */
function buildNidhiGuardian(mats: MaterialLibrary): THREE.Group {
  const g = new THREE.Group();
  const ped = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.65, 0.68), mats.graniteWall);
  ped.position.y = 0.325;
  g.add(ped);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.56, 10), mats.panchaloha);
  body.position.y = 0.93;
  g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), mats.panchaloha);
  head.position.y = 1.3;
  g.add(head);
  const crown = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.22, 8), mats.goldOrnament);
  crown.position.y = 1.48;
  g.add(crown);
  return g;
}

export function buildExteriorComplex(
  mats: MaterialLibrary,
  flames: AnimatedFlame[]
): ExteriorBuildResult {
  const group = new THREE.Group();
  group.name = 'TirumalaExteriorComplex';
  const doorPositions: ExteriorBuildResult['doorPositions'] = [];

  // 1. Ground plateau & Seshachalam (Venkatadri) forested hills ring
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), mats.terrainGrass);
  ground.rotation.x = -Math.PI * 0.5;
  ground.position.y = -0.18;
  ground.receiveShadow = true;
  group.add(ground);

  // Rolling Seshachalam mountain ring (authentic Eastern Ghats silhouette)
  const hillGeo = new THREE.RingGeometry(175, 420, 72, 8);
  hillGeo.rotateX(-Math.PI * 0.5);
  const hPos = hillGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < hPos.count; i++) {
    const x = hPos.getX(i);
    const z = hPos.getZ(i);
    const r = Math.hypot(x, z);
    const t = Math.max(0, Math.min(1, (r - 175) / 220));
    const ridge =
      Math.sin(Math.atan2(z, x) * 5 + 0.4) * 14 +
      Math.cos(Math.atan2(z, x) * 9 - 0.8) * 9 +
      Math.sin(x * 0.021) * Math.cos(z * 0.019) * 12;
    const elev = Math.pow(t, 1.35) * 68 + ridge * t;
    hPos.setY(i, Math.max(-0.2, elev));
  }
  hillGeo.computeVertexNormals();
  const hillMat = new THREE.MeshStandardMaterial({
    color: 0x3b5234,
    roughness: 0.98,
    metalness: 0.0
  });
  const hills = new THREE.Mesh(hillGeo, hillMat);
  hills.position.y = -0.1;
  group.add(hills);

  // Tropical trees framing outer Mada Streets & Swami Pushkarini
  const trunkGeo = new THREE.CylinderGeometry(0.28, 0.44, 3.8, 7);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4d3826, roughness: 0.94 });
  const canopyGeo = new THREE.IcosahedronGeometry(2.6, 1);
  const canopyMat = new THREE.MeshStandardMaterial({ color: 0x35592f, roughness: 0.92 });
  const treeSpots: Array<[number, number, number]> = [];
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * Math.PI * 2;
    const r = 116 + (i % 4) * 16;
    const tx = Math.cos(a) * r * 1.15;
    const tz = Math.sin(a) * r * 0.98;
    // Keep Swami Pushkarini water & main east approach clear
    if (tz < -68 && tz > -138 && tx > -78 && tx < 30) continue;
    if (tx > 65 && Math.abs(tz) < 28) continue;
    treeSpots.push([tx, tz, 0.8 + (i % 5) * 0.14]);
  }
  for (const [tx, tz, s] of treeSpots) {
    const tr = new THREE.Mesh(trunkGeo, trunkMat);
    tr.position.set(tx, 1.9 * s, tz);
    tr.scale.setScalar(s);
    tr.castShadow = true;
    group.add(tr);
    const cp = new THREE.Mesh(canopyGeo, canopyMat);
    cp.position.set(tx, 4.7 * s, tz);
    cp.scale.set(s * 1.15, s * 0.82, s * 1.15);
    cp.castShadow = true;
    group.add(cp);
  }

  // 2. Four Mada Streets paved apron surrounding Maha Prakaram (kept cleanly south of Pushkarini)
  const plaza = new THREE.Mesh(new THREE.BoxGeometry(208, 0.2, 140), mats.plazaPaving);
  plaza.position.set(10, -0.09, 4.0);
  plaza.receiveShadow = true;
  group.add(plaza);

  // Outer courtyard granite floor inside Maha Prakaram (Sampangi Pradakshinam)
  const sampangiFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(
      TEMPLE_METRICS.mahaPrakaramLengthX - 1.2,
      TEMPLE_METRICS.mahaPrakaramWidthZ - 1.2
    ),
    mats.graniteFloorOuter
  );
  sampangiFloor.rotation.x = -Math.PI * 0.5;
  sampangiFloor.position.y = 0.025;
  sampangiFloor.receiveShadow = true;
  group.add(sampangiFloor);

  // Processional Mada Street Pilgrim Galleries (North, South, West sides with finished end caps)
  const addGallery = (x: number, z: number, len: number, rotY: number) => {
    const gg = new THREE.Group();
    gg.position.set(x, 0, z);
    gg.rotation.y = rotY;
    const plat = new THREE.Mesh(new THREE.BoxGeometry(len, 0.9, 6.2), mats.graniteWall);
    plat.position.y = 0.45;
    plat.receiveShadow = true;
    gg.add(plat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(len, 4.8, 0.55), mats.gopuramIvory);
    back.position.set(0, 2.4, -2.8);
    gg.add(back);
    for (const endS of [-1, 1]) {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.65, 5.1, 6.2), mats.graniteWall);
      cap.position.set(endS * (len * 0.5), 2.55, 0);
      gg.add(cap);
    }
    const roof = new THREE.Mesh(new THREE.BoxGeometry(len + 0.9, 0.5, 6.8), mats.roofTile);
    roof.position.y = 5.05;
    roof.castShadow = true;
    gg.add(roof);
    const pCount = Math.max(4, Math.floor(len / 5.5));
    for (let i = 0; i <= pCount; i++) {
      const px = -len * 0.5 + (i / pCount) * len;
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.45, 4.0, 0.45), mats.graniteWall);
      pil.position.set(px, 2.9, 2.55);
      pil.castShadow = true;
      gg.add(pil);
    }
    group.add(gg);
  };
  addGallery(-4, 62, 168, 0);          // South Mada gallery
  addGallery(-4, -62, 168, Math.PI);   // North Mada gallery
  addGallery(-86, 0, 122, Math.PI * 0.5); // West Mada gallery connecting cleanly at SW/NW corners

  // East Mada street heritage lamp posts
  for (let i = 0; i < 6; i++) {
    const lz = -36 + i * 14.4;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 5.2, 8), mats.darkWood);
    post.position.set(92, 2.6, lz);
    post.castShadow = true;
    group.add(post);
    const globe = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 10, 8),
      new THREE.MeshStandardMaterial({
        color: 0xffe4aa,
        emissive: 0xffa838,
        emissiveIntensity: 1.6
      })
    );
    globe.position.set(92, 5.35, lz);
    group.add(globe);
  }

  // 3. Swami Pushkarini (~1.5 acres north of North Mada Street)
  const pushX = -22;
  const pushZ = -102;
  const pw = 78;
  const pd = 56;
  const waterMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uShallow: { value: new THREE.Color(0x1f6d6c) },
      uDeep: { value: new THREE.Color(0x0b3640) },
      uSunDir: { value: new THREE.Vector3(0.6, 0.7, 0.35).normalize() }
    },
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec3 p = position;
        p.z += sin(p.x * 0.25 + uTime * 1.4) * 0.06 + cos(p.y * 0.32 + uTime * 1.1) * 0.05;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uShallow;
      uniform vec3 uDeep;
      uniform vec3 uSunDir;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        float edge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
        float wave = sin(vWorldPos.x * 0.65 + uTime * 1.8) * cos(vWorldPos.z * 0.55 - uTime * 1.3);
        vec3 n = normalize(vec3(wave * 0.08, 1.0, wave * 0.06));
        vec3 v = normalize(cameraPosition - vWorldPos);
        vec3 h = normalize(uSunDir + v);
        float spec = pow(max(dot(n, h), 0.0), 48.0);
        vec3 col = mix(uShallow, uDeep, smoothstep(0.0, 0.28, edge));
        col += vec3(1.0, 0.92, 0.72) * spec * 0.75;
        float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
        col = mix(col, vec3(0.55, 0.72, 0.78), fres * 0.32);
        gl_FragColor = vec4(col, 0.92);
      }
    `,
    transparent: true
  });

  // Deep dark stone tank floor + 4 hollow perimeter stepped granite ghats (ZERO z-fighting!)
  const bed = new THREE.Mesh(
    new THREE.PlaneGeometry(pw + 2, pd + 2),
    mats.graniteDark
  );
  bed.rotation.x = -Math.PI * 0.5;
  bed.position.set(pushX, -1.35, pushZ);
  group.add(bed);

  for (let s = 0; s < 5; s++) {
    const innerW = pw + s * 1.9;
    const innerD = pd + s * 1.9;
    const stepT = 1.9;
    const stepTopY = -0.3 + s * 0.24;
    const stepH = stepTopY + 1.35;
    const stepMat = s % 2 === 0 ? mats.graniteWall : mats.gopuramIvory;
    const cy = -1.35 + stepH * 0.5;

    // North & South steps
    for (const dir of [-1, 1]) {
      const ns = new THREE.Mesh(
        new THREE.BoxGeometry(innerW + stepT * 2, stepH, stepT),
        stepMat
      );
      ns.position.set(pushX, cy, pushZ + dir * (innerD * 0.5 + stepT * 0.5));
      ns.receiveShadow = true;
      group.add(ns);

      // East & West steps
      const ew = new THREE.Mesh(
        new THREE.BoxGeometry(stepT, stepH, innerD),
        stepMat
      );
      ew.position.set(pushX + dir * (innerW * 0.5 + stepT * 0.5), cy, pushZ);
      ew.receiveShadow = true;
      group.add(ew);
    }
  }
  const water = new THREE.Mesh(new THREE.PlaneGeometry(pw + 0.6, pd + 0.6, 28, 22), waterMat);
  water.rotation.x = -Math.PI * 0.5;
  water.position.set(pushX, 0.06, pushZ);
  group.add(water);

  // Neerata Mandapam at center of Swami Pushkarini (1468 CE)
  const nm = new THREE.Group();
  nm.position.set(pushX, 0, pushZ);
  const nmPlinth = buildAdhishthanaPlinth(8.4, 1.35, 8.4, mats.graniteWall);
  nmPlinth.position.y = -0.5;
  nm.add(nmPlinth);
  for (const px of [-3.1, 3.1]) {
    for (const pz of [-3.1, 3.1]) {
      const p = buildDravidianPillar(3.6, 0.28, mats.graniteWall);
      p.position.set(px, 0.85, pz);
      nm.add(p);
    }
  }
  const nmRoof = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.55, 9.2), mats.graniteWall);
  nmRoof.position.y = 4.6;
  nmRoof.castShadow = true;
  nm.add(nmRoof);
  const nmShikhara = new THREE.Mesh(
    new THREE.ConeGeometry(3.1, 2.4, 4),
    mats.gopuramIvory
  );
  nmShikhara.rotation.y = Math.PI * 0.25;
  nmShikhara.position.y = 6.0;
  nm.add(nmShikhara);
  const nmKal = buildKalasam(0.95, mats.goldOrnament);
  nmKal.position.y = 7.1;
  nm.add(nmKal);
  group.add(nm);

  // Sri Bhu Varahaswamy Temple (NW bank of Swami Pushkarini)
  const bv = new THREE.Group();
  bv.position.set(-72, 0, -124);
  const bvWall = buildPrakaramWallSegment(18, 4.4, 0.8, mats);
  bvWall.position.set(0, 0, 7.5);
  bv.add(bvWall);
  const bvBody = new THREE.Mesh(new THREE.BoxGeometry(14, 5.2, 12), mats.thirunamamWall);
  bvBody.position.y = 2.6;
  bvBody.castShadow = true;
  bv.add(bvBody);
  const bvGop = buildGopuramTiers(8.2, 6.2, 5.2, 6.8, 2, 3, mats);
  bv.add(bvGop);
  group.add(bv);

  // 4. Akhilandam (Akhandam) directly east of Mahadwaram + Bedi Anjaneya Shrine
  const akhi = new THREE.Group();
  akhi.position.set(82, 0, 12);
  const akhiBase = buildAdhishthanaPlinth(9.2, 0.85, 6.8, mats.graniteWall);
  akhi.add(akhiBase);
  const akhiBack = new THREE.Mesh(new THREE.BoxGeometry(0.6, 3.6, 6.4), mats.thirunamamWall);
  akhiBack.position.set(-3.8, 2.65, 0);
  akhi.add(akhiBack);
  // Twin tall Akhanda Jyothi oil lamp posts
  for (const lz of [-1.8, 1.8]) {
    const lamp = buildKuthuvilakku(2.9, mats, flames, true, 0xffaa3d, 5.5, 16, lz + 1.2);
    lamp.position.set(-1.5, 0.85, lz);
    akhi.add(lamp);
  }
  const akhiCanopy = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.35, 6.6), mats.roofTile);
  akhiCanopy.position.set(-0.2, 4.4, 0);
  akhi.add(akhiCanopy);
  for (const px of [-3.6, 3.4]) {
    for (const pz of [-2.8, 2.8]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 3.6, 8), mats.graniteWall);
      p.position.set(px, 2.6, pz);
      akhi.add(p);
    }
  }
  group.add(akhi);

  // Bedi Anjaneya Swamy small east-facing shrine across from Mahadwaram
  const bedi = new THREE.Group();
  bedi.position.set(96, 0, 1.2);
  const bediWall = new THREE.Mesh(new THREE.BoxGeometry(5.2, 4.2, 5.6), mats.thirunamamWall);
  bediWall.position.y = 2.1;
  bedi.add(bediWall);
  const bediRoof = new THREE.Mesh(new THREE.ConeGeometry(3.2, 2.2, 4), mats.gopuramIvory);
  bediRoof.rotation.y = Math.PI * 0.25;
  bediRoof.position.y = 5.3;
  bedi.add(bediRoof);
  const bediKal = buildKalasam(0.75, mats.goldOrnament);
  bediKal.position.y = 6.35;
  bedi.add(bediKal);
  group.add(bedi);

  // 5. Vaikuntam Queue Complex approach shelter & organized Darshan queue railings
  const qGroup = new THREE.Group();
  const qStartX = 68;
  const qEndX = 112;
  const qCanopy = new THREE.Mesh(
    new THREE.BoxGeometry(qEndX - qStartX, 0.28, 12.5),
    mats.canopyFabric
  );
  qCanopy.position.set((qStartX + qEndX) * 0.5, 4.1, -12.5);
  qCanopy.castShadow = true;
  qGroup.add(qCanopy);
  for (let x = qStartX; x <= qEndX; x += 6) {
    for (const z of [-18.2, -6.8]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 4.1, 8), mats.steelRail);
      post.position.set(x, 2.05, z);
      qGroup.add(post);
    }
  }
  // Serpentine stainless steel / brass queue railings curving to Mahadwaram
  const addRailLine = (x1: number, z1: number, x2: number, z2: number, mat: THREE.Material) => {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const angle = Math.atan2(dz, dx);
    for (const ry of [0.52, 0.96]) {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, len, 6), mat);
      bar.rotation.z = Math.PI * 0.5;
      bar.rotation.y = -angle;
      bar.position.set((x1 + x2) * 0.5, ry, (z1 + z2) * 0.5);
      qGroup.add(bar);
    }
    const posts = Math.max(2, Math.floor(len / 2.4));
    for (let i = 0; i <= posts; i++) {
      const t = i / posts;
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 1.02, 6), mat);
      p.position.set(x1 + dx * t, 0.51, z1 + dz * t);
      qGroup.add(p);
    }
  };
  addRailLine(68, -1.65, 100, -1.65, mats.steelRail);
  addRailLine(68, 1.65, 90, 1.65, mats.steelRail);
  addRailLine(68, -12.5, 106, -12.5, mats.steelRail);
  addRailLine(68, -15.5, 106, -15.5, mats.steelRail);
  addRailLine(68, -9.5, 106, -9.5, mats.steelRail);

  const entrySign = buildSignBoard(
    'SARVA & SPECIAL ENTRY DARSHAN',
    'Vaikuntam Queue → Mahadwaram',
    5.8,
    1.35
  );
  entrySign.rotation.y = Math.PI * 0.5;
  entrySign.position.set(68.15, 3.25, -12.5);
  qGroup.add(entrySign);

  const mainSign = buildSignBoard(
    'OM NAMO VENKATESAYA',
    'Sri Venkateswara Swamy Temple — Tirumala',
    6.4,
    1.5
  );
  mainSign.rotation.y = Math.PI * 0.5;
  mainSign.position.set(68.55, 5.55, 0);
  qGroup.add(mainSign);

  group.add(qGroup);

  // 6. OUTER MAHA PRAKARAM (VERIFIED: 415 ft × 263 ft = 126.5 m × 80.2 m, h = 9.15 m, t = 1.22 m)
  const Lx = TEMPLE_METRICS.mahaPrakaramLengthX;
  const Wz = TEMPLE_METRICS.mahaPrakaramWidthZ;
  const H = TEMPLE_METRICS.mahaPrakaramHeight;
  const T = TEMPLE_METRICS.mahaPrakaramThickness;

  // North & South unbroken walls
  const northWall = buildPrakaramWallSegment(Lx, H, T, mats);
  northWall.position.set(0, 0, -Wz * 0.5);
  group.add(northWall);

  const southWall = buildPrakaramWallSegment(Lx, H, T, mats);
  southWall.position.set(0, 0, Wz * 0.5);
  group.add(southWall);

  // West wall
  const westWall = buildPrakaramWallSegment(Wz, H, T, mats);
  westWall.rotation.y = Math.PI * 0.5;
  westWall.position.set(-Lx * 0.5, 0, 0);
  group.add(westWall);

  // East wall split around Mahadwaram base (11.58 m wide centered at z = 0)
  const gapHalf = TEMPLE_METRICS.mahadwaramWidthZ * 0.5;
  const eastSegLen = Wz * 0.5 - gapHalf;
  for (const s of [-1, 1]) {
    const seg = buildPrakaramWallSegment(eastSegLen, H, T, mats);
    seg.rotation.y = Math.PI * 0.5;
    seg.position.set(Lx * 0.5, 0, s * (gapHalf + eastSegLen * 0.5));
    group.add(seg);
  }

  // Subtle corner bastion finials on Maha Prakaram
  for (const cx of [-Lx * 0.5, Lx * 0.5]) {
    for (const cz of [-Wz * 0.5, Wz * 0.5]) {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(3.2, H + 0.8, 3.2), mats.graniteWall);
      cap.position.set(cx, (H + 0.8) * 0.5, cz);
      cap.castShadow = true;
      group.add(cap);
      const finial = buildKalasam(1.2, mats.brass);
      finial.position.set(cx, H + 0.8, cz);
      group.add(finial);
    }
  }

  // 7. DOOR 1 — MAHADWARAM (Outer 5-tiered Gopuram, VERIFIED: base 38×32 ft, height 50 ft, 7 kalasams)
  const maha = new THREE.Group();
  maha.name = 'Door1_Mahadwaram';
  maha.position.set(TEMPLE_METRICS.mahadwaramX, 0, 0);

  const mwZ = TEMPLE_METRICS.mahadwaramWidthZ; // 11.58 m
  const mdX = TEMPLE_METRICS.mahadwaramDepthX; // 9.75 m
  const baseH = 6.4;
  const gateOpenW = 4.6;
  const gateOpenH = 5.1;
  const sidePierW = (mwZ - gateOpenW) * 0.5;

  // Flanking massive granite gateway piers
  for (const s of [-1, 1]) {
    const pier = new THREE.Mesh(
      new THREE.BoxGeometry(mdX, baseH, sidePierW),
      mats.graniteWall
    );
    pier.position.set(0, baseH * 0.5, s * (gateOpenW * 0.5 + sidePierW * 0.5));
    pier.castShadow = true;
    pier.receiveShadow = true;
    maha.add(pier);

    // Sculpted pilasters flanking east & west portal face
    for (const ex of [-mdX * 0.5 - 0.14, mdX * 0.5 + 0.14]) {
      const pil = buildDravidianPillar(gateOpenH + 0.4, 0.34, mats.graniteWall);
      pil.position.set(ex, 0, s * (gateOpenW * 0.5 + 0.45));
      maha.add(pil);
    }

    // Sankanidhi & Padmanidhi (~2 ft guardians on pedestals at threshold)
    const nidhi = buildNidhiGuardian(mats);
    nidhi.position.set(mdX * 0.5 + 0.65, 0, s * (gateOpenW * 0.5 + 1.15));
    maha.add(nidhi);
  }

  // Lintel deck above Mahadwaram passage
  const lintel = new THREE.Mesh(
    new THREE.BoxGeometry(mdX + 0.5, baseH - gateOpenH, gateOpenW + 0.2),
    mats.graniteWall
  );
  lintel.position.set(0, gateOpenH + (baseH - gateOpenH) * 0.5, 0);
  lintel.castShadow = true;
  maha.add(lintel);

  // Heavy brass-studded teak double doors swung open inward
  for (const s of [-1, 1]) {
    const doorPivot = new THREE.Group();
    doorPivot.position.set(1.2, 0, s * (gateOpenW * 0.5 - 0.08));
    doorPivot.rotation.y = s * -1.32;
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.24, gateOpenH - 0.2, 2.2), mats.teakWood);
    panel.position.set(0, (gateOpenH - 0.2) * 0.5, s * -1.1);
    doorPivot.add(panel);
    // Horizontal brass bands
    for (let b = 0; b < 5; b++) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 2.15), mats.brass);
      band.position.set(0, 0.6 + b * 0.92, s * -1.1);
      doorPivot.add(band);
    }
    maha.add(doorPivot);
  }

  // Floral Torana garlands festooning Mahadwaram entrance
  maha.add(
    buildFloralTorana(
      new THREE.Vector3(mdX * 0.5 + 0.42, gateOpenH - 0.15, -gateOpenW * 0.5),
      new THREE.Vector3(mdX * 0.5 + 0.42, gateOpenH - 0.15, gateOpenW * 0.5),
      0.55,
      18
    )
  );

  // Iconic 5-tier cream-white & gold Gopuram rising to 15.24 m (50 ft)
  const gopTiers = buildGopuramTiers(
    mwZ + 0.4,
    mdX - 0.6,
    baseH,
    TEMPLE_METRICS.mahadwaramHeight - baseH,
    5,
    7,
    mats
  );
  maha.add(gopTiers);

  // Warm lamps illuminating Mahadwaram tunnel
  const mahaLampL = buildKuthuvilakku(1.45, mats, flames, true, 0xffae4a, 3.8, 12, 0.3);
  mahaLampL.position.set(mdX * 0.5 + 0.5, 0, -3.6);
  maha.add(mahaLampL);
  const mahaLampR = buildKuthuvilakku(1.45, mats, flames, true, 0xffae4a, 3.8, 12, 2.1);
  mahaLampR.position.set(mdX * 0.5 + 0.5, 0, 3.6);
  maha.add(mahaLampR);

  group.add(maha);
  doorPositions.push({
    door: 1,
    label: '1. Mahadwaram (Verified)',
    pos: new THREE.Vector3(TEMPLE_METRICS.mahadwaramX + 4.8, 6.2, 0),
    interpretive: false
  });

  // 8. MIDDLE PRAKARAM ENCLOSURE WALL (encloses Vimana Pradakshinam)
  const iEx = TEMPLE_METRICS.innerPrakaramEastX;
  const iWx = TEMPLE_METRICS.innerPrakaramWestX;
  const iNz = TEMPLE_METRICS.innerPrakaramNorthZ;
  const iSz = TEMPLE_METRICS.innerPrakaramSouthZ;
  const iH = TEMPLE_METRICS.innerPrakaramHeight;
  const iT = TEMPLE_METRICS.innerPrakaramThickness;
  const iLenX = iEx - iWx;
  const iLenZ = iSz - iNz;
  const iCx = (iEx + iWx) * 0.5;

  const inN = buildPrakaramWallSegment(iLenX, iH, iT, mats);
  inN.position.set(iCx, 0, iNz);
  group.add(inN);
  const inS = buildPrakaramWallSegment(iLenX, iH, iT, mats);
  inS.position.set(iCx, 0, iSz);
  group.add(inS);
  const inW = buildPrakaramWallSegment(iLenZ, iH, iT, mats);
  inW.rotation.y = Math.PI * 0.5;
  inW.position.set(iWx, 0, 0);
  group.add(inW);

  const vendiBaseW = 9.0;
  const inEastSeg = (iLenZ - vendiBaseW) * 0.5;
  for (const s of [-1, 1]) {
    const seg = buildPrakaramWallSegment(inEastSeg, iH, iT, mats);
    seg.rotation.y = Math.PI * 0.5;
    seg.position.set(iEx, 0, s * (vendiBaseW * 0.5 + inEastSeg * 0.5));
    group.add(seg);
  }

  // 9. DOOR 2 — VENDI VAKILI (Silver Doorway & 3-tiered Gopuram, ~50 ft, 7 kalasams)
  const vendi = new THREE.Group();
  vendi.name = 'Door2_VendiVakili';
  vendi.position.set(TEMPLE_METRICS.vendiVakiliX, 0, 0);

  const vOpenW = 3.8;
  const vOpenH = 4.6;
  const vDepth = 6.2;
  const vBaseH = 6.0;
  const vPierW = (vendiBaseW - vOpenW) * 0.5;

  for (const s of [-1, 1]) {
    const pier = new THREE.Mesh(
      new THREE.BoxGeometry(vDepth, vBaseH, vPierW),
      mats.graniteWall
    );
    pier.position.set(0, vBaseH * 0.5, s * (vOpenW * 0.5 + vPierW * 0.5));
    pier.castShadow = true;
    pier.receiveShadow = true;
    vendi.add(pier);

    // Inscribed stone slabs inside jamb wall
    const insc = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.8, 0.14), mats.inscriptionSlab);
    insc.position.set(0, 1.9, s * (vOpenW * 0.5 - 0.02));
    vendi.add(insc);

    // Embossed silver-plated Vendi Vakili double doors (trimmed clear of lintel)
    const pivot = new THREE.Group();
    pivot.position.set(-0.6, 0, s * (vOpenW * 0.5 - 0.12));
    pivot.rotation.y = s * -1.36;
    const leaf = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, vOpenH - 0.36, 1.78),
      mats.silverVendiDoor
    );
    leaf.position.set(0, (vOpenH - 0.36) * 0.5 + 0.04, s * -0.89);
    pivot.add(leaf);
    vendi.add(pivot);
  }

  // Lintel + stylized Rama Pattabhishekam gilded bas-relief panel (sealed watertight)
  const vLintel = new THREE.Mesh(
    new THREE.BoxGeometry(vDepth + 0.5, vBaseH - vOpenH + 0.18, vOpenW + 0.6),
    mats.graniteWall
  );
  vLintel.position.set(0, vOpenH + (vBaseH - vOpenH) * 0.5, 0);
  vendi.add(vLintel);

  const relief = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.92, vOpenW - 0.2),
    mats.goldOrnament
  );
  relief.position.set(vDepth * 0.5 + 0.06, vOpenH + 0.65, 0);
  vendi.add(relief);

  // Silver door arch trim
  const silverArch = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 0.26, vOpenW + 0.5),
    mats.silverVendiDoor
  );
  silverArch.position.set(vDepth * 0.5 + 0.04, vOpenH, 0);
  vendi.add(silverArch);

  // 3-tier Gopuram crown (~15.24 m apex, 7 kalasams)
  vendi.add(
    buildGopuramTiers(
      vendiBaseW + 0.4,
      vDepth - 0.2,
      vBaseH,
      TEMPLE_METRICS.vendiVakiliHeight - vBaseH,
      3,
      7,
      mats
    )
  );

  // Warm twin lamps outside Vendi Vakili
  const vLampL = buildKuthuvilakku(1.25, mats, flames, true, 0xffb35c, 3.0, 10, 1.1);
  vLampL.position.set(vDepth * 0.5 + 0.6, 0, -2.5);
  vendi.add(vLampL);
  const vLampR = buildKuthuvilakku(1.25, mats, flames, true, 0xffb35c, 3.0, 10, 3.7);
  vLampR.position.set(vDepth * 0.5 + 0.6, 0, 2.5);
  vendi.add(vLampR);

  group.add(vendi);
  doorPositions.push({
    door: 2,
    label: '2. Vendi Vakili (Silver)',
    pos: new THREE.Vector3(TEMPLE_METRICS.vendiVakiliX + 2.8, 5.2, 0),
    interpretive: false
  });

  // Gentle decorative flame check helper unused guard
  void addFlameSprite;

  return { group, waterMaterial: waterMat, doorPositions };
}

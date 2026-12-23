import * as THREE from 'three';
import { MaterialLibrary } from '../materials';

export interface AnimatedFlame {
  sprite: THREE.Sprite;
  light?: THREE.PointLight;
  baseScale: number;
  baseIntensity: number;
  phase: number;
}

let cachedFlameTex: THREE.CanvasTexture | null = null;
function getFlameTexture(): THREE.CanvasTexture {
  if (cachedFlameTex) return cachedFlameTex;
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 38, 2, 32, 34, 28);
  grad.addColorStop(0, 'rgba(255, 250, 210, 1)');
  grad.addColorStop(0.28, 'rgba(255, 194, 72, 0.92)');
  grad.addColorStop(0.6, 'rgba(235, 102, 24, 0.36)');
  grad.addColorStop(1, 'rgba(220, 60, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  cachedFlameTex = new THREE.CanvasTexture(c);
  cachedFlameTex.colorSpace = THREE.SRGBColorSpace;
  return cachedFlameTex;
}

export function addFlameSprite(
  parent: THREE.Object3D,
  x: number,
  y: number,
  z: number,
  scale = 0.22,
  phase = 0,
  light?: THREE.PointLight,
  registry?: AnimatedFlame[]
): THREE.Sprite {
  const mat = new THREE.SpriteMaterial({
    map: getFlameTexture(),
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const sprite = new THREE.Sprite(mat);
  sprite.position.set(x, y, z);
  sprite.scale.set(scale * 0.72, scale * 1.15, 1);
  parent.add(sprite);
  if (registry) {
    registry.push({
      sprite,
      light,
      baseScale: scale,
      baseIntensity: light ? light.intensity : 0,
      phase
    });
  }
  return sprite;
}

/**
 * Molded Dravidian Adhishthana plinth block (stepped base moulding)
 */
export function buildAdhishthanaPlinth(
  w: number,
  h: number,
  d: number,
  mat: THREE.Material
): THREE.Group {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(w, h * 0.34, d), mat);
  base.position.y = h * 0.17;
  base.castShadow = true;
  base.receiveShadow = true;
  g.add(base);

  const recess = new THREE.Mesh(new THREE.BoxGeometry(w - 0.3, h * 0.28, d - 0.3), mat);
  recess.position.y = h * 0.48;
  recess.receiveShadow = true;
  g.add(recess);

  const torus = new THREE.Mesh(new THREE.BoxGeometry(w - 0.08, h * 0.16, d - 0.08), mat);
  torus.position.y = h * 0.7;
  torus.castShadow = true;
  g.add(torus);

  const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, h * 0.22, d + 0.16), mat);
  cap.position.y = h * 0.89;
  cap.castShadow = true;
  cap.receiveShadow = true;
  g.add(cap);

  return g;
}

/**
 * Authentic Dravidian / Vijayanagara stone pillar with square plinths,
 * octagonal kattu segments, lotus bell, abacus, and pushpa-potika brackets.
 */
export function buildDravidianPillar(
  height: number,
  radius: number,
  mat: THREE.Material,
  variant: 'standard' | 'yali' | 'musical' = 'standard',
  accentMat?: THREE.Material
): THREE.Group {
  const g = new THREE.Group();
  const s = radius * 2.15;

  // Molded square base (saduram)
  const b1 = new THREE.Mesh(new THREE.BoxGeometry(s * 1.18, height * 0.07, s * 1.18), mat);
  b1.position.y = height * 0.035;
  b1.castShadow = true;
  b1.receiveShadow = true;
  g.add(b1);

  const b2 = new THREE.Mesh(new THREE.BoxGeometry(s, height * 0.16, s), mat);
  b2.position.y = height * 0.15;
  b2.castShadow = true;
  b2.receiveShadow = true;
  g.add(b2);

  // Mid shaft
  if (variant === 'musical') {
    const core = new THREE.Mesh(new THREE.BoxGeometry(s * 0.62, height * 0.46, s * 0.62), mat);
    core.position.y = height * 0.46;
    core.castShadow = true;
    g.add(core);
    // 8 surrounding slender musical colonnettes
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const col = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.2, radius * 0.22, height * 0.48, 8),
        mat
      );
      col.position.set(Math.cos(a) * radius * 0.92, height * 0.46, Math.sin(a) * radius * 0.92);
      col.castShadow = true;
      g.add(col);
    }
  } else {
    // Alternating octagonal kattu & square saduram relief blocks (solid overlap, zero gaps)
    const k1 = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.86, radius * 0.92, height * 0.18, 8), mat);
    k1.position.y = height * 0.3;
    k1.castShadow = true;
    g.add(k1);

    const midSq = new THREE.Mesh(new THREE.BoxGeometry(s * 0.94, height * 0.16, s * 0.94), mat);
    midSq.position.y = height * 0.445;
    midSq.castShadow = true;
    g.add(midSq);

    const k2 = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.82, radius * 0.86, height * 0.2, 8), mat);
    k2.position.y = height * 0.595;
    k2.castShadow = true;
    g.add(k2);
  }

  // Optional rearing Yali / lion projection on front of Vijayanagara pillars
  if (variant === 'yali') {
    const yaliBody = new THREE.Mesh(
      new THREE.BoxGeometry(radius * 0.72, height * 0.34, radius * 1.15),
      mat
    );
    yaliBody.position.set(0, height * 0.43, radius * 1.12);
    yaliBody.rotation.x = -0.22;
    yaliBody.castShadow = true;
    g.add(yaliBody);

    const yaliHead = new THREE.Mesh(
      new THREE.SphereGeometry(radius * 0.44, 10, 8),
      mat
    );
    yaliHead.position.set(0, height * 0.62, radius * 1.45);
    g.add(yaliHead);

    const plinthFoot = new THREE.Mesh(
      new THREE.BoxGeometry(radius * 0.8, height * 0.08, radius * 1.3),
      mat
    );
    plinthFoot.position.set(0, height * 0.21, radius * 1.05);
    g.add(plinthFoot);
  }

  // Solid kalasha neck, lotus bell (tadi/kumbha), & phalaka abacus — continuous contact!
  const tadi = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.96, radius * 0.76, height * 0.08, 12),
    mat
  );
  tadi.position.y = height * 0.695;
  g.add(tadi);

  const kumbha = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.08, 14, 10), mat);
  kumbha.scale.set(1, 0.52, 1);
  kumbha.position.y = height * 0.735;
  g.add(kumbha);

  const phalaka = new THREE.Mesh(new THREE.BoxGeometry(s * 1.24, height * 0.095, s * 1.24), mat);
  phalaka.position.y = height * 0.80;
  phalaka.castShadow = true;
  g.add(phalaka);

  // Pushpa-Potika (cruciform curved lotus-bud corbel brackets)
  const armX = new THREE.Mesh(new THREE.BoxGeometry(s * 2.15, height * 0.095, s * 0.62), mat);
  armX.position.y = height * 0.88;
  armX.castShadow = true;
  g.add(armX);
  const armZ = new THREE.Mesh(new THREE.BoxGeometry(s * 0.62, height * 0.095, s * 2.15), mat);
  armZ.position.y = height * 0.88;
  armZ.castShadow = true;
  g.add(armZ);

  const budMat = accentMat ?? mat;
  for (const [dx, dz] of [
    [s * 0.96, 0],
    [-s * 0.96, 0],
    [0, s * 0.96],
    [0, -s * 0.96]
  ]) {
    const bud = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.3, radius * 0.65, 8), budMat);
    bud.rotation.x = Math.PI;
    bud.position.set(dx, height * 0.81, dz);
    g.add(bud);
  }

  // Top abacus cap
  const topCap = new THREE.Mesh(new THREE.BoxGeometry(s * 1.4, height * 0.07, s * 1.4), mat);
  topCap.position.y = height * 0.965;
  g.add(topCap);

  return g;
}

/**
 * Ornate Kalasam finial (sacred temple spire pot)
 */
export function buildKalasam(height: number, mat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const r = height * 0.28;
  const points = [
    new THREE.Vector2(r * 0.72, 0),
    new THREE.Vector2(r * 0.86, height * 0.14),
    new THREE.Vector2(r * 0.56, height * 0.24),
    new THREE.Vector2(r * 1.0, height * 0.44),
    new THREE.Vector2(r * 0.85, height * 0.58),
    new THREE.Vector2(r * 0.34, height * 0.72),
    new THREE.Vector2(r * 0.22, height * 0.82),
    new THREE.Vector2(0.015, height)
  ];
  const mesh = new THREE.Mesh(new THREE.LatheGeometry(points, 14), mat);
  mesh.castShadow = true;
  g.add(mesh);
  return g;
}

/**
 * Dravidian Gopuram super-structure with stepped talas, corner kutas,
 * central barrel shalas, projecting panjaras, recessed deity niches,
 * barrel-vaulted top sala roof, and row of golden kalasams.
 */
export function buildGopuramTiers(
  baseWidthZ: number,
  baseDepthX: number,
  baseStartY: number,
  totalTierHeight: number,
  tiers: number,
  kalasamCount: number,
  mats: MaterialLibrary
): THREE.Group {
  const g = new THREE.Group();
  g.position.y = baseStartY;

  const roofH = totalTierHeight * 0.24;
  const tiersH = totalTierHeight - roofH;
  let y = 0;

  const accentMats = [
    mats.gopuramAccentOchre,
    mats.gopuramAccentRed,
    mats.gopuramAccentBlue,
    mats.gopuramAccentSage
  ];

  for (let t = 0; t < tiers; t++) {
    const f0 = 1 - (t / tiers) * 0.42;
    const th = (tiersH / tiers) * (1.06 - t * 0.03);
    const wz = baseWidthZ * f0;
    const dx = baseDepthX * f0;

    // Main tier ivory-cream lime core
    const core = new THREE.Mesh(new THREE.BoxGeometry(dx, th, wz), mats.gopuramIvory);
    core.position.y = y + th * 0.5;
    core.castShadow = true;
    core.receiveShadow = true;
    g.add(core);

    // Molded kapota cornice band with delicate gold trim
    const cornice = new THREE.Mesh(
      new THREE.BoxGeometry(dx + 0.55, th * 0.16, wz + 0.55),
      mats.gopuramIvory
    );
    cornice.position.y = y + th * 0.88;
    cornice.castShadow = true;
    g.add(cornice);

    const goldBand = new THREE.Mesh(
      new THREE.BoxGeometry(dx + 0.62, th * 0.055, wz + 0.62),
      mats.gopuramAccentGold
    );
    goldBand.position.y = y + th * 0.96;
    g.add(goldBand);

    // Corner Kuta square pavilions
    const ks = Math.max(0.7, Math.min(dx, wz) * 0.19);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const kuta = new THREE.Mesh(new THREE.BoxGeometry(ks, th * 0.62, ks), mats.gopuramIvory);
        kuta.position.set(sx * (dx * 0.5 - ks * 0.15), y + th * 0.72, sz * (wz * 0.5 - ks * 0.15));
        kuta.castShadow = true;
        g.add(kuta);
        const cap = new THREE.Mesh(
          new THREE.ConeGeometry(ks * 0.72, th * 0.34, 4),
          mats.gopuramAccentGold
        );
        cap.rotation.y = Math.PI * 0.25;
        cap.position.set(kuta.position.x, y + th * 1.15, kuta.position.z);
        g.add(cap);
      }
    }

    // East & West facade shrines (shala + stylized stucco deity relief silhouettes)
    const nicheCount = Math.max(3, 5 - Math.floor(t / 2) * 2);
    for (const dir of [-1, 1]) {
      for (let i = 0; i < nicheCount; i++) {
        const frac = nicheCount === 1 ? 0 : i / (nicheCount - 1) - 0.5;
        const nz = frac * (wz * 0.72);
        const isCenter = Math.abs(frac) < 0.01;
        const nw = isCenter ? wz * 0.2 : wz * 0.11;
        const nh = th * (isCenter ? 0.78 : 0.64);
        const nd = 0.42;

        const niche = new THREE.Mesh(new THREE.BoxGeometry(nd, nh, nw), mats.gopuramIvory);
        niche.position.set(dir * (dx * 0.5 + nd * 0.35), y + nh * 0.5, nz);
        g.add(niche);

        // Delicate recessed arch & stucco deity figure silhouette
        const figMat = accentMats[(i + t) % accentMats.length];
        const fig = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, nh * 0.56, 8), figMat);
        fig.position.set(dir * (dx * 0.5 + nd * 0.76), y + nh * 0.38, nz);
        g.add(fig);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), mats.gopuramAccentGold);
        head.position.set(dir * (dx * 0.5 + nd * 0.76), y + nh * 0.72, nz);
        g.add(head);

        if (isCenter) {
          // Horseshoe kudu gable crown over central portal niche
          const arch = new THREE.Mesh(
            new THREE.CylinderGeometry(nw * 0.52, nw * 0.52, 0.46, 12, 1, false, 0, Math.PI),
            mats.gopuramAccentGold
          );
          arch.rotation.z = Math.PI * 0.5;
          arch.rotation.y = Math.PI * 0.5;
          arch.position.set(dir * (dx * 0.5 + 0.25), y + nh * 1.02, nz);
          g.add(arch);
        }
      }
    }

    // Side facades (North & South) pilasters & niches
    for (const dir of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const nx = (i - 1) * (dx * 0.28);
        const pil = new THREE.Mesh(
          new THREE.BoxGeometry(dx * 0.12, th * 0.74, 0.35),
          mats.gopuramIvory
        );
        pil.position.set(nx, y + th * 0.37, dir * (wz * 0.5 + 0.14));
        g.add(pil);
        const st = new THREE.Mesh(
          new THREE.CylinderGeometry(0.09, 0.13, th * 0.42, 8),
          accentMats[(i + t + 1) % accentMats.length]
        );
        st.position.set(nx, y + th * 0.36, dir * (wz * 0.5 + 0.32));
        g.add(st);
      }
    }

    y += th;
  }

  // Solid watertight ExtrudeGeometry Barrel-Vaulted Shala roof crown (flush with end gables!)
  const topWz = baseWidthZ * 0.56;
  const topDx = baseDepthX * 0.52;
  const neckH = roofH * 0.24;
  const neck = new THREE.Mesh(
    new THREE.BoxGeometry(topDx * 0.92, neckH, topWz * 0.92),
    mats.gopuramIvory
  );
  neck.position.y = y + neckH * 0.5;
  g.add(neck);

  const vaultR = topDx * 0.48;
  const vaultShape = new THREE.Shape();
  vaultShape.moveTo(-vaultR, 0);
  vaultShape.absarc(0, 0, vaultR, Math.PI, 0, true);
  vaultShape.lineTo(vaultR, 0);
  vaultShape.closePath();

  const vaultGeo = new THREE.ExtrudeGeometry(vaultShape, {
    depth: topWz,
    bevelEnabled: false,
    curveSegments: 24
  });
  vaultGeo.translate(0, 0, -topWz * 0.5);
  const barrel = new THREE.Mesh(vaultGeo, mats.gopuramIvory);
  barrel.position.y = y + neckH;
  barrel.castShadow = true;
  barrel.receiveShadow = true;
  g.add(barrel);

  // Decorative gold spine ridge seated flush onto barrel crown
  const ridge = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.28, topWz * 0.96),
    mats.gopuramAccentGold
  );
  ridge.position.y = y + neckH + vaultR + 0.04;
  g.add(ridge);

  // Flush N/S Kirtimukha golden end-gable arch moldings
  for (const dir of [-1, 1]) {
    const gable = new THREE.Mesh(
      new THREE.TorusGeometry(vaultR, 0.16, 8, 24, Math.PI),
      mats.gopuramAccentGold
    );
    gable.position.set(0, y + neckH, dir * (topWz * 0.5 + 0.02));
    g.add(gable);
    const kirti = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 10, 8),
      mats.goldOrnament
    );
    kirti.scale.set(1.15, 0.9, 0.5);
    kirti.position.set(0, y + neckH + vaultR + 0.08, dir * (topWz * 0.5 + 0.08));
    g.add(kirti);
  }

  // Row of golden kalasams along the crest
  const kalY = ridge.position.y + 0.12;
  for (let i = 0; i < kalasamCount; i++) {
    const f = kalasamCount === 1 ? 0 : i / (kalasamCount - 1) - 0.5;
    const kal = buildKalasam(1.18, mats.goldOrnament);
    kal.position.set(0, kalY, f * (topWz * 0.78));
    g.add(kal);
  }

  return g;
}

/**
 * Standing South Indian brass Kuthuvilakku oil lamp with animated flame
 */
export function buildKuthuvilakku(
  height: number,
  mats: MaterialLibrary,
  registry: AnimatedFlame[],
  withLight = false,
  lightColor = 0xffab4a,
  lightIntensity = 2.6,
  lightDistance = 8.5,
  phase = 0
): THREE.Group {
  const g = new THREE.Group();
  const r = height * 0.17;
  const profile = [
    new THREE.Vector2(r, 0),
    new THREE.Vector2(r * 0.82, height * 0.08),
    new THREE.Vector2(r * 0.22, height * 0.18),
    new THREE.Vector2(r * 0.16, height * 0.5),
    new THREE.Vector2(r * 0.34, height * 0.62),
    new THREE.Vector2(r * 0.16, height * 0.68),
    new THREE.Vector2(r * 0.86, height * 0.82),
    new THREE.Vector2(r * 0.92, height * 0.86),
    new THREE.Vector2(r * 0.18, height * 0.88),
    new THREE.Vector2(r * 0.04, height)
  ];
  const mesh = new THREE.Mesh(new THREE.LatheGeometry(profile, 14), mats.brass);
  mesh.castShadow = true;
  g.add(mesh);

  let light: THREE.PointLight | undefined;
  if (withLight) {
    light = new THREE.PointLight(lightColor, lightIntensity, lightDistance, 2);
    light.position.set(0, height * 0.96, 0);
    g.add(light);
  }
  // 5 radial wick flames around bowl
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    addFlameSprite(
      g,
      Math.cos(a) * r * 0.72,
      height * 0.91,
      Math.sin(a) * r * 0.72,
      height * 0.2,
      phase + i * 1.9,
      i === 0 ? light : undefined,
      registry
    );
  }
  return g;
}

/**
 * Hanging brass deepam oil lamp on chain
 */
export function buildHangingLamp(
  chainLen: number,
  mats: MaterialLibrary,
  registry: AnimatedFlame[],
  withLight = false,
  lightIntensity = 2.4,
  lightDistance = 9,
  phase = 0
): THREE.Group {
  const g = new THREE.Group();
  const chain = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, chainLen, 6),
    mats.brass
  );
  chain.position.y = -chainLen * 0.5;
  g.add(chain);

  const bowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.08, 0.11, 12),
    mats.brass
  );
  bowl.position.y = -chainLen - 0.05;
  g.add(bowl);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.02, 6, 14), mats.goldOrnament);
  rim.rotation.x = Math.PI * 0.5;
  rim.position.y = -chainLen;
  g.add(rim);

  let light: THREE.PointLight | undefined;
  if (withLight) {
    light = new THREE.PointLight(0xffa742, lightIntensity, lightDistance, 2);
    light.position.y = -chainLen + 0.12;
    g.add(light);
  }
  addFlameSprite(g, 0, -chainLen + 0.08, 0, 0.24, phase, light, registry);
  return g;
}

/**
 * Hanging South Indian temple bell (Ghanta)
 */
export function buildTempleBell(scale: number, mats: MaterialLibrary): THREE.Group {
  const g = new THREE.Group();
  const pts = [
    new THREE.Vector2(0.04, 0.62),
    new THREE.Vector2(0.09, 0.54),
    new THREE.Vector2(0.18, 0.4),
    new THREE.Vector2(0.22, 0.2),
    new THREE.Vector2(0.32, 0.03),
    new THREE.Vector2(0.34, 0)
  ].map((p) => new THREE.Vector2(p.x * scale, p.y * scale));
  const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 16), mats.brass);
  body.castShadow = true;
  g.add(body);
  const clapper = new THREE.Mesh(
    new THREE.SphereGeometry(0.07 * scale, 10, 8),
    mats.copperDark
  );
  clapper.position.y = 0.03 * scale;
  g.add(clapper);
  return g;
}

/**
 * Catenary floral Torana garland (marigold, mango leaf & jasmine beads)
 */
export function buildFloralTorana(
  p1: THREE.Vector3,
  p2: THREE.Vector3,
  sag = 0.45,
  count = 16
): THREE.Group {
  const g = new THREE.Group();
  const mid = p1.clone().add(p2).multiplyScalar(0.5);
  mid.y -= sag;
  const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
  const geo = new THREE.SphereGeometry(0.068, 7, 6);
  const colors = [0xff8c1a, 0xffc61a, 0x3b7d32, 0xf6efe0, 0xd94b2b];
  const mats = colors.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85 }));
  for (let i = 0; i <= count; i++) {
    const pt = curve.getPoint(i / count);
    const m = new THREE.Mesh(geo, mats[i % mats.length]);
    m.position.copy(pt);
    g.add(m);
  }
  return g;
}

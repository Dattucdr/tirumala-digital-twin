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

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function configureTex(canvas: HTMLCanvasElement, rx = 1, ry = 1, isColor = true): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = 8;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export interface MaterialLibrary {
  graniteWall: THREE.MeshStandardMaterial;
  graniteDark: THREE.MeshStandardMaterial;
  graniteFloorOuter: THREE.MeshStandardMaterial;
  graniteFloorInner: THREE.MeshStandardMaterial;
  thirunamamWall: THREE.MeshStandardMaterial;
  gopuramIvory: THREE.MeshStandardMaterial;
  gopuramAccentGold: THREE.MeshStandardMaterial;
  gopuramAccentRed: THREE.MeshStandardMaterial;
  gopuramAccentBlue: THREE.MeshStandardMaterial;
  gopuramAccentOchre: THREE.MeshStandardMaterial;
  gopuramAccentSage: THREE.MeshStandardMaterial;
  anandaGold: THREE.MeshStandardMaterial;
  goldOrnament: THREE.MeshStandardMaterial;
  goldBangaruDoor: THREE.MeshStandardMaterial;
  silverVendiDoor: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  panchaloha: THREE.MeshStandardMaterial;
  copperDark: THREE.MeshStandardMaterial;
  steelRail: THREE.MeshStandardMaterial;
  teakWood: THREE.MeshStandardMaterial;
  darkWood: THREE.MeshStandardMaterial;
  inscriptionSlab: THREE.MeshStandardMaterial;
  hundiCloth: THREE.MeshStandardMaterial;
  mirrorPanel: THREE.MeshStandardMaterial;
  deityStone: THREE.MeshStandardMaterial;
  deitySilkCrimson: THREE.MeshStandardMaterial;
  deitySilkGold: THREE.MeshStandardMaterial;
  deityNamamFace: THREE.MeshStandardMaterial;
  rubyGem: THREE.MeshStandardMaterial;
  emeraldGem: THREE.MeshStandardMaterial;
  diamondGem: THREE.MeshStandardMaterial;
  plazaPaving: THREE.MeshStandardMaterial;
  terrainGrass: THREE.MeshStandardMaterial;
  roofTile: THREE.MeshStandardMaterial;
  canopyFabric: THREE.MeshStandardMaterial;
  dispose: () => void;
}

function createGraniteAshlarTextures(seed: number, dark: boolean) {
  const size = 512;
  const rng = mulberry32(seed);
  const [cCol, col] = makeCanvas(size, size);
  const [cBump, bump] = makeCanvas(size, size);
  const [cRough, rough] = makeCanvas(size, size);

  const base = dark ? [62, 58, 54] : [132, 126, 118];
  col.fillStyle = `rgb(${base[0] - 24},${base[1] - 24},${base[2] - 22})`;
  col.fillRect(0, 0, size, size);
  bump.fillStyle = '#202020';
  bump.fillRect(0, 0, size, size);
  rough.fillStyle = '#e6e6e6';
  rough.fillRect(0, 0, size, size);

  const rows = 8;
  const rh = size / rows;
  for (let r = 0; r < rows; r++) {
    const cols = 4;
    const cw = size / cols;
    const off = (r % 2) * (cw * 0.5);
    for (let k = -1; k <= cols; k++) {
      const x = k * cw + off;
      const y = r * rh;
      const v = (rng() - 0.5) * 26;
      const warm = (rng() - 0.4) * 10;
      const rr = Math.min(255, Math.max(0, base[0] + v + warm));
      const gg = Math.min(255, Math.max(0, base[1] + v + warm * 0.4));
      const bb = Math.min(255, Math.max(0, base[2] + v - warm * 0.3));
      col.fillStyle = `rgb(${rr | 0},${gg | 0},${bb | 0})`;
      col.fillRect(x + 2, y + 2, cw - 4, rh - 4);

      // Subtle crystalline granite speckles
      for (let i = 0; i < 160; i++) {
        const sx = x + 3 + rng() * (cw - 6);
        const sy = y + 3 + rng() * (rh - 6);
        const d = (rng() - 0.5) * 44;
        col.fillStyle = `rgba(${d > 0 ? 230 : 25},${d > 0 ? 225 : 22},${d > 0 ? 215 : 20},${Math.abs(d) / 140})`;
        col.fillRect(sx, sy, 1 + rng() * 2.5, 1 + rng() * 2);
      }

      const bv = 165 + ((rng() - 0.5) * 45) | 0;
      bump.fillStyle = `rgb(${bv},${bv},${bv})`;
      bump.fillRect(x + 3, y + 3, cw - 6, rh - 6);

      const rv = dark ? 145 + (rng() * 55) | 0 : 185 + (rng() * 45) | 0;
      rough.fillStyle = `rgb(${rv},${rv},${rv})`;
      rough.fillRect(x + 2, y + 2, cw - 4, rh - 4);
    }
  }

  // Subtle vertical weathering streaks
  for (let i = 0; i < 40; i++) {
    const sx = rng() * size;
    const sw = 3 + rng() * 14;
    const grad = col.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, `rgba(22, 18, 14, ${0.06 + rng() * 0.08})`);
    grad.addColorStop(0.5, 'rgba(22, 18, 14, 0)');
    col.fillStyle = grad;
    col.fillRect(sx, 0, sw, size);
  }

  return {
    map: configureTex(cCol, 2, 1, true),
    bumpMap: configureTex(cBump, 2, 1, false),
    roughnessMap: configureTex(cRough, 2, 1, false)
  };
}

function createFloorTextures(seed: number, inner: boolean) {
  const size = 512;
  const rng = mulberry32(seed);
  const [cCol, col] = makeCanvas(size, size);
  const [cBump, bump] = makeCanvas(size, size);
  const [cRough, rough] = makeCanvas(size, size);

  col.fillStyle = inner ? '#332e29' : '#6f6960';
  col.fillRect(0, 0, size, size);
  bump.fillStyle = '#303030';
  bump.fillRect(0, 0, size, size);
  rough.fillStyle = '#e0e0e0';
  rough.fillRect(0, 0, size, size);

  const n = 4;
  const step = size / n;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const x = c * step;
      const y = r * step;
      const base = inner ? 82 : 148;
      const d = (rng() - 0.5) * 26;
      const w = (rng() - 0.5) * 8;
      col.fillStyle = `rgb(${(base + d + w) | 0},${(base - 3 + d) | 0},${(base - 8 + d - w) | 0})`;
      col.fillRect(x + 2, y + 2, step - 4, step - 4);

      for (let i = 0; i < 220; i++) {
        const px = x + 3 + rng() * (step - 6);
        const py = y + 3 + rng() * (step - 6);
        const s = rng() > 0.5 ? 255 : 20;
        col.fillStyle = `rgba(${s},${s - 4},${s - 8},${0.04 + rng() * 0.08})`;
        col.fillRect(px, py, 2 + rng() * 4, 2 + rng() * 3);
      }

      const bv = 190 + ((rng() - 0.5) * 35) | 0;
      bump.fillStyle = `rgb(${bv},${bv},${bv})`;
      bump.fillRect(x + 3, y + 3, step - 6, step - 6);

      // Barefoot pilgrim wear creates smooth glossy patches on inner granite
      const rv = inner ? 68 + (rng() * 68) | 0 : 128 + (rng() * 65) | 0;
      rough.fillStyle = `rgb(${rv},${rv},${rv})`;
      rough.fillRect(x + 2, y + 2, step - 4, step - 4);
    }
  }

  return {
    map: configureTex(cCol, 6, 6, true),
    bumpMap: configureTex(cBump, 6, 6, false),
    roughnessMap: configureTex(cRough, 6, 6, false)
  };
}

function createThirunamamWallTextures() {
  const size = 512;
  const rng = mulberry32(101);
  const [cCol, col] = makeCanvas(size, size);
  const [cBump, bump] = makeCanvas(size, size);

  const stripes = 8;
  const sw = size / stripes;
  for (let i = 0; i < stripes; i++) {
    // Classic South Indian Vaishnavite alternating ivory-white & terracotta-red stripes
    col.fillStyle = i % 2 === 0 ? '#ede5d2' : '#9f3f2d';
    col.fillRect(i * sw, 0, sw, size);
  }

  // Lime stucco texture & subtle vertical rain patina
  bump.fillStyle = '#999';
  bump.fillRect(0, 0, size, size);
  for (let i = 0; i < 4200; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const v = rng() > 0.5 ? 255 : 40;
    col.fillStyle = `rgba(${v},${v - 10},${v - 20},${0.025 + rng() * 0.04})`;
    col.fillRect(x, y, 2 + rng() * 3, 2 + rng() * 4);
    const bv = 135 + ((rng() - 0.5) * 70) | 0;
    bump.fillStyle = `rgb(${bv},${bv},${bv})`;
    bump.fillRect(x, y, 2, 2);
  }

  // Top & bottom subtle weathering bands
  const gTop = col.createLinearGradient(0, 0, 0, 72);
  gTop.addColorStop(0, 'rgba(38, 28, 20, 0.24)');
  gTop.addColorStop(1, 'rgba(38, 28, 20, 0)');
  col.fillStyle = gTop;
  col.fillRect(0, 0, size, 72);

  const gBot = col.createLinearGradient(0, size - 90, 0, size);
  gBot.addColorStop(0, 'rgba(42, 34, 24, 0)');
  gBot.addColorStop(1, 'rgba(42, 34, 24, 0.28)');
  col.fillStyle = gBot;
  col.fillRect(0, size - 90, size, 90);

  return {
    map: configureTex(cCol, 4, 1, true),
    bumpMap: configureTex(cBump, 4, 1, false)
  };
}

function createHammeredGoldTextures() {
  const size = 512;
  const rng = mulberry32(777);
  const [cCol, col] = makeCanvas(size, size);
  const [cBump, bump] = makeCanvas(size, size);
  const [cRough, rough] = makeCanvas(size, size);

  col.fillStyle = '#e5b243';
  col.fillRect(0, 0, size, size);
  bump.fillStyle = '#808080';
  bump.fillRect(0, 0, size, size);
  rough.fillStyle = '#383838';
  rough.fillRect(0, 0, size, size);

  // Riveted gold-plated copper sheet seams
  const grid = 4;
  const cell = size / grid;
  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      const x = c * cell;
      const y = r * cell;
      const tint = (rng() - 0.5) * 18;
      col.fillStyle = `rgb(${(229 + tint) | 0},${(179 + tint * 0.85) | 0},${(68 + tint * 0.5) | 0})`;
      col.fillRect(x + 2, y + 2, cell - 4, cell - 4);
      col.strokeStyle = 'rgba(112, 70, 14, 0.45)';
      col.lineWidth = 2;
      col.strokeRect(x + 1, y + 1, cell - 2, cell - 2);

      bump.strokeStyle = '#303030';
      bump.lineWidth = 3;
      bump.strokeRect(x + 1, y + 1, cell - 2, cell - 2);

      // Corner rivets
      const rv = [
        [x + 9, y + 9],
        [x + cell - 9, y + 9],
        [x + 9, y + cell - 9],
        [x + cell - 9, y + cell - 9]
      ];
      for (const [rx, ry] of rv) {
        bump.fillStyle = '#e8e8e8';
        bump.beginPath();
        bump.arc(rx, ry, 2.5, 0, Math.PI * 2);
        bump.fill();
        col.fillStyle = '#f8d57a';
        col.beginPath();
        col.arc(rx, ry, 2, 0, Math.PI * 2);
        col.fill();
      }
    }
  }

  // Hammered dimples for warm realistic shimmering reflections
  for (let i = 0; i < 1600; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const rad = 2 + rng() * 5;
    const grad = bump.createRadialGradient(x, y, 0, x, y, rad);
    grad.addColorStop(0, rng() > 0.5 ? 'rgba(220,220,220,0.22)' : 'rgba(60,60,60,0.22)');
    grad.addColorStop(1, 'rgba(128,128,128,0)');
    bump.fillStyle = grad;
    bump.beginPath();
    bump.arc(x, y, rad, 0, Math.PI * 2);
    bump.fill();

    const rVal = 36 + (rng() * 38) | 0;
    rough.fillStyle = `rgba(${rVal},${rVal},${rVal},0.3)`;
    rough.beginPath();
    rough.arc(x, y, rad, 0, Math.PI * 2);
    rough.fill();
  }

  return {
    map: configureTex(cCol, 2, 2, true),
    bumpMap: configureTex(cBump, 2, 2, false),
    roughnessMap: configureTex(cRough, 2, 2, false)
  };
}

function createEmbossedDoorTextures(isGold: boolean) {
  const w = 512;
  const h = 1024;
  const [cCol, col] = makeCanvas(w, h);
  const [cBump, bump] = makeCanvas(w, h);

  col.fillStyle = isGold ? '#d49d34' : '#c6cbd0';
  col.fillRect(0, 0, w, h);
  bump.fillStyle = '#606060';
  bump.fillRect(0, 0, w, h);

  // Outer carved frame border
  const drawFrame = (pad: number, lw: number, color: string, bCol: string) => {
    col.strokeStyle = color;
    col.lineWidth = lw;
    col.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
    bump.strokeStyle = bCol;
    bump.lineWidth = lw;
    bump.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
  };
  drawFrame(18, 22, isGold ? '#9e6914' : '#858b92', '#d0d0d0');
  drawFrame(42, 6, isGold ? '#f6d475' : '#e5eaef', '#f2f2f2');

  // 5 rows × 2 columns of embossed Dashavatara / Vaishnava medallions
  const rows = 5;
  const cols = 2;
  const mx = 74;
  const my = 76;
  const cw = (w - mx * 2) / cols;
  const ch = (h - my * 2) / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = mx + cw * c + cw / 2;
      const cy = my + ch * r + ch / 2;
      const rx = cw * 0.36;
      const ry = ch * 0.38;

      // Recessed square coffer
      col.fillStyle = isGold ? '#ae791b' : '#9aa2a9';
      col.fillRect(mx + cw * c + 12, my + ch * r + 12, cw - 24, ch - 24);
      col.strokeStyle = isGold ? '#f4cf6a' : '#e6ebf0';
      col.lineWidth = 4;
      col.strokeRect(mx + cw * c + 12, my + ch * r + 12, cw - 24, ch - 24);

      bump.fillStyle = '#383838';
      bump.fillRect(mx + cw * c + 12, my + ch * r + 12, cw - 24, ch - 24);
      bump.strokeStyle = '#d8d8d8';
      bump.lineWidth = 5;
      bump.strokeRect(mx + cw * c + 12, my + ch * r + 12, cw - 24, ch - 24);

      // Lotus arch medallion
      const drawLotusArch = (ctx: CanvasRenderingContext2D, fill: string, stroke: string) => {
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Stylized deity silhouette inside medallion
        ctx.fillStyle = stroke;
        ctx.beginPath();
        ctx.arc(cx, cy - ry * 0.34, rx * 0.24, 0, Math.PI * 2); // head/crown
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx - rx * 0.34, cy - ry * 0.1);
        ctx.lineTo(cx + rx * 0.34, cy - ry * 0.1);
        ctx.lineTo(cx + rx * 0.42, cy + ry * 0.56);
        ctx.lineTo(cx - rx * 0.42, cy + ry * 0.56);
        ctx.closePath();
        ctx.fill();
        // Halo ring
        ctx.beginPath();
        ctx.arc(cx, cy - ry * 0.24, rx * 0.48, Math.PI, 0);
        ctx.stroke();
      };
      drawLotusArch(col, isGold ? '#d9a437' : '#bcc3c9', isGold ? '#fae08f' : '#f1f5f8');
      drawLotusArch(bump, '#a8a8a8', '#f5f5f5');
    }
  }

  // Brass/silver studs around border
  for (let i = 0; i <= 14; i++) {
    const sy = 22 + (h - 44) * (i / 14);
    for (const sx of [22, w - 22]) {
      col.fillStyle = isGold ? '#ffe399' : '#f4f7fa';
      col.beginPath();
      col.arc(sx, sy, 6, 0, Math.PI * 2);
      col.fill();
      bump.fillStyle = '#ffffff';
      bump.beginPath();
      bump.arc(sx, sy, 7, 0, Math.PI * 2);
      bump.fill();
    }
  }

  return {
    map: configureTex(cCol, 1, 1, true),
    bumpMap: configureTex(cBump, 1, 1, false)
  };
}

function createInscriptionTexture() {
  const [cCol, col] = makeCanvas(512, 256);
  const [cBump, bump] = makeCanvas(512, 256);
  const rng = mulberry32(409);

  col.fillStyle = '#7e786e';
  col.fillRect(0, 0, 512, 256);
  bump.fillStyle = '#b0b0b0';
  bump.fillRect(0, 0, 512, 256);

  // Carved horizontal Telugu/Tamil-style script strokes
  for (let row = 0; row < 10; row++) {
    const y = 26 + row * 22;
    let x = 22;
    while (x < 485) {
      const gw = 5 + rng() * 9;
      col.strokeStyle = 'rgba(42, 36, 30, 0.72)';
      col.lineWidth = 1.6;
      col.beginPath();
      col.arc(x + gw / 2, y, gw * 0.42, rng() * Math.PI, Math.PI * 1.6 + rng());
      col.stroke();

      bump.strokeStyle = '#383838';
      bump.lineWidth = 2;
      bump.beginPath();
      bump.arc(x + gw / 2, y, gw * 0.42, 0, Math.PI * 1.4);
      bump.stroke();
      x += gw + 3 + rng() * 4;
    }
  }

  col.strokeStyle = '#5c554c';
  col.lineWidth = 8;
  col.strokeRect(4, 4, 504, 248);

  return {
    map: configureTex(cCol, 1, 1, true),
    bumpMap: configureTex(cBump, 1, 1, false)
  };
}

function createDeityNamamFaceTexture() {
  const [c, ctx] = makeCanvas(512, 512);
  // Dark polished Krishna Shila granite face tone
  ctx.fillStyle = '#171513';
  ctx.fillRect(0, 0, 512, 512);

  // Soft warm forehead/cheek sheen hint
  const sheen = ctx.createRadialGradient(256, 260, 20, 256, 260, 210);
  sheen.addColorStop(0, 'rgba(65, 58, 48, 0.45)');
  sheen.addColorStop(1, 'rgba(18, 16, 14, 0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, 512, 512);

  // Iconic broad Tirumala white pachakarpuram Urdhva Pundra Namam
  ctx.fillStyle = '#f8f5ec';
  ctx.beginPath();
  ctx.moveTo(148, 40);
  ctx.lineTo(192, 40);
  ctx.quadraticCurveTo(212, 238, 256, 248);
  ctx.quadraticCurveTo(300, 238, 320, 40);
  ctx.lineTo(364, 40);
  ctx.quadraticCurveTo(352, 272, 256, 286);
  ctx.quadraticCurveTo(160, 272, 148, 40);
  ctx.closePath();
  ctx.fill();

  // Gentle lower nose/arch bridge highlight
  ctx.beginPath();
  ctx.moveTo(234, 262);
  ctx.lineTo(278, 262);
  ctx.lineTo(266, 304);
  ctx.lineTo(246, 304);
  ctx.closePath();
  ctx.fill();

  // Fine vermilion-gold Srichurnam central stroke
  ctx.fillStyle = '#c5382a';
  ctx.beginPath();
  ctx.moveTo(246, 62);
  ctx.lineTo(266, 62);
  ctx.lineTo(262, 264);
  ctx.lineTo(250, 264);
  ctx.closePath();
  ctx.fill();

  // Delicate gold outline & chin pachakarpuram tilakam dot
  ctx.strokeStyle = 'rgba(232, 190, 96, 0.72)';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Compassionate lotus eyes lightly peeking beneath Namam wings
  for (const ex of [200, 312]) {
    ctx.fillStyle = '#12100e';
    ctx.beginPath();
    ctx.ellipse(ex, 294, 30, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f5ede0';
    ctx.beginPath();
    ctx.ellipse(ex, 294, 20, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#18110c';
    ctx.beginPath();
    ctx.arc(ex, 294, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Serene lips & subtle golden chin mark
  ctx.fillStyle = '#3b201b';
  ctx.beginPath();
  ctx.moveTo(214, 392);
  ctx.quadraticCurveTo(256, 382, 298, 392);
  ctx.quadraticCurveTo(256, 412, 214, 392);
  ctx.fill();
  ctx.fillStyle = '#f4efe2';
  ctx.beginPath();
  ctx.arc(256, 434, 8, 0, Math.PI * 2);
  ctx.fill();

  return configureTex(c, 1, 1, true);
}

function createSilkZariTexture(baseColor: string, zariColor: string) {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = zariColor;
  ctx.lineWidth = 3;
  for (let y = 16; y < 256; y += 32) {
    ctx.beginPath();
    for (let x = 0; x <= 256; x += 32) {
      ctx.moveTo(x, y);
      ctx.lineTo(x + 16, y - 10);
      ctx.lineTo(x + 32, y);
      ctx.lineTo(x + 16, y + 10);
      ctx.closePath();
    }
    ctx.stroke();
  }
  ctx.fillStyle = zariColor;
  ctx.fillRect(0, 0, 256, 20);
  ctx.fillRect(0, 236, 256, 20);
  return configureTex(c, 2, 2, true);
}

function createPlazaPavingTextures() {
  const size = 512;
  const rng = mulberry32(99);
  const [cCol, col] = makeCanvas(size, size);
  const [cBump, bump] = makeCanvas(size, size);

  col.fillStyle = '#999083';
  col.fillRect(0, 0, size, size);
  bump.fillStyle = '#404040';
  bump.fillRect(0, 0, size, size);

  const g = 8;
  const s = size / g;
  for (let r = 0; r < g; r++) {
    for (let c = 0; c < g; c++) {
      const off = (r % 2) * (s * 0.5);
      const x = ((c * s + off) % size);
      const d = (rng() - 0.5) * 20;
      col.fillStyle = `rgb(${(162 + d) | 0},${(153 + d) | 0},${(139 + d) | 0})`;
      col.fillRect(c * s + 1.5, r * s + 1.5, s - 3, s - 3);
      if (x > 0) {
        bump.fillStyle = `rgb(${(170 + d) | 0},${(170 + d) | 0},${(170 + d) | 0})`;
        bump.fillRect(c * s + 2, r * s + 2, s - 4, s - 4);
      }
    }
  }
  return {
    map: configureTex(cCol, 28, 28, true),
    bumpMap: configureTex(cBump, 28, 28, false)
  };
}

function createRoofTileTexture() {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#8b432c';
  ctx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 16) {
    ctx.fillStyle = x % 32 === 0 ? '#a15035' : '#733522';
    ctx.fillRect(x, 0, 14, 256);
  }
  for (let y = 0; y < 256; y += 32) {
    ctx.fillStyle = 'rgba(20, 10, 5, 0.35)';
    ctx.fillRect(0, y, 256, 4);
  }
  return configureTex(c, 8, 2, true);
}

export function createMaterialLibrary(): MaterialLibrary {
  const textures: THREE.Texture[] = [];
  const materials: THREE.Material[] = [];

  const trackT = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };
  const trackM = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  const gLight = createGraniteAshlarTextures(12, false);
  const gDark = createGraniteAshlarTextures(34, true);
  const fOuter = createFloorTextures(56, false);
  const fInner = createFloorTextures(78, true);
  const thiru = createThirunamamWallTextures();
  const goldT = createHammeredGoldTextures();
  const bangaru = createEmbossedDoorTextures(true);
  const vendi = createEmbossedDoorTextures(false);
  const insc = createInscriptionTexture();
  const namamFace = createDeityNamamFaceTexture();
  const silkCrim = createSilkZariTexture('#8e1f1c', '#e6b84e');
  const silkGold = createSilkZariTexture('#d8a83c', '#9c261e');
  const plaza = createPlazaPavingTextures();
  const tile = createRoofTileTexture();

  [
    gLight.map, gLight.bumpMap, gLight.roughnessMap,
    gDark.map, gDark.bumpMap, gDark.roughnessMap,
    fOuter.map, fOuter.bumpMap, fOuter.roughnessMap,
    fInner.map, fInner.bumpMap, fInner.roughnessMap,
    thiru.map, thiru.bumpMap,
    goldT.map, goldT.bumpMap, goldT.roughnessMap,
    bangaru.map, bangaru.bumpMap,
    vendi.map, vendi.bumpMap,
    insc.map, insc.bumpMap,
    namamFace, silkCrim, silkGold,
    plaza.map, plaza.bumpMap, tile
  ].forEach(trackT);

  const lib: MaterialLibrary = {
    graniteWall: trackM(new THREE.MeshStandardMaterial({
      map: gLight.map, bumpMap: gLight.bumpMap, bumpScale: 0.06,
      roughnessMap: gLight.roughnessMap, roughness: 0.92, metalness: 0.04
    })),
    graniteDark: trackM(new THREE.MeshStandardMaterial({
      map: gDark.map, bumpMap: gDark.bumpMap, bumpScale: 0.08,
      roughnessMap: gDark.roughnessMap, roughness: 0.85, metalness: 0.06
    })),
    graniteFloorOuter: trackM(new THREE.MeshStandardMaterial({
      map: fOuter.map, bumpMap: fOuter.bumpMap, bumpScale: 0.03,
      roughnessMap: fOuter.roughnessMap, roughness: 0.86, metalness: 0.05
    })),
    graniteFloorInner: trackM(new THREE.MeshStandardMaterial({
      map: fInner.map, bumpMap: fInner.bumpMap, bumpScale: 0.025,
      roughnessMap: fInner.roughnessMap, roughness: 0.56, metalness: 0.12
    })),
    thirunamamWall: trackM(new THREE.MeshStandardMaterial({
      map: thiru.map, bumpMap: thiru.bumpMap, bumpScale: 0.035,
      roughness: 0.88, metalness: 0.02
    })),
    gopuramIvory: trackM(new THREE.MeshStandardMaterial({
      color: 0xf1e8d4, bumpMap: gLight.bumpMap, bumpScale: 0.02,
      roughness: 0.78, metalness: 0.03
    })),
    gopuramAccentGold: trackM(new THREE.MeshStandardMaterial({
      color: 0xe6b44a, roughness: 0.34, metalness: 0.76
    })),
    gopuramAccentRed: trackM(new THREE.MeshStandardMaterial({
      color: 0x9f3f2d, roughness: 0.78, metalness: 0.04
    })),
    gopuramAccentBlue: trackM(new THREE.MeshStandardMaterial({
      color: 0x456982, roughness: 0.75, metalness: 0.05
    })),
    gopuramAccentOchre: trackM(new THREE.MeshStandardMaterial({
      color: 0xc99242, roughness: 0.72, metalness: 0.08
    })),
    gopuramAccentSage: trackM(new THREE.MeshStandardMaterial({
      color: 0x5c7a62, roughness: 0.78, metalness: 0.04
    })),
    anandaGold: trackM(new THREE.MeshStandardMaterial({
      color: 0xffd978,
      map: goldT.map, bumpMap: goldT.bumpMap, bumpScale: 0.04,
      roughnessMap: goldT.roughnessMap, roughness: 0.24, metalness: 0.86,
      emissive: 0x5c3606, emissiveIntensity: 0.24
    })),
    goldOrnament: trackM(new THREE.MeshStandardMaterial({
      color: 0xf7cb5c, roughness: 0.2, metalness: 0.88,
      emissive: 0x4f2f05, emissiveIntensity: 0.2
    })),
    goldBangaruDoor: trackM(new THREE.MeshStandardMaterial({
      map: bangaru.map, bumpMap: bangaru.bumpMap, bumpScale: 0.08,
      roughness: 0.26, metalness: 0.9,
      emissive: 0x2e1b04, emissiveIntensity: 0.1
    })),
    silverVendiDoor: trackM(new THREE.MeshStandardMaterial({
      map: vendi.map, bumpMap: vendi.bumpMap, bumpScale: 0.08,
      roughness: 0.25, metalness: 0.92
    })),
    brass: trackM(new THREE.MeshStandardMaterial({
      color: 0xc89a3c, roughness: 0.32, metalness: 0.88
    })),
    panchaloha: trackM(new THREE.MeshStandardMaterial({
      color: 0x765a36, roughness: 0.38, metalness: 0.82
    })),
    copperDark: trackM(new THREE.MeshStandardMaterial({
      color: 0x5b3b28, roughness: 0.44, metalness: 0.76
    })),
    steelRail: trackM(new THREE.MeshStandardMaterial({
      color: 0xcfd4d9, roughness: 0.24, metalness: 0.92
    })),
    teakWood: trackM(new THREE.MeshStandardMaterial({
      color: 0x5b341d, roughness: 0.78, metalness: 0.05
    })),
    darkWood: trackM(new THREE.MeshStandardMaterial({
      color: 0x331d12, roughness: 0.72, metalness: 0.08
    })),
    inscriptionSlab: trackM(new THREE.MeshStandardMaterial({
      map: insc.map, bumpMap: insc.bumpMap, bumpScale: 0.05,
      roughness: 0.9, metalness: 0.04
    })),
    hundiCloth: trackM(new THREE.MeshStandardMaterial({
      color: 0xeee9dd, roughness: 0.95, metalness: 0.0
    })),
    mirrorPanel: trackM(new THREE.MeshStandardMaterial({
      color: 0xdfe8ec, roughness: 0.05, metalness: 0.98
    })),
    deityStone: trackM(new THREE.MeshStandardMaterial({
      color: 0x1a1715, roughness: 0.3, metalness: 0.16
    })),
    deitySilkCrimson: trackM(new THREE.MeshStandardMaterial({
      map: silkCrim, roughness: 0.65, metalness: 0.18
    })),
    deitySilkGold: trackM(new THREE.MeshStandardMaterial({
      map: silkGold, roughness: 0.42, metalness: 0.62
    })),
    deityNamamFace: trackM(new THREE.MeshStandardMaterial({
      map: namamFace, roughness: 0.42, metalness: 0.1
    })),
    rubyGem: trackM(new THREE.MeshStandardMaterial({
      color: 0xc91a2e, emissive: 0x550810, emissiveIntensity: 0.5,
      roughness: 0.12, metalness: 0.3
    })),
    emeraldGem: trackM(new THREE.MeshStandardMaterial({
      color: 0x1d8a52, emissive: 0x06331b, emissiveIntensity: 0.4,
      roughness: 0.14, metalness: 0.3
    })),
    diamondGem: trackM(new THREE.MeshStandardMaterial({
      color: 0xffffff, emissive: 0xe9e4cf, emissiveIntensity: 0.45,
      roughness: 0.05, metalness: 0.85
    })),
    plazaPaving: trackM(new THREE.MeshStandardMaterial({
      map: plaza.map, bumpMap: plaza.bumpMap, bumpScale: 0.03,
      roughness: 0.88, metalness: 0.03
    })),
    terrainGrass: trackM(new THREE.MeshStandardMaterial({
      color: 0x455a36, roughness: 0.96, metalness: 0.0
    })),
    roofTile: trackM(new THREE.MeshStandardMaterial({
      map: tile, roughness: 0.86, metalness: 0.04
    })),
    canopyFabric: trackM(new THREE.MeshStandardMaterial({
      color: 0xc8a464, roughness: 0.88, metalness: 0.04, side: THREE.DoubleSide
    })),
    dispose: () => {
      textures.forEach((t) => t.dispose());
      materials.forEach((m) => m.dispose());
    }
  };

  return lib;
}

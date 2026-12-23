import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { CAMERA_STOPS, CameraStop, TimeOfDayPreset } from '../data/templeData';
import { createMaterialLibrary } from './materials';
import { AnimatedFlame } from './architecture/helpers';
import { buildExteriorComplex } from './architecture/exterior';
import { buildCourtyardsAndMandapams } from './architecture/courtyards';
import { buildCoreSanctumSequence } from './architecture/sanctum';
import { buildDevoteeQueueSystem } from './crowd/devotees';

export interface DoorLabelProjected {
  door: number;
  label: string;
  x: number;
  y: number;
  visible: boolean;
  interpretive: boolean;
}

export interface EngineCallbacks {
  onProgress: (pct: number, status: string) => void;
  onDoorLabels: (labels: DoorLabelProjected[]) => void;
}

interface TimePresetConfig {
  skyTop: number;
  skyHorizon: number;
  skyBottom: number;
  fogColor: number;
  fogDensity: number;
  sunColor: number;
  sunIntensity: number;
  sunPos: [number, number, number];
  hemiSky: number;
  hemiGround: number;
  hemiIntensity: number;
  exposure: number;
  bloomStrength: number;
  goldEmissive: number;
}

const TIME_PRESETS: Record<TimeOfDayPreset, TimePresetConfig> = {
  dawn: {
    skyTop: 0x26385c,
    skyHorizon: 0xf1a575,
    skyBottom: 0x45352d,
    fogColor: 0xd99e7e,
    fogDensity: 0.0028,
    sunColor: 0xffb880,
    sunIntensity: 1.9,
    sunPos: [140, 38, -28],
    hemiSky: 0xd8a89a,
    hemiGround: 0x423326,
    hemiIntensity: 0.72,
    exposure: 1.08,
    bloomStrength: 0.24,
    goldEmissive: 0.2
  },
  morning: {
    skyTop: 0x3b76b8,
    skyHorizon: 0xd7e3ea,
    skyBottom: 0x7f7768,
    fogColor: 0xcbd5da,
    fogDensity: 0.002,
    sunColor: 0xfff1d6,
    sunIntensity: 2.95,
    sunPos: [115, 96, 54],
    hemiSky: 0xb7d4ee,
    hemiGround: 0x6f5d47,
    hemiIntensity: 0.92,
    exposure: 1.02,
    bloomStrength: 0.16,
    goldEmissive: 0.14
  },
  golden: {
    skyTop: 0x344675,
    skyHorizon: 0xf09b52,
    skyBottom: 0x4f3524,
    fogColor: 0xd9915d,
    fogDensity: 0.0025,
    sunColor: 0xffb162,
    sunIntensity: 2.75,
    sunPos: [-125, 42, 65],
    hemiSky: 0xe6ad7c,
    hemiGround: 0x4a3420,
    hemiIntensity: 0.74,
    exposure: 1.06,
    bloomStrength: 0.25,
    goldEmissive: 0.22
  },
  night: {
    skyTop: 0x0a1022,
    skyHorizon: 0x2c2638,
    skyBottom: 0x181310,
    fogColor: 0x1f1a22,
    fogDensity: 0.0032,
    sunColor: 0xaabbe6,
    sunIntensity: 0.65,
    sunPos: [95, 78, 42],
    hemiSky: 0x4c5678,
    hemiGround: 0x3b2818,
    hemiIntensity: 0.56,
    exposure: 1.24,
    bloomStrength: 0.36,
    goldEmissive: 0.38
  }
};

export class TirumalaSceneManager {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private composer: EffectComposer;
  private bloomPass: UnrealBloomPass;
  private sunLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private skyMat: THREE.ShaderMaterial;
  private pmrem: THREE.PMREMGenerator;
  private envRT: THREE.WebGLRenderTarget | null = null;
  private mats: ReturnType<typeof createMaterialLibrary>;
  private crowd: ReturnType<typeof buildDevoteeQueueSystem>;
  private waterMat: THREE.ShaderMaterial;
  private ekantaCotPivot: THREE.Group;
  private incenseGroup: THREE.Group;
  private dustPoints: THREE.Points;
  private flames: AnimatedFlame[] = [];
  private doorPins: Array<{ door: number; label: string; pos: THREE.Vector3; interpretive: boolean }> = [];
  private showDoorPins = true;

  private clock = new THREE.Clock();
  private rafId = 0;
  private disposed = false;

  // Smooth camera transition state
  private transitionActive = false;
  private transElapsed = 0;
  private transDuration = 1.6;
  private transFromPos = new THREE.Vector3();
  private transToPos = new THREE.Vector3();
  private transFromTarget = new THREE.Vector3();
  private transToTarget = new THREE.Vector3();
  private transFromFov = 50;
  private transToFov = 50;

  // Free walk mode keyboard state
  private exploreMode: 'orbit' | 'walk' = 'orbit';
  private keys = new Set<string>();
  private callbacks: EngineCallbacks;

  constructor(container: HTMLElement, callbacks: EngineCallbacks) {
    this.container = container;
    this.callbacks = callbacks;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    callbacks.onProgress(10, 'Initializing WebGL2 physically-based renderer…');
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0xcbd5da, 0.002);

    this.camera = new THREE.PerspectiveCamera(50, width / height, 0.15, 760);
    const first = CAMERA_STOPS[0];
    this.camera.position.set(...first.position);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.maxDistance = 240;
    this.controls.minDistance = 1.2;
    this.controls.maxPolarAngle = Math.PI * 0.505;
    this.controls.target.set(...first.lookAt);
    this.controls.update();

    this.controls.addEventListener('start', () => {
      this.transitionActive = false;
    });

    // Sky dome gradient shader
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTop: { value: new THREE.Color(0x3b76b8) },
        uHorizon: { value: new THREE.Color(0xd7e3ea) },
        uBottom: { value: new THREE.Color(0x7f7768) },
        uSunDir: { value: new THREE.Vector3(115, 96, 54).normalize() },
        uSunColor: { value: new THREE.Color(0xfff1d6) }
      },
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uTop;
        uniform vec3 uHorizon;
        uniform vec3 uBottom;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        varying vec3 vWorldDir;
        void main() {
          float h = vWorldDir.y;
          vec3 col = h >= 0.0
            ? mix(uHorizon, uTop, pow(h, 0.58))
            : mix(uHorizon, uBottom, pow(-h, 0.45));
          float sunDot = max(dot(normalize(vWorldDir), uSunDir), 0.0);
          col += uSunColor * pow(sunDot, 28.0) * 0.38;
          col += uSunColor * pow(sunDot, 360.0) * 1.1;
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(520, 32, 20), this.skyMat);
    this.scene.add(sky);

    // Primary lights
    this.hemiLight = new THREE.HemisphereLight(0xc2dcf2, 0x9c7b4c, 1.05);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff1d6, 2.95);
    this.sunLight.position.set(115, 96, 54);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 360;
    const sc = 115;
    this.sunLight.shadow.camera.left = -sc;
    this.sunLight.shadow.camera.right = sc;
    this.sunLight.shadow.camera.top = sc;
    this.sunLight.shadow.camera.bottom = -sc;
    this.sunLight.shadow.bias = -0.0005;
    this.sunLight.shadow.normalBias = 0.04;
    this.scene.add(this.sunLight);

    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.pmrem.compileEquirectangularShader();

    callbacks.onProgress(28, 'Synthesizing procedural PBR granite, gold & relief textures…');
    this.mats = createMaterialLibrary();

    callbacks.onProgress(48, 'Constructing Maha Prakaram, Gopurams & Swami Pushkarini…');
    const ext = buildExteriorComplex(this.mats, this.flames);
    this.scene.add(ext.group);
    this.waterMat = ext.waterMaterial;
    this.doorPins.push(...ext.doorPositions);

    callbacks.onProgress(64, 'Assembling Sampangi & Vimana Pradakshinam mandapams…');
    this.scene.add(buildCourtyardsAndMandapams(this.mats, this.flames));

    callbacks.onProgress(78, 'Sculpting seven-door sanctum, Sri Venkateswara Swamy & Ananda Nilayam…');
    const sanctum = buildCoreSanctumSequence(this.mats, this.flames);
    this.scene.add(sanctum.group);
    this.ekantaCotPivot = sanctum.ekantaCotPivot;
    this.incenseGroup = sanctum.incenseGroup;
    this.doorPins.push(...sanctum.doorPositions);
    this.doorPins.sort((a, b) => a.door - b.door);

    callbacks.onProgress(88, 'Populating diverse Darshan queue & devotional crowds…');
    this.crowd = buildDevoteeQueueSystem();
    this.scene.add(this.crowd.group);

    // Subtle floating sacred dust motes catching courtyard sunlight
    const dustCount = 140;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 120;
      dustPos[i * 3 + 1] = 1.6 + Math.random() * 11;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 76;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xffdf9e,
      size: 0.065,
      transparent: true,
      opacity: 0.22,
      depthWrite: false
    });
    this.dustPoints = new THREE.Points(dustGeo, dustMat);
    this.scene.add(this.dustPoints);

    // Post-processing pipeline (restrained warm bloom for Ananda Nilayam gold & oil lamps!)
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.16,
      0.42,
      0.88
    );
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    this.applyTimeOfDay('morning');

    window.addEventListener('resize', this.handleResize);
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);

    callbacks.onProgress(100, 'Ready for Darshan');
    this.animate();
  }

  private rebuildEnvironmentFromSky() {
    if (this.envRT) {
      this.envRT.dispose();
    }
    const envScene = new THREE.Scene();
    const envSky = new THREE.Mesh(
      new THREE.SphereGeometry(20, 20, 12),
      this.skyMat.clone()
    );
    envScene.add(envSky);
    // Warm golden ambient ground bounce so metallic gold Vimana gleams authentically
    const bounce = new THREE.Mesh(
      new THREE.SphereGeometry(18, 12, 8, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
      new THREE.MeshBasicMaterial({ color: 0xa67c3c, side: THREE.BackSide })
    );
    envScene.add(bounce);
    this.envRT = this.pmrem.fromScene(envScene, 0.04);
    this.scene.environment = this.envRT.texture;
    envSky.geometry.dispose();
    (envSky.material as THREE.Material).dispose();
    bounce.geometry.dispose();
    (bounce.material as THREE.Material).dispose();
  }

  public applyTimeOfDay(preset: TimeOfDayPreset) {
    const p = TIME_PRESETS[preset];
    this.skyMat.uniforms.uTop.value.setHex(p.skyTop);
    this.skyMat.uniforms.uHorizon.value.setHex(p.skyHorizon);
    this.skyMat.uniforms.uBottom.value.setHex(p.skyBottom);
    this.skyMat.uniforms.uSunColor.value.setHex(p.sunColor);
    const sDir = new THREE.Vector3(...p.sunPos).normalize();
    this.skyMat.uniforms.uSunDir.value.copy(sDir);
    this.waterMat.uniforms.uSunDir.value.copy(sDir);

    (this.scene.fog as THREE.FogExp2).color.setHex(p.fogColor);
    (this.scene.fog as THREE.FogExp2).density = p.fogDensity;

    this.sunLight.color.setHex(p.sunColor);
    this.sunLight.intensity = p.sunIntensity;
    this.sunLight.position.set(...p.sunPos);

    this.hemiLight.color.setHex(p.hemiSky);
    this.hemiLight.groundColor.setHex(p.hemiGround);
    this.hemiLight.intensity = p.hemiIntensity;

    this.renderer.toneMappingExposure = p.exposure;
    this.bloomPass.strength = p.bloomStrength;
    this.mats.anandaGold.emissiveIntensity = p.goldEmissive;

    this.rebuildEnvironmentFromSky();
  }

  public goToStop(stop: CameraStop, duration = 1.65) {
    this.transFromPos.copy(this.camera.position);
    this.transToPos.set(...stop.position);
    this.transFromTarget.copy(this.controls.target);
    this.transToTarget.set(...stop.lookAt);
    this.transFromFov = this.camera.fov;
    this.transToFov = stop.fov ?? 50;
    this.transElapsed = 0;
    this.transDuration = duration;
    this.transitionActive = true;
  }

  public setCrowdVisible(visible: boolean) {
    this.crowd.setVisible(visible);
  }

  public setDoorPinsVisible(visible: boolean) {
    this.showDoorPins = visible;
    if (!visible) {
      this.callbacks.onDoorLabels([]);
    }
  }

  public setExploreMode(mode: 'orbit' | 'walk') {
    this.exploreMode = mode;
    if (mode === 'walk') {
      // Gently snap toward pedestrian eye height if high up
      if (this.camera.position.y > 4.5) {
        this.camera.position.y = 1.78;
      }
      this.controls.maxDistance = 14;
      this.controls.maxPolarAngle = Math.PI * 0.72;
    } else {
      this.controls.maxDistance = 240;
      this.controls.maxPolarAngle = Math.PI * 0.505;
    }
  }

  private handleResize = () => {
    if (this.disposed) return;
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault();
    }
    this.keys.add(e.key.toLowerCase());
  };

  private handleKeyUp = (e: KeyboardEvent) => {
    this.keys.delete(e.key.toLowerCase());
  };

  private updateKeyboardMove(dt: number) {
    if (this.keys.size === 0) return;
    const speed = (this.keys.has('shift') ? 16 : 6.5) * dt;
    const forward = new THREE.Vector3();
    this.camera.getWorldDirection(forward);
    forward.y = 0;
    if (forward.lengthSq() < 1e-6) return;
    forward.normalize();
    const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();
    const move = new THREE.Vector3();
    if (this.keys.has('w') || this.keys.has('arrowup')) move.add(forward);
    if (this.keys.has('s') || this.keys.has('arrowdown')) move.sub(forward);
    if (this.keys.has('d') || this.keys.has('arrowright')) move.add(right);
    if (this.keys.has('a') || this.keys.has('arrowleft')) move.sub(right);
    if (move.lengthSq() > 0) {
      move.normalize().multiplyScalar(speed);
      this.camera.position.add(move);
      this.controls.target.add(move);
      this.transitionActive = false;
    }
  }

  private projVec = new THREE.Vector3();
  private lastLabelPush = 0;

  private updateDoorLabels(elapsed: number) {
    if (!this.showDoorPins) return;
    if (elapsed - this.lastLabelPush < 0.06) return;
    this.lastLabelPush = elapsed;

    // Hide interior/occluded markers when viewing high aerial shots so pins never poke through roofs
    const isAerial = this.camera.position.y > 14;
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    const candidates: DoorLabelProjected[] = [];
    for (const pin of this.doorPins) {
      if (isAerial && pin.door >= 3) continue;
      // Only show inner doors (4–7) once inside Tirumamani / Bangaru Vakili corridor
      if (pin.door >= 4 && this.camera.position.x > 11.5) continue;
      // Only show Door 3 once past Vendi Vakili
      if (pin.door === 3 && this.camera.position.x > 30) continue;
      // Only show Door 2 once inside Maha Prakaram or near Mahadwaram
      if (pin.door === 2 && this.camera.position.x > 66) continue;

      const dist = this.camera.position.distanceTo(pin.pos);
      if (dist > 44 || dist < 1.5) continue;
      this.projVec.copy(pin.pos).project(this.camera);
      if (this.projVec.z >= -1 && this.projVec.z <= 1) {
        const sx = (this.projVec.x * 0.5 + 0.5) * w;
        const sy = (-this.projVec.y * 0.5 + 0.5) * h - 18;
        if (sx >= 80 && sx <= w - 80 && sy >= 96 && sy <= h - 120) {
          candidates.push({
            door: pin.door,
            label: pin.label,
            x: sx,
            y: sy,
            visible: true,
            interpretive: pin.interpretive
          });
        }
      }
    }
    // Keep only non-overlapping closest pins (max 2 visible at once for clean museum framing!)
    const placed: DoorLabelProjected[] = [];
    for (const c of candidates) {
      if (placed.length >= 2) break;
      const overlaps = placed.some((p) => Math.abs(p.x - c.x) < 165 && Math.abs(p.y - c.y) < 34);
      if (!overlaps) placed.push(c);
    }
    this.callbacks.onDoorLabels(placed);
  }

  private animate = () => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.animate);
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;

    // Smooth camera transition
    if (this.transitionActive) {
      this.transElapsed += dt;
      const t = Math.min(1, this.transElapsed / this.transDuration);
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      this.camera.position.lerpVectors(this.transFromPos, this.transToPos, ease);
      this.controls.target.lerpVectors(this.transFromTarget, this.transToTarget, ease);
      this.camera.fov = THREE.MathUtils.lerp(this.transFromFov, this.transToFov, ease);
      this.camera.updateProjectionMatrix();
      if (t >= 1) this.transitionActive = false;
    }

    this.updateKeyboardMove(dt);
    this.controls.update();

    // Update Swami Pushkarini water ripple shader
    this.waterMat.uniforms.uTime.value = elapsed;

    // Flicker sacred oil lamps & ghee deepams
    for (const f of this.flames) {
      const flick =
        0.88 +
        Math.sin(elapsed * 7.5 + f.phase) * 0.09 +
        Math.sin(elapsed * 16.3 + f.phase * 1.7) * 0.05;
      f.sprite.scale.set(f.baseScale * 0.72 * flick, f.baseScale * 1.18 * (0.94 + (flick - 0.88) * 1.4), 1);
      if (f.light) {
        f.light.intensity = f.baseIntensity * flick;
      }
    }

    // Gentle pendulum sway of Ekanta Seva golden swinging cot inside Sayana Mandapam
    this.ekantaCotPivot.rotation.z = Math.sin(elapsed * 0.95) * 0.032;

    // Subtle rising camphor / incense wisps in Garbhagriha
    for (const child of this.incenseGroup.children) {
      const ph = (child.userData.phase as number) || 0;
      const by = (child.userData.baseY as number) || 1;
      child.position.y = by + Math.sin(elapsed * 0.5 + ph) * 0.25;
      child.position.x += Math.sin(elapsed * 0.32 + ph) * 0.0008;
    }

    // Subtle drifting sunlit dust motes
    this.dustPoints.rotation.y = elapsed * 0.004;

    // Update articulated devotee queue & ambient pilgrims
    this.crowd.update(elapsed, dt);

    // Update projected 3D door markers
    this.updateDoorLabels(elapsed);

    this.composer.render();
  };

  public getCameraSnapshot() {
    return {
      pos: this.camera.position.toArray(),
      target: this.controls.target.toArray()
    };
  }

  public dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    this.controls.dispose();
    this.crowd.dispose();
    this.mats.dispose();
    this.envRT?.dispose();
    this.pmrem.dispose();
    this.composer.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}

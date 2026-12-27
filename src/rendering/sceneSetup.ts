import * as THREE from 'three';
import { SOLAR_PLANETS } from '../config/catalogs';
import { VISUAL_SCALES } from '../config/constants';
import { SimulationState, SolarPlanetConfig } from '../types/simulation';
import { createAtmosphereMaterial } from './atmosphere';
import {
  createDeepSpace,
  DeepSpaceContext,
  disposeDeepSpace,
  refreshDeepSpaceTextures
} from './deepSpace';
import { disposeObjectTree } from './visualLayer';
import {
  createPlanetTexture,
  createSolarPlanetTexture
} from './textures/celestialTextures';
import {
  createDynamicEarthSurface,
  createEarthCloudSurface,
  DynamicEarthSurface,
  renderDynamicEarthTexture,
  renderEarthCloudTexture
} from './textures/earthTextures';
import {
  createAccretionDiskTexture,
  createGlowSpriteTexture,
  createPhotonRingTexture,
  createSolarCoronaTexture,
  createStarDotTexture
} from './textures/effectsTextures';

export interface SolarPlanetEntity {
  config: SolarPlanetConfig;
  mesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshStandardMaterial>;
  texture: THREE.CanvasTexture;
  trail?: TrailBuffer;
  ringsMesh?: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
}

export interface TrailBuffer {
  line: THREE.Line;
  positions: Float32Array;
  capacity: number;
  count: number;
  lastX: number;
  lastY: number;
  lastZ: number;
}

export interface SceneContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  sunLight: THREE.PointLight;
  sunMesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  sunInnerHalo: THREE.Sprite;
  sunCoronaSprite: THREE.Sprite;
  sunOuterAura: THREE.Sprite;
  nebulaInnerMesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  nebulaOuterMesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  blackHoleGroup: THREE.Group;
  blackHoleDisk: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
  intruderMesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  intruderHalo: THREE.Sprite;
  intruderLight: THREE.PointLight;
  intruderTrail: TrailBuffer;
  earthSystemGroup: THREE.Group;
  earthMesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshStandardMaterial>;
  earthCloudMesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshStandardMaterial>;
  earthAtmoMesh: THREE.Mesh<THREE.SphereGeometry, THREE.ShaderMaterial>;
  earthTideBulge: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  moonMesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshStandardMaterial>;
  barycenterMarker: THREE.Mesh;
  hillRingMesh: THREE.Line;
  earthOrbitRing: THREE.Line;
  planetOrbitRings: THREE.Line[];
  earthTrail: TrailBuffer;
  moonTrail: TrailBuffer;
  earthHelioTrail: TrailBuffer;
  planets: SolarPlanetEntity[];
  deepSpace: DeepSpaceContext;
  earthSurface: DynamicEarthSurface;
  earthCloudSurface: DynamicEarthSurface;
  moonTexture: THREE.CanvasTexture;
  dispose: () => void;
}

function createOrbitRing(radiusUnits: number, colorHex: number, opacity: number): THREE.Line {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= 128; i++) {
    const a = (i / 128) * Math.PI * 2;
    points.push(new THREE.Vector3(Math.cos(a) * radiusUnits, 0, -Math.sin(a) * radiusUnits));
  }
  return new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(points),
    new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity })
  );
}

export function createTrail(
  colorHex: number,
  opacity: number,
  capacity = 260
): TrailBuffer {
  const positions = new Float32Array(capacity * 3);
  const geometry = new THREE.BufferGeometry();
  const positionAttr = new THREE.BufferAttribute(positions, 3);
  positionAttr.setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('position', positionAttr);
  geometry.setDrawRange(0, 0);
  const line = new THREE.Line(
    geometry,
    new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity })
  );
  line.frustumCulled = false;
  return {
    line,
    positions,
    capacity,
    count: 0,
    lastX: 0,
    lastY: 0,
    lastZ: 0
  };
}

export function clearTrailBuffer(trail: TrailBuffer): void {
  trail.count = 0;
  trail.line.geometry.setDrawRange(0, 0);
}

export function appendTrailPoint(
  trail: TrailBuffer,
  position: THREE.Vector3,
  minDistance: number,
  maxPoints: number
): void {
  if (trail.count > 0) {
    const dx = position.x - trail.lastX;
    const dy = position.y - trail.lastY;
    const dz = position.z - trail.lastZ;
    if (dx * dx + dy * dy + dz * dz <= minDistance * minDistance) {
      return;
    }
  }
  const limit = Math.min(maxPoints, trail.capacity);
  if (trail.count >= limit) {
    trail.positions.copyWithin(0, 3, limit * 3);
    trail.count = limit - 1;
  }
  const offset = trail.count * 3;
  trail.positions[offset] = position.x;
  trail.positions[offset + 1] = position.y;
  trail.positions[offset + 2] = position.z;
  trail.count++;
  trail.lastX = position.x;
  trail.lastY = position.y;
  trail.lastZ = position.z;
  const positionAttr = trail.line.geometry.getAttribute('position') as THREE.BufferAttribute;
  positionAttr.needsUpdate = true;
  trail.line.geometry.setDrawRange(0, trail.count);
}

export function createSolarScene(
  container: HTMLElement,
  initialIceCover: number,
  signal?: AbortSignal
): SceneContext {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x080e1c);
  const camera = new THREE.PerspectiveCamera(
    48,
    window.innerWidth / window.innerHeight,
    0.1,
    14000
  );

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x080e1c, 1);
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const ambientLight = new THREE.AmbientLight(0x1e293b, 0.65);
  scene.add(ambientLight);

  const sunLight = new THREE.PointLight(0xfffbeb, 3.2, 0, 0);
  sunLight.position.set(0, 0, 0);
  scene.add(sunLight);

  let starDotTexture = createStarDotTexture();
  const deepSpace = createDeepSpace(starDotTexture, renderer.getPixelRatio());
  scene.background = deepSpace.milkyWayCube;
  scene.add(deepSpace.group);

  let sunTexture = createPlanetTexture('sun');
  const sunMesh = new THREE.Mesh(
    new THREE.SphereGeometry(VISUAL_SCALES.SUN_VISUAL_RADIUS, 36, 36),
    new THREE.MeshBasicMaterial({ map: sunTexture, color: 0xffd27d })
  );
  scene.add(sunMesh);

  let innerHaloTexture = createGlowSpriteTexture(
    'rgba(255, 255, 255, 0.95)',
    'rgba(255, 255, 255, 0.42)'
  );
  const sunInnerHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: innerHaloTexture,
      color: 0xffd27d,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false
    })
  );
  sunInnerHalo.scale.set(
    VISUAL_SCALES.SUN_VISUAL_RADIUS * 2.9,
    VISUAL_SCALES.SUN_VISUAL_RADIUS * 2.9,
    1
  );
  scene.add(sunInnerHalo);

  let coronaTexture = createSolarCoronaTexture();
  const sunCoronaSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: coronaTexture,
      color: 0xffd27d,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      opacity: 0.88
    })
  );
  sunCoronaSprite.scale.set(
    VISUAL_SCALES.SUN_VISUAL_RADIUS * 5.6,
    VISUAL_SCALES.SUN_VISUAL_RADIUS * 5.6,
    1
  );
  scene.add(sunCoronaSprite);

  let outerAuraTexture = createGlowSpriteTexture(
    'rgba(255, 255, 255, 0.24)',
    'rgba(255, 255, 255, 0.07)'
  );
  const sunOuterAura = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: outerAuraTexture,
      color: 0xffb36b,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false
    })
  );
  sunOuterAura.scale.set(
    VISUAL_SCALES.SUN_VISUAL_RADIUS * 9.8,
    VISUAL_SCALES.SUN_VISUAL_RADIUS * 9.8,
    1
  );
  scene.add(sunOuterAura);

  const nebulaInnerMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1, 32, 24),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    })
  );
  nebulaInnerMesh.visible = false;
  scene.add(nebulaInnerMesh);

  const nebulaOuterMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1, 32, 24),
    new THREE.MeshBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    })
  );
  nebulaOuterMesh.visible = false;
  scene.add(nebulaOuterMesh);

  const blackHoleGroup = new THREE.Group();
  blackHoleGroup.visible = false;

  const eventHorizonMesh = new THREE.Mesh(
    new THREE.SphereGeometry(2.6, 40, 40),
    new THREE.MeshBasicMaterial({ color: 0x000000 })
  );
  blackHoleGroup.add(eventHorizonMesh);

  let photonRingTexture = createPhotonRingTexture();
  const photonRingSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: photonRingTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false
    })
  );
  photonRingSprite.scale.set(7.8, 7.8, 1);
  blackHoleGroup.add(photonRingSprite);

  let accretionDiskTexture = createAccretionDiskTexture();
  const blackHoleDisk = new THREE.Mesh(
    new THREE.RingGeometry(3.1, 9.2, 72),
    new THREE.MeshBasicMaterial({
      map: accretionDiskTexture,
      side: THREE.DoubleSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.92
    })
  );
  blackHoleDisk.rotation.x = Math.PI / 2 - 0.24;
  blackHoleGroup.add(blackHoleDisk);

  scene.add(blackHoleGroup);

  const intruderMesh = new THREE.Mesh(
    new THREE.SphereGeometry(5.6, 28, 28),
    new THREE.MeshBasicMaterial({ map: sunTexture, color: 0xff7b42 })
  );
  intruderMesh.visible = false;
  scene.add(intruderMesh);

  const intruderHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: innerHaloTexture,
      color: 0xff6b35,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      opacity: 0.9
    })
  );
  intruderHalo.scale.set(25, 25, 1);
  intruderHalo.visible = false;
  scene.add(intruderHalo);

  const intruderLight = new THREE.PointLight(0xff9c6b, 0, 0, 0);
  scene.add(intruderLight);

  const intruderTrail = createTrail(0xff7b42, 0.6, 240);
  scene.add(intruderTrail.line);

  const planetOrbitRings: THREE.Line[] = [];
  const planets: SolarPlanetEntity[] = SOLAR_PLANETS.map((config) => {
    const orbitRing = createOrbitRing(
      config.au * VISUAL_SCALES.AU_TO_UNITS,
      config.colorHex,
      0.22
    );
    planetOrbitRings.push(orbitRing);
    scene.add(orbitRing);
    const texture = createSolarPlanetTexture(config);
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(config.visualRadius, 28, 24),
      new THREE.MeshStandardMaterial({
        map: texture,
        color: 0xffffff,
        emissive: 0x0b1220,
        emissiveIntensity: 0.22,
        roughness: 0.72,
        metalness: 0.04
      })
    );
    let ringsMesh: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial> | undefined;
    if (config.hasRings) {
      ringsMesh = new THREE.Mesh(
        new THREE.RingGeometry(config.visualRadius * 1.35, config.visualRadius * 2.2, 48),
        new THREE.MeshBasicMaterial({
          color: 0xd6c79c,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.55
        })
      );
      ringsMesh.rotation.x = Math.PI / 2.4;
      mesh.add(ringsMesh);
    }
    scene.add(mesh);
    const trail = createTrail(config.colorHex, config.isInnerNBody ? 0.45 : 0.32, 220);
    scene.add(trail.line);
    return { config, mesh, texture, trail, ringsMesh };
  });

  const earthOrbitRing = createOrbitRing(VISUAL_SCALES.AU_TO_UNITS, 0x38bdf8, 0.14);
  scene.add(earthOrbitRing);

  const earthHelioTrail = createTrail(0x38bdf8, 0.65, 260);
  scene.add(earthHelioTrail.line);

  const earthSystemGroup = new THREE.Group();
  scene.add(earthSystemGroup);

  const earthSurface = createDynamicEarthSurface();
  renderDynamicEarthTexture(earthSurface, initialIceCover, 0, 0);

  const earthCloudSurface = createEarthCloudSurface();
  renderEarthCloudTexture(earthCloudSurface, 1.0, 0, 0, 0, 0);

  let moonTexture = createPlanetTexture('moon');

  const earthMesh = new THREE.Mesh(
    new THREE.SphereGeometry(VISUAL_SCALES.EARTH_VISUAL_RADIUS, 36, 36),
    new THREE.MeshStandardMaterial({
      map: earthSurface.texture,
      emissive: 0x0b1729,
      emissiveIntensity: 0.34,
      roughness: 0.68,
      metalness: 0.08
    })
  );
  earthSystemGroup.add(earthMesh);

  const earthCloudMesh = new THREE.Mesh(
    new THREE.SphereGeometry(VISUAL_SCALES.EARTH_VISUAL_RADIUS * 1.022, 36, 36),
    new THREE.MeshStandardMaterial({
      map: earthCloudSurface.texture,
      transparent: true,
      opacity: 0.94,
      depthWrite: false,
      roughness: 0.92,
      metalness: 0.0,
      emissive: 0x0f1c2e,
      emissiveIntensity: 0.22
    })
  );
  earthSystemGroup.add(earthCloudMesh);

  const earthAtmoMesh = new THREE.Mesh(
    new THREE.SphereGeometry(VISUAL_SCALES.EARTH_VISUAL_RADIUS * 1.055, 32, 32),
    createAtmosphereMaterial(0x67b7ff, 0.72, 2.7)
  );
  earthSystemGroup.add(earthAtmoMesh);

  const earthTideBulge = new THREE.Mesh(
    new THREE.SphereGeometry(VISUAL_SCALES.EARTH_VISUAL_RADIUS * 1.03, 24, 24),
    new THREE.MeshBasicMaterial({
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.16,
      wireframe: false
    })
  );
  earthSystemGroup.add(earthTideBulge);

  const moonMesh = new THREE.Mesh(
    new THREE.SphereGeometry(VISUAL_SCALES.MOON_VISUAL_RADIUS, 32, 32),
    new THREE.MeshStandardMaterial({
      map: moonTexture,
      emissive: 0x111827,
      emissiveIntensity: 0.24,
      roughness: 0.78,
      metalness: 0.04
    })
  );
  earthSystemGroup.add(moonMesh);

  const barycenterMarker = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.32, 0),
    new THREE.MeshBasicMaterial({ color: 0xfef08a, wireframe: true })
  );
  earthSystemGroup.add(barycenterMarker);

  const hillPoints: THREE.Vector3[] = [];
  for (let i = 0; i <= 96; i++) {
    const a = (i / 96) * Math.PI * 2;
    hillPoints.push(new THREE.Vector3(Math.cos(a), 0, Math.sin(a)));
  }
  const hillRingMesh = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(hillPoints),
    new THREE.LineBasicMaterial({ color: 0x818cf8, transparent: true, opacity: 0.35 })
  );
  earthSystemGroup.add(hillRingMesh);

  const earthTrail = createTrail(0x34d399, 0.55, 180);
  earthSystemGroup.add(earthTrail.line);

  const moonTrail = createTrail(0x38bdf8, 0.72, 220);
  earthSystemGroup.add(moonTrail.line);

  const context: SceneContext = {
    scene,
    camera,
    renderer,
    sunLight,
    sunMesh,
    sunInnerHalo,
    sunCoronaSprite,
    sunOuterAura,
    nebulaInnerMesh,
    nebulaOuterMesh,
    blackHoleGroup,
    blackHoleDisk,
    intruderMesh,
    intruderHalo,
    intruderLight,
    intruderTrail,
    earthSystemGroup,
    earthMesh,
    earthCloudMesh,
    earthAtmoMesh,
    earthTideBulge,
    moonMesh,
    barycenterMarker,
    hillRingMesh,
    earthOrbitRing,
    planetOrbitRings,
    earthTrail,
    moonTrail,
    earthHelioTrail,
    planets,
    deepSpace,
    earthSurface,
    earthCloudSurface,
    moonTexture,
    dispose: () => {
      disposeDeepSpace(deepSpace);
      scene.background = null;
      starDotTexture.dispose();
      sunTexture.dispose();
      innerHaloTexture.dispose();
      coronaTexture.dispose();
      outerAuraTexture.dispose();
      photonRingTexture.dispose();
      accretionDiskTexture.dispose();
      moonTexture.dispose();
      earthSurface.texture.dispose();
      earthCloudSurface.texture.dispose();
      for (const planet of planets) {
        planet.texture.dispose();
      }
      for (const child of [...scene.children]) {
        disposeObjectTree(child);
      }
      renderer.dispose();
    }
  };

  renderer.domElement.addEventListener(
    'webglcontextlost',
    (event) => {
      event.preventDefault();
    },
    { signal }
  );

  renderer.domElement.addEventListener(
    'webglcontextrestored',
    () => {
      renderer.setClearColor(0x080e1c, 1);

    const oldTextures = [
      starDotTexture,
      sunTexture,
      innerHaloTexture,
      coronaTexture,
      outerAuraTexture,
      photonRingTexture,
      accretionDiskTexture,
      moonTexture
    ];

    starDotTexture = createStarDotTexture();
    refreshDeepSpaceTextures(deepSpace, starDotTexture, scene);

    sunTexture = createPlanetTexture('sun');
    sunMesh.material.map = sunTexture;
    sunMesh.material.needsUpdate = true;
    intruderMesh.material.map = sunTexture;
    intruderMesh.material.needsUpdate = true;

    innerHaloTexture = createGlowSpriteTexture(
      'rgba(255, 255, 255, 0.95)',
      'rgba(255, 255, 255, 0.42)'
    );
    sunInnerHalo.material.map = innerHaloTexture;
    sunInnerHalo.material.needsUpdate = true;
    intruderHalo.material.map = innerHaloTexture;
    intruderHalo.material.needsUpdate = true;

    coronaTexture = createSolarCoronaTexture();
    sunCoronaSprite.material.map = coronaTexture;
    sunCoronaSprite.material.needsUpdate = true;

    outerAuraTexture = createGlowSpriteTexture(
      'rgba(255, 255, 255, 0.24)',
      'rgba(255, 255, 255, 0.07)'
    );
    sunOuterAura.material.map = outerAuraTexture;
    sunOuterAura.material.needsUpdate = true;

    photonRingTexture = createPhotonRingTexture();
    photonRingSprite.material.map = photonRingTexture;
    photonRingSprite.material.needsUpdate = true;

    accretionDiskTexture = createAccretionDiskTexture();
    blackHoleDisk.material.map = accretionDiskTexture;
    blackHoleDisk.material.needsUpdate = true;

    moonTexture = createPlanetTexture('moon');
    moonMesh.material.map = moonTexture;
    moonMesh.material.needsUpdate = true;
    context.moonTexture = moonTexture;

    for (const planet of planets) {
      const oldPlanetTex = planet.texture;
      const nextPlanetTex = createSolarPlanetTexture(planet.config);
      planet.texture = nextPlanetTex;
      planet.mesh.material.map = nextPlanetTex;
      planet.mesh.material.needsUpdate = true;
      oldPlanetTex.dispose();
    }

    earthSurface.texture.needsUpdate = true;
    earthCloudSurface.texture.needsUpdate = true;
      for (const oldTex of oldTextures) {
        oldTex.dispose();
      }
    },
    { signal }
  );

  return context;
}

export function clearHelioTrail(ctx: SceneContext): void {
  clearTrailBuffer(ctx.earthHelioTrail);
}

export function clearIntruderTrail(ctx: SceneContext): void {
  clearTrailBuffer(ctx.intruderTrail);
}

export function clearBinaryTrails(ctx: SceneContext): void {
  clearTrailBuffer(ctx.earthTrail);
  clearTrailBuffer(ctx.moonTrail);
}

export function clearInnerPlanetTrails(ctx: SceneContext): void {
  for (const planet of ctx.planets) {
    if (!planet.trail) {
      continue;
    }
    clearTrailBuffer(planet.trail);
  }
}

export function syncEarthScale(ctx: SceneContext, state: SimulationState): void {
  const oblate = Math.min(0.14, Math.max(0, (state.earthRotationMultiplier - 1.2) * 0.018));
  const r = state.earthRadius;
  ctx.earthMesh.scale.set(r * (1 + oblate), r * (1 - oblate * 0.72), r * (1 + oblate));
  ctx.earthCloudMesh.scale.set(r * (1 + oblate), r * (1 - oblate * 0.72), r * (1 + oblate));
  ctx.earthAtmoMesh.scale.set(r * (1 + oblate), r * (1 - oblate * 0.72), r * (1 + oblate));
  ctx.moonMesh.scale.setScalar(state.moonRadiusMultiplier);
}

export function getMaxSafeLocalOrbitUnits(state: SimulationState): number {
  const earthDist = state.solar.rAU * VISUAL_SCALES.AU_TO_UNITS;
  const sunUnits = Math.max(1.25, state.sun.visualRadiusAU * VISUAL_SCALES.AU_TO_UNITS);
  return Math.max(
    VISUAL_SCALES.EARTH_VISUAL_RADIUS * state.earthRadius + 0.55,
    earthDist - sunUnits - 0.55
  );
}

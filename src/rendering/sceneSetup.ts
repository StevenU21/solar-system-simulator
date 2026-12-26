import * as THREE from 'three';
import { SOLAR_PLANETS } from '../config/catalogs';
import { VISUAL_SCALES } from '../config/constants';
import { SimulationState, SolarPlanetConfig } from '../types/simulation';
import { createAtmosphereMaterial } from './atmosphere';
import {
  createDeepSpace,
  DeepSpaceContext,
  refreshDeepSpaceTextures
} from './deepSpace';
import {
  createAccretionDiskTexture,
  createDynamicEarthSurface,
  createGlowSpriteTexture,
  createPhotonRingTexture,
  createPlanetTexture,
  createSolarCoronaTexture,
  createStarDotTexture,
  DynamicEarthSurface,
  renderDynamicEarthTexture
} from './textures';

export interface SolarPlanetEntity {
  config: SolarPlanetConfig;
  mesh: THREE.Mesh;
  trail?: TrailBuffer;
  saturnRingsMesh?: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
}

export interface TrailBuffer {
  line: THREE.Line;
  points: THREE.Vector3[];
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
  earthAtmoMesh: THREE.Mesh<THREE.SphereGeometry, THREE.ShaderMaterial>;
  earthTideBulge: THREE.Mesh;
  moonMesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshStandardMaterial>;
  barycenterMarker: THREE.Mesh;
  hillRingMesh: THREE.Line;
  earthTrail: TrailBuffer;
  moonTrail: TrailBuffer;
  earthHelioTrail: TrailBuffer;
  planets: SolarPlanetEntity[];
  deepSpace: DeepSpaceContext;
  earthSurface: DynamicEarthSurface;
  moonTexture: THREE.CanvasTexture;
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

function createTrail(colorHex: number, opacity: number): TrailBuffer {
  return {
    line: new THREE.Line(
      new THREE.BufferGeometry(),
      new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity })
    ),
    points: []
  };
}

export function appendTrailPoint(
  trail: TrailBuffer,
  position: THREE.Vector3,
  minDistance: number,
  maxPoints: number
): void {
  if (
    trail.points.length === 0 ||
    trail.points[trail.points.length - 1].distanceTo(position) > minDistance
  ) {
    trail.points.push(position.clone());
    if (trail.points.length > maxPoints) {
      trail.points.shift();
    }
    trail.line.geometry.setFromPoints(trail.points);
  }
}

export function createSolarScene(
  container: HTMLElement,
  initialIceCover: number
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

  const intruderTrail = createTrail(0xff7b42, 0.6);
  scene.add(intruderTrail.line);

  const planets: SolarPlanetEntity[] = SOLAR_PLANETS.map((config) => {
    scene.add(createOrbitRing(config.au * VISUAL_SCALES.AU_TO_UNITS, config.colorHex, 0.22));
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(config.visualRadius, 24, 24),
      new THREE.MeshStandardMaterial({
        color: config.colorHex,
        roughness: 0.75,
        metalness: 0.05
      })
    );
    let saturnRingsMesh: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial> | undefined;
    if (config.hasRings) {
      saturnRingsMesh = new THREE.Mesh(
        new THREE.RingGeometry(config.visualRadius * 1.35, config.visualRadius * 2.2, 48),
        new THREE.MeshBasicMaterial({
          color: 0xd6c79c,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.55
        })
      );
      saturnRingsMesh.rotation.x = Math.PI / 2.4;
      mesh.add(saturnRingsMesh);
    }
    scene.add(mesh);
    const trail = createTrail(config.colorHex, config.isInnerNBody ? 0.45 : 0.32);
    scene.add(trail.line);
    return { config, mesh, trail, saturnRingsMesh };
  });

  scene.add(createOrbitRing(VISUAL_SCALES.AU_TO_UNITS, 0x38bdf8, 0.14));

  const earthHelioTrail = createTrail(0x38bdf8, 0.65);
  scene.add(earthHelioTrail.line);

  const earthSystemGroup = new THREE.Group();
  scene.add(earthSystemGroup);

  const earthSurface = createDynamicEarthSurface();
  renderDynamicEarthTexture(earthSurface, initialIceCover, 0, 0);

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

  const earthTrail = createTrail(0x34d399, 0.55);
  earthSystemGroup.add(earthTrail.line);

  const moonTrail = createTrail(0x38bdf8, 0.72);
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
    earthAtmoMesh,
    earthTideBulge,
    moonMesh,
    barycenterMarker,
    hillRingMesh,
    earthTrail,
    moonTrail,
    earthHelioTrail,
    planets,
    deepSpace,
    earthSurface,
    moonTexture
  };

  renderer.domElement.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
  });

  renderer.domElement.addEventListener('webglcontextrestored', () => {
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

    earthSurface.texture.needsUpdate = true;
    for (const oldTex of oldTextures) {
      oldTex.dispose();
    }
  });

  return context;
}

export function clearHelioTrail(ctx: SceneContext): void {
  ctx.earthHelioTrail.points = [];
  ctx.earthHelioTrail.line.geometry.setFromPoints([]);
}

export function clearIntruderTrail(ctx: SceneContext): void {
  ctx.intruderTrail.points = [];
  ctx.intruderTrail.line.geometry.setFromPoints([]);
}

export function clearBinaryTrails(ctx: SceneContext): void {
  ctx.earthTrail.points = [];
  ctx.moonTrail.points = [];
  ctx.earthTrail.line.geometry.setFromPoints([]);
  ctx.moonTrail.line.geometry.setFromPoints([]);
}

export function clearInnerPlanetTrails(ctx: SceneContext): void {
  for (const planet of ctx.planets) {
    if (!planet.trail) {
      continue;
    }
    planet.trail.points = [];
    planet.trail.line.geometry.setFromPoints([]);
  }
}

export function syncEarthScale(ctx: SceneContext, state: SimulationState): void {
  ctx.earthMesh.scale.setScalar(state.earthRadius);
  ctx.earthAtmoMesh.scale.setScalar(state.earthRadius);
}

export function getMaxSafeLocalOrbitUnits(state: SimulationState): number {
  const earthDist = state.solar.rAU * VISUAL_SCALES.AU_TO_UNITS;
  const sunUnits = Math.max(1.25, state.sun.visualRadiusAU * VISUAL_SCALES.AU_TO_UNITS);
  return Math.max(
    VISUAL_SCALES.EARTH_VISUAL_RADIUS * state.earthRadius + 0.55,
    earthDist - sunUnits - 0.55
  );
}

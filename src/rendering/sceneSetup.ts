import * as THREE from 'three';
import { SOLAR_PLANETS } from '../config/catalogs';
import { PHYSICS_CONSTANTS, VISUAL_SCALES } from '../config/constants';
import { CameraMode, OrbitStatus } from '../config/enums';
import { computeClimateVisualFactors } from '../physics/climateEngine';
import {
  computeTidalMultiplier,
  getCompanionMassEarthUnits,
  getHillRadiusKm,
  getPrimaryMassEarthUnits
} from '../physics/orbitalMath';
import { SimulationState, SolarPlanetConfig } from '../types/simulation';
import { createSeededRandom } from '../utils/random';
import {
  createDynamicEarthSurface,
  createGlowSpriteTexture,
  createPlanetTexture,
  DynamicEarthSurface,
  renderDynamicEarthTexture
} from './textures';

export interface SolarPlanetEntity {
  config: SolarPlanetConfig;
  mesh: THREE.Mesh;
  angle: number;
}

export interface TrailBuffer {
  line: THREE.Line;
  points: THREE.Vector3[];
}

export interface SceneContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  earthSystemGroup: THREE.Group;
  earthMesh: THREE.Mesh;
  earthAtmoMesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  earthTideBulge: THREE.Mesh;
  companionMesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshStandardMaterial>;
  companionAtmoMesh: THREE.Mesh;
  companionTideBulge: THREE.Mesh;
  barycenterMarker: THREE.Mesh;
  hillRingMesh: THREE.Line;
  earthTrail: TrailBuffer;
  companionTrail: TrailBuffer;
  earthHelioTrail: TrailBuffer;
  planets: SolarPlanetEntity[];
  earthSurface: DynamicEarthSurface;
  twinTexture: THREE.CanvasTexture;
  moonTexture: THREE.CanvasTexture;
}

function createStarfield(): THREE.Points {
  const starCount = 2600;
  const positions = new Float32Array(starCount * 3);
  const colors = new Float32Array(starCount * 3);
  const rand = createSeededRandom(12345);

  for (let i = 0; i < starCount; i++) {
    const r = 900 + rand() * 1400;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const tint = rand();
    colors[i * 3] = tint > 0.7 ? 0.85 : 1.0;
    colors[i * 3 + 1] = tint > 0.8 ? 0.92 : 0.95;
    colors[i * 3 + 2] = tint < 0.3 ? 0.82 : 1.0;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({
    size: 2.1,
    vertexColors: true,
    transparent: true,
    opacity: 0.85
  });
  return new THREE.Points(geometry, material);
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

function appendTrailPoint(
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
  const camera = new THREE.PerspectiveCamera(
    48,
    window.innerWidth / window.innerHeight,
    0.1,
    4000
  );

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x05070b, 1);
  container.appendChild(renderer.domElement);

  const ambientLight = new THREE.AmbientLight(0x1e293b, 0.65);
  scene.add(ambientLight);

  const sunLight = new THREE.PointLight(0xfffbeb, 3.2, 0, 0);
  sunLight.position.set(0, 0, 0);
  scene.add(sunLight);

  scene.add(createStarfield());

  const sunMesh = new THREE.Mesh(
    new THREE.SphereGeometry(VISUAL_SCALES.SUN_VISUAL_RADIUS, 36, 36),
    new THREE.MeshBasicMaterial({ map: createPlanetTexture('sun') })
  );
  scene.add(sunMesh);

  const sunGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowSpriteTexture('rgba(254, 240, 138, 0.9)', 'rgba(249, 115, 22, 0.35)'),
      blending: THREE.AdditiveBlending,
      transparent: true
    })
  );
  sunGlow.scale.set(
    VISUAL_SCALES.SUN_VISUAL_RADIUS * 4.4,
    VISUAL_SCALES.SUN_VISUAL_RADIUS * 4.4,
    1
  );
  scene.add(sunGlow);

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
    if (config.hasRings) {
      const saturnRings = new THREE.Mesh(
        new THREE.RingGeometry(config.visualRadius * 1.35, config.visualRadius * 2.2, 48),
        new THREE.MeshBasicMaterial({
          color: 0xd6c79c,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.55
        })
      );
      saturnRings.rotation.x = Math.PI / 2.4;
      mesh.add(saturnRings);
    }
    scene.add(mesh);
    return { config, mesh, angle: config.initialAngle };
  });

  scene.add(createOrbitRing(VISUAL_SCALES.AU_TO_UNITS, 0x38bdf8, 0.14));

  const earthHelioTrail = createTrail(0x38bdf8, 0.65);
  scene.add(earthHelioTrail.line);

  const earthSystemGroup = new THREE.Group();
  scene.add(earthSystemGroup);

  const earthSurface = createDynamicEarthSurface();
  renderDynamicEarthTexture(earthSurface, initialIceCover, 0, 0);

  const twinTexture = createPlanetTexture('twin');
  const moonTexture = createPlanetTexture('moon');

  const earthMesh = new THREE.Mesh(
    new THREE.SphereGeometry(VISUAL_SCALES.EARTH_VISUAL_RADIUS, 36, 36),
    new THREE.MeshStandardMaterial({
      map: earthSurface.texture,
      roughness: 0.68,
      metalness: 0.08
    })
  );
  earthSystemGroup.add(earthMesh);

  const earthAtmoMesh = new THREE.Mesh(
    new THREE.SphereGeometry(VISUAL_SCALES.EARTH_VISUAL_RADIUS * 1.06, 28, 28),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide
    })
  );
  earthSystemGroup.add(earthAtmoMesh);

  const earthTideBulge = new THREE.Mesh(
    new THREE.SphereGeometry(VISUAL_SCALES.EARTH_VISUAL_RADIUS * 1.03, 24, 24),
    new THREE.MeshBasicMaterial({
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.22,
      wireframe: false
    })
  );
  earthSystemGroup.add(earthTideBulge);

  const companionMesh = new THREE.Mesh(
    new THREE.SphereGeometry(VISUAL_SCALES.EARTH_VISUAL_RADIUS, 36, 36),
    new THREE.MeshStandardMaterial({
      map: twinTexture,
      roughness: 0.72,
      metalness: 0.06
    })
  );
  earthSystemGroup.add(companionMesh);

  const companionAtmoMesh = new THREE.Mesh(
    new THREE.SphereGeometry(VISUAL_SCALES.EARTH_VISUAL_RADIUS * 1.06, 28, 28),
    new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide
    })
  );
  earthSystemGroup.add(companionAtmoMesh);

  const companionTideBulge = new THREE.Mesh(
    new THREE.SphereGeometry(VISUAL_SCALES.EARTH_VISUAL_RADIUS * 1.03, 24, 24),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.2
    })
  );
  earthSystemGroup.add(companionTideBulge);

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

  const companionTrail = createTrail(0x38bdf8, 0.72);
  earthSystemGroup.add(companionTrail.line);

  return {
    scene,
    camera,
    renderer,
    earthSystemGroup,
    earthMesh,
    earthAtmoMesh,
    earthTideBulge,
    companionMesh,
    companionAtmoMesh,
    companionTideBulge,
    barycenterMarker,
    hillRingMesh,
    earthTrail,
    companionTrail,
    earthHelioTrail,
    planets,
    earthSurface,
    twinTexture,
    moonTexture
  };
}

export function clearHelioTrail(ctx: SceneContext): void {
  ctx.earthHelioTrail.points = [];
  ctx.earthHelioTrail.line.geometry.setFromPoints([]);
}

export function clearBinaryTrails(ctx: SceneContext): void {
  ctx.earthTrail.points = [];
  ctx.companionTrail.points = [];
  ctx.earthTrail.line.geometry.setFromPoints([]);
  ctx.companionTrail.line.geometry.setFromPoints([]);
}

export function syncCompanionVisuals(ctx: SceneContext, state: SimulationState): void {
  ctx.earthMesh.scale.setScalar(state.earthRadius);
  ctx.earthAtmoMesh.scale.setScalar(state.earthRadius);

  if (state.twinActive) {
    ctx.companionMesh.material.map = ctx.twinTexture;
    ctx.companionMesh.material.needsUpdate = true;
    ctx.companionMesh.scale.setScalar(state.twinRadius);
    ctx.companionAtmoMesh.scale.setScalar(state.twinRadius);
    ctx.companionAtmoMesh.visible = state.status !== OrbitStatus.Collided;
    ctx.companionTideBulge.visible = state.status !== OrbitStatus.Collided;
  } else {
    ctx.companionMesh.material.map = ctx.moonTexture;
    ctx.companionMesh.material.needsUpdate = true;
    const moonScale = VISUAL_SCALES.MOON_VISUAL_RADIUS / VISUAL_SCALES.EARTH_VISUAL_RADIUS;
    ctx.companionMesh.scale.setScalar(moonScale);
    ctx.companionAtmoMesh.visible = false;
    ctx.companionTideBulge.visible = false;
  }
}

export function syncEarthClimateVisuals(ctx: SceneContext, state: SimulationState): void {
  const c = state.climate;
  const { iceCover, heatFactor, dustFactor } = computeClimateVisualFactors(c);

  if (
    Math.abs(iceCover - c.lastTextureIce) > 0.025 ||
    Math.abs(heatFactor - c.lastTextureHeat) > 0.025 ||
    dustFactor > 0.05
  ) {
    renderDynamicEarthTexture(ctx.earthSurface, iceCover, heatFactor, dustFactor);
    c.lastTextureIce = iceCover;
    c.lastTextureHeat = heatFactor;
  }

  const mat = ctx.earthAtmoMesh.material;
  if (heatFactor > 0.35) {
    mat.color.setHex(0xf97316);
    mat.opacity = Math.min(0.45, 0.14 + heatFactor * 0.25);
  } else if (iceCover > 0.65) {
    mat.color.setHex(0xbae6fd);
    mat.opacity = 0.22;
  } else if (dustFactor > 0.25) {
    mat.color.setHex(0x94a3b8);
    mat.opacity = 0.32;
  } else {
    mat.color.setHex(0x38bdf8);
    mat.opacity = Math.max(0.03, Math.min(0.32, 0.16 * c.atmosphere));
  }
}

export function stepSolarPlanets(
  ctx: SceneContext,
  gravityMultiplier: number,
  dtDays: number
): void {
  const sqrtG = Math.sqrt(gravityMultiplier);
  for (const planet of ctx.planets) {
    planet.angle += ((2 * Math.PI) / planet.config.periodDays) * sqrtG * dtDays;
  }
}

export function updateSceneTransforms(ctx: SceneContext, state: SimulationState): void {
  const ex = state.solar.xAU * VISUAL_SCALES.AU_TO_UNITS;
  const ez = state.solar.zAU * VISUAL_SCALES.AU_TO_UNITS;
  ctx.earthSystemGroup.position.set(ex, 0, ez);

  appendTrailPoint(ctx.earthHelioTrail, ctx.earthSystemGroup.position, 1.8, 260);

  for (const planet of ctx.planets) {
    const r = planet.config.au * VISUAL_SCALES.AU_TO_UNITS;
    planet.mesh.position.set(Math.cos(planet.angle) * r, 0, -Math.sin(planet.angle) * r);
    planet.mesh.rotation.y += 0.008;
  }

  const th = state.earthHelioAngle;
  const uRx = Math.cos(th);
  const uRz = -Math.sin(th);
  const uTx = -Math.sin(th);
  const uTz = -Math.cos(th);

  const kmToVis = VISUAL_SCALES.LUNAR_DISTANCE_TO_UNITS / PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM;
  const m1 = getPrimaryMassEarthUnits(state);
  const m2 = getCompanionMassEarthUnits(state);
  const mTot = m1 + m2;

  const relVisX = (state.rel.x * uRx + state.rel.y * uTx) * kmToVis;
  const relVisY = state.rel.z * kmToVis;
  const relVisZ = (state.rel.x * uRz + state.rel.y * uTz) * kmToVis;

  const earthFactor = -m2 / mTot;
  const companionFactor = m1 / mTot;

  if (state.status !== OrbitStatus.Collided) {
    ctx.earthMesh.position.set(
      relVisX * earthFactor,
      relVisY * earthFactor,
      relVisZ * earthFactor
    );
    ctx.earthAtmoMesh.position.copy(ctx.earthMesh.position);
    ctx.earthTideBulge.position.copy(ctx.earthMesh.position);

    ctx.companionMesh.position.set(
      relVisX * companionFactor,
      relVisY * companionFactor,
      relVisZ * companionFactor
    );
    ctx.companionAtmoMesh.position.copy(ctx.companionMesh.position);
    ctx.companionTideBulge.position.copy(ctx.companionMesh.position);

    const currDistDL = Math.max(
      0.25,
      Math.hypot(state.rel.x, state.rel.y, state.rel.z) / PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM
    );
    const tideMult = computeTidalMultiplier(state, currDistDL);
    const bulgeStretch = 1.0 + Math.min(0.45, Math.log10(1 + tideMult) * 0.14);
    ctx.earthTideBulge.scale.set(
      state.earthRadius,
      state.earthRadius,
      state.earthRadius * bulgeStretch
    );
    ctx.earthTideBulge.lookAt(ctx.companionMesh.getWorldPosition(new THREE.Vector3()));

    if (state.twinActive) {
      const twinTide =
        state.status === OrbitStatus.Ruptured
          ? 0
          : (state.gravityMultiplier *
              (m1 * PHYSICS_CONSTANTS.EARTH_TO_MOON_MASS_RATIO) *
              state.twinRadius) /
            Math.pow(currDistDL, 3);
      const twinStretch = 1.0 + Math.min(0.45, Math.log10(1 + twinTide) * 0.14);
      ctx.companionTideBulge.scale.set(
        state.twinRadius,
        state.twinRadius,
        state.twinRadius * twinStretch
      );
      ctx.companionTideBulge.lookAt(ctx.earthMesh.getWorldPosition(new THREE.Vector3()));
    }

    ctx.earthMesh.rotation.y += 0.012;
    ctx.companionMesh.rotation.y += 0.01;

    appendTrailPoint(ctx.earthTrail, ctx.earthMesh.position, 0.25, 180);
    appendTrailPoint(ctx.companionTrail, ctx.companionMesh.position, 0.25, 220);
  }

  const rHillVis = getHillRadiusKm(state) * kmToVis;
  ctx.hillRingMesh.scale.setScalar(Math.min(180, rHillVis));
  ctx.hillRingMesh.visible = state.cameraMode === CameraMode.Earth && !state.solar.escaped;
  ctx.barycenterMarker.rotation.y += 0.025;
  ctx.barycenterMarker.visible = state.cameraMode === CameraMode.Earth;
}

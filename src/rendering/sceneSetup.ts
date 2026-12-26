import * as THREE from 'three';
import { SOLAR_PLANETS } from '../config/catalogs';
import { PHYSICS_CONSTANTS, VISUAL_SCALES } from '../config/constants';
import { CameraMode, OrbitStatus, SolarPhase } from '../config/enums';
import { computeClimateVisualFactors } from '../physics/climateEngine';
import {
  computeTidalMultiplier,
  getHillRadiusKm
} from '../physics/orbitalMath';
import { SimulationState, SolarPlanetConfig } from '../types/simulation';
import { createSeededRandom } from '../utils/random';
import { createAtmosphereMaterial, updateAtmosphereMaterial } from './atmosphere';
import {
  createDynamicEarthSurface,
  createGlowSpriteTexture,
  createPlanetTexture,
  createSolarCoronaTexture,
  createStarDotTexture,
  DynamicEarthSurface,
  renderDynamicEarthTexture,
  renderPostCollisionEarthTexture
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
  earthSurface: DynamicEarthSurface;
  moonTexture: THREE.CanvasTexture;
}

function buildStarLayer(
  count: number,
  size: number,
  opacity: number,
  minRadius: number,
  radiusSpan: number,
  seed: number,
  dotTexture: THREE.CanvasTexture
): THREE.Points {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const rand = createSeededRandom(seed);

  for (let i = 0; i < count; i++) {
    const r = minRadius + rand() * radiusSpan;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const tint = rand();
    if (tint < 0.22) {
      colors[i * 3] = 0.78;
      colors[i * 3 + 1] = 0.88;
      colors[i * 3 + 2] = 1.0;
    } else if (tint > 0.84) {
      colors[i * 3] = 1.0;
      colors[i * 3 + 1] = 0.9;
      colors[i * 3 + 2] = 0.76;
    } else {
      const lum = 0.78 + rand() * 0.22;
      colors[i * 3] = lum;
      colors[i * 3 + 1] = lum;
      colors[i * 3 + 2] = Math.min(1.0, lum + 0.04);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({
    size,
    map: dotTexture,
    vertexColors: true,
    transparent: true,
    opacity,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  return new THREE.Points(geometry, material);
}

function createStarfield(dotTexture: THREE.CanvasTexture): {
  group: THREE.Group;
  materials: THREE.PointsMaterial[];
} {
  const group = new THREE.Group();
  const farLayer = buildStarLayer(2400, 2.0, 0.62, 950, 1450, 12345, dotTexture);
  const nearLayer = buildStarLayer(340, 4.2, 0.92, 850, 1100, 67890, dotTexture);
  group.add(farLayer);
  group.add(nearLayer);
  return {
    group,
    materials: [
      farLayer.material as THREE.PointsMaterial,
      nearLayer.material as THREE.PointsMaterial
    ]
  };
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
  scene.background = new THREE.Color(0x080e1c);
  const camera = new THREE.PerspectiveCamera(
    48,
    window.innerWidth / window.innerHeight,
    0.1,
    6500
  );

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x080e1c, 1);
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const ambientLight = new THREE.AmbientLight(0x1e293b, 0.65);
  scene.add(ambientLight);

  const sunLight = new THREE.PointLight(0xfffbeb, 3.2, 0, 0);
  sunLight.position.set(0, 0, 0);
  scene.add(sunLight);

  let starDotTexture = createStarDotTexture();
  const starfield = createStarfield(starDotTexture);
  scene.add(starfield.group);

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
      moonTexture
    ];

    starDotTexture = createStarDotTexture();
    for (const mat of starfield.materials) {
      mat.map = starDotTexture;
      mat.needsUpdate = true;
    }

    sunTexture = createPlanetTexture('sun');
    sunMesh.material.map = sunTexture;
    sunMesh.material.needsUpdate = true;

    innerHaloTexture = createGlowSpriteTexture(
      'rgba(255, 255, 255, 0.95)',
      'rgba(255, 255, 255, 0.42)'
    );
    sunInnerHalo.material.map = innerHaloTexture;
    sunInnerHalo.material.needsUpdate = true;

    coronaTexture = createSolarCoronaTexture();
    sunCoronaSprite.material.map = coronaTexture;
    sunCoronaSprite.material.needsUpdate = true;

    outerAuraTexture = createGlowSpriteTexture(
      'rgba(255, 255, 255, 0.24)',
      'rgba(255, 255, 255, 0.07)'
    );
    sunOuterAura.material.map = outerAuraTexture;
    sunOuterAura.material.needsUpdate = true;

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

export function syncSolarVisuals(ctx: SceneContext, state: SimulationState): void {
  const sun = state.sun;
  const sunUnits = Math.max(2.0, sun.visualRadiusAU * VISUAL_SCALES.AU_TO_UNITS);
  ctx.sunMesh.scale.setScalar(sunUnits / VISUAL_SCALES.SUN_VISUAL_RADIUS);
  ctx.sunMesh.material.color.setHex(sun.colorHex);

  const isExpanded = sun.visualRadiusAU > 0.35;
  const isDwarf = sun.phase === SolarPhase.WhiteDwarf;
  const innerMult = isExpanded ? 2.15 : isDwarf ? 4.4 : 2.9;
  const coronaMult = isExpanded ? 3.2 : isDwarf ? 8.2 : 5.6;
  const outerMult = isExpanded ? 4.4 : isDwarf ? 12.0 : 9.8;

  ctx.sunInnerHalo.scale.set(sunUnits * innerMult, sunUnits * innerMult, 1);
  ctx.sunInnerHalo.material.color.setHex(sun.colorHex);
  ctx.sunCoronaSprite.scale.set(sunUnits * coronaMult, sunUnits * coronaMult, 1);
  ctx.sunCoronaSprite.material.color.setHex(sun.colorHex);
  ctx.sunOuterAura.scale.set(sunUnits * outerMult, sunUnits * outerMult, 1);
  ctx.sunOuterAura.material.color.setHex(sun.colorHex);

  if (sun.phase === SolarPhase.RedGiant) {
    ctx.sunLight.color.setHex(0xffb088);
  } else if (sun.phase === SolarPhase.WhiteDwarf) {
    ctx.sunLight.color.setHex(0xdbeafe);
  } else {
    ctx.sunLight.color.setHex(0xfffbeb);
  }
  ctx.sunLight.intensity = sun.lightIntensity;

  const showNebula = sun.nebulaProgress > 0.005;
  ctx.nebulaInnerMesh.visible = showNebula;
  ctx.nebulaOuterMesh.visible = showNebula;
  if (showNebula) {
    const t = Math.max(0, Math.min(1, (sun.elapsedYears - 330) / 170));
    const innerR = 18 + 260 * t;
    const outerR = 28 + 410 * t;
    ctx.nebulaInnerMesh.scale.set(innerR, innerR * 0.86, innerR);
    ctx.nebulaOuterMesh.scale.set(outerR, outerR * 0.92, outerR);
    ctx.nebulaInnerMesh.material.opacity = 0.18 * sun.nebulaProgress;
    ctx.nebulaOuterMesh.material.opacity = 0.14 * sun.nebulaProgress;
    ctx.nebulaInnerMesh.rotation.y += 0.0014;
    ctx.nebulaOuterMesh.rotation.y -= 0.0009;
  }

  for (const planet of ctx.planets) {
    if (planet.saturnRingsMesh) {
      planet.saturnRingsMesh.material.opacity = 0.55 * sun.saturnRingIntegrity;
    }
  }
}

export function syncEarthClimateVisuals(ctx: SceneContext, state: SimulationState): void {
  const c = state.climate;
  const isCollided = state.status === OrbitStatus.Collided;
  const { iceCover, heatFactor, dustFactor, magmaFactor } = computeClimateVisualFactors(state);

  if (isCollided) {
    if (
      Math.abs(magmaFactor - c.lastTextureHeat) > 0.02 ||
      Math.abs(iceCover - c.lastTextureIce) > 0.02 ||
      Math.abs(c.liquidWater - c.lastTextureWater) > 0.02 ||
      Math.abs(c.lifeProb - c.lastTextureLife) > 2.5 ||
      c.lastTextureWater < 0
    ) {
      renderPostCollisionEarthTexture(
        ctx.earthSurface,
        magmaFactor,
        iceCover,
        c.liquidWater,
        c.lifeProb
      );
      c.lastTextureHeat = magmaFactor;
      c.lastTextureIce = iceCover;
      c.lastTextureWater = c.liquidWater;
      c.lastTextureLife = c.lifeProb;
    }

    if (magmaFactor > 0.005) {
      ctx.earthMesh.material.emissive.setHex(0xd9380a);
      ctx.earthMesh.material.emissiveIntensity = magmaFactor * 1.1;
    } else {
      ctx.earthMesh.material.emissive.setHex(0x0b1729);
      ctx.earthMesh.material.emissiveIntensity = 0.28;
    }

    if (magmaFactor > 0.08) {
      updateAtmosphereMaterial(
        ctx.earthAtmoMesh.material,
        0xf97316,
        0.35 + magmaFactor * 0.55
      );
    } else if (iceCover > 0.5) {
      updateAtmosphereMaterial(ctx.earthAtmoMesh.material, 0xbae6fd, 0.72);
    } else if (c.liquidWater > 0.2) {
      updateAtmosphereMaterial(ctx.earthAtmoMesh.material, 0x5eb8ff, 0.62);
    } else if (c.atmosphere > 0.35) {
      updateAtmosphereMaterial(ctx.earthAtmoMesh.material, 0x94a3b8, 0.48);
    } else {
      updateAtmosphereMaterial(ctx.earthAtmoMesh.material, 0x64748b, 0.18);
    }
    return;
  }

  if (magmaFactor > 0.005) {
    ctx.earthMesh.material.emissive.setHex(0xd9380a);
    ctx.earthMesh.material.emissiveIntensity = magmaFactor * 1.15;
  } else {
    ctx.earthMesh.material.emissive.setHex(0x0b1729);
    ctx.earthMesh.material.emissiveIntensity = 0.34;
  }

  if (
    Math.abs(iceCover - c.lastTextureIce) > 0.025 ||
    Math.abs(heatFactor - c.lastTextureHeat) > 0.025 ||
    dustFactor > 0.05
  ) {
    renderDynamicEarthTexture(ctx.earthSurface, iceCover, heatFactor, dustFactor);
    c.lastTextureIce = iceCover;
    c.lastTextureHeat = heatFactor;
  }

  if (magmaFactor > 0.05) {
    updateAtmosphereMaterial(
      ctx.earthAtmoMesh.material,
      0xf97316,
      Math.min(0.9, 0.32 + magmaFactor * 0.52)
    );
  } else if (heatFactor > 0.35) {
    updateAtmosphereMaterial(
      ctx.earthAtmoMesh.material,
      0xf97316,
      Math.min(0.92, 0.52 + heatFactor * 0.36)
    );
  } else if (iceCover > 0.65) {
    updateAtmosphereMaterial(ctx.earthAtmoMesh.material, 0xbae6fd, 0.78);
  } else if (dustFactor > 0.25) {
    updateAtmosphereMaterial(ctx.earthAtmoMesh.material, 0x94a3b8, 0.7);
  } else {
    updateAtmosphereMaterial(
      ctx.earthAtmoMesh.material,
      0x67b7ff,
      Math.max(0.24, Math.min(0.88, 0.72 * c.atmosphere))
    );
  }
}

export function updateSceneTransforms(ctx: SceneContext, state: SimulationState): void {
  syncSolarVisuals(ctx, state);
  ctx.sunMesh.rotation.y += 0.002;
  ctx.sunCoronaSprite.material.rotation += 0.0008;

  const ex = state.solar.xAU * VISUAL_SCALES.AU_TO_UNITS;
  const ez = state.solar.zAU * VISUAL_SCALES.AU_TO_UNITS;
  ctx.earthSystemGroup.visible = !state.solar.engulfed;
  ctx.earthSystemGroup.position.set(ex, 0, ez);

  if (!state.solar.engulfed) {
    appendTrailPoint(ctx.earthHelioTrail, ctx.earthSystemGroup.position, 1.8, 260);
  }

  for (let i = 0; i < ctx.planets.length; i++) {
    const planet = ctx.planets[i];
    const body = state.solarPlanets[i];
    planet.mesh.visible = !body.engulfed;
    if (planet.trail) {
      planet.trail.line.visible = !body.engulfed;
    }
    if (body.engulfed) {
      continue;
    }
    planet.mesh.position.set(
      body.xAU * VISUAL_SCALES.AU_TO_UNITS,
      0,
      body.zAU * VISUAL_SCALES.AU_TO_UNITS
    );
    planet.mesh.rotation.y += 0.008;
    if (planet.trail) {
      appendTrailPoint(planet.trail, planet.mesh.position, 2.2, 220);
    }
  }

  const th = state.earthHelioAngle;
  const uRx = Math.cos(th);
  const uRz = -Math.sin(th);
  const uTx = -Math.sin(th);
  const uTz = -Math.cos(th);

  const kmToVis = VISUAL_SCALES.LUNAR_DISTANCE_TO_UNITS / PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM;
  const m1 = state.earthMass;
  const m2 = PHYSICS_CONSTANTS.MOON_MASS_IN_EARTH_MASSES;
  const mTot = m1 + m2;

  const relVisX = (state.rel.x * uRx + state.rel.y * uTx) * kmToVis;
  const relVisY = state.rel.z * kmToVis;
  const relVisZ = (state.rel.x * uRz + state.rel.y * uTz) * kmToVis;

  const earthFactor = -m2 / mTot;
  const moonFactor = m1 / mTot;

  if (state.status !== OrbitStatus.Collided) {
    ctx.earthMesh.position.set(
      relVisX * earthFactor,
      relVisY * earthFactor,
      relVisZ * earthFactor
    );
    ctx.earthAtmoMesh.position.copy(ctx.earthMesh.position);
    ctx.earthTideBulge.position.copy(ctx.earthMesh.position);

    ctx.moonMesh.position.set(
      relVisX * moonFactor,
      relVisY * moonFactor,
      relVisZ * moonFactor
    );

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
    ctx.earthTideBulge.lookAt(ctx.moonMesh.getWorldPosition(new THREE.Vector3()));

    ctx.earthMesh.rotation.y += 0.012;
    ctx.moonMesh.rotation.y += 0.01;

    appendTrailPoint(ctx.earthTrail, ctx.earthMesh.position, 0.25, 180);
    appendTrailPoint(ctx.moonTrail, ctx.moonMesh.position, 0.25, 220);
  } else {
    ctx.earthMesh.position.set(0, 0, 0);
    ctx.earthAtmoMesh.position.set(0, 0, 0);
    ctx.earthMesh.rotation.y += 0.018;
  }

  const rHillVis = getHillRadiusKm(state) * kmToVis;
  ctx.hillRingMesh.scale.setScalar(Math.min(180, rHillVis));
  ctx.hillRingMesh.visible = state.cameraMode === CameraMode.Earth && !state.solar.escaped;
  ctx.barycenterMarker.rotation.y += 0.025;
  ctx.barycenterMarker.visible = state.cameraMode === CameraMode.Earth;
}

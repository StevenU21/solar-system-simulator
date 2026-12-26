import * as THREE from 'three';
import { VISUAL_SCALES } from '../config/constants';
import { OrbitStatus } from '../config/enums';
import { computeClimateVisualFactors } from '../physics/climateEngine';
import { SimulationState } from '../types/simulation';
import { SceneContext } from './sceneSetup';
import { createGlowSpriteTexture } from './textures';

export interface AsteroidImpactVisuals {
  rootGroup: THREE.Group;
  asteroidMesh: THREE.Mesh<THREE.DodecahedronGeometry, THREE.MeshStandardMaterial>;
  entryGlowSprite: THREE.Sprite;
  entryTrailLine: THREE.Line;
  entryTrailPoints: THREE.Vector3[];
  impactLight: THREE.PointLight;
  fireballMesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  shockwaveRing: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
  craterGlowMesh: THREE.Mesh<THREE.CircleGeometry, THREE.MeshBasicMaterial>;
  dustShellMesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshStandardMaterial>;
}

const Z_AXIS = new THREE.Vector3(0, 0, 1);
const UP_AXIS = new THREE.Vector3(0, 1, 0);
const normalScratch = new THREE.Vector3();
const rotatedNormalScratch = new THREE.Vector3();
const tangentScratch = new THREE.Vector3();
const approachScratch = new THREE.Vector3();
const surfaceScratch = new THREE.Vector3();

export function createAsteroidImpactVisuals(ctx: SceneContext): AsteroidImpactVisuals {
  const rootGroup = new THREE.Group();
  ctx.earthSystemGroup.add(rootGroup);

  const asteroidMesh = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.28, 1),
    new THREE.MeshStandardMaterial({
      color: 0x57534e,
      emissive: 0xea580c,
      emissiveIntensity: 0.7,
      roughness: 0.9
    })
  );
  asteroidMesh.visible = false;
  rootGroup.add(asteroidMesh);

  let entryGlowTexture = createGlowSpriteTexture(
    'rgba(255, 240, 190, 0.95)',
    'rgba(249, 115, 22, 0.45)'
  );
  const entryGlowSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: entryGlowTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      opacity: 0.85
    })
  );
  entryGlowSprite.scale.set(1.8, 1.8, 1);
  entryGlowSprite.visible = false;
  rootGroup.add(entryGlowSprite);

  const entryTrailLine = new THREE.Line(
    new THREE.BufferGeometry(),
    new THREE.LineBasicMaterial({
      color: 0xfb923c,
      transparent: true,
      opacity: 0.85
    })
  );
  entryTrailLine.visible = false;
  rootGroup.add(entryTrailLine);

  const impactLight = new THREE.PointLight(0xffedd5, 0, 24, 0);
  rootGroup.add(impactLight);

  const fireballMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 20, 20),
    new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  fireballMesh.visible = false;
  rootGroup.add(fireballMesh);

  const shockwaveRing = new THREE.Mesh(
    new THREE.RingGeometry(0.18, 0.34, 40),
    new THREE.MeshBasicMaterial({
      color: 0xf97316,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  shockwaveRing.visible = false;
  rootGroup.add(shockwaveRing);

  const craterGlowMesh = new THREE.Mesh(
    new THREE.CircleGeometry(0.24, 24),
    new THREE.MeshBasicMaterial({
      color: 0xfb923c,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  craterGlowMesh.visible = false;
  rootGroup.add(craterGlowMesh);

  const dustShellMesh = new THREE.Mesh(
    new THREE.SphereGeometry(VISUAL_SCALES.EARTH_VISUAL_RADIUS * 1.07, 28, 28),
    new THREE.MeshStandardMaterial({
      color: 0x5c534a,
      emissive: 0x2c2520,
      emissiveIntensity: 0.25,
      transparent: true,
      opacity: 0,
      roughness: 0.95,
      depthWrite: false
    })
  );
  dustShellMesh.visible = false;
  rootGroup.add(dustShellMesh);

  ctx.renderer.domElement.addEventListener('webglcontextrestored', () => {
    const oldTex = entryGlowTexture;
    entryGlowTexture = createGlowSpriteTexture(
      'rgba(255, 240, 190, 0.95)',
      'rgba(249, 115, 22, 0.45)'
    );
    entryGlowSprite.material.map = entryGlowTexture;
    entryGlowSprite.material.needsUpdate = true;
    oldTex.dispose();
  });

  return {
    rootGroup,
    asteroidMesh,
    entryGlowSprite,
    entryTrailLine,
    entryTrailPoints: [],
    impactLight,
    fireballMesh,
    shockwaveRing,
    craterGlowMesh,
    dustShellMesh
  };
}

export function clearAsteroidImpactVisuals(visuals: AsteroidImpactVisuals): void {
  visuals.asteroidMesh.visible = false;
  visuals.entryGlowSprite.visible = false;
  visuals.entryTrailLine.visible = false;
  visuals.entryTrailPoints = [];
  visuals.entryTrailLine.geometry.setFromPoints([]);
  visuals.impactLight.intensity = 0;
  visuals.fireballMesh.visible = false;
  visuals.shockwaveRing.visible = false;
  visuals.craterGlowMesh.visible = false;
  visuals.dustShellMesh.visible = false;
  visuals.dustShellMesh.material.opacity = 0;
}

export function updateAsteroidImpactVisuals(
  visuals: AsteroidImpactVisuals,
  ctx: SceneContext,
  state: SimulationState
): void {
  visuals.rootGroup.position.copy(ctx.earthMesh.position);

  const dustFactor = computeClimateVisualFactors(state).dustFactor;
  const sootVis = Math.max(
    dustFactor,
    state.asteroidImpact.impacted
      ? Math.exp(-state.asteroidImpact.yearsSinceImpact / 11.0)
      : 0
  );
  const showDust =
    !state.solar.engulfed && state.status !== OrbitStatus.Collided && sootVis > 0.02;
  visuals.dustShellMesh.visible = showDust;
  if (showDust) {
    visuals.dustShellMesh.scale.setScalar(state.earthRadius);
    visuals.dustShellMesh.material.opacity = Math.min(0.46, sootVis * 0.46);
    visuals.dustShellMesh.rotation.y += 0.004;
  }

  const impact = state.asteroidImpact;
  if (!impact.active || state.solar.engulfed) {
    visuals.asteroidMesh.visible = false;
    visuals.entryGlowSprite.visible = false;
    visuals.entryTrailLine.visible = false;
    visuals.impactLight.intensity = 0;
    visuals.fireballMesh.visible = false;
    visuals.shockwaveRing.visible = false;
    visuals.craterGlowMesh.visible = false;
    return;
  }

  const earthVisR = VISUAL_SCALES.EARTH_VISUAL_RADIUS * state.earthRadius;
  normalScratch
    .set(impact.impactNormalX, impact.impactNormalY, impact.impactNormalZ)
    .normalize();
  surfaceScratch.copy(normalScratch).multiplyScalar(earthVisR);

  if (!impact.impacted) {
    tangentScratch.crossVectors(UP_AXIS, normalScratch);
    if (tangentScratch.lengthSq() < 1e-4) {
      tangentScratch.set(1, 0, 0);
    } else {
      tangentScratch.normalize();
    }
    approachScratch
      .copy(normalScratch)
      .addScaledVector(tangentScratch, 0.45)
      .addScaledVector(UP_AXIS, 0.35)
      .normalize();

    const dist = (1 - Math.max(0, Math.min(1, impact.progress))) * 10.5;
    visuals.asteroidMesh.visible = true;
    visuals.entryGlowSprite.visible = true;
    visuals.entryTrailLine.visible = true;
    visuals.impactLight.intensity = 0;
    visuals.fireballMesh.visible = false;
    visuals.shockwaveRing.visible = false;
    visuals.craterGlowMesh.visible = false;

    visuals.asteroidMesh.position.copy(surfaceScratch).addScaledVector(approachScratch, dist);
    visuals.asteroidMesh.rotation.x += 0.08;
    visuals.asteroidMesh.rotation.y += 0.11;

    visuals.entryGlowSprite.position.copy(visuals.asteroidMesh.position);
    const glowScale = 1.15 + impact.progress * 1.45;
    visuals.entryGlowSprite.scale.set(glowScale, glowScale, 1);
    visuals.entryGlowSprite.material.opacity = 0.45 + impact.progress * 0.55;

    const lastPt = visuals.entryTrailPoints[visuals.entryTrailPoints.length - 1];
    if (!lastPt || lastPt.distanceTo(visuals.asteroidMesh.position) > 0.25) {
      visuals.entryTrailPoints.push(visuals.asteroidMesh.position.clone());
      if (visuals.entryTrailPoints.length > 28) {
        visuals.entryTrailPoints.shift();
      }
      visuals.entryTrailLine.geometry.setFromPoints(visuals.entryTrailPoints);
    }
    return;
  }

  visuals.asteroidMesh.visible = false;
  visuals.entryGlowSprite.visible = false;
  visuals.entryTrailLine.visible = false;

  const t = impact.flashTimer;
  if (t < 6.0) {
    visuals.impactLight.position.copy(surfaceScratch).multiplyScalar(1.06);
    visuals.impactLight.intensity = 9.0 * Math.exp(-t * 2.1);

    visuals.fireballMesh.visible = true;
    visuals.fireballMesh.position.copy(surfaceScratch).multiplyScalar(1.015);
    const fbScale = 1 + t * 4.2;
    visuals.fireballMesh.scale.setScalar(fbScale);
    visuals.fireballMesh.material.opacity = Math.max(0, 0.95 * Math.exp(-t * 2.4));

    visuals.shockwaveRing.visible = true;
    visuals.shockwaveRing.position.copy(surfaceScratch).multiplyScalar(1.02);
    visuals.shockwaveRing.quaternion.setFromUnitVectors(Z_AXIS, normalScratch);
    const ringScale = 1 + t * 6.5;
    visuals.shockwaveRing.scale.set(ringScale, ringScale, 1);
    visuals.shockwaveRing.material.opacity = Math.max(0, 0.85 * Math.exp(-t * 1.35));
  } else {
    visuals.impactLight.intensity = 0;
    visuals.fireballMesh.visible = false;
    visuals.shockwaveRing.visible = false;
  }

  if (impact.yearsSinceImpact < 6.0) {
    const deltaRotY = ctx.earthMesh.rotation.y - impact.impactEarthRotY;
    rotatedNormalScratch
      .copy(normalScratch)
      .applyAxisAngle(UP_AXIS, deltaRotY)
      .normalize();
    visuals.craterGlowMesh.visible = true;
    visuals.craterGlowMesh.position
      .copy(rotatedNormalScratch)
      .multiplyScalar(earthVisR * 1.012);
    visuals.craterGlowMesh.quaternion.setFromUnitVectors(Z_AXIS, rotatedNormalScratch);
    visuals.craterGlowMesh.material.opacity =
      Math.max(0, 0.88 * Math.exp(-impact.yearsSinceImpact / 2.2));
  } else {
    visuals.craterGlowMesh.visible = false;
  }
}

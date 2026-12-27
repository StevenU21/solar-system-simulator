import * as THREE from 'three';
import { VISUAL_SCALES } from '../config/constants';
import { OrbitStatus } from '../config/enums';
import { computeClimateVisualFactors } from '../physics/climateEngine';
import { SimulationState } from '../types/simulation';
import {
  appendTrailPoint,
  clearTrailBuffer,
  createTrail,
  SceneContext
} from './sceneSetup';
import { createGlowSpriteTexture } from './textures/effectsTextures';
import { disposeObjectTree, VisualLayer } from './visualLayer';

export interface AsteroidImpactVisuals extends VisualLayer {
  asteroidMesh: THREE.Mesh<THREE.DodecahedronGeometry, THREE.MeshStandardMaterial>;
}

const Z_AXIS = new THREE.Vector3(0, 0, 1);
const UP_AXIS = new THREE.Vector3(0, 1, 0);
const normalScratch = new THREE.Vector3();
const rotatedNormalScratch = new THREE.Vector3();
const tangentScratch = new THREE.Vector3();
const approachScratch = new THREE.Vector3();
const surfaceScratch = new THREE.Vector3();

export function createAsteroidImpactVisuals(
  ctx: SceneContext,
  signal: AbortSignal
): AsteroidImpactVisuals {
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

  const entryTrail = createTrail(0xfb923c, 0.85, 32);
  entryTrail.line.visible = false;
  rootGroup.add(entryTrail.line);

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

  ctx.renderer.domElement.addEventListener(
    'webglcontextrestored',
    () => {
      const oldTex = entryGlowTexture;
      entryGlowTexture = createGlowSpriteTexture(
        'rgba(255, 240, 190, 0.95)',
        'rgba(249, 115, 22, 0.45)'
      );
      entryGlowSprite.material.map = entryGlowTexture;
      entryGlowSprite.material.needsUpdate = true;
      oldTex.dispose();
    },
    { signal }
  );

  const clear = (): void => {
    asteroidMesh.visible = false;
    entryGlowSprite.visible = false;
    entryTrail.line.visible = false;
    clearTrailBuffer(entryTrail);
    impactLight.intensity = 0;
    fireballMesh.visible = false;
    shockwaveRing.visible = false;
    craterGlowMesh.visible = false;
    dustShellMesh.visible = false;
    dustShellMesh.material.opacity = 0;
  };

  const update = (state: SimulationState, dtSec: number): void => {
    rootGroup.position.copy(ctx.earthMesh.position);

    const dustFactor = computeClimateVisualFactors(state).dustFactor;
    const sootVis = Math.max(
      dustFactor,
      state.asteroidImpact.impacted
        ? Math.exp(-state.asteroidImpact.yearsSinceImpact / 11.0)
        : 0
    );
    const showDust =
      !state.solar.engulfed && state.status !== OrbitStatus.Collided && sootVis > 0.02;
    dustShellMesh.visible = showDust;
    if (showDust) {
      dustShellMesh.scale.setScalar(state.earthRadius);
      dustShellMesh.material.opacity = Math.min(0.46, sootVis * 0.46);
      dustShellMesh.rotation.y += 0.24 * dtSec;
    }

    const impact = state.asteroidImpact;
    if (!impact.active || state.solar.engulfed) {
      asteroidMesh.visible = false;
      entryGlowSprite.visible = false;
      entryTrail.line.visible = false;
      impactLight.intensity = 0;
      fireballMesh.visible = false;
      shockwaveRing.visible = false;
      craterGlowMesh.visible = false;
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
      asteroidMesh.visible = true;
      entryGlowSprite.visible = true;
      entryTrail.line.visible = true;
      impactLight.intensity = 0;
      fireballMesh.visible = false;
      shockwaveRing.visible = false;
      craterGlowMesh.visible = false;

      asteroidMesh.position.copy(surfaceScratch).addScaledVector(approachScratch, dist);
      asteroidMesh.rotation.x += 4.8 * dtSec;
      asteroidMesh.rotation.y += 6.6 * dtSec;

      entryGlowSprite.position.copy(asteroidMesh.position);
      const glowScale = 1.15 + impact.progress * 1.45;
      entryGlowSprite.scale.set(glowScale, glowScale, 1);
      entryGlowSprite.material.opacity = 0.45 + impact.progress * 0.55;

      appendTrailPoint(entryTrail, asteroidMesh.position, 0.25, 28);
      return;
    }

    asteroidMesh.visible = false;
    entryGlowSprite.visible = false;
    entryTrail.line.visible = false;

    const t = impact.flashTimer;
    if (t < 6.0) {
      impactLight.position.copy(surfaceScratch).multiplyScalar(1.06);
      impactLight.intensity = 9.0 * Math.exp(-t * 2.1);

      fireballMesh.visible = true;
      fireballMesh.position.copy(surfaceScratch).multiplyScalar(1.015);
      const fbScale = 1 + t * 4.2;
      fireballMesh.scale.setScalar(fbScale);
      fireballMesh.material.opacity = Math.max(0, 0.95 * Math.exp(-t * 2.4));

      shockwaveRing.visible = true;
      shockwaveRing.position.copy(surfaceScratch).multiplyScalar(1.02);
      shockwaveRing.quaternion.setFromUnitVectors(Z_AXIS, normalScratch);
      const ringScale = 1 + t * 6.5;
      shockwaveRing.scale.set(ringScale, ringScale, 1);
      shockwaveRing.material.opacity = Math.max(0, 0.85 * Math.exp(-t * 1.35));
    } else {
      impactLight.intensity = 0;
      fireballMesh.visible = false;
      shockwaveRing.visible = false;
    }

    if (impact.yearsSinceImpact < 6.0) {
      const deltaRotY = ctx.earthMesh.rotation.y - impact.impactEarthRotY;
      rotatedNormalScratch
        .copy(normalScratch)
        .applyAxisAngle(UP_AXIS, deltaRotY)
        .normalize();
      craterGlowMesh.visible = true;
      craterGlowMesh.position
        .copy(rotatedNormalScratch)
        .multiplyScalar(earthVisR * 1.012);
      craterGlowMesh.quaternion.setFromUnitVectors(Z_AXIS, rotatedNormalScratch);
      craterGlowMesh.material.opacity =
        Math.max(0, 0.88 * Math.exp(-impact.yearsSinceImpact / 2.2));
    } else {
      craterGlowMesh.visible = false;
    }
  };

  return {
    asteroidMesh,
    update,
    clear,
    dispose: () => {
      clear();
      entryGlowTexture.dispose();
      disposeObjectTree(rootGroup);
    }
  };
}

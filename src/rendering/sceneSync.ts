import * as THREE from 'three';
import {
  ALPHA_CEN_A_BODY_NAME,
  ALPHA_CEN_B_BODY_NAME,
  isDistantStarName,
  TIME_SCALES
} from '../config/catalogs';
import { PHYSICS_CONSTANTS, VISUAL_SCALES } from '../config/constants';
import { CameraMode, OrbitStatus, SolarPhase } from '../config/enums';
import {
  computeClimateVisualFactors,
  isAtmosphereVacuum
} from '../physics/climateEngine';
import {
  computePlanetaryWind,
  computeRocheDisruptionIntensity,
  computeTidalMultiplier,
  getBinaryMuKm3PerDay2,
  getEarthRotationPeriodHours,
  getHillRadiusKm
} from '../physics/orbitalMath';
import { SimulationState } from '../types/simulation';
import { updateAtmosphereMaterial } from './atmosphere';
import { updateDeepSpace } from './deepSpace';
import {
  appendTrailPoint,
  clearTrailBuffer,
  getMaxSafeLocalOrbitUnits,
  SceneContext
} from './sceneSetup';
import {
  renderDynamicEarthTexture,
  renderEarthCloudTexture,
  renderPostCollisionEarthTexture
} from './textures/earthTextures';

interface EarthTextureCache {
  mode: 'normal' | 'collided' | null;
  ice: number;
  heat: number;
  water: number;
  life: number;
  atmo: number;
  flood: number;
  banding: number;
  dustTint: number;
  dustFactor: number;
  impactVisualAge: number;
  craterU: number;
  craterV: number;
}

const earthTextureCaches = new WeakMap<SceneContext, EarthTextureCache>();

function getEarthTextureCache(ctx: SceneContext): EarthTextureCache {
  let cache = earthTextureCaches.get(ctx);
  if (!cache) {
    cache = {
      mode: null,
      ice: -1,
      heat: -1,
      water: -1,
      life: -1,
      atmo: -1,
      flood: -1,
      banding: -1,
      dustTint: -1,
      dustFactor: -1,
      impactVisualAge: -1,
      craterU: -1,
      craterV: -1
    };
    earthTextureCaches.set(ctx, cache);
  }
  return cache;
}

export function invalidateEarthTextureCache(ctx: SceneContext): void {
  earthTextureCaches.delete(ctx);
}

function syncPlanetRingsOpacity(ctx: SceneContext, state: SimulationState): void {
  for (let i = 0; i < ctx.planets.length; i++) {
    const planet = ctx.planets[i];
    const body = state.solarPlanets[i];
    if (planet.ringsMesh && body) {
      planet.ringsMesh.material.opacity = 0.55 * body.ringIntegrity;
    }
  }
}

const moonWorldPosScratch = new THREE.Vector3();
const earthWorldPosScratch = new THREE.Vector3();

export function syncSolarVisuals(
  ctx: SceneContext,
  state: SimulationState,
  dtSec = 0
): void {
  const sun = state.sun;
  const isBlackHole = sun.phase === SolarPhase.BlackHole;
  const hideSun =
    isBlackHole ||
    sun.phase === SolarPhase.NeutronStar ||
    (sun.phase === SolarPhase.Supernova && state.supernova.detonated);
  ctx.sunMesh.visible = !hideSun;
  ctx.sunInnerHalo.visible = !hideSun;
  ctx.sunCoronaSprite.visible = !hideSun;
  ctx.sunOuterAura.visible = !hideSun;
  ctx.blackHoleGroup.visible = isBlackHole;

  if (hideSun) {
    if (isBlackHole) {
      ctx.sunLight.color.setHex(0xfdba74);
      ctx.sunLight.intensity = 0.28;
      ctx.blackHoleDisk.rotation.z += 0.72 * dtSec;
    } else {
      ctx.sunLight.color.setHex(sun.phase === SolarPhase.Supernova ? 0xe0f2fe : 0xbae6fd);
      ctx.sunLight.intensity = sun.lightIntensity;
    }
    ctx.nebulaInnerMesh.visible = false;
    ctx.nebulaOuterMesh.visible = false;
    syncPlanetRingsOpacity(ctx, state);
    return;
  }

  const sunUnits = Math.max(1.25, sun.visualRadiusAU * VISUAL_SCALES.AU_TO_UNITS);
  ctx.sunMesh.scale.setScalar(sunUnits / VISUAL_SCALES.SUN_VISUAL_RADIUS);
  ctx.sunMesh.material.color.setHex(sun.colorHex);

  const isExpanded = sun.visualRadiusAU > 0.35;
  const isDwarf = sun.phase === SolarPhase.WhiteDwarf;
  const innerMult = isExpanded ? 2.15 : isDwarf ? 3.2 : 2.9;
  const coronaMult = isExpanded ? 3.2 : isDwarf ? 5.0 : 5.6;
  const outerMult = isExpanded ? 4.4 : isDwarf ? 7.2 : 9.8;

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
    ctx.nebulaInnerMesh.rotation.y += 0.084 * dtSec;
    ctx.nebulaOuterMesh.rotation.y -= 0.054 * dtSec;
  }

  syncPlanetRingsOpacity(ctx, state);
}

export function syncEarthClimateVisuals(
  ctx: SceneContext,
  state: SimulationState,
  force = false
): void {
  if (isDistantStarName(state.selectedPlanetName)) {
    return;
  }
  const c = state.climate;
  const cache = getEarthTextureCache(ctx);
  const isCollided = state.status === OrbitStatus.Collided;
  const { iceCover, heatFactor, dustFactor, magmaFactor } = computeClimateVisualFactors(state);
  const wind = computePlanetaryWind(state);
  const hasSunLight =
    state.sun.phase !== SolarPhase.BlackHole &&
    state.sun.phase !== SolarPhase.NeutronStar &&
    state.sun.luminositySolar >= 0.002 &&
    !(state.solar.escaped && state.solar.rAU > 10);
  const sunLit = hasSunLight ? 1.0 : 0.0;

  if (isCollided) {
    if (
      force ||
      cache.mode !== 'collided' ||
      Math.abs(magmaFactor - cache.heat) > 0.02 ||
      Math.abs(iceCover - cache.ice) > 0.02 ||
      Math.abs(c.liquidWater - cache.water) > 0.02 ||
      Math.abs(c.lifeProb - cache.life) > 2.5 ||
      Math.abs(wind.bandingFactor - cache.banding) > 0.05
    ) {
      renderPostCollisionEarthTexture(
        ctx.earthSurface,
        magmaFactor,
        iceCover,
        c.liquidWater,
        c.lifeProb
      );
      const postCloudFactor =
        magmaFactor > 0.05 || isAtmosphereVacuum(state)
          ? 0
          : Math.min(1.3, (c.atmosphere / 0.85) * Math.max(0.25, c.liquidWater * 1.4 + c.iceCover * 0.3));
      renderEarthCloudTexture(
        ctx.earthCloudSurface,
        postCloudFactor,
        dustFactor,
        wind.bandingFactor,
        wind.dustTint,
        heatFactor
      );
      cache.mode = 'collided';
      cache.heat = magmaFactor;
      cache.ice = iceCover;
      cache.water = c.liquidWater;
      cache.life = c.lifeProb;
      cache.banding = wind.bandingFactor;
      cache.dustTint = wind.dustTint;
      cache.dustFactor = dustFactor;
    }

    ctx.earthCloudMesh.visible =
      !state.solar.engulfed && magmaFactor <= 0.05 && !isAtmosphereVacuum(state);
    const oblatePost = Math.min(0.14, Math.max(0, (state.earthRotationMultiplier - 1.2) * 0.018));
    ctx.earthCloudMesh.scale.set(
      state.earthRadius * (1 + oblatePost),
      state.earthRadius * (1 - oblatePost * 0.72),
      state.earthRadius * (1 + oblatePost)
    );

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
        0.35 + magmaFactor * 0.55,
        1.0
      );
    } else if (iceCover > 0.5) {
      updateAtmosphereMaterial(ctx.earthAtmoMesh.material, 0xbae6fd, 0.72, sunLit);
    } else if (c.liquidWater > 0.2) {
      updateAtmosphereMaterial(ctx.earthAtmoMesh.material, 0x5eb8ff, 0.62, sunLit);
    } else if (c.atmosphere > 0.35) {
      updateAtmosphereMaterial(ctx.earthAtmoMesh.material, 0x94a3b8, 0.48, sunLit);
    } else {
      updateAtmosphereMaterial(ctx.earthAtmoMesh.material, 0x64748b, 0.18, sunLit);
    }
    return;
  }

  const rAU = Math.max(0.045, state.solar.rAU);
  const solarFlux = state.sun.luminositySolar / (rAU * rAU);

  if (magmaFactor > 0.005) {
    ctx.earthMesh.material.emissive.setHex(0xd9380a);
    ctx.earthMesh.material.emissiveIntensity = magmaFactor * 1.15;
  } else {
    ctx.earthMesh.material.emissive.setHex(0x0b1729);
    ctx.earthMesh.material.emissiveIntensity = solarFlux < 0.05 ? 0.09 : 0.34;
  }

  const impact = state.asteroidImpact;
  const impactSoot = impact.impacted
    ? Math.exp(-impact.yearsSinceImpact / 11.0)
    : 0;
  const effectiveDust = Math.max(dustFactor, impactSoot);
  const waterPresence =
    c.liquidWater < 0.015 && c.iceCover < 0.02
      ? 0
      : Math.max(0, Math.min(1, c.liquidWater / 0.35 + c.iceCover * 0.45));
  const floodLevel = Math.max(0, Math.min(1, (c.waterInventory - 1.0) / 0.85));
  const vegetation = Math.max(0, Math.min(1, (c.lifeProb - 8) / 42));
  const atmoCloudBase = Math.max(
    0,
    Math.min(
      1.85,
      ((c.atmosphere - 0.08) / 0.45) *
        (c.atmosphere > 1.3 ? 1 + (c.atmosphere - 1.3) * 0.25 : 1)
    )
  );
  const cloudFactor =
    isAtmosphereVacuum(state)
      ? 0
      : wind.dustTint > 0.35
        ? Math.max(effectiveDust * atmoCloudBase, Math.min(0.68, c.atmosphere * 0.52))
        : atmoCloudBase * Math.max(effectiveDust, Math.min(1, c.liquidWater * 1.6 + c.iceCover * 0.35));

  if (
    force ||
    cache.mode !== 'normal' ||
    Math.abs(iceCover - cache.ice) > 0.025 ||
    Math.abs(heatFactor - cache.heat) > 0.025 ||
    Math.abs(c.liquidWater - cache.water) > 0.025 ||
    Math.abs(c.lifeProb - cache.life) > 3.0 ||
    Math.abs(c.atmosphere - cache.atmo) > 0.04 ||
    Math.abs(floodLevel - cache.flood) > 0.025 ||
    Math.abs(wind.bandingFactor - cache.banding) > 0.05 ||
    Math.abs(wind.dustTint - cache.dustTint) > 0.08 ||
    Math.abs(dustFactor - cache.dustFactor) > 0.015 ||
    (impact.impacted &&
      (cache.impactVisualAge < 0 ||
        Math.abs(impact.yearsSinceImpact - cache.impactVisualAge) > 0.35 ||
        impact.craterU !== cache.craterU ||
        impact.craterV !== cache.craterV))
  ) {
    renderDynamicEarthTexture(
      ctx.earthSurface,
      iceCover,
      heatFactor,
      dustFactor,
      impact.impacted
        ? {
            u: impact.craterU,
            v: impact.craterV,
            years: impact.yearsSinceImpact,
            sootIntensity: impactSoot
          }
        : undefined,
      {
        waterPresence,
        vegetation,
        cloudFactor,
        floodLevel
      }
    );
    renderEarthCloudTexture(
      ctx.earthCloudSurface,
      cloudFactor,
      effectiveDust,
      wind.bandingFactor,
      wind.dustTint,
      heatFactor
    );
    cache.mode = 'normal';
    cache.ice = iceCover;
    cache.heat = heatFactor;
    cache.water = c.liquidWater;
    cache.life = c.lifeProb;
    cache.atmo = c.atmosphere;
    cache.flood = floodLevel;
    cache.banding = wind.bandingFactor;
    cache.dustTint = wind.dustTint;
    cache.dustFactor = dustFactor;
    cache.impactVisualAge = impact.impacted ? impact.yearsSinceImpact : -1;
    cache.craterU = impact.craterU;
    cache.craterV = impact.craterV;
  }

  ctx.earthAtmoMesh.visible = !isAtmosphereVacuum(state) || magmaFactor > 0.05;
  ctx.earthCloudMesh.visible =
    !state.solar.engulfed && cloudFactor > 0.03 && !isAtmosphereVacuum(state);
  const oblate = Math.min(0.14, Math.max(0, (state.earthRotationMultiplier - 1.2) * 0.018));
  ctx.earthCloudMesh.scale.set(
    state.earthRadius * (1 + oblate),
    state.earthRadius * (1 - oblate * 0.72),
    state.earthRadius * (1 + oblate)
  );
  const thickMult =
    c.atmosphere > 1.8 && magmaFactor <= 0.05 && heatFactor <= 0.35 && effectiveDust <= 0.14
      ? 1 + Math.min(0.08, (c.atmosphere - 1.0) * 0.025)
      : 1;
  const atmoBase = state.earthRadius * thickMult;
  ctx.earthAtmoMesh.scale.set(
    atmoBase * (1 + oblate),
    atmoBase * (1 - oblate * 0.72),
    atmoBase * (1 + oblate)
  );

  if (magmaFactor > 0.05) {
    updateAtmosphereMaterial(
      ctx.earthAtmoMesh.material,
      0xf97316,
      Math.min(0.9, 0.32 + magmaFactor * 0.52),
      1.0
    );
  } else if (waterPresence === 0 && heatFactor > 0.25 && !isAtmosphereVacuum(state)) {
    updateAtmosphereMaterial(
      ctx.earthAtmoMesh.material,
      0xd97706,
      Math.min(0.75, 0.35 + heatFactor * 0.32),
      sunLit
    );
  } else if (heatFactor > 0.35) {
    updateAtmosphereMaterial(
      ctx.earthAtmoMesh.material,
      0xf97316,
      Math.min(0.92, 0.52 + heatFactor * 0.36),
      sunLit
    );
  } else if (effectiveDust > 0.14) {
    updateAtmosphereMaterial(
      ctx.earthAtmoMesh.material,
      0x9c826b,
      0.55 + Math.min(0.32, effectiveDust * 0.35),
      sunLit
    );
  } else if (iceCover > 0.65) {
    updateAtmosphereMaterial(ctx.earthAtmoMesh.material, 0xbae6fd, 0.78, sunLit);
  } else if (effectiveDust > 0.05) {
    updateAtmosphereMaterial(ctx.earthAtmoMesh.material, 0x94a3b8, 0.7, sunLit);
  } else if (c.atmosphere < 0.15) {
    updateAtmosphereMaterial(
      ctx.earthAtmoMesh.material,
      0x64748b,
      Math.max(0.02, c.atmosphere * 0.5),
      sunLit
    );
  } else if (c.atmosphere > 1.8) {
    updateAtmosphereMaterial(
      ctx.earthAtmoMesh.material,
      0x38bdf8,
      Math.min(0.98, 0.72 + (c.atmosphere - 1.0) * 0.1),
      sunLit
    );
  } else {
    updateAtmosphereMaterial(
      ctx.earthAtmoMesh.material,
      0x67b7ff,
      Math.max(0.18, Math.min(0.88, 0.72 * c.atmosphere)),
      sunLit
    );
  }
}

export function updateSceneTransforms(
  ctx: SceneContext,
  state: SimulationState,
  dtSec = 0,
  realDtSec = 1 / 60
): void {
  syncSolarVisuals(ctx, state, dtSec);
  const isDistantStar = isDistantStarName(state.selectedPlanetName);
  const isAlphaFocused =
    state.selectedPlanetName === ALPHA_CEN_A_BODY_NAME ||
    state.selectedPlanetName === ALPHA_CEN_B_BODY_NAME;
  updateDeepSpace(
    ctx.deepSpace,
    state.cam.distance,
    state.cameraMode === CameraMode.Solar,
    dtSec,
    state.daysElapsed,
    isDistantStar && (state.orbitLines.planets || state.orbitLines.guides),
    isAlphaFocused && state.orbitLines.guides,
    state.alphaCentauri
  );
  ctx.sunMesh.rotation.y += 0.12 * dtSec;
  ctx.sunCoronaSprite.material.rotation += 0.048 * dtSec;

  const lines = state.orbitLines;
  const frameDays =
    TIME_SCALES[state.timeScale].baseDaysPerSecond *
    state.speedMultiplier *
    Math.max(1 / 240, realDtSec);
  const muSun =
    PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2 *
    Math.max(0.05, state.sun.massSolar);

  const earthRNow = Math.max(0.05, Math.hypot(state.solar.xAU, state.solar.zAU));
  const earthV2 = state.solar.vxAU * state.solar.vxAU + state.solar.vzAU * state.solar.vzAU;
  const earthEnergy = 0.5 * earthV2 - muSun / earthRNow;
  const earthH = state.solar.xAU * state.solar.vzAU - state.solar.zAU * state.solar.vxAU;
  const earthEcc = Math.sqrt(
    Math.max(0, 1 + (2 * earthEnergy * earthH * earthH) / Math.max(1e-12, muSun * muSun))
  );

  ctx.earthOrbitRing.visible =
    lines.earth && !state.solar.engulfed && !state.solar.escaped && earthEcc <= 0.08;
  if (ctx.earthOrbitRing.visible) {
    ctx.earthOrbitRing.scale.setScalar(
      Math.max(0.05, state.sun.active ? state.solar.rAU : state.sunInitialDistanceAU)
    );
  }

  const intr = state.intruder;
  ctx.intruderMesh.visible = intr.active;
  ctx.intruderHalo.visible = intr.active;
  ctx.intruderTrail.line.visible = lines.planets && intr.active;
  ctx.intruderLight.intensity = intr.active ? 1.8 : 0;
  if (intr.active) {
    const ix = intr.xAU * VISUAL_SCALES.AU_TO_UNITS;
    const iz = intr.zAU * VISUAL_SCALES.AU_TO_UNITS;
    ctx.intruderMesh.position.set(ix, 0, iz);
    ctx.intruderHalo.position.set(ix, 0, iz);
    ctx.intruderLight.position.set(ix, 0, iz);
    ctx.intruderMesh.rotation.y += 0.36 * dtSec;
    appendTrailPoint(ctx.intruderTrail, ctx.intruderMesh.position, 2.4, 240);
  }

  const ex = state.solar.xAU * VISUAL_SCALES.AU_TO_UNITS;
  const ez = state.solar.zAU * VISUAL_SCALES.AU_TO_UNITS;
  ctx.earthSystemGroup.visible = !state.solar.engulfed;
  ctx.earthSystemGroup.position.set(ex, 0, ez);

  const earthSolarPeriod =
    2 *
    Math.PI *
    Math.sqrt(Math.pow(Math.max(0.05, state.solar.rAU), 3) / Math.max(1e-9, muSun));
  const suppressEarthHelio =
    lines.cleanFastTrails && !state.solar.escaped && frameDays > earthSolarPeriod * 0.045;
  if (suppressEarthHelio) {
    clearTrailBuffer(ctx.earthHelioTrail);
    ctx.earthHelioTrail.line.visible = false;
  } else {
    ctx.earthHelioTrail.line.visible = lines.earth && !state.solar.engulfed;
    if (!state.solar.engulfed) {
      appendTrailPoint(ctx.earthHelioTrail, ctx.earthSystemGroup.position, 1.8, 260);
    }
  }

  for (let i = 0; i < ctx.planets.length; i++) {
    const planet = ctx.planets[i];
    const body = state.solarPlanets[i];
    const ring = ctx.planetOrbitRings[i];
    planet.mesh.visible = !body.engulfed;
    if (ring) {
      ring.visible =
        lines.planets && !body.engulfed && !body.ejected && body.eccentricity <= 0.12;
    }
    if (body.engulfed) {
      if (planet.trail) {
        planet.trail.line.visible = false;
      }
      continue;
    }
    const rNow = Math.hypot(body.xAU, body.zAU);
    if (ring && ring.visible) {
      const targetAU = body.eccentricity < 0.08 ? rNow : body.initialAU;
      ring.scale.setScalar(Math.max(0.05, targetAU / planet.config.au));
    }
    planet.mesh.position.set(
      body.xAU * VISUAL_SCALES.AU_TO_UNITS,
      0,
      body.zAU * VISUAL_SCALES.AU_TO_UNITS
    );
    const rotSign = planet.config.rotationPeriodHours < 0 ? -1 : 1;
    const rotStep = Math.max(
      0.0018,
      Math.min(0.02, 0.2 / Math.abs(planet.config.rotationPeriodHours))
    );
    planet.mesh.rotation.y += rotSign * rotStep * 60 * dtSec;
    if (planet.trail) {
      const planetPeriod =
        2 *
        Math.PI *
        Math.sqrt(Math.pow(Math.max(0.2, rNow), 3) / Math.max(1e-9, muSun));
      const suppressPlanetTrail =
        lines.cleanFastTrails && !body.ejected && frameDays > planetPeriod * 0.045;
      if (suppressPlanetTrail) {
        clearTrailBuffer(planet.trail);
        planet.trail.line.visible = false;
      } else {
        planet.trail.line.visible = lines.planets;
        appendTrailPoint(planet.trail, planet.mesh.position, 2.2, 220);
      }
    }
  }

  const th = state.earthHelioAngle;
  const uRx = Math.cos(th);
  const uRz = -Math.sin(th);
  const uTx = -Math.sin(th);
  const uTz = -Math.cos(th);

  const maxSafeLocal = getMaxSafeLocalOrbitUnits(state);
  const localScale = Math.min(1, maxSafeLocal / 7.0);
  const kmToVis =
    (VISUAL_SCALES.LUNAR_DISTANCE_TO_UNITS / PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM) * localScale;
  const sunUnits = Math.max(1.25, state.sun.visualRadiusAU * VISUAL_SCALES.AU_TO_UNITS);
  const m1 = state.earthMass;
  const m2 = PHYSICS_CONSTANTS.MOON_MASS_IN_EARTH_MASSES * state.moonMassMultiplier;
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
    ctx.earthCloudMesh.position.copy(ctx.earthMesh.position);
    ctx.earthTideBulge.position.copy(ctx.earthMesh.position);

    ctx.moonMesh.position.set(
      relVisX * moonFactor,
      relVisY * moonFactor,
      relVisZ * moonFactor
    );

    const moonWorldPos = ctx.moonMesh.getWorldPosition(moonWorldPosScratch);
    const earthWorldPos = ctx.earthMesh.getWorldPosition(earthWorldPosScratch);
    const rocheStress = computeRocheDisruptionIntensity(state);
    if (rocheStress > 0.01) {
      const integrity = Math.max(0.38, 1 - state.rocheBreakupProgress * 0.62);
      const baseR = state.moonRadiusMultiplier * integrity;
      ctx.moonMesh.lookAt(earthWorldPos);
      ctx.moonMesh.scale.set(
        baseR * (1 - 0.18 * rocheStress),
        baseR * (1 - 0.18 * rocheStress),
        baseR * (1 + 0.34 * rocheStress)
      );
      ctx.moonMesh.material.emissive.setHex(0x7c2d12);
      ctx.moonMesh.material.emissiveIntensity = 0.24 + rocheStress * 0.26;
    } else {
      ctx.moonMesh.scale.setScalar(state.moonRadiusMultiplier);
      ctx.moonMesh.material.emissive.setHex(0x111827);
      ctx.moonMesh.material.emissiveIntensity = 0.24;
    }
    ctx.moonMesh.visible =
      !state.solar.engulfed &&
      moonWorldPos.length() >
        sunUnits + VISUAL_SCALES.MOON_VISUAL_RADIUS * state.moonRadiusMultiplier * 0.9;

    const currDistDL = Math.max(
      0.25,
      Math.hypot(state.rel.x, state.rel.y, state.rel.z) / PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM
    );
    const tideMult = computeTidalMultiplier(state, currDistDL);
    const bulgeStretch = 1.0 + Math.min(0.45, Math.log10(1 + tideMult) * 0.14);
    const showTideBulge =
      !state.solar.engulfed && state.climate.liquidWater >= 0.02 && tideMult > 0.05;
    ctx.earthTideBulge.visible = showTideBulge;
    if (showTideBulge) {
      ctx.earthTideBulge.material.opacity =
        0.16 * Math.min(1, state.climate.liquidWater / 0.25);
      ctx.earthTideBulge.scale.set(
        state.earthRadius,
        state.earthRadius,
        state.earthRadius * bulgeStretch
      );
      ctx.earthTideBulge.lookAt(moonWorldPos);
    }

    const spinScale = 23.9345 / Math.max(4, getEarthRotationPeriodHours(state));
    const wind = computePlanetaryWind(state);
    const windDrift =
      wind.surfaceSpeedKmH > 0
        ? Math.min(0.036, 0.0024 * Math.pow(wind.surfaceSpeedKmH / 32, 0.76))
        : 0;
    ctx.earthMesh.rotation.y += 0.72 * spinScale * dtSec;
    ctx.earthCloudMesh.rotation.y += (0.72 * spinScale + windDrift * 60) * dtSec;
    if (rocheStress <= 0.01) {
      ctx.moonMesh.rotation.y += 0.6 * dtSec;
    }

    const rRel = Math.max(
      PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM * 0.2,
      Math.hypot(state.rel.x, state.rel.y, state.rel.z)
    );
    const muBin = getBinaryMuKm3PerDay2(state);
    const binaryPeriodDays =
      2 * Math.PI * Math.sqrt(Math.pow(rRel, 3) / Math.max(1e6, muBin));
    const suppressBinaryTrails =
      lines.cleanFastTrails &&
      state.status !== OrbitStatus.Ruptured &&
      frameDays > binaryPeriodDays * 0.045;
    if (suppressBinaryTrails) {
      clearTrailBuffer(ctx.earthTrail);
      clearTrailBuffer(ctx.moonTrail);
      ctx.earthTrail.line.visible = false;
      ctx.moonTrail.line.visible = false;
    } else {
      ctx.earthTrail.line.visible = lines.earth;
      ctx.moonTrail.line.visible = lines.moon;
      appendTrailPoint(ctx.earthTrail, ctx.earthMesh.position, 0.25, 180);
      appendTrailPoint(ctx.moonTrail, ctx.moonMesh.position, 0.25, 220);
    }
  } else {
    ctx.earthTrail.line.visible = false;
    ctx.moonTrail.line.visible = false;
    ctx.earthMesh.position.set(0, 0, 0);
    ctx.earthCloudMesh.position.set(0, 0, 0);
    ctx.earthAtmoMesh.position.set(0, 0, 0);
    const spinScale = 23.9345 / Math.max(4, getEarthRotationPeriodHours(state));
    const wind = computePlanetaryWind(state);
    const windDrift =
      wind.surfaceSpeedKmH > 0
        ? Math.min(0.036, 0.0024 * Math.pow(wind.surfaceSpeedKmH / 32, 0.76))
        : 0;
    ctx.earthMesh.rotation.y += 0.72 * spinScale * dtSec;
    ctx.earthCloudMesh.rotation.y += (0.72 * spinScale + windDrift * 60) * dtSec;
  }

  const rHillVis = getHillRadiusKm(state) * kmToVis;
  ctx.hillRingMesh.scale.setScalar(Math.min(180, rHillVis));
  ctx.hillRingMesh.visible =
    lines.guides && state.cameraMode === CameraMode.Earth && !state.solar.escaped;
  ctx.barycenterMarker.rotation.y += 1.5 * dtSec;
  ctx.barycenterMarker.visible = lines.guides && state.cameraMode === CameraMode.Earth;
}

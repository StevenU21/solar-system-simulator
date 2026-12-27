import { PHYSICS_CONSTANTS } from '../config/constants';
import { ClimateScenario, OrbitStatus, SolarPhase } from '../config/enums';
import {
  ICE_COMET_IMPACT_SEC,
  isAtmosphereVacuum
} from '../physics/climateEngine';
import { computeRocheDisruptionIntensity } from '../physics/orbitalMath';
import { SimulationState, TelemetrySnapshot } from '../types/simulation';
import { createSeededRandom } from '../utils/random';
import {
  drawAshFall,
  drawAsteroidBlastPlume,
  drawBolideEntry,
  drawSootForegroundVeil,
  drawSootOvercast
} from './sky/skyAsteroidLayers';
import {
  drawDebrisRingArch,
  drawImpactBlastOverlay,
  drawMagmaSkyAtmosphere,
  drawMoltenEjectaRain,
  drawRocheTidalStreaks
} from './sky/skyImpactLayers';
import {
  drawAlphaCentauriEventInSky,
  drawAuroraBorealis,
  drawIceCometSkyEntry,
  drawIceCometSkyImpact,
  drawIntruderStarInSky,
  drawMeteorShower,
  drawSkyComet,
  drawUnshieldedRadiationSky
} from './sky/skyPhenomenaLayers';
import {
  drawCrispCaption,
  drawHorizonSilhouette,
  drawMoonComparison
} from './sky/skyPrimitives';

const SKY_REFRESH_RULES: ReadonlyArray<(state: SimulationState) => boolean> = Object.freeze([
  (state) => state.solarStorm.auroraIntensity > 0.02 || state.solarStorm.impactIntensity > 0.02,
  (state) => state.iceComet.active,
  (state) => state.comet.meteorShowerIntensity > 0.02,
  (state) => state.comet.active && state.comet.activity > 0.04 && state.comet.earthDistanceAU < 2.4,
  (state) =>
    state.intruder.active &&
    Math.hypot(
      state.intruder.xAU - state.solar.xAU,
      state.intruder.zAU - state.solar.zAU
    ) < 5.2,
  (state) =>
    state.status === OrbitStatus.Collided &&
    (state.collision.timer < 6.0 || state.climate.tempC > 460),
  (state) =>
    state.status !== OrbitStatus.Collided &&
    (computeRocheDisruptionIntensity(state) > 0.02 ||
      Math.hypot(state.rel.x, state.rel.y, state.rel.z) <
        PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM * 0.22),
  (state) =>
    state.alphaCentauri.active &&
    state.alphaCentauri.phase !== SolarPhase.MainSequence,
  (state) =>
    state.asteroidImpact.active &&
    (!state.asteroidImpact.impacted ||
      state.asteroidImpact.flashTimer < 5.0 ||
      (state.asteroidImpact.yearsSinceImpact < 26 &&
        state.climate.event === ClimateScenario.Winter))
]);

export function needsFastSkyRefresh(state: SimulationState): boolean {
  return SKY_REFRESH_RULES.some((rule) => rule(state));
}

export function renderSkyPreview(
  canvas: HTMLCanvasElement,
  state: SimulationState,
  telemetry: TelemetrySnapshot
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return;
  }

  const w = canvas.width;
  const h = canvas.height;
  const phase = telemetry.phase;

  if (state.solar.engulfed) {
    const fireGrad = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.72);
    fireGrad.addColorStop(0, '#fef08a');
    fireGrad.addColorStop(0.42, '#ef4423');
    fireGrad.addColorStop(1, '#7c1a08');
    ctx.fillStyle = fireGrad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#fff7ed';
    ctx.font = 'bold 12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Planeta absorbido por el Sol', w * 0.5, h * 0.52);
    return;
  }

  const isCollided = state.status === OrbitStatus.Collided;
  const isFreshImpact =
    isCollided &&
    state.collision.postCollisionYears < 0.5 &&
    state.collision.timer < 4.5;
  const impactFlash = isFreshImpact ? Math.exp(-state.collision.timer * 1.15) : 0;
  const magmaIntensity = Math.max(0, Math.min(1, (state.climate.tempC - 380) / 1100));
  const currentDistKm = Math.max(8500, telemetry.currentDistanceKm);
  const currentDistDL = currentDistKm / PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM;
  const approachGlow =
    !isCollided && state.status !== OrbitStatus.Ruptured
      ? Math.max(0, Math.min(1, (0.2 - currentDistDL) / 0.15))
      : 0;
  const animTimeSec = isCollided ? state.collision.timer : state.daysElapsed * 0.35;

  const impact = state.asteroidImpact;
  const isAsteroidEntering = impact.active && !impact.impacted && !isCollided;
  const isFreshAsteroidBlast =
    impact.active &&
    impact.impacted &&
    !isCollided &&
    impact.flashTimer < 3.4 &&
    impact.yearsSinceImpact < 8.0;
  const sootDecay = Math.max(0, Math.min(1, (26 - impact.yearsSinceImpact) / 16));
  const sootRamp = impact.yearsSinceImpact > 4 ? 1 : Math.min(1, impact.flashTimer / 1.2);
  const asteroidSootIntensity =
    impact.active &&
    impact.impacted &&
    !isCollided &&
    state.climate.event === ClimateScenario.Winter
      ? sootDecay * sootRamp
      : 0;
  const asteroidFlash = isFreshAsteroidBlast ? Math.exp(-impact.flashTimer * 1.45) : 0;
  const sootTimeSec = impact.impacted ? impact.flashTimer : state.daysElapsed * 0.35;

  const isIceCometActive =
    state.iceComet.active &&
    !isCollided &&
    !isAsteroidEntering &&
    !isFreshAsteroidBlast;
  const isIceCometEntering =
    isIceCometActive && state.iceComet.elapsedSec < ICE_COMET_IMPACT_SEC;
  const isIceCometImpact =
    isIceCometActive && state.iceComet.elapsedSec >= ICE_COMET_IMPACT_SEC;
  const iceCometPostSec = isIceCometImpact
    ? Math.max(0, state.iceComet.elapsedSec - ICE_COMET_IMPACT_SEC)
    : 0;
  const iceCometFlash = isIceCometImpact ? Math.exp(-iceCometPostSec * 2.15) : 0;

  const noSunlight =
    state.sun.phase === SolarPhase.BlackHole ||
    state.sun.phase === SolarPhase.NeutronStar ||
    (state.solar.escaped && state.solar.rAU > 10);

  ctx.save();
  if (isFreshImpact && state.collision.timer < 2.2) {
    const shakeAmp = Math.exp(-state.collision.timer * 1.6) * 3.5;
    ctx.translate(
      Math.sin(state.collision.timer * 47.3) * shakeAmp,
      Math.cos(state.collision.timer * 53.7) * shakeAmp
    );
  } else if (isFreshAsteroidBlast && impact.flashTimer < 1.8) {
    const shakeAmp = Math.exp(-impact.flashTimer * 2.1) * 2.2;
    ctx.translate(
      Math.sin(impact.flashTimer * 49.1) * shakeAmp,
      Math.cos(impact.flashTimer * 57.3) * shakeAmp
    );
  } else if (isIceCometImpact && iceCometPostSec < 1.0) {
    const shakeAmp = Math.exp(-iceCometPostSec * 2.8) * 1.9;
    ctx.translate(
      Math.sin(iceCometPostSec * 52.7) * shakeAmp,
      Math.cos(iceCometPostSec * 61.3) * shakeAmp
    );
  }

  const skyGlowAlpha = noSunlight
    ? 0
    : isCollided
      ? 0.35
      : 0.04 + phase.illum * 0.22;
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  ctx.clearRect(0, 0, w, h);
  if (noSunlight) {
    skyGrad.addColorStop(0, '#02040a');
    skyGrad.addColorStop(0.7, '#040812');
    skyGrad.addColorStop(1, '#060b16');
  } else if (state.sun.phase === SolarPhase.RedGiant) {
    skyGrad.addColorStop(0, '#2a0f14');
    skyGrad.addColorStop(0.68, '#5c1f16');
    skyGrad.addColorStop(1, '#8c3119');
  } else if (isAtmosphereVacuum(state)) {
    skyGrad.addColorStop(0, '#03060f');
    skyGrad.addColorStop(0.7, '#050a16');
    skyGrad.addColorStop(1, '#070d1c');
  } else if (state.sun.phase === SolarPhase.WhiteDwarf) {
    skyGrad.addColorStop(0, '#04070f');
    skyGrad.addColorStop(0.7, '#09101f');
    skyGrad.addColorStop(1, '#111c33');
  } else {
    skyGrad.addColorStop(0, '#0a1224');
    skyGrad.addColorStop(0.7, `rgba(17, 26, 46, ${(0.95 - skyGlowAlpha * 0.3).toFixed(2)})`);
    skyGrad.addColorStop(1, '#1e2f4f');
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  if (magmaIntensity > 0.01) {
    drawMagmaSkyAtmosphere(ctx, w, h, magmaIntensity, animTimeSec);
  }

  if (asteroidSootIntensity > 0.02) {
    drawSootOvercast(ctx, w, h, asteroidSootIntensity, sootTimeSec);
  }

  if (approachGlow > 0.05) {
    const approachGrad = ctx.createLinearGradient(0, h * 0.45, 0, h);
    approachGrad.addColorStop(0, 'rgba(234, 88, 12, 0)');
    approachGrad.addColorStop(1, `rgba(234, 88, 12, ${(approachGlow * 0.45).toFixed(3)})`);
    ctx.fillStyle = approachGrad;
    ctx.fillRect(0, h * 0.45, w, h * 0.55);
  }

  const randStar = createSeededRandom(777);
  const isVacuumSky = isAtmosphereVacuum(state);
  const baseStarAlpha = noSunlight || isVacuumSky ? 0.92 : Math.max(0.28, 0.85 - phase.illum * 0.45);
  const starVisibility = Math.max(
    0,
    1 -
      magmaIntensity * 1.35 -
      impactFlash * 1.5 -
      asteroidSootIntensity * 0.92 -
      asteroidFlash * 1.2
  );
  const starAlpha = baseStarAlpha * starVisibility;
  if (starAlpha > 0.02) {
    ctx.fillStyle = `rgba(255,255,255,${starAlpha.toFixed(2)})`;
    for (let i = 0; i < 48; i++) {
      ctx.fillRect(randStar() * w, randStar() * (h - 26), 1.2, 1.2);
    }
  }

  const unshieldedStorm =
    state.solarStorm.unshieldedImpact || !state.magneticFieldEnabled;
  if (state.solarStorm.auroraIntensity > 0.02 && !state.solar.engulfed) {
    if (unshieldedStorm && magmaIntensity < 0.6) {
      drawUnshieldedRadiationSky(
        ctx,
        w,
        h,
        state.solarStorm.auroraIntensity,
        state.solarStorm.elapsedSec
      );
    } else if (
      !unshieldedStorm &&
      !isAtmosphereVacuum(state) &&
      magmaIntensity < 0.55 &&
      asteroidSootIntensity <= 0.65
    ) {
      drawAuroraBorealis(
        ctx,
        w,
        h,
        state.solarStorm.auroraIntensity,
        state.solarStorm.elapsedSec
      );
    }
  }

  if (
    state.comet.meteorShowerIntensity > 0.02 &&
    !state.solar.engulfed &&
    magmaIntensity < 0.6 &&
    asteroidSootIntensity < 0.7
  ) {
    drawMeteorShower(
      ctx,
      w,
      h,
      state.comet.meteorShowerIntensity,
      state.comet.elapsedDays * 0.08 + state.daysElapsed * 0.02
    );
  }

  if (
    state.comet.active &&
    !state.solar.engulfed &&
    state.comet.activity > 0.04 &&
    state.comet.earthDistanceAU < 2.4 &&
    magmaIntensity < 0.6 &&
    asteroidSootIntensity < 0.7
  ) {
    drawSkyComet(ctx, w, h, state);
  }

  const ringHeat = isCollided
    ? Math.exp(-state.collision.postCollisionYears / (9.0 * Math.max(0.25, state.collision.coolingScale)))
    : 0;
  const ringRemaining = isCollided ? state.collision.ringRemaining : 0;
  const debrisMassScale = isCollided ? state.collision.debrisMassScale : 1.0;
  if (isCollided) {
    drawDebrisRingArch(
      ctx,
      w,
      h,
      state,
      isFreshImpact,
      ringHeat,
      ringRemaining,
      noSunlight,
      debrisMassScale
    );
  }

  if (isCollided && (magmaIntensity > 0.06 || isFreshImpact)) {
    drawMoltenEjectaRain(
      ctx,
      w,
      h,
      Math.max(magmaIntensity, isFreshImpact ? 0.95 : 0),
      state.collision.timer,
      18
    );
  } else if (approachGlow > 0.3) {
    drawMoltenEjectaRain(ctx, w, h, approachGlow * 0.75, animTimeSec, 8);
  }

  const intruderEarthDist = state.intruder.active
    ? Math.hypot(
        state.intruder.xAU - state.solar.xAU,
        state.intruder.zAU - state.solar.zAU
      )
    : 99;
  if (
    state.alphaCentauri.active &&
    !state.solar.engulfed &&
    magmaIntensity < 0.6 &&
    asteroidSootIntensity < 0.7
  ) {
    drawAlphaCentauriEventInSky(ctx, w, h, state);
  }

  if (
    state.intruder.active &&
    !state.solar.engulfed &&
    intruderEarthDist < 5.2 &&
    magmaIntensity < 0.6 &&
    asteroidSootIntensity < 0.7
  ) {
    drawIntruderStarInSky(ctx, w, h, state);
  }

  const layout = drawMoonComparison(ctx, {
    w,
    h,
    telemetry,
    isCollided,
    noSunlight,
    approachGlow
  });

  if (!isCollided && telemetry.rocheDisruptionIntensity > 0.05) {
    drawRocheTidalStreaks(
      ctx,
      layout.targetX,
      layout.targetY,
      layout.drawRadius,
      telemetry.rocheDisruptionIntensity,
      animTimeSec
    );
  }

  if (asteroidSootIntensity > 0.04) {
    drawSootForegroundVeil(ctx, w, h, asteroidSootIntensity, sootTimeSec);
  }

  if (isFreshAsteroidBlast && impact.flashTimer < 3.0) {
    drawMoltenEjectaRain(
      ctx,
      w,
      h,
      Math.exp(-impact.flashTimer * 0.65) * 0.75,
      impact.flashTimer,
      10
    );
  }

  if (asteroidSootIntensity > 0.05) {
    drawAshFall(ctx, w, h, asteroidSootIntensity, sootTimeSec);
  }

  if (isAsteroidEntering) {
    drawBolideEntry(ctx, w, h, impact.progress, state.daysElapsed * 0.5);
  }

  if (isIceCometEntering) {
    drawIceCometSkyEntry(
      ctx,
      w,
      h,
      state.iceComet.elapsedSec / ICE_COMET_IMPACT_SEC,
      state.iceComet.elapsedSec
    );
  }

  drawHorizonSilhouette(
    ctx,
    w,
    h,
    Math.max(magmaIntensity, approachGlow * 0.3),
    Math.max(impactFlash, asteroidFlash * 0.7, iceCometFlash * 0.5),
    animTimeSec
  );

  if (isFreshImpact) {
    drawImpactBlastOverlay(ctx, w, h, state.collision.timer, debrisMassScale);
  }

  if (isFreshAsteroidBlast) {
    drawAsteroidBlastPlume(ctx, w, h, impact.flashTimer);
  }

  if (isIceCometImpact) {
    drawIceCometSkyImpact(ctx, w, h, iceCometPostSec, state.iceComet.elapsedSec);
  }

  ctx.font = '10px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.shadowColor = 'rgba(2, 6, 23, 0.92)';
  ctx.shadowBlur = 4;

  if (layout.showRefMoon) {
    drawCrispCaption(
      ctx,
      'Luna ref. (0.52°)',
      layout.refX,
      layout.refY + layout.refRadius + 16,
      '#cbd5e1'
    );
  }

  if (isAsteroidEntering) {
    drawCrispCaption(ctx, 'Bólido 10 km · Reentrada atmosférica', w * 0.5, 16, '#fef08a');
  } else if (isFreshAsteroidBlast && impact.flashTimer < 2.6) {
    drawCrispCaption(ctx, 'Impacto Chicxulub · Columna de eyecta', w * 0.5, 16, '#fed7aa');
  } else if (isIceCometEntering) {
    drawCrispCaption(ctx, 'Cometa de hielo · Entrada atmosférica', w * 0.5, 16, '#bae6fd');
  } else if (isIceCometImpact) {
    drawCrispCaption(ctx, 'Impacto glacial · Nube de vapor (+Agua)', w * 0.5, 16, '#e0f2fe');
  } else if (asteroidSootIntensity > 0.15) {
    drawCrispCaption(ctx, 'Invierno de Impacto · Velo de hollín', w * 0.5, 16, '#d6c3b3');
  } else if (
    unshieldedStorm &&
    state.solarStorm.auroraIntensity > 0.12 &&
    !state.solar.engulfed &&
    magmaIntensity < 0.6
  ) {
    drawCrispCaption(ctx, 'Radiación solar directa · Sin escudo magnético', w * 0.5, 16, '#fca5a5');
  } else if (
    state.comet.meteorShowerIntensity > 0.12 &&
    !state.solar.engulfed &&
    magmaIntensity < 0.6
  ) {
    drawCrispCaption(ctx, 'Cometa visible · Lluvia de meteoros', w * 0.5, 16, '#bae6fd');
  } else if (
    state.comet.active &&
    state.comet.activity > 0.12 &&
    state.comet.earthDistanceAU < 1.8 &&
    !state.solar.engulfed &&
    magmaIntensity < 0.6
  ) {
    drawCrispCaption(ctx, 'Cometa Gigante visible en el cielo', w * 0.5, 16, '#bae6fd');
  } else if (
    state.intruder.active &&
    !state.solar.engulfed &&
    intruderEarthDist < 4.5 &&
    magmaIntensity < 0.6
  ) {
    drawCrispCaption(ctx, 'Segundo Sol · Enana naranja (0.50 M☉)', w * 0.5, 16, '#fdba74');
  } else if (
    state.alphaCentauri.active &&
    !state.solar.engulfed &&
    magmaIntensity < 0.6
  ) {
    if (state.alphaCentauri.phase === SolarPhase.PlanetaryNebula) {
      drawCrispCaption(ctx, 'Nebulosa de Alfa Centauri A · 4.37 al', w * 0.5, 16, '#67e8f9');
    } else if (state.alphaCentauri.phase === SolarPhase.RedGiant) {
      drawCrispCaption(
        ctx,
        'Alfa Centauri A · Gigante Roja (brillo tipo Venus)',
        w * 0.5,
        16,
        '#fca5a5'
      );
    } else if (state.alphaCentauri.phase === SolarPhase.Subgiant) {
      drawCrispCaption(
        ctx,
        'Alfa Centauri A · Subgigante brillante (4.37 al)',
        w * 0.5,
        16,
        '#fde68a'
      );
    }
  }

  if (isCollided && !telemetry.hasActiveSatellite) {
    if (isFreshImpact && state.collision.timer < 2.2) {
      drawCrispCaption(ctx, 'Impacto lunar · Onda de choque', w * 0.5, h - 10, '#fff7ed');
    } else if (magmaIntensity > 0.25) {
      drawCrispCaption(ctx, 'Cielo de magma · Anillo ígneo', w * 0.5, h - 10, '#fed7aa');
    } else {
      drawCrispCaption(
        ctx,
        ringHeat > 0.25 ? 'Anillo incandescente' : 'Anillo rocoso',
        w * 0.5,
        h - 10,
        ringHeat > 0.25 ? '#fdba74' : '#cbd5e1'
      );
    }
  } else if (isCollided && telemetry.hasActiveSatellite) {
    if (noSunlight) {
      drawCrispCaption(
        ctx,
        'Sin luz solar',
        layout.targetX,
        Math.min(h - 10, layout.targetY + layout.drawRadius + 16),
        '#94a3b8'
      );
    } else {
      drawCrispCaption(
        ctx,
        phase.isSolarEclipse ? 'Eclipse Solar' : 'Proto-Luna',
        layout.targetX,
        Math.min(h - 10, layout.targetY + layout.drawRadius + 16),
        '#e2e8f0'
      );
    }
  } else {
    const captionY =
      layout.drawRadius > h * 0.34
        ? h - 10
        : Math.min(h - 10, layout.targetY + layout.drawRadius + 16);
    if (noSunlight) {
      drawCrispCaption(ctx, 'Sin luz solar', layout.targetX, captionY, '#94a3b8');
    } else {
      const label =
        state.status === OrbitStatus.Ruptured
          ? 'Escapando al espacio'
          : phase.isSolarEclipse
            ? 'Eclipse Solar'
            : layout.brightnessMult < 0.02
              ? 'Luna en penumbra'
              : state.moonMassMultiplier >= 3.0
                ? 'Súper-Luna'
                : 'Luna simulada';
      drawCrispCaption(ctx, label, layout.targetX, captionY, '#e2e8f0');
    }
  }

  ctx.restore();
}

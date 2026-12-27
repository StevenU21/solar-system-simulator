import { SOLAR_PLANETS } from '../src/config/catalogs';
import { PHYSICS_CONSTANTS, VISUAL_SCALES } from '../src/config/constants';
import { ClimateScenario, CollisionRegime, OrbitStatus, SolarEventMode, SolarPhase } from '../src/config/enums';
import {
  AsteroidBeltState,
  createInitialAsteroidBelt,
  resetAsteroidBelt,
  respawnAsteroidSafe,
  stepAsteroidBelt
} from '../src/physics/asteroidBelt';
import {
  launchChicxulubAsteroid,
  stepAsteroidImpact,
  triggerAsteroidImpactNow
} from '../src/physics/asteroidImpact';
import {
  applyBaselineMoonVelocity,
  applySecularTidalCircularization,
  resetBinaryOrbit,
  setCollisionCourseVelocity,
  stepBinaryHillRK4
} from '../src/physics/binaryOrbit';
import {
  applyPostCollisionBodyChanges,
  calculateCollisionMetrics,
  calculateRocheDisintegrationMetrics
} from '../src/physics/collisionPhysics';
import {
  completeIceCometNow,
  computeClimateVisualFactors,
  deliverIceCometWater,
  getTargetBaseAtmosphereAtm,
  initializePostCollisionClimate,
  launchIceComet,
  stepClimateAndLife,
  stepIceComet
} from '../src/physics/climateEngine';
import { launchGiantComet, stepCometRK4 } from '../src/physics/comet';
import { launchIntruderStar, stepIntruderStarRK4 } from '../src/physics/intruderStar';
import {
  computeAlphaCentauriOrbit,
  computePlanetInspectorTelemetry,
  computeRocheDisruptionIntensity,
  computeTelemetrySnapshot,
  getCollisionLimitKm,
  getHillRadiusKm,
  getProtoMoonDistanceKm,
  getRocheDisruptionLimitKm,
  hasActiveProtoMoon
} from '../src/physics/orbitalMath';
import {
  activateAlphaCentauriDeath,
  activateBlackHoleSun,
  ALPHA_CEN_DEATH_EPOCH_YEARS,
  setSolarEventMode,
  SOLAR_DEATH_EPOCH_YEARS,
  stepAlphaCentauriEvolution,
  stepSolarEvolution
} from '../src/physics/solarEvolution';
import {
  applySolarEscapeImpulse,
  resetSolarOrbit,
  stepSolarOrbitRK4
} from '../src/physics/solarOrbit';
import {
  ejectSolarPlanet,
  repositionSolarPlanet,
  resetSingleSolarPlanet,
  setSolarPlanetMassMultiplier,
  stepSolarPlanetsPhysics
} from '../src/physics/solarPlanetsPhysics';
import {
  completeSolarStormNow,
  launchSolarStorm,
  stepSolarStorm
} from '../src/physics/solarStorm';
import {
  activateSupernova,
  completeSupernovaShockwaveNow,
  stepSupernova,
  SUPERNOVA_REMNANT_MASS_SOLAR
} from '../src/physics/supernova';
import { createInitialSimulationState } from '../src/state/simulationState';
import { createSeededRandom } from '../src/utils/random';

let passed = 0;
let failed = 0;

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(message);
  }
}

function assertFinite(value: number, label: string): void {
  assert(Number.isFinite(value), `${label} debe ser finito (obtenido: ${value})`);
}

function runTest(name: string, fn: () => void): void {
  try {
    fn();
    passed++;
    console.log(`PASS  ${name}`);
  } catch (error) {
    failed++;
    const detail = error instanceof Error ? error.message : String(error);
    console.error(`FAIL  ${name}: ${detail}`);
  }
}

function createBaselineState(au = 1.0) {
  const state = createInitialSimulationState();
  resetSolarOrbit(state, au);
  resetBinaryOrbit(state);
  return state;
}

runTest('Equilibrio base Tierra-Luna (20 años)', () => {
  const state = createBaselineState(1.0);
  const dtDays = 2.0;
  const steps = Math.round((20 * PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS) / dtDays);
  let minR = Infinity;
  let maxR = 0;

  for (let i = 0; i < steps; i++) {
    state.daysElapsed += dtDays;
    stepSolarOrbitRK4(state, dtDays);
    stepBinaryHillRK4(state, dtDays);
    stepSolarPlanetsPhysics(state, dtDays);
    stepClimateAndLife(state, dtDays, false);
    minR = Math.min(minR, state.solar.rAU);
    maxR = Math.max(maxR, state.solar.rAU);
  }

  const e = (maxR - minR) / (maxR + minR);
  assertFinite(state.solar.rAU, 'solar.rAU');
  assertFinite(state.climate.tempC, 'climate.tempC');
  assert(e < 0.001, `Excentricidad terrestre esperada < 0.001, obtenida ${e.toFixed(6)}`);
  assert(
    state.climate.tempC >= 14.0 && state.climate.tempC <= 15.6,
    `Temperatura esperada en [14.0, 15.6] °C, obtenida ${state.climate.tempC.toFixed(2)}`
  );
  assert(
    state.climate.atmosphere >= 0.98 && state.climate.atmosphere <= 1.02,
    `Atmósfera esperada en [0.98, 1.02] atm, obtenida ${state.climate.atmosphere.toFixed(3)}`
  );
  assert(state.climate.lifeProb >= 94, `Vida esperada >= 94%, obtenida ${state.climate.lifeProb.toFixed(2)}%`);
  assert(state.status === OrbitStatus.Stable, `Estado orbital esperado stable, obtenido ${state.status}`);
  assert(state.solarPlanets.length === 7, `Se esperan 7 planetas adicionales (8 con la Tierra), obtenidos ${state.solarPlanets.length}`);
  const uranus = state.solarPlanets.find((p) => p.name === 'Urano');
  const neptune = state.solarPlanets.find((p) => p.name === 'Neptuno');
  assert(Boolean(uranus) && !uranus!.ejected && uranus!.eccentricity < 0.01, 'Urano debe estar ligado y estable');
  assert(Boolean(neptune) && !neptune!.ejected && neptune!.eccentricity < 0.01, 'Neptuno debe estar ligado y estable');
  assert(uranus!.estimatedTempC < -150, `Urano debe estar frío (< -150 °C), obtenido ${uranus!.estimatedTempC.toFixed(1)}`);
  assert(neptune!.estimatedTempC < -150, `Neptuno debe estar frío (< -150 °C), obtenido ${neptune!.estimatedTempC.toFixed(1)}`);
  const snap = computeTelemetrySnapshot(state);
  assert(
    snap.earthOrbitalSpeedKmS >= 29.0 && snap.earthOrbitalSpeedKmS <= 30.5,
    `Traslación terrestre esperada en [29.0, 30.5] km/s, obtenida ${snap.earthOrbitalSpeedKmS.toFixed(2)}`
  );
  assert(
    snap.earthRotationSpeedKmH >= 1660 && snap.earthRotationSpeedKmH <= 1690,
    `Rotación terrestre esperada en [1660, 1690] km/h, obtenida ${snap.earthRotationSpeedKmH.toFixed(1)}`
  );
});

runTest('Muerte del Sol en 500 años (1.00 UA y 0.72 UA)', () => {
  const normal = createBaselineState(1.0);
  normal.sun.active = true;
  normal.sun.epochYearOffset = SOLAR_DEATH_EPOCH_YEARS;
  const dtDays = 10;
  const totalSteps = Math.round((505 * PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS) / dtDays);

  for (let i = 0; i < totalSteps; i++) {
    normal.daysElapsed += dtDays;
    stepSolarEvolution(normal, dtDays);
    stepSolarOrbitRK4(normal, dtDays);
    stepSolarPlanetsPhysics(normal, dtDays);
    stepClimateAndLife(normal, dtDays, true);
  }

  const mercury = normal.solarPlanets.find((p) => p.name === 'Mercurio');
  const venus = normal.solarPlanets.find((p) => p.name === 'Venus');
  assert(normal.sun.phase === SolarPhase.WhiteDwarf, `Fase final esperada white_dwarf, obtenida ${normal.sun.phase}`);
  assert(Math.abs(normal.sun.massSolar - 0.55) < 0.02, `Masa solar final esperada ~0.55 M☉, obtenida ${normal.sun.massSolar.toFixed(3)}`);
  assert(Boolean(mercury?.engulfed), 'Mercurio debe ser engullido');
  assert(Boolean(venus?.engulfed), 'Venus debe ser engullido');
  assert(!normal.solar.engulfed, 'La Tierra a 1.00 UA debe sobrevivir');
  assert(normal.solar.rAU > 1.65, `Órbita expandida esperada > 1.65 UA, obtenida ${normal.solar.rAU.toFixed(2)}`);
  const saturn = normal.solarPlanets.find((p) => p.name === 'Saturno')!;
  assert(saturn.ringIntegrity < 0.5, `Anillos de Saturno deben sublimar (< 0.5), obtenido ${saturn.ringIntegrity.toFixed(2)}`);
  assert(
    normal.climate.atmosphere < 0.1,
    `La atmósfera de la Tierra a 1.00 UA debe haber sido erosionada (< 0.1 atm), obtenida ${normal.climate.atmosphere.toFixed(3)}`
  );
  assert(
    normal.climate.liquidWater < 0.02,
    `La Tierra a 1.00 UA no debe conservar agua líquida (< 0.02), obtenida ${normal.climate.liquidWater.toFixed(3)}`
  );
  assert(
    normal.climate.iceCover < 0.05,
    `Sin atmósfera ni agua, la Tierra a 1.00 UA no debe tener hielo (< 0.05), obtenido ${normal.climate.iceCover.toFixed(3)}`
  );
  assert(
    normal.climate.lifeProb === 0,
    `La Tierra a 1.00 UA debe quedar estrictamente en 0% de vida, obtenida ${normal.climate.lifeProb.toFixed(2)}%`
  );
  assert(
    normal.climate.factors.temp === 0,
    `El factor Temp/Agua de la Tierra a 1.00 UA debe ser 0%, obtenido ${normal.climate.factors.temp}%`
  );
  const uranus = normal.solarPlanets.find((p) => p.name === 'Urano');
  const neptune = normal.solarPlanets.find((p) => p.name === 'Neptuno');
  assert(Boolean(uranus) && !uranus!.engulfed && !uranus!.ejected, 'Urano debe sobrevivir ligado tras la Gigante Roja');
  assert(Boolean(neptune) && !neptune!.engulfed && !neptune!.ejected, 'Neptuno debe sobrevivir ligado tras la Gigante Roja');
  assert(Math.hypot(uranus!.xAU, uranus!.zAU) > uranus!.initialAU * 1.4, 'La órbita de Urano debe expandirse');
  assert(Math.hypot(neptune!.xAU, neptune!.zAU) > neptune!.initialAU * 1.4, 'La órbita de Neptuno debe expandirse');

  const inner = createBaselineState(0.72);
  inner.sun.active = true;
  for (let i = 0; i < totalSteps; i++) {
    inner.daysElapsed += dtDays;
    stepSolarEvolution(inner, dtDays);
    stepSolarOrbitRK4(inner, dtDays);
    stepSolarPlanetsPhysics(inner, dtDays);
    stepClimateAndLife(inner, dtDays, true);
  }
  assert(inner.solar.engulfed, 'La Tierra a 0.72 UA debe ser engullida durante la Gigante Roja');
});

runTest('Rescate orbital en Enana Blanca (2.40 UA -> 0.05 UA)', () => {
  const state = createBaselineState(2.4);
  state.sun.active = true;
  const dtDays = 10;
  const steps500 = Math.round((505 * PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS) / dtDays);

  for (let i = 0; i < steps500; i++) {
    state.daysElapsed += dtDays;
    stepSolarEvolution(state, dtDays);
    stepSolarOrbitRK4(state, dtDays);
    stepSolarPlanetsPhysics(state, dtDays);
    stepClimateAndLife(state, dtDays, true);
  }

  assert(state.sun.phase === SolarPhase.WhiteDwarf, 'Debe alcanzar fase Enana Blanca');
  assert(state.climate.atmosphere >= 0.85, `Atmósfera rescatada esperada >= 0.85 atm, obtenida ${state.climate.atmosphere.toFixed(3)}`);
  assert(state.climate.iceCover >= 0.9, `Hielo esperado >= 0.90, obtenido ${state.climate.iceCover.toFixed(3)}`);

  resetSolarOrbit(state, 0.05);
  const stepsThaw = Math.round((40 * PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS) / dtDays);
  for (let i = 0; i < stepsThaw; i++) {
    state.daysElapsed += dtDays;
    stepSolarOrbitRK4(state, dtDays);
    stepClimateAndLife(state, dtDays, true);
  }

  assertFinite(state.climate.tempC, 'tempC tras rescate');
  assert(state.climate.liquidWater >= 0.3, `Agua líquida esperada >= 0.30, obtenida ${state.climate.liquidWater.toFixed(3)}`);
  assert(state.climate.tempC > 0, `Temperatura esperada > 0 °C en 0.05 UA, obtenida ${state.climate.tempC.toFixed(2)}`);
});

runTest('Estrella intrusa hiperbólica (0.50 M☉, caos elíptico sin expulsar la Tierra)', () => {
  const state = createBaselineState(1.0);
  launchIntruderStar(state);
  const dtDays = 4;
  const totalSteps = Math.round((12 * PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS) / dtDays);

  for (let i = 0; i < totalSteps; i++) {
    state.daysElapsed += dtDays;
    stepIntruderStarRK4(state, dtDays);
    stepSolarOrbitRK4(state, dtDays);
    stepSolarPlanetsPhysics(state, dtDays);
    stepClimateAndLife(state, dtDays, true);
    assertFinite(state.intruder.xAU, 'intruder.xAU');
    assertFinite(state.solar.rAU, 'solar.rAU con intrusa');
  }

  const muSun = PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2 * state.sun.massSolar;
  const rE = Math.hypot(state.solar.xAU, state.solar.zAU);
  const v2E = state.solar.vxAU * state.solar.vxAU + state.solar.vzAU * state.solar.vzAU;
  const energyE = 0.5 * v2E - muSun / Math.max(0.1, rE);
  const hE = state.solar.xAU * state.solar.vzAU - state.solar.zAU * state.solar.vxAU;
  const earthE = Math.sqrt(Math.max(0, 1 + (2 * energyE * hE * hE) / (muSun * muSun)));

  assert(state.intruder.minSunDistanceAU < 2.2, `Perihelio esperado < 2.2 UA, obtenido ${state.intruder.minSunDistanceAU.toFixed(2)}`);
  assert(state.intruder.departed, 'La estrella intrusa debe abandonar el sistema');
  assert(!state.solar.escaped, 'La Tierra debe permanecer ligada al Sol en órbita excéntrica');
  assert(
    earthE >= 0.22 && earthE <= 0.55,
    `Excentricidad terrestre esperada en [0.22, 0.55], obtenida ${earthE.toFixed(3)}`
  );
  const maxE = Math.max(...state.solarPlanets.map((p) => p.eccentricity));
  assert(maxE > 0.25, `Los planetas deben deformarse fuertemente (maxE=${maxE.toFixed(4)})`);
});

runTest('Agujero Negro solar (1.00 M☉, 0 L☉, 100 años)', () => {
  const state = createBaselineState(1.0);
  activateBlackHoleSun(state);
  const dtDays = 10;
  const totalSteps = Math.round((100 * PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS) / dtDays);
  let minR = Infinity;
  let maxR = 0;

  for (let i = 0; i < totalSteps; i++) {
    state.daysElapsed += dtDays;
    stepSolarOrbitRK4(state, dtDays);
    stepSolarPlanetsPhysics(state, dtDays);
    stepClimateAndLife(state, dtDays, true);
    if (i % 6 === 0) {
      stepBinaryHillRK4(state, Math.min(dtDays, 4));
    }
    minR = Math.min(minR, state.solar.rAU);
    maxR = Math.max(maxR, state.solar.rAU);
  }

  const earthE = (maxR - minR) / (maxR + minR);
  const tel = computeTelemetrySnapshot(state);

  assert(state.sun.phase === SolarPhase.BlackHole, 'Fase esperada black_hole');
  assert(Math.abs(state.solar.rAU - 1.0) < 0.005, `Órbita terrestre esperada ~1.00 UA, obtenida ${state.solar.rAU.toFixed(4)}`);
  assert(earthE < 0.001, `Excentricidad terrestre esperada < 0.001, obtenida ${earthE.toFixed(6)}`);
  assert(state.climate.tempC < -235, `Tierra debe congelarse < -235 °C, obtenido ${state.climate.tempC.toFixed(2)}`);
  assert(state.climate.atmosphere >= 0.98, `Atmósfera esperada >= 0.98 atm, obtenida ${state.climate.atmosphere.toFixed(3)}`);
  assert(state.climate.lifeProb >= 3.0 && state.climate.lifeProb <= 4.0, `Piso geotérmico esperado en [3, 4]%, obtenido ${state.climate.lifeProb.toFixed(2)}%`);
  assert(tel.solarFlux === 0, `Flujo solar esperado 0, obtenido ${tel.solarFlux}`);
  assert(tel.fullBrightnessMultiplier === 0, `Brillo lunar esperado 0, obtenido ${tel.fullBrightnessMultiplier}`);
  assert(tel.phase.name === 'Sin luz solar', `Fase lunar esperada Sin luz solar, obtenida ${tel.phase.name}`);
  assert(tel.phase.illumPct === 0, `Iluminación lunar esperada 0%, obtenida ${tel.phase.illumPct}%`);
  assert(!tel.phase.isSolarEclipse, 'Sin luz solar no debe reportar eclipse');

  for (const p of state.solarPlanets) {
    assert(p.eccentricity < 0.01, `${p.name} debe conservar órbita (e=${p.eccentricity.toFixed(6)})`);
    assert(p.estimatedTempC < -240, `${p.name} debe congelarse < -240 °C (obtenido ${p.estimatedTempC.toFixed(2)})`);
    assert(!p.ejected && !p.engulfed, `${p.name} no debe eyectarse ni engullirse`);
  }
});

runTest('Impacto asteroide Chicxulub 10 km (80 años)', () => {
  const state = createBaselineState(1.0);
  launchChicxulubAsteroid(state);
  triggerAsteroidImpactNow(state);
  const dtDays = 5;
  const totalSteps = Math.round((80 * PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS) / dtDays);
  let minTempC = state.climate.tempC;
  let minLifeProb = state.climate.lifeProb;
  let y65Temp = 0;
  let y65Life = 0;
  let y65Ice = 0;

  for (let i = 1; i <= totalSteps; i++) {
    state.daysElapsed += dtDays;
    stepSolarOrbitRK4(state, dtDays);
    stepClimateAndLife(state, dtDays, true);
    stepAsteroidImpact(state, 0.016, dtDays);
    minTempC = Math.min(minTempC, state.climate.tempC);
    minLifeProb = Math.min(minLifeProb, state.climate.lifeProb);
    assertFinite(state.climate.tempC, 'tempC Chicxulub');
    const yr = Math.floor(state.asteroidImpact.yearsSinceImpact);
    if (yr === 65 && y65Life === 0) {
      y65Temp = state.climate.tempC;
      y65Life = state.climate.lifeProb;
      y65Ice = state.climate.iceCover;
    }
  }

  assert(
    minTempC >= -15 && minTempC <= -5,
    `Mínimo térmico esperado en [-15, -5] °C, obtenido ${minTempC.toFixed(2)}`
  );
  assert(
    minLifeProb >= 20 && minLifeProb <= 36,
    `Extinción parcial esperada en [20, 36]%, obtenida ${minLifeProb.toFixed(2)}%`
  );
  assert(y65Temp > 12, `Recuperación térmica año 65 esperada > 12 °C, obtenida ${y65Temp.toFixed(2)}`);
  assert(y65Life >= 85, `Recuperación biológica año 65 esperada >= 85%, obtenida ${y65Life.toFixed(2)}%`);
  assert(y65Ice < 0.25, `Hielo año 65 esperado < 0.25, obtenido ${y65Ice.toFixed(3)}`);
});

runTest('Tormenta solar / auroras (22 segundos, inocua)', () => {
  const state = createBaselineState(1.0);
  launchSolarStorm(state);
  const dtSec = 0.05;
  const dtDays = 3.0 * dtSec;
  let minR = Infinity;
  let maxR = 0;
  let hitAt = -1;
  let maxImpact = 0;
  let maxAurora = 0;

  for (let i = 0; i < 460; i++) {
    state.daysElapsed += dtDays;
    stepSolarOrbitRK4(state, dtDays);
    stepBinaryHillRK4(state, dtDays);
    stepClimateAndLife(state, dtDays, false);
    const res = stepSolarStorm(state, dtSec);
    if (res.hitEarthNow) {
      hitAt = state.solarStorm.elapsedSec;
    }
    minR = Math.min(minR, state.solar.rAU);
    maxR = Math.max(maxR, state.solar.rAU);
    maxImpact = Math.max(maxImpact, state.solarStorm.impactIntensity);
    maxAurora = Math.max(maxAurora, state.solarStorm.auroraIntensity);
  }

  const e = (maxR - minR) / (maxR + minR);
  assert(hitAt >= 2.5 && hitAt <= 4.0, `Impacto CME esperado en [2.5, 4.0] s, obtenido ${hitAt.toFixed(2)}`);
  assert(maxImpact >= 0.9, `Impacto magnético esperado >= 0.9, obtenido ${maxImpact.toFixed(3)}`);
  assert(maxAurora >= 0.9, `Intensidad de auroras esperada >= 0.9, obtenida ${maxAurora.toFixed(3)}`);
  assert(!state.solarStorm.active, 'La tormenta debe finalizar sola a los 22 s');
  assert(e < 0.0001, `La tormenta no debe alterar la órbita (e=${e.toFixed(6)})`);
  assert(
    state.climate.tempC >= 14.5 && state.climate.tempC <= 15.1,
    `La tormenta no debe alterar la temperatura (obtenida ${state.climate.tempC.toFixed(2)})`
  );

  const unshieldedJump = createBaselineState(1.0);
  unshieldedJump.magneticFieldEnabled = false;
  launchSolarStorm(unshieldedJump);
  const jumpRes = completeSolarStormNow(unshieldedJump);
  assert(
    jumpRes.hitEarthNow &&
      jumpRes.finishedNow &&
      !unshieldedJump.solarStorm.active &&
      unshieldedJump.climate.radiationDamage > 0.5,
    'completeSolarStormNow debe resolver la tormenta y aplicar daño sin magnetosfera'
  );
});

runTest('Colisión lunar, punto de Draper y Proto-Luna (600 años)', () => {
  const state = createBaselineState(1.0);
  state.status = OrbitStatus.Collided;
  initializePostCollisionClimate(state);
  assert(state.climate.tempC === 2250, `Temperatura inicial de magma esperada 2250 °C, obtenida ${state.climate.tempC}`);

  const dtDays = 10;
  const totalSteps = Math.round((600 * PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS) / dtDays);
  for (let i = 0; i < totalSteps; i++) {
    state.daysElapsed += dtDays;
    stepSolarOrbitRK4(state, dtDays);
    stepClimateAndLife(state, dtDays, true);
  }

  const visuals = computeClimateVisualFactors(state);
  assert(state.climate.tempC < 525, `Debe enfriarse bajo 525 °C (obtenido ${state.climate.tempC.toFixed(2)})`);
  assert(visuals.magmaFactor === 0, `Incandescencia esperada 0 bajo Draper, obtenida ${visuals.magmaFactor}`);
  assert(hasActiveProtoMoon(state), 'Debe formarse una Proto-Luna activa a los 600 años');
  assert(
    getProtoMoonDistanceKm(state) < getHillRadiusKm(state),
    'La Proto-Luna debe permanecer dentro de la Esfera de Hill'
  );
});

runTest('Colisión diferenciada: Súper-Tierra absorbe el impacto vs Tierra base', () => {
  const base = createBaselineState(1.0);
  setCollisionCourseVelocity(base);
  for (let i = 0; i < 600; i++) {
    const res = stepBinaryHillRK4(base, 0.25);
    if (res.collided) {
      base.collision = calculateCollisionMetrics(base, res.impactVelocityKmPerDay);
      break;
    }
  }
  assert(
    base.collision.regime === CollisionRegime.GlobalMagma,
    `Régimen base esperado global_magma, obtenido ${base.collision.regime}`
  );

  const superEarth = createBaselineState(1.0);
  superEarth.earthMass = 4.5;
  superEarth.earthRadius = 1.55;
  resetBinaryOrbit(superEarth);
  setCollisionCourseVelocity(superEarth);
  for (let i = 0; i < 600; i++) {
    const res = stepBinaryHillRK4(superEarth, 0.25);
    if (res.collided) {
      superEarth.collision = calculateCollisionMetrics(
        superEarth,
        res.impactVelocityKmPerDay
      );
      break;
    }
  }
  assert(
    superEarth.collision.regime === CollisionRegime.RegionalMelt,
    `Régimen Súper-Tierra esperado regional_melt, obtenido ${superEarth.collision.regime}`
  );
  assert(
    superEarth.collision.energyJoules > base.collision.energyJoules,
    'Súper-Tierra libera más Joules totales por mayor velocidad de escape'
  );
  assert(
    superEarth.collision.energyToBindingRatio < base.collision.energyToBindingRatio,
    'Súper-Tierra debe tener menor E/U_g que la Tierra normal'
  );
  assert(
    superEarth.collision.initialTempC < 2000,
    `Temperatura inicial Súper-Tierra esperada < 2000 °C, obtenida ${superEarth.collision.initialTempC}`
  );
  assert(
    superEarth.collision.coolingScale < base.collision.coolingScale,
    'Súper-Tierra debe enfriarse más rápido (menor coolingScale)'
  );
  assert(
    superEarth.collision.atmoRetentionFactor > base.collision.atmoRetentionFactor,
    'Súper-Tierra debe retener mejor la atmósfera'
  );
  assert(
    superEarth.collision.protoMoonMassRatio < base.collision.protoMoonMassRatio,
    'Súper-Tierra debe formar una Proto-Luna más pequeña que la Tierra base'
  );
});

runTest('Colisión diferenciada: Súper-Luna (tipo Theia) crea sinestia y acelera rotación', () => {
  const state = createBaselineState(1.0);
  state.moonMassMultiplier = 9.0;
  state.moonRadiusMultiplier = Math.pow(9.0, 0.305);
  resetBinaryOrbit(state);
  setCollisionCourseVelocity(state);
  let impactV = 0;
  for (let i = 0; i < 600; i++) {
    const res = stepBinaryHillRK4(state, 0.25);
    if (res.collided) {
      impactV = res.impactVelocityKmPerDay;
      break;
    }
  }
  const metrics = calculateCollisionMetrics(state, impactV);
  state.collision = metrics;
  const prevRot = state.earthRotationMultiplier;
  const prevMass = state.earthMass;
  applyPostCollisionBodyChanges(state, metrics);

  assert(
    metrics.regime === CollisionRegime.GiantSynestia,
    `Régimen Súper-Luna esperado giant_synestia, obtenido ${metrics.regime}`
  );
  assert(
    metrics.initialTempC > 3000,
    `Temperatura inicial Theia esperada > 3000 °C, obtenida ${metrics.initialTempC}`
  );
  assert(
    metrics.coolingScale > 1.2,
    `Súper-Luna debe enfriar más lento (coolingScale=${metrics.coolingScale.toFixed(2)})`
  );
  assert(
    metrics.protoMoonMassRatio > 0.5,
    `Proto-Luna tipo Theia esperada > 0.5× Luna, obtenida ${metrics.protoMoonMassRatio.toFixed(2)}`
  );
  assert(
    metrics.accretedMassEarth > 0.03 && state.earthMass > prevMass + 0.03,
    'La Tierra debe acrecer masa medible tras el impacto tipo Theia'
  );
  assert(
    state.earthRotationMultiplier > prevRot * 1.15,
    `La rotación debe acelerarse tras impacto oblicuo masivo (${prevRot.toFixed(2)} -> ${state.earthRotationMultiplier.toFixed(2)})`
  );
});

runTest('Colisión diferenciada: Disrupción catastrófica (Marte + Súper-Luna 12×)', () => {
  const state = createBaselineState(1.0);
  state.earthMass = 0.11;
  state.earthRadius = 0.53;
  state.moonMassMultiplier = 12.0;
  state.moonRadiusMultiplier = Math.pow(12.0, 0.305);
  resetBinaryOrbit(state);
  setCollisionCourseVelocity(state);
  let impactV = 0;
  for (let i = 0; i < 600; i++) {
    const res = stepBinaryHillRK4(state, 0.25);
    if (res.collided) {
      impactV = res.impactVelocityKmPerDay;
      break;
    }
  }
  const metrics = calculateCollisionMetrics(state, impactV);
  state.collision = metrics;
  const prevMass = state.earthMass;
  const prevRadius = state.earthRadius;
  applyPostCollisionBodyChanges(state, metrics);
  initializePostCollisionClimate(state);

  assert(
    metrics.regime === CollisionRegime.CatastrophicDisruption,
    `Régimen esperado catastrophic_disruption, obtenido ${metrics.regime}`
  );
  assert(
    metrics.escapeFraction > 0.35,
    `Fracción de escape esperada > 0.35, obtenida ${metrics.escapeFraction.toFixed(3)}`
  );
  assert(
    metrics.waterSurvivalFactor < 0.3,
    `Supervivencia hídrica esperada < 0.30, obtenida ${metrics.waterSurvivalFactor.toFixed(3)}`
  );
  assert(
    state.climate.waterInventory < 0.3,
    `Inventario de agua post-disrupción esperado < 0.30, obtenido ${state.climate.waterInventory.toFixed(3)}`
  );
  assert(
    state.earthMass > prevMass * 1.4 && state.earthRadius > prevRadius * 1.1,
    'El cuerpo primario debe aumentar sustancialmente masa y radio al absorber la Súper-Luna'
  );
});

runTest('Distancia/oblicuidad y límite de Roche dependiente de densidad', () => {
  const near = createBaselineState(1.0);
  near.initialDistanceDL = 0.4;
  resetBinaryOrbit(near);
  setCollisionCourseVelocity(near);
  let nearV = 0;
  for (let i = 0; i < 400; i++) {
    const res = stepBinaryHillRK4(near, 0.1);
    if (res.collided) {
      nearV = res.impactVelocityKmPerDay;
      break;
    }
  }
  const nearMetrics = calculateCollisionMetrics(near, nearV);

  const far = createBaselineState(1.0);
  far.initialDistanceDL = 3.5;
  resetBinaryOrbit(far);
  setCollisionCourseVelocity(far);
  let farV = 0;
  for (let i = 0; i < 2000; i++) {
    const res = stepBinaryHillRK4(far, 0.25);
    if (res.collided) {
      farV = res.impactVelocityKmPerDay;
      break;
    }
  }
  const farMetrics = calculateCollisionMetrics(far, farV);

  assert(
    farMetrics.impactVelocityKmS > nearMetrics.impactVelocityKmS,
    `Caer desde 3.5× DL (${farMetrics.impactVelocityKmS.toFixed(3)} km/s) debe impactar más rápido que desde 0.4× DL (${nearMetrics.impactVelocityKmS.toFixed(3)} km/s)`
  );
  assert(
    farMetrics.impactObliquity > nearMetrics.impactObliquity,
    `Caer desde 3.5× DL (${farMetrics.impactObliquity.toFixed(3)}) debe ser más oblicuo que desde 0.4× DL (${nearMetrics.impactObliquity.toFixed(3)})`
  );

  const compact = createBaselineState(1.0);
  compact.earthMass = 1.0;
  compact.earthRadius = 0.5;
  resetBinaryOrbit(compact);
  const compactRoche = getRocheDisruptionLimitKm(compact);
  const compactColl = getCollisionLimitKm(compact);
  compact.rel.x = (compactColl + compactRoche) * 0.5;
  compact.rel.y = 0;
  compact.rel.z = 0;
  const compactStress = computeRocheDisruptionIntensity(compact);

  const puffy = createBaselineState(1.0);
  puffy.earthMass = 1.0;
  puffy.earthRadius = 2.5;
  resetBinaryOrbit(puffy);
  const puffyRoche = getRocheDisruptionLimitKm(puffy);
  const puffyStress = computeRocheDisruptionIntensity(puffy);

  assert(
    compactRoche > compactColl && compactStress > 0.3,
    `Tierra compacta debe activar disrupción de Roche (roche=${Math.round(compactRoche)}, coll=${Math.round(compactColl)}, stress=${compactStress.toFixed(2)})`
  );
  assert(
    puffyRoche === 0 && puffyStress === 0,
    `Tierra muy poco densa (2.5 R⊕) no debe activar disrupción antes del contacto (roche=${puffyRoche}, stress=${puffyStress})`
  );
});

runTest('Desintegración de Roche en órbita cercana (0.40× DL -> anillo sin océano de magma)', () => {
  const state = createBaselineState(1.0);
  state.initialDistanceDL = 0.4;
  resetBinaryOrbit(state);

  let disintegrated = false;
  let orbitalV = 0;
  for (let i = 0; i < 60; i++) {
    const res = stepBinaryHillRK4(state, 0.5);
    if (res.rocheDisintegrated) {
      disintegrated = true;
      orbitalV = res.impactVelocityKmPerDay;
      break;
    }
    if (res.collided) {
      break;
    }
  }

  assert(
    disintegrated && state.rocheBreakupProgress >= 1,
    `La Luna a 0.40× DL debe desintegrarse por Roche (disintegrated=${disintegrated}, progress=${state.rocheBreakupProgress.toFixed(2)})`
  );

  const metrics = calculateRocheDisintegrationMetrics(state, orbitalV);
  state.status = OrbitStatus.Collided;
  state.collision = metrics;
  applyPostCollisionBodyChanges(state, metrics);
  initializePostCollisionClimate(state);

  assert(
    metrics.regime === CollisionRegime.RocheDisintegration,
    `Régimen esperado roche_disintegration, obtenido ${metrics.regime}`
  );
  assert(
    metrics.initialTempC < 525,
    `Desintegración de Roche no debe superar punto de Draper (525 °C), obtenida ${metrics.initialTempC} °C`
  );
  assert(
    metrics.debrisMassScale > 1.0,
    `Debe formar un anillo denso (debrisMassScale=${metrics.debrisMassScale.toFixed(2)})`
  );
  assert(
    metrics.escapeFraction <= 0.1,
    `Fracción de escape esperada <= 0.10, obtenida ${metrics.escapeFraction}`
  );
  assert(
    metrics.waterSurvivalFactor > 0.5,
    `Supervivencia hídrica esperada > 0.50, obtenida ${metrics.waterSurvivalFactor.toFixed(2)}`
  );
});

runTest('Asteroides cercanos: desvío y cero penetraciones', () => {
  const state = createBaselineState(1.0);
  const earthPos = {
    x: state.solar.xAU * VISUAL_SCALES.AU_TO_UNITS,
    y: 0,
    z: state.solar.zAU * VISUAL_SCALES.AU_TO_UNITS
  };
  const moonPos = { x: earthPos.x + 6.2, y: 0, z: earthPos.z };

  const earthHitAU =
    (VISUAL_SCALES.EARTH_VISUAL_RADIUS * state.earthRadius + 0.36) /
    VISUAL_SCALES.AU_TO_UNITS;
  const moonHitAU =
    (VISUAL_SCALES.MOON_VISUAL_RADIUS + 0.3) / VISUAL_SCALES.AU_TO_UNITS;

  const rand = createSeededRandom(2025);
  const belt: AsteroidBeltState = {
    rand,
    bodies: [
      { xAU: 1.08, zAU: 0.0, vxAU: -0.025, vzAU: 0, yOffset: 0, rotY: 0, cooldownDays: 0 },
      { xAU: 1.08, zAU: earthHitAU * 1.15, vxAU: -0.022, vzAU: 0, yOffset: 0, rotY: 0, cooldownDays: 0 },
      { xAU: moonPos.x / VISUAL_SCALES.AU_TO_UNITS + 0.03, zAU: moonPos.z / VISUAL_SCALES.AU_TO_UNITS, vxAU: -0.02, vzAU: state.solar.vzAU, yOffset: 0, rotY: 0, cooldownDays: 0 },
      { xAU: 1.25, zAU: 0.1, vxAU: 0.0, vzAU: -0.015, yOffset: 0, rotY: 0, cooldownDays: 0 }
    ]
  };

  let penetrations = 0;
  let moonPenetrations = 0;
  let deflections = 0;

  for (const dtDays of [1.0, 4.0]) {
    for (let i = 0; i < 250; i++) {
      deflections += stepAsteroidBelt(belt, state, dtDays, earthPos, moonPos);
      for (const b of belt.bodies) {
        assertFinite(b.xAU, 'asteroid.xAU');
        assertFinite(b.zAU, 'asteroid.zAU');
        assertFinite(b.vxAU, 'asteroid.vxAU');
        assertFinite(b.vzAU, 'asteroid.vzAU');

        const dEarth = Math.hypot(
          b.xAU - earthPos.x / VISUAL_SCALES.AU_TO_UNITS,
          b.yOffset / VISUAL_SCALES.AU_TO_UNITS - earthPos.y / VISUAL_SCALES.AU_TO_UNITS,
          b.zAU - earthPos.z / VISUAL_SCALES.AU_TO_UNITS
        );
        if (dEarth < earthHitAU) {
          penetrations++;
        }

        const dMoon = Math.hypot(
          b.xAU - moonPos.x / VISUAL_SCALES.AU_TO_UNITS,
          b.yOffset / VISUAL_SCALES.AU_TO_UNITS - moonPos.y / VISUAL_SCALES.AU_TO_UNITS,
          b.zAU - moonPos.z / VISUAL_SCALES.AU_TO_UNITS
        );
        if (dMoon < moonHitAU) {
          moonPenetrations++;
        }
      }
    }
  }

  const respawned = { xAU: 1.0, zAU: 0, vxAU: 0, vzAU: 0, yOffset: 0, rotY: 0, cooldownDays: 0 };
  respawnAsteroidSafe(respawned, 0.25, 0.0002959, 1.0, 0, rand);
  const safeDist = Math.hypot(respawned.xAU - 1.0, respawned.zAU);

  const freshBelt = createInitialAsteroidBelt();
  const initialFirstX = freshBelt.bodies[0].xAU;
  stepAsteroidBelt(freshBelt, state, 2.0, earthPos, moonPos);
  resetAsteroidBelt(freshBelt);
  assert(
    freshBelt.bodies[0].xAU === initialFirstX,
    'resetAsteroidBelt debe restaurar el estado determinista inicial'
  );

  assert(penetrations === 0, `Penetraciones terrestres esperadas 0, obtenidas ${penetrations}`);
  assert(moonPenetrations === 0, `Penetraciones lunares esperadas 0, obtenidas ${moonPenetrations}`);
  assert(deflections >= 2, `Desvíos esperados >= 2, obtenidos ${deflections}`);
  assert(safeDist >= 0.45, `Reinserción segura esperada >= 0.45 UA, obtenida ${safeDist.toFixed(3)}`);
});

runTest('Inspector planetario: reposición, masa de Júpiter y expulsión', () => {
  const baseState = createBaselineState(1.0);
  const heavyState = createBaselineState(1.0);

  const saturn = baseState.solarPlanets.find((p) => p.name === 'Saturno')!;
  const initialSaturnTemp = saturn.estimatedTempC;
  assert(repositionSolarPlanet(baseState, 'Saturno', 1.5), 'Debe reposicionar a Saturno');
  const saturnR = Math.hypot(saturn.xAU, saturn.zAU);
  assert(Math.abs(saturnR - 1.5) < 0.01, `Saturno esperado en 1.50 UA, obtenido ${saturnR.toFixed(2)}`);
  assert(
    saturn.estimatedTempC > initialSaturnTemp + 40,
    `Saturno cerca del Sol debe calentarse > 40 °C (antes ${initialSaturnTemp.toFixed(1)}, ahora ${saturn.estimatedTempC.toFixed(1)})`
  );

  assert(setSolarPlanetMassMultiplier(heavyState, 'Júpiter', 5.0), 'Debe escalar masa de Júpiter');
  const dtDays = 5.0;
  for (let i = 0; i < 200; i++) {
    stepSolarPlanetsPhysics(baseState, dtDays);
    stepSolarPlanetsPhysics(heavyState, dtDays);
  }
  const marsBase = baseState.solarPlanets.find((p) => p.name === 'Marte')!;
  const marsHeavy = heavyState.solarPlanets.find((p) => p.name === 'Marte')!;
  assert(
    marsHeavy.eccentricity !== marsBase.eccentricity,
    'Aumentar masa de Júpiter a 5× debe alterar la órbita de Marte'
  );

  assert(ejectSolarPlanet(baseState, 'Urano'), 'Debe expulsar a Urano');
  const uranus = baseState.solarPlanets.find((p) => p.name === 'Urano')!;
  assert(uranus.ejected, 'Urano debe quedar marcado como expulsado');

  assert(resetSingleSolarPlanet(baseState, 'Saturno'), 'Debe restaurar a Saturno');
  assert(
    Math.abs(Math.hypot(saturn.xAU, saturn.zAU) - 4.15) < 0.01 && saturn.massMultiplier === 1.0,
    'Saturno debe volver a 4.15 UA con masa 1.0×'
  );
  const saturnConfig = SOLAR_PLANETS.find((p) => p.name === 'Saturno')!;
  const inspector = computePlanetInspectorTelemetry(baseState, saturnConfig, saturn);
  assertFinite(inspector.speedKmS, 'inspector.speedKmS');
  assertFinite(inspector.realPeriodDays, 'inspector.realPeriodDays');
  assert(
    inspector.speedKmS > 8 && inspector.speedKmS < 12 && inspector.realPeriodDays > 10000,
    `Telemetría de inspector inesperada para Saturno (v=${inspector.speedKmS.toFixed(2)}, P=${inspector.realPeriodDays.toFixed(0)})`
  );
});

runTest('Supernova hipotética: pérdida súbita de masa, expulsión y Púlsar', () => {
  const state = createBaselineState(1.0);
  activateSupernova(state);

  const dtSec = 0.05;
  const dtDays = 1.5;
  let detonated = false;
  let mercuryVap = false;
  let earthHit = false;
  let becamePulsar = false;

  for (let i = 0; i < 320; i++) {
    state.daysElapsed += dtDays;
    const res = stepSupernova(state, dtSec);
    if (res.detonatedNow) {
      detonated = true;
    }
    if (res.vaporizedPlanetsNow.includes('Mercurio')) {
      mercuryVap = true;
    }
    if (res.earthHitNow) {
      earthHit = true;
    }
    if (res.becamePulsarNow) {
      becamePulsar = true;
    }
    stepSolarOrbitRK4(state, dtDays);
    stepSolarPlanetsPhysics(state, dtDays);
    stepClimateAndLife(state, dtDays, false);
  }

  const mercury = state.solarPlanets.find((p) => p.name === 'Mercurio')!;
  const jupiter = state.solarPlanets.find((p) => p.name === 'Júpiter')!;
  const neptune = state.solarPlanets.find((p) => p.name === 'Neptuno')!;
  assert(detonated, 'La supernova debe detonar');
  assert(mercuryVap && mercury.engulfed, 'Mercurio debe ser vaporizado por la onda');
  assert(earthHit, 'La onda debe impactar a la Tierra');
  assert(becamePulsar && state.sun.phase === SolarPhase.NeutronStar, 'Debe quedar un Púlsar central');
  assert(Math.abs(state.sun.massSolar - SUPERNOVA_REMNANT_MASS_SOLAR) < 0.001, 'Masa final debe ser 0.22 M☉');
  assert(state.solar.escaped, 'La Tierra debe escapar hiperbólicamente al caer la masa >75%');
  const saturn = state.solarPlanets.find((p) => p.name === 'Saturno')!;
  assert(jupiter.ejected && neptune.ejected, 'Los gigantes exteriores deben ser expulsados');
  assert(saturn.ringIntegrity < 0.1, 'Los anillos de Saturno deben sublimarse');
  assert(state.climate.atmosphere <= 0.05 && state.climate.lifeProb === 0, 'La onda debe esterilizar la Tierra');
});

runTest('Cometa Gigante (e = 0.88, doble cola antisolar y lluvia de meteoros)', () => {
  const state = createBaselineState(1.0);
  const startEarthR = state.solar.rAU;
  const startTemp = state.climate.tempC;
  launchGiantComet(state);

  assert(state.comet.active, 'El cometa debe iniciar activo');
  const dtDays = 1.0;
  let peakActivity = 0;
  let peakMeteor = 0;
  let perihelionPassed = false;
  let minIonDot = 1;
  let maxDustDiff = 0;

  for (let i = 0; i < 240; i++) {
    state.daysElapsed += dtDays;
    stepSolarOrbitRK4(state, dtDays);
    stepClimateAndLife(state, dtDays, false);
    const res = stepCometRK4(state, dtDays);
    if (res.perihelionNow) {
      perihelionPassed = true;
    }

    const r = Math.max(1e-5, Math.hypot(state.comet.xAU, state.comet.yAU, state.comet.zAU));
    const ionDot =
      (state.comet.ionDirX * state.comet.xAU +
        state.comet.ionDirY * state.comet.yAU +
        state.comet.ionDirZ * state.comet.zAU) /
      r;
    minIonDot = Math.min(minIonDot, ionDot);

    const dustIonDot =
      state.comet.dustDirX * state.comet.ionDirX +
      state.comet.dustDirY * state.comet.ionDirY +
      state.comet.dustDirZ * state.comet.ionDirZ;
    maxDustDiff = Math.max(maxDustDiff, 1 - dustIonDot);

    peakActivity = Math.max(peakActivity, state.comet.activity);
    peakMeteor = Math.max(peakMeteor, state.comet.meteorShowerIntensity);
  }

  assert(perihelionPassed, 'El cometa debe cruzar el perihelio');
  assert(
    state.comet.minSunDistanceAU < 0.5,
    `Perihelio esperado < 0.50 UA, obtenido ${state.comet.minSunDistanceAU.toFixed(3)}`
  );
  assert(minIonDot > 0.99, `La cola iónica debe apuntar siempre contra el Sol (dot=${minIonDot.toFixed(4)})`);
  assert(maxDustDiff > 0.01, 'La cola de polvo debe curvarse respecto a la cola iónica');
  assert(peakActivity > 0.75, `Actividad máxima esperada > 0.75, obtenida ${peakActivity.toFixed(3)}`);
  assert(peakMeteor > 0.25, `Lluvia de meteoros esperada > 0.25, obtenida ${peakMeteor.toFixed(3)}`);
  assert(
    Math.abs(state.solar.rAU - startEarthR) < 0.01 &&
      Math.abs(state.climate.tempC - startTemp) < 0.5,
    'El cometa no debe alterar la órbita ni el clima terrestre'
  );
});

runTest('Supertierra (4.5 M⊕, captura elíptica y circularización secular)', () => {
  const state = createBaselineState(1.0);
  state.earthMass = 4.5;
  state.earthRadius = 1.55;
  resetBinaryOrbit(state);
  applyBaselineMoonVelocity(state);

  const dtDays = 0.25;
  let minR = Infinity;
  let maxR = 0;
  let collided = false;
  for (let i = 0; i < 160; i++) {
    const res = stepBinaryHillRK4(state, dtDays);
    if (res.collided) {
      collided = true;
      break;
    }
    const r = Math.hypot(state.rel.x, state.rel.y, state.rel.z);
    minR = Math.min(minR, r);
    maxR = Math.max(maxR, r);
  }
  const initialE = (maxR - minR) / (maxR + minR);
  assert(!collided, 'La Luna no debe chocar inmediatamente con la Supertierra');
  assert(minR > 170000, `Perigeo seguro esperado > 170,000 km, obtenido ${Math.round(minR)}`);
  assert(initialE > 0.25, `Excentricidad inicial esperada > 0.25, obtenida ${initialE.toFixed(3)}`);

  for (let y = 0; y < 350; y++) {
    applySecularTidalCircularization(state, 1.0);
    stepClimateAndLife(state, PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS, true);
  }

  assert(
    state.status === OrbitStatus.Stable,
    `La órbita lunar debe estabilizarse tras 350 años (obtenido ${state.status})`
  );
  assert(
    state.climate.atmosphere > 2.5,
    `Atmósfera de Supertierra esperada > 2.5 atm, obtenida ${state.climate.atmosphere.toFixed(2)}`
  );
  assert(
    state.climate.tempC > 32,
    `Temperatura de Supertierra esperada > 32 °C, obtenida ${state.climate.tempC.toFixed(1)}`
  );
  assert(
    state.climate.lifeProb >= 20 && state.climate.lifeProb <= 78,
    `Vida de Supertierra esperada en [20, 78]%, obtenida ${state.climate.lifeProb.toFixed(1)}%`
  );
  const snap = computeTelemetrySnapshot(state);
  assert(
    snap.earthRotationPeriodHours < 17,
    `Día de Supertierra esperado < 17 h, obtenido ${snap.earthRotationPeriodHours.toFixed(1)}`
  );
  assert(
    snap.earthEscapeVelocityKmS > 18,
    `Velocidad de escape esperada > 18 km/s, obtenida ${snap.earthEscapeVelocityKmS.toFixed(1)}`
  );
});

runTest('Súper-Luna tamaño Marte (9× masa, baricentro exterior, mareas 9× y brillo ~4×)', () => {
  const state = createBaselineState(1.0);
  state.moonMassMultiplier = 9.0;
  state.moonRadiusMultiplier = 1.95;
  resetBinaryOrbit(state);

  const dtDays = 1.0;
  let collided = false;
  for (let i = 0; i < 60; i++) {
    state.daysElapsed += dtDays;
    stepSolarOrbitRK4(state, dtDays);
    const res = stepBinaryHillRK4(state, dtDays);
    if (res.collided) {
      collided = true;
    }
    stepClimateAndLife(state, dtDays, false);
  }

  const snap = computeTelemetrySnapshot(state);
  assert(!collided, 'La Súper-Luna a 1.00× DL debe orbitar de forma estable');
  assert(
    snap.barycenterOffsetKm > 30000,
    `Baricentro esperado fuera de la Tierra (> 30,000 km), obtenido ${Math.round(snap.barycenterOffsetKm)}`
  );
  assert(
    snap.tidalMultiplier >= 8.5 && snap.tidalMultiplier <= 9.5,
    `Mareas esperadas en [8.5, 9.5]×, obtenidas ${snap.tidalMultiplier.toFixed(2)}`
  );
  assert(
    snap.angularSizeMultiplier >= 1.9 && snap.angularSizeMultiplier <= 2.05,
    `Diámetro aparente esperado en [1.9, 2.05]×, obtenido ${snap.angularSizeMultiplier.toFixed(2)}`
  );
  assert(
    snap.fullBrightnessMultiplier >= 3.5 && snap.fullBrightnessMultiplier <= 4.1,
    `Brillo lleno esperado en [3.5, 4.1]×, obtenido ${snap.fullBrightnessMultiplier.toFixed(2)}`
  );
  assert(
    snap.orbitalPeriodDays >= 25.0 && snap.orbitalPeriodDays <= 26.8,
    `Periodo orbital esperado en [25.0, 26.8] d, obtenido ${snap.orbitalPeriodDays.toFixed(2)}`
  );
  assert(
    snap.earthRotationPeriodHours >= 30.0,
    `Día frenado por mareas esperado >= 30.0 h, obtenido ${snap.earthRotationPeriodHours.toFixed(1)}`
  );
  assert(
    state.climate.lifeProb >= 70 && state.climate.lifeProb <= 92,
    `Vida esperada en [70, 92]%, obtenida ${state.climate.lifeProb.toFixed(1)}%`
  );
});

runTest('Laboratorio Tierra: rotación, vacío atmosférico, desecación térmica y tormenta sin escudo', () => {
  const spinState = createInitialSimulationState();
  resetSolarOrbit(spinState, 1.0);
  resetBinaryOrbit(spinState);
  const baseSnap = computeTelemetrySnapshot(spinState);
  spinState.earthRotationMultiplier = 4.0;
  const fastSnap = computeTelemetrySnapshot(spinState);
  assert(
    fastSnap.earthRotationPeriodHours >= 5.8 && fastSnap.earthRotationPeriodHours <= 6.2,
    `Día esperado en [5.8, 6.2] h con rotación 4×, obtenido ${fastSnap.earthRotationPeriodHours.toFixed(2)} h`
  );
  assert(
    fastSnap.earthRotationSpeedKmH > baseSnap.earthRotationSpeedKmH * 3.9,
    `Velocidad ecuatorial esperada ~4× mayor, obtenida ${fastSnap.earthRotationSpeedKmH.toFixed(0)} km/h`
  );

  const airlessState = createInitialSimulationState();
  resetSolarOrbit(airlessState, 1.0);
  resetBinaryOrbit(airlessState);
  airlessState.atmosphereEnabled = false;
  for (let i = 0; i < 150; i++) {
    stepClimateAndLife(airlessState, 36.525, true);
  }
  assert(
    airlessState.climate.atmosphere < 0.02,
    `Atmósfera esperada < 0.02 atm sin aire, obtenida ${airlessState.climate.atmosphere.toFixed(4)}`
  );
  assert(
    airlessState.climate.liquidWater < 0.01 && airlessState.climate.iceCover < 0.01,
    `Agua/hielo esperados < 0.01 sin atmósfera, obtenidos ${airlessState.climate.liquidWater.toFixed(3)} / ${airlessState.climate.iceCover.toFixed(3)}`
  );
  assert(
    airlessState.climate.lifeProb === 0,
    `Vida esperada 0% en vacío, obtenida ${airlessState.climate.lifeProb.toFixed(2)}%`
  );
  assert(
    airlessState.climate.factors.tides === 0,
    `Mareas esperadas 0% sin agua líquida en vacío, obtenidas ${airlessState.climate.factors.tides}%`
  );

  const dryState = createInitialSimulationState();
  resetSolarOrbit(dryState, 0.72);
  resetBinaryOrbit(dryState);
  for (let i = 0; i < 600; i++) {
    stepClimateAndLife(dryState, 36.525, true);
  }
  assert(
    dryState.climate.tempC > 100,
    `Temperatura esperada > 100 °C en 0.72 UA, obtenida ${dryState.climate.tempC.toFixed(1)} °C`
  );
  assert(
    dryState.climate.liquidWater < 0.01 && dryState.climate.iceCover === 0,
    `Océanos secos esperados en 0.72 UA, obtenidos ${dryState.climate.liquidWater.toFixed(3)} / ${dryState.climate.iceCover.toFixed(3)}`
  );
  assert(
    dryState.climate.factors.tides === 0,
    `Mareas esperadas 0% en 0.72 UA sin océanos, obtenidas ${dryState.climate.factors.tides}%`
  );

  const unshieldedState = createInitialSimulationState();
  resetSolarOrbit(unshieldedState, 1.0);
  resetBinaryOrbit(unshieldedState);
  unshieldedState.magneticFieldEnabled = false;
  for (let i = 0; i < 600; i++) {
    stepClimateAndLife(unshieldedState, 36.525, true);
  }
  assert(
    unshieldedState.climate.solarAtmoRetention < 0.65,
    `Erosión por viento solar esperada (< 0.65), obtenida ${unshieldedState.climate.solarAtmoRetention.toFixed(3)}`
  );
  const restoredAtmo = getTargetBaseAtmosphereAtm(unshieldedState);
  assert(
    Math.abs(restoredAtmo - 1.0) < 0.001,
    `Atmósfera base esperada 1.00 atm tras restauración, obtenida ${restoredAtmo.toFixed(3)}`
  );
  unshieldedState.atmosphereEnabled = true;
  unshieldedState.climate.solarAtmoRetention = 1.0;
  unshieldedState.climate.atmosphere = restoredAtmo;
  assert(
    Math.abs(unshieldedState.climate.atmosphere - 1.0) < 0.001,
    'La restauración atmosférica debe devolver la presión a 1.00 atm'
  );

  const stormState = createInitialSimulationState();
  resetSolarOrbit(stormState, 1.0);
  resetBinaryOrbit(stormState);
  stormState.magneticFieldEnabled = false;
  const lifeBefore = stormState.climate.lifeProb;
  const atmoBefore = stormState.climate.atmosphere;
  launchSolarStorm(stormState);
  let hitUnshielded = false;
  for (let i = 0; i < 120; i++) {
    const res = stepSolarStorm(stormState, 0.1);
    if (res.hitEarthNow) {
      hitUnshielded = stormState.solarStorm.unshieldedImpact;
      break;
    }
  }
  assert(hitUnshielded, 'La CME sin campo magnético debe marcar unshieldedImpact');
  assert(
    stormState.climate.atmosphere < atmoBefore * 0.7,
    `Pérdida atmosférica esperada tras CME sin escudo, obtenida ${stormState.climate.atmosphere.toFixed(3)} atm`
  );
  assert(
    stormState.climate.radiationDamage > 0.5,
    `Daño por radiación esperado > 0.5, obtenido ${stormState.climate.radiationDamage.toFixed(2)}`
  );
  assert(
    stormState.climate.lifeProb < lifeBefore * 0.5,
    `Caída de vida esperada tras CME sin escudo, obtenida ${stormState.climate.lifeProb.toFixed(1)}%`
  );
});

runTest('Conservación de agua, Cometa de Hielo, Mundo Oceánico y evaporación del exceso', () => {
  const dryState = createInitialSimulationState();
  resetSolarOrbit(dryState, 1.0);
  resetBinaryOrbit(dryState);
  dryState.atmosphereEnabled = false;
  dryState.climate.atmosphere = 0;
  for (let i = 0; i < 300; i++) {
    stepClimateAndLife(dryState, 36.525, true);
  }
  assert(
    dryState.climate.waterInventory === 0,
    `waterInventory esperado 0 en vacío prolongado, obtenido ${dryState.climate.waterInventory.toFixed(3)}`
  );

  dryState.atmosphereEnabled = true;
  dryState.climate.solarAtmoRetention = 1.0;
  dryState.climate.atmosphere = getTargetBaseAtmosphereAtm(dryState);
  for (let i = 0; i < 200; i++) {
    stepClimateAndLife(dryState, 36.525, true);
  }
  assert(
    dryState.climate.liquidWater === 0 && dryState.climate.iceCover === 0,
    `Sin hielo ni agua, restaurar aire no debe crear océanos, obtenidos ${dryState.climate.liquidWater.toFixed(3)} / ${dryState.climate.iceCover.toFixed(3)}`
  );
  assert(
    dryState.climate.lifeProb === 0,
    `Vida esperada 0% sin agua aunque exista 1 atm, obtenida ${dryState.climate.lifeProb.toFixed(2)}%`
  );

  const iceWorld = createInitialSimulationState();
  resetSolarOrbit(iceWorld, 1.6);
  resetBinaryOrbit(iceWorld);
  for (let i = 0; i < 300; i++) {
    stepClimateAndLife(iceWorld, 36.525, true);
  }
  assert(
    iceWorld.climate.waterInventory >= 0.99 && iceWorld.climate.iceCover > 0.9,
    `Un mundo congelado debe conservar el agua como hielo (inv=${iceWorld.climate.waterInventory.toFixed(2)}, hielo=${iceWorld.climate.iceCover.toFixed(2)})`
  );
  resetSolarOrbit(iceWorld, 1.0);
  iceWorld.climate.event = ClimateScenario.HotEarth;
  for (let i = 0; i < 300; i++) {
    stepClimateAndLife(iceWorld, 36.525, true);
  }
  assert(
    iceWorld.climate.liquidWater > 0.7,
    `Al calentarse desde hielo debe recuperar océanos (> 0.70), obtenido ${iceWorld.climate.liquidWater.toFixed(3)}`
  );

  deliverIceCometWater(dryState, 0.42);
  deliverIceCometWater(dryState, 0.42);
  deliverIceCometWater(dryState, 0.42);
  assert(
    dryState.climate.waterInventory > 1.0,
    `3 cometas de hielo deben superar 1.00 de agua, obtenido ${dryState.climate.waterInventory.toFixed(2)}`
  );
  for (let i = 0; i < 200; i++) {
    stepClimateAndLife(dryState, 36.525, true);
  }
  assert(
    dryState.climate.liquidWater > 0.7 && dryState.climate.lifeProb > 60,
    `Tras cometas de hielo deben volver océanos y vida (agua=${dryState.climate.liquidWater.toFixed(2)}, vida=${dryState.climate.lifeProb.toFixed(1)}%)`
  );

  const oceanWorld = createInitialSimulationState();
  resetSolarOrbit(oceanWorld, 1.0);
  resetBinaryOrbit(oceanWorld);
  for (let i = 0; i < 4; i++) {
    deliverIceCometWater(oceanWorld, 0.42);
  }
  assert(
    oceanWorld.climate.waterInventory === 2.0,
    `Mundo oceánico esperado al tope 2.0, obtenido ${oceanWorld.climate.waterInventory.toFixed(2)}`
  );
  resetSolarOrbit(oceanWorld, 0.72);
  for (let i = 0; i < 160; i++) {
    stepClimateAndLife(oceanWorld, 36.525, true);
  }
  assert(
    oceanWorld.climate.waterInventory < 1.5,
    `Calentar a 0.72 UA debe hervir el exceso de agua (< 1.5), obtenido ${oceanWorld.climate.waterInventory.toFixed(2)}`
  );
  for (let i = 0; i < 600; i++) {
    stepClimateAndLife(oceanWorld, 36.525, true);
  }
  assert(
    oceanWorld.climate.waterInventory === 0 && oceanWorld.climate.liquidWater === 0,
    `Tras hervir el exceso debe perderse el agua normal hasta 0 (inv=${oceanWorld.climate.waterInventory.toFixed(3)}, agua=${oceanWorld.climate.liquidWater.toFixed(3)})`
  );
});

runTest('Viento planetario: rotación, vacío, Mundo Oceánico, Supertierra, Agujero Negro y tormentas de polvo', () => {
  const base = createBaselineState(1.0);
  const baseWind = computeTelemetrySnapshot(base).wind;
  assert(
    baseWind.surfaceSpeedKmH >= 25 && baseWind.surfaceSpeedKmH <= 42,
    `Viento base esperado en [25, 42] km/h, obtenido ${baseWind.surfaceSpeedKmH.toFixed(1)}`
  );
  assert(
    baseWind.regime === 'Alisios templados',
    `Régimen base esperado 'Alisios templados', obtenido '${baseWind.regime}'`
  );

  const fastSpin = createBaselineState(1.0);
  fastSpin.earthRotationMultiplier = 4.0;
  const fastWind = computeTelemetrySnapshot(fastSpin).wind;
  assert(
    fastWind.surfaceSpeedKmH > 120 && fastWind.bandingFactor > 0.5,
    `Rotación 4× debe generar bandas zonales > 120 km/h (v=${fastWind.surfaceSpeedKmH.toFixed(1)}, band=${fastWind.bandingFactor.toFixed(2)})`
  );
  assert(
    fastWind.regime === 'Bandas zonales',
    `Régimen a 4× esperado 'Bandas zonales', obtenido '${fastWind.regime}'`
  );

  const slowSpin = createBaselineState(1.0);
  slowSpin.earthRotationMultiplier = 0.2;
  const slowWind = computeTelemetrySnapshot(slowSpin).wind;
  assert(
    slowWind.surfaceSpeedKmH < baseWind.surfaceSpeedKmH && slowWind.regime === 'Brisa día-noche',
    `Rotación 0.2× esperada 'Brisa día-noche' menor al base (v=${slowWind.surfaceSpeedKmH.toFixed(1)}, r='${slowWind.regime}')`
  );

  const airless = createBaselineState(1.0);
  airless.atmosphereEnabled = false;
  const airlessWind = computeTelemetrySnapshot(airless).wind;
  assert(
    airlessWind.surfaceSpeedKmH === 0 && airlessWind.regime === 'Vacío (sin aire)',
    `Sin atmósfera el viento debe ser 0 km/h (v=${airlessWind.surfaceSpeedKmH}, r='${airlessWind.regime}')`
  );

  const ocean = createBaselineState(1.0);
  ocean.climate.waterInventory = 2.0;
  ocean.climate.liquidWater = 1.0;
  const oceanWind = computeTelemetrySnapshot(ocean).wind;
  assert(
    oceanWind.surfaceSpeedKmH > baseWind.surfaceSpeedKmH * 1.25,
    `Mundo Oceánico esperado > 1.25× viento base (v=${oceanWind.surfaceSpeedKmH.toFixed(1)}, base=${baseWind.surfaceSpeedKmH.toFixed(1)})`
  );

  const superEarth = createBaselineState(1.0);
  superEarth.earthMass = 4.5;
  superEarth.earthRadius = 1.52;
  superEarth.climate.atmosphere = 4.4;
  superEarth.climate.tempC = 36;
  const seWind = computeTelemetrySnapshot(superEarth).wind;
  assert(
    seWind.equivalentSpeedKmH > seWind.surfaceSpeedKmH * 1.6,
    `Supertierra debe amplificar fuerza equivalente por densidad (eq=${seWind.equivalentSpeedKmH.toFixed(1)}, sup=${seWind.surfaceSpeedKmH.toFixed(1)})`
  );

  const blackHole = createBaselineState(1.0);
  blackHole.sun.phase = SolarPhase.BlackHole;
  blackHole.sun.luminositySolar = 0;
  blackHole.climate.tempC = -180;
  const bhWind = computeTelemetrySnapshot(blackHole).wind;
  assert(
    bhWind.surfaceSpeedKmH < 8 && bhWind.regime === 'Calma helada',
    `Agujero Negro debe llevar a 'Calma helada' < 8 km/h (v=${bhWind.surfaceSpeedKmH.toFixed(1)}, r='${bhWind.regime}')`
  );

  const dusty = createBaselineState(1.0);
  dusty.climate.waterInventory = 0;
  dusty.climate.liquidWater = 0;
  dusty.climate.iceCover = 0;
  dusty.climate.atmosphere = 1.0;
  const dustWind = computeTelemetrySnapshot(dusty).wind;
  assert(
    dustWind.dustTint > 0.5 && dustWind.regime === 'Tormenta de polvo',
    `Planeta seco con aire esperado 'Tormenta de polvo' (tint=${dustWind.dustTint.toFixed(2)}, r='${dustWind.regime}')`
  );

  const superMoon = createBaselineState(1.0);
  superMoon.moonMassMultiplier = 9.0;
  const smWind = computeTelemetrySnapshot(superMoon).wind;
  assert(
    smWind.surfaceSpeedKmH <= baseWind.surfaceSpeedKmH * 1.05,
    `Súper-Luna no debe inflar el viento superficial (v=${smWind.surfaceSpeedKmH.toFixed(1)}, base=${baseWind.surfaceSpeedKmH.toFixed(1)})`
  );
});

runTest('Transiciones solares excluyentes (setSolarEventMode)', () => {
  const state = createBaselineState(1.0);
  launchSolarStorm(state);
  setSolarEventMode(state, SolarEventMode.Supernova);
  assert(
    state.supernova.active && !state.sun.active && !state.solarStorm.active,
    'Supernova debe desactivar evolución solar y tormenta solar previa'
  );

  setSolarEventMode(state, SolarEventMode.BlackHole);
  assert(
    state.sun.phase === SolarPhase.BlackHole &&
      !state.supernova.active &&
      !state.solarStorm.active &&
      state.sun.massSolar === 1.0,
    'BlackHole debe desactivar supernova, limpiar tormenta y restaurar 1.00 M☉'
  );

  setSolarEventMode(state, SolarEventMode.SolarDeath);
  assert(
    state.sun.active &&
      state.sun.phase === SolarPhase.MainSequence &&
      state.sun.elapsedYears === 0 &&
      state.sun.epochYearOffset === SOLAR_DEATH_EPOCH_YEARS &&
      !state.supernova.active,
    'SolarDeath debe reiniciar fase y edad solar sin residuos de eventos previos'
  );
});

runTest('Independencia de tasa de frames (20 FPS vs 60 FPS vs 240 FPS)', () => {
  const simulateLife = (fps: number): number => {
    const state = createBaselineState(1.0);
    state.earthMass = 4.5;
    state.earthRadius = 1.55;
    const dtSec = 1 / fps;
    const dtDays = 5.0 * dtSec;
    for (let i = 0; i < fps; i++) {
      state.daysElapsed += dtDays;
      stepClimateAndLife(state, dtDays, false, dtSec);
    }
    return state.climate.lifeProb;
  };

  const life20 = simulateLife(20);
  const life60 = simulateLife(60);
  const life240 = simulateLife(240);
  assert(
    Math.abs(life20 - life60) < 0.15 && Math.abs(life240 - life60) < 0.15,
    `lifeProb debe coincidir entre 20/60/240 FPS (obtenido: ${life20.toFixed(2)} / ${life60.toFixed(2)} / ${life240.toFixed(2)})`
  );

  const simulateBelt = (fps: number): number => {
    const state = createBaselineState(1.0);
    const belt = createInitialAsteroidBelt(888);
    const dtSec = 1 / fps;
    const dtDays = 1826.25 * dtSec;
    for (let i = 0; i < fps; i++) {
      stepAsteroidBelt(belt, state, dtDays, undefined, null, dtSec);
    }
    return belt.bodies[0].rotY;
  };

  const rot20 = simulateBelt(20);
  const rot60 = simulateBelt(60);
  const rot144 = simulateBelt(144);
  assertFinite(rot20, 'rot20');
  assertFinite(rot60, 'rot60');
  assertFinite(rot144, 'rot144');
  assert(
    Math.abs(rot20 - rot60) < 0.05 && Math.abs(rot144 - rot60) < 0.05,
    `La rotación de asteroides debe coincidir entre 20/60/144 FPS (obtenido: ${rot20.toFixed(3)} / ${rot60.toFixed(3)} / ${rot144.toFixed(3)})`
  );
});

runTest('Regresiones de bordes: saltos, escape y tormenta cercana', () => {
  const iceState = createBaselineState(1.0);
  const initialWater = iceState.climate.waterInventory;
  launchIceComet(iceState);
  const completed = completeIceCometNow(iceState);
  assert(completed !== null && completed.added > 0.4, 'completeIceCometNow debe entregar el agua del cometa');
  assert(!iceState.iceComet.active && iceState.iceComet.impacted, 'completeIceCometNow debe desactivar el cometa de hielo');
  const afterStep = stepIceComet(iceState, 1.0);
  assert(!afterStep.impactedNow && !afterStep.finishedNow, 'stepIceComet no debe re-disparar un cometa completado');
  assert(
    Math.abs(iceState.climate.waterInventory - (initialWater + completed!.added)) < 1e-6,
    'El agua del cometa no debe duplicarse tras stepIceComet'
  );

  const escapeState = createBaselineState(1.0);
  applySolarEscapeImpulse(escapeState);
  ejectSolarPlanet(escapeState, 'Júpiter');
  ejectSolarPlanet(escapeState, 'Urano');
  for (let i = 0; i < 1200; i++) {
    stepSolarOrbitRK4(escapeState, 40);
    stepSolarPlanetsPhysics(escapeState, 40);
  }
  const earthSnap = computeTelemetrySnapshot(escapeState);
  const jupiterCfg = SOLAR_PLANETS.find((p) => p.name === 'Júpiter')!;
  const jupiterBody = escapeState.solarPlanets.find((p) => p.name === 'Júpiter')!;
  const uranusCfg = SOLAR_PLANETS.find((p) => p.name === 'Urano')!;
  const uranusBody = escapeState.solarPlanets.find((p) => p.name === 'Urano')!;
  const jupTel = computePlanetInspectorTelemetry(escapeState, jupiterCfg, jupiterBody);
  const uraTel = computePlanetInspectorTelemetry(escapeState, uranusCfg, uranusBody);
  assert(
    escapeState.solar.rAU >= 27.99 && earthSnap.earthOrbitalSpeedKmS > 5,
    `La Tierra escapada debe conservar velocidad > 5 km/s en el límite (r=${escapeState.solar.rAU.toFixed(2)}, v=${earthSnap.earthOrbitalSpeedKmS.toFixed(2)})`
  );
  assert(
    jupTel.speedKmS > 5 && uraTel.speedKmS > 5,
    `Júpiter y Urano expulsados deben conservar velocidad > 5 km/s (J=${jupTel.speedKmS.toFixed(2)}, U=${uraTel.speedKmS.toFixed(2)})`
  );

  const snState = createBaselineState(1.0);
  activateSupernova(snState);
  const snRes = completeSupernovaShockwaveNow(snState);
  assert(snRes.detonatedNow, 'completeSupernovaShockwaveNow debe reportar detonatedNow');
  assert(snRes.earthHitNow, 'completeSupernovaShockwaveNow debe reportar earthHitNow');
  assert(snRes.becamePulsarNow, 'completeSupernovaShockwaveNow debe reportar becamePulsarNow');
  assert(
    snRes.vaporizedPlanetsNow.includes('Mercurio'),
    'completeSupernovaShockwaveNow debe reportar Mercurio en vaporizedPlanetsNow'
  );

  const wdStorm = createBaselineState(0.06);
  wdStorm.sun.phase = SolarPhase.MainSequence;
  wdStorm.solar.xAU = 0.06;
  wdStorm.solar.zAU = 0;
  wdStorm.solar.rAU = 0.06;
  launchSolarStorm(wdStorm);
  let wdHitAt = -1;
  let peakImpactSoon = 0;
  let peakAuroraSoon = 0;
  for (let i = 0; i < 120; i++) {
    const res = stepSolarStorm(wdStorm, 0.05);
    if (res.hitEarthNow) {
      wdHitAt = wdStorm.solarStorm.elapsedSec;
    }
    if (wdStorm.solarStorm.hitAtSec !== null && wdStorm.solarStorm.elapsedSec - wdStorm.solarStorm.hitAtSec <= 1.0) {
      peakImpactSoon = Math.max(peakImpactSoon, wdStorm.solarStorm.impactIntensity);
      peakAuroraSoon = Math.max(peakAuroraSoon, wdStorm.solarStorm.auroraIntensity);
    }
  }
  assert(
    wdHitAt > 0 && wdStorm.solarStorm.hitAtSec !== null,
    `Tormenta solar cercana debe registrar hitAtSec (hitAt=${wdHitAt.toFixed(2)})`
  );
  assert(
    peakImpactSoon > 0.7 && peakAuroraSoon > 0.7,
    `Intensidad tras impacto cercano debe superar 0.7 en <= 1.0 s (impact=${peakImpactSoon.toFixed(2)}, aurora=${peakAuroraSoon.toFixed(2)})`
  );
});

runTest('Muerte de Alfa Centauri A (500 años, expansión binaria e inocuidad terrestre)', () => {
  const state = createBaselineState(1.0);
  const baseline = createBaselineState(1.0);
  activateAlphaCentauriDeath(state);
  const visited = new Set<SolarPhase>();
  const dtDays = 182.62818;
  for (let i = 0; i < 1000; i++) {
    state.daysElapsed += dtDays;
    baseline.daysElapsed += dtDays;
    const res = stepAlphaCentauriEvolution(state, dtDays);
    if (res.phaseChangedTo) {
      visited.add(res.phaseChangedTo);
    }
    stepSolarOrbitRK4(state, dtDays);
    stepClimateAndLife(state, dtDays, true);
    stepSolarOrbitRK4(baseline, dtDays);
    stepClimateAndLife(baseline, dtDays, true);
  }
  const ac = state.alphaCentauri;
  const orbit = computeAlphaCentauriOrbit(state.daysElapsed, ac.massSolar);
  assert(
    visited.has(SolarPhase.Subgiant) &&
      visited.has(SolarPhase.RedGiant) &&
      visited.has(SolarPhase.PlanetaryNebula) &&
      visited.has(SolarPhase.WhiteDwarf),
    'Alfa Centauri A debe recorrer Subgigante, Gigante Roja, Nebulosa Planetaria y Enana Blanca'
  );
  assert(
    ac.epochYearOffset === ALPHA_CEN_DEATH_EPOCH_YEARS,
    'Alfa Centauri A debe establecer su época futura al iniciar su evolución'
  );
  assert(ac.massSolar < 0.65, `Masa final esperada < 0.65 M☉, obtenida ${ac.massSolar.toFixed(3)}`);
  assert(orbit.expansion > 1.25, `La órbita binaria debe expandirse > 1.25×, obtenido ${orbit.expansion.toFixed(3)}`);
  assert(
    Math.abs(state.climate.tempC - baseline.climate.tempC) < 1e-9 &&
      Math.abs(state.solar.rAU - baseline.solar.rAU) < 1e-9,
    `La Tierra no debe verse afectada respecto al baseline (ΔT=${(state.climate.tempC - baseline.climate.tempC).toExponential(2)}, Δr=${(state.solar.rAU - baseline.solar.rAU).toExponential(2)})`
  );
});

console.log(`\nResumen: ${passed} pasaron, ${failed} fallaron.`);
if (failed > 0) {
  throw new Error(`${failed} prueba(s) de física fallaron.`);
}

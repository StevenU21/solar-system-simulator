import * as THREE from 'three';
import {
  ALPHA_CEN_A_BODY_NAME,
  ALPHA_CEN_B_BODY_NAME,
  isDistantStarName,
  PROXIMA_BODY_NAME,
  SOLAR_PLANETS,
  SUN_BODY_NAME
} from '../config/catalogs';
import { VISUAL_SCALES } from '../config/constants';
import { CameraMode, OrbitStatus, SolarPhase } from '../config/enums';
import { isAtmosphereVacuum } from '../physics/climateEngine';
import { getSolarPhaseLabel } from '../physics/solarEvolution';
import { SimulationState } from '../types/simulation';
import { AsteroidImpactVisuals } from './asteroidImpactVisuals';
import { CollisionEffectsState } from './collisionEffects';
import { SceneContext } from './sceneSetup';

export interface PlanetLabelRefs {
  root: HTMLDivElement;
  textSpan: HTMLSpanElement;
  selected: boolean;
}

export interface LabelsOverlay {
  container: HTMLElement;
  sun: HTMLDivElement;
  sunText: HTMLSpanElement;
  earth: HTMLDivElement;
  earthText: HTMLSpanElement;
  moon: HTMLDivElement;
  moonText: HTMLSpanElement;
  protoMoon: HTMLDivElement;
  kuiper: HTMLDivElement;
  oort: HTMLDivElement;
  proxima: HTMLDivElement;
  proximaText: HTMLSpanElement;
  alphaCenA: HTMLDivElement;
  alphaCenAText: HTMLSpanElement;
  alphaCenB: HTMLDivElement;
  alphaCenBText: HTMLSpanElement;
  intruder: HTMLDivElement;
  dinoAsteroid: HTMLDivElement;
  cme: HTMLDivElement;
  comet: HTMLDivElement;
  planets: Map<string, PlanetLabelRefs>;
}

const projectedVec = new THREE.Vector3();
const worldPosScratch = new THREE.Vector3();

function createLabelElement(
  text: string,
  dotClass: string,
  textClass: string,
  onClick?: () => void
): { root: HTMLDivElement; textSpan: HTMLSpanElement } {
  const root = document.createElement('div');
  const baseClass = 'absolute left-0 top-0 flex items-center gap-1.5 whitespace-nowrap';
  root.className = onClick
    ? `${baseClass} pointer-events-auto cursor-pointer hover:text-white transition py-1 px-1.5 -mx-1.5 -my-1`
    : baseClass;
  root.style.willChange = 'transform';
  root.style.display = 'none';

  const dot = document.createElement('span');
  dot.className = dotClass;

  const textSpan = document.createElement('span');
  textSpan.className = textClass;
  textSpan.textContent = text;

  root.appendChild(dot);
  root.appendChild(textSpan);
  if (onClick) {
    root.addEventListener('click', (event) => {
      event.stopPropagation();
      onClick();
    });
  }
  return { root, textSpan };
}

export function createLabelsOverlay(
  container: HTMLElement,
  onSelectBody?: (planetName: string | null) => void
): LabelsOverlay {
  container.innerHTML = '';

  const sun = createLabelElement(
    'Sol',
    'w-1.5 h-1.5 rounded-full bg-amber-300/90',
    'text-[10px] font-mono-tech text-amber-200/80 tracking-wider uppercase',
    onSelectBody ? () => onSelectBody(SUN_BODY_NAME) : undefined
  );
  container.appendChild(sun.root);

  const earth = createLabelElement(
    'Tierra',
    'w-2 h-2 rounded-full border border-[#5eb8ff] bg-[#5eb8ff]/15',
    'text-[10px] font-mono-tech font-medium text-[#f1f5f9] tracking-wider uppercase',
    onSelectBody ? () => onSelectBody(null) : undefined
  );
  container.appendChild(earth.root);

  const moon = createLabelElement(
    'Luna',
    'w-1.5 h-1.5 rounded-full border border-slate-300/80',
    'text-[10px] font-mono-tech text-slate-200 tracking-wider uppercase'
  );
  container.appendChild(moon.root);

  const protoMoon = createLabelElement(
    'Proto-Luna',
    'w-1.5 h-1.5 rounded-full border border-[#f4b860]/80',
    'text-[10px] font-mono-tech text-[#f4b860]/90 tracking-wider uppercase'
  );
  container.appendChild(protoMoon.root);

  const kuiper = createLabelElement(
    'Cinturón de Kuiper',
    'w-1 h-1 rounded-full bg-sky-300/60',
    'text-[9px] font-mono-tech text-sky-200/70 tracking-widest uppercase'
  );
  container.appendChild(kuiper.root);

  const oort = createLabelElement(
    'Nube de Oort',
    'w-1.5 h-1.5 rounded-full border border-sky-200/50',
    'text-[9px] font-mono-tech text-sky-100/75 tracking-widest uppercase'
  );
  container.appendChild(oort.root);

  const proxima = createLabelElement(
    'Próxima Centauri · 4.24 al',
    'w-1.5 h-1.5 rounded-full bg-orange-400',
    'text-[10px] font-mono-tech text-orange-200/90 tracking-wider uppercase',
    onSelectBody ? () => onSelectBody(PROXIMA_BODY_NAME) : undefined
  );
  container.appendChild(proxima.root);

  const alphaCenA = createLabelElement(
    'Alfa Centauri A',
    'w-1.5 h-1.5 rounded-full bg-amber-200',
    'text-[10px] font-mono-tech text-amber-100/90 tracking-wider uppercase',
    onSelectBody ? () => onSelectBody(ALPHA_CEN_A_BODY_NAME) : undefined
  );
  container.appendChild(alphaCenA.root);

  const alphaCenB = createLabelElement(
    'Alfa Centauri B',
    'w-1.5 h-1.5 rounded-full bg-amber-400',
    'text-[10px] font-mono-tech text-amber-200/90 tracking-wider uppercase',
    onSelectBody ? () => onSelectBody(ALPHA_CEN_B_BODY_NAME) : undefined
  );
  container.appendChild(alphaCenB.root);

  const intruder = createLabelElement(
    'Estrella Intrusa · 0.50 M☉',
    'w-2 h-2 rounded-full bg-orange-400',
    'text-[10px] font-mono-tech font-medium text-orange-200 tracking-wider uppercase'
  );
  container.appendChild(intruder.root);

  const dinoAsteroid = createLabelElement(
    'Asteroide · 10 km',
    'w-2 h-2 rounded-full bg-orange-500',
    'text-[10px] font-mono-tech font-medium text-orange-200 tracking-wider uppercase'
  );
  container.appendChild(dinoAsteroid.root);

  const cme = createLabelElement(
    'Eyección Solar (CME)',
    'w-2 h-2 rounded-full bg-amber-300',
    'text-[10px] font-mono-tech font-medium text-amber-200 tracking-wider uppercase'
  );
  container.appendChild(cme.root);

  const comet = createLabelElement(
    'Cometa Gigante',
    'w-2 h-2 rounded-full bg-sky-400',
    'text-[10px] font-mono-tech font-medium text-sky-200 tracking-wider uppercase'
  );
  container.appendChild(comet.root);

  const planets = new Map<string, PlanetLabelRefs>();
  for (const config of SOLAR_PLANETS) {
    const label = createLabelElement(
      config.name,
      'w-1.5 h-1.5 rounded-full bg-slate-300/75',
      'text-[10px] font-mono-tech text-slate-300 tracking-wider uppercase',
      onSelectBody ? () => onSelectBody(config.name) : undefined
    );
    container.appendChild(label.root);
    planets.set(config.name, {
      root: label.root,
      textSpan: label.textSpan,
      selected: false
    });
  }

  return {
    container,
    sun: sun.root,
    sunText: sun.textSpan,
    earth: earth.root,
    earthText: earth.textSpan,
    moon: moon.root,
    moonText: moon.textSpan,
    protoMoon: protoMoon.root,
    kuiper: kuiper.root,
    oort: oort.root,
    proxima: proxima.root,
    proximaText: proxima.textSpan,
    alphaCenA: alphaCenA.root,
    alphaCenAText: alphaCenA.textSpan,
    alphaCenB: alphaCenB.root,
    alphaCenBText: alphaCenB.textSpan,
    intruder: intruder.root,
    dinoAsteroid: dinoAsteroid.root,
    cme: cme.root,
    comet: comet.root,
    planets
  };
}

function positionLabel(
  element: HTMLDivElement,
  worldPos: THREE.Vector3,
  camera: THREE.PerspectiveCamera,
  width: number,
  height: number,
  offsetY: number
): void {
  projectedVec.copy(worldPos);
  projectedVec.y += offsetY;
  projectedVec.project(camera);

  if (
    projectedVec.z < -1 ||
    projectedVec.z > 1 ||
    Math.abs(projectedVec.x) > 1.05 ||
    Math.abs(projectedVec.y) > 1.05
  ) {
    element.style.display = 'none';
    return;
  }

  const screenX = (projectedVec.x * 0.5 + 0.5) * width;
  const screenY = (-projectedVec.y * 0.5 + 0.5) * height;
  element.style.display = 'flex';
  element.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) translate(-50%, -135%)`;
}

export function updateLabelsOverlay(
  overlay: LabelsOverlay,
  ctx: SceneContext,
  effects: CollisionEffectsState,
  asteroidVisuals: AsteroidImpactVisuals,
  state: SimulationState
): void {
  if (!state.showLabels) {
    overlay.container.style.display = 'none';
    return;
  }

  overlay.container.style.display = 'block';
  const width = window.innerWidth;
  const height = window.innerHeight;
  const isDistantStar = isDistantStarName(state.selectedPlanetName);
  const isProximaFocused = state.selectedPlanetName === PROXIMA_BODY_NAME;
  const isAlphaAFocused = state.selectedPlanetName === ALPHA_CEN_A_BODY_NAME;
  const isAlphaBFocused = state.selectedPlanetName === ALPHA_CEN_B_BODY_NAME;
  const showSolarLabels =
    state.cameraMode !== CameraMode.Earth || state.selectedPlanetName !== null;

  if (showSolarLabels || state.cam.lockToSun) {
    if (isDistantStar) {
      const distLabel = isProximaFocused ? '4.24 al' : '4.37 al';
      overlay.sunText.textContent =
        state.sun.phase === SolarPhase.MainSequence
          ? `Sistema Solar · ${distLabel}`
          : `Sistema Solar (${getSolarPhaseLabel(state.sun.phase)}) · ${distLabel}`;
    } else if (state.sun.phase === SolarPhase.BlackHole) {
      overlay.sunText.textContent = 'Agujero Negro · 1.00 M☉';
    } else if (state.sun.phase === SolarPhase.Supernova) {
      overlay.sunText.textContent = 'Supernova';
    } else if (state.sun.phase === SolarPhase.NeutronStar) {
      overlay.sunText.textContent = 'Púlsar · 0.22 M☉';
    } else if (state.sun.phase === SolarPhase.Subgiant) {
      overlay.sunText.textContent = 'Sol · Subgigante';
    } else if (state.sun.phase === SolarPhase.RedGiant) {
      overlay.sunText.textContent = 'Gigante Roja';
    } else if (state.sun.phase === SolarPhase.PlanetaryNebula) {
      overlay.sunText.textContent = 'Nebulosa';
    } else if (state.sun.phase === SolarPhase.WhiteDwarf) {
      overlay.sunText.textContent = 'Enana Blanca';
    } else {
      overlay.sunText.textContent = 'Sol';
    }
    overlay.sunText.className =
      state.selectedPlanetName === SUN_BODY_NAME
        ? 'text-[10px] font-mono-tech font-semibold text-[#f4b860] tracking-wider uppercase'
        : 'text-[10px] font-mono-tech text-amber-200/80 tracking-wider uppercase';
    worldPosScratch.set(0, 0, 0);
    const sunOffset =
      state.sun.phase === SolarPhase.BlackHole
        ? 8.2
        : state.sun.phase === SolarPhase.NeutronStar
          ? 9.0
          : state.sun.visualRadiusAU * VISUAL_SCALES.AU_TO_UNITS + 3.5;
    positionLabel(overlay.sun, worldPosScratch, ctx.camera, width, height, sunOffset);
  } else {
    overlay.sun.style.display = 'none';
  }

  if (state.solar.engulfed || isDistantStar) {
    overlay.earth.style.display = 'none';
    overlay.moon.style.display = 'none';
    overlay.protoMoon.style.display = 'none';
  } else {
    if (state.status === OrbitStatus.Collided) {
      if (state.climate.tempC > 525) {
        overlay.earthText.textContent = 'Tierra · Magma';
      } else if (state.climate.lifeProb >= 15) {
        overlay.earthText.textContent = 'Tierra · Renacida';
      } else if (state.climate.iceCover > 0.35) {
        overlay.earthText.textContent = 'Tierra · Helada';
      } else if (state.climate.liquidWater > 0.2) {
        overlay.earthText.textContent = 'Tierra · Primordial';
      } else {
        overlay.earthText.textContent = 'Tierra · Basalto';
      }
    } else if (state.climate.tempC > 525) {
      overlay.earthText.textContent = 'Tierra · Incandescente';
    } else if (
      state.solarStorm.active &&
      state.solarStorm.hitEarth &&
      state.solarStorm.unshieldedImpact
    ) {
      overlay.earthText.textContent = 'Tierra · Radiación CME';
    } else if (isAtmosphereVacuum(state)) {
      overlay.earthText.textContent = 'Tierra · Sin atmósfera';
    } else if (state.climate.solarAtmoRetention < 0.15) {
      overlay.earthText.textContent = 'Tierra · Roca estéril';
    } else if (
      state.climate.waterInventory >= 1.8 &&
      state.climate.liquidWater >= 0.9 &&
      state.climate.iceCover < 0.25
    ) {
      overlay.earthText.textContent = 'Tierra · Mundo oceánico';
    } else if (
      state.climate.waterInventory < 0.01 &&
      state.climate.atmosphere >= 0.15 &&
      state.climate.tempC <= 525
    ) {
      overlay.earthText.textContent = 'Tierra · Sin agua';
    } else if (
      state.climate.liquidWater < 0.01 &&
      state.climate.iceCover < 0.02 &&
      state.climate.tempC > 85
    ) {
      overlay.earthText.textContent = 'Tierra · Árida';
    } else if (
      (state.sun.phase === SolarPhase.WhiteDwarf ||
        state.sun.phase === SolarPhase.BlackHole ||
        state.sun.phase === SolarPhase.NeutronStar) &&
      state.climate.tempC < -100
    ) {
      overlay.earthText.textContent = 'Tierra · Congelada';
    } else {
      overlay.earthText.textContent = 'Tierra';
    }
    ctx.earthMesh.getWorldPosition(worldPosScratch);
    const earthOffset = state.cameraMode === CameraMode.Earth ? state.earthRadius * 2.2 : 3.2;
    positionLabel(overlay.earth, worldPosScratch, ctx.camera, width, height, earthOffset);

    if (state.cameraMode === CameraMode.Earth && state.status !== OrbitStatus.Collided) {
      overlay.moonText.textContent = state.moonMassMultiplier >= 3.0 ? 'Súper-Luna' : 'Luna';
      ctx.moonMesh.getWorldPosition(worldPosScratch);
      positionLabel(
        overlay.moon,
        worldPosScratch,
        ctx.camera,
        width,
        height,
        1.5 * state.moonRadiusMultiplier
      );
    } else {
      overlay.moon.style.display = 'none';
    }

    if (
      state.cameraMode === CameraMode.Earth &&
      state.status === OrbitStatus.Collided &&
      state.collision.protoMoonProgress >= 0.2 &&
      effects.protoMoonMesh &&
      effects.protoMoonMesh.visible
    ) {
      effects.protoMoonMesh.getWorldPosition(worldPosScratch);
      positionLabel(overlay.protoMoon, worldPosScratch, ctx.camera, width, height, 1.15);
    } else {
      overlay.protoMoon.style.display = 'none';
    }
  }

  for (let i = 0; i < ctx.planets.length; i++) {
    const planet = ctx.planets[i];
    const body = state.solarPlanets[i];
    const entry = overlay.planets.get(planet.config.name);
    if (!entry) {
      continue;
    }
    const isSelected = state.selectedPlanetName === planet.config.name;
    if (entry.selected !== isSelected) {
      entry.selected = isSelected;
      entry.textSpan.className = isSelected
        ? 'text-[10px] font-mono-tech font-semibold text-[#f4b860] tracking-wider uppercase'
        : 'text-[10px] font-mono-tech text-slate-300 tracking-wider uppercase';
    }
    if (isDistantStar || (!showSolarLabels && !isSelected) || body.engulfed) {
      entry.root.style.display = 'none';
      continue;
    }
    planet.mesh.getWorldPosition(worldPosScratch);
    positionLabel(
      entry.root,
      worldPosScratch,
      ctx.camera,
      width,
      height,
      planet.config.visualRadius + (isSelected ? 1.8 : 2.4)
    );
  }

  const isSolar = state.cameraMode === CameraMode.Solar;
  const dist = state.cam.distance;

  if (!isDistantStar && isSolar && dist >= 480 && dist < 1900) {
    positionLabel(overlay.kuiper, ctx.deepSpace.kuiperLabelPos, ctx.camera, width, height, 0);
  } else {
    overlay.kuiper.style.display = 'none';
  }

  if (!isDistantStar && isSolar && dist >= 1100) {
    positionLabel(overlay.oort, ctx.deepSpace.oortLabelPos, ctx.camera, width, height, 0);
  } else {
    overlay.oort.style.display = 'none';
  }

  if (isDistantStar || (isSolar && dist >= 750)) {
    overlay.proximaText.textContent =
      isDistantStar && !isProximaFocused
        ? 'Próxima Centauri'
        : 'Próxima Centauri · 4.24 al';
    overlay.proximaText.className = isProximaFocused
      ? 'text-[10px] font-mono-tech font-semibold text-[#f4b860] tracking-wider uppercase'
      : 'text-[10px] font-mono-tech text-orange-200/90 tracking-wider uppercase';
    positionLabel(
      overlay.proxima,
      ctx.deepSpace.proximaWorldPos,
      ctx.camera,
      width,
      height,
      isProximaFocused ? 6.2 : isDistantStar ? 10 : 65
    );
  } else {
    overlay.proxima.style.display = 'none';
  }

  if (isDistantStar || (isSolar && dist >= 750)) {
    const alphaActive =
      state.alphaCentauri.active &&
      state.alphaCentauri.phase !== SolarPhase.MainSequence;
    if (alphaActive) {
      const phaseLbl = getSolarPhaseLabel(state.alphaCentauri.phase);
      overlay.alphaCenAText.textContent = isDistantStar
        ? `Alfa Centauri A · ${phaseLbl}`
        : `Alfa Centauri · ${phaseLbl} (4.37 al)`;
    } else {
      overlay.alphaCenAText.textContent = isDistantStar
        ? 'Alfa Centauri A'
        : 'Alfa Centauri A+B · 4.37 al';
    }
    overlay.alphaCenAText.className = isAlphaAFocused
      ? 'text-[10px] font-mono-tech font-semibold text-[#f4b860] tracking-wider uppercase'
      : 'text-[10px] font-mono-tech text-amber-100/90 tracking-wider uppercase';
    ctx.deepSpace.alphaCenAMesh.getWorldPosition(worldPosScratch);
    positionLabel(
      overlay.alphaCenA,
      worldPosScratch,
      ctx.camera,
      width,
      height,
      isDistantStar ? 5.2 * state.alphaCentauri.visualScale + 3.2 : 65
    );
  } else {
    overlay.alphaCenA.style.display = 'none';
  }

  if (isDistantStar) {
    overlay.alphaCenBText.className = isAlphaBFocused
      ? 'text-[10px] font-mono-tech font-semibold text-[#f4b860] tracking-wider uppercase'
      : 'text-[10px] font-mono-tech text-amber-200/90 tracking-wider uppercase';
    ctx.deepSpace.alphaCenBMesh.getWorldPosition(worldPosScratch);
    positionLabel(
      overlay.alphaCenB,
      worldPosScratch,
      ctx.camera,
      width,
      height,
      6.8
    );
  } else {
    overlay.alphaCenB.style.display = 'none';
  }

  if (state.intruder.active) {
    ctx.intruderMesh.getWorldPosition(worldPosScratch);
    positionLabel(overlay.intruder, worldPosScratch, ctx.camera, width, height, 9.5);
  } else {
    overlay.intruder.style.display = 'none';
  }

  if (
    state.asteroidImpact.active &&
    !state.asteroidImpact.impacted &&
    !state.solar.engulfed &&
    asteroidVisuals.asteroidMesh.visible
  ) {
    asteroidVisuals.asteroidMesh.getWorldPosition(worldPosScratch);
    positionLabel(overlay.dinoAsteroid, worldPosScratch, ctx.camera, width, height, 1.3);
  } else {
    overlay.dinoAsteroid.style.display = 'none';
  }

  if (state.solarStorm.active && !state.solarStorm.hitEarth) {
    const rUnits = state.solarStorm.frontAU * VISUAL_SCALES.AU_TO_UNITS;
    worldPosScratch.set(
      state.solarStorm.dirX * rUnits,
      0,
      state.solarStorm.dirZ * rUnits
    );
    positionLabel(overlay.cme, worldPosScratch, ctx.camera, width, height, 14);
  } else {
    overlay.cme.style.display = 'none';
  }

  if (state.comet.active) {
    worldPosScratch.set(
      state.comet.xAU * VISUAL_SCALES.AU_TO_UNITS,
      state.comet.yAU * VISUAL_SCALES.AU_TO_UNITS,
      state.comet.zAU * VISUAL_SCALES.AU_TO_UNITS
    );
    positionLabel(overlay.comet, worldPosScratch, ctx.camera, width, height, 5.2);
  } else {
    overlay.comet.style.display = 'none';
  }
}

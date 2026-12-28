import {
  ALPHA_CEN_A_BODY_NAME,
  ALPHA_CEN_B_BODY_NAME,
  CLIMATE_SCENARIOS,
  PROXIMA_BODY_NAME,
  SUN_BODY_NAME
} from '../../config/catalogs';
import { PHYSICS_CONSTANTS } from '../../config/constants';
import { isAtmosphereVacuum } from '../../physics/climateEngine';
import { getEarthRotationPeriodHours } from '../../physics/orbitalMath';
import {
  CameraMode,
  ClimateScenario,
  OrbitStatus,
  SolarPhase,
  TelemetryTab
} from '../../config/enums';
import {
  ExperimentId,
  OrbitLineGroup,
  OrbitLinesVisibility,
  SimulationState
} from '../../types/simulation';
import { requireElement } from '../dom';

const PLAY_ICON_SVG =
  '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>';
const PAUSE_ICON_SVG =
  '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"></rect><rect x="14" y="5" width="4" height="14" rx="1"></rect></svg>';

function syncTopBarToggleButton(
  id: string,
  active: boolean,
  activeIconClass: string
): void {
  const btn = requireElement(id);
  btn.className = active
    ? 'px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-100 bg-blue-300/15 hover:bg-blue-300/20 transition flex items-center gap-1.5'
    : 'px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-400 hover:text-white hover:bg-blue-300/10 transition flex items-center gap-1.5';
  const icon = btn.querySelector('svg');
  if (icon) {
    icon.classList.toggle(activeIconClass, active);
  }
}

function syncActionToggleButton(
  id: string,
  active: boolean,
  activeClass: string,
  idleClass: string,
  activeLabel: string,
  idleLabel: string
): void {
  const btn = requireElement<HTMLButtonElement>(id);
  const label = btn.querySelector('span');
  btn.className = active ? activeClass : idleClass;
  if (label) {
    label.textContent = active ? activeLabel : idleLabel;
  }
}

export function syncEarthProtectionButtons(state: SimulationState): void {
  const atmoBtn = requireElement<HTMLButtonElement>('btn-toggle-atmo');
  const atmoPill = requireElement('atmo-toggle-pill');
  const isAirless = isAtmosphereVacuum(state);
  const isEroding =
    !isAirless &&
    (!state.magneticFieldEnabled ||
      state.climate.solarAtmoRetention < 0.85 ||
      state.climate.atmosphere < 0.75);

  if (isAirless) {
    atmoBtn.className =
      'py-1.5 px-2 rounded-lg text-[10px] font-medium bg-red-500/12 hover:bg-red-500/20 text-red-200 border border-red-400/40 transition flex flex-col items-center gap-0.5';
    atmoPill.textContent = 'Sin aire';
    atmoPill.className = 'text-[9px] font-mono-tech text-red-300';
  } else if (isEroding) {
    atmoBtn.className =
      'py-1.5 px-2 rounded-lg text-[10px] font-medium bg-[#f4b860]/12 hover:bg-[#f4b860]/20 text-amber-200 border border-[#f4b860]/45 transition flex flex-col items-center gap-0.5';
    atmoPill.textContent = 'Erosionándose';
    atmoPill.className = 'text-[9px] font-mono-tech text-[#f4b860]';
  } else {
    atmoBtn.className =
      'py-1.5 px-2 rounded-lg text-[10px] font-medium bg-emerald-500/12 hover:bg-emerald-500/20 text-emerald-200 border border-emerald-400/35 transition flex flex-col items-center gap-0.5';
    atmoPill.textContent = 'Activa';
    atmoPill.className = 'text-[9px] font-mono-tech text-emerald-300';
  }

  const magBtn = requireElement<HTMLButtonElement>('btn-toggle-mag');
  const magPill = requireElement('mag-toggle-pill');
  if (state.magneticFieldEnabled) {
    magBtn.className =
      'py-1.5 px-2 rounded-lg text-[10px] font-medium bg-[#5eb8ff]/12 hover:bg-[#5eb8ff]/20 text-sky-200 border border-[#5eb8ff]/35 transition flex flex-col items-center gap-0.5';
    magPill.textContent = 'Activo';
    magPill.className = 'text-[9px] font-mono-tech text-[#5eb8ff]';
  } else {
    magBtn.className =
      'py-1.5 px-2 rounded-lg text-[10px] font-medium bg-orange-500/12 hover:bg-orange-500/20 text-orange-200 border border-orange-400/45 transition flex flex-col items-center gap-0.5';
    magPill.textContent = 'Apagado';
    magPill.className = 'text-[9px] font-mono-tech text-orange-300';
  }
}

export function syncPhysicsSliders(state: SimulationState): void {
  requireElement<HTMLInputElement>('mass-slider').value = state.earthMass.toFixed(2);
  requireElement('mass-val').textContent = `${state.earthMass.toFixed(2)} M⊕`;

  requireElement<HTMLInputElement>('radius-slider').value = state.earthRadius.toFixed(2);
  requireElement('radius-val').textContent = `${state.earthRadius.toFixed(2)} R⊕`;

  const dayHours = getEarthRotationPeriodHours(state);
  requireElement<HTMLInputElement>('rotation-slider').value = state.earthRotationMultiplier.toFixed(2);
  requireElement('rotation-val').textContent =
    `${state.earthRotationMultiplier.toFixed(1)}× · ${dayHours.toFixed(1)} h`;

  syncEarthProtectionButtons(state);
}

export function syncTimeControls(state: SimulationState): void {
  requireElement<HTMLSelectElement>('time-scale-select').value = state.timeScale;
  requireElement<HTMLInputElement>('speed-slider').value = state.speedMultiplier.toFixed(1);
  requireElement('speed-val').textContent = `${state.speedMultiplier.toFixed(1)}×`;
  requireElement<HTMLSelectElement>('mobile-time-scale-select').value = state.timeScale;
  requireElement('mobile-btn-speed-cycle').textContent = `${state.speedMultiplier.toFixed(1)}×`;
}

export function syncMoonDistanceUI(distanceDL: number): void {
  requireElement<HTMLInputElement>('dist-slider').value = distanceDL.toFixed(2);
  requireElement('dist-val').textContent = `${distanceDL.toFixed(2)}× DL`;
  requireElement('dist-km-val').textContent =
    `${Math.round(distanceDL * PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM).toLocaleString('es')} km`;
}

export function syncMoonMassUI(massMultiplier: number): void {
  requireElement<HTMLInputElement>('moon-mass-slider').value = massMultiplier.toFixed(2);
  requireElement('moon-mass-val').textContent = `${massMultiplier.toFixed(1)}× Luna`;
}

export function syncMoonControlsLock(state: SimulationState): void {
  const locked = state.status === OrbitStatus.Collided || state.solar.engulfed;
  const distSlider = requireElement<HTMLInputElement>('dist-slider');
  const massSlider = requireElement<HTMLInputElement>('moon-mass-slider');
  const collBtn = requireElement<HTMLButtonElement>('btn-collision-course');

  distSlider.disabled = locked;
  massSlider.disabled = locked;
  collBtn.disabled = locked;

  distSlider.classList.toggle('opacity-45', locked);
  distSlider.classList.toggle('cursor-not-allowed', locked);
  massSlider.classList.toggle('opacity-45', locked);
  massSlider.classList.toggle('cursor-not-allowed', locked);
  collBtn.classList.toggle('opacity-45', locked);
  collBtn.classList.toggle('cursor-not-allowed', locked);

  document.querySelectorAll<HTMLButtonElement>('.dist-preset').forEach((btn) => {
    btn.disabled = locked;
    btn.classList.toggle('opacity-45', locked);
    btn.classList.toggle('cursor-not-allowed', locked);
  });

  const label = collBtn.querySelector('span');
  if (label) {
    label.textContent = state.solar.engulfed
      ? 'Sistema engullido'
      : state.status === OrbitStatus.Collided
        ? 'Luna destruida (Restaurar)'
        : 'Rumbo de Colisión';
  }
}

export function syncSunDistanceUI(au: number): void {
  requireElement<HTMLInputElement>('sun-dist-slider').value = au.toFixed(2);
  requireElement('sun-dist-val').textContent = `${au.toFixed(2)} UA`;
}

export function syncSolarDistanceBounds(isWhiteDwarf: boolean): void {
  const slider = requireElement<HTMLInputElement>('sun-dist-slider');
  slider.min = isWhiteDwarf ? '0.05' : '0.35';
  slider.step = isWhiteDwarf ? '0.01' : '0.05';
  requireElement('btn-wd-hz').classList.toggle('hidden', !isWhiteDwarf);
}

export function syncCameraButtons(mode: CameraMode): void {
  document.querySelectorAll<HTMLButtonElement>('.cam-btn').forEach((btn) => {
    const isActive = btn.dataset.cam === mode;
    const inMobileSheet = btn.closest('#mobile-bodies-sheet') !== null;
    if (inMobileSheet) {
      btn.className = isActive
        ? 'cam-btn py-2 px-1 rounded-xl text-[10px] font-semibold text-slate-100 bg-[#5eb8ff]/15 border border-[#5eb8ff]/45 transition flex flex-col items-center justify-center gap-1'
        : 'cam-btn py-2 px-1 rounded-xl text-[10px] font-medium text-slate-300 bg-blue-300/[0.06] border border-blue-200/12 transition flex flex-col items-center justify-center gap-1';
    } else {
      btn.className = isActive
        ? 'cam-btn px-2 py-1 rounded-lg text-[11px] font-medium text-slate-100 bg-[#5eb8ff]/15 border border-[#5eb8ff]/45 transition flex items-center gap-1.5'
        : 'cam-btn px-2 py-1 rounded-lg text-[11px] font-medium text-slate-300 hover:text-white hover:bg-blue-300/10 border border-transparent transition flex items-center gap-1.5';
    }
    const icon = btn.querySelector('svg');
    if (icon) {
      icon.classList.toggle('text-[#5eb8ff]', isActive);
    }
  });
}

export function syncClimateButtons(scenario: ClimateScenario): void {
  requireElement('climate-event-badge').textContent = CLIMATE_SCENARIOS[scenario].label;
  document.querySelectorAll<HTMLButtonElement>('.event-btn').forEach((btn) => {
    btn.className =
      btn.dataset.event === scenario
        ? 'event-btn py-1.5 px-2 rounded-lg text-[11px] font-medium bg-[#5eb8ff]/15 text-slate-100 border border-[#5eb8ff]/45 transition'
        : 'event-btn py-1.5 px-2 rounded-lg text-[11px] font-medium bg-blue-300/[0.06] hover:bg-blue-300/15 text-slate-300 border border-blue-200/15 transition';
  });
}

export function syncPlayPauseButton(paused: boolean): void {
  const icon = paused ? PLAY_ICON_SVG : PAUSE_ICON_SVG;
  requireElement('btn-play-pause').innerHTML = icon;
  requireElement('mobile-btn-play-pause').innerHTML = icon;
}

export function syncSunLockButton(locked: boolean): void {
  const btn = requireElement('btn-lock-sun');
  btn.className = locked
    ? 'px-2 py-1 rounded-lg text-[11px] font-medium text-[#f4b860] bg-[#f4b860]/15 border border-[#f4b860]/45 transition flex items-center gap-1.5'
    : 'px-2 py-1 rounded-lg text-[11px] font-medium text-slate-300 hover:text-white hover:bg-blue-300/10 border border-transparent transition flex items-center gap-1.5';
  const mobileBtn = requireElement('mobile-btn-lock-sun');
  mobileBtn.className = locked
    ? 'py-2 px-1 rounded-xl text-[10px] font-semibold text-[#f4b860] bg-[#f4b860]/15 border border-[#f4b860]/45 transition flex flex-col items-center justify-center gap-1'
    : 'py-2 px-1 rounded-xl text-[10px] font-medium text-slate-300 bg-blue-300/[0.06] border border-blue-200/12 transition flex flex-col items-center justify-center gap-1';
}

export function syncPerfButton(visible: boolean): void {
  syncTopBarToggleButton('btn-toggle-perf', visible, 'text-[#5eb8ff]');
}

export function syncBloomButton(enabled: boolean): void {
  syncTopBarToggleButton('btn-toggle-bloom', enabled, 'text-[#f4b860]');
  requireElement('mobile-btn-bloom').className = enabled
    ? 'py-2 px-2 rounded-xl text-[11px] font-medium text-slate-100 bg-[#f4b860]/15 border border-[#f4b860]/45 transition'
    : 'py-2 px-2 rounded-xl text-[11px] font-medium text-slate-400 bg-blue-300/[0.06] border border-blue-200/12 transition';
}

export function syncLabelsButton(showLabels: boolean): void {
  syncTopBarToggleButton('btn-toggle-labels', showLabels, 'text-[#5eb8ff]');
  requireElement('mobile-btn-labels').className = showLabels
    ? 'py-2 px-2 rounded-xl text-[11px] font-medium text-slate-100 bg-[#5eb8ff]/15 border border-[#5eb8ff]/45 transition'
    : 'py-2 px-2 rounded-xl text-[11px] font-medium text-slate-400 bg-blue-300/[0.06] border border-blue-200/12 transition';
}

export function syncAudioButton(enabled: boolean): void {
  syncTopBarToggleButton('btn-toggle-audio', enabled, 'text-emerald-300');
  const mobileBtn = requireElement('mobile-btn-audio');
  mobileBtn.className = enabled
    ? 'instrument-panel w-8 h-8 rounded-xl flex items-center justify-center text-emerald-300 transition'
    : 'instrument-panel w-8 h-8 rounded-xl flex items-center justify-center text-slate-400 transition';

  for (const id of ['btn-toggle-audio', 'mobile-btn-audio']) {
    const btn = requireElement(id);
    btn.querySelectorAll('[data-audio-wave]').forEach((el) => {
      el.classList.toggle('hidden', !enabled);
    });
    btn.querySelectorAll('[data-audio-mute]').forEach((el) => {
      el.classList.toggle('hidden', enabled);
    });
  }
}

export function syncSolarDeathButton(active: boolean): void {
  syncActionToggleButton(
    'btn-dying-sun',
    active,
    'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-[#f4b860]/50 bg-[#f4b860]/15 text-[#f4b860] transition flex items-center justify-center gap-1.5',
    'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-red-400/35 bg-red-500/10 hover:bg-red-500/20 text-red-300 transition flex items-center justify-center gap-1.5',
    'Evolución solar activa',
    'Iniciar Muerte del Sol (500 a)'
  );
}

export function syncSupernovaButton(active: boolean): void {
  syncActionToggleButton(
    'btn-supernova',
    active,
    'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-cyan-300/55 bg-cyan-400/20 text-cyan-100 transition flex items-center justify-center gap-1.5',
    'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-sky-300/35 bg-sky-400/10 hover:bg-sky-400/20 text-sky-200 transition flex items-center justify-center gap-1.5',
    'Supernova / Púlsar activo',
    'Detonar Supernova (hipótesis)'
  );
}

export function syncIntruderButton(active: boolean): void {
  syncActionToggleButton(
    'btn-intruder-star',
    active,
    'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-orange-400/55 bg-orange-500/20 text-orange-200 transition flex items-center justify-center gap-1.5',
    'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-orange-400/35 bg-orange-500/10 hover:bg-orange-500/20 text-orange-300 transition flex items-center justify-center gap-1.5',
    'Estrella intrusa en tránsito',
    'Lanzar Estrella Intrusa (0.50 M☉)'
  );
}

export function syncBlackHoleButton(active: boolean): void {
  syncActionToggleButton(
    'btn-black-hole',
    active,
    'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-violet-400/55 bg-violet-500/20 text-violet-200 transition flex items-center justify-center gap-1.5',
    'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-violet-400/35 bg-violet-500/10 hover:bg-violet-500/20 text-violet-300 transition flex items-center justify-center gap-1.5',
    'Agujero Negro activo (1 M☉)',
    'Colapsar Sol en Agujero Negro (1 M☉)'
  );
}

export function syncDinoAsteroidButton(active: boolean): void {
  syncActionToggleButton(
    'btn-dino-asteroid',
    active,
    'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-orange-400/55 bg-orange-500/20 text-orange-200 transition flex items-center justify-center gap-1.5',
    'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-orange-400/35 bg-orange-500/10 hover:bg-orange-500/20 text-orange-300 transition flex items-center justify-center gap-1.5',
    'Asteroide Chicxulub activo',
    'Impacto Asteroide 10 km (Chicxulub)'
  );
}

export function syncSolarStormButton(active: boolean): void {
  syncActionToggleButton(
    'btn-solar-storm',
    active,
    'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-emerald-400/55 bg-emerald-500/20 text-emerald-200 transition flex items-center justify-center gap-1.5',
    'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-cyan-400/35 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-200 transition flex items-center justify-center gap-1.5',
    'Tormenta solar en curso',
    'Lanzar Tormenta Solar (Auroras)'
  );
}

export function syncCometButton(active: boolean): void {
  syncActionToggleButton(
    'btn-giant-comet',
    active,
    'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-sky-300/60 bg-sky-500/25 text-sky-100 transition flex items-center justify-center gap-1.5',
    'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-sky-400/35 bg-sky-500/10 hover:bg-sky-500/20 text-sky-200 transition flex items-center justify-center gap-1.5',
    'Cometa Gigante en órbita',
    'Lanzar Cometa Gigante (e = 0.88)'
  );
}

export function syncAlphaCentauriDeathButton(active: boolean): void {
  syncActionToggleButton(
    'btn-dying-alpha-cen',
    active,
    'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-amber-300/60 bg-amber-500/20 text-amber-100 transition flex items-center justify-center gap-1.5',
    'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-amber-300/35 bg-amber-500/10 hover:bg-amber-500/20 text-amber-200 transition flex items-center justify-center gap-1.5',
    'Alfa Centauri A en evolución',
    'Muerte de Alfa Centauri A (500 a)'
  );
}

export function syncEventButtons(state: SimulationState): void {
  syncSolarDeathButton(state.sun.active);
  syncSupernovaButton(
    state.supernova.active ||
      state.sun.phase === SolarPhase.Supernova ||
      state.sun.phase === SolarPhase.NeutronStar
  );
  syncBlackHoleButton(state.sun.phase === SolarPhase.BlackHole);
  syncDinoAsteroidButton(state.asteroidImpact.active);
  syncSolarStormButton(state.solarStorm.active);
  syncCometButton(state.comet.active);
  syncAlphaCentauriDeathButton(state.alphaCentauri.active);
  syncIntruderButton(state.intruder.active && !state.intruder.departed);
}

export function syncOrbitLinesUI(lines: OrbitLinesVisibility): void {
  const pill = requireElement('orbit-lines-pill');
  const masterLabel = requireElement('orbit-lines-master-label');
  const activeCount =
    Number(lines.earth) +
    Number(lines.moon) +
    Number(lines.planets) +
    Number(lines.guides);

  if (activeCount === 4) {
    pill.textContent = 'Todas';
    pill.className = 'text-[9px] font-mono-tech text-emerald-300';
    masterLabel.textContent = 'Ocultar todas';
  } else if (activeCount === 0) {
    pill.textContent = 'Ocultas';
    pill.className = 'text-[9px] font-mono-tech text-slate-400';
    masterLabel.textContent = 'Mostrar todas';
  } else {
    pill.textContent = 'Parcial';
    pill.className = 'text-[9px] font-mono-tech text-[#f4b860]';
    masterLabel.textContent = 'Ocultar todas';
  }

  document.querySelectorAll<HTMLButtonElement>('.orbit-line-btn').forEach((btn) => {
    const group = btn.dataset.orbitLine as OrbitLineGroup | undefined;
    if (!group) {
      return;
    }
    btn.className = lines[group]
      ? 'orbit-line-btn py-1.5 px-2 rounded-lg text-[11px] font-medium bg-[#5eb8ff]/15 text-slate-100 border border-[#5eb8ff]/45 transition'
      : 'orbit-line-btn py-1.5 px-2 rounded-lg text-[11px] font-medium bg-blue-300/[0.06] hover:bg-blue-300/15 text-slate-400 border border-blue-200/15 transition';
  });

  const cleanBtn = requireElement<HTMLButtonElement>('btn-toggle-clean-trails');
  const cleanPill = requireElement('clean-trails-pill');
  cleanBtn.className = lines.cleanFastTrails
    ? 'w-full py-1.5 px-2.5 rounded-lg text-[10px] font-medium bg-emerald-500/12 hover:bg-emerald-500/20 text-emerald-200 border border-emerald-400/35 transition flex items-center justify-between gap-2'
    : 'w-full py-1.5 px-2.5 rounded-lg text-[10px] font-medium bg-blue-300/[0.06] hover:bg-blue-300/15 text-slate-400 border border-blue-200/15 transition flex items-center justify-between gap-2';
  cleanPill.textContent = lines.cleanFastTrails ? 'Activa' : 'Inactiva';
  cleanPill.className = lines.cleanFastTrails
    ? 'text-[9px] font-mono-tech text-emerald-300'
    : 'text-[9px] font-mono-tech text-slate-400';

  const anyVisible = activeCount > 0;
  requireElement('mobile-btn-orbits').className = anyVisible
    ? 'py-2 px-2 rounded-xl text-[11px] font-medium text-slate-100 bg-[#5eb8ff]/15 border border-[#5eb8ff]/45 transition'
    : 'py-2 px-2 rounded-xl text-[11px] font-medium text-slate-400 bg-blue-300/[0.06] border border-blue-200/12 transition';
}

export function syncMobileFocusUI(selectedPlanetName: string | null): void {
  const pill = requireElement('mobile-focus-pill');
  const nameBtn = requireElement('mobile-focus-name');
  const dataDot = requireElement('mobile-nav-data-dot');
  const hasSelection = selectedPlanetName !== null;

  pill.classList.toggle('hidden', !hasSelection);
  pill.classList.toggle('flex', hasSelection);
  dataDot.classList.toggle('hidden', !hasSelection);
  if (hasSelection) {
    nameBtn.textContent = selectedPlanetName;
  }

  const activeTarget = selectedPlanetName ?? '__earth__';
  document.querySelectorAll<HTMLButtonElement>('[data-mobile-body]').forEach((btn) => {
    const target = btn.dataset.mobileBody;
    if (target === activeTarget) {
      btn.className =
        'py-2 px-1.5 rounded-xl text-[10px] font-mono-tech font-semibold bg-[#f4b860]/20 text-[#f4b860] border border-[#f4b860]/55 transition';
    } else if (target === ALPHA_CEN_A_BODY_NAME) {
      btn.className =
        'py-2 px-1.5 rounded-xl text-[10px] font-mono-tech text-amber-100 bg-amber-300/[0.08] active:bg-amber-300/20 border border-amber-200/25 transition';
    } else if (target === ALPHA_CEN_B_BODY_NAME) {
      btn.className =
        'py-2 px-1.5 rounded-xl text-[10px] font-mono-tech text-orange-100 bg-amber-500/[0.08] active:bg-amber-500/20 border border-amber-400/25 transition';
    } else if (target === PROXIMA_BODY_NAME) {
      btn.className =
        'py-2 px-1.5 rounded-xl text-[10px] font-mono-tech text-orange-200 bg-orange-500/12 active:bg-orange-500/22 border border-orange-400/35 transition';
    } else if (target === SUN_BODY_NAME) {
      btn.className =
        'py-2 px-1.5 rounded-xl text-[10px] font-mono-tech text-amber-100 bg-amber-300/[0.08] active:bg-amber-400/20 border border-amber-300/25 transition';
    } else if (target === '__earth__') {
      btn.className =
        'py-2 px-1.5 rounded-xl text-[10px] font-mono-tech text-[#bae6fd] bg-[#5eb8ff]/15 active:bg-[#5eb8ff]/25 border border-[#5eb8ff]/40 transition';
    } else {
      btn.className =
        'py-2 px-1.5 rounded-xl text-[10px] font-mono-tech text-slate-200 bg-blue-300/[0.07] active:bg-blue-300/20 border border-blue-200/15 transition';
    }
  });
}

export function selectTelemetryTabUI(tab: TelemetryTab): void {
  Object.values(TelemetryTab).forEach((name) => {
    requireElement(`tab-${name}`).classList.toggle('hidden', name !== tab);
  });
  document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((tabBtn) => {
    tabBtn.className =
      tabBtn.dataset.tab === tab
        ? 'tab-btn py-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-100 border-b-2 border-[#5eb8ff] transition'
        : 'tab-btn py-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 hover:text-slate-200 border-b-2 border-transparent transition';
  });
}

export function syncActiveExperiment(experimentId: ExperimentId | null): void {
  document.querySelectorAll<HTMLButtonElement>('.experiment-card').forEach((card) => {
    const isActive = experimentId !== null && card.dataset.experiment === experimentId;
    card.className = isActive
      ? 'experiment-card w-full text-left p-2.5 rounded-lg bg-[#f4b860]/12 border border-[#f4b860]/50 transition space-y-1'
      : 'experiment-card w-full text-left p-2.5 rounded-lg bg-blue-300/[0.06] hover:bg-blue-300/[0.12] border border-blue-200/12 hover:border-blue-200/25 transition space-y-1';
  });
}

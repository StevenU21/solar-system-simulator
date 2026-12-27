import { CLIMATE_SCENARIOS, EXPERIMENTS } from '../config/catalogs';
import { PHYSICS_CONSTANTS } from '../config/constants';
import {
  BodyPresetId,
  CameraMode,
  ClimateScenario,
  TelemetryTab,
  TimeScale
} from '../config/enums';
import {
  ExperimentId,
  OrbitLineGroup,
  OrbitLinesVisibility,
  SimulationState
} from '../types/simulation';
import { requireElement } from './dom';

export interface ControlActions {
  onRunExperiment: (experimentId: ExperimentId) => void;
  onChangeMoonDistance: (distanceDL: number) => void;
  onChangeMoonMass: (massMultiplier: number) => void;
  onLaunchCollisionCourse: () => void;
  onChangeBodyMass: (mass: number) => void;
  onChangeBodyRadius: (radius: number) => void;
  onChangeGravity: (gravityMultiplier: number) => void;
  onApplyBodyPreset: (presetId: BodyPresetId) => void;
  onResetPhysics: () => void;
  onChangeSunDistance: (au: number) => void;
  onEjectSolarOrbit: () => void;
  onStartSolarDeath: () => void;
  onTriggerSupernova: () => void;
  onLaunchIntruderStar: () => void;
  onCollapseBlackHole: () => void;
  onLaunchDinoAsteroid: () => void;
  onLaunchSolarStorm: () => void;
  onLaunchGiantComet: () => void;
  onSelectClimateScenario: (scenario: ClimateScenario) => void;
  onSelectCameraMode: (mode: CameraMode) => void;
  onToggleSunLock: () => void;
  onTogglePlayPause: () => void;
  onChangeTimeScale: (scale: TimeScale) => void;
  onChangeSpeed: (speed: number) => void;
  onJumpDecade: () => void;
  onResetSimulation: () => void;
  onSelectTelemetryTab: (tab: TelemetryTab) => void;
  onToggleLabels: () => void;
  onToggleOrbitLines: () => void;
  onToggleOrbitLineGroup: (group: OrbitLineGroup) => void;
  onToggleCleanFastTrails: () => void;
  onSelectPlanet: (planetName: string | null) => void;
  onChangePlanetDistance: (au: number) => void;
  onChangePlanetMass: (multiplier: number) => void;
  onEjectSelectedPlanet: () => void;
  onResetSelectedPlanet: () => void;
  onTogglePerf: () => void;
  onToggleBloom: () => void;
}

const PLAY_ICON_SVG =
  '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>';
const PAUSE_ICON_SVG =
  '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"></rect><rect x="14" y="5" width="4" height="14" rx="1"></rect></svg>';

export function syncPhysicsSliders(state: SimulationState): void {
  requireElement<HTMLInputElement>('mass-slider').value = state.earthMass.toFixed(2);
  requireElement('mass-val').textContent = `${state.earthMass.toFixed(2)} M⊕`;

  requireElement<HTMLInputElement>('radius-slider').value = state.earthRadius.toFixed(2);
  requireElement('radius-val').textContent = `${state.earthRadius.toFixed(2)} R⊕`;

  requireElement<HTMLInputElement>('gravity-slider').value = state.gravityMultiplier.toFixed(2);
  requireElement('gravity-val').textContent = `${state.gravityMultiplier.toFixed(2)}× G`;
}

export function syncTimeControls(state: SimulationState): void {
  requireElement<HTMLSelectElement>('time-scale-select').value = state.timeScale;
  requireElement<HTMLInputElement>('speed-slider').value = state.speedMultiplier.toFixed(1);
  requireElement('speed-val').textContent = `${state.speedMultiplier.toFixed(1)}×`;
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
    btn.className = isActive
      ? 'cam-btn px-2 py-1 rounded-lg text-[11px] font-medium text-slate-100 bg-[#5eb8ff]/15 border border-[#5eb8ff]/45 transition flex items-center gap-1.5'
      : 'cam-btn px-2 py-1 rounded-lg text-[11px] font-medium text-slate-300 hover:text-white hover:bg-blue-300/10 border border-transparent transition flex items-center gap-1.5';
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
  requireElement('btn-play-pause').innerHTML = paused ? PLAY_ICON_SVG : PAUSE_ICON_SVG;
}

export function syncSunLockButton(locked: boolean): void {
  const btn = requireElement('btn-lock-sun');
  btn.className = locked
    ? 'px-2 py-1 rounded-lg text-[11px] font-medium text-[#f4b860] bg-[#f4b860]/15 border border-[#f4b860]/45 transition flex items-center gap-1.5'
    : 'px-2 py-1 rounded-lg text-[11px] font-medium text-slate-300 hover:text-white hover:bg-blue-300/10 border border-transparent transition flex items-center gap-1.5';
}

export function syncPerfButton(visible: boolean): void {
  const btn = requireElement('btn-toggle-perf');
  btn.className = visible
    ? 'px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-100 bg-blue-300/15 hover:bg-blue-300/20 transition flex items-center gap-1.5'
    : 'px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-400 hover:text-white hover:bg-blue-300/10 transition flex items-center gap-1.5';
  const icon = btn.querySelector('svg');
  if (icon) {
    icon.classList.toggle('text-[#5eb8ff]', visible);
  }
}

export function syncBloomButton(enabled: boolean): void {
  const btn = requireElement('btn-toggle-bloom');
  btn.className = enabled
    ? 'px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-100 bg-blue-300/15 hover:bg-blue-300/20 transition flex items-center gap-1.5'
    : 'px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-400 hover:text-white hover:bg-blue-300/10 transition flex items-center gap-1.5';
  const icon = btn.querySelector('svg');
  if (icon) {
    icon.classList.toggle('text-[#f4b860]', enabled);
  }
}

export function syncLabelsButton(showLabels: boolean): void {
  const btn = requireElement('btn-toggle-labels');
  btn.className = showLabels
    ? 'px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-100 bg-blue-300/15 hover:bg-blue-300/20 transition flex items-center gap-1.5'
    : 'px-2 py-1 rounded-lg text-[10px] font-medium tracking-wider uppercase text-slate-400 hover:text-white hover:bg-blue-300/10 transition flex items-center gap-1.5';
  const icon = btn.querySelector('svg');
  if (icon) {
    icon.classList.toggle('text-[#5eb8ff]', showLabels);
  }
}

export function syncSolarDeathButton(active: boolean): void {
  const btn = requireElement<HTMLButtonElement>('btn-dying-sun');
  const label = btn.querySelector('span');
  if (active) {
    btn.className =
      'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-[#f4b860]/50 bg-[#f4b860]/15 text-[#f4b860] transition flex items-center justify-center gap-1.5';
    if (label) {
      label.textContent = 'Evolución solar activa';
    }
  } else {
    btn.className =
      'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-red-400/35 bg-red-500/10 hover:bg-red-500/20 text-red-300 transition flex items-center justify-center gap-1.5';
    if (label) {
      label.textContent = 'Iniciar Muerte del Sol (500 a)';
    }
  }
}

export function syncSupernovaButton(active: boolean): void {
  const btn = requireElement<HTMLButtonElement>('btn-supernova');
  const label = btn.querySelector('span');
  if (active) {
    btn.className =
      'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-cyan-300/55 bg-cyan-400/20 text-cyan-100 transition flex items-center justify-center gap-1.5';
    if (label) {
      label.textContent = 'Supernova / Púlsar activo';
    }
  } else {
    btn.className =
      'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-sky-300/35 bg-sky-400/10 hover:bg-sky-400/20 text-sky-200 transition flex items-center justify-center gap-1.5';
    if (label) {
      label.textContent = 'Detonar Supernova (hipótesis)';
    }
  }
}

export function syncIntruderButton(active: boolean): void {
  const btn = requireElement<HTMLButtonElement>('btn-intruder-star');
  const label = btn.querySelector('span');
  if (active) {
    btn.className =
      'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-orange-400/55 bg-orange-500/20 text-orange-200 transition flex items-center justify-center gap-1.5';
    if (label) {
      label.textContent = 'Estrella intrusa en tránsito';
    }
  } else {
    btn.className =
      'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-orange-400/35 bg-orange-500/10 hover:bg-orange-500/20 text-orange-300 transition flex items-center justify-center gap-1.5';
    if (label) {
      label.textContent = 'Lanzar Estrella Intrusa (0.50 M☉)';
    }
  }
}

export function syncBlackHoleButton(active: boolean): void {
  const btn = requireElement<HTMLButtonElement>('btn-black-hole');
  const label = btn.querySelector('span');
  if (active) {
    btn.className =
      'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-violet-400/55 bg-violet-500/20 text-violet-200 transition flex items-center justify-center gap-1.5';
    if (label) {
      label.textContent = 'Agujero Negro activo (1 M☉)';
    }
  } else {
    btn.className =
      'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-violet-400/35 bg-violet-500/10 hover:bg-violet-500/20 text-violet-300 transition flex items-center justify-center gap-1.5';
    if (label) {
      label.textContent = 'Colapsar Sol en Agujero Negro (1 M☉)';
    }
  }
}

export function syncDinoAsteroidButton(active: boolean): void {
  const btn = requireElement<HTMLButtonElement>('btn-dino-asteroid');
  const label = btn.querySelector('span');
  if (active) {
    btn.className =
      'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-orange-400/55 bg-orange-500/20 text-orange-200 transition flex items-center justify-center gap-1.5';
    if (label) {
      label.textContent = 'Asteroide Chicxulub activo';
    }
  } else {
    btn.className =
      'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-orange-400/35 bg-orange-500/10 hover:bg-orange-500/20 text-orange-300 transition flex items-center justify-center gap-1.5';
    if (label) {
      label.textContent = 'Impacto Asteroide 10 km (Chicxulub)';
    }
  }
}

export function syncSolarStormButton(active: boolean): void {
  const btn = requireElement<HTMLButtonElement>('btn-solar-storm');
  const label = btn.querySelector('span');
  if (active) {
    btn.className =
      'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-emerald-400/55 bg-emerald-500/20 text-emerald-200 transition flex items-center justify-center gap-1.5';
    if (label) {
      label.textContent = 'Tormenta solar en curso';
    }
  } else {
    btn.className =
      'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-cyan-400/35 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-200 transition flex items-center justify-center gap-1.5';
    if (label) {
      label.textContent = 'Lanzar Tormenta Solar (Auroras)';
    }
  }
}

export function syncCometButton(active: boolean): void {
  const btn = requireElement<HTMLButtonElement>('btn-giant-comet');
  const label = btn.querySelector('span');
  if (active) {
    btn.className =
      'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-sky-300/60 bg-sky-500/25 text-sky-100 transition flex items-center justify-center gap-1.5';
    if (label) {
      label.textContent = 'Cometa Gigante en órbita';
    }
  } else {
    btn.className =
      'w-full py-1.5 px-2.5 rounded-lg text-[11px] font-medium border border-sky-400/35 bg-sky-500/10 hover:bg-sky-500/20 text-sky-200 transition flex items-center justify-center gap-1.5';
    if (label) {
      label.textContent = 'Lanzar Cometa Gigante (e = 0.88)';
    }
  }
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

function renderExperimentCards(actions: ControlActions, signal: AbortSignal): void {
  const list = requireElement('experiments-list');
  list.innerHTML = '';

  for (const experiment of EXPERIMENTS) {
    const card = document.createElement('button');
    card.type = 'button';
    card.dataset.experiment = experiment.id;
    card.className =
      'experiment-card w-full text-left p-2.5 rounded-lg bg-blue-300/[0.06] hover:bg-blue-300/[0.12] border border-blue-200/12 hover:border-blue-200/25 transition space-y-1';

    const topRow = document.createElement('div');
    topRow.className = 'flex items-center justify-between gap-2';

    const tag = document.createElement('span');
    tag.className =
      'text-[9px] font-mono-tech uppercase tracking-wider text-[#f4b860]';
    tag.textContent = experiment.tag;

    const actionHint = document.createElement('span');
    actionHint.className = 'text-[9px] font-mono-tech text-slate-400';
    actionHint.textContent = 'Probar →';

    topRow.appendChild(tag);
    topRow.appendChild(actionHint);

    const title = document.createElement('div');
    title.className = 'text-[12px] font-semibold text-slate-100 leading-snug';
    title.textContent = experiment.title;

    const desc = document.createElement('p');
    desc.className = 'text-[10px] text-slate-300/85 leading-snug';
    desc.textContent = experiment.description;

    card.appendChild(topRow);
    card.appendChild(title);
    card.appendChild(desc);

    card.addEventListener(
      'click',
      () => {
        actions.onRunExperiment(experiment.id);
      },
      { signal }
    );

    list.appendChild(card);
  }
}

function setDesktopPanelVisibility(
  panel: HTMLElement,
  toggleButton: HTMLElement,
  visible: boolean
): void {
  panel.classList.toggle('lg:flex', visible);
  panel.classList.toggle('lg:hidden', !visible);
  toggleButton.className = visible
    ? 'px-2 py-1 rounded-lg text-slate-100 bg-blue-300/15 hover:bg-blue-300/20 transition'
    : 'px-2 py-1 rounded-lg text-slate-400 hover:text-white hover:bg-blue-300/10 transition';
}

function setLeftTab(tab: 'explore' | 'lab'): void {
  const isExplore = tab === 'explore';
  requireElement('left-tab-explore').classList.toggle('hidden', !isExplore);
  requireElement('left-tab-lab').classList.toggle('hidden', isExplore);

  requireElement('btn-left-explore').className = isExplore
    ? 'flex-1 py-2.5 text-[11px] font-semibold tracking-wider uppercase text-slate-100 border-b-2 border-[#f4b860] transition'
    : 'flex-1 py-2.5 text-[11px] font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-200 border-b-2 border-transparent transition';

  requireElement('btn-left-lab').className = !isExplore
    ? 'flex-1 py-2.5 text-[11px] font-semibold tracking-wider uppercase text-slate-100 border-b-2 border-[#5eb8ff] transition'
    : 'flex-1 py-2.5 text-[11px] font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-200 border-b-2 border-transparent transition';
}

function bindLabAccordions(signal: AbortSignal): void {
  const triggers = document.querySelectorAll<HTMLButtonElement>('.lab-accordion-trigger');
  triggers.forEach((trigger) => {
    trigger.addEventListener(
      'click',
      () => {
        const targetKey = trigger.dataset.accordion;
        if (!targetKey) {
          return;
        }

        const targetBody = document.querySelector<HTMLElement>(
          `[data-accordion-body="${targetKey}"]`
        );
        const isCurrentlyOpen = targetBody !== null && !targetBody.classList.contains('hidden');

        triggers.forEach((otherTrigger) => {
          const key = otherTrigger.dataset.accordion;
          if (!key) {
            return;
          }
          const body = document.querySelector<HTMLElement>(`[data-accordion-body="${key}"]`);
          const chevron = otherTrigger.querySelector('.accordion-chevron');
          const shouldOpen = key === targetKey && !isCurrentlyOpen;
          if (body) {
            body.classList.toggle('hidden', !shouldOpen);
          }
          if (chevron) {
            chevron.classList.toggle('rotate-180', shouldOpen);
          }
        });
      },
      { signal }
    );
  });
}

export function bindControls(actions: ControlActions): () => void {
  const controller = new AbortController();
  const { signal } = controller;

  renderExperimentCards(actions, signal);
  bindLabAccordions(signal);

  requireElement('btn-left-explore').addEventListener('click', () => setLeftTab('explore'), {
    signal
  });
  requireElement('btn-left-lab').addEventListener('click', () => setLeftTab('lab'), { signal });
  requireElement('btn-open-lab-from-explore').addEventListener('click', () => setLeftTab('lab'), {
    signal
  });

  let leftVisibleDesktop = true;
  let rightVisibleDesktop = true;

  const leftPanel = requireElement('left-panel');
  const rightPanel = requireElement('right-panel');
  const toggleLeftBtn = requireElement('btn-toggle-left');
  const toggleRightBtn = requireElement('btn-toggle-right');
  const toggleHudBtn = requireElement('btn-toggle-hud');

  const syncHudToggleVisual = (): void => {
    const anyVisible = leftVisibleDesktop || rightVisibleDesktop;
    toggleHudBtn.classList.toggle('text-slate-200', anyVisible);
    toggleHudBtn.classList.toggle('text-[#5eb8ff]', !anyVisible);
  };

  toggleLeftBtn.addEventListener(
    'click',
    () => {
      leftVisibleDesktop = !leftVisibleDesktop;
      setDesktopPanelVisibility(leftPanel, toggleLeftBtn, leftVisibleDesktop);
      syncHudToggleVisual();
    },
    { signal }
  );

  toggleRightBtn.addEventListener(
    'click',
    () => {
      rightVisibleDesktop = !rightVisibleDesktop;
      setDesktopPanelVisibility(rightPanel, toggleRightBtn, rightVisibleDesktop);
      syncHudToggleVisual();
    },
    { signal }
  );

  const toggleCleanHud = (): void => {
    const shouldShow = !(leftVisibleDesktop || rightVisibleDesktop);
    leftVisibleDesktop = shouldShow;
    rightVisibleDesktop = shouldShow;
    setDesktopPanelVisibility(leftPanel, toggleLeftBtn, shouldShow);
    setDesktopPanelVisibility(rightPanel, toggleRightBtn, shouldShow);
    syncHudToggleVisual();
  };

  toggleHudBtn.addEventListener('click', toggleCleanHud, { signal });

  requireElement('btn-toggle-perf').addEventListener(
    'click',
    () => {
      actions.onTogglePerf();
    },
    { signal }
  );

  requireElement('btn-toggle-bloom').addEventListener(
    'click',
    () => {
      actions.onToggleBloom();
    },
    { signal }
  );

  requireElement('btn-toggle-labels').addEventListener(
    'click',
    () => {
      actions.onToggleLabels();
    },
    { signal }
  );

  requireElement('btn-toggle-clean-trails').addEventListener(
    'click',
    () => {
      actions.onToggleCleanFastTrails();
    },
    { signal }
  );

  requireElement('btn-toggle-orbits').addEventListener(
    'click',
    () => {
      actions.onToggleOrbitLines();
    },
    { signal }
  );

  document.querySelectorAll<HTMLButtonElement>('.orbit-line-btn').forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        const group = btn.dataset.orbitLine as OrbitLineGroup | undefined;
        if (group) {
          actions.onToggleOrbitLineGroup(group);
        }
      },
      { signal }
    );
  });

  window.addEventListener(
    'keydown',
    (event) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA')
      ) {
        return;
      }
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const key = event.key.toLowerCase();
      if (event.code === 'Space') {
        event.preventDefault();
        actions.onTogglePlayPause();
      } else if (key === '1') {
        actions.onSelectCameraMode(CameraMode.Earth);
      } else if (key === '2') {
        actions.onSelectCameraMode(CameraMode.Inner);
      } else if (key === '3') {
        actions.onSelectCameraMode(CameraMode.Solar);
      } else if (key === 'f') {
        actions.onToggleSunLock();
      } else if (key === 'l') {
        actions.onToggleLabels();
      } else if (key === 'o') {
        actions.onToggleOrbitLines();
      } else if (key === 'p') {
        actions.onTogglePerf();
      } else if (key === 'b') {
        actions.onToggleBloom();
      } else if (key === 'h') {
        toggleCleanHud();
      } else if (key === 'r') {
        actions.onResetSimulation();
      }
    },
    { signal }
  );

  requireElement<HTMLInputElement>('dist-slider').addEventListener(
    'input',
    (event) => {
      const value = parseFloat((event.currentTarget as HTMLInputElement).value);
      actions.onChangeMoonDistance(value);
    },
    { signal }
  );

  requireElement<HTMLInputElement>('moon-mass-slider').addEventListener(
    'input',
    (event) => {
      const value = parseFloat((event.currentTarget as HTMLInputElement).value);
      actions.onChangeMoonMass(value);
    },
    { signal }
  );

  document.querySelectorAll<HTMLButtonElement>('.dist-preset').forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        const value = parseFloat(btn.dataset.dist ?? '1.0');
        actions.onChangeMoonDistance(value);
      },
      { signal }
    );
  });

  requireElement('btn-collision-course').addEventListener(
    'click',
    () => actions.onLaunchCollisionCourse(),
    { signal }
  );

  requireElement<HTMLInputElement>('mass-slider').addEventListener(
    'input',
    (event) => {
      const value = parseFloat((event.currentTarget as HTMLInputElement).value);
      actions.onChangeBodyMass(value);
    },
    { signal }
  );

  requireElement<HTMLInputElement>('radius-slider').addEventListener(
    'input',
    (event) => {
      const value = parseFloat((event.currentTarget as HTMLInputElement).value);
      actions.onChangeBodyRadius(value);
    },
    { signal }
  );

  requireElement<HTMLInputElement>('gravity-slider').addEventListener(
    'input',
    (event) => {
      const value = parseFloat((event.currentTarget as HTMLInputElement).value);
      actions.onChangeGravity(value);
    },
    { signal }
  );

  document.querySelectorAll<HTMLButtonElement>('.body-preset').forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        const presetId = btn.dataset.bodyPreset as BodyPresetId | undefined;
        if (presetId) {
          actions.onApplyBodyPreset(presetId);
        }
      },
      { signal }
    );
  });

  requireElement('btn-reset-phys').addEventListener('click', () => actions.onResetPhysics(), {
    signal
  });

  requireElement<HTMLInputElement>('sun-dist-slider').addEventListener(
    'input',
    (event) => {
      const au = parseFloat((event.currentTarget as HTMLInputElement).value);
      actions.onChangeSunDistance(au);
    },
    { signal }
  );

  document.querySelectorAll<HTMLButtonElement>('.au-preset').forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        const au = parseFloat(btn.dataset.au ?? '1.0');
        actions.onChangeSunDistance(au);
      },
      { signal }
    );
  });

  requireElement('btn-eject-solar').addEventListener('click', () => actions.onEjectSolarOrbit(), {
    signal
  });

  requireElement('btn-wd-hz').addEventListener('click', () => actions.onChangeSunDistance(0.06), {
    signal
  });

  requireElement('btn-dying-sun').addEventListener('click', () => actions.onStartSolarDeath(), {
    signal
  });

  requireElement('btn-supernova').addEventListener('click', () => actions.onTriggerSupernova(), {
    signal
  });

  requireElement('btn-intruder-star').addEventListener(
    'click',
    () => actions.onLaunchIntruderStar(),
    { signal }
  );

  requireElement('btn-black-hole').addEventListener('click', () => actions.onCollapseBlackHole(), {
    signal
  });

  requireElement('btn-dino-asteroid').addEventListener(
    'click',
    () => actions.onLaunchDinoAsteroid(),
    { signal }
  );

  requireElement('btn-solar-storm').addEventListener('click', () => actions.onLaunchSolarStorm(), {
    signal
  });

  requireElement('btn-giant-comet').addEventListener('click', () => actions.onLaunchGiantComet(), {
    signal
  });

  document.querySelectorAll<HTMLButtonElement>('.event-btn').forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        const scenario = btn.dataset.event as ClimateScenario | undefined;
        if (scenario) {
          actions.onSelectClimateScenario(scenario);
        }
      },
      { signal }
    );
  });

  document.querySelectorAll<HTMLButtonElement>('.cam-btn').forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        const mode = btn.dataset.cam as CameraMode | undefined;
        if (mode) {
          actions.onSelectCameraMode(mode);
        }
      },
      { signal }
    );
  });

  requireElement('btn-lock-sun').addEventListener('click', () => actions.onToggleSunLock(), {
    signal
  });

  requireElement('btn-play-pause').addEventListener('click', () => actions.onTogglePlayPause(), {
    signal
  });

  requireElement<HTMLSelectElement>('time-scale-select').addEventListener(
    'change',
    (event) => {
      const scale = (event.currentTarget as HTMLSelectElement).value as TimeScale;
      actions.onChangeTimeScale(scale);
    },
    { signal }
  );

  requireElement<HTMLInputElement>('speed-slider').addEventListener(
    'input',
    (event) => {
      const speed = parseFloat((event.currentTarget as HTMLInputElement).value);
      requireElement('speed-val').textContent = `${speed.toFixed(1)}×`;
      actions.onChangeSpeed(speed);
    },
    { signal }
  );

  requireElement('btn-jump-decade').addEventListener('click', () => actions.onJumpDecade(), {
    signal
  });

  requireElement('btn-reset').addEventListener('click', () => actions.onResetSimulation(), {
    signal
  });

  document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        const tab = btn.dataset.tab as TelemetryTab | undefined;
        if (!tab) {
          return;
        }
        selectTelemetryTabUI(tab);
        actions.onSelectTelemetryTab(tab);
      },
      { signal }
    );
  });

  requireElement('btn-pi-back-earth').addEventListener(
    'click',
    () => {
      actions.onSelectPlanet(null);
    },
    { signal }
  );

  requireElement<HTMLInputElement>('pi-dist-slider').addEventListener(
    'input',
    (event) => {
      const au = parseFloat((event.currentTarget as HTMLInputElement).value);
      requireElement('pi-dist-slider-val').textContent = `${au.toFixed(2)} UA`;
      actions.onChangePlanetDistance(au);
    },
    { signal }
  );

  requireElement<HTMLInputElement>('pi-mass-slider').addEventListener(
    'input',
    (event) => {
      const mult = parseFloat((event.currentTarget as HTMLInputElement).value);
      requireElement('pi-mass-val').textContent = `${mult.toFixed(2)}×`;
      actions.onChangePlanetMass(mult);
    },
    { signal }
  );

  requireElement('btn-pi-eject').addEventListener(
    'click',
    () => {
      actions.onEjectSelectedPlanet();
    },
    { signal }
  );

  requireElement('btn-pi-reset-planet').addEventListener(
    'click',
    () => {
      actions.onResetSelectedPlanet();
    },
    { signal }
  );

  document.querySelectorAll<HTMLButtonElement>('[data-inspect-planet]').forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        const target = btn.dataset.inspectPlanet;
        if (!target) {
          return;
        }
        actions.onSelectPlanet(target === '__earth__' ? null : target);
      },
      { signal }
    );
  });

  requireElement('mobile-toggle-left').addEventListener(
    'click',
    () => {
      leftPanel.classList.toggle('hidden');
      leftPanel.classList.toggle('flex');
      rightPanel.classList.add('hidden');
      rightPanel.classList.remove('flex');
    },
    { signal }
  );

  requireElement('mobile-toggle-right').addEventListener(
    'click',
    () => {
      rightPanel.classList.toggle('hidden');
      rightPanel.classList.toggle('flex');
      leftPanel.classList.add('hidden');
      leftPanel.classList.remove('flex');
    },
    { signal }
  );

  requireElement('close-left-mobile').addEventListener(
    'click',
    () => {
      leftPanel.classList.add('hidden');
      leftPanel.classList.remove('flex');
    },
    { signal }
  );

  requireElement('close-right-mobile').addEventListener(
    'click',
    () => {
      rightPanel.classList.add('hidden');
      rightPanel.classList.remove('flex');
    },
    { signal }
  );

  return () => {
    controller.abort();
  };
}

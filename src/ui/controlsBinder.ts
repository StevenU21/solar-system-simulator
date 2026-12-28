import {
  ALPHA_CEN_A_BODY_NAME,
  ALPHA_CEN_B_BODY_NAME,
  EXPERIMENTS,
  PROXIMA_BODY_NAME,
  SOLAR_PLANETS,
  SUN_BODY_NAME
} from '../config/catalogs';
import {
  BodyPresetId,
  CameraMode,
  ClimateScenario,
  TelemetryTab,
  TimeScale
} from '../config/enums';
import {
  ExperimentId,
  OrbitLineGroup
} from '../types/simulation';
import { selectTelemetryTabUI } from './controls/controlsSync';
import { bindMobileNavigation } from './controls/mobileNavigation';
import { requireElement } from './dom';

export * from './controls/controlsSync';

export interface ControlsHandle {
  dispose: () => void;
  closeMobileSheets: () => void;
  isMobileSheetOpen: () => boolean;
  ensureTourUiVisible: () => void;
}

export interface ControlActions {
  experiments: {
    run: (experimentId: ExperimentId) => void;
  };
  moon: {
    changeDistance: (distanceDL: number) => void;
    changeMass: (massMultiplier: number) => void;
    launchCollisionCourse: () => void;
  };
  earth: {
    changeMass: (mass: number) => void;
    changeRadius: (radius: number) => void;
    changeRotation: (multiplier: number) => void;
    toggleAtmosphere: () => void;
    toggleMagneticField: () => void;
    launchIceComet: () => void;
    applyPreset: (presetId: BodyPresetId) => void;
    changeSunDistance: (au: number) => void;
    ejectSolarOrbit: () => void;
    selectClimateScenario: (scenario: ClimateScenario) => void;
  };
  events: {
    startSolarDeath: () => void;
    startAlphaCentauriDeath: () => void;
    triggerSupernova: () => void;
    launchIntruderStar: () => void;
    collapseBlackHole: () => void;
    launchDinoAsteroid: () => void;
    launchSolarStorm: () => void;
    launchGiantComet: () => void;
  };
  viewport: {
    selectCameraMode: (mode: CameraMode) => void;
    toggleSunLock: () => void;
    togglePlayPause: () => void;
    changeTimeScale: (scale: TimeScale) => void;
    changeSpeed: (speed: number) => void;
    jumpDecade: () => void;
    resetSimulation: () => void;
    selectTelemetryTab: (tab: TelemetryTab) => void;
    refreshTelemetry: () => void;
    toggleLabels: () => void;
    toggleOrbitLines: () => void;
    toggleOrbitLineGroup: (group: OrbitLineGroup) => void;
    toggleCleanFastTrails: () => void;
    togglePerf: () => void;
    toggleBloom: () => void;
    toggleAudio: () => void;
  };
  planetInspector: {
    select: (planetName: string | null) => void;
    changeDistance: (au: number) => void;
    changeMass: (multiplier: number) => void;
    eject: () => void;
    reset: () => void;
  };
}

function renderExperimentCards(
  actions: ControlActions,
  onAfterRun: () => void,
  signal: AbortSignal
): void {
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
        actions.experiments.run(experiment.id);
        onAfterRun();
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

function renderPlanetSwitcherButtons(actions: ControlActions, signal: AbortSignal): void {
  const container = requireElement('pi-switcher');
  container.innerHTML = '';

  const sunBtn = document.createElement('button');
  sunBtn.type = 'button';
  sunBtn.dataset.inspectPlanet = SUN_BODY_NAME;
  sunBtn.className =
    'py-1 px-1.5 rounded-md text-[9px] font-mono-tech text-slate-200 bg-blue-300/[0.08] hover:bg-amber-400/20 border border-amber-300/25 transition';
  sunBtn.textContent = SUN_BODY_NAME;
  sunBtn.addEventListener(
    'click',
    () => actions.planetInspector.select(SUN_BODY_NAME),
    { signal }
  );
  container.appendChild(sunBtn);

  const earthBtn = document.createElement('button');
  earthBtn.type = 'button';
  earthBtn.dataset.inspectPlanet = '__earth__';
  earthBtn.className =
    'py-1 px-1.5 rounded-md text-[9px] font-mono-tech text-[#bae6fd] bg-[#5eb8ff]/12 hover:bg-[#5eb8ff]/22 border border-[#5eb8ff]/35 transition';
  earthBtn.textContent = 'Tierra';
  earthBtn.addEventListener('click', () => actions.planetInspector.select(null), { signal });
  container.appendChild(earthBtn);

  for (const planet of SOLAR_PLANETS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.inspectPlanet = planet.name;
    btn.className =
      'py-1 px-1.5 rounded-md text-[9px] font-mono-tech text-slate-300 bg-blue-300/[0.06] hover:bg-blue-300/15 border border-blue-200/12 transition';
    btn.textContent = planet.name;
    btn.addEventListener('click', () => actions.planetInspector.select(planet.name), { signal });
    container.appendChild(btn);
  }

  const starButtons: Array<{ name: string; label: string; idleClass: string }> = [
    {
      name: ALPHA_CEN_A_BODY_NAME,
      label: 'Alfa Cen A',
      idleClass:
        'py-1 px-1.5 rounded-md text-[9px] font-mono-tech text-amber-100 bg-amber-300/[0.08] hover:bg-amber-300/20 border border-amber-200/25 transition'
    },
    {
      name: ALPHA_CEN_B_BODY_NAME,
      label: 'Alfa Cen B',
      idleClass:
        'py-1 px-1.5 rounded-md text-[9px] font-mono-tech text-orange-100 bg-amber-500/[0.08] hover:bg-amber-500/20 border border-amber-400/25 transition'
    },
    {
      name: PROXIMA_BODY_NAME,
      label: 'Próxima',
      idleClass:
        'py-1 px-1.5 rounded-md text-[9px] font-mono-tech text-orange-200 bg-orange-500/12 hover:bg-orange-500/22 border border-orange-400/35 transition'
    }
  ];
  for (const item of starButtons) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.inspectPlanet = item.name;
    btn.className = item.idleClass;
    btn.textContent = item.label;
    btn.addEventListener(
      'click',
      () => actions.planetInspector.select(item.name),
      { signal }
    );
    container.appendChild(btn);
  }
}

export function bindControls(actions: ControlActions): ControlsHandle {
  const controller = new AbortController();
  const { signal } = controller;
  let closeMobileSheets = (): void => {};

  renderExperimentCards(actions, () => closeMobileSheets(), signal);
  renderPlanetSwitcherButtons(actions, signal);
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
      actions.viewport.togglePerf();
    },
    { signal }
  );

  requireElement('btn-toggle-bloom').addEventListener(
    'click',
    () => {
      actions.viewport.toggleBloom();
    },
    { signal }
  );

  requireElement('btn-toggle-labels').addEventListener(
    'click',
    () => {
      actions.viewport.toggleLabels();
    },
    { signal }
  );

  requireElement('btn-toggle-audio').addEventListener(
    'click',
    () => {
      actions.viewport.toggleAudio();
    },
    { signal }
  );

  requireElement('mobile-btn-audio').addEventListener(
    'click',
    () => {
      actions.viewport.toggleAudio();
    },
    { signal }
  );

  requireElement('btn-toggle-clean-trails').addEventListener(
    'click',
    () => {
      actions.viewport.toggleCleanFastTrails();
    },
    { signal }
  );

  requireElement('btn-toggle-orbits').addEventListener(
    'click',
    () => {
      actions.viewport.toggleOrbitLines();
    },
    { signal }
  );

  document.querySelectorAll<HTMLButtonElement>('.orbit-line-btn').forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        const group = btn.dataset.orbitLine as OrbitLineGroup | undefined;
        if (group) {
          actions.viewport.toggleOrbitLineGroup(group);
        }
      },
      { signal }
    );
  });

  window.addEventListener(
    'keydown',
    (event) => {
      if (
        document.body.classList.contains('title-screen-active') ||
        document.body.classList.contains('exit-modal-open')
      ) {
        return;
      }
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
        actions.viewport.togglePlayPause();
      } else if (key === '1') {
        actions.viewport.selectCameraMode(CameraMode.Earth);
      } else if (key === '2') {
        actions.viewport.selectCameraMode(CameraMode.Inner);
      } else if (key === '3') {
        actions.viewport.selectCameraMode(CameraMode.Solar);
      } else if (key === 'f') {
        actions.viewport.toggleSunLock();
      } else if (key === 'l') {
        actions.viewport.toggleLabels();
      } else if (key === 'o') {
        actions.viewport.toggleOrbitLines();
      } else if (key === 'p') {
        actions.viewport.togglePerf();
      } else if (key === 'b') {
        actions.viewport.toggleBloom();
      } else if (key === 'm') {
        actions.viewport.toggleAudio();
      } else if (key === 'h') {
        toggleCleanHud();
      } else if (key === 'r') {
        actions.viewport.resetSimulation();
      }
    },
    { signal }
  );

  requireElement<HTMLInputElement>('dist-slider').addEventListener(
    'input',
    (event) => {
      const value = parseFloat((event.currentTarget as HTMLInputElement).value);
      actions.moon.changeDistance(value);
    },
    { signal }
  );

  requireElement<HTMLInputElement>('moon-mass-slider').addEventListener(
    'input',
    (event) => {
      const value = parseFloat((event.currentTarget as HTMLInputElement).value);
      actions.moon.changeMass(value);
    },
    { signal }
  );

  document.querySelectorAll<HTMLButtonElement>('.dist-preset').forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        const value = parseFloat(btn.dataset.dist ?? '1.0');
        actions.moon.changeDistance(value);
      },
      { signal }
    );
  });

  requireElement('btn-collision-course').addEventListener(
    'click',
    () => {
      actions.moon.launchCollisionCourse();
      closeMobileSheets();
    },
    { signal }
  );

  requireElement<HTMLInputElement>('mass-slider').addEventListener(
    'input',
    (event) => {
      const value = parseFloat((event.currentTarget as HTMLInputElement).value);
      actions.earth.changeMass(value);
    },
    { signal }
  );

  requireElement<HTMLInputElement>('radius-slider').addEventListener(
    'input',
    (event) => {
      const value = parseFloat((event.currentTarget as HTMLInputElement).value);
      actions.earth.changeRadius(value);
    },
    { signal }
  );

  requireElement<HTMLInputElement>('rotation-slider').addEventListener(
    'input',
    (event) => {
      const value = parseFloat((event.currentTarget as HTMLInputElement).value);
      actions.earth.changeRotation(value);
    },
    { signal }
  );

  requireElement('btn-toggle-atmo').addEventListener('click', () => actions.earth.toggleAtmosphere(), {
    signal
  });

  requireElement('btn-toggle-mag').addEventListener(
    'click',
    () => actions.earth.toggleMagneticField(),
    { signal }
  );

  requireElement('btn-ice-comet').addEventListener(
    'click',
    () => {
      actions.earth.launchIceComet();
      closeMobileSheets();
    },
    { signal }
  );

  document.querySelectorAll<HTMLButtonElement>('.body-preset').forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        const presetId = btn.dataset.bodyPreset as BodyPresetId | undefined;
        if (presetId) {
          actions.earth.applyPreset(presetId);
        }
      },
      { signal }
    );
  });

  requireElement('btn-reset-phys').addEventListener(
    'click',
    () => {
      actions.viewport.resetSimulation();
      closeMobileSheets();
    },
    { signal }
  );

  requireElement<HTMLInputElement>('sun-dist-slider').addEventListener(
    'input',
    (event) => {
      const au = parseFloat((event.currentTarget as HTMLInputElement).value);
      actions.earth.changeSunDistance(au);
    },
    { signal }
  );

  document.querySelectorAll<HTMLButtonElement>('.au-preset').forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        const au = parseFloat(btn.dataset.au ?? '1.0');
        actions.earth.changeSunDistance(au);
      },
      { signal }
    );
  });

  requireElement('btn-eject-solar').addEventListener(
    'click',
    () => {
      actions.earth.ejectSolarOrbit();
      closeMobileSheets();
    },
    { signal }
  );

  requireElement('btn-wd-hz').addEventListener('click', () => actions.earth.changeSunDistance(0.06), {
    signal
  });

  requireElement('btn-dying-sun').addEventListener(
    'click',
    () => {
      actions.events.startSolarDeath();
      closeMobileSheets();
    },
    { signal }
  );

  requireElement('btn-supernova').addEventListener(
    'click',
    () => {
      actions.events.triggerSupernova();
      closeMobileSheets();
    },
    { signal }
  );

  requireElement('btn-intruder-star').addEventListener(
    'click',
    () => {
      actions.events.launchIntruderStar();
      closeMobileSheets();
    },
    { signal }
  );

  requireElement('btn-black-hole').addEventListener(
    'click',
    () => {
      actions.events.collapseBlackHole();
      closeMobileSheets();
    },
    { signal }
  );

  requireElement('btn-dino-asteroid').addEventListener(
    'click',
    () => {
      actions.events.launchDinoAsteroid();
      closeMobileSheets();
    },
    { signal }
  );

  requireElement('btn-solar-storm').addEventListener(
    'click',
    () => {
      actions.events.launchSolarStorm();
      closeMobileSheets();
    },
    { signal }
  );

  requireElement('btn-giant-comet').addEventListener(
    'click',
    () => {
      actions.events.launchGiantComet();
      closeMobileSheets();
    },
    { signal }
  );

  requireElement('btn-dying-alpha-cen').addEventListener(
    'click',
    () => {
      actions.events.startAlphaCentauriDeath();
      closeMobileSheets();
    },
    { signal }
  );

  document.querySelectorAll<HTMLButtonElement>('.event-btn').forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        const scenario = btn.dataset.event as ClimateScenario | undefined;
        if (scenario) {
          actions.earth.selectClimateScenario(scenario);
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
          actions.viewport.selectCameraMode(mode);
        }
      },
      { signal }
    );
  });

  requireElement('btn-lock-sun').addEventListener('click', () => actions.viewport.toggleSunLock(), {
    signal
  });

  requireElement('btn-play-pause').addEventListener('click', () => actions.viewport.togglePlayPause(), {
    signal
  });

  requireElement<HTMLSelectElement>('time-scale-select').addEventListener(
    'change',
    (event) => {
      const scale = (event.currentTarget as HTMLSelectElement).value as TimeScale;
      requireElement<HTMLSelectElement>('mobile-time-scale-select').value = scale;
      actions.viewport.changeTimeScale(scale);
    },
    { signal }
  );

  requireElement<HTMLInputElement>('speed-slider').addEventListener(
    'input',
    (event) => {
      const speed = parseFloat((event.currentTarget as HTMLInputElement).value);
      const label = `${speed.toFixed(1)}×`;
      requireElement('speed-val').textContent = label;
      requireElement('mobile-btn-speed-cycle').textContent = label;
      actions.viewport.changeSpeed(speed);
    },
    { signal }
  );

  requireElement('btn-jump-decade').addEventListener('click', () => actions.viewport.jumpDecade(), {
    signal
  });

  requireElement('btn-reset').addEventListener('click', () => actions.viewport.resetSimulation(), {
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
        actions.viewport.selectTelemetryTab(tab);
      },
      { signal }
    );
  });

  requireElement('btn-pi-back-earth').addEventListener(
    'click',
    () => {
      actions.planetInspector.select(null);
      closeMobileSheets();
    },
    { signal }
  );

  requireElement<HTMLInputElement>('pi-dist-slider').addEventListener(
    'input',
    (event) => {
      const au = parseFloat((event.currentTarget as HTMLInputElement).value);
      requireElement('pi-dist-slider-val').textContent = `${au.toFixed(2)} UA`;
      actions.planetInspector.changeDistance(au);
    },
    { signal }
  );

  requireElement<HTMLInputElement>('pi-mass-slider').addEventListener(
    'input',
    (event) => {
      const mult = parseFloat((event.currentTarget as HTMLInputElement).value);
      requireElement('pi-mass-val').textContent = `${mult.toFixed(2)}×`;
      actions.planetInspector.changeMass(mult);
    },
    { signal }
  );

  requireElement('btn-pi-eject').addEventListener(
    'click',
    () => {
      actions.planetInspector.eject();
      closeMobileSheets();
    },
    { signal }
  );

  requireElement('btn-pi-reset-planet').addEventListener(
    'click',
    () => {
      actions.planetInspector.reset();
      closeMobileSheets();
    },
    { signal }
  );

  const mobileNav = bindMobileNavigation(actions, setLeftTab, signal);
  closeMobileSheets = mobileNav.closeSheets;

  return {
    dispose: () => {
      controller.abort();
    },
    closeMobileSheets: mobileNav.closeSheets,
    isMobileSheetOpen: mobileNav.isAnySheetOpen,
    ensureTourUiVisible: () => {
      mobileNav.closeSheets();
      mobileNav.ensureChromeVisible();
      if (!leftVisibleDesktop) {
        leftVisibleDesktop = true;
        setDesktopPanelVisibility(leftPanel, toggleLeftBtn, true);
      }
      if (!rightVisibleDesktop) {
        rightVisibleDesktop = true;
        setDesktopPanelVisibility(rightPanel, toggleRightBtn, true);
      }
      syncHudToggleVisual();
    }
  };
}

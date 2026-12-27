import { EXPERIMENTS, SOLAR_PLANETS } from '../config/catalogs';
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
import { requireElement } from './dom';

export * from './controls/controlsSync';

export interface ControlActions {
  onRunExperiment: (experimentId: ExperimentId) => void;
  onChangeMoonDistance: (distanceDL: number) => void;
  onChangeMoonMass: (massMultiplier: number) => void;
  onLaunchCollisionCourse: () => void;
  onChangeBodyMass: (mass: number) => void;
  onChangeBodyRadius: (radius: number) => void;
  onChangeEarthRotation: (multiplier: number) => void;
  onToggleAtmosphere: () => void;
  onToggleMagneticField: () => void;
  onLaunchIceComet: () => void;
  onApplyBodyPreset: (presetId: BodyPresetId) => void;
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

function renderPlanetSwitcherButtons(actions: ControlActions, signal: AbortSignal): void {
  const container = requireElement('pi-switcher');
  container.innerHTML = '';

  const earthBtn = document.createElement('button');
  earthBtn.type = 'button';
  earthBtn.dataset.inspectPlanet = '__earth__';
  earthBtn.className =
    'py-1 px-1.5 rounded-md text-[9px] font-mono-tech text-[#bae6fd] bg-[#5eb8ff]/12 hover:bg-[#5eb8ff]/22 border border-[#5eb8ff]/35 transition';
  earthBtn.textContent = 'Tierra';
  earthBtn.addEventListener('click', () => actions.onSelectPlanet(null), { signal });
  container.appendChild(earthBtn);

  for (const planet of SOLAR_PLANETS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.inspectPlanet = planet.name;
    btn.className =
      'py-1 px-1.5 rounded-md text-[9px] font-mono-tech text-slate-300 bg-blue-300/[0.06] hover:bg-blue-300/15 border border-blue-200/12 transition';
    btn.textContent = planet.name;
    btn.addEventListener('click', () => actions.onSelectPlanet(planet.name), { signal });
    container.appendChild(btn);
  }
}

export function bindControls(actions: ControlActions): () => void {
  const controller = new AbortController();
  const { signal } = controller;

  renderExperimentCards(actions, signal);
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

  requireElement<HTMLInputElement>('rotation-slider').addEventListener(
    'input',
    (event) => {
      const value = parseFloat((event.currentTarget as HTMLInputElement).value);
      actions.onChangeEarthRotation(value);
    },
    { signal }
  );

  requireElement('btn-toggle-atmo').addEventListener('click', () => actions.onToggleAtmosphere(), {
    signal
  });

  requireElement('btn-toggle-mag').addEventListener(
    'click',
    () => actions.onToggleMagneticField(),
    { signal }
  );

  requireElement('btn-ice-comet').addEventListener(
    'click',
    () => actions.onLaunchIceComet(),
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

  requireElement('btn-reset-phys').addEventListener('click', () => actions.onResetSimulation(), {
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

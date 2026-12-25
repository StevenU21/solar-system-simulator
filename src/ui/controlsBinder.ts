import { CLIMATE_SCENARIOS } from '../config/catalogs';
import { PHYSICS_CONSTANTS } from '../config/constants';
import {
  BodyPresetId,
  CameraMode,
  ClimateScenario,
  EditTarget,
  TelemetryTab,
  TimeScale
} from '../config/enums';
import { SimulationState } from '../types/simulation';
import { requireElement } from './dom';

export interface ControlActions {
  onSelectMode: (twinActive: boolean) => void;
  onChangeCompanionDistance: (distanceDL: number) => void;
  onLaunchCollisionCourse: () => void;
  onSelectEditTarget: (target: EditTarget) => void;
  onChangeBodyMass: (mass: number) => void;
  onChangeBodyRadius: (radius: number) => void;
  onChangeGravity: (gravityMultiplier: number) => void;
  onApplyBodyPreset: (presetId: BodyPresetId) => void;
  onResetPhysics: () => void;
  onChangeSunDistance: (au: number) => void;
  onEjectSolarOrbit: () => void;
  onSelectClimateScenario: (scenario: ClimateScenario) => void;
  onSelectCameraMode: (mode: CameraMode) => void;
  onTogglePlayPause: () => void;
  onChangeTimeScale: (scale: TimeScale) => void;
  onChangeSpeed: (speed: number) => void;
  onJumpDecade: () => void;
  onResetSimulation: () => void;
  onSelectTelemetryTab: (tab: TelemetryTab) => void;
  onToggleLabels: () => void;
}

const PLAY_ICON_SVG =
  '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>';
const PAUSE_ICON_SVG =
  '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"></rect><rect x="14" y="5" width="4" height="14" rx="1"></rect></svg>';

export function syncPhysicsSliders(state: SimulationState): void {
  const isEarth = state.editTarget === EditTarget.Earth || !state.twinActive;
  const massVal = isEarth ? state.earthMass : state.twinMass;
  const radiusVal = isEarth ? state.earthRadius : state.twinRadius;

  requireElement('mass-label').textContent = isEarth
    ? 'Masa (Nuestra Tierra)'
    : 'Masa (Tierra Extra)';
  requireElement<HTMLInputElement>('mass-slider').value = massVal.toFixed(2);
  requireElement('mass-val').textContent = `${massVal.toFixed(2)} M⊕`;

  requireElement('radius-label').textContent = isEarth
    ? 'Tamaño (Nuestra Tierra)'
    : 'Tamaño (Tierra Extra)';
  requireElement<HTMLInputElement>('radius-slider').value = radiusVal.toFixed(2);
  requireElement('radius-val').textContent = `${radiusVal.toFixed(2)} R⊕`;

  requireElement<HTMLInputElement>('gravity-slider').value = state.gravityMultiplier.toFixed(2);
  requireElement('gravity-val').textContent = `${state.gravityMultiplier.toFixed(2)}× G`;

  const btnEditEarth = requireElement<HTMLButtonElement>('btn-edit-earth');
  const btnEditTwin = requireElement<HTMLButtonElement>('btn-edit-twin');
  if (isEarth) {
    btnEditEarth.className = 'py-1 px-2 rounded text-[11px] font-medium text-zinc-100 bg-white/[0.1] transition';
    btnEditTwin.className = `py-1 px-2 rounded text-[11px] font-medium transition ${
      state.twinActive
        ? 'text-zinc-400 hover:text-zinc-200'
        : 'text-zinc-600 opacity-50 cursor-not-allowed'
    }`;
  } else {
    btnEditTwin.className = 'py-1 px-2 rounded text-[11px] font-medium text-zinc-100 bg-white/[0.1] transition';
    btnEditEarth.className = 'py-1 px-2 rounded text-[11px] font-medium text-zinc-400 hover:text-zinc-200 transition';
  }
  btnEditTwin.disabled = !state.twinActive;
}

export function syncModeControls(state: SimulationState): void {
  const btnSolo = requireElement('btn-mode-solo');
  const btnTwin = requireElement('btn-mode-twin');
  const modeBadge = requireElement('mode-badge');
  const distLabel = requireElement('dist-label');

  if (state.twinActive) {
    btnTwin.className = 'py-1 px-2 rounded text-[11px] font-medium text-zinc-100 bg-white/[0.1] transition';
    btnSolo.className = 'py-1 px-2 rounded text-[11px] font-medium text-zinc-400 hover:text-zinc-200 transition';
    modeBadge.textContent = 'Planeta Doble';
    distLabel.textContent = 'Distancia Tierra Extra';
  } else {
    btnSolo.className = 'py-1 px-2 rounded text-[11px] font-medium text-zinc-100 bg-white/[0.1] transition';
    btnTwin.className = 'py-1 px-2 rounded text-[11px] font-medium text-zinc-400 hover:text-zinc-200 transition';
    modeBadge.textContent = 'Tierra Solitaria';
    distLabel.textContent = 'Distancia de la Luna';
    state.editTarget = EditTarget.Earth;
  }

  syncCompanionDistanceUI(state.initialDistanceDL);
  syncPhysicsSliders(state);
}

export function syncCompanionDistanceUI(distanceDL: number): void {
  requireElement<HTMLInputElement>('dist-slider').value = distanceDL.toFixed(2);
  requireElement('dist-val').textContent = `${distanceDL.toFixed(2)}× DL`;
  requireElement('dist-km-val').textContent =
    `${Math.round(distanceDL * PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM).toLocaleString('es')} km`;
}

export function syncSunDistanceUI(au: number): void {
  requireElement<HTMLInputElement>('sun-dist-slider').value = au.toFixed(2);
  requireElement('sun-dist-val').textContent = `${au.toFixed(2)} UA`;
}

export function syncCameraButtons(mode: CameraMode): void {
  document.querySelectorAll<HTMLButtonElement>('.cam-btn').forEach((btn) => {
    const isActive = btn.dataset.cam === mode;
    btn.className = isActive
      ? 'cam-btn px-2 py-1 rounded-md text-[11px] font-medium text-zinc-100 bg-white/[0.09] border border-[#67b7ff]/40 transition flex items-center gap-1.5'
      : 'cam-btn px-2 py-1 rounded-md text-[11px] font-medium text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.05] border border-transparent transition flex items-center gap-1.5';
    const icon = btn.querySelector('svg');
    if (icon) {
      icon.classList.toggle('text-[#67b7ff]', isActive);
    }
  });
}

export function syncClimateButtons(scenario: ClimateScenario): void {
  requireElement('climate-event-badge').textContent = CLIMATE_SCENARIOS[scenario].label;
  document.querySelectorAll<HTMLButtonElement>('.event-btn').forEach((btn) => {
    btn.className =
      btn.dataset.event === scenario
        ? 'event-btn py-1.5 px-2 rounded-md text-[11px] font-medium bg-white/[0.09] text-zinc-100 border border-[#67b7ff]/40 transition'
        : 'event-btn py-1.5 px-2 rounded-md text-[11px] font-medium bg-white/[0.03] hover:bg-white/[0.08] text-zinc-400 border border-white/[0.06] transition';
  });
}

export function syncPlayPauseButton(paused: boolean): void {
  requireElement('btn-play-pause').innerHTML = paused ? PLAY_ICON_SVG : PAUSE_ICON_SVG;
}

export function syncLabelsButton(showLabels: boolean): void {
  const btn = requireElement('btn-toggle-labels');
  btn.className = showLabels
    ? 'px-2 py-1 rounded-md text-[10px] font-medium tracking-wider uppercase text-zinc-100 bg-white/[0.08] hover:bg-white/[0.12] transition flex items-center gap-1.5'
    : 'px-2 py-1 rounded-md text-[10px] font-medium tracking-wider uppercase text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.06] transition flex items-center gap-1.5';
  const icon = btn.querySelector('svg');
  if (icon) {
    icon.classList.toggle('text-[#67b7ff]', showLabels);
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
    ? 'px-2 py-1 rounded-md text-zinc-200 bg-white/[0.08] hover:bg-white/[0.12] transition'
    : 'px-2 py-1 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.06] transition';
}

export function bindControls(actions: ControlActions): void {
  let leftVisibleDesktop = true;
  let rightVisibleDesktop = true;

  const leftPanel = requireElement('left-panel');
  const rightPanel = requireElement('right-panel');
  const toggleLeftBtn = requireElement('btn-toggle-left');
  const toggleRightBtn = requireElement('btn-toggle-right');
  const toggleHudBtn = requireElement('btn-toggle-hud');

  const syncHudToggleVisual = (): void => {
    const anyVisible = leftVisibleDesktop || rightVisibleDesktop;
    toggleHudBtn.classList.toggle('text-zinc-100', anyVisible);
    toggleHudBtn.classList.toggle('text-[#67b7ff]', !anyVisible);
  };

  toggleLeftBtn.addEventListener('click', () => {
    leftVisibleDesktop = !leftVisibleDesktop;
    setDesktopPanelVisibility(leftPanel, toggleLeftBtn, leftVisibleDesktop);
    syncHudToggleVisual();
  });

  toggleRightBtn.addEventListener('click', () => {
    rightVisibleDesktop = !rightVisibleDesktop;
    setDesktopPanelVisibility(rightPanel, toggleRightBtn, rightVisibleDesktop);
    syncHudToggleVisual();
  });

  const toggleCleanHud = (): void => {
    const shouldShow = !(leftVisibleDesktop || rightVisibleDesktop);
    leftVisibleDesktop = shouldShow;
    rightVisibleDesktop = shouldShow;
    setDesktopPanelVisibility(leftPanel, toggleLeftBtn, shouldShow);
    setDesktopPanelVisibility(rightPanel, toggleRightBtn, shouldShow);
    syncHudToggleVisual();
  };

  toggleHudBtn.addEventListener('click', toggleCleanHud);

  requireElement('btn-toggle-labels').addEventListener('click', () => {
    actions.onToggleLabels();
  });

  window.addEventListener('keydown', (event) => {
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
    } else if (key === 'l') {
      actions.onToggleLabels();
    } else if (key === 'h') {
      toggleCleanHud();
    } else if (key === 'r') {
      actions.onResetSimulation();
    }
  });

  requireElement('btn-mode-solo').addEventListener('click', () => actions.onSelectMode(false));
  requireElement('btn-mode-twin').addEventListener('click', () => actions.onSelectMode(true));

  requireElement<HTMLInputElement>('dist-slider').addEventListener('input', (event) => {
    const value = parseFloat((event.currentTarget as HTMLInputElement).value);
    actions.onChangeCompanionDistance(value);
  });

  document.querySelectorAll<HTMLButtonElement>('.dist-preset').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = parseFloat(btn.dataset.dist ?? '1.0');
      actions.onChangeCompanionDistance(value);
    });
  });

  requireElement('btn-collision-course').addEventListener('click', () =>
    actions.onLaunchCollisionCourse()
  );

  requireElement('btn-edit-earth').addEventListener('click', () =>
    actions.onSelectEditTarget(EditTarget.Earth)
  );
  requireElement('btn-edit-twin').addEventListener('click', () =>
    actions.onSelectEditTarget(EditTarget.Twin)
  );

  requireElement<HTMLInputElement>('mass-slider').addEventListener('input', (event) => {
    const value = parseFloat((event.currentTarget as HTMLInputElement).value);
    actions.onChangeBodyMass(value);
  });

  requireElement<HTMLInputElement>('radius-slider').addEventListener('input', (event) => {
    const value = parseFloat((event.currentTarget as HTMLInputElement).value);
    actions.onChangeBodyRadius(value);
  });

  requireElement<HTMLInputElement>('gravity-slider').addEventListener('input', (event) => {
    const value = parseFloat((event.currentTarget as HTMLInputElement).value);
    actions.onChangeGravity(value);
  });

  document.querySelectorAll<HTMLButtonElement>('.body-preset').forEach((btn) => {
    btn.addEventListener('click', () => {
      const presetId = btn.dataset.bodyPreset as BodyPresetId | undefined;
      if (presetId) {
        actions.onApplyBodyPreset(presetId);
      }
    });
  });

  requireElement('btn-reset-phys').addEventListener('click', () => actions.onResetPhysics());

  requireElement<HTMLInputElement>('sun-dist-slider').addEventListener('input', (event) => {
    const au = parseFloat((event.currentTarget as HTMLInputElement).value);
    actions.onChangeSunDistance(au);
  });

  document.querySelectorAll<HTMLButtonElement>('.au-preset').forEach((btn) => {
    btn.addEventListener('click', () => {
      const au = parseFloat(btn.dataset.au ?? '1.0');
      actions.onChangeSunDistance(au);
    });
  });

  requireElement('btn-eject-solar').addEventListener('click', () =>
    actions.onEjectSolarOrbit()
  );

  document.querySelectorAll<HTMLButtonElement>('.event-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const scenario = btn.dataset.event as ClimateScenario | undefined;
      if (scenario) {
        actions.onSelectClimateScenario(scenario);
      }
    });
  });

  document.querySelectorAll<HTMLButtonElement>('.cam-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.cam as CameraMode | undefined;
      if (mode) {
        actions.onSelectCameraMode(mode);
      }
    });
  });

  requireElement('btn-play-pause').addEventListener('click', () =>
    actions.onTogglePlayPause()
  );

  requireElement<HTMLSelectElement>('time-scale-select').addEventListener(
    'change',
    (event) => {
      const scale = (event.currentTarget as HTMLSelectElement).value as TimeScale;
      actions.onChangeTimeScale(scale);
    }
  );

  requireElement<HTMLInputElement>('speed-slider').addEventListener('input', (event) => {
    const speed = parseFloat((event.currentTarget as HTMLInputElement).value);
    requireElement('speed-val').textContent = `${speed.toFixed(1)}×`;
    actions.onChangeSpeed(speed);
  });

  requireElement('btn-jump-decade').addEventListener('click', () =>
    actions.onJumpDecade()
  );

  requireElement('btn-reset').addEventListener('click', () =>
    actions.onResetSimulation()
  );

  document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab as TelemetryTab | undefined;
      if (!tab) {
        return;
      }
      Object.values(TelemetryTab).forEach((name) => {
        requireElement(`tab-${name}`).classList.toggle('hidden', name !== tab);
      });
      document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((tabBtn) => {
        tabBtn.className =
          tabBtn.dataset.tab === tab
            ? 'tab-btn py-2.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-100 border-b-2 border-[#67b7ff] transition'
            : 'tab-btn py-2.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500 hover:text-zinc-300 border-b-2 border-transparent transition';
      });
      actions.onSelectTelemetryTab(tab);
    });
  });

  requireElement('mobile-toggle-left').addEventListener('click', () => {
    leftPanel.classList.toggle('hidden');
    leftPanel.classList.toggle('flex');
    rightPanel.classList.add('hidden');
    rightPanel.classList.remove('flex');
  });

  requireElement('mobile-toggle-right').addEventListener('click', () => {
    rightPanel.classList.toggle('hidden');
    rightPanel.classList.toggle('flex');
    leftPanel.classList.add('hidden');
    leftPanel.classList.remove('flex');
  });

  requireElement('close-left-mobile').addEventListener('click', () => {
    leftPanel.classList.add('hidden');
    leftPanel.classList.remove('flex');
  });

  requireElement('close-right-mobile').addEventListener('click', () => {
    rightPanel.classList.add('hidden');
    rightPanel.classList.remove('flex');
  });
}

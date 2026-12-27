import {
  ALPHA_CEN_A_BODY_NAME,
  ALPHA_CEN_B_BODY_NAME,
  PROXIMA_BODY_NAME,
  SOLAR_PLANETS,
  SUN_BODY_NAME
} from '../../config/catalogs';
import { TimeScale } from '../../config/enums';
import {
  setNativeStatusBarVisible,
  triggerHapticLight
} from '../../platform/androidBridge';
import type { ControlActions } from '../controlsBinder';
import { requireElement } from '../dom';

export type MobileSheetId = 'none' | 'explore' | 'lab' | 'bodies' | 'data';

export interface MobileNavController {
  openSheet: (sheet: Exclude<MobileSheetId, 'none'>) => void;
  closeSheets: () => void;
  isAnySheetOpen: () => boolean;
  syncLeftTab: (tab: 'explore' | 'lab') => void;
  ensureChromeVisible: () => void;
}

const MOBILE_SPEED_PRESETS = [0.5, 1.0, 2.0, 5.0] as const;
const SWIPE_CLOSE_THRESHOLD_PX = 52;

function isMobileViewport(): boolean {
  return window.innerWidth < 1024;
}

function setNavItemActive(
  btn: HTMLElement,
  active: boolean,
  activeAccentClass: string
): void {
  btn.className = active
    ? `mobile-nav-item relative py-1.5 rounded-xl text-[10px] font-semibold text-slate-100 flex flex-col items-center justify-center gap-0.5 border ${activeAccentClass} transition`
    : 'mobile-nav-item relative py-1.5 rounded-xl text-[10px] font-medium text-slate-300 hover:text-white flex flex-col items-center justify-center gap-0.5 border border-transparent transition';
}

function bindSwipeDownToClose(
  handle: HTMLElement,
  onClose: () => void,
  signal: AbortSignal
): void {
  let startY = 0;
  let tracking = false;

  handle.addEventListener(
    'touchstart',
    (event) => {
      if (event.touches.length !== 1) {
        tracking = false;
        return;
      }
      tracking = true;
      startY = event.touches[0].clientY;
    },
    { passive: true, signal }
  );

  handle.addEventListener(
    'touchend',
    (event) => {
      if (!tracking) {
        return;
      }
      tracking = false;
      const endY = event.changedTouches[0]?.clientY ?? startY;
      if (endY - startY >= SWIPE_CLOSE_THRESHOLD_PX) {
        onClose();
      }
    },
    { passive: true, signal }
  );
}

function renderMobileBodiesGrid(
  actions: ControlActions,
  closeSheets: () => void,
  signal: AbortSignal
): void {
  const grid = requireElement('mobile-bodies-grid');
  grid.innerHTML = '';

  const entries: Array<{
    target: string;
    selectValue: string | null;
    label: string;
    idleClass: string;
  }> = [
    {
      target: SUN_BODY_NAME,
      selectValue: SUN_BODY_NAME,
      label: SUN_BODY_NAME,
      idleClass:
        'py-2 px-1.5 rounded-xl text-[10px] font-mono-tech text-amber-100 bg-amber-300/[0.08] active:bg-amber-400/20 border border-amber-300/25 transition'
    },
    {
      target: '__earth__',
      selectValue: null,
      label: 'Tierra',
      idleClass:
        'py-2 px-1.5 rounded-xl text-[10px] font-mono-tech text-[#bae6fd] bg-[#5eb8ff]/15 active:bg-[#5eb8ff]/25 border border-[#5eb8ff]/40 transition'
    }
  ];

  for (const planet of SOLAR_PLANETS) {
    entries.push({
      target: planet.name,
      selectValue: planet.name,
      label: planet.name,
      idleClass:
        'py-2 px-1.5 rounded-xl text-[10px] font-mono-tech text-slate-200 bg-blue-300/[0.07] active:bg-blue-300/20 border border-blue-200/15 transition'
    });
  }

  entries.push(
    {
      target: ALPHA_CEN_A_BODY_NAME,
      selectValue: ALPHA_CEN_A_BODY_NAME,
      label: 'Alfa Cen A',
      idleClass:
        'py-2 px-1.5 rounded-xl text-[10px] font-mono-tech text-amber-100 bg-amber-300/[0.08] active:bg-amber-300/20 border border-amber-200/25 transition'
    },
    {
      target: ALPHA_CEN_B_BODY_NAME,
      selectValue: ALPHA_CEN_B_BODY_NAME,
      label: 'Alfa Cen B',
      idleClass:
        'py-2 px-1.5 rounded-xl text-[10px] font-mono-tech text-orange-100 bg-amber-500/[0.08] active:bg-amber-500/20 border border-amber-400/25 transition'
    },
    {
      target: PROXIMA_BODY_NAME,
      selectValue: PROXIMA_BODY_NAME,
      label: 'Próxima',
      idleClass:
        'py-2 px-1.5 rounded-xl text-[10px] font-mono-tech text-orange-200 bg-orange-500/12 active:bg-orange-500/22 border border-orange-400/35 transition'
    }
  );

  for (const entry of entries) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.mobileBody = entry.target;
    btn.className = entry.idleClass;
    btn.textContent = entry.label;
    btn.addEventListener(
      'click',
      () => {
        actions.planetInspector.select(entry.selectValue);
        closeSheets();
      },
      { signal }
    );
    grid.appendChild(btn);
  }
}

export function bindMobileNavigation(
  actions: ControlActions,
  setLeftTab: (tab: 'explore' | 'lab') => void,
  signal: AbortSignal
): MobileNavController {
  const leftPanel = requireElement('left-panel');
  const rightPanel = requireElement('right-panel');
  const bodiesSheet = requireElement('mobile-bodies-sheet');
  const camRail = requireElement('mobile-cam-rail');
  const backdrop = requireElement('mobile-sheet-backdrop');
  const bottomChrome = requireElement('mobile-bottom-chrome');
  const navExplore = requireElement('mobile-nav-explore');
  const navLab = requireElement('mobile-nav-lab');
  const navBodies = requireElement('mobile-nav-bodies');
  const navData = requireElement('mobile-nav-data');
  const hudBtn = requireElement('mobile-btn-hud');

  let activeSheet: MobileSheetId = 'none';
  let chromeHidden = false;

  const setSheetVisible = (sheetEl: HTMLElement, visible: boolean): void => {
    sheetEl.classList.toggle('hidden', !visible);
    sheetEl.classList.toggle('flex', visible);
    if (visible) {
      sheetEl.classList.remove('mobile-sheet-enter');
      void sheetEl.offsetWidth;
      sheetEl.classList.add('mobile-sheet-enter');
    } else {
      sheetEl.classList.remove('mobile-sheet-enter');
    }
  };

  const syncNavActive = (): void => {
    setNavItemActive(
      navExplore,
      activeSheet === 'explore',
      'bg-[#f4b860]/15 border-[#f4b860]/45'
    );
    setNavItemActive(
      navLab,
      activeSheet === 'lab',
      'bg-[#5eb8ff]/15 border-[#5eb8ff]/45'
    );
    setNavItemActive(
      navBodies,
      activeSheet === 'bodies',
      'bg-amber-300/15 border-amber-300/45'
    );
    setNavItemActive(
      navData,
      activeSheet === 'data',
      'bg-emerald-400/15 border-emerald-400/45'
    );
  };

  const syncBackdrop = (): void => {
    const isOpen = activeSheet !== 'none';
    backdrop.classList.toggle('hidden', !isOpen);
    document.body.classList.toggle('mobile-sheet-open', isOpen);
  };

  const closeSheets = (): void => {
    if (!isMobileViewport() && activeSheet === 'none') {
      return;
    }
    activeSheet = 'none';
    setSheetVisible(leftPanel, false);
    setSheetVisible(rightPanel, false);
    setSheetVisible(bodiesSheet, false);
    syncBackdrop();
    syncNavActive();
  };

  const setChromeHidden = (hidden: boolean): void => {
    chromeHidden = hidden;
    bottomChrome.classList.toggle('hidden', hidden);
    bottomChrome.classList.toggle('flex', !hidden);
    camRail.classList.toggle('hidden', hidden);
    camRail.classList.toggle('flex', !hidden);
    hudBtn.classList.toggle('text-[#5eb8ff]', hidden);
    hudBtn.classList.toggle('text-slate-200', !hidden);
    setNativeStatusBarVisible(!hidden);
  };

  const openSheet = (sheet: Exclude<MobileSheetId, 'none'>): void => {
    if (!isMobileViewport()) {
      return;
    }
    if (chromeHidden) {
      setChromeHidden(false);
    }
    if (activeSheet === sheet) {
      closeSheets();
      return;
    }
    activeSheet = sheet;
    setSheetVisible(leftPanel, sheet === 'explore' || sheet === 'lab');
    setSheetVisible(bodiesSheet, sheet === 'bodies');
    setSheetVisible(rightPanel, sheet === 'data');
    if (sheet === 'explore') {
      setLeftTab('explore');
    } else if (sheet === 'lab') {
      setLeftTab('lab');
    } else if (sheet === 'data') {
      actions.viewport.refreshTelemetry();
    }
    syncBackdrop();
    syncNavActive();
  };

  const syncLeftTab = (tab: 'explore' | 'lab'): void => {
    if (activeSheet === 'explore' || activeSheet === 'lab') {
      activeSheet = tab;
      syncNavActive();
    }
  };

  renderMobileBodiesGrid(actions, closeSheets, signal);
  backdrop.addEventListener('click', closeSheets, { signal });

  navExplore.addEventListener(
    'click',
    () => {
      triggerHapticLight();
      openSheet('explore');
    },
    { signal }
  );
  navLab.addEventListener(
    'click',
    () => {
      triggerHapticLight();
      openSheet('lab');
    },
    { signal }
  );
  navBodies.addEventListener(
    'click',
    () => {
      triggerHapticLight();
      openSheet('bodies');
    },
    { signal }
  );
  navData.addEventListener(
    'click',
    () => {
      triggerHapticLight();
      openSheet('data');
    },
    { signal }
  );

  requireElement('close-left-mobile').addEventListener('click', closeSheets, { signal });
  requireElement('close-right-mobile').addEventListener('click', closeSheets, { signal });
  requireElement('close-right-landscape').addEventListener('click', closeSheets, { signal });
  requireElement('close-pi-landscape').addEventListener('click', closeSheets, { signal });
  requireElement('close-bodies-mobile').addEventListener('click', closeSheets, { signal });

  bindSwipeDownToClose(requireElement('left-sheet-handle'), closeSheets, signal);
  bindSwipeDownToClose(requireElement('right-sheet-handle'), closeSheets, signal);
  bindSwipeDownToClose(requireElement('bodies-sheet-handle'), closeSheets, signal);

  requireElement('mobile-btn-play-pause').addEventListener(
    'click',
    () => {
      triggerHapticLight();
      actions.viewport.togglePlayPause();
    },
    { signal }
  );

  requireElement<HTMLSelectElement>('mobile-time-scale-select').addEventListener(
    'change',
    (event) => {
      const scale = (event.currentTarget as HTMLSelectElement).value as TimeScale;
      requireElement<HTMLSelectElement>('time-scale-select').value = scale;
      actions.viewport.changeTimeScale(scale);
    },
    { signal }
  );

  const speedCycleBtn = requireElement('mobile-btn-speed-cycle');
  speedCycleBtn.addEventListener(
    'click',
    () => {
      triggerHapticLight();
      const slider = requireElement<HTMLInputElement>('speed-slider');
      const current = parseFloat(slider.value);
      const next =
        MOBILE_SPEED_PRESETS.find((preset) => preset > current + 0.05) ??
        MOBILE_SPEED_PRESETS[0];
      slider.value = next.toFixed(1);
      requireElement('speed-val').textContent = `${next.toFixed(1)}×`;
      speedCycleBtn.textContent = `${next.toFixed(1)}×`;
      actions.viewport.changeSpeed(next);
    },
    { signal }
  );

  requireElement('mobile-btn-jump-decade').addEventListener(
    'click',
    () => {
      triggerHapticLight();
      actions.viewport.jumpDecade();
    },
    { signal }
  );

  requireElement('mobile-btn-reset').addEventListener(
    'click',
    () => {
      actions.viewport.resetSimulation();
      closeSheets();
    },
    { signal }
  );

  camRail.querySelectorAll<HTMLButtonElement>('.cam-btn').forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        triggerHapticLight();
      },
      { signal }
    );
  });

  requireElement('mobile-btn-lock-sun').addEventListener(
    'click',
    () => {
      triggerHapticLight();
      actions.viewport.toggleSunLock();
    },
    { signal }
  );

  requireElement('mobile-btn-labels').addEventListener(
    'click',
    () => actions.viewport.toggleLabels(),
    { signal }
  );

  requireElement('mobile-btn-orbits').addEventListener(
    'click',
    () => actions.viewport.toggleOrbitLines(),
    { signal }
  );

  requireElement('mobile-btn-bloom').addEventListener(
    'click',
    () => actions.viewport.toggleBloom(),
    { signal }
  );

  requireElement('mobile-focus-name').addEventListener(
    'click',
    () => openSheet('data'),
    { signal }
  );

  requireElement('mobile-focus-back').addEventListener(
    'click',
    () => {
      actions.planetInspector.select(null);
      closeSheets();
    },
    { signal }
  );

  hudBtn.addEventListener(
    'click',
    () => {
      if (!chromeHidden) {
        closeSheets();
      }
      setChromeHidden(!chromeHidden);
    },
    { signal }
  );

  return {
    openSheet,
    closeSheets,
    isAnySheetOpen: () => activeSheet !== 'none',
    syncLeftTab,
    ensureChromeVisible: () => {
      if (chromeHidden) {
        setChromeHidden(false);
      }
    }
  };
}

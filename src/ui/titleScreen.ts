import { requestMobileAppQuit, triggerHapticLight } from '../platform/androidBridge';
import { requireElement } from './dom';

type TitleScreenPhase = 'intro' | 'menu' | 'closing' | 'closed';

const INTRO_DURATION_MS = 2100;
const INTRO_FADE_MS = 360;
const SCREEN_FADE_MS = 340;

export interface TitleScreenOptions {
  onStart: () => void;
  onStartBegin?: () => void;
  onUiSound?: () => void;
}

export interface TitleScreenHandle {
  isOpen: () => boolean;
  isIntro: () => boolean;
  skipIntro: () => void;
  dispose: () => void;
}

export function createTitleScreen(
  options: TitleScreenOptions
): TitleScreenHandle {
  const root = requireElement('title-screen');
  const introSplash = requireElement('intro-splash');
  const titleMenu = requireElement('title-menu');
  const titleFooter = requireElement('title-footer');
  const startBtn = requireElement<HTMLButtonElement>('btn-title-start');
  const exitBtn = requireElement<HTMLButtonElement>('btn-title-exit');
  const exitHint = requireElement('title-exit-hint');

  const controller = new AbortController();
  const { signal } = controller;

  let phase: TitleScreenPhase = 'intro';
  let introTimer = 0;
  let introFadeTimer = 0;
  let closeTimer = 0;

  const revealMenu = (): void => {
    if (phase !== 'intro') {
      return;
    }
    window.clearTimeout(introTimer);
    introTimer = 0;
    phase = 'menu';

    introSplash.classList.add('intro-leaving');
    introFadeTimer = window.setTimeout(() => {
      introSplash.classList.add('hidden');
      titleMenu.classList.remove('hidden');
      titleMenu.classList.add('flex');
      titleFooter.classList.remove('hidden');
      titleFooter.classList.add('flex');

      requestAnimationFrame(() => {
        titleMenu.classList.remove('opacity-0');
        titleFooter.classList.remove('opacity-0');
        startBtn.focus();
      });
    }, INTRO_FADE_MS);
  };

  const skipIntro = (): void => {
    if (phase !== 'intro') {
      return;
    }
    triggerHapticLight();
    revealMenu();
  };

  const handleStart = (): void => {
    if (phase !== 'menu') {
      return;
    }
    triggerHapticLight();
    options.onUiSound?.();
    options.onStartBegin?.();
    phase = 'closing';
    root.classList.add('title-screen-leaving');
    document.body.classList.remove('title-screen-active');

    closeTimer = window.setTimeout(() => {
      phase = 'closed';
      root.classList.add('hidden');
      options.onStart();
    }, SCREEN_FADE_MS);
  };

  const handleExit = (): void => {
    if (phase !== 'menu') {
      return;
    }
    triggerHapticLight();
    options.onUiSound?.();
    if (!requestMobileAppQuit()) {
      exitHint.textContent = 'En el navegador puedes cerrar esta pestaña.';
      exitHint.classList.remove('hidden');
    }
  };

  introSplash.addEventListener('click', skipIntro, { signal });
  root.addEventListener(
    'click',
    () => {
      if (phase === 'intro') {
        skipIntro();
      }
    },
    { signal }
  );

  startBtn.addEventListener('click', handleStart, { signal });
  exitBtn.addEventListener('click', handleExit, { signal });

  window.addEventListener(
    'keydown',
    (event) => {
      if (document.body.classList.contains('exit-modal-open')) {
        return;
      }
      if (phase === 'intro') {
        if (
          event.key === 'Enter' ||
          event.code === 'Space' ||
          event.key === 'Escape'
        ) {
          event.preventDefault();
          skipIntro();
        }
        return;
      }

      if (phase !== 'menu') {
        return;
      }

      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (document.activeElement === startBtn) {
          exitBtn.focus();
        } else {
          startBtn.focus();
        }
      } else if (event.key === 'Enter' || event.code === 'Space') {
        const active = document.activeElement;
        if (active !== startBtn && active !== exitBtn) {
          event.preventDefault();
          handleStart();
        }
      }
    },
    { signal }
  );

  introTimer = window.setTimeout(revealMenu, INTRO_DURATION_MS);

  return {
    isOpen: () => phase !== 'closed',
    isIntro: () => phase === 'intro',
    skipIntro,
    dispose: () => {
      window.clearTimeout(introTimer);
      window.clearTimeout(introFadeTimer);
      window.clearTimeout(closeTimer);
      controller.abort();
    }
  };
}

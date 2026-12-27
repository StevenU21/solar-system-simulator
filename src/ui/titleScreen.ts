import { requireElement } from './dom';

interface DesktopBridge {
  readonly isDesktop: true;
  readonly platform: string;
  readonly quit?: () => void;
}

type WindowWithDesktopBridge = Window & {
  desktopEnv?: DesktopBridge;
};

type TitleScreenPhase = 'intro' | 'menu' | 'closing' | 'closed';

const INTRO_DURATION_MS = 2100;
const INTRO_FADE_MS = 360;
const SCREEN_FADE_MS = 480;

export interface TitleScreenOptions {
  onStart: () => void;
}

export interface TitleScreenHandle {
  isOpen: () => boolean;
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

  const handleStart = (): void => {
    if (phase !== 'menu') {
      return;
    }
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
    const desktopBridge = (window as WindowWithDesktopBridge).desktopEnv;
    if (desktopBridge && typeof desktopBridge.quit === 'function') {
      desktopBridge.quit();
      return;
    }
    window.close();
    exitHint.textContent = 'En el navegador puedes cerrar esta pestaña.';
    exitHint.classList.remove('hidden');
  };

  introSplash.addEventListener('click', revealMenu, { signal });
  root.addEventListener(
    'click',
    () => {
      if (phase === 'intro') {
        revealMenu();
      }
    },
    { signal }
  );

  startBtn.addEventListener('click', handleStart, { signal });
  exitBtn.addEventListener('click', handleExit, { signal });

  window.addEventListener(
    'keydown',
    (event) => {
      if (phase === 'intro') {
        if (
          event.key === 'Enter' ||
          event.code === 'Space' ||
          event.key === 'Escape'
        ) {
          event.preventDefault();
          revealMenu();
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
    dispose: () => {
      window.clearTimeout(introTimer);
      window.clearTimeout(introFadeTimer);
      window.clearTimeout(closeTimer);
      controller.abort();
    }
  };
}

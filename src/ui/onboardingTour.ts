import { triggerHapticLight } from '../platform/androidBridge';
import { requireElement } from './dom';

const TOUR_STORAGE_KEY = 'sistema_tierra_tour_v1';
const CARD_MARGIN_PX = 12;
const SPOTLIGHT_PAD_PX = 6;
const CARD_GAP_PX = 14;

type TourPlacement = 'center' | 'top' | 'left' | 'right';

interface TourStep {
  readonly targetId: string | null;
  readonly placement: TourPlacement;
  readonly title: string;
  readonly body: string;
}

export interface OnboardingTourOptions {
  beforeStart: () => void;
  autoStart?: boolean;
  onUiSound?: () => void;
}

export interface OnboardingTourHandle {
  start: () => void;
  startIfFirstVisit: () => void;
  close: () => void;
  isOpen: () => boolean;
  dispose: () => void;
}

function getTourSteps(isMobile: boolean): readonly TourStep[] {
  if (isMobile) {
    return [
      {
        targetId: null,
        placement: 'center',
        title: 'Explora el espacio en 3D',
        body: 'Arrastra con un dedo para girar, pellizca para hacer zoom y toca directamente cualquier planeta, el Sol o Alfa Centauri para enfocarlo.'
      },
      {
        targetId: 'mobile-time-bar',
        placement: 'top',
        title: 'Acelera el tiempo',
        body: 'Los climas y estrellas cambian en años o siglos. Usa Años/s, Décadas/s o pulsa +10a para ver cómo evolucionan.'
      },
      {
        targetId: 'mobile-cam-rail',
        placement: 'left',
        title: 'Cambia de cámara al instante',
        body: 'Salta entre la Tierra, el sistema interior (Int.), todo el sistema (Sist.) o fija la vista mirando al Sol con un toque.'
      },
      {
        targetId: 'mobile-nav-bar',
        placement: 'top',
        title: 'Explora, altera y viaja',
        body: 'Explorar trae 15 escenarios guiados, Lab te deja cambiar variables, Astros te lleva hasta Próxima y Alfa Centauri y Datos muestra toda la telemetría.'
      }
    ];
  }

  return [
    {
      targetId: null,
      placement: 'center',
      title: 'Explora el espacio en 3D',
      body: 'Arrastra para rotar, usa la rueda para acercar y haz clic sobre cualquier planeta, el Sol o Alfa Centauri para inspeccionarlo.'
    },
    {
      targetId: 'desktop-time-controls',
      placement: 'top',
      title: 'Acelera el tiempo',
      body: 'Cambia a Años/s o Décadas/s, ajusta la velocidad o pulsa +10a para observar cambios climáticos y fases estelares.'
    },
    {
      targetId: 'desktop-cam-controls',
      placement: 'top',
      title: 'Cambia de cámara (1, 2, 3, F)',
      body: 'Alterna entre Tierra, Interior y Sistema completo, o fija la cámara mirando al Sol desde la Tierra.'
    },
    {
      targetId: 'left-panel',
      placement: 'right',
      title: 'Explorar y Laboratorio',
      body: 'Lanza 15 experimentos guiados en Explorar o modifica masa, atmósfera, órbitas y eventos libremente desde Laboratorio.'
    }
  ];
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function hasCompletedTour(): boolean {
  try {
    return window.localStorage.getItem(TOUR_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function markTourCompleted(): void {
  try {
    window.localStorage.setItem(TOUR_STORAGE_KEY, '1');
  } catch {
    void 0;
  }
}

export function createOnboardingTour(
  options: OnboardingTourOptions
): OnboardingTourHandle {
  const root = requireElement('onboarding-tour');
  const backdrop = requireElement('tour-backdrop');
  const spotlight = requireElement('tour-spotlight');
  const card = requireElement('tour-card');
  const badge = requireElement('tour-step-badge');
  const titleEl = requireElement('tour-title');
  const bodyEl = requireElement('tour-body');
  const dotsContainer = requireElement('tour-dots');
  const prevBtn = requireElement<HTMLButtonElement>('tour-prev');
  const nextBtn = requireElement<HTMLButtonElement>('tour-next');
  const skipBtn = requireElement<HTMLButtonElement>('tour-skip');
  const replayBtn = requireElement<HTMLButtonElement>('btn-replay-tour');

  const controller = new AbortController();
  const { signal } = controller;

  let active = false;
  let stepIndex = 0;
  let autoStartTimer = 0;

  const isMobileViewport = (): boolean => window.innerWidth < 1024;

  const positionCard = (rect: DOMRect | null, placement: TourPlacement): void => {
    const viewW = window.innerWidth;
    const viewH = window.innerHeight;
    const cardRect = card.getBoundingClientRect();
    const cardW = cardRect.width || Math.min(320, viewW - 24);
    const cardH = cardRect.height || 148;

    let left = (viewW - cardW) * 0.5;
    let top = (viewH - cardH) * 0.5;

    if (rect && placement === 'top') {
      left = rect.left + rect.width * 0.5 - cardW * 0.5;
      top = rect.top - SPOTLIGHT_PAD_PX - CARD_GAP_PX - cardH;
    } else if (rect && placement === 'left') {
      left = rect.left - SPOTLIGHT_PAD_PX - CARD_GAP_PX - cardW;
      top = rect.top + rect.height * 0.5 - cardH * 0.5;
    } else if (rect && placement === 'right') {
      left = rect.right + SPOTLIGHT_PAD_PX + CARD_GAP_PX;
      top = Math.min(rect.top + 36, viewH - cardH - CARD_MARGIN_PX);
    }

    card.style.left = `${Math.round(clamp(left, CARD_MARGIN_PX, Math.max(CARD_MARGIN_PX, viewW - cardW - CARD_MARGIN_PX)))}px`;
    card.style.top = `${Math.round(clamp(top, CARD_MARGIN_PX, Math.max(CARD_MARGIN_PX, viewH - cardH - CARD_MARGIN_PX)))}px`;
  };

  const renderDots = (total: number): void => {
    dotsContainer.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('span');
      dot.className =
        i === stepIndex
          ? 'w-4 h-1.5 rounded-full bg-[#5eb8ff] transition-all'
          : 'w-1.5 h-1.5 rounded-full bg-blue-200/25 transition-all';
      dotsContainer.appendChild(dot);
    }
  };

  const renderStep = (): void => {
    if (!active) {
      return;
    }
    const steps = getTourSteps(isMobileViewport());
    if (stepIndex >= steps.length) {
      stepIndex = steps.length - 1;
    }
    const step = steps[stepIndex];
    const isLast = stepIndex === steps.length - 1;

    badge.textContent = `${stepIndex + 1} / ${steps.length}`;
    titleEl.textContent = step.title;
    bodyEl.textContent = step.body;
    prevBtn.classList.toggle('hidden', stepIndex === 0);
    nextBtn.textContent = isLast ? '¡Empezar!' : 'Siguiente →';
    renderDots(steps.length);

    let targetRect: DOMRect | null = null;
    if (step.targetId) {
      const targetEl = document.getElementById(step.targetId);
      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          targetRect = rect;
        }
      }
    }

    if (targetRect) {
      backdrop.className = 'fixed inset-0 bg-transparent';
      spotlight.classList.remove('hidden');
      spotlight.style.left = `${Math.round(targetRect.left - SPOTLIGHT_PAD_PX)}px`;
      spotlight.style.top = `${Math.round(targetRect.top - SPOTLIGHT_PAD_PX)}px`;
      spotlight.style.width = `${Math.round(targetRect.width + SPOTLIGHT_PAD_PX * 2)}px`;
      spotlight.style.height = `${Math.round(targetRect.height + SPOTLIGHT_PAD_PX * 2)}px`;
    } else {
      spotlight.classList.add('hidden');
      backdrop.className = 'fixed inset-0 bg-[#040814]/72';
    }

    positionCard(targetRect, step.placement);
  };

  const close = (): void => {
    if (!active) {
      return;
    }
    active = false;
    root.classList.add('hidden');
    spotlight.classList.add('hidden');
    markTourCompleted();
  };

  const start = (): void => {
    options.beforeStart();
    stepIndex = 0;
    active = true;
    root.classList.remove('hidden');
    requestAnimationFrame(renderStep);
  };

  nextBtn.addEventListener(
    'click',
    () => {
      triggerHapticLight();
      options.onUiSound?.();
      const steps = getTourSteps(isMobileViewport());
      if (stepIndex >= steps.length - 1) {
        close();
        return;
      }
      stepIndex++;
      renderStep();
    },
    { signal }
  );

  prevBtn.addEventListener(
    'click',
    () => {
      triggerHapticLight();
      if (stepIndex > 0) {
        options.onUiSound?.();
        stepIndex--;
        renderStep();
      }
    },
    { signal }
  );

  skipBtn.addEventListener(
    'click',
    () => {
      triggerHapticLight();
      close();
    },
    { signal }
  );

  replayBtn.addEventListener(
    'click',
    () => {
      triggerHapticLight();
      start();
    },
    { signal }
  );

  window.addEventListener(
    'keydown',
    (event) => {
      if (active && event.key === 'Escape') {
        event.preventDefault();
        close();
      }
    },
    { signal }
  );

  const handleViewportChange = (): void => {
    if (active) {
      requestAnimationFrame(renderStep);
    }
  };
  window.addEventListener('resize', handleViewportChange, { signal });
  window.addEventListener('orientationchange', handleViewportChange, { signal });

  const startIfFirstVisit = (): void => {
    if (hasCompletedTour() || active) {
      return;
    }
    window.clearTimeout(autoStartTimer);
    autoStartTimer = window.setTimeout(() => {
      start();
    }, 450);
  };

  if (options.autoStart !== false) {
    startIfFirstVisit();
  }

  return {
    start,
    startIfFirstVisit,
    close,
    isOpen: () => active,
    dispose: () => {
      window.clearTimeout(autoStartTimer);
      controller.abort();
    }
  };
}

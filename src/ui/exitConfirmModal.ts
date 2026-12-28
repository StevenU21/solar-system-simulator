import { requestMobileAppQuit, triggerHapticLight } from '../platform/androidBridge';
import { requireElement } from './dom';

export interface ExitConfirmModalOptions {
  onUiSound?: () => void;
}

export interface ExitConfirmModalHandle {
  open: () => void;
  close: () => void;
  isOpen: () => boolean;
  dispose: () => void;
}

export function createExitConfirmModal(
  options: ExitConfirmModalOptions = {}
): ExitConfirmModalHandle {
  const root = requireElement('exit-confirm-modal');
  const backdrop = requireElement('exit-modal-backdrop');
  const noBtn = requireElement<HTMLButtonElement>('btn-exit-no');
  const yesBtn = requireElement<HTMLButtonElement>('btn-exit-yes');
  const hintEl = requireElement('exit-modal-hint');

  const controller = new AbortController();
  const { signal } = controller;

  let isModalOpen = false;

  const open = (): void => {
    if (isModalOpen) {
      return;
    }
    triggerHapticLight();
    options.onUiSound?.();
    isModalOpen = true;
    hintEl.classList.add('hidden');
    hintEl.textContent = '';
    root.classList.remove('hidden');
    root.classList.add('flex');
    document.body.classList.add('exit-modal-open');
    noBtn.focus();
  };

  const close = (): void => {
    if (!isModalOpen) {
      return;
    }
    triggerHapticLight();
    options.onUiSound?.();
    isModalOpen = false;
    root.classList.add('hidden');
    root.classList.remove('flex');
    document.body.classList.remove('exit-modal-open');
  };

  const confirmQuit = (): void => {
    triggerHapticLight();
    options.onUiSound?.();
    if (!requestMobileAppQuit()) {
      hintEl.textContent = 'En el navegador puedes cerrar esta pestaña.';
      hintEl.classList.remove('hidden');
    }
  };

  noBtn.addEventListener('click', close, { signal });
  backdrop.addEventListener('click', close, { signal });
  yesBtn.addEventListener('click', confirmQuit, { signal });

  window.addEventListener(
    'keydown',
    (event) => {
      if (isModalOpen) {
        if (event.key === 'Escape') {
          event.preventDefault();
          close();
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          if (document.activeElement === noBtn) {
            yesBtn.focus();
          } else {
            noBtn.focus();
          }
        }
        return;
      }

      if (event.key === 'Escape' && !event.defaultPrevented && !event.repeat) {
        event.preventDefault();
        open();
      }
    },
    { signal }
  );

  return {
    open,
    close,
    isOpen: () => isModalOpen,
    dispose: () => {
      document.body.classList.remove('exit-modal-open');
      controller.abort();
    }
  };
}

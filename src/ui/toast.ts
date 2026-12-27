import { ToastVariant } from '../config/enums';

const MAX_VISIBLE_TOASTS = 3;

interface ToastTimers {
  fade: number;
  remove: number;
}

const TOAST_CLASSES: Readonly<Record<ToastVariant, string>> = Object.freeze({
  [ToastVariant.Info]: 'border-l-[#5eb8ff]',
  [ToastVariant.Warn]: 'border-l-[#f4b860]',
  [ToastVariant.Danger]: 'border-l-red-400'
});

const dismissTimers = new WeakMap<HTMLElement, ToastTimers>();

function clearToastTimers(toast: HTMLElement): void {
  const timers = dismissTimers.get(toast);
  if (!timers) {
    return;
  }
  window.clearTimeout(timers.fade);
  window.clearTimeout(timers.remove);
  dismissTimers.delete(toast);
}

function scheduleToastDismiss(toast: HTMLElement): void {
  clearToastTimers(toast);
  const fade = window.setTimeout(() => {
    toast.style.transition = 'opacity 0.3s ease';
    toast.style.opacity = '0';
    const remove = window.setTimeout(() => {
      dismissTimers.delete(toast);
      toast.remove();
    }, 320);
    dismissTimers.set(toast, { fade, remove });
  }, 3200);
  dismissTimers.set(toast, { fade, remove: 0 });
}

function buildToastClassName(variant: ToastVariant): string {
  return `toast-enter px-3.5 py-2 rounded-lg bg-[#141f36]/95 border border-blue-200/15 border-l-2 ${TOAST_CLASSES[variant]} text-slate-100 text-[11px] font-medium shadow-2xl backdrop-blur-md text-center`;
}

export function showToast(
  message: string,
  variant: ToastVariant = ToastVariant.Info,
  replaceKey?: string
): void {
  const container = document.getElementById('toast-container');
  if (!container) {
    return;
  }

  if (replaceKey) {
    const existing = Array.from(container.children).find(
      (child): child is HTMLElement =>
        child instanceof HTMLElement && child.dataset.toastKey === replaceKey
    );
    if (existing) {
      existing.className = buildToastClassName(variant);
      existing.textContent = message;
      existing.style.transition = '';
      existing.style.opacity = '1';
      scheduleToastDismiss(existing);
      return;
    }
  }

  while (container.children.length >= MAX_VISIBLE_TOASTS) {
    const oldest = container.firstElementChild;
    if (!(oldest instanceof HTMLElement)) {
      break;
    }
    clearToastTimers(oldest);
    oldest.remove();
  }

  const toast = document.createElement('div');
  toast.className = buildToastClassName(variant);
  toast.textContent = message;
  if (replaceKey) {
    toast.dataset.toastKey = replaceKey;
  }
  container.appendChild(toast);
  scheduleToastDismiss(toast);
}

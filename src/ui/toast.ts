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
  const displayMs = window.innerWidth < 1024 ? 2200 : 3000;
  const fade = window.setTimeout(() => {
    toast.style.transition = 'opacity 0.3s ease';
    toast.style.opacity = '0';
    const remove = window.setTimeout(() => {
      dismissTimers.delete(toast);
      toast.remove();
    }, 320);
    dismissTimers.set(toast, { fade, remove });
  }, displayMs);
  dismissTimers.set(toast, { fade, remove: 0 });
}

function buildToastClassName(variant: ToastVariant): string {
  return `toast-enter px-3 py-1.5 rounded-lg bg-[#141f36]/95 border border-blue-200/15 border-l-2 ${TOAST_CLASSES[variant]} text-slate-100 text-[10px] sm:text-[11px] font-medium shadow-2xl backdrop-blur-md text-center max-w-[320px] sm:max-w-md`;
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

  const maxVisible = window.innerWidth < 1024 ? 1 : MAX_VISIBLE_TOASTS;
  while (container.children.length >= maxVisible) {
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

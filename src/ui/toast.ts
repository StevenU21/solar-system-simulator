import { ToastVariant } from '../config/enums';

const TOAST_CLASSES: Readonly<Record<ToastVariant, string>> = Object.freeze({
  [ToastVariant.Info]: 'border-l-[#67b7ff]',
  [ToastVariant.Warn]: 'border-l-amber-400',
  [ToastVariant.Danger]: 'border-l-red-400'
});

export function showToast(
  message: string,
  variant: ToastVariant = ToastVariant.Info
): void {
  const container = document.getElementById('toast-container');
  if (!container) {
    return;
  }

  const toast = document.createElement('div');
  toast.className = `toast-enter px-3.5 py-2 rounded-md bg-[#0d121b]/95 border border-white/10 border-l-2 ${TOAST_CLASSES[variant]} text-zinc-200 text-[11px] font-medium shadow-2xl backdrop-blur-md text-center`;
  toast.textContent = message;
  container.appendChild(toast);

  window.setTimeout(() => {
    toast.style.transition = 'opacity 0.3s ease';
    toast.style.opacity = '0';
    window.setTimeout(() => toast.remove(), 320);
  }, 3200);
}

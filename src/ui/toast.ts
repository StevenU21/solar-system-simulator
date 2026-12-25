import { ToastVariant } from '../config/enums';

const TOAST_CLASSES: Readonly<Record<ToastVariant, string>> = Object.freeze({
  [ToastVariant.Info]: 'border-l-[#5eb8ff]',
  [ToastVariant.Warn]: 'border-l-[#f4b860]',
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
  toast.className = `toast-enter px-3.5 py-2 rounded-lg bg-[#141f36]/95 border border-blue-200/15 border-l-2 ${TOAST_CLASSES[variant]} text-slate-100 text-[11px] font-medium shadow-2xl backdrop-blur-md text-center`;
  toast.textContent = message;
  container.appendChild(toast);

  window.setTimeout(() => {
    toast.style.transition = 'opacity 0.3s ease';
    toast.style.opacity = '0';
    window.setTimeout(() => toast.remove(), 320);
  }, 3200);
}

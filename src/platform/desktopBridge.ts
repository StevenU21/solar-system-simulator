export interface DesktopBridge {
  readonly isDesktop: true;
  readonly platform: string;
  readonly quit?: () => void;
}

type WindowWithDesktopBridge = Window & {
  desktopEnv?: DesktopBridge;
};

export function requestAppQuit(): boolean {
  const desktopBridge = (window as WindowWithDesktopBridge).desktopEnv;
  if (desktopBridge && typeof desktopBridge.quit === 'function') {
    desktopBridge.quit();
    return true;
  }
  window.close();
  return false;
}

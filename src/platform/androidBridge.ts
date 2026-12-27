import { App } from '@capacitor/app';
import { Capacitor, type PluginListenerHandle } from '@capacitor/core';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { StatusBar, Style } from '@capacitor/status-bar';

export interface AndroidBridgeHandlers {
  onBackButton: () => void;
  onBackground: () => void;
  onForeground: () => void;
}

export function requestMobileAppQuit(): boolean {
  if (Capacitor.isNativePlatform()) {
    void App.exitApp();
    return true;
  }
  window.close();
  return false;
}

export function triggerHapticLight(): void {
  if (!Capacitor.isNativePlatform()) {
    return;
  }
  void Haptics.impact({ style: ImpactStyle.Light }).catch(() => undefined);
}

export function triggerHapticHeavy(): void {
  if (!Capacitor.isNativePlatform()) {
    return;
  }
  void Haptics.impact({ style: ImpactStyle.Heavy }).catch(() => undefined);
}

export function setNativeStatusBarVisible(visible: boolean): void {
  if (!Capacitor.isNativePlatform()) {
    return;
  }
  const op = visible ? StatusBar.show() : StatusBar.hide();
  void op.catch(() => undefined);
}

export function bindAndroidNativeBridge(
  handlers: AndroidBridgeHandlers
): () => void {
  if (!Capacitor.isNativePlatform()) {
    return () => {};
  }

  void StatusBar.setStyle({ style: Style.Dark }).catch(() => undefined);
  void StatusBar.setBackgroundColor({ color: '#080e1c' }).catch(() => undefined);

  let disposed = false;
  let backHandle: PluginListenerHandle | null = null;
  let appStateHandle: PluginListenerHandle | null = null;

  void App.addListener('backButton', () => {
    handlers.onBackButton();
  }).then((handle) => {
    if (disposed) {
      void handle.remove();
      return;
    }
    backHandle = handle;
  });

  void App.addListener('appStateChange', ({ isActive }) => {
    if (isActive) {
      handlers.onForeground();
    } else {
      handlers.onBackground();
    }
  }).then((handle) => {
    if (disposed) {
      void handle.remove();
      return;
    }
    appStateHandle = handle;
  });

  return () => {
    disposed = true;
    if (backHandle) {
      void backHandle.remove();
      backHandle = null;
    }
    if (appStateHandle) {
      void appStateHandle.remove();
      appStateHandle = null;
    }
  };
}

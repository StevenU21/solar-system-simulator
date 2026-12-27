import { App } from '@capacitor/app';
import { Capacitor, type PluginListenerHandle } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';

export interface AndroidBridgeHandlers {
  isMobileSheetOpen: () => boolean;
  closeMobileSheets: () => void;
  hasSelectedBody: () => boolean;
  returnToEarth: () => void;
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
  let listenerHandle: PluginListenerHandle | null = null;

  void App.addListener('backButton', () => {
    if (handlers.isMobileSheetOpen()) {
      handlers.closeMobileSheets();
      return;
    }
    if (handlers.hasSelectedBody()) {
      handlers.returnToEarth();
      return;
    }
    void App.exitApp();
  }).then((handle) => {
    if (disposed) {
      void handle.remove();
      return;
    }
    listenerHandle = handle;
  });

  return () => {
    disposed = true;
    if (listenerHandle) {
      void listenerHandle.remove();
      listenerHandle = null;
    }
  };
}

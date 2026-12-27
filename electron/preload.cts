import { contextBridge, ipcRenderer } from 'electron';

export interface DesktopEnvironment {
  readonly isDesktop: true;
  readonly platform: NodeJS.Platform;
  readonly quit: () => void;
}

const desktopEnv: DesktopEnvironment = Object.freeze({
  isDesktop: true,
  platform: process.platform,
  quit: () => ipcRenderer.send('app:quit')
});

contextBridge.exposeInMainWorld('desktopEnv', desktopEnv);

import { contextBridge } from 'electron';

export interface DesktopEnvironment {
  readonly isDesktop: true;
  readonly platform: NodeJS.Platform;
}

const desktopEnv: DesktopEnvironment = Object.freeze({
  isDesktop: true,
  platform: process.platform
});

contextBridge.exposeInMainWorld('desktopEnv', desktopEnv);

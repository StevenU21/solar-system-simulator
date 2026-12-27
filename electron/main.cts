import { app, BrowserWindow, ipcMain, Menu, type MenuItemConstructorOptions, shell } from 'electron';
import * as path from 'node:path';
import { pathToFileURL } from 'node:url';

app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('enable-webgl');

const DIST_INDEX_PATH = path.join(__dirname, '..', 'dist', 'index.html');
const DIST_INDEX_URL = pathToFileURL(DIST_INDEX_PATH).href;

let mainWindow: BrowserWindow | null = null;

function isAllowedDevUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return (
      parsed.protocol === 'http:' &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')
    );
  } catch {
    return false;
  }
}

function resolveDevUrl(): string | null {
  const cliArg = process.argv.find((arg) => arg.startsWith('--dev-url='));
  const candidate = cliArg
    ? cliArg.slice('--dev-url='.length)
    : process.env.VITE_DEV_SERVER_URL;

  if (!candidate || !isAllowedDevUrl(candidate)) {
    return null;
  }
  return candidate;
}

function isAllowedNavigation(targetUrl: string, devUrl: string | null): boolean {
  if (devUrl !== null) {
    try {
      return new URL(targetUrl).origin === new URL(devUrl).origin;
    } catch {
      return false;
    }
  }
  const normalizedTarget = targetUrl.split('#')[0]?.split('?')[0] ?? '';
  return normalizedTarget === DIST_INDEX_URL;
}

function isExternalHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function buildAppMenu(devUrl: string | null): Menu {
  const viewSubmenu: MenuItemConstructorOptions[] = [
    { label: 'Pantalla completa', role: 'togglefullscreen' }
  ];

  if (devUrl !== null) {
    viewSubmenu.unshift(
      { label: 'Recargar', role: 'reload' },
      { label: 'Forzar recarga', role: 'forceReload' },
      { label: 'Herramientas de desarrollo', role: 'toggleDevTools' },
      { type: 'separator' }
    );
  }

  const template: MenuItemConstructorOptions[] = [
    {
      label: 'Archivo',
      submenu: [{ label: 'Salir', role: 'quit' }]
    },
    {
      label: 'Ver',
      submenu: viewSubmenu
    }
  ];

  return Menu.buildFromTemplate(template);
}

function createMainWindow(devUrl: string | null): void {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 960,
    minHeight: 640,
    fullscreen: true,
    title: 'Sistema Tierra — Simulador Orbital y Climático',
    backgroundColor: '#080e1c',
    show: false,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });

  mainWindow.once('ready-to-show', () => {
    mainWindow?.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (isExternalHttpUrl(url)) {
      void shell.openExternal(url);
    }
    return { action: 'deny' };
  });

  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!isAllowedNavigation(url, devUrl)) {
      event.preventDefault();
    }
  });

  if (devUrl !== null) {
    void mainWindow.loadURL(devUrl);
  } else {
    void mainWindow.loadFile(DIST_INDEX_PATH);
  }
}

const hasSingleInstanceLock = app.requestSingleInstanceLock();

if (!hasSingleInstanceLock) {
  app.quit();
} else {
  const devUrl = resolveDevUrl();

  ipcMain.on('app:quit', () => {
    app.quit();
  });

  app.on('second-instance', () => {
    if (!mainWindow) {
      return;
    }
    if (mainWindow.isMinimized()) {
      mainWindow.restore();
    }
    mainWindow.focus();
  });

  void app.whenReady().then(() => {
    Menu.setApplicationMenu(buildAppMenu(devUrl));
    createMainWindow(devUrl);

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        createMainWindow(devUrl);
      }
    });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
      app.quit();
    }
  });
}

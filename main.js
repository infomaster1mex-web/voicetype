const { app, BrowserWindow, Tray, Menu, ipcMain, clipboard, globalShortcut } = require('electron');
const path = require('path');

let mainWindow;
let tray;
let isMinimized = false;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 480,
    height: 600,
    minWidth: 360,
    minHeight: 400,
    alwaysOnTop: true,
    frame: false,
    transparent: false,
    resizable: true,
    skipTaskbar: false,
    backgroundColor: '#0a0a0f',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  mainWindow.loadFile('index.html');

  // Posicionar en esquina inferior derecha
  const { screen } = require('electron');
  const display = screen.getPrimaryDisplay();
  const { width, height } = display.workAreaSize;
  mainWindow.setPosition(width - 500, height - 620);

  mainWindow.on('close', (e) => {
    if (!app.isQuitting) {
      e.preventDefault();
      mainWindow.hide();
      isMinimized = true;
    }
  });
}

function createTray() {
  // Crear icono de tray simple (se usa el icono por defecto de Electron)
  try {
    tray = new Tray(path.join(__dirname, 'icon.ico'));
  } catch {
    // Si no hay icono, usar uno generado
    const { nativeImage } = require('electron');
    const img = nativeImage.createFromBuffer(Buffer.alloc(0));
    tray = new Tray(img.isEmpty() ? path.join(__dirname, 'node_modules/electron/dist/electron.exe') : img);
  }

  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Mostrar VoiceType',
      click: () => {
        mainWindow.show();
        mainWindow.focus();
        isMinimized = false;
      }
    },
    { type: 'separator' },
    {
      label: 'Siempre encima',
      type: 'checkbox',
      checked: true,
      click: (item) => {
        mainWindow.setAlwaysOnTop(item.checked);
      }
    },
    { type: 'separator' },
    {
      label: 'Salir',
      click: () => {
        app.isQuitting = true;
        app.quit();
      }
    }
  ]);

  tray.setToolTip('VoiceType — Dictado por Voz');
  tray.setContextMenu(contextMenu);

  tray.on('click', () => {
    if (isMinimized || !mainWindow.isVisible()) {
      mainWindow.show();
      mainWindow.focus();
      isMinimized = false;
    } else {
      mainWindow.hide();
      isMinimized = true;
    }
  });
}

app.whenReady().then(() => {
  createWindow();
  createTray();

  // Atajo global: Ctrl+Shift+V para toggle grabación
  globalShortcut.register('CommandOrControl+Shift+D', () => {
    mainWindow.webContents.send('toggle-recording');
    if (!mainWindow.isVisible()) {
      mainWindow.show();
      mainWindow.focus();
    }
  });
});

// IPC handlers
ipcMain.on('copy-to-clipboard', (event, text) => {
  clipboard.writeText(text);
});

ipcMain.on('window-minimize', () => {
  mainWindow.minimize();
});

ipcMain.on('window-close', () => {
  mainWindow.hide();
  isMinimized = true;
});

ipcMain.on('window-toggle-top', (event, value) => {
  mainWindow.setAlwaysOnTop(value);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

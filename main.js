const { app, BrowserWindow, ipcMain, protocol, net } = require('electron');
const path = require('path');
const url = require('url');

const SCHEME_NAME = 'wisidia';

protocol.registerSchemesAsPrivileged([
  { scheme: SCHEME_NAME, privileges: { bypassCSP: true, stream: true, corsEnabled: true } }
]);

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    frame: false,
    resizable: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  mainWindow.loadFile('index.html');

  ipcMain.on('window-minimize', () => mainWindow.minimize());
  ipcMain.on('window-maximize', () => {
    if (mainWindow.isMaximized()) {
      mainWindow.unmaximize();
    } else {
      mainWindow.maximize();
    }
  });
  ipcMain.on('window-close', () => mainWindow.close());
}

app.whenReady().then(() => {
  protocol.handle(SCHEME_NAME, (request) => {
    let filePath = request.url.slice(`${SCHEME_NAME}://`.length);
    filePath = decodeURIComponent(filePath);

    if (/^[a-zA-Z]\//.test(filePath) || /^[a-zA-Z][^:]/.test(filePath)) {
      filePath = filePath.charAt(0) + ':' + filePath.slice(1);
    }

    return net.fetch(url.pathToFileURL(path.resolve(filePath)).toString());
  });

  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
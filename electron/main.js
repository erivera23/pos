const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });
  
  // Prevenir navegación fuera del control de Angular
  win.webContents.on('will-navigate', (event) => {
    event.preventDefault();
  });

  win.loadFile(path.join(__dirname, '../dist/pos/browser/index.csr.html'));

  win.webContents.openDevTools();
}

app.whenReady().then(createWindow);

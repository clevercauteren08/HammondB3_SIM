const { app, BrowserWindow, session } = require('electron');
const path = require('path');

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

function createWindow() {
  const win = new BrowserWindow({
    width: 1320, height: 860, resizable: false, maximizable: false, fullscreenable: false,
    icon: path.join(__dirname, 'icon.ico'),
    backgroundColor: '#1c120c', autoHideMenuBar: true, title: 'B3 Organ',
    webPreferences: { contextIsolation: true, nodeIntegration: false, backgroundThrottling: false }
  });
  win.loadFile('index.html');
}

app.whenReady().then(() => {
  const midiOnly = (perm) => perm === 'midi' || perm === 'midiSysex';
  session.defaultSession.setPermissionRequestHandler((wc, perm, cb) => cb(midiOnly(perm)));
  session.defaultSession.setPermissionCheckHandler((wc, perm) => midiOnly(perm));
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('window-all-closed', () => app.quit());

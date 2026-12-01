import { app, BrowserWindow, ipcMain, protocol, net, Menu, shell, globalShortcut, clipboard } from 'electron';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { aapne } from './db.mjs';

const HER = path.dirname(fileURLToPath(import.meta.url));
protocol.registerSchemesAsPrivileged([{ scheme: 'frase', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
if (!app.requestSingleInstanceLock()) app.quit();

let vindu;
const mac = process.platform === 'darwin';
function lagVindu() {
  vindu = new BrowserWindow({
    width: 1240, height: 860, minWidth: 720, minHeight: 560, show: false, title: 'Frase',
    titleBarStyle: mac ? 'hiddenInset' : 'default', autoHideMenuBar: true, backgroundColor: '#eef1f4',
    webPreferences: { preload: path.join(HER, 'preload.cjs'), contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false },
  });
  vindu.once('ready-to-show', () => vindu.show());
  vindu.webContents.setWindowOpenHandler(({ url }) => { if (/^https:\/\/(tatoeba\.org|en\.wiktionary\.org|creativecommons\.org)\//.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  vindu.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('frase://')) e.preventDefault(); });
  vindu.on('closed', () => { vindu = null; });
  vindu.loadURL('frase://app/ui/index.html' + (mac ? '?mac' : ''));
}
function vis() { if (!vindu) lagVindu(); else { if (vindu.isMinimized()) vindu.restore(); vindu.show(); vindu.focus(); } }

app.whenReady().then(() => {
  const rot = HER;
  protocol.handle('frase', req => {
    const f = path.normalize(path.join(rot, decodeURIComponent(new URL(req.url).pathname)));
    if (!f.startsWith(rot + path.sep)) return new Response('', { status: 403 });
    return net.fetch(pathToFileURL(f).toString());
  });
  const db = aapne(app.isPackaged ? path.join(process.resourcesPath, 'ordbok.db') : path.join(HER, '..', 'resources', 'ordbok.db'));
  const str = s => typeof s === 'string' ? s.slice(0, 1000) : '';
  ipcMain.handle('sok', (_, q, l) => db.sok(str(q), ['nb', 'es'].includes(l) ? l : 'begge'));
  ipcMain.handle('oppslag', (_, id) => db.oppslag(Number(id) || 0));
  ipcMain.handle('setninger', (_, id) => db.setninger(Number(id) || 0));
  ipcMain.handle('analyser', (_, t) => db.analyser(str(t)));
  ipcMain.handle('par', (_, a, b, p) => db.par(str(a), str(b), str(p)));
  ipcMain.handle('antall', () => db.antall());
  ipcMain.handle('kopier', (_, t) => clipboard.writeText(str(t)));
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    ...(mac ? [{ role: 'appMenu' }] : []),
    { label: 'Rediger', submenu: [{ role: 'undo', label: 'Angre' }, { role: 'redo', label: 'Gjør om' }, { type: 'separator' }, { role: 'cut', label: 'Klipp ut' }, { role: 'copy', label: 'Kopier' }, { role: 'paste', label: 'Lim inn' }, { role: 'selectAll', label: 'Merk alt' }] },
    { label: 'Vis', submenu: [{ label: 'Søk', accelerator: 'CmdOrCtrl+K', click: () => { vis(); vindu?.webContents.send('fokus'); } }, { type: 'separator' }, { role: 'zoomIn', label: 'Større' }, { role: 'zoomOut', label: 'Mindre' }, { role: 'resetZoom', label: 'Vanlig størrelse' }, { role: 'togglefullscreen', label: 'Fullskjerm' }] },
    { role: 'windowMenu', label: 'Vindu' },
  ]));
  // Slå opp kopiert tekst fra hvilket som helst program
  globalShortcut.register('CommandOrControl+Shift+Y', () => { vis(); vindu?.webContents.send('slaaOpp', clipboard.readText().trim().slice(0, 200)); });
  lagVindu();
  app.on('activate', vis);
  app.on('second-instance', vis);
});
app.on('window-all-closed', () => { if (!mac) app.quit(); });
app.on('will-quit', () => globalShortcut.unregisterAll());

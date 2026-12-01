const { contextBridge, ipcRenderer } = require('electron');
const k = n => (...a) => ipcRenderer.invoke(n, ...a);
contextBridge.exposeInMainWorld('frase', {
  sok: k('sok'), oppslag: k('oppslag'), setninger: k('setninger'), analyser: k('analyser'), par: k('par'), antall: k('antall'), kopier: k('kopier'),
  paaFokus: f => ipcRenderer.on('fokus', () => f()), paaSlaaOpp: f => ipcRenderer.on('slaaOpp', (_, t) => f(t)),
});

// Tegner appikonet: electron build/ikon.mjs
import { app, BrowserWindow } from 'electron'; import { writeFileSync } from 'node:fs';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024"><rect x="92" y="92" width="840" height="840" rx="190" fill="#17222e"/>
<g><path d="M220 300 C220 520 540 500 540 724 L800 724 C800 500 480 520 480 300Z" fill="#f58a76" opacity=".92"/><path d="M544 300 C544 520 220 500 220 724 L476 724 C476 500 804 520 804 300Z" fill="#7aa9f5" opacity=".88"/></g>
<g fill="#eef1f4"><rect x="220" y="236" width="260" height="40" rx="20"/><rect x="544" y="236" width="260" height="40" rx="20"/><rect x="220" y="748" width="256" height="40" rx="20"/><rect x="540" y="748" width="260" height="40" rx="20"/></g></svg>`;
app.whenReady().then(async () => {
  const w = new BrowserWindow({ width: 1024, height: 1024, show: false, frame: false, transparent: true, useContentSize: true, webPreferences: { offscreen: true } });
  await w.loadURL('data:text/html,' + encodeURIComponent(`<body style="margin:0;overflow:hidden">${svg}`));
  await new Promise(r => setTimeout(r, 600));
  const i = await w.webContents.capturePage(); writeFileSync(new URL('./icon.png', import.meta.url), i.resize({ width: 1024, height: 1024 }).toPNG()); app.quit();
});

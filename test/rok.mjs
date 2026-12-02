// Starter den installerte appen og sjekker at den virker: node test/rok.mjs <sti til Frase>
import { spawn } from 'node:child_process'; import { mkdtempSync } from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import assert from 'node:assert/strict';
const PORT = 9777, vent = ms => new Promise(r => setTimeout(r, ms));
const app = spawn(process.argv[2], [`--user-data-dir=${mkdtempSync(path.join(os.tmpdir(), 'frase-'))}`, `--remote-debugging-port=${PORT}`], { stdio: 'ignore' });
const stopp = setTimeout(() => { console.error('Appen svarte ikke innen 90 sekunder.'); app.kill(); process.exit(1); }, 90000);
app.on('error', e => { console.error(e.message); process.exit(1); });
try {
  let side;
  while (!side) { await vent(500); side = await fetch(`http://127.0.0.1:${PORT}/json`).then(r => r.json()).then(l => l.find(x => x.type === 'page' && x.url.startsWith('frase://'))).catch(() => null); }
  const ws = new WebSocket(side.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; });
  // Kobler vi oss på før siden er lastet, forsvinner konteksten. Da prøver vi igjen.
  let nr = 0; const venter = new Map();
  ws.onmessage = m => { const d = JSON.parse(m.data); venter.get(d.id)?.(d); venter.delete(d.id); };
  const send = e => new Promise(ok => { venter.set(++nr, ok); ws.send(JSON.stringify({ id: nr, method: 'Runtime.evaluate', params: { expression: e, awaitPromise: true, returnByValue: true } })); });
  const kjor = async e => { const d = await send(e); if (d.error) throw Error(d.error.message); if (d.result.exceptionDetails) throw Error(d.result.exceptionDetails.exception?.description || 'feil i siden'); return d.result.result.value; };
  while ((await kjor(`document.readyState === 'complete' && !!document.querySelector('.antall')?.textContent`).catch(() => false)) !== true) await vent(300);
  const r = await kjor(`(async () => {
    const til = async f => { for (let i = 0; i < 150; i++) { const x = f(); if (x) return x; await new Promise(r => setTimeout(r, 100)); } throw Error('ventet forgjeves: ' + f); };
    const $ = s => document.querySelector(s), ut = {};
    ut.antall = (await til(() => $('.antall')?.textContent));
    for (const [q, ord] of [['bøkene', 'bok'], ['tuviste', 'tener'], ['me levanté', null], ['levantarse', 'levantarse'], ['por', 'por']]) {
      if (!ord) continue;
      $('#sok').value = q; $('#sok').dispatchEvent(new Event('input'));
      (await til(() => { const t = $('.treff'); return t && t.querySelector('b').textContent === ord && t; })).click();
      await til(() => $('h1')?.innerText.replace('å ', '') === ord);
      ut[q] = await til(() => $('.verksted .les [data-si]')?.dataset.si);
    }
    ut.baand = await til(() => document.querySelectorAll('.baand path').length);
    for (const s of ['formuleringer', 'forklar', 'ov', 'innst']) { document.querySelector('[data-side=' + s + ']').click(); await til(() => $('main h1')); }
    return ut; })()`);
  console.log(process.platform, r);
  assert.match(r.antall, /28.748 norske/); assert.equal(r['bøkene'], 'Necesito un libro.'); assert.equal(r.tuviste, 'Tengo un perro.');
  assert.equal(r.levantarse, 'Me levanto a las siete.'); assert.match(r.por, /por la lluvia/); assert.ok(r.baand > 0);
  console.log('Appen virker.');
} catch (e) { console.error(e); process.exitCode = 1; } finally { clearTimeout(stopp); app.kill(); await vent(1000); process.exit(process.exitCode ?? 0); }

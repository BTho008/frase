// Bygger setninger for første oversettelse av alle oppslagsord og leter etter hull.
import { aapne } from '../src/db.mjs'; import { modell } from '../src/grammatikk/modell.mjs'; import * as B from '../src/grammatikk/bygg.mjs'; import { DatabaseSync } from 'node:sqlite';
const f = new URL('../resources/ordbok.db', import.meta.url).pathname, d = aapne(f), db = new DatabaseSync(f, { readOnly: true });
const ids = db.prepare("select id from lemma where lang='nb' and pos in ('verb','noun','adj','adv') order by freq desc").all();
let n = 0, uten = {}, feil = [], prove = [];
for (const { id } of ids) {
  const o = d.oppslag(id), t = o.grupper[0]?.tr[0]; if (!t) continue;
  let m; try { m = modell({ nb: o, es: t }, o.pos); } catch (e) { feil.push(o.word + ' modell ' + e.message); continue; }
  if (!m) { uten[o.pos] = (uten[o.pos] || 0) + 1; continue; }
  const L = []; const p = (fn) => { try { const s = fn(); L.push(s); if (/\b(undefined|null|NaN)\b| {2}|\[object/.test(s.nbTekst + s.esTekst)) feil.push(`${o.word}/${t.word}: ${s.nbTekst} | ${s.esTekst}`); } catch (e) { feil.push(`${o.word}/${t.word}: ${e.message}`); } };
  if (m.slag === 'verb') for (const x of B.tiderFor(m.v)) for (const q of [0, 4, 6]) p(() => B.byggVerb(m.v, { tid: x.id, p: q, nekt: q === 6 }));
  if (m.slag === 'noun') for (const r of B.RAMMER) for (const b of ['ub', 'best', 'min']) for (const pl of [false, true]) p(() => B.byggNoun(m.v, { ramme: r.id, best: b, pl, adj: pl ? 1 : -1 }));
  if (m.slag === 'adj') for (const r of B.ADJR) for (const x of [0, 1, 6]) p(() => B.byggAdj(m.v, { ramme: r.id, navn: x, pl: x === 6 }));
  if (m.slag === 'adv') p(() => B.byggAdv(m.v));
  n++; if (n % 173 === 0 && L.length) prove.push(L[Math.floor(Math.random() * L.length)]);
}
if (feil.length) process.exitCode = 1;
console.log(n, 'ord bygget', uten, 'feil:', feil.length, feil.slice(0, 25)); if (process.argv[2]) console.log(prove.map(s => s.nbTekst + '  |  ' + s.esTekst).join('\n'));

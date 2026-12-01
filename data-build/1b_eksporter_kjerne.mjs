// Skriver kuraterte ordpar til rettelser.json, som databasebyggeren leser.
import { writeFileSync } from 'node:fs';
import { VERB } from '../src/kjerne/verb.mjs'; import { SMAA, oppslag } from '../src/kjerne/smaaord.mjs'; import { ADJ, RETT } from '../src/kjerne/ord.mjs';
const r = [...RETT];
for (const v of VERB) r.push(['verb', [v.nb], [v.es]]);
for (const a of ADJ) r.push(['adj', [a.nb], [a.es]]);
for (const s of SMAA) r.push([s.pos, [oppslag(s.nb)], [oppslag(s.es)]]);
writeFileSync(new URL('./rettelser.json', import.meta.url), JSON.stringify(r));
console.log(r.length, 'kuraterte par');

import test from 'node:test'; import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import * as ES from '../src/grammatikk/spansk.mjs'; import * as NB from '../src/grammatikk/norsk.mjs';
import * as B from '../src/grammatikk/bygg.mjs'; import { VERB, finnVerb } from '../src/kjerne/verb.mjs'; import { finnAdj } from '../src/kjerne/ord.mjs';
const db = new DatabaseSync(new URL('../resources/ordbok.db', import.meta.url).pathname, { readOnly: true });
const L = (lang, w, pos) => { const r = db.prepare('select data from lemma where lang=? and word=? and pos=? order by freq desc').get(lang, w, pos); if (!r) throw Error(`mangler ${lang} ${w}`); return JSON.parse(r.data); };
const verb = (nb, es) => { const k = finnVerb(nb, es) || { type: 'T', komp: [] }; return { ...k, nb: { word: nb, d: L('nb', nb, 'verb') }, es: { word: es, c: L('es', es, 'verb').c } }; };
const V = (nb, es, o, n, e) => test(`${nb}/${es} ${JSON.stringify(o)}`, () => { const r = B.byggVerb(verb(nb, es), o); assert.equal(r.nbTekst, n); assert.equal(r.esTekst, e); });
test('aksent ved påhengte pronomen', () => {
  for (const [b, k, r] of [['come', ['lo'], 'cómelo'], ['levanta', ['te'], 'levántate'], ['comiendo', ['lo'], 'comiéndolo'], ['comer', ['lo'], 'comerlo'], ['levantad', ['os'], 'levantaos'], ['vestid', ['os'], 'vestíos'], ['di', ['lo'], 'dilo'], ['dar', ['me', 'lo'], 'dármelo'], ['oír', ['lo'], 'oírlo'], ['siente', ['se'], 'siéntese'], ['pon', ['te', 'la'], 'póntela'], ['durmiendo', ['se'], 'durmiéndose'], ['ve', ['te'], 'vete'], ['busca', ['las'], 'búscalas']]) assert.equal(ES.heng(b, k), r);
});
test('trykksterk a', () => { for (const [w, x] of [['agua', true], ['águila', true], ['hambre', true], ['alma', true], ['amiga', false], ['abeja', false], ['casa', false], ['harina', false], ['aula', true]]) assert.equal(ES.trykkA(w), x, w); });
test('flertall', () => { for (const [a, b] of [['luz', 'luces'], ['canción', 'canciones'], ['ciudad', 'ciudades'], ['lunes', 'lunes'], ['casa', 'casas'], ['inglés', 'ingleses']]) assert.equal(ES.flertall(a), b); });
test('adjektiv', () => { for (const [w, g, p, r] of [['rojo', 'f', true, 'rojas'], ['azul', 'f', true, 'azules'], ['español', 'f', false, 'española'], ['joven', 'm', true, 'jóvenes'], ['feliz', 'f', true, 'felices']]) assert.equal(ES.adj(w, g, p), r); });
V('spise', 'comer', { p: 0 }, 'Jeg spiser et eple.', 'Como una manzana.');
V('spise', 'comer', { p: 0, pron: true, nekt: true }, 'Jeg spiser det ikke.', 'No la como.');
V('spise', 'comer', { p: 1, spm: true, nekt: true }, 'Spiser du ikke et eple?', '¿No comes una manzana?');
V('spise', 'comer', { p: 5, tid: 'prog', pron: true }, 'Vi holder på å spise det.', 'Estamos comiéndola.');
V('spise', 'comer', { p: 3, tid: 'imf' }, 'Før pleide hun å spise et eple.', 'Antes comía una manzana.');
V('spise', 'comer', { p: 7, tid: 'fut2', nekt: true }, 'De kommer ikke til å spise et eple.', 'No comerán una manzana.');
V('spise', 'comer', { p: 1, tid: 'imp', pron: true }, 'Spis det!', '¡Cómela!');
V('spise', 'comer', { p: 1, tid: 'imp', nekt: true, pron: true }, 'Ikke spis det!', '¡No la comas!');
V('spise', 'comer', { p: 1, tid: 'sub' }, 'Læreren vil at du skal spise et eple.', 'El profesor quiere que comas una manzana.');
V('stå opp', 'levantarse', { p: 0, nekt: true }, 'Jeg står ikke opp klokka sju.', 'No me levanto a las siete.');
V('stå opp', 'levantarse', { p: 5, tid: 'must' }, 'Vi må stå opp klokka sju.', 'Tenemos que levantarnos a las siete.');
V('stå opp', 'levantarse', { p: 1, tid: 'imp' }, 'Stå opp klokka sju!', '¡Levántate a las siete!');
V('vaske seg', 'lavarse', { p: 2, nekt: true }, 'Han vasker seg ikke på hendene.', 'No se lava las manos.');
V('kle på seg', 'vestirse', { p: 0, tid: 'prf', nekt: true }, 'Jeg har ikke kledd på meg raskt.', 'No me he vestido rápidamente.');
V('vente på', 'esperar', { p: 3, komp: 1, pron: true }, 'Hun venter på henne.', 'La espera.');
V('savne', 'echar de menos', { p: 0 }, 'Jeg savner Ana.', 'Echo de menos a Ana.');
V('like', 'gustar', { p: 0, komp: 1 }, 'Jeg liker bøkene.', 'Me gustan los libros.');
V('like', 'gustar', { p: 4, nekt: true, spm: true }, 'Liker du ikke kaffe?', '¿No le gusta el café?');
V('ha vondt i', 'doler', { p: 0, nekt: true, komp: 1 }, 'Jeg har ikke vondt i føttene.', 'No me duelen los pies.');
V('interessere seg for', 'interesar', { p: 0, nekt: true }, 'Jeg interesserer meg ikke for historie.', 'No me interesa la historia.');
V('regne', 'llover', { tid: 'prt', nekt: true }, 'Det regnet ikke mye i går.', 'No llovió mucho ayer.');
V('gå', 'ir', { p: 6, region: 'la', komp: 1 }, 'Dere går på kino.', 'Van al cine.');
V('gå', 'ir', { p: 6, region: 'es', tid: 'prt' }, 'Dere gikk på skolen i går.', 'Fuisteis al colegio ayer.');
V('kunne', 'poder', { p: 0, nekt: true }, 'Jeg kan ikke hjelpe.', 'No puedo ayudar.');
V('vite', 'saber', { p: 0, nekt: true, komp: 2 }, 'Jeg vet det ikke.', 'No lo sé.');
V('måtte', 'tener que', { p: 0 }, 'Jeg må jobbe.', 'Tengo que trabajar.');
V('ville ha', 'querer', { p: 0, nekt: true }, 'Jeg vil ikke ha en kaffe.', 'No quiero un café.');
V('dra', 'irse', { p: 1, tid: 'imp' }, 'Dra hjem!', '¡Vete a casa!');
const noun = (nb, es) => ({ nb: { word: nb, d: L('nb', nb, 'noun') }, es: { word: es, d: L('es', es, 'noun') } });
const N = (nb, es, o, n, e) => test(`${nb}/${es} ${JSON.stringify(o)}`, () => { const r = B.byggNoun(noun(nb, es), o); assert.equal(r.nbTekst, n); assert.equal(r.esTekst, e); });
N('hus', 'casa', { adj: 2 }, 'Jeg trenger et rødt hus.', 'Necesito una casa roja.');
N('hus', 'casa', { adj: 2, best: 'best', pl: true, ramme: 'hvor' }, 'Hvor er de røde husene?', '¿Dónde están las casas rojas?');
N('vann', 'agua', { best: 'ingen' }, 'Jeg trenger vann.', 'Necesito agua.');
N('bok', 'libro', { best: 'min', ramme: 'like' }, 'Jeg liker boka mi.', 'Me gusta mi libro.');
N('lærer', 'profesor', { best: 'best', ramme: 'se' }, 'Jeg ser læreren.', 'Veo al profesor.');
N('bil', 'coche', { best: 'best', ramme: 'om' }, 'Vi snakker om bilen.', 'Hablamos del coche.');
N('by', 'ciudad', { best: 'best', ramme: 'er', pl: true }, 'Byene er store.', 'Las ciudades son grandes.');
const adj = (nb, es) => ({ kopula: 'ser', ...(finnAdj(nb, es) || {}), nb: { word: nb, d: L('nb', nb, 'adj') }, es: { word: es, d: L('es', es, 'adj') } });
const A = (nb, es, o, n, e) => test(`${nb}/${es} ${JSON.stringify(o)}`, () => { const r = B.byggAdj(adj(nb, es), o); assert.equal(r.nbTekst, n); assert.equal(r.esTekst, e); });
A('rød', 'rojo', { navn: 1 }, 'Huset er rødt.', 'La casa es roja.');
A('rød', 'rojo', { navn: 1, ramme: 'har' }, 'Jeg ser et rødt hus.', 'Veo una casa roja.');
A('stor', 'grande', { navn: 0, ramme: 'komp' }, 'Bilen er større enn huset.', 'El coche es más grande que la casa.');
A('god', 'bueno', { navn: 2, ramme: 'sup' }, 'Dette er den beste boka.', 'Este es el mejor libro.');
A('trøtt', 'cansado', { navn: 6, pl: true }, 'Jentene er trøtte.', 'Las chicas están cansadas.');
A('lykkelig', 'feliz', { navn: 5, pl: true, ramme: 'veldig' }, 'Guttene er veldig lykkelige.', 'Los chicos son muy felices.');
test('alle kuraterte verb bygges i alle tider uten hull', () => {
  const feil = [];
  for (const k of VERB) { let v; try { v = verb(k.nb, k.es); v.komp = k.komp; v.type = k.type; } catch (e) { feil.push(e.message); continue; }
    if (!v.es.c) { feil.push('uten bøyning: ' + k.es); continue; }
    if (!k.komp.length && k.type === 'G') feil.push('G uten komp ' + k.nb);
    if (NB.tolkVerb(v.nb.word, v.nb.d).gjettet) feil.push('gjettet norsk: ' + k.nb + JSON.stringify(v.nb.d));
    for (const t of B.tiderFor(v)) for (const p of B.PERSON) for (const nekt of [0, 1]) for (const spm of [0, 1]) for (const pron of [0, 1]) {
      try { const r = B.byggVerb(v, { p: p.id, tid: t.id, nekt, spm, pron }); if (/undefined|null|  |NaN/.test(r.nbTekst + r.esTekst)) feil.push(`${k.nb} ${t.id} ${p.id}: ${r.nbTekst} | ${r.esTekst}`); }
      catch (e) { feil.push(`${k.nb}/${k.es} ${t.id} ${p.id}: ${e.message}`); }
    } }
  assert.deepEqual([...new Set(feil)].slice(0, 40), []);
});

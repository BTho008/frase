// Setningsbygger: lager norsk og spansk side om side, med kobling mellom bitene og forklaring av hvert valg.
import * as ES from './spansk.mjs';
import * as NB from './norsk.mjs';
import { NAVN, SETT_ADJ } from '../kjerne/ord.mjs';

export const PERSON = [
  { id: 0, nb: 'jeg', es: 'yo', i: 0, refl: 'meg', eskl: 'me', dat: 'me', amí: 'a mí', navn: 'jeg' },
  { id: 1, nb: 'du', es: 'tú', i: 1, refl: 'deg', eskl: 'te', dat: 'te', amí: 'a ti', navn: 'du', imp: 'tu' },
  { id: 2, nb: 'han', es: 'él', i: 2, refl: 'seg', eskl: 'se', dat: 'le', amí: 'a él', navn: 'han' },
  { id: 3, nb: 'hun', es: 'ella', i: 2, refl: 'seg', eskl: 'se', dat: 'le', amí: 'a ella', navn: 'hun' },
  { id: 4, nb: 'du', es: 'usted', i: 2, refl: 'deg', eskl: 'se', dat: 'le', amí: 'a usted', navn: 'du (høflig)', imp: 'usted' },
  { id: 5, nb: 'vi', es: 'nosotros', i: 3, refl: 'oss', eskl: 'nos', dat: 'nos', amí: 'a nosotros', navn: 'vi' },
  { id: 6, nb: 'dere', es: 'vosotros', i: 4, refl: 'dere', eskl: 'os', dat: 'os', amí: 'a vosotros', navn: 'dere', imp: 'vosotros' },
  { id: 7, nb: 'de', es: 'ellos', i: 5, refl: 'seg', eskl: 'se', dat: 'les', amí: 'a ellos', navn: 'de' },
];
const DERE_LA = { es: 'ustedes', i: 5, eskl: 'se', dat: 'les', amí: 'a ustedes', imp: 'ustedes' };
export const person = (id, region) => id === 6 && region === 'la' ? { ...PERSON[6], ...DERE_LA } : PERSON[id];

export const TID = [
  { id: 'pre', gr: 'tid', navn: 'nå', es: 'presens', tips: 'Det som skjer nå, eller som du gjør til vanlig.' },
  { id: 'prt', gr: 'tid', navn: 'i går', es: 'preteritum (indefinido)', tips: 'Avsluttet handling i fortid: noe skjedde, og så var det ferdig.' },
  { id: 'imf', gr: 'tid', navn: 'før i tiden', es: 'imperfektum', tips: 'Vane eller bakgrunn i fortid. Norsk bruker gjerne «pleide å», spansk legger det i endelsen.' },
  { id: 'prf', gr: 'tid', navn: 'har gjort', es: 'perfektum', tips: 'Haber + partisipp. Ingenting kan stå mellom haber og partisippet, heller ikke «no».' },
  { id: 'fut', gr: 'tid', navn: 'skal', es: 'ir a + infinitiv', tips: 'Vanligste framtid i tale: ir a + infinitiv.' },
  { id: 'fut2', gr: 'tid', navn: 'kommer til å', es: 'futurum', tips: 'Egen framtidsform. Endelsen legges rett på infinitiven.' },
  { id: 'con', gr: 'tid', navn: 'ville', es: 'kondisjonalis', tips: 'Det du ville gjort. Norsk trenger to verb, spansk ett.' },
  { id: 'can', gr: 'mate', navn: 'kan', es: 'poder + infinitiv', tips: 'Poder bøyes, hovedverbet står i infinitiv.' },
  { id: 'must', gr: 'mate', navn: 'må', es: 'tener que + infinitiv', tips: 'Tener bøyes, husk que før infinitiven.' },
  { id: 'want', gr: 'mate', navn: 'vil', es: 'querer + infinitiv', tips: 'Samme person i begge verb: querer + infinitiv, uten que.' },
  { id: 'prog', gr: 'mate', navn: 'holder på å', es: 'estar + gerundium', tips: 'Akkurat nå. Estar bøyes, hovedverbet får -ando eller -iendo.' },
  { id: 'sub', gr: 'mate', navn: 'noen vil at', es: 'que + konjunktiv', tips: 'To ulike personer, altså que. Et ønske krever konjunktiv på spansk.' },
  { id: 'imp', gr: 'mate', navn: 'beskjed', es: 'imperativ', tips: 'Pronomen henges på ved ja, men står foran ved nei.' },
];
const MODAL = ['kunne', 'måtte', 'burde', 'ville', 'skulle'];
const STATIV = new Set(['ser', 'estar', 'tener', 'saber', 'conocer', 'querer', 'creer', 'necesitar', 'preferir', 'entender', 'costar', 'llamarse', 'nacer', 'soler', 'deber', 'poder', 'depender', 'odiar', 'tener que', 'haber', 'parecer', 'oír', 'recordar', 'amar', 'sentir']);
const UTEN_IMP = new Set(['nacer', 'costar', 'poder', 'deber', 'soler', 'depender', 'estar', 'llamarse', 'saber', 'querer', 'necesitar', 'parecer', 'haber', 'ser', 'tener', 'sentir', 'tener que']);
export function tiderFor(v) {
  const es = v.es.word;
  const ok = (...x) => TID.filter(t => x.includes(t.id));
  if (!v.es.c) return [];
  if (v.type === 'G') return ok('pre', 'prt', 'imf', 'prf', 'fut2', 'con');
  if (v.type === 'W') return ok('pre', 'prt', 'imf', 'prf', 'fut', 'fut2', 'prog');
  if (MODAL.includes(v.nb.word.split(' ')[0])) return ok('pre', 'prt', 'imf', 'prf', 'con').filter(t => es !== 'soler' || ['pre', 'imf'].includes(t.id));
  if (es === 'soler') return ok('pre');
  return TID.filter(t => !(t.id === 'prog' && STATIV.has(es)) && !(t.id === 'imp' && UTEN_IMP.has(es)) && !(es === 'nacer' && !['pre', 'prt', 'prf', 'fut2', 'con'].includes(t.id)));
}
const HJ = {
  ir: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'], haber: ['he', 'has', 'ha', 'hemos', 'habéis', 'han'],
  poder: ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'], tener: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
  querer: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'], estar: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
};
const T = (t, k, r, why, x = {}) => ({ t, k, r, why, ...x });

/** Hvilket pronomen kan erstatte objektet? */
export function objPronomen(k) {
  if (!k) return null;
  const e = k.es.toLowerCase();
  if (e === 'lo' || /^(lo|todo|algo|nada|eso)\b/.test(e)) return null;
  const pl = /^(a )?(los|las|unos|unas|mis)\b/.test(e) || /^(dos|tres|ocho) /.test(e);
  const m = /^(un|el|al|a un|los|unos|a los|a mis)\b/.test(e), f = /^(una|la|a la|las|unas|a las|a ana|a mi madre)\b/.test(e);
  if (!m && !f) return null;
  const pers = /^(a |al )/.test(e);
  const es = (m ? 'lo' : 'la') + (pl ? 's' : '');
  let nb;
  if (pl) nb = 'dem';
  else if (pers && !/perro/.test(e)) nb = f ? 'henne' : 'ham';
  else if (/^et /.test(k.nb) || (/et$/.test(k.nb.split(' ')[0]) && !/^(en|ei) /.test(k.nb))) nb = 'det';
  else nb = 'den';
  return { nb, es };
}

export function byggVerb(v, o) {
  const { nekt, spm, region = 'es' } = o;
  const tid = o.tid || 'pre';
  let p = person(v.type === 'W' ? 2 : o.p ?? 0, region);
  if (tid === 'imp' && !p.imp) p = person(1, region);
  const n = NB.tolkVerb(v.nb.word, v.nb.d), e = ES.tolkVerb(v.es.word, v.es.c);
  const komp = v.komp && v.komp[o.komp ?? 0];
  let kl = null, kompNb = komp && komp.nb, kompEs = komp && komp.es;
  if (komp && komp.es === 'lo') { kl = { nb: komp.nb, es: 'lo' }; }
  else if (o.pron && v.type === 'T') kl = objPronomen(komp);
  if (kl) kompNb = kompEs = null;
  if (v.type === 'G') return byggGustar(v, n, e, o, p, komp);
  const steg = [];
  const pnavn = p.navn + '-form';
  const TN = { ...Object.fromEntries(TID.map(t => [t.id, t.es])), sub: 'konjunktiv presens' };

  // ---------- norsk ----------
  const reflIdx = n.hale.indexOf('seg');
  const hale = n.hale.slice();
  const nbRefl = reflIdx >= 0 ? p.refl : null;
  const shiftRefl = reflIdx === 0;
  if (shiftRefl) hale.shift();
  const haleTok = hale.map(h => h === 'seg' ? T(p.refl, 'r', 'pron', 'Refleksivt pronomen som viser tilbake til ' + p.nb + '.') : T(h, 'v', 'verb', 'Hører til verbet «' + v.nb.word + '».'));
  const reflTok = shiftRefl ? [T(p.refl, 'r', 'pron', 'Refleksivt pronomen som viser tilbake til ' + p.nb + '.')] : [];
  const klTok = kl ? [T(kl.nb, 'o', 'pron', 'Pronomen i stedet for «' + (komp.nb) + '».')] : [];
  const objTok = kompNb ? [T(kompNb, 'o', 'obj', '')] : [];
  const ikke = nekt ? [T('ikke', 'n', 'neg', 'På norsk står «ikke» etter det bøyde verbet.')] : [];
  const tidTok = tid === 'prt' ? [T('i går', 't', 'tid', '')] : [];
  const subj = T(v.type === 'W' ? 'det' : p.nb, 's', 'subj', v.type === 'W' ? 'Norsk trenger «det». Spansk har ingenting her.' : '');
  // ekte pronomen-objekt flyttes foran «ikke» bare uten hjelpeverb og uten partikkel
  const inf = () => T(n.inf, 'v', 'verb', 'Infinitiv.');
  const hoved = (fin, aux, rest) => {           // fin: bøyd verb, aux: ord mellom, rest: resten
    const mid = [...ikke];
    if (tid === 'imf') return [T('Før', 't', 'tid', ''), fin, subj, ...mid, ...aux, ...rest];
    return spm ? [fin, subj, ...mid, ...aux, ...rest] : [subj, fin, ...mid, ...aux, ...rest];
  };
  const halvrest = [...reflTok, ...haleTok.filter(() => true), ...klTok, ...objTok, ...tidTok];
  // pronomenobjekt foran partikkel, men etter preposisjon/infinitivshale
  const PREP = new Set(['på', 'om', 'etter', 'til', 'i', 'av', 'med', 'for', 'ha', 'seg']);
  if (klTok.length && haleTok.length && !PREP.has(hale.at(-1))) {
    halvrest.length = 0; halvrest.push(...reflTok, ...klTok, ...haleTok, ...tidTok);
  }
  let nb;
  if (tid === 'pre' || tid === 'prt') {
    const f = T(tid === 'pre' ? n.pre : n.prt, 'v', 'verb', `${n.inf} i ${tid === 'pre' ? 'presens' : 'preteritum'}.`);
    const lett = [...reflTok, ...(haleTok.length ? [] : klTok)];
    const rest = [...(haleTok.length && klTok.length && !PREP.has(hale.at(-1)) ? [...klTok, ...haleTok] : [...haleTok, ...(haleTok.length ? klTok : [])]), ...objTok, ...tidTok];
    nb = spm ? [f, subj, ...lett, ...ikke, ...rest] : [subj, f, ...lett, ...ikke, ...rest];
  } else if (tid === 'imf') nb = hoved(T('pleide', 'v', 'verb', '«Pleide å» viser vane i fortid.'), [T('å', 'v', 'verb', '')], [inf(), ...halvrest]);
  else if (tid === 'prf') nb = hoved(T('har', 'a', 'aux', 'Hjelpeverb.'), [], [T(n.part, 'v', 'verb', 'Partisipp av ' + n.inf + '.'), ...halvrest]);
  else if (tid === 'fut') nb = hoved(T('skal', 'a', 'aux', 'Framtid.'), [], [inf(), ...halvrest]);
  else if (tid === 'fut2') nb = hoved(T('kommer', 'v', 'verb', 'Framtid.'), [T('til å', 'v', 'verb', '')], [inf(), ...halvrest]);
  else if (tid === 'con') nb = hoved(T('ville', 'v', 'verb', 'Tenkt handling.'), [], [T(n.part, 'v', 'verb', ''), ...halvrest]);
  else if (tid === 'can' || tid === 'must' || tid === 'want') nb = hoved(T({ can: 'kan', must: 'må', want: 'vil' }[tid], 'a', 'aux', 'Modalverb.'), [], [inf(), ...halvrest]);
  else if (tid === 'prog') nb = hoved(T('holder', 'a', 'aux', ''), [T('på å', 'a', 'aux', '')], [inf(), ...halvrest]);
  else if (tid === 'sub') {
    const led = [T('at', 'q', 'bind', ''), subj, ...ikke, T('skal', 'v', 'aux', ''), inf(), ...halvrest];
    nb = spm ? [T('Vil', 'w', 'aux', ''), T('læreren', 'x', 'subj', ''), ...led] : [T('Læreren', 'x', 'subj', ''), T('vil', 'w', 'aux', ''), ...led];
  } else if (tid === 'imp') nb = nekt ? [T('ikke', 'n', 'neg', ''), T(n.imp, 'v', 'verb', 'Imperativ.'), ...halvrest.filter(t => t.k !== 't')] : [T(n.imp, 'v', 'verb', 'Imperativ.'), ...halvrest];

  // ---------- spansk ----------
  const kOrd = [];
  const rTok = e.refl ? p.eskl : null;
  const rk = nbRefl ? 'r' : 'v';
  if (rTok) kOrd.push({ t: rTok, k: rk });
  if (kl) kOrd.push({ t: kl.es, k: 'o' });
  const klFor = kOrd.map(x => T(x.t, x.k, 'pron', x.k === 'o' ? `«${x.t}» betyr ${kl.nb} og står foran det bøyde verbet.` : `«${x.t}» hører til ${e.inf}se og følger personen (${p.navn}).`));
  const no = nekt ? [T('no', 'n', 'neg', 'No står rett foran verbet og pronomenene.')] : [];
  const halE = e.hale ? [T(e.hale, 'v', 'verb', 'Fast del av «' + v.es.word + '».')] : [];
  const objE = kompEs ? [T(kompEs, 'o', 'obj', /^(a|al) /.test(kompEs) && v.type === 'T' ? 'Objektet er en bestemt person (eller et kjært dyr), derfor «a».' : '')] : [];
  const subE = v.type === 'W' ? [] : [T(p.es, 's', 'subj', p.id === 4 ? 'Usted tas ofte med for å vise høflighet.' : 'Kan sløyfes. Verbendelsen viser hvem det er.', { ghost: true })];
  const C = e.c, i = p.i;
  const vb = (f, why) => T(f, 'v', 'verb', why);
  const hengt = (base, why) => vb(ES.heng(base, kOrd.map(x => x.t)), why + (kOrd.length ? ` Pronomenet ${kOrd.map(x => x.t).join(' + ')} henges på.` : ''));
  const rest = [...halE, ...objE, ...(tid === 'prt' ? [T('ayer', 't', 'tid', '')] : [])];
  let es;
  const enkel = f => [...subE, ...no, ...klFor, vb(f, `${e.inf} i ${TN[tid]}, ${pnavn}.`), ...rest];
  const med = (aux, why, led) => [...subE, ...no, T(aux, 'a', 'aux', why), ...led, ...rest];
  const F = { pre: 'pre', prt: 'prt', imf: 'imf', fut2: 'fut', con: 'con' };
  if (F[tid]) {
    es = enkel(C[F[tid]][i]);
    if (tid === 'imf') es = [T('Antes', 't', 'tid', ''), ...es];
  } else if (tid === 'prf') es = [...subE, ...no, ...klFor, T(HJ.haber[i], 'a', 'aux', `haber i presens, ${pnavn}.`), vb(C.part, `Partisipp av ${e.inf}. Bøyes ikke etter haber.`), ...rest];
  else if (tid === 'fut') es = med(HJ.ir[i] + ' a', `ir i presens, ${pnavn}, + a.`, [hengt(e.inf, 'Infinitiv etter ir a.')]);
  else if (tid === 'can') es = med(HJ.poder[i], `poder i presens, ${pnavn}.`, [hengt(e.inf, 'Infinitiv etter poder.')]);
  else if (tid === 'must') es = med(HJ.tener[i] + ' que', `tener i presens, ${pnavn}, + que.`, [hengt(e.inf, 'Infinitiv etter tener que.')]);
  else if (tid === 'want') es = med(HJ.querer[i], `querer i presens, ${pnavn}.`, [hengt(e.inf, 'Infinitiv etter querer.')]);
  else if (tid === 'prog') es = med(HJ.estar[i], `estar i presens, ${pnavn}.`, [hengt(C.ger, `Gerundium av ${e.inf}.`)]);
  else if (tid === 'sub') es = [T('El profesor', 'x', 'subj', ''), T('quiere', 'w', 'aux', ''), T('que', 'q', 'bind', 'Kan aldri sløyfes.'), ...subE, ...no, ...klFor, vb(C.sub[i], `${e.inf} i konjunktiv presens, ${pnavn}.`), ...rest];
  else if (tid === 'imp') {
    const f = ES.imperativ(e, p.imp, nekt);
    if (nekt) es = [...no, ...klFor, vb(f, 'Nektende imperativ er lik konjunktiv.'), ...rest];
    else es = [hengt(v.es.word === 'irse' && p.imp === 'vosotros' ? 'id' : f, `Imperativ av ${e.inf}, ${p.es}.`), ...rest];
  }

  // ---------- framgangsmåte ----------
  if (v.type !== 'W' && tid !== 'imp') steg.push(`Sløyf «${p.es}». Spanske verb viser personen i endelsen.`);
  const vt = es.find(t => t.r === 'verb');
  const at = es.find(t => t.r === 'aux' && t.k === 'a');
  if (at) steg.push(`Bøy hjelpeverbet for ${p.navn}: <b>${at.t}</b>. Hovedverbet bøyes ikke: <b>${vt.t}</b>.`);
  else steg.push(`Bøy <i>${v.es.word}</i> i ${TN[tid]} for ${tid === 'imp' ? p.es : p.navn}: <b>${vt.t}</b>.`);
  if (e.refl && tid !== 'imp') steg.push(`Verbet er refleksivt, så pronomenet følger personen: <b>${rTok}</b>.`);
  if (kl) steg.push(/^(fut|can|must|want|prog)$/.test(tid) || (tid === 'imp' && !nekt) ? `Heng <b>${kl.es}</b> på slutten av verbet.` : `Sett <b>${kl.es}</b> foran verbet. På norsk står det etter.`);
  if (nekt) steg.push(`Sett <b>no</b> foran ${kl || (e.refl && tid !== 'imp') ? 'pronomen og verb' : 'verbet'}.`);
  if (kompEs && /^(a|al) /.test(kompEs) && v.type === 'T') steg.push(`Objektet er en person, så det får <b>a</b> foran.`);
  if (/ (på|etter|om)$/.test(v.nb.word) && !e.hale && kompEs && !/^(a|en|de|con|por) /.test(kompEs)) steg.push(`Ikke oversett «${n.hale.at(-1)}». Det ligger i verbet <i>${v.es.word}</i>.`);
  if (tid === 'sub') steg.push('Ønsket gjelder en annen person, derfor <b>que</b> + konjunktiv.');
  return ferdig(nb, es, tid === 'imp' ? '!' : spm ? '?' : '.', steg);
}

function byggGustar(v, n, e, o, p, komp) {
  const tid = o.tid || 'pre', { nekt, spm } = o, C = e.c;
  const pl = /^(los|las|dos|tres) /.test(komp.es);
  const idx = pl ? 5 : 2;
  const F = { pre: 'pre', prt: 'prt', imf: 'imf', fut2: 'fut', con: 'con' };
  const HAB = pl ? 'han' : 'ha';
  const ikke = nekt ? [T('ikke', 'n', 'neg', 'Etter det bøyde verbet.')] : [];
  const reflIdx = n.hale.indexOf('seg');
  const hale = n.hale.map(h => h === 'seg' ? T(p.refl, 'v', 'pron', '') : T(h, 'v', 'verb', ''));
  const shift = reflIdx === 0 ? [hale.shift()] : [];
  const subj = T(p.nb, 's', 'subj', 'På norsk er personen subjekt.');
  const obj = T(komp.nb, 'o', 'obj', 'På norsk er dette objekt.');
  const mk = (fin, r, foran) => {
    const kj = foran ? [T('Før', 't', 'tid', ''), fin, subj] : spm ? [fin, subj] : [subj, fin];
    return [...kj, ...(r.length ? [] : shift), ...ikke, ...r, ...(r.length ? shift : []), ...hale, obj, ...(tid === 'prt' ? [T('i går', 't', 'tid', '')] : [])];
  };
  const nb = tid === 'pre' ? mk(T(n.pre, 'v', 'verb', ''), []) : tid === 'prt' ? mk(T(n.prt, 'v', 'verb', ''), [])
    : tid === 'prf' ? mk(T('har', 'a', 'aux', ''), [T(n.part, 'v', 'verb', '')])
      : tid === 'imf' ? mk(T('pleide', 'v', 'verb', ''), [T('å', 'v', 'verb', ''), T(n.inf, 'v', 'verb', '')], true)
        : tid === 'fut2' ? mk(T('kommer', 'v', 'verb', ''), [T('til å', 'v', 'verb', ''), T(n.inf, 'v', 'verb', '')])
          : mk(T('ville', 'v', 'verb', ''), [T(n.part, 'v', 'verb', '')]);
  const why = `Står i ${pl ? 'flertall' : 'entall'} fordi «${komp.es}» er subjekt på spansk.`;
  const es = [
    ...(tid === 'imf' ? [T('Antes', 't', 'tid', '')] : []),
    T(p.amí, 's', 'subj', 'Tas med for å understreke hvem. Kan sløyfes.', { ghost: true }),
    ...(nekt ? [T('no', 'n', 'neg', 'Foran pronomenet.')] : []),
    T(p.dat, 's', 'pron', `Indirekte objekt: for ${p.navn === 'jeg' ? 'meg' : p.refl === 'seg' ? 'ham/henne/dem' : p.refl}. Det er dette som sier hvem.`),
    ...(tid === 'prf' ? [T(HAB, 'a', 'aux', why), T(C.part, 'v', 'verb', 'Partisipp.')] : [T(C[F[tid]][idx], 'v', 'verb', why)]),
    T(komp.es, 'o', 'obj', 'Subjekt på spansk. Får bestemt artikkel når det gjelder noe generelt.'),
    ...(tid === 'prt' ? [T('ayer', 't', 'tid', '')] : []),
  ];
  const steg = [`Snu setningen: «${komp.nb}» blir subjekt på spansk.`, `Personen (${p.nb}) blir til <b>${p.dat}</b> foran verbet. «${p.amí}» er bare for ekstra trykk.`,
  `Bøy ${e.inf} etter «${komp.es}»: ${pl ? 'flertall' : 'entall'}, altså <b>${es.find(t => t.r === (tid === 'prf' ? 'aux' : 'verb')).t}</b>.`];
  if (nekt) steg.push('Sett <b>no</b> helt foran: no ' + p.dat + ' …');
  return ferdig(nb, es, spm ? '?' : '.', steg);
}

// ---------- substantiv ----------
export const RAMMER = [
  { id: 'se', navn: 'Jeg ser …', bare: 1 }, { id: 'trenge', navn: 'Jeg trenger …', bare: 1 }, { id: 'like', navn: 'Jeg liker …', best: 1 },
  { id: 'hvor', navn: 'Hvor er …?', best: 1 }, { id: 'om', navn: 'Vi snakker om …', bare: 1 }, { id: 'er', navn: '… er …', best: 1, adj: 1 },
];
export const BESTEMT = [
  { id: 'ub', navn: 'en / ei / et' }, { id: 'best', navn: 'bestemt' }, { id: 'min', navn: 'min' }, { id: 'denne', navn: 'denne' }, { id: 'mange', navn: 'mange' }, { id: 'ingen', navn: 'uten artikkel' },
];
export function nounValg(v, o) {
  const s = NB.subst(v.nb.word, v.nb.d);
  const masse = !!(v.nb.d.unc || v.es.d.unc);
  const kanPl = s.harFlertall && !!s.pl && !!s.dp && !!(v.es.d.pl || !masse) && !v.es.d.unc && (!!v.es.d.pl || !/ (?!de |del |a |al |para |en |sin |con )/.test(v.es.word));
  const r = RAMMER.find(x => x.id === (o.ramme || 'trenge'));
  let best = BESTEMT.map(b => b.id).filter(b => !(r.best && ['ub', 'ingen', 'mange'].includes(b)));
  if (masse) best = best.filter(b => b !== 'ub' && b !== 'mange');
  if (!masse && !o.pl) best = best.filter(b => b !== 'ingen');
  if (o.pl) best = best.filter(b => b !== 'ub'); else best = best.filter(b => b !== 'mange');
  return { kanPl, masse, best };
}
export function byggNoun(v, o0) {
  const o = { ramme: 'trenge', best: 'ub', ...o0 };
  const val = nounValg(v, o);
  if (!val.kanPl) o.pl = false;
  const tillatt = nounValg(v, o).best;
  if (!tillatt.includes(o.best)) o.best = tillatt[0];
  const per = !!(v.es.d.per || v.nb.d.per);
  const sett = SETT_ADJ[per ? 'person' : 'ting'];
  let a = o.adj >= 0 && o.adj != null ? sett[o.adj] : null;
  if (o.ramme === 'er' && !a) a = sett[0];
  const inni = o.ramme === 'er' ? null : a;
  const s = NB.subst(v.nb.word, v.nb.d);
  const ge = v.es.d.g && v.es.d.g[0] === 'f' ? 'f' : 'm';
  const pl = !!o.pl, why = {};
  const nF = NB.frase(s, o.best, pl, inni).map(x => T(x.t, x.r === 'noun' ? 'o' : x.r === 'adj' ? 'j' : 'd', x.r === 'noun' ? 'noun' : x.r, x.r === 'noun' ? `${s.w}: ${pl ? 'flertall' : 'entall'}${['best', 'min', 'denne'].includes(o.best) ? ', bestemt' : ''}.` : x.r === 'adj' ? 'Adjektivet står foran på norsk.' : ''));
  const ord = pl ? v.es.d.pl || ES.flertall(v.es.word) : v.es.word;
  const art = ES.artikkel(o.best, ge, pl, ord);
  const fmtA = art && ge === 'f' && !pl && ['un', 'el'].includes(art);
  const eF = [
    ...(art ? [T(art, 'd', 'art', fmtA ? `${v.es.word} er hunkjønn, men begynner på trykksterk a-. Derfor «${art}» i entall.` : `${ge === 'f' ? 'Hunkjønn' : 'Hankjønn'}, ${pl ? 'flertall' : 'entall'}, som ${ord}.`)] : []),
    T(ord, 'o', 'noun', `${ge === 'f' ? 'Hunkjønn' : 'Hankjønn'}, ${pl ? 'flertall' : 'entall'}.`),
    ...(inni ? [T(ES.adj(inni[3], ge, pl), 'j', 'adj', `${inni[3]} bøyd i ${ge === 'f' ? 'hunkjønn' : 'hankjønn'} ${pl ? 'flertall' : 'entall'}. Står etter substantivet.`)] : []),
  ];
  // norsk bestemthetsendelse kobles til artikkel på spansk når norsk ikke har eget ord
  if (!nF.some(t => t.k === 'd') && eF.some(t => t.k === 'd')) eF.filter(t => t.k === 'd').forEach(t => { t.k = 'o'; });
  const steg = [];
  if (art) steg.push(`<i>${v.es.word}</i> er ${ge === 'f' ? 'hunkjønn' : 'hankjønn'}, så det heter <b>${art} ${ord}</b>${fmtA ? ' (el/un på grunn av trykksterk a, men adjektivet er fortsatt hunkjønn)' : ''}.`);
  if (['best'].includes(o.best)) steg.push(`Norsk henger bestemt form på slutten (${pl ? s.dp : s.ds}). Spansk setter artikkelen foran.`);
  if (inni) steg.push(`Adjektivet flyttes bak substantivet og samsvarer: <b>${ES.adj(inni[3], ge, pl)}</b>.`);
  let nb, es, tegn = '.';
  const J = T('Jeg', 's', 'subj', ''), yo = T('yo', 's', 'subj', 'Kan sløyfes.', { ghost: true });
  if (o.ramme === 'se') {
    const persA = per && o.best !== 'ingen' && o.best !== 'ub' ? [T('a', 'd', 'bind', 'Personlig a foran bestemte personer.')] : [];
    nb = [J, T('ser', 'v', 'verb', ''), ...nF]; es = [yo, T('veo', 'v', 'verb', 'ver i presens, jeg-form.'), ...persA, ...eF];
    if (persA.length) steg.push('Objektet er en bestemt person: sett <b>a</b> foran.');
  } else if (o.ramme === 'trenge') {
    const persA = per && o.best !== 'ingen' && o.best !== 'ub' && o.best !== 'mange' ? [T('a', 'd', 'bind', 'Personlig a foran bestemte personer.')] : [];
    nb = [J, T('trenger', 'v', 'verb', ''), ...nF]; es = [yo, T('necesito', 'v', 'verb', 'necesitar i presens, jeg-form.'), ...persA, ...eF];
  } else if (o.ramme === 'like') {
    nb = [J, T('liker', 'v', 'verb', ''), ...nF]; es = [T('a mí', 's', 'subj', 'Kan sløyfes.', { ghost: true }), T('me', 's', 'pron', 'For meg.'), T(pl ? 'gustan' : 'gusta', 'v', 'verb', `Samsvarer med ${ord}.`), ...eF];
    steg.unshift(`Snu setningen: <b>${ord}</b> er subjekt, derfor <b>${pl ? 'gustan' : 'gusta'}</b>.`);
  } else if (o.ramme === 'hvor') {
    nb = [T('Hvor', 'q', 'bind', ''), T('er', 'v', 'verb', ''), ...nF]; es = [T('Dónde', 'q', 'bind', 'Aksent i spørsmål.'), T(pl ? 'están' : 'está', 'v', 'verb', 'Sted krever estar.'), ...eF]; tegn = '?';
    steg.push('Hvor noe er: bruk <b>estar</b>, ikke ser.');
  } else if (o.ramme === 'om') {
    nb = [T('Vi', 's', 'subj', ''), T('snakker', 'v', 'verb', ''), T('om', 'p', 'bind', ''), ...nF]; es = [T('nosotros', 's', 'subj', 'Kan sløyfes.', { ghost: true }), T('hablamos', 'v', 'verb', 'hablar i presens, vi-form.'), T('de', 'p', 'bind', ''), ...eF];
  } else {
    const est = a[3] === 'cansado';
    const na = pl ? a[2] : s.nk ? a[1] : a[0];
    nb = [...nF, T('er', 'v', 'verb', ''), T(na, 'j', 'adj', '')]; es = [...eF, T(est ? (pl ? 'están' : 'está') : (pl ? 'son' : 'es'), 'v', 'verb', est ? 'Tilstand: estar.' : 'Egenskap: ser.'), T(ES.adj(a[3], ge, pl), 'j', 'adj', `Samsvarer med ${ord}.`)];
    steg.push(est ? 'Tilstand her og nå: bruk <b>estar</b>.' : 'Egenskap: bruk <b>ser</b>.');
    steg.push(`Adjektivet samsvarer også etter verbet: <b>${ES.adj(a[3], ge, pl)}</b>.`);
  }
  return { ...ferdig(nb, es, tegn, steg), valgt: o };
}

// ---------- adjektiv ----------
export const ADJR = [{ id: 'er', navn: 'er …' }, { id: 'har', navn: 'en … ' }, { id: 'veldig', navn: 'veldig …' }, { id: 'komp', navn: 'mer enn' }, { id: 'sup', navn: 'mest av alle' }];
const IRR = { bueno: 'mejor', malo: 'peor' };
export function byggAdj(v, o) {
  const N = NAVN[o.navn ?? 0], pl = !!o.pl, r = o.ramme || 'er';
  const A = NB.adjektiv(v.nb.word, v.nb.d);
  const kop = v.kopula === 'estar' || (v.kopula === 'begge' && o.estar) ? 'estar' : 'ser';
  const K = kop === 'estar' ? (pl ? 'están' : 'está') : (pl ? 'son' : 'es');
  const ea = ES.adj(v.es.word, N.ges, pl, v.es.d);
  const nbSub = T(pl ? N.nb[3] : N.nb[1], 'o', 'noun', '');
  const art = ES.artikkel('best', N.ges, pl, N.es[0]);
  const esSub = [T(art, 'o', 'art', ''), T(N.es[pl ? 1 : 0], 'o', 'noun', N.ges === 'f' ? 'Hunkjønn.' : 'Hankjønn.')];
  const na = pl ? A.pl : N.gnb === 'n' ? A.n : A.m;
  const kw = kop === 'estar' ? 'Tilstand: estar.' : 'Egenskap: ser.';
  const ew = `${v.es.word} bøyd i ${N.ges === 'f' ? 'hunkjønn' : 'hankjønn'} ${pl ? 'flertall' : 'entall'}.`;
  const steg = []; let nb, es;
  const er = T('er', 'v', 'verb', ''), kt = T(K, 'v', 'verb', kw);
  const kopsteg = `${kop === 'estar' ? 'Tilstand' : 'Egenskap'}: bruk <b>${K}</b> (${kop}).`;
  const sam = `Bøy ${v.es.word} etter ${N.es[pl ? 1 : 0]}: <b>${ea}</b>.`;
  if (r === 'er') { nb = [nbSub, er, T(na, 'j', 'adj', '')]; es = [...esSub, kt, T(ea, 'j', 'adj', ew)]; steg.push(kopsteg, sam); }
  else if (r === 'veldig') { nb = [nbSub, er, T('veldig', 'g', 'adv', ''), T(na, 'j', 'adj', '')]; es = [...esSub, kt, T('muy', 'g', 'adv', 'Muy foran adjektiv, aldri mucho.'), T(ea, 'j', 'adj', ew)]; steg.push(kopsteg, 'Veldig foran adjektiv er <b>muy</b>.', sam); }
  else if (r === 'har') {
    const foran = v.plass === 'f';
    const gf = foran && N.ges === 'm' && !pl && /^(primero|tercero)$/.test(v.es.word) ? v.es.word.slice(0, -1) : ea;
    const ord = [T(N.es[pl ? 1 : 0], 'o', 'noun', ''), T(gf, 'j', 'adj', ew)];
    const best = foran; // første, siste: bestemt form
    nb = [T('Jeg', 's', 'subj', ''), T('ser', 'v', 'verb', ''), ...(best ? [T(pl ? 'de' : N.gnb === 'n' ? 'det' : 'den', 'd', 'art', '')] : pl ? [] : [T(N.gnb === 'n' ? 'et' : N.gnb === 'f' ? 'ei' : 'en', 'd', 'art', '')]), T(best ? A.pl : na, 'j', 'adj', 'Foran substantivet på norsk.'), T(N.nb[best ? (pl ? 3 : 1) : pl ? 2 : 0], 'o', 'noun', '')];
    es = [T('yo', 's', 'subj', 'Kan sløyfes.', { ghost: true }), T('veo', 'v', 'verb', 'ver i presens, jeg-form.'), ...(best && N.per ? [T('a', 'd', 'bind', 'Personlig a.')] : []), ...(best || !pl ? [T(ES.artikkel(best ? 'best' : 'ub', N.ges, pl, N.es[0]), 'd', 'art', '')] : []), ...(foran ? ord.reverse() : ord)];
    steg.push(foran ? `<i>${v.es.word}</i> står foran substantivet.` : 'Sett adjektivet etter substantivet.', sam);
  } else {
    const uregelrett = IRR[v.es.word];
    const u = uregelrett ? uregelrett + (pl ? 'es' : '') : null;
    if (r === 'komp') {
      const N2 = NAVN[((o.navn ?? 0) + (N.per ? (o.navn === 5 ? 1 : -1) : 1)) % NAVN.length];
      nb = [nbSub, er, T(A.comp, 'j', 'adj', ''), T('enn', 'q', 'bind', ''), T(N2.nb[1], 'x', 'noun', '')];
      es = [...esSub, kt, ...(u ? [T(u, 'j', 'adj', 'Uregelrett komparativ.')] : [T('más', 'j', 'adv', 'mer'), T(ea, 'j', 'adj', ew)]), T('que', 'q', 'bind', 'enn'), T(ES.artikkel('best', N2.ges, false, N2.es[0]) + ' ' + N2.es[0], 'x', 'noun', '')];
      steg.push(u ? `Uregelrett: <b>${u}</b>, ikke «más ${ea}».` : 'Norsk bøyer adjektivet. Spansk setter <b>más</b> foran.', '«Enn» blir <b>que</b>.', u ? kopsteg : sam);
    } else {
      nb = [T('Dette', 's', 'subj', ''), er, T(pl ? 'de' : N.gnb === 'n' ? 'det' : 'den', 'd', 'art', ''), T(A.supd, 'j', 'adj', ''), T(N.nb[pl ? 3 : 1], 'o', 'noun', '')];
      es = [T(pl ? (N.ges === 'f' ? 'Estas' : 'Estos') : N.ges === 'f' ? 'Esta' : 'Este', 's', 'subj', ''), T(pl ? 'son' : 'es', 'v', 'verb', ''), T(art, 'd', 'art', ''), ...(u ? [T(u, 'j', 'adj', 'Uregelrett superlativ.'), T(N.es[pl ? 1 : 0], 'o', 'noun', '')] : [T(N.es[pl ? 1 : 0], 'o', 'noun', ''), T('más', 'j', 'adv', 'mest'), T(ea, 'j', 'adj', ew)])];
      steg.push(u ? `Uregelrett: <b>${art} ${u}</b>.` : `Superlativ: <b>${art}</b> + substantiv + <b>más</b> + adjektiv.`, u ? 'Det står foran substantivet.' : sam);
    }
  }
  if (v.kopula === 'begge' && ['er', 'veldig'].includes(r)) steg.push(v.merknad);
  return ferdig(nb, es, '.', steg);
}
export function byggAdv(v) {
  return ferdig([T('Hun', 's', 'subj', ''), T('gjorde', 'v', 'verb', ''), T('det', 'o', 'pron', ''), T(v.nb.word, 'j', 'adv', '')],
    [T('ella', 's', 'subj', 'Kan sløyfes.', { ghost: true }), T('lo', 'o', 'pron', 'Foran verbet.'), T('hizo', 'v', 'verb', 'hacer i preteritum.'), T(v.es.word, 'j', 'adv', 'Adjektivets hunkjønnsform + -mente.')], '.', ['Adverbet står etter verbet, som på norsk.', 'Adverb bøyes aldri.']);
}

// ---------- ferdigstilling ----------
const stor = s => s.replace(/^(\p{L})/u, c => c.toUpperCase());
function ferdig(nb, es, tegn, steg) {
  nb = nb.map(t => ({ ...t })); es = es.map(t => ({ ...t }));
  // a + el, de + el
  for (let i = 0; i < es.length - 1; i++) {
    const a = es[i], b = es[i + 1];
    if ((/(^| )(a|de|con|en)$/.test(a.t)) && /^el( |$)/.test(b.t) && /(^| )(a|de)$/.test(a.t)) {
      const w = a.t.endsWith('de') ? 'del' : 'al';
      a.t = a.t.replace(/(a|de)$/, w); a.why = (a.why || '') + ` ${w === 'al' ? 'a + el blir al.' : 'de + el blir del.'}`;
      b.t = b.t.replace(/^el ?/, '');
    }
  }
  es = es.filter(t => t.t);
  nb[0].t = stor(nb[0].t);
  es[0].t = stor(es[0].t); // sløyfbart subjekt først: bare det får stor forbokstav i visningen
  const tekst = L => L.filter(t => !t.ghost).map(t => t.t).join(' ');
  const pre = tegn === '?' ? '¿' : tegn === '!' ? '¡' : '';
  return { nb, es, tegn, nbTekst: tekst(nb) + tegn, esTekst: pre + stor(tekst(es)) + tegn, steg };
}
export const eksempel = (x) => {
  const t = (L) => L.map(b => b.t).join(' ');
  return { nb: x.nb.map(b => T(b.t, String(b.k), '', '')), es: x.es.map(b => { const g = /^([¿¡]?)\((.+)\)([?.!]?)$/.exec(b.t); return T(g ? g[1] + g[2] + g[3] : b.t, String(b.k), '', '', g ? { ghost: true } : {}); }), nbTekst: t(x.nb).replace(/[()]/g, ''), esTekst: rens(t(x.es)), tegn: '', steg: [] };
};
const rens = s => s.replace(/ \([^)]*\)([?.!])/g, '$1').replace(/\([^)]*\) ?/g, '').replace(/ +/g, ' ').trim();

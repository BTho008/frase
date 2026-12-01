// Spansk morfologi: trykk, aksent, kjønn, tall, artikler, trykklette pronomen.
const AKS = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
const UAKS = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' };
export const utenAksent = s => s.replace(/[áéíóú]/g, c => UAKS[c]);

/** Finner vokalkjernene. Returnerer indeksen til den sterkeste vokalen i hver stavelse. */
export function stavelser(w) {
  w = w.toLowerCase();
  const V = 'aeiouáéíóúü', sterk = 'aeoáéó', akSvak = 'íú';
  const kj = [];
  let i = 0;
  const erVok = j => {
    const c = w[j];
    if (c === undefined) return false;
    if (c === 'y') return j === w.length - 1 && j > 0;
    if (c === 'u' && (w[j - 1] === 'q' || (w[j - 1] === 'g' && 'eiéí'.includes(w[j + 1] || ' ')))) return false;
    return V.includes(c);
  };
  while (i < w.length) {
    if (!erVok(i)) { i++; continue; }
    let gr = [i++];
    while (erVok(i)) gr.push(i++);
    // del vokalgruppen i stavelser
    let cur = [gr[0]];
    const S = j => sterk.includes(w[j]), A = j => akSvak.includes(w[j]);
    const lukk = () => {
      const k = cur.find(j => 'áéíóú'.includes(w[j])) ?? cur.find(S) ?? cur.at(-1);
      kj.push(k);
    };
    for (let n = 1; n < gr.length; n++) {
      const p = cur.at(-1), j = gr[n];
      const hiat = (S(p) && S(j)) || A(j) && S(p) || A(p) && S(j) || w[p] === w[j];
      if (hiat) { lukk(); cur = [j]; } else cur.push(j);
    }
    lukk();
  }
  return kj;
}
export function trykk(w) {
  const m = w.search(/[áéíóú]/);
  if (m >= 0) return m;
  const k = stavelser(w);
  if (k.length < 2) return k[0] ?? -1;
  return /[aeiouns]$/.test(w) ? k.at(-2) : k.at(-1);
}
/** Henger pronomen på infinitiv, gerundium eller imperativ og setter aksent når trykket ellers ville flyttet seg. */
export function heng(base, kl) {
  if (!kl.length) return base;
  let b = base;
  if (kl[0] === 'os' && /[aei]d$/.test(b) && b !== 'id') b = b.slice(0, -1);
  const pos = trykk(b === base ? b : b.slice(0, -1) + AKS[b.at(-1)]);
  const raw = b + kl.join('');
  const flat = raw.split('').map((c, i) => (UAKS[c] || c)).join('');
  // hiat-aksent (oír, reír) må beholdes
  if (/[íú]/.test(b[pos] || '') && (/[aeo]/.test(b[pos - 1] || '') || /[aeo]/.test(b[pos + 1] || ''))) return flat.slice(0, pos) + b[pos] + flat.slice(pos + 1);
  if (trykk(flat) === pos) return flat;
  return flat.slice(0, pos) + (AKS[flat[pos]] || flat[pos]) + flat.slice(pos + 1);
}
/** Hunkjønnsord med trykksterk a- først tar el/un i entall. */
export const trykkA = w => /^h?[aá]/.test(w) && trykk(w) <= 1 && 'aá'.includes(w[trykk(w)]);

export function flertall(w) {
  const [h, ...r] = w.split(' ');
  const t = r.length ? ' ' + r.join(' ') : '';
  if (/[aeoáéóiu]$/.test(h)) return h + 's' + t;
  if (/z$/.test(h)) return h.slice(0, -1) + 'ces' + t;
  if (/[íú]$/.test(h)) return h + 'es' + t;
  if (/[áéíóú][ns]$/.test(h)) return utenAksent(h) + 'es' + t;
  if (/[sx]$/.test(h)) return h + t;
  return h + 'es' + t;
}
const NASJ = /(és|án|ón|ín)$/;
export function adj(w, g, pl, d = {}) {
  if (w.includes(' ')) return w;
  let x = w;
  if (g === 'f') x = d.f || (/o$/.test(w) ? w.slice(0, -1) + 'a' : (/dor$|español$/.test(w) || NASJ.test(w) && !/marrón|joven|común/.test(w)) ? utenAksent(w).replace('espanol', 'español') + 'a' : w);
  if (!pl) return x;
  if (g === 'f') return d.fp || flertall(x);
  if (w === 'joven') return 'jóvenes';
  return d.pl && !d.fp && !d.f ? d.pl : d.pl || flertall(w);
}
export const ART = {
  ub: { m: ['un', 'unos'], f: ['una', 'unas'] }, best: { m: ['el', 'los'], f: ['la', 'las'] },
  min: { m: ['mi', 'mis'], f: ['mi', 'mis'] }, denne: { m: ['este', 'estos'], f: ['esta', 'estas'] },
  mange: { m: ['mucho', 'muchos'], f: ['mucha', 'muchas'] },
};
export function artikkel(type, g, pl, neste) {
  if (!ART[type]) return '';
  if (g === 'f' && !pl && (type === 'ub' || type === 'best') && trykkA(neste)) return ART[type].m[0];
  return ART[type][g][pl ? 1 : 0];
}
export const sammentrekk = s => s.replace(/\b([Aa]) el\b(?! [A-ZÁÉÍÓÚ])/g, '$1l').replace(/\b([Dd])e el\b(?! [A-ZÁÉÍÓÚ])/g, '$1el');

const strip = f => f && f.replace(/^(me|te|se|nos|os) /, '');
export function tolkVerb(word, c) {
  const [h, ...r] = word.split(' ');
  const refl = /(ar|er|ir|ír)se$/.test(h);
  const inf = refl ? h.slice(0, -2) : h;
  const k = {};
  for (const [t, v] of Object.entries(c || {})) k[t] = Array.isArray(v) ? v.map(strip) : typeof v === 'string' ? strip(v) : v;
  if (refl && k.ger && /ose$/.test(k.ger)) k.ger = utenAksent(k.ger.slice(0, -2));
  return { inf, refl, hale: r.join(' '), c: k };
}
/** Imperativ. form: tu | usted | vosotros | ustedes */
export function imperativ(v, form, nekt) {
  const s = v.c.sub || [];
  if (nekt) return { tu: s[1], usted: s[2], vosotros: s[4], ustedes: s[5] }[form];
  if (form === 'usted') return s[2];
  if (form === 'ustedes') return s[5];
  if (form === 'vosotros') return v.inf.replace(/r$/, 'd').replace('íd', 'íd');
  const tu = v.c.imp && v.c.imp.tu;
  return tu ? tu.replace(/(te)$/, m => v.refl && !v.c.pre[2].endsWith('te') ? '' : m) : v.c.pre[2];
}

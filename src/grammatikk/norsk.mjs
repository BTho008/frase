// Norsk (bokmål) morfologi: verb, substantiv, adjektiv.
const VOK = /[aeiouyæøå]/;
export function tolkVerb(word, d = {}) {
  const ord = word.replace(/^å /, '').split(' ');
  const inf = ord[0], hale = ord.slice(1);
  const st = inf.replace(/e$/, '');
  return {
    inf, hale, d,
    pre: d.pre || (inf.endsWith('s') ? inf : /e$/.test(inf) ? inf + 'r' : inf + 'r'),
    prt: d.prt || (VOK.test(st.at(-1) || '') ? st + 'dde' : st + (/[^aeiouyæøå]{2}$/.test(st) ? 'et' : /[vg]$/.test(st) ? 'de' : 'te')),
    part: d.part || (VOK.test(st.at(-1) || '') ? st + 'dd' : st + (/[^aeiouyæøå]{2}$/.test(st) ? 'et' : /[vg]$/.test(st) ? 'd' : 't')),
    imp: (d.imp || st).replace(/mm$/, 'm'),
    gjettet: !d.pre || !d.prt || !d.part,
  };
}
export function subst(w, d) {
  const g = d.g || 'm';
  const nk = g[0] === 'n' || g === 'n';
  const slutE = /e$/.test(w);
  const ds = d.ds || [nk ? (slutE ? w + 't' : w + 'et') : (slutE ? w + 'n' : w + 'en')];
  const aForm = ds.find(x => x.endsWith('a'));
  const f = g.includes('f') && !!aForm && (g === 'f' || ds[0] === aForm);
  return {
    w, nk, f, ds: f ? aForm : ds.find(x => !x.endsWith('a')) || ds[0],
    pl: d.pl || (d.unc ? null : nk && !slutE ? w : slutE ? w + 'r' : w + 'er'),
    dp: d.dp || (d.unc ? null : slutE ? w + 'ne' : w + 'ene'),
    harFlertall: !d.unc && (!!d.pl || !d.ds),
  };
}
export function adjektiv(w, d = {}) {
  if (w.includes(' ')) return { m: w, n: w, pl: w, comp: 'mer ' + w, sup: 'mest ' + w, supd: 'mest ' + w };
  const n = d.n || (/(ig|isk|t|e|ende|s)$/.test(w) ? w : /(.)\1$/.test(w) ? w.slice(0, -1) + 't' : VOK.test(w.at(-1)) ? w + (/[åyø]$/.test(w) ? 'tt' : '') : w + 't');
  const pl = d.pl || (/(e|ende|a)$/.test(w) ? w : /(el|en|er)$/.test(w) && w.length > 4 ? w.slice(0, -2).replace(/(.)\1$/, '$1') + w.at(-1) + 'e' : /m$/.test(w) && /om$/.test(w) ? w + 'me' : w + 'e');
  const mer = /(isk|ende|et|ert|s|a|e)$/.test(w) && !d.comp || w.length > 9 && !/(ig|som)$/.test(w);
  const comp = d.comp || (mer ? 'mer ' + w : pl + 're');
  const sup = d.sup || (mer ? 'mest ' + w : /ig$/.test(w) ? w + 'st' : /som$/.test(w) ? w + 'st' : pl.replace(/e$/, '') + 'est');
  const supd = d.supd || (mer ? 'mest ' + pl : sup + 'e');
  return { m: w, n, pl, comp, sup, supd };
}
/** Nominalfrase. type: ub | best | min | denne | mange | ingen */
export function frase(s, type, pl, a) {
  const A = a ? (pl || type === 'best' || type === 'denne' || type === 'min' ? a[2] : s.nk ? a[1] : a[0]) : null;
  const ut = [];
  const ap = () => A && ut.push({ t: A, r: 'adj' });
  if (type === 'ub') { if (!pl) ut.push({ t: s.nk ? 'et' : s.f ? 'ei' : 'en', r: 'art' }); ap(); ut.push({ t: pl ? s.pl : s.w, r: 'noun' }); }
  else if (type === 'ingen') { ap(); ut.push({ t: pl ? s.pl : s.w, r: 'noun' }); }
  else if (type === 'mange') { ut.push({ t: 'mange', r: 'art' }); ap(); ut.push({ t: s.pl, r: 'noun' }); }
  else if (type === 'denne') { ut.push({ t: pl ? 'disse' : s.nk ? 'dette' : 'denne', r: 'art' }); ap(); ut.push({ t: pl ? s.dp : s.ds, r: 'noun' }); }
  else {
    if (A) { ut.push({ t: pl ? 'de' : s.nk ? 'det' : 'den', r: 'art' }); ap(); }
    ut.push({ t: pl ? s.dp : s.ds, r: 'noun' });
    if (type === 'min') ut.push({ t: pl ? 'mine' : s.nk ? 'mitt' : s.f ? 'mi' : 'min', r: 'art' });
  }
  return ut;
}

// Oppslag i ordboka. Brukes av hovedprosessen (Electron) og av utviklingsserveren.
import { DatabaseSync } from 'node:sqlite';

export function norm(s, lang) {
  s = s.toLowerCase().trim();
  if (lang === 'nb') s = s.replace(/å/g, '\x01').replace(/ø/g, '\x02').replace(/æ/g, '\x03');
  s = s.normalize('NFD').replace(/\p{M}/gu, '');
  return s.replace(/\x01/g, 'å').replace(/\x02/g, 'ø').replace(/\x03/g, 'æ').replace(/[¿?¡!.,;:"'«»]/g, '');
}
const PERS = ['jeg', 'du', 'han/hun', 'vi', 'dere', 'de'];
const TENS = { pre: 'presens', prt: 'preteritum', imf: 'imperfektum', fut: 'futurum', con: 'kondisjonalis', sub: 'konjunktiv presens', subi: 'konjunktiv imperfektum' };
export function tagTekst(tag, lang, pos) {
  if (!tag) return '';
  const m = /^(pre|prt|imf|fut|con|sub|subi)([0-5])$/.exec(tag);
  if (m) return `${TENS[m[1]]}, ${PERS[m[2]]}-form`;
  if (tag.startsWith('imp_')) return 'imperativ, ' + { tu: 'tú', usted: 'usted', vosotros: 'vosotros', ustedes: 'ustedes' }[tag.slice(4)];
  return { ger: 'gerundium', part: 'partisipp', pl: 'flertall', f: 'hunkjønn', fp: 'hunkjønn flertall', ds: 'bestemt entall', dp: 'bestemt flertall', pre: 'presens', prt: 'preteritum', imp: 'imperativ', n: 'intetkjønn', comp: 'komparativ', sup: 'superlativ', supd: 'superlativ, bestemt', inf: 'infinitiv' }[tag] || '';
}
function avstand(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return 99;
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const c = [i]; let min = i;
    for (let j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); min = Math.min(min, c[j]); }
    if (min > max) return 99; p = c;
  }
  return p[b.length];
}

export function aapne(fil) {
  const db = new DatabaseSync(fil, { readOnly: true });
  const q = s => db.prepare(s);
  const S = {
    form: q('select l.id,l.lang,l.word,l.pos,l.freq,f.form,f.tag from form f join lemma l on l.id=f.lemma where f.norm=? and f.lang=? order by l.freq desc limit 40'),
    pre: q('select id,lang,word,pos,freq from lemma where norm>=? and norm<? and lang=? order by freq desc limit 30'),
    tr: q(`select l.word from member m join grp g on g.id=m.grp join member x on x.grp=m.grp and x.lang<>m.lang join lemma l on l.id=x.lemma where m.lemma=? group by l.word order by max(g.kind) desc, min(m.ord + x.ord), max(l.freq) desc limit 4`),
    lemma: q('select * from lemma where id=?'),
    grps: q('select g.id,g.kind,m.ord from member m join grp g on g.id=m.grp where m.lemma=?'),
    mem: q('select l.id,l.lang,l.word,l.pos,l.freq,l.data,m.ord from member m join lemma l on l.id=m.lemma where m.grp=? order by m.ord'),
    forms: q('select distinct norm from form where lemma=?'),
    sw: q('select sent from sword where norm=? and lang=? limit 4000'),
    sent: q('select * from sent where id=?'),
    exact: q('select id,pos,freq,word from lemma where norm=? and lang=? order by freq desc'),
    kur: q('select count(*) n, min(m.ord) o from member m join grp g on g.id=m.grp where m.lemma=? and g.kind=2'),
    count: q('select (select count(*) from lemma where lang=\'nb\') nb,(select count(*) from lemma where lang=\'es\') es,(select count(*) from sent) s'),
  };
  let alle = null;
  const oversett = id => S.tr.all(id).map(r => r.word);

  function sok(raa, spraak = 'begge') {
    const tekst = raa.trim().replace(/^å +(?=\S)/i, '').slice(0, 80);
    if (!tekst) return [];
    const uts = [tekst, tekst.replace(/^(el|la|los|las|un|una|en|et|ei) +(?=\S)/i, '')];
    const res = new Map();
    const leggTil = (r, poeng, via) => {
      const k = S.kur.get(r.id); if (k.n) poeng += 1.5 + (k.o === 0 ? 1 : 0) + Math.min(1, k.n / 5);
      const p = poeng + Math.log10((r.freq || 0) + 1);
      const f = res.get(r.id);
      if (!f || f.p < p) res.set(r.id, { id: r.id, lang: r.lang, word: r.word, pos: r.pos, p, via });
    };
    for (const lang of spraak === 'begge' ? ['nb', 'es'] : [spraak]) {
      for (const [i, u] of uts.entries()) {
        if (i && u === tekst) continue;
        const n = norm(u, lang);
        for (const r of S.form.all(n, lang)) {
          const lemma = r.form === r.word, likt = r.form.toLowerCase() === u.toLowerCase();
          leggTil(r, (lemma ? 30 : 24) + (likt ? 6 : 0) - i, lemma ? null : { form: r.form, tag: tagTekst(r.tag, lang, r.pos) });
        }
        if (n.length) for (const r of S.pre.all(n, n + '￿', lang)) leggTil(r, 10 - i - Math.min(6, (r.word.length - n.length) * .25));
      }
    }
    if (res.size < 3 && tekst.length > 3) {
      alle ||= db.prepare('select id,lang,word,norm,pos,freq from lemma where length(word)<22 and freq>3').all();
      const ma = tekst.length > 6 ? 2 : 1;
      for (const r of alle) { if (spraak !== 'begge' && r.lang !== spraak) continue; const d = avstand(norm(tekst, r.lang), r.norm, ma); if (d <= ma) leggTil(r, 4 - d * 2); }
    }
    return [...res.values()].sort((a, b) => b.p - a.p).slice(0, 40).map(r => ({ ...r, tr: oversett(r.id) }));
  }

  function oppslag(id) {
    const l = S.lemma.get(id);
    if (!l) return null;
    const gr = S.grps.all(id).map(g => {
      const m = S.mem.all(g.id).map(x => ({ ...x, data: JSON.parse(x.data) }));
      const tr = m.filter(x => x.lang !== l.lang), syn = m.filter(x => x.lang === l.lang && x.id !== id);
      const score = (g.kind === 2 ? 100 : g.kind === 1 ? 10 : 0) - g.ord * 2 + Math.log10(Math.max(1, ...tr.map(t => t.freq + 1)));
      return { kind: g.kind, tr, syn, score };
    }).filter(g => g.tr.length).sort((a, b) => b.score - a.score);
    const vist = new Set(), ut = [];
    for (const g of gr) {
      const nye = g.tr.filter(t => !vist.has(t.id));
      if (!nye.length) continue;
      nye.forEach(t => vist.add(t.id));
      ut.push({ kind: g.kind, tr: nye, syn: g.syn.filter(s => s.word !== l.word).slice(0, 4).map(s => ({ id: s.id, word: s.word })) });
      if (ut.length >= 8) break;
    }
    const andre = S.exact.all(l.norm, l.lang).filter(r => r.id !== id && r.word === l.word).map(r => ({ id: r.id, pos: r.pos }));
    return { id: l.id, lang: l.lang, word: l.word, pos: l.pos, freq: l.freq, data: JSON.parse(l.data), grupper: ut, andre };
  }

  function setninger(id, antall = 12) {
    const l = S.lemma.get(id); if (!l) return [];
    const o = oppslag(id), treff = new Map();
    const former = l.word.includes(' ') ? [] : S.forms.all(id).map(r => r.norm);
    if (!former.length) {
      const ord = norm(l.word, l.lang).split(' ');
      let mengde = null;
      for (const w of ord) { const s = new Set(S.sw.all(w, l.lang).map(r => r.sent)); mengde = mengde ? new Set([...mengde].filter(x => s.has(x))) : s; }
      for (const s of mengde || []) if (norm(S.sent.get(s)[l.lang], l.lang).includes(norm(l.word, l.lang))) treff.set(s, 1);
    } else for (const f of former) for (const r of S.sw.all(f, l.lang)) treff.set(r.sent, 1);
    const annet = l.lang === 'nb' ? 'es' : 'nb';
    const af = new Set();
    for (const g of o.grupper) for (const t of g.tr) { if (t.word.includes(' ')) t.word.split(' ').filter(w => w.length > 3).forEach(w => af.add(norm(w, annet))); else S.forms.all(t.id).forEach(r => af.add(r.norm)); }
    const ff = new Set(former.length ? former : norm(l.word, l.lang).split(' '));
    const merk = (s, set, lang) => s.split(/([\p{L}\p{M}]+)/u).map((x, i) => i % 2 && set.has(norm(x, lang)) ? { t: x, m: 1 } : { t: x });
    const ut = [];
    for (const sid of treff.keys()) {
      const s = S.sent.get(sid);
      const a = merk(s[l.lang], ff, l.lang), b = merk(s[annet], af, annet);
      const tr = b.some(x => x.m);
      if (!tr && former.length && ['verb', 'noun', 'adj'].includes(l.pos)) continue; // ikke vis andre betydninger av samme form
      const len = s.nb.length;
      ut.push({ id: sid, [l.lang]: a, [annet]: b, direkte: s.direct, nbId: s.nb_id, esId: s.es_id, p: (tr ? 10 : 0) + (s.direct ? 6 : 0) - Math.abs(len - 38) / 12 });
    }
    return ut.sort((x, y) => y.p - x.p).slice(0, antall);
  }

  function analyser(tekst) {
    const biter = tekst.slice(0, 400).split(/([\p{L}\p{M}\d]+)/u);
    const ord = biter.filter((_, i) => i % 2);
    const poeng = { nb: 0, es: 0 };
    for (const w of ord) for (const l of ['nb', 'es']) { const r = S.form.all(norm(w, l), l).filter(r => l === 'nb' || r.form.toLowerCase() === w.toLowerCase() || r.form.length > 3)[0]; if (r) poeng[l] += 1 + Math.log10(r.freq + 1) / 4; }
    if (/[ñáéíóú¿¡]/i.test(tekst)) poeng.es += 2;
    if (/[æøå]/i.test(tekst)) poeng.nb += 3;
    const lang = poeng.es > poeng.nb ? 'es' : 'nb';
    const ut = [];
    for (let i = 0; i < biter.length; i++) {
      if (i % 2 === 0) { if (biter[i].trim()) ut.push({ t: biter[i].trim(), tegn: 1 }); continue; }
      let funn = null, brukt = 1;
      for (let n = 4; n > 1 && !funn; n--) {
        const del = [];
        for (let k = 0; k < n; k++) { if (i + 2 * k >= biter.length || (k && biter[i + 2 * k - 1].trim())) { del.length = 0; break; } del.push(biter[i + 2 * k]); }
        if (del.length !== n) continue;
        const r = S.exact.all(norm(del.join(' '), lang), lang)[0];
        if (r) { funn = { ...r, tag: '' }; brukt = n; }
      }
      const t = biter.slice(i, i + brukt * 2 - 1).join('');
      let kand = [];
      if (!funn && lang === 'es' && /^(el|la|los|las|un|una|unos|unas)$/i.test(t) && S.form.all(norm(biter[i + 2] || '', 'es'), 'es').some(r => ['noun', 'adj', 'num'].includes(r.pos))) { ut.push({ t, word: t, pos: 'det', tag: 'artikkel', tr: [/^u/i.test(t) ? 'ubestemt artikkel' : 'bestemt artikkel'] }); continue; }
      if (!funn && lang === 'nb' && t.toLowerCase() === 'å') { ut.push({ t, word: t, pos: 'particle', tag: 'infinitivsmerke', tr: ['infinitiv'] }); continue; }
      if (!funn) {
        const r = S.form.all(norm(t, lang), lang);
        const p = x => (x.form.toLowerCase() === t.toLowerCase() ? 4 : 0) + (x.form === x.word && x.tag === '' ? 1.2 : 0) + Math.log10(x.freq + 1) * 1.4 + ({ prep: 2, conj: 1.8, pron: 2, det: 1.8, adv: 1.9, name: -1.5, intj: -1.5 }[x.pos] || 0) - (x.pos === 'noun' && x.word.length < 3 ? 3 : 0);
        kand = r.sort((a, b) => p(b) - p(a)); funn = kand[0] || null;
        // «me levanté» hører til levantarse, ikke levantar
        if (lang === 'es' && funn?.pos === 'verb' && /^(me|te|se|nos|os)$/i.test(biter[i - 2] || '')) {
          const rf = S.exact.all(norm(funn.word + 'se', 'es'), 'es').find(x => x.pos === 'verb');
          if (rf) funn = { ...funn, id: rf.id, word: rf.word };
        }
      }
      ut.push(funn ? { t, id: funn.id, word: funn.word, pos: funn.pos, tag: tagTekst(funn.tag, lang, funn.pos), tr: oversett(funn.id), andre: [...new Map(kand.slice(1).filter(k => k.id !== funn.id).map(k => [k.id, { id: k.id, word: k.word, pos: k.pos, tag: tagTekst(k.tag, lang, k.pos) }])).values()].slice(0, 3) } : { t, ukjent: 1 });
      i += (brukt - 1) * 2;
    }
    return { lang, biter: ut };
  }
  const par = (nb, es, pos) => {
    const f = (w, l) => { const r = S.exact.all(norm(w, l), l).find(r => r.pos === pos && r.word === w); return r && S.lemma.get(r.id); };
    const a = f(nb, 'nb'), b = f(es, 'es');
    return a && b ? { nb: { id: a.id, word: a.word, data: JSON.parse(a.data) }, es: { id: b.id, word: b.word, data: JSON.parse(b.data) } } : null;
  };
  return { sok, oppslag, setninger, analyser, par, antall: () => S.count.get() };
}

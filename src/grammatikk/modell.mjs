// Velger byggemåte for et ordpar, eller null når ordet ikke egner seg for automatisk setning.
import * as B from './bygg.mjs';
import { finnVerb } from '../kjerne/verb.mjs';
import { finnAdj } from '../kjerne/ord.mjs';

export function modell(p, pos) {
  if (pos === 'verb') {
    const k = finnVerb(p.nb.word, p.es.word);
    const treff = k && k.es === p.es.word ? k : null;
    const v = { nb: { word: p.nb.word, d: p.nb.data }, es: { word: p.es.word, c: p.es.data.c }, type: treff?.type || 'I', komp: treff && treff.nb === p.nb.word ? treff.komp : treff && treff.type === 'G' ? treff.komp : [], merknad: treff?.merknad || '', kurat: !!treff };
    if (!treff && (p.es.data.tags || []).includes('transitive') && !p.nb.word.includes(' ') && !p.es.word.includes(' ') && !/se$/.test(p.es.word)) { v.type = 'T'; v.komp = [{ nb: 'det', es: 'lo' }]; }
    if (/^(gustarle|encantarle)$/.test(p.es.word)) return null;
    return v.es.c && v.es.c.sub && v.es.c.prt && v.es.c.part && B.tiderFor(v).length ? { slag: 'verb', v } : null;
  }
  if (pos === 'noun') return p.es.data.g && (p.nb.data.g || p.nb.data.ds) && !p.nb.word.includes(' ') && /^[a-zæøåéèêóòôüö-]+$/.test(p.nb.word) && /^[^A-Z]+$/.test(p.es.word) ? { slag: 'noun', v: { nb: { word: p.nb.word, d: p.nb.data }, es: { word: p.es.word, d: p.es.data } } } : null;
  if (pos === 'adj') { if (p.es.word.includes(' ') || p.nb.word.includes(' ')) return null; const k = finnAdj(p.nb.word, p.es.word); const ok = k && k.es === p.es.word; return { slag: 'adj', v: { nb: { word: p.nb.word, d: p.nb.data }, es: { word: p.es.word, d: p.es.data }, kopula: ok ? k.kopula : 'ser', plass: ok ? k.plass : 'e', merknad: ok ? k.merknad : '', kurat: ok } }; }
  if (pos === 'adv' && /mente$/.test(p.es.word) && !p.es.word.includes(' ')) return { slag: 'adv', v: { nb: { word: p.nb.word }, es: { word: p.es.word } } };
  return null;
}

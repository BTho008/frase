import { baand } from './baand.mjs';
import * as B from '../grammatikk/bygg.mjs';
import * as ES from '../grammatikk/spansk.mjs';
import * as NB from '../grammatikk/norsk.mjs';
import { VERB, finnVerb } from '../kjerne/verb.mjs';
import { NAVN, SETT_ADJ } from '../kjerne/ord.mjs';
import { SMAA, finnSmaa } from '../kjerne/smaaord.mjs';
import { modell } from '../grammatikk/modell.mjs';
import { TEMA } from '../kjerne/formuleringer.mjs';

const api = window.frase || new Proxy({}, { get: (_, n) => n === 'kopier' ? t => navigator.clipboard.writeText(t) : n.startsWith('paa') ? () => {} : (...a) => fetch(`/api/${n}?a=${encodeURIComponent(JSON.stringify(a))}`).then(r => r.json()) });
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const lager = { les(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, skriv(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignorer */ } } };
const POS = { noun: 'substantiv', verb: 'verb', adj: 'adjektiv', adv: 'adverb', prep: 'preposisjon', conj: 'konjunksjon', pron: 'pronomen', num: 'tallord', intj: 'utropsord', phrase: 'uttrykk', det: 'bestemmerord', name: 'navn' };
const MERKE = { colloquial: 'muntlig', informal: 'uformelt', slang: 'slang', vulgar: 'vulgært', derogatory: 'nedsettende', formal: 'formelt', archaic: 'gammeldags', obsolete: 'foreldet', dated: 'gammeldags', rare: 'sjeldent', 'Latin-America': 'Latin-Amerika', Spain: 'Spania', Mexico: 'Mexico', Argentina: 'Argentina' };
if (location.search.includes('mac')) document.body.classList.add('mac');

const st = { side: 'ordbok', spraak: 'begge', treff: [], id: null, region: lager.les('region', 'es'), tema: lager.les('tema', 'auto'), sist: lager.les('sist', []), lagret: lager.les('lagret', []) };
document.documentElement.dataset.theme = st.tema;
const hoved = $('#hoved'), liste = $('#liste'), sok = $('#sok');
function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('vis'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('vis'), 1800); }

// ---------- uttale ----------
let stemmer = [];
const hentStemmer = () => { stemmer = window.speechSynthesis?.getVoices() || []; };
hentStemmer(); window.speechSynthesis?.addEventListener?.('voiceschanged', hentStemmer);
function si(tekst, lang) {
  if (!window.speechSynthesis) return toast('Uttale er ikke tilgjengelig her.');
  const kode = lang === 'nb' ? /^(nb|no)/i : /^es/i;
  const v = stemmer.filter(s => kode.test(s.lang));
  const onsket = lang === 'es' ? (st.region === 'la' ? /^es[-_](MX|US|419|AR|CO)/i : /^es[-_]ES/i) : kode;
  const stemme = v.find(s => onsket.test(s.lang)) || v[0];
  if (!stemme) return toast(lang === 'es' ? 'Fant ingen spansk stemme. Legg til spansk tale i innstillingene på maskinen.' : 'Fant ingen norsk stemme. Legg til norsk tale i innstillingene på maskinen.');
  const u = new SpeechSynthesisUtterance(tekst); u.voice = stemme; u.lang = stemme.lang; u.rate = .9;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
const IK = {
  lyd: '<svg viewBox="0 0 20 20"><path d="M3 8v4h3l4 3.5v-11L6 8z" fill="currentColor"/><path d="M13 7.2a4 4 0 0 1 0 5.6M15.2 5a7 7 0 0 1 0 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  stjerne: '<svg viewBox="0 0 20 20"><path d="M10 2.6l2.3 4.7 5.2.8-3.7 3.6.9 5.1-4.7-2.4-4.7 2.4.9-5.1L2.500 8.100l5.200-.800z" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round"/></svg>',
  kopi: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.500"><rect x="7" y="7" width="9" height="10" rx="1.500"/><path d="M13 7V4.500A1.500 1.500 0 0 0 11.500 3h-6A1.500 1.500 0 0 0 4 4.500v7A1.500 1.500 0 0 0 5.500 13H7"/></svg>',
  terning: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.500"><rect x="3" y="3" width="14" height="14" rx="3"/><g fill="currentColor" stroke="none"><circle cx="7" cy="7" r="1.300"/><circle cx="13" cy="13" r="1.300"/><circle cx="10" cy="10" r="1.300"/></g></svg>',
};
document.addEventListener('click', e => {
  const l = e.target.closest('[data-si]'); if (l) { e.stopPropagation(); return si(l.dataset.si, l.dataset.lang); }
  const k = e.target.closest('[data-kopier]'); if (k) { Promise.resolve(api.kopier(k.dataset.kopier)).then(() => toast('Kopiert')); return; }
  const o = e.target.closest('[data-aapne]'); if (o) return aapne(+o.dataset.aapne);
});
const lydKnapp = (t, l) => `<button class="ikon" data-si="${esc(t)}" data-lang="${l}" title="Hør uttalen" aria-label="Hør uttalen av ${esc(t)}">${IK.lyd}</button>`;
const kopiKnapp = t => `<button class="ikon" data-kopier="${esc(t)}" title="Kopier" aria-label="Kopier ${esc(t)}">${IK.kopi}</button>`;
const seg = (navn, valg, valgt) => `<div class="seg" role="radiogroup" aria-label="${esc(navn)}">${valg.map(v => `<button role="radio" aria-checked="${v.id === valgt}" data-v="${esc(v.id)}"${v.tips ? ` title="${esc(v.tips)}"` : ''}>${esc(v.navn)}</button>`).join('')}</div>`;

// ---------- søk ----------
let teller = 0;
async function kjorSok(aapneForste) {
  const q = sok.value; const n = ++teller;
  if (!q.trim()) { st.treff = []; return visListe(); }
  const t = await api.sok(q, st.spraak);
  if (n !== teller) return;
  st.treff = t; visListe();
  if (aapneForste && t[0]) aapne(t[0].id);
}
let tid; sok.addEventListener('input', () => { clearTimeout(tid); tid = setTimeout(() => kjorSok(false), 60); });
sok.addEventListener('keydown', e => {
  const r = [...liste.querySelectorAll('.treff')];
  if (e.key === 'Enter') { clearTimeout(tid); kjorSok(true); }
  if (e.key === 'ArrowDown' && r[0]) { e.preventDefault(); r[0].focus(); }
  if (e.key === 'Escape') { sok.value = ''; kjorSok(); }
});
liste.addEventListener('keydown', e => {
  const r = [...liste.querySelectorAll('.treff')], i = r.indexOf(document.activeElement);
  if (e.key === 'ArrowDown') { e.preventDefault(); r[Math.min(i + 1, r.length - 1)]?.focus(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); i <= 0 ? sok.focus() : r[i - 1].focus(); }
});
const fokusSok = () => { sok.focus(); sok.select(); };
addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); fokusSok(); } });
api.paaFokus(fokusSok);
api.paaSlaaOpp(t => { if (!t) return fokusSok(); if (t.split(/\s+/).length > 3) { visSide('forklar', t); } else { sok.value = t; kjorSok(true); } });
const rad = r => `<button class="treff" role="option" data-aapne="${r.id}" aria-selected="${r.id === st.id}"><span class="lang ${r.lang}">${r.lang === 'nb' ? 'no' : 'es'}</span><span class="o"><b>${esc(r.word)}</b>${r.via ? ` <em>${esc(r.via.form)}${r.via.tag ? ', ' + esc(r.via.tag) : ''}</em>` : ''}<small>${esc((r.tr || []).join(', '))}</small></span></button>`;
function visListe() {
  if (sok.value.trim()) { liste.innerHTML = st.treff.length ? st.treff.map(rad).join('') : `<p class="tom">Ingen treff på «${esc(sok.value)}». Sjekk stavemåten, eller lim inn hele setningen under Forklar setning.</p>`; return; }
  const del = (h, L) => L.length ? `<h2>${h}</h2>${L.map(rad).join('')}` : '';
  liste.innerHTML = del('Lagret', st.lagret) + del('Sist sett på', st.sist.slice(0, 15)) || '<p class="tom">Ord du slår opp, havner her. Trykk på stjerna for å lagre dem til øving.</p>';
}
const SPR = [{ id: 'begge', navn: 'Begge' }, { id: 'nb', navn: 'Norsk' }, { id: 'es', navn: 'Spansk' }];
function visSpraak() { const e = $('#spraak'); e.innerHTML = SPR.map(v => `<button role="radio" aria-checked="${v.id === st.spraak}" data-v="${v.id}">${v.navn}</button>`).join(''); }
$('#spraak').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { st.spraak = b.dataset.v; visSpraak(); kjorSok(); } });

const SIDER = [{ id: 'ordbok', navn: 'Ordbok' }, { id: 'formuleringer', navn: 'Formuleringer' }, { id: 'forklar', navn: 'Forklar setning' }, { id: 'ov', navn: 'Øv' }, { id: 'innst', navn: 'Innstillinger' }];
function visNav() { $('#nav').innerHTML = SIDER.map(s => `<button data-side="${s.id}" ${s.id === st.side ? 'aria-current="page"' : ''}>${s.navn}</button>`).join(''); }
$('#nav').addEventListener('click', e => { const b = e.target.closest('[data-side]'); if (b) visSide(b.dataset.side); });
function visSide(id, arg) {
  st.side = id; visNav(); hoved.scrollTop = 0;
  if (id === 'ordbok') return st.id ? aapne(st.id) : forside();
  ({ formuleringer: sideFormuleringer, forklar: () => sideForklar(arg), ov: sideOv, innst: sideInnst })[id]();
}

// ---------- oppslag ----------
async function aapne(id) {
  const o = await api.oppslag(id);
  if (!o) return;
  st.id = id; st.side = 'ordbok'; visNav();
  const kort = { id, lang: o.lang, word: o.word, pos: o.pos, tr: o.grupper.flatMap(g => g.tr.map(t => t.word)).slice(0, 3) };
  st.sist = [kort, ...st.sist.filter(x => x.id !== id)].slice(0, 30); lager.skriv('sist', st.sist);
  liste.querySelectorAll('.treff').forEach(t => t.setAttribute('aria-selected', t.dataset.aapne == id));
  if (!sok.value.trim()) visListe();
  visOppslag(o, kort);
}
const kjonn = (g, l) => ({ m: l === 'es' ? 'hankjønn (el)' : 'hankjønn (en)', f: l === 'es' ? 'hunkjønn (la)' : 'hunkjønn (ei)', n: 'intetkjønn (et)', mf: l === 'es' ? 'begge kjønn (el/la)' : 'hankjønn/hunkjønn (en/ei)', mn: 'hankjønn/intetkjønn (en/et)' }[g] || '');
function visOppslag(o, kort) {
  const lagret = st.lagret.some(x => x.id === o.id);
  const merker = o.pos === 'verb' ? [] : (o.data.tags || []).map(t => MERKE[t]).filter(Boolean);
  const meta = [POS[o.pos], o.pos === 'noun' ? kjonn(o.data.g, o.lang) : '', ...new Set(merker)].filter(Boolean).join(', ');
  const artES = t => t.pos === 'noun' && t.lang === 'es' && t.data.g && !t.word.startsWith('el ') ? `<i>${t.data.g[0] === 'f' ? (ES.trykkA(t.word) ? 'el' : 'la') : 'el'}</i> ` : t.pos === 'noun' && t.lang === 'nb' && t.data.g ? `<i>${t.data.g[0] === 'n' ? 'et' : 'en'}</i> ` : '';
  hoved.innerHTML = `<article class="oppslag">
    <header><div><h1 lang="${o.lang}">${o.lang === 'nb' && o.pos === 'verb' ? '<span class="aa">å</span> ' : ''}${esc(o.word)}</h1><p class="meta">${esc(meta)}${o.data.ipa ? ` <span class="ipa">${esc(o.data.ipa)}</span>` : ''}</p></div>
      <div class="kn">${lydKnapp(o.word, o.lang)}<button class="ikon stjerne" aria-pressed="${lagret}" title="${lagret ? 'Fjern fra lagret' : 'Lagre ordet'}" aria-label="Lagre ordet">${IK.stjerne}</button></div></header>
    ${o.andre.length ? `<p class="andre">Også: ${o.andre.map(a => `<button class="lenke" data-aapne="${a.id}">${esc(o.word)} (${POS[a.pos]})</button>`).join(' ')}</p>` : ''}
    <section class="betyd" aria-label="Oversettelser">${o.grupper.map((g, gi) => `<div class="gr"><div class="tr">${g.tr.map(t => `<button class="velg" data-g="${gi}" data-t="${t.id}" lang="${t.lang}">${artES(t)}${esc(t.word)}</button>`).join('')}</div>${g.syn.length || g.kind === 0 ? `<p class="syn">${g.syn.length ? 'som i ' + g.syn.map(s => `<button class="lenke" data-aapne="${s.id}">${esc(s.word)}</button>`).join(', ') : ''}${g.kind === 0 ? `<span class="auto" title="Koblet automatisk via felles forklaring i Wiktionary. Kan være upresis.">usikker kobling</span>` : ''}</p>` : ''}</div>`).join('') || '<p>Ingen oversettelse registrert.</p>'}</section>
    <section class="verksted" aria-label="Slik setter du ordet i en setning"></section>
    <section class="ekte" aria-label="Eksempler"></section>
    <section class="boy" aria-label="Bøyning"></section>
  </article>`;
  hoved.scrollTop = 0;
  $('.stjerne', hoved).onclick = e => { const i = st.lagret.findIndex(x => x.id === o.id); if (i >= 0) st.lagret.splice(i, 1); else st.lagret.unshift(kort); lager.skriv('lagret', st.lagret); e.currentTarget.setAttribute('aria-pressed', i < 0); toast(i < 0 ? 'Lagret' : 'Fjernet fra lagret'); visListe(); };
  const velg = t => {
    hoved.querySelectorAll('.velg').forEach(b => b.setAttribute('aria-pressed', b.dataset.t == t.id));
    const selv = { id: o.id, word: o.word, data: o.data, pos: o.pos };
    verksted($('.verksted', hoved), o.lang === 'nb' ? { nb: selv, es: t } : { nb: t, es: selv }, o.pos);
    boyning($('.boy', hoved), o.lang === 'nb' ? selv : t, o.lang === 'nb' ? t : selv, o.pos);
  };
  hoved.querySelectorAll('.velg').forEach(b => {
    b.onclick = () => velg(o.grupper[b.dataset.g].tr.find(t => t.id == b.dataset.t));
    b.ondblclick = () => aapne(+b.dataset.t);
    b.title = 'Vis i setning. Dobbeltklikk for å åpne ordet.';
  });
  // start med oversettelsen som har et håndskrevet mønster, hvis den finnes
  const par = t => o.lang === 'nb' ? [o.word, t.word] : [t.word, o.word];
  const start = o.grupper.flatMap(g => g.tr).find(t => finnSmaa(...par(t)).some(s => s.pos === o.pos)) || o.grupper[0]?.tr[0];
  if (start) velg(start);
  ekte($('.ekte', hoved), o);
}

// ---------- verksted ----------
const PERSADJ = new Set(['snill', 'glad', 'lykkelig', 'trist', 'sint', 'trøtt', 'sliten', 'syk', 'frisk', 'opptatt', 'gift', 'ung', 'smart', 'flink', 'nervøs', 'rik', 'fattig', 'alene', 'pen', 'norsk', 'spansk', 'kjedelig', 'død', 'levende', 'stille', 'redd', 'sulten', 'tørst', 'lat', 'flau']);
function verksted(el, p, pos) {
  const smaa = finnSmaa(p.nb.word, p.es.word).filter(s => s.pos === pos || pos === 'phrase' || s.pos === 'phrase');
  if (smaa.length && pos !== 'verb') return smaaVerksted(el, smaa);
  const m = modell(p, pos);
  if (!m) { el.innerHTML = ''; el.hidden = true; return; }
  el.hidden = false;
  const { slag, v } = m;
  const o = { p: 0, tid: 'pre', nekt: false, spm: false, komp: 0, pron: false, ramme: slag === 'noun' ? 'trenge' : 'er', best: 'ub', pl: false, adj: -1, navn: slag === 'adj' && PERSADJ.has(v.nb.word) ? 5 : 0, estar: false };
  if (slag === 'noun' && B.nounValg(v, o).masse) o.best = 'ingen';
  const tider = slag === 'verb' ? B.tiderFor(v) : [];
  if (tider.length && !tider.some(t => t.id === o.tid)) o.tid = tider[0].id;
  el.innerHTML = `<div class="topp"><h2>Slik setter du det i en setning</h2><div class="kn"><button class="knapp tilf">${IK.terning} Bytt setning</button></div></div>${v.merknad ? `<p class="merknad">${esc(v.merknad)}</p>` : ''}<div class="scene"></div><div class="les"></div><div class="kontroll"></div><div class="steg"></div>${(slag === 'verb' || slag === 'adj') && v.kurat ? '' : '<p class="dus">Satt sammen automatisk. Formen følger reglene, men setningen kan være uvanlig i dagligtale.</p>'}`;
  const tegn = () => {
    const s = slag === 'verb' ? B.byggVerb(v, { ...o, region: st.region }) : slag === 'noun' ? B.byggNoun(v, o) : slag === 'adj' ? B.byggAdj(v, o) : B.byggAdv(v);
    if (s.valgt) Object.assign(o, { best: s.valgt.best, pl: s.valgt.pl });
    baand($('.scene', el), s);
    $('.les', el).innerHTML = `<span lang="es">${esc(s.esTekst)}</span>${lydKnapp(s.esTekst, 'es')}${kopiKnapp(s.esTekst)}`;
    $('.steg', el).innerHTML = `<h3>Slik går du fram</h3><ol>${s.steg.map(x => `<li>${x}</li>`).join('')}</ol>`;
    kontroll();
  };
  const felt = (navn, inner) => `<div class="felt"><span class="fn">${navn}</span>${inner}</div>`;
  const kontroll = () => {
    let h = '';
    if (slag === 'verb') {
      const pers = [0, 1, 2, 3, 5, 6, 7, 4].map(i => B.person(i, st.region)).filter(x => o.tid !== 'imp' || x.imp);
      if (v.type !== 'W') h += felt('Hvem', seg('Hvem', pers.map(x => ({ id: 'p' + x.id, navn: x.navn, tips: x.es })), 'p' + (o.tid === 'imp' && ![1, 4, 6].includes(o.p) ? 1 : o.p)));
      const a = tider.filter(t => t.gr === 'tid'), b = tider.filter(t => t.gr === 'mate');
      h += felt('Når', seg('Når', a.map(t => ({ ...t, id: 't' + t.id, tips: t.es + '. ' + t.tips })), 't' + o.tid));
      if (b.length) h += felt('Måte', seg('Måte', b.map(t => ({ ...t, id: 't' + t.id, tips: t.es + '. ' + t.tips })), 't' + o.tid));
      if (v.komp.length) h += felt(v.type === 'T' || v.type === 'G' ? 'Hva' : 'Resten', seg('Utfylling', v.komp.map((k, i) => ({ id: 'k' + i, navn: k.nb })), 'k' + o.komp));
      const kanPron = v.type === 'T' && B.objPronomen(v.komp[o.komp]);
      h += felt('Type', `<div class="bryt"><button data-b="nekt" aria-pressed="${o.nekt}">ikke</button>${o.tid !== 'imp' && o.tid !== 'imf' ? `<button data-b="spm" aria-pressed="${o.spm}">spørsmål</button>` : ''}${kanPron ? `<button data-b="pron" aria-pressed="${o.pron}" title="Bytt objektet med et pronomen">bruk ${esc(kanPron.nb)}</button>` : ''}</div>`);
      const t = B.TID.find(x => x.id === o.tid); h += `<p class="tidtips"><b>${esc(t.es)}</b>: ${esc(t.tips)}</p>`;
    } else if (slag === 'noun') {
      const val = B.nounValg(v, o), per = v.es.data?.per || v.es.d.per || v.nb.d.per, sett = SETT_ADJ[per ? 'person' : 'ting'];
      h += felt('Setning', seg('Setning', B.RAMMER.map(r => ({ id: 'r' + r.id, navn: r.navn })), 'r' + o.ramme));
      h += felt('Form', seg('Form', B.BESTEMT.filter(b => val.best.includes(b.id)).map(b => ({ id: 'b' + b.id, navn: b.navn })), 'b' + o.best));
      if (val.kanPl) h += felt('Tall', seg('Tall', [{ id: 'l0', navn: 'entall' }, { id: 'l1', navn: 'flertall' }], o.pl ? 'l1' : 'l0'));
      h += felt('Adjektiv', seg('Adjektiv', [...(o.ramme === 'er' ? [] : [{ id: 'a-1', navn: 'uten' }]), ...sett.map((a, i) => ({ id: 'a' + i, navn: a[0] }))], 'a' + (o.ramme === 'er' && o.adj < 0 ? 0 : o.adj)));
    } else if (slag === 'adj') {
      h += felt('Setning', seg('Setning', B.ADJR.map(r => ({ id: 'r' + r.id, navn: r.navn.replace('…', v.nb.word) })), 'r' + o.ramme));
      h += felt('Om', seg('Om', NAVN.map((n, i) => ({ id: 'n' + i, navn: n.nb[0] })), 'n' + o.navn));
      h += felt('Tall', seg('Tall', [{ id: 'l0', navn: 'entall' }, { id: 'l1', navn: 'flertall' }], o.pl ? 'l1' : 'l0'));
      if (v.kopula === 'begge') h += felt('Verb', seg('Verb', [{ id: 's0', navn: 'ser' }, { id: 's1', navn: 'estar' }], o.estar ? 's1' : 's0'));
    }
    $('.kontroll', el).innerHTML = h;
  };
  el.onclick = e => {
    const b = e.target.closest('[data-v]'), x = e.target.closest('[data-b]');
    if (b) {
      const k = b.dataset.v[0], val = b.dataset.v.slice(1);
      if (k === 'p') o.p = +val; if (k === 't') o.tid = val; if (k === 'k') o.komp = +val; if (k === 'r') o.ramme = val; if (k === 'b') o.best = val;
      if (k === 'l') o.pl = val === '1'; if (k === 'a') o.adj = +val; if (k === 'n') o.navn = +val; if (k === 's') o.estar = val === '1';
      const id = b.dataset.v; tegn(); $(`.kontroll [data-v="${CSS.escape(id)}"]`, el)?.focus({ preventScroll: true });
    } else if (x) { const n = x.dataset.b; o[n] = !o[n]; tegn(); $(`.kontroll [data-b="${n}"]`, el)?.focus({ preventScroll: true }); }
    else if (e.target.closest('.tilf')) {
      const r = n => Math.floor(Math.random() * n);
      if (slag === 'verb') { o.p = r(8); o.tid = tider[r(tider.length)].id; o.komp = v.komp.length ? r(v.komp.length) : 0; o.nekt = r(3) === 0; o.spm = o.tid !== 'imp' && o.tid !== 'imf' && r(4) === 0; o.pron = r(4) === 0; }
      else { o.ramme = (slag === 'noun' ? B.RAMMER : B.ADJR)[r(slag === 'noun' ? 6 : 5)].id; o.pl = r(2) === 1; o.adj = r(6) - 1; if (slag === 'adj') o.navn = PERSADJ.has(v.nb.word) ? 5 + r(2) : r(NAVN.length); else { const b = B.nounValg(v, o).best; o.best = b[r(b.length)]; if (o.adj >= SETT_ADJ[v.es.d.per || v.nb.d.per ? 'person' : 'ting'].length) o.adj = 0; } }
      tegn();
    }
  };
  if (slag === 'adv') $('.tilf', el).hidden = true;
  tegn();
}
function smaaVerksted(el, smaa) {
  el.hidden = false; el.onclick = null;
  el.innerHTML = `<div class="topp"><h2>Slik setter du det i en setning</h2></div>` + smaa.map(s => `<p class="monster" lang="es">${esc(s.monster)}</p>${s.merknad ? `<p class="merknad">${esc(s.merknad)}</p>` : ''}${s.eks.map(() => '<div class="eksrad"><div class="scene"></div><div class="les"></div></div>').join('')}`).join('');
  const alle = smaa.flatMap(s => s.eks), boks = el.querySelectorAll('.eksrad');
  alle.forEach((x, i) => { const s = B.eksempel(x); baand($('.scene', boks[i]), s, { hint: false }); $('.les', boks[i]).innerHTML = `<span lang="es">${esc(s.esTekst)}</span>${lydKnapp(s.esTekst, 'es')}${kopiKnapp(s.esTekst)}`; });
}
async function ekte(el, o) {
  const s = await api.setninger(o.id);
  if (st.id !== o.id) return;
  if (!s.length) { el.innerHTML = $('.verksted', hoved).hidden ? '<p class="dus">Det finnes ingen eksempelsetninger for dette ordet ennå.</p>' : ''; return; }
  const t = L => L.map(x => x.m ? `<mark>${esc(x.t)}</mark>` : esc(x.t)).join('');
  const ren = L => L.map(x => x.t).join('');
  const vis = n => { el.innerHTML = `<h2>Setninger fra virkeligheten</h2><ul>${s.slice(0, n).map(x => `<li><p lang="nb">${t(x.nb)}</p><p lang="es">${t(x.es)} ${lydKnapp(ren(x.es), 'es')}</p>${x.direkte ? '' : '<span class="auto" title="Norsk og spansk er koblet gjennom samme engelske setning. Kjønn, tall og tone kan avvike.">koblet via engelsk</span>'}</li>`).join('')}</ul>${s.length > n ? '<button class="knapp flere">Vis flere</button>' : ''}`; const f = $('.flere', el); if (f) f.onclick = () => vis(99); };
  vis(5);
}
function boyning(el, nb, es, pos) {
  let h = '';
  if (pos === 'verb' && es.data.c?.pre) {
    const v = ES.tolkVerb(es.word, es.data.c), la = st.region === 'la';
    const P = ['yo', 'tú', 'él/ella', 'nosotros', ...(la ? [] : ['vosotros']), la ? 'ellos/ustedes' : 'ellos'], I = la ? [0, 1, 2, 3, 5] : [0, 1, 2, 3, 4, 5];
    const K = ['me', 'te', 'se', 'nos', 'os', 'se'], T = [['pre', 'presens'], ['prt', 'preteritum'], ['imf', 'imperfektum'], ['fut', 'futurum'], ['con', 'kondisjonalis'], ['sub', 'konjunktiv'], ['subi', 'konj. imperf.']].filter(t => v.c[t[0]]);
    const n = NB.tolkVerb(nb.word, nb.data), hale = n.hale.join(' ');
    h += `<h3 lang="es">${esc(es.word)}</h3><div class="tab"><table><thead><tr><th></th>${T.map(t => `<th scope="col">${t[1]}</th>`).join('')}</tr></thead><tbody>${I.map((i, r) => `<tr><th scope="row" lang="es">${P[r]}</th>${T.map(t => `<td lang="es">${v.refl ? K[i] + ' ' : ''}${esc(v.c[t[0]][i] || '–')}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="dus">Gerundium: <b lang="es">${esc(v.c.ger ? ES.heng(v.c.ger, v.refl ? ['se'] : []) : '–')}</b>. Partisipp: <b lang="es">${esc(v.c.part || '–')}</b>.</p>`;
    h += `<h3>å ${esc(nb.word)}</h3><p class="rekke"><span>${esc([n.pre, hale].join(' '))}</span><span>${esc([n.prt, hale].join(' '))}</span><span>har ${esc([n.part, hale].join(' '))}</span></p>${n.gjettet ? '<p class="dus">Norsk bøyning er utledet fra mønster, ikke fra ordboka.</p>' : ''}`;
  } else if (pos === 'noun' && (nb.data.g || nb.data.ds)) {
    const s = NB.subst(nb.word, nb.data), g = (es.data.g || 'm')[0] === 'f' ? 'f' : 'm', pl = es.data.pl || (es.data.unc ? null : ES.flertall(es.word));
    h += `<h3>${esc(nb.word)}</h3><p class="rekke"><span>${s.nk ? 'et' : s.f ? 'ei' : 'en'} ${esc(s.w)}</span><span>${esc(s.ds)}</span>${s.pl ? `<span>${esc(s.pl)}</span><span>${esc(s.dp)}</span>` : ''}</p>`;
    if (es.data.g) h += `<h3 lang="es">${esc(es.word)}</h3><p class="rekke" lang="es"><span>${ES.artikkel('ub', g, false, es.word)} ${esc(es.word)}</span><span>${ES.artikkel('best', g, false, es.word)} ${esc(es.word)}</span>${pl ? `<span>${ES.artikkel('ub', g, true, pl)} ${esc(pl)}</span><span>${ES.artikkel('best', g, true, pl)} ${esc(pl)}</span>` : ''}</p>`;
  } else if (pos === 'adj') {
    const a = NB.adjektiv(nb.word, nb.data), f = (g, p) => esc(ES.adj(es.word, g, p, es.data));
    h += `<h3>${esc(nb.word)}</h3><p class="rekke"><span>${esc(a.m)}</span><span>${esc(a.n)}</span><span>${esc(a.pl)}</span><span>${esc(a.comp)}</span><span>${esc(a.sup)}</span></p><h3 lang="es">${esc(es.word)}</h3><p class="rekke" lang="es"><span>${f('m', false)}</span><span>${f('f', false)}</span><span>${f('m', true)}</span><span>${f('f', true)}</span></p>`;
  }
  el.innerHTML = h ? `<h2>Bøyning</h2>${h}` : '';
}

// ---------- forside ----------
async function forside() {
  hoved.innerHTML = `<div class="forside"><h1>Slå opp et ord og se det i en setning</h1><div class="scene"></div><div class="kontroll"></div><p class="dus antall"></p><h2>Prøv disse</h2><div class="prov"></div></div>`;
  const p = await api.par('like', 'gustar', 'verb'); const v = { ...finnVerb('like', 'gustar'), nb: { word: 'like', d: p.nb.data }, es: { word: 'gustar', c: p.es.data.c } };
  const o = { p: 0, komp: 1, nekt: false };
  const tegn = () => { baand($('.scene', hoved), B.byggVerb(v, { ...o, region: st.region })); $('.kontroll', hoved).innerHTML = `<div class="felt"><span class="fn">Hvem</span>${seg('Hvem', [0, 1, 3, 5, 7].map(i => ({ id: 'p' + i, navn: B.PERSON[i].navn })), 'p' + o.p)}</div><div class="felt"><span class="fn">Hva</span>${seg('Hva', v.komp.map((k, i) => ({ id: 'k' + i, navn: k.nb })), 'k' + o.komp)}</div><div class="felt"><span class="fn">Type</span><div class="bryt"><button data-b="nekt" aria-pressed="${o.nekt}">ikke</button></div></div>`; };
  $('.kontroll', hoved).onclick = e => { const b = e.target.closest('[data-v]'); if (b) { o[b.dataset.v[0] === 'p' ? 'p' : 'komp'] = +b.dataset.v.slice(1); tegn(); } else if (e.target.closest('[data-b]')) { o.nekt = !o.nekt; tegn(); } };
  tegn();
  const P = [['stå opp', 'levantarse', 'verb'], ['være', 'estar', 'verb'], ['for', 'para', 'prep'], ['hus', 'casa', 'noun'], ['vite', 'saber', 'verb'], ['aldri', 'nunca', 'adv'], ['god', 'bueno', 'adj'], ['vente på', 'esperar', 'verb'], ['selv om', 'aunque', 'conj']];
  const r = (await Promise.all(P.map(x => api.par(...x)))).filter(Boolean);
  $('.prov', hoved).innerHTML = r.map(x => `<button class="knapp" data-aapne="${x.nb.id}">${esc(x.nb.word)} <span lang="es">${esc(x.es.word)}</span></button>`).join('');
  const a = await api.antall(); const f = n => n.toLocaleString('nb-NO');
  const e = $('.antall', hoved); if (e) e.textContent = `${f(a.nb)} norske og ${f(a.es)} spanske ord, ${f(a.s)} setningspar. Alt virker uten nett.`;
}

// ---------- formuleringer ----------
function sideFormuleringer() {
  hoved.innerHTML = `<div class="formul"><h1>Formuleringer</h1><p class="ingress">Ferdige måter å si ting på. Båndene viser hvilken bit som er hva, så du kan bytte ut den delen du trenger.</p><input class="filter" type="search" placeholder="Filtrer, for eksempel «mener» eller «gracias»" aria-label="Filtrer formuleringer"><div class="hopp">${TEMA.map((t, i) => `<button class="knapp" data-hopp="${i}">${t.navn}</button>`).join('')}</div><div class="alt"></div></div>`;
  const alt = $('.alt', hoved);
  const tegn = q => {
    q = q.toLowerCase(); alt.innerHTML = '';
    TEMA.forEach((t, i) => {
      const L = t.linjer.map(x => [x, B.eksempel(x)]).filter(([, s]) => !q || (s.nbTekst + s.esTekst).toLowerCase().includes(q));
      if (!L.length) return;
      const sec = document.createElement('section'); sec.id = 'tema' + i; sec.innerHTML = `<h2>${t.navn}</h2>`;
      for (const [x, s] of L) { const d = document.createElement('div'); d.className = 'eksrad'; d.innerHTML = `<div class="scene"></div><div class="les">${x.tips ? `<em>${esc(x.tips)}</em>` : ''}${lydKnapp(s.esTekst, 'es')}${kopiKnapp(s.esTekst)}</div>`; sec.append(d); baand($('.scene', d), s, { hint: false, kompakt: true }); }
      alt.append(sec);
    });
    if (!alt.children.length) alt.innerHTML = `<p class="dus">Ingen formuleringer med «${esc(q)}».</p>`;
  };
  $('.filter', hoved).oninput = e => tegn(e.target.value);
  $('.hopp', hoved).onclick = e => { const b = e.target.closest('[data-hopp]'); if (b) { $('.filter', hoved).value = ''; tegn(''); $('#tema' + b.dataset.hopp).scrollIntoView({ block: 'start' }); } };
  tegn('');
}

// ---------- forklar setning ----------
function sideForklar(tekst = '') {
  hoved.innerHTML = `<div class="forklar"><h1>Forklar setning</h1><p class="ingress">Skriv eller lim inn en setning på norsk eller spansk. Du får grunnform, bøyning og oversettelse for hvert ord.</p><textarea rows="3" aria-label="Setning" placeholder="Ayer no me levanté hasta las diez." spellcheck="false">${esc(tekst)}</textarea><div class="kn"><button class="knapp hoved">Forklar</button></div><div class="svar"></div></div>`;
  const ta = $('textarea', hoved), svar = $('.svar', hoved);
  const kjor = async () => {
    if (!ta.value.trim()) { svar.innerHTML = '<p class="dus">Skriv en setning først.</p>'; return ta.focus(); }
    const r = await api.analyser(ta.value);
    svar.innerHTML = `<p class="dus">Lest som ${r.lang === 'nb' ? 'norsk' : 'spansk'}.</p><div class="glose" lang="${r.lang}">${r.biter.map(b => b.tegn ? `<span class="tegn">${esc(b.t)}</span>` : b.ukjent ? `<span class="g ukjent"><b>${esc(b.t)}</b><small>ikke i ordboka</small></span>` : `<button class="g"${b.id ? ` data-aapne="${b.id}"` : " disabled"}><b>${esc(b.t)}</b><small class="t">${esc(b.tr.slice(0, 2).join(', ') || '–')}</small><small>${b.word.toLowerCase() !== b.t.toLowerCase() ? esc(b.word) + ', ' : ''}${esc(b.tag || POS[b.pos])}</small></button>`).join('')}</div><p class="dus">Ord for ord er ikke en ferdig oversettelse. Trykk på et ord for å se det i en setning.</p>`;
  };
  $('.hoved', hoved).onclick = kjor;
  ta.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); kjor(); } };
  if (tekst) kjor(); else ta.focus();
}

// ---------- øv ----------
const ovNorm = s => s.toLowerCase().replace(/[¿?¡!.,]/g, '').replace(/\s+/g, ' ').trim();
const ovFlat = s => ovNorm(s).normalize('NFD').replace(/\p{M}/gu, '');
let ovStat = { r: 0, n: 0 }, ovValg = { kilde: 'verb', tid: 'pre' };
function sideOv() {
  hoved.innerHTML = `<div class="ov"><h1>Øv</h1><p class="ingress">Skriv setningen på spansk. Du får se hva som ble feil, og hvordan den skal bygges.</p><div class="kontroll"></div><div class="oppg"></div></div>`;
  const nivaa = { pre: ['pre'], fortid: ['prt', 'imf', 'prf'], framtid: ['fut', 'fut2', 'con'], alt: B.TID.map(t => t.id) };
  const tegnK = () => { $('.kontroll', hoved).innerHTML = `<div class="felt"><span class="fn">Ord</span>${seg('Ord', [{ id: 'kverb', navn: 'vanlige verb' }, { id: 'klagret', navn: `lagrede ord (${st.lagret.filter(x => ['verb', 'noun', 'adj'].includes(x.pos)).length})` }], 'k' + ovValg.kilde)}</div><div class="felt"><span class="fn">Tid</span>${seg('Tid', [{ id: 'tpre', navn: 'nåtid' }, { id: 'tfortid', navn: 'fortid' }, { id: 'tframtid', navn: 'framtid' }, { id: 'talt', navn: 'alt' }], 't' + ovValg.tid)}</div>`; };
  $('.kontroll', hoved).onclick = e => { const b = e.target.closest('[data-v]'); if (!b) return; ovValg[b.dataset.v[0] === 'k' ? 'kilde' : 'tid'] = b.dataset.v.slice(1); tegnK(); neste(); };
  const r = n => Math.floor(Math.random() * n);
  async function lag() {
    if (ovValg.kilde === 'lagret') {
      const L = st.lagret.filter(x => ['verb', 'noun', 'adj'].includes(x.pos)); if (!L.length) return 'tom';
      const o = await api.oppslag(L[r(L.length)].id); const t = o?.grupper[0]?.tr[0]; if (!t) return null;
      const p = o.lang === 'nb' ? { nb: o, es: t } : { nb: t, es: o }; const m = modell(p, o.pos); if (!m) return null;
      if (m.slag === 'noun') return B.byggNoun(m.v, { ramme: B.RAMMER[r(6)].id, best: ['ub', 'best', 'min'][r(3)], pl: r(2) === 1, adj: r(6) - 1 });
      if (m.slag === 'adj') return B.byggAdj(m.v, { ramme: B.ADJR[r(5)].id, navn: PERSADJ.has(m.v.nb.word) ? 5 + r(2) : r(5), pl: r(2) === 1 });
      return lagVerb(m.v);
    }
    const k = VERB[r(VERB.length)]; const p = await api.par(k.nb, k.es, 'verb'); if (!p) return null;
    const m = modell({ nb: p.nb, es: p.es }, 'verb'); return m && lagVerb(m.v);
  }
  function lagVerb(v) {
    let T = B.tiderFor(v).filter(t => nivaa[ovValg.tid].includes(t.id)); if (!T.length) return null;
    const t = T[r(T.length)].id; return B.byggVerb(v, { p: [0, 1, 2, 3, 5, 6, 7][r(7)], tid: t, komp: v.komp.length ? r(v.komp.length) : 0, nekt: r(4) === 0, spm: t !== 'imp' && t !== 'imf' && r(4) === 0, region: st.region });
  }
  async function neste() {
    const el = $('.oppg', hoved); let s = null;
    for (let i = 0; i < 25 && !s; i++) s = await lag();
    if (!el.isConnected) return;
    if (s === 'tom') { el.innerHTML = '<p class="dus">Du har ingen lagrede verb, substantiv eller adjektiv. Trykk på stjerna ved et ord i ordboka for å lagre det.</p>'; return; }
    if (!s) { el.innerHTML = '<p class="dus">Fant ingen oppgaver med disse valgene. Velg en annen tid.</p>'; return; }
    el.innerHTML = `<p class="stat">${ovStat.n ? `${ovStat.r} av ${ovStat.n} riktige` : ''}</p><p class="sp" lang="nb">${esc(s.nbTekst)}</p><form><input lang="es" autocomplete="off" spellcheck="false" aria-label="Svar på spansk" placeholder="Skriv på spansk"><div class="tegnrad">${[...'áéíóúüñ¿¡'].map(c => `<button type="button" data-c="${c}">${c}</button>`).join('')}</div><button class="knapp hoved">Sjekk</button></form><div class="fasit"></div>`;
    const inn = $('input', el), f = $('form', el); inn.focus();
    $('.tegnrad', el).onclick = e => { const c = e.target.dataset.c; if (c) { inn.setRangeText(c, inn.selectionStart, inn.selectionEnd, 'end'); inn.focus(); } };
    let ferdig = false;
    f.onsubmit = e => {
      e.preventDefault(); if (ferdig) return neste(); if (!inn.value.trim()) return;
      ferdig = true; ovStat.n++;
      const full = s.es.map(t => t.t).join(' '); const L = [s.esTekst, full, full.replace(/^\S/, c => c.toLowerCase())];
      const eksakt = L.some(x => ovNorm(x) === ovNorm(inn.value)), nesten = !eksakt && L.some(x => ovFlat(x) === ovFlat(inn.value));
      if (eksakt || nesten) ovStat.r++;
      inn.readOnly = true; $('.hoved', el).textContent = 'Neste';
      $('.fasit', el).innerHTML = `<p class="dom ${eksakt ? 'ok' : nesten ? 'nesten' : 'feil'}">${eksakt ? 'Riktig.' : nesten ? 'Riktige ord, men se på aksentene.' : 'Ikke helt. Slik bygges den:'}</p><div class="scene"></div><div class="les"><span lang="es">${esc(s.esTekst)}</span>${lydKnapp(s.esTekst, 'es')}</div><ol class="steg">${s.steg.map(x => `<li>${x}</li>`).join('')}</ol>${eksakt || nesten ? '' : '<p class="dus">Det kan finnes andre riktige måter å si det på.</p>'}`;
      baand($('.scene', el), s); $('.hoved', el).focus();
    };
  }
  tegnK(); neste();
}

// ---------- innstillinger ----------
function sideInnst() {
  const mac = /Mac/.test(navigator.platform), tast = mac ? 'Cmd' : 'Ctrl';
  hoved.innerHTML = `<div class="innst"><h1>Innstillinger</h1>
  <div class="felt"><span class="fn">Spansk fra</span>${seg('Spansk fra', [{ id: 'res', navn: 'Spania (vosotros)' }, { id: 'rla', navn: 'Latin-Amerika (ustedes)' }], 'r' + st.region)}</div>
  <div class="felt"><span class="fn">Utseende</span>${seg('Utseende', [{ id: 'tauto', navn: 'Følg maskinen' }, { id: 'tlight', navn: 'Lyst' }, { id: 'tdark', navn: 'Mørkt' }], 't' + st.tema)}</div>
  <h2>Hurtigtaster</h2><dl><dt><kbd>${tast}</kbd> <kbd>K</kbd></dt><dd>Gå til søkefeltet</dd><dt><kbd>${tast}</kbd> <kbd>Shift</kbd> <kbd>Y</kbd></dt><dd>Slå opp teksten du har kopiert, fra hvilket som helst program</dd></dl>
  <h2>Lagrede data</h2><p><button class="knapp tom1">Tøm sist sett på</button></p>
  <h2>Kilder</h2><p>Ord, bøyning og uttale: <a href="https://en.wiktionary.org/" target="_blank">Wiktionary</a> via kaikki.org, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank">CC BY-SA 4.0</a>. Setninger fra virkeligheten: <a href="https://tatoeba.org/" target="_blank">Tatoeba</a>, <a href="https://creativecommons.org/licenses/by/2.0/fr/" target="_blank">CC BY 2.0 FR</a>. Ordfrekvens: FrequencyWords av Hermit Dave, CC BY-SA 4.0. Byggesetninger, merknader og formuleringer er skrevet for Frase.</p></div>`;
  hoved.firstElementChild.onclick = e => {
    const b = e.target.closest('[data-v]');
    if (b) { const v = b.dataset.v.slice(1); if (b.dataset.v[0] === 'r') { st.region = v; lager.skriv('region', v); } else { st.tema = v; lager.skriv('tema', v); document.documentElement.dataset.theme = v; } sideInnst(); }
    if (e.target.closest('.tom1')) { st.sist = []; lager.skriv('sist', []); visListe(); toast('Tømt'); }
  };
}
visSpraak(); visNav(); visListe(); forside(); sok.focus();

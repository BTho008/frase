// Tegner en norsk og en spansk setning med bånd mellom bitene som hører sammen.
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ROLLE = { subj: 1, verb: 2, aux: 2, obj: 3, noun: 3, neg: 4, tid: 5, adj: 6, adv: 6, pron: 1, art: 7, bind: 7 };
const farge = (t, i) => t.r ? ROLLE[t.r] || 7 : (i % 6) + 1;

export function baand(el, s, { kompakt = false, hint = true } = {}) {
  const kf = new Map(); let n = 0;
  for (const t of [...s.nb, ...s.es]) if (!kf.has(t.k)) kf.set(t.k, farge(t, n++));
  const rad = (L, lang, pre, post) => L.map((t, i) => {
    const forste = i === 0, siste = L.findLastIndex(x => !x.ghost) === i;
    return `<span class="tok f${kf.get(t.k)}${t.ghost ? ' ghost' : ''}" data-k="${esc(t.k)}" data-i="${i}" data-l="${lang}" tabindex="${kompakt ? -1 : 0}">${forste ? pre : ''}${esc(t.t)}${siste ? post : ''}</span>`;
  }).join(' ');
  const pre = s.tegn === '?' ? '¿' : s.tegn === '!' ? '¡' : '';
  el.innerHTML = `<div class="baand${kompakt ? ' kompakt' : ''}"><p class="rad nb" lang="nb">${rad(s.nb, 'nb', '', s.tegn)}</p><svg aria-hidden="true"></svg><p class="rad es" lang="es">${rad(s.es, 'es', pre, s.tegn)}</p></div>${hint ? '<p class="hvorfor" aria-live="polite"></p>' : ''}`;
  const boks = el.querySelector('.baand'), svg = el.querySelector('svg'), hv = el.querySelector('.hvorfor');
  const standard = 'Pek på et ord for å se hvorfor det står slik.';
  if (hv) hv.textContent = standard;
  function tegn() {
    if (!boks.isConnected) return;
    const R = [...boks.querySelectorAll('.rad')];
    R.forEach(r => { r.style.fontSize = ''; });
    let fs = parseFloat(getComputedStyle(R[0]).fontSize);
    const bred = () => Math.max(...R.map(r => r.scrollWidth));
    while (bred() > boks.clientWidth + 1 && fs > 15) { fs -= 1; R.forEach(r => { r.style.fontSize = fs + 'px'; }); }
    const bryt = bred() > boks.clientWidth + 1;
    boks.classList.toggle('bryt', bryt);
    if (bryt) { svg.innerHTML = ''; return; }
    const o = svg.getBoundingClientRect(), h = o.height;
    svg.setAttribute('viewBox', `0 0 ${o.width} ${h}`);
    const grupper = (r) => {
      const g = new Map(); let forrige = null;
      for (const t of r.querySelectorAll('.tok')) {
        const b = t.getBoundingClientRect(), k = t.dataset.k;
        const liste = g.get(k) || g.set(k, []).get(k);
        if (forrige === k) liste.at(-1)[1] = b.right - o.left; else liste.push([b.left - o.left, b.right - o.left, t.classList.contains('ghost')]);
        if (forrige === k && !t.classList.contains('ghost')) liste.at(-1)[2] = false;
        forrige = k;
      }
      return g;
    };
    const A = grupper(R[0]), B = grupper(R[1]); let ut = '';
    for (const [k, as] of A) for (const a of as) for (const b of B.get(k) || []) {
      const m = h / 2;
      ut += `<path class="f${kf.get(k)}${b[2] ? ' ghost' : ''}" data-k="${esc(k)}" d="M${a[0]},0 C${a[0]},${m} ${b[0]},${m} ${b[0]},${h} L${b[1]},${h} C${b[1]},${m} ${a[1]},${m} ${a[1]},0 Z"/>`;
    }
    svg.innerHTML = ut;
  }
  const lys = (k, t) => {
    boks.classList.toggle('lyser', k != null);
    boks.querySelectorAll('[data-k]').forEach(x => x.classList.toggle('paa', x.dataset.k === k));
    if (hv) {
      const tok = t && s[t.dataset.l][+t.dataset.i];
      const makker = tok && s[t.dataset.l === 'nb' ? 'es' : 'nb'].filter(x => x.k === tok.k);
      const why = tok && (tok.why || makker.map(x => x.why).filter(Boolean)[0]);
      hv.innerHTML = tok ? `<b>${esc(tok.t)}</b>${makker.length ? ' = <b>' + esc(makker.map(x => x.t).join(' … ')) + '</b>' : ' finnes ikke som eget ord på det andre språket'}${why ? '. ' + esc(why) : '.'}` : standard;
    }
  };
  boks.addEventListener('pointerover', e => { const t = e.target.closest('[data-k]'); if (t) lys(t.dataset.k, t.matches('.tok') ? t : boks.querySelector(`.rad.es [data-k="${CSS.escape(t.dataset.k)}"]`)); });
  boks.addEventListener('pointerleave', () => lys(null));
  boks.addEventListener('focusin', e => { const t = e.target.closest('.tok'); if (t) lys(t.dataset.k, t); });
  boks.addEventListener('focusout', () => lys(null));
  tegn(); // straks, så båndene ikke blinker inn (og virker også i skjulte vinduer)
  el._ro?.disconnect(); el._ro = new ResizeObserver(() => requestAnimationFrame(tegn)); el._ro.observe(el);
}

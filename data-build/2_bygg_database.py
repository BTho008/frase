"""Bygger ordbok.db av åpne data. Bruk: python3 2_bygg_database.py <datamappe> <ut.db>"""
import gzip, json, sys, re, sqlite3, collections, unicodedata, os
D, OUT = sys.argv[1], sys.argv[2]

def norm(s, lang='es'):
    s = s.lower().strip()
    if lang == 'nb':                       # behold æøå, fjern andre aksenter
        s = s.replace('å','\x01').replace('ø','\x02').replace('æ','\x03')
    s = ''.join(c for c in unicodedata.normalize('NFD', s) if not unicodedata.combining(c))
    s = s.replace('\x01','å').replace('\x02','ø').replace('\x03','æ')
    return re.sub(r"[¿?¡!.,;:\"'«»]", '', s)

POS = {'noun':'noun','verb':'verb','adj':'adj','adv':'adv','prep':'prep','conj':'conj','pron':'pron','num':'num',
       'intj':'intj','phrase':'phrase','det':'det','name':'name','proverb':'phrase','prep_phrase':'adv','article':'det','particle':'adv','contraction':'prep'}

def freq(f):
    d = {}
    for l in open(f, encoding='utf8'):
        w, n = l.split(); d[w] = int(n)
    return d
F = {'es': freq(D+'/es_50k.txt'), 'nb': freq(D+'/no_50k.txt')}

# ---------- morfologi ----------
PERS = [('first-person','singular'),('second-person','singular'),('third-person','singular'),
        ('first-person','plural'),('second-person','plural'),('third-person','plural')]
def es_conj(forms):
    c = {}
    for f in forms:
        t = set(f.get('tags') or []); w = f.get('form')
        if not w or t & {'combined-form','vos-form','table-tags','inflection-template','class','imperfect-se','negative','error-unrecognized-form','archaic','obsolete','dated','rare','nonstandard'}: continue
        if 'gerund' in t and 'ger' not in c: c['ger'] = w; continue
        if 'participle' in t and 'past' in t and not t & {'feminine','plural'}: c.setdefault('part', w); continue
        ten = None
        if 'imperative' in t:
            if 'second-person-semantically' in t: 
                c.setdefault('imp', {}).setdefault('usted' if 'singular' in t else 'ustedes', w)
            elif 'second-person' in t: c.setdefault('imp', {}).setdefault('tu' if 'singular' in t else 'vosotros', w)
            continue
        if 'subjunctive' in t:
            if 'present' in t: ten = 'sub'
            elif 'imperfect' in t: ten = 'subi'
        elif 'indicative' in t:
            for k, v in (('present','pre'),('preterite','prt'),('imperfect','imf'),('future','fut'),('conditional','con')):
                if k in t: ten = v
        if not ten: continue
        for i, (p, n) in enumerate(PERS):
            if p in t and n in t:
                c.setdefault(ten, [None]*6)
                if c[ten][i] is None: c[ten][i] = w
    return c if 'pre' in c and all(c['pre'][2:3]) else None

TAGKEEP = {'uncountable','transitive','intransitive','reflexive','pronominal','impersonal','ditransitive','vulgar','slang','colloquial','informal','formal',
           'archaic','obsolete','dated','rare','derogatory','Spain','Latin-America','Mexico','Argentina','not-comparable'}
PEOPLE = re.compile(r'(People|Occupations|Family|Male|Female|Nationalities|Children|Demonyms|Religion occupations|Ethnonyms)')
VERBFIKS = {k: dict(zip(('pre','prt','part','imp'), v.split())) for k, v in {
 'gjøre':'gjør gjorde gjort gjør','dra':'drar dro dratt dra','spørre':'spør spurte spurt spør','komme':'kommer kom kommet kom','be':'ber ba bedt be','stå':'står sto stått stå',
 'forstå':'forstår forsto forstått forstå','pleie':'pleier pleide pleid plei','klare':'klarer klarte klart klar','lage':'lager laget laget lag','fly':'flyr fløy fløyet fly','legge':'legger la lagt legg',
 'lege':'leger leget leget leg','kle':'kler kledde kledd kle','bry':'bryr brydde brydd bry','glemme':'glemmer glemte glemt glem','drømme':'drømmer drømte drømt drøm','svømme':'svømmer svømte svømt svøm',
 'kunne':'kan kunne kunnet','måtte':'må måtte måttet','ville':'vil ville villet','skulle':'skal skulle skullet','burde':'bør burde burdet','si':'sier sa sagt si','se':'ser så sett se','gi':'gir ga gitt gi','ta':'tar tok tatt ta',
 'ligge':'ligger lå ligget ligg','sitte':'sitter satt sittet sitt','vite':'vet visste visst vit','lete':'leter lette lett let','hete':'heter het hett het','le':'ler lo ledd le','bli':'blir ble blitt bli','få':'får fikk fått få','gå':'går gikk gått gå','synes':'synes syntes synes','finnes':'finnes fantes funnes','dø':'dør døde dødd dø','slå':'slår slo slått slå','tre':'trer trådte trådt tre','kjede':'kjeder kjedet kjedet kjed','leie':'leier leide leid lei','bety':'betyr betydde betydd bety','skje':'skjer skjedde skjedd skje','la':'lar lot latt la','hjelpe':'hjelper hjalp hjulpet hjelp','velge':'velger valgte valgt velg'}.items()}
def load(lang, it):
    idx = {}
    for line in it:
        e = json.loads(line); p = POS.get(e.get('pos'))
        if not p: continue
        senses = [s for s in e.get('senses', []) if 'form_of' not in s and 'form-of' not in (s.get('tags') or [])]
        if not senses: continue
        alt = all('alt_of' in s for s in senses)
        o = {'w': e['word'], 'pos': p}
        tags = collections.Counter(t for s in senses for t in (s.get('tags') or []))
        first = set(senses[0].get('tags') or [])
        head = ' '.join(h.get('expansion','') for h in e.get('head_templates', []))
        if p in ('noun','name'):
            h = head[len(e['word']):].strip() if head.startswith(e['word']) else head
            m = re.match(r'(?:the )?([mfnc](?:(?: or |/| )[mfn])*)\b', h)
            g = []
            if m: g = [x for x in ('m','f','n') if re.search(r'\b'+x+r'\b', m.group(1))]
            if not g: g = [a for a, b in (('m','masculine'),('f','feminine'),('n','neuter')) if b in tags]
            o['g'] = ''.join(g)
            if 'uncountable' in first or 'uncountable' in head: o['unc'] = 1
            cats = [c.get('name','') for s in senses[:2] for c in s.get('categories', [])]
            gl0 = (senses[0].get('glosses') or [''])[-1]
            if any(PEOPLE.search(c.split(':')[-1]) and 'given' not in c for c in cats) or re.match(r'(a |an )?(person|man|woman|boy|girl|someone|one who)\b', gl0): o['per'] = 1
        fl = e.get('forms', [])
        if lang == 'es':
            if p == 'verb':
                c = es_conj(fl)
                if c: o['c'] = c
            elif p in ('noun','adj','name'):
                for f in fl:
                    t = set(f.get('tags') or [])
                    if t & {'diminutive','augmentative','superlative','comparative','apocopic','table-tags'}: continue
                    if 'plural' in t and 'feminine' in t: o.setdefault('fp', f['form'])
                    elif 'plural' in t: o.setdefault('pl', f['form'])
                    elif 'feminine' in t and 'masculine' not in t: o.setdefault('f', f['form'])
        else:
            for f in fl:
                t = set(f.get('tags') or []); w = f['form']
                if t & {'table-tags','inflection-template','class','alternative','romanization'}: continue
                if p == 'noun':
                    if 'definite' in t and 'singular' in t: o.setdefault('ds', []).append(w)
                    elif 'indefinite' in t and 'plural' in t: o.setdefault('pl', w)
                    elif 'definite' in t and 'plural' in t:
                        if 'dp' not in o or (w.endswith('ene') and not o['dp'].endswith('ene') and e['word'] not in ('barn','ben','bein')): o['dp'] = w
                elif p == 'verb':
                    w = w.split(' ')[0]
                    if 'participle' in t and 'past' in t: o.setdefault('part', w)
                    elif 'imperative' in t: o.setdefault('imp', w)
                    elif 'present' in t and 'participle' not in t: o.setdefault('pre', w)
                    elif 'past' in t and 'participle' not in t: o.setdefault('prt', w)
                elif p == 'adj':
                    if 'neuter' in t: o.setdefault('n', w)
                    elif 'comparative' in t: o.setdefault('comp', w)
                    elif 'superlative' in t and 'definite' in t: o.setdefault('supd', w)
                    elif 'superlative' in t: o.setdefault('sup', w)
                    elif 'plural' in t or 'definite' in t: o.setdefault('pl', w)
        if lang == 'nb' and p == 'verb':
            st = e['word'].split(' ')[0]
            for k in ('prt','part'):
                if st.endswith('e') and len(st) > 3 and o.get(k) == st[:-1]+'a': o[k] = st[:-1]+'et'
            o.update(VERBFIKS.get(st, {}))
        o['tags'] = sorted((set(tags) if p == 'verb' else first) & TAGKEEP)
        for s in e.get('sounds', []):
            if s.get('ipa'): o['ipa'] = s['ipa']; break
        o['gl'] = [[x.strip() for x in re.split(r'[,;]', re.sub(r'\([^)]*\)', '', (s.get('glosses') or [''])[-1]))] for s in senses[:5]
                   if not set(s.get('tags') or []) & {'archaic','obsolete','rare','dated'} and 'alt_of' not in s]
        o['alt'] = alt
        idx.setdefault((e['word'], p), []).append(o)
    for v in idx.values(): v.sort(key=lambda o: (o['alt'], not any(k in o for k in ('c','pl','ds','pre','n','comp'))))
    return idx

print('leser nb'); NB = load('nb', open(D+'/nb.jsonl', encoding='utf8'))
print('leser es'); ES = load('es', gzip.open(D+'/kaikki.org-dictionary-Spanish.jsonl.gz', 'rt', encoding='utf8'))
IDX = {'nb': NB, 'es': ES}
print(len(NB), len(ES))

# ---------- lemmaer ----------
lemmas, lid = [], {}
def nb_noun_guess(w):
    """Bøy sammensetninger etter siste ledd: billettautomat -> automat."""
    for i in range(2, len(w)-2):
        o = (NB.get((w[i:], 'noun')) or [None])[0]
        if o and len(w)-i >= 3 and o.get('ds') and not o['alt']:
            r = {'g': o['g'], 'ds': [w[:i]+x for x in o['ds']]}
            for k in ('pl','dp'):
                if k in o: r[k] = w[:i]+o[k]
            if o.get('unc'): r['unc'] = 1
            return r
def get(lang, word, pos, tags=()):
    word = word.strip()
    if not word or re.search(r'[()\[\]/,;\d…]', word) or len(word.split()) > 5 or ':' in word or word[0] == '-' or ' form ' in word or word.endswith(' tense'): return None
    k = (lang, word, pos)
    if k in lid: return lid[k]
    c = IDX[lang].get((word, pos)) or []
    gt = ''.join(a for a, b in (('m','masculine'),('f','feminine'),('n','neuter')) if b in tags)
    o = None
    if c:
        o = dict(next((x for x in c if gt and set(gt) & set(x.get('g',''))), c[0]))
        if o['alt'] and lang == 'nb' and F['nb'].get(word.lower(), 0) < 50: pass
    else:
        o = {'w': word, 'pos': pos, 'tags': [], 'nolex': 1}
        if pos == 'noun':
            o['g'] = gt
            if lang == 'nb' and ' ' not in word: o.update(nb_noun_guess(word.lower() if False else word) or {})
        if pos == 'verb':
            h, _, rest = word.partition(' ')
            b = h[:-2] if lang == 'es' and h.endswith('se') else h
            x = IDX[lang].get((b, 'verb'))
            if x:
                for kk in ('c','pre','prt','part','imp'):
                    if kk in x[0]: o[kk] = x[0][kk]
    if lang == 'nb' and pos == 'verb' and ' ' in word:
        x = NB.get((word.split(' ')[0], 'verb'))
        for kk in ('pre','prt','part','imp'):
            if x and kk in x[0]: o[kk] = x[0][kk]
        o.update(VERBFIKS.get(word.split(' ')[0], {}))
    if pos == 'noun' and not o.get('g'): o['g'] = gt
    if lang == 'es' and pos == 'verb' and 'c' not in o:
        h = word.split(' ')[0]; b = h[:-2] if h.endswith('se') else h
        x = IDX['es'].get((b, 'verb'))
        if x and 'c' in x[0]: o['c'] = x[0]['c']
    fr = F[lang].get(word.lower(), 0)
    if pos == 'verb':
        if lang == 'es':
            b = word.split(' ')[0]
            if b.endswith('se') and ' ' not in word: fr = max(fr, F['es'].get(b[:-2], 0)//3)
            if ' ' in word: fr = F['es'].get(b, 0)//40
        else:
            fr = fr + sum(F['nb'].get(o.get(x) or '', 0) for x in ('pre','prt'))//2
            if ' ' in word: fr = F['nb'].get(word.split(' ')[0], 0)//40
    elif ' ' in word:
        fr = min(F[lang].get(p.lower(), 0) for p in word.split())//30
    if lang == 'es' and any(t in ('archaic','obsolete','dated','rare','vulgar') for t in list(o['tags'])[:]) and pos != 'verb': fr //= 3
    o['fr'] = fr
    lid[k] = len(lemmas)+1
    lemmas.append((lang, word, pos, o))
    return lid[k]

BAD = {'archaic','obsolete','dated','rare','nonstandard','historical','vulgar'}
groups = []   # (pos, direkte, en, [nb ids], [es ids])
def rank(lang, items):
    r = []
    for i, (w, t) in enumerate(items):
        l = get(lang, w, None, t) if False else None
    return r
en_senses = collections.Counter()
for line in open(D+'/pairs.jsonl', encoding='utf8'):
    e = json.loads(line); en_senses[(e['en'], POS.get(e['pos']))] += 1
    pos = POS.get(e['pos'])
    if not pos or pos == 'name' and False: continue
    side = {}
    for lang in ('nb','es'):
        L = []
        for i, (w, t) in enumerate(e[lang]):
            if set(t) & {'Nynorsk'} : continue
            if lang == 'nb' and w.startswith('å ') : w = w[2:]
            l = get(lang, w, pos, t)
            if not l or l in [x[0] for x in L]: continue
            fr = lemmas[l-1][3]['fr']
            s = fr**.5 / (1 + i*.15)
            if set(t) & BAD: s *= .2
            elif t and set(t) & {'slang','Argentina','Mexico','Chile','Peru','Colombia','Rioplatense','South-America','Cuba','Venezuela','regional','Guatemala','Costa-Rica','Honduras','Caribbean','Central-America'}: s *= .35
            if lang == 'es' and not (pos == 'verb' and lemmas[l-1][3].get('c')) and lemmas[l-1][3].get('nolex') and ' ' not in w: s *= .5
            L.append((l, s))
        L.sort(key=lambda x: -x[1])
        mx = L[0][1] if L else 0
        side[lang] = [l for l, s in L if s >= mx*.02][:5]
    if side['nb'] and side['es']: groups.append([pos, 1, e['en'], e['sense'], side['nb'], side['es']])
nd = len(groups); print('direkte grupper', nd)
direct_ids = {i for g in groups for i in g[4]+g[5]}

# ---------- utvidelse via felles forklaring ----------
def keys(o):
    for s in o['gl']:
        for g in s:
            g = re.sub(r'^(to|a|an|the) ', '', g.lower()).strip()
            if 2 < len(g) < 30: yield g
eg = collections.defaultdict(list)
for (w, p), os_ in ES.items():
    for o in os_[:2]:
        if o['alt'] or set(o['tags']) & {'archaic','obsolete'}: continue
        for k in set(keys(o)): eg[(k, p)].append(w)
ext = 0
for (w, p), os_ in NB.items():
    if p == 'name' and False: continue
    for o in os_[:2]:
        if o['alt']: continue
        if lid.get(('nb', w, p)) in direct_ids: continue
        sc = collections.Counter()
        for k in set(keys(o)):
            c = eg.get((k, p), [])
            if len(c) > 14 or en_senses[(k, p)] > 4: wgt = .4
            elif ' ' in k or en_senses[(k, p)] <= 1: wgt = 1.2
            else: wgt = .7
            for x in c: sc[x] += wgt
        best = [(x, s) for x, s in sc.items() if s >= 1]
        if not best: continue
        best.sort(key=lambda x: (-x[1], -F['es'].get(x[0].lower(), 0)))
        es = [i for i in (get('es', x, p) for x, s in best[:4]) if i]
        nb = get('nb', w, p)
        if es and nb: groups.append([p, 0, next(iter(keys(o)), ''), '', [nb], es]); ext += 1
print('utvidede grupper', ext)

# ---------- kuraterte rettelser ----------
cur = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'rettelser.json')
if os.path.exists(cur):
    for pos, nb, es in json.load(open(cur, encoding='utf8')):
        n = [get('nb', x, pos) for x in nb]; s = [get('es', x, pos) for x in es]
        n, s = [x for x in n if x], [x for x in s if x]
        if n and s: groups.append([pos, 2, '', '', n, s])
        else: print('mangler', pos, nb, es)

# ---------- setninger ----------
def tsv(f): return (l.rstrip('\n').split('\t') for l in open(f, encoding='utf8'))
nbS = {int(r[0]): r[2] for r in tsv(D+'/nob_sentences.tsv')}
links = collections.defaultdict(set)
for a, b in tsv(D+'/nob-spa_links.tsv'): links[int(a)].add((int(b), 1))
n2e = collections.defaultdict(list); need = set()
for a, b in tsv(D+'/nob-eng_links.tsv'): n2e[int(a)].append(int(b)); need.add(int(b))
e2s = collections.defaultdict(list)
for a, b in tsv(D+'/spa-eng_links.tsv'):
    if int(b) in need: e2s[int(b)].append(int(a))
esS = {int(r[0]): r[2] for r in tsv(D+'/spa_sentences.tsv')}
for n, es in n2e.items():
    if any(d for _, d in links.get(n, ())): continue
    c = [s for e in es for s in e2s[e] if s in esS]
    # foretrekk spanske oversettelser med flest felles engelske koblinger, deretter lavest id
    for s, _ in collections.Counter(c).most_common(1): links[n].add((s, 0))
sents, seen = [], set()
for n, ss in links.items():
    if n not in nbS: continue
    for s, d in sorted(ss, key=lambda x: -x[1])[:2]:
        if s in esS and len(nbS[n]) < 110 and (nbS[n], esS[s]) not in seen:
            seen.add((nbS[n], esS[s])); sents.append((nbS[n], esS[s], d, n, s))
print('setningspar', len(sents))

# ---------- skriv ----------
if os.path.exists(OUT): os.remove(OUT)
db = sqlite3.connect(OUT); c = db.cursor()
c.executescript('''
create table lemma(id integer primary key, lang text, word text, norm text, pos text, freq int, data text);
create table grp(id integer primary key, pos text, kind int);
create table member(grp int, lemma int, lang text, ord int);
create table form(norm text, lang text, lemma int, form text, tag text);
create table sent(id integer primary key, nb text, es text, direct int, nb_id int, es_id int);
create table sword(norm text, lang text, sent int);
create table meta(k text, v text);''')
# slå sammen grupper der begge sidene overlapper på toppen
bykey, merged = {}, []
for g in groups:
    k = (g[0], g[4][0], g[5][0])
    if g[1] != 2 and k in bykey:
        m = bykey[k]
        for a in (4, 5): m[a] += [x for x in g[a] if x not in m[a]]
        m[1] = max(m[1], g[1]); m[6] += 1
    else:
        g = g[:4]+[list(g[4]), list(g[5]), 1]; merged.append(g); bykey[k] = g
used = set()
def forms(lang, pos, w, o):
    def add(f, t):
        if f: out.add((f, t))
    out = set()
    if 'c' in o and ' ' not in w:
        for t, v in o['c'].items():
            if isinstance(v, list):
                for i, f in enumerate(v): add(f, f'{t}{i}')
            elif isinstance(v, dict):
                for k, f in v.items(): add(f, 'imp_'+k)
            else: add(v, t)
    if lang == 'es' and pos == 'verb' and ' ' not in w and 'c' in o and not w.endswith('se'):
        add(w+'se', 'inf')
    for k in ('pl','dp','f','fp','pre','prt','part','imp','n','comp','sup','supd'):
        v = o.get(k)
        if isinstance(v, str) and not (' ' in w and lang == 'es'): add(v, k)
    for f in o.get('ds', []): add(f, 'ds')
    return out
rows = []
for gi, g in enumerate(merged, 1):
    c.execute('insert into grp values(?,?,?)', (gi, g[0], g[1]))
    for lang, ids in (('nb', g[4]), ('es', g[5])):
        for i, l in enumerate(ids[:6]):
            used.add(l); rows.append((gi, l, lang, i))
c.executemany('insert into member values(?,?,?,?)', rows)
for i, (lang, w, pos, o) in enumerate(lemmas, 1):
    if i not in used: continue
    d = {k: v for k, v in o.items() if k not in ('w','pos','gl','alt','fr','nolex') and v not in ([], '')}
    c.execute('insert into lemma values(?,?,?,?,?,?,?)', (i, lang, w, norm(w, lang), pos, o['fr'], json.dumps(d, ensure_ascii=False)))
    fs = {(w, '')} | forms(lang, pos, w, o)
    c.executemany('insert into form values(?,?,?,?,?)', [(norm(f, lang), lang, i, f, t) for f, t in fs])
for i, (n, e, d, ni, ei) in enumerate(sents, 1):
    c.execute('insert into sent values(?,?,?,?,?,?)', (i, n, e, d, ni, ei))
    for lang, s in (('nb', n), ('es', e)):
        c.executemany('insert into sword values(?,?,?)', [(x, lang, i) for x in {norm(t, lang) for t in re.findall(r"[\w-]+", s)}])
c.executescript('''create index i1 on form(norm, lang); create index i2 on member(lemma); create index i3 on member(grp);
create index i4 on sword(norm, lang); create index i5 on lemma(norm, lang); create index i6 on form(lemma);''')
db.commit(); c.execute('vacuum')
for l in ('nb','es'): print(l, c.execute('select count(*) from lemma where lang=?', (l,)).fetchone())
print('grupper', len(merged), 'former', c.execute('select count(*) from form').fetchone(), os.path.getsize(OUT)/1e6, 'MB')

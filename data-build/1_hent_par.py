import gzip,json,collections,sys
d=sys.argv[1]
out=open(d+'/pairs.jsonl','w'); n=0
for line in gzip.open(d+'/en.jsonl.gz','rt'):
    if '"es"' not in line or ('"nb"' not in line and '"no"' not in line): continue
    e=json.loads(line)
    if e.get('lang_code')!='en': continue
    tr=list(e.get('translations') or [])
    for s in e.get('senses',[]): tr+=s.get('translations') or []
    g=collections.defaultdict(lambda:{'es':[],'nb':[]})
    for t in tr:
        lc=t.get('lang_code') or t.get('code'); w=t.get('word')
        if not w: continue
        k='es' if lc=='es' else 'nb' if lc in('nb','no') else None
        if k and [w,t.get('tags',[])] not in g[t.get('sense','')][k]: g[t.get('sense','')][k].append([w,t.get('tags',[])])
    for s,v in g.items():
        if v['es'] and v['nb']:
            out.write(json.dumps({'en':e['word'],'pos':e.get('pos'),'sense':s,**v},ensure_ascii=False)+'\n'); n+=1
print(n)

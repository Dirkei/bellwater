from board import ROOT,read,conflicts
import argparse,json,re,itertools
from pathlib import Path
def load(name):
    return json.loads((ROOT/name).read_text(encoding='utf8'))
def catalog(name):return load('data/'+name+'.json')
def quantities(text):
    if text=='free':return []
    for pair in text.split(','):
        name,n=pair.strip().split()
        assert int(n)>0
        yield name
def generate(write=False):
    jobs,state=read(ROOT)
    def sync(file,text):
        path=ROOT/file
        if write:
            path.parent.mkdir(exist_ok=True,parents=True)
            path.write_text(text,encoding='utf8')
        else: assert path.read_text(encoding='utf8')==text, 'regenerate '+file
    assert len(jobs)==len(load('work/jobs.json'))
    done=set()
    while len(done)<len(jobs):
        ready={k for k,j in jobs.items() if set(j['needs'])<=done}-done
        assert ready, 'cyclic or missing prerequisites '+str(set(jobs)-done)
        done.update(ready)
    active=[]
    for k,v in state.items():
        assert k in jobs and v['owner'] in ('codex','savi') and v['status'] in ('active','review','done')
        assert all(state[d]['status']=='done' for d in jobs[k]['needs'])
        if v['status']!='done':active.append(k)
        if v['status']!='active': assert (ROOT/v['evidence']).is_file()
    for a,b in itertools.combinations(active,2):
        assert state[a]['owner']!=state[b]['owner'] and not conflicts(jobs[a]['scope'],jobs[b]['scope'])
    rules=load('work/rules.json')
    index='# Work by system\n\n[Current claims](state.json) · [Protocol](../AGENTS.md) · [Roadmap](../book/roadmap.md)\n\nUse the live board for readiness. Phase is a target. Dependencies control order. Each job requires an implementation, a negative test and an evidence note.\n\n'
    for group in dict.fromkeys(j['group'] for j in jobs.values()):
        rows=[j for j in jobs.values() if j['group']==group]
        slug=group.lower().replace(' ','-')
        index+=f'- [{group}](systems/{slug}.md) · {len(rows)} jobs · '+rules.get(group,rows[0]['title'])+'\n'
        line=f'# {group}\n\n[All work](../README.md) · [Live ledger](../state.json)\n\n'+rules.get(group,'Use the matching stable ID in the content catalog and preserve existing saves.')+'\n\n'
        for j in rows:
            assert j['proof'] and j['scope'] and all(re.fullmatch(r'[a-zA-Z0-9_/.-]+',p) and '..' not in p for p in j['scope'])
            line+='## {id} · {title}\n\nPhase {phase} · Requires '.format(**j)+(', '.join(j['needs']) or 'no earlier work')+' · Reserves '+', '.join('`'+x+'`' for x in j['scope'])+'\n\n'+j['proof']+'\n\n'
        sync('work/systems/'+slug+'.md',line.rstrip()+'\n')
    sync('work/README.md',index)
    ids=set()
    for path in sorted((ROOT/'data').glob('*.json')):
        rows=load(path); keys=list(rows[0])
        text='# '+path.stem.replace('-',' ').title()+'\n\n| '+' | '.join(keys)+' |\n|'+'---|'*len(keys)+'\n'
        for row in rows:
            assert row['id'] not in ids and list(row)==keys
            ids.add(row['id'])
            assert row['id'] in jobs or row['id'].startswith('R')
            text+='| '.join(str(x) for x in row.values())+'\n'
        sync('book/'+path.stem+'.md',text)
    days=[c['day'] for c in catalog('chapters')]
    assert days==sorted(set(days)) and days[0]==1 and days[-1]<=384
    available=set('reed wood leaf stone sunroot mint wax pear clay tin sand berry salt'.split())
    recipes=catalog('recipes')
    assert len(catalog('licenses'))==len(days) and len(recipes)==4*len(days)
    for i,tier in enumerate(catalog('licenses')):
        assert tier['chapter']==catalog('chapters')[i]['id']
        assert set(quantities(tier['materials']))<=available
        batch=[r for r in recipes if r['tier']==tier['id']]
        assert len(batch)==4
        for r in batch:
            assert set(quantities(r['inputs']))<=available and r['hours']>0 and r['product'] not in available
            available.add(r['product'])
    for c in catalog('crops'):
        assert 0<c['days']<24 and c['repeat']>=0
    assert all(1<=e['day']<=96 for e in catalog('events'))
    for file in ROOT.rglob('*.md'):
        if '.local' in file.parts or '.git' in file.parts: continue
        for link in re.findall(r'\]\(([^)]+)\)',file.read_text(encoding='utf8')):
            if ':' not in link and not link.startswith('#'):
                assert (file.parent/link.split('#')[0].replace('%20',' ')).exists(),(file,link)
    print(len(jobs),'jobs,',len(ids),'catalog IDs. Graph, scopes, recipe order, tables and local links OK')
if __name__=='__main__':
    opt=argparse.ArgumentParser()
    opt.add_argument('--write',action='store_true')
    generate(opt.parse_args().write)

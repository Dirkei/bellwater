"""Offline contract probes. Does not simulate an entire player campaign."""
import json,random,tempfile,shutil,subprocess,argparse
from pathlib import Path
from check import ROOT,catalog
def require(ok,message):
    if not ok: raise AssertionError(message)
def economy():
    rng=random.Random(7943)
    for i in range(12000):
        crop=rng.choice(catalog_rows)
        start=rng.randint(1,24)
        wet=[rng.random()<.8 for _ in range(24-start)]
        # Closed form against independent daily harvest simulation.
        slack=sum(wet)-crop['days']
        r=crop['repeat']
        expected=0 if slack<0 else 1+(slack//r if r else 0)
        remaining=crop['days']
        actual=0
        for water in wet:
            if water: remaining-=1
            if remaining==0:
                actual+=1
                if not r:break
                remaining=r
        require(expected==actual,(crop,start,wet,expected,actual))
    days=[c['day'] for c in catalog('chapters')]
    require(all(a<b for a,b in zip(days,days[1:])),days)
    for minutes in [12,15,17,20]:
        print(minutes,'active minutes/day gives',round((days[-1]-1)*minutes/60,1),'hours before C12')
    print('12000 synthetic seasonal windows agree, excluding orchards, cloches and bonuses')
def mutants():
    src=ROOT/'game/bellwater/bed.js'
    changes=[
        ('s.revision !== expected','false'),
        ('n.growth++','n.growth+=2'),
        ('n.coins+=19','n.coins+=38'),
        ('s.baskets!==1','s.baskets<0'),
        ('if (!s.wet)','if (false)'),
        ('n.wet=false','n.wet=true'),
        ('n.day++','n.day+=2'),
        ('n.baskets--','n.baskets+=0')
    ]
    with tempfile.TemporaryDirectory() as d:
        p=Path(d)
        for f in [src,ROOT/'tests/bed.test.js',ROOT/'package.json']:
            dest=p/f.relative_to(ROOT)
            dest.parent.mkdir(parents=True,exist_ok=True)
            shutil.copy(f,dest)
        def run():
            return subprocess.run(['node','--test','tests/bed.test.js'],cwd=p,capture_output=True,text=True,timeout=20)
        require(run().returncode==0,'baseline must pass')
        text=src.read_text(encoding='utf8')
        for a,b in changes:
            require(text.count(a)==1,'stale mutation '+a)
            (p/src.relative_to(ROOT)).write_text(text.replace(a,b),encoding='utf8')
            r=run()
            require(r.returncode!=0 and ('AssertionError' in r.stdout or 'ERR_ASSERTION' in r.stdout),'surviving or invalid mutation '+a)
        print('Killed',len(changes),'of',len(changes),'selected lesson mutants')
def parity(path):
    for f in (ROOT/'game').rglob('*'):
        if not f.is_file():continue
        name=f.relative_to(ROOT/'game')
        # The meadow team owns the remainder of world.yml.
        remote=(path/name).read_text(encoding='utf8')
        if str(name)=='world.yml':
            require(remote.count('bellwater/demo')==1,'missing or duplicated hook')
        else:
            require(remote==f.read_text(encoding='utf8'),'drift '+str(name))
    print('Bellwater source and meadow hook match local Spawn checkout')
if __name__=='__main__':
    opt=argparse.ArgumentParser()
    opt.add_argument('--spawn',type=Path)
    args=opt.parse_args()
    catalog_rows=[c for c in catalog('crops') if c['season']!='tree']
    economy()
    mutants()
    if args.spawn:parity(args.spawn)

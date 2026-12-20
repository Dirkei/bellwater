"""Deliver one specific ticket or collect its explicitly reviewed Spawn result."""
import argparse,json,subprocess,re
from pathlib import Path
from board import ROOT,read,git
def require(cond,msg):
    if not cond: raise SystemExit(msg)
p=argparse.ArgumentParser()
p.add_argument('op',choices=['card','collect'])
p.add_argument('spawn',type=Path)
p.add_argument('job')
p.add_argument('ticket')
a=p.parse_args()
sp=a.spawn.resolve()
require(git(sp,'remote','get-url','origin').rstrip('/').endswith('git.spawn.co/@zezima/game-110.git'),'wrong Spawn clone')
for d in [ROOT,sp]:
    require(git(d,'branch','--show-current')=='main' and not git(d,'status','--porcelain'),'use clean main')
    git(d,'fetch','-q','origin','main')
    require(git(d,'rev-parse','HEAD')==git(d,'rev-parse','FETCH_HEAD'),'refresh both checkouts')
jobs,state=read(ROOT)
r=state[a.job]
require((r['owner'],r['ticket'],r['status'])==('savi',a.ticket,'active'),'inactive card')
job=jobs[a.job]
header=f"Bellwater | {a.job} | savi | {a.ticket}"
card=sp/'bellwater.txt'
require(not card.is_symlink(),'symlink')
if a.op=='card':
    require(not card.exists() or card.read_text().strip()=='No active card','retire previous card')
    card.write_text('\n'.join([header,'https://github.com/Dirkei/bellwater/commit/'+git(ROOT,'rev-parse','HEAD'),
        job['title'], 'Only edit '+', '.join(x.removeprefix('game/') for x in job['scope'])+' and the receipt below.',
        job['proof'],'Check this ticket before edits. Test in preview. Stop after recording one result. Do not publish.',
        'RECEIPT pending','']),encoding='utf8')
else:
    lines=card.read_text(encoding='utf8').strip().splitlines()
    require(lines[0]==header and lines[-1].startswith('RECEIPT ') and lines[-1]!='RECEIPT pending','wrong or pending card')
    receipt=ROOT/'evidence'/(a.job+'-receipt.md')
    require(not receipt.exists(),'receipt already exists')
    batch=[]
    for name in job['scope']:
        require(re.fullmatch(r'game/bellwater/[a-zA-Z0-9_/-]+\.(js|yml|txt)',name),'only explicit Bellwater files')
        src=sp/name[5:]
        dst=ROOT/name
        require(src.resolve().is_relative_to(sp) and dst.resolve().is_relative_to(ROOT),'path outside checkout')
        require(src.stat().st_size<200000 and not dst.exists(),'review changes to existing or large files manually')
        batch.append((dst,src.read_text(encoding='utf8')))
    receipt.parent.mkdir(exist_ok=True)
    receipt.write_text('# '+header+'\n\nSpawn '+git(sp,'rev-parse','HEAD')+'\n\n'+lines[-1]+'\n',encoding='utf8')
    for path,text in batch:
        path.parent.mkdir(parents=True,exist_ok=True)
        path.write_text(text,encoding='utf8')
print('Local only. Inspect every change before committing.')

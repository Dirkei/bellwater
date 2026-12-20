"""A claim is valid only after a fast-forward push to GitHub main."""
from pathlib import Path
import argparse, json, subprocess, sys, tempfile, uuid, datetime, re
ROOT = Path(__file__).resolve().parents[1]

def git(path,*args):
    return subprocess.check_output(['git','-C',str(path),*args],text=True).strip()

def read(path):
    jobs = json.loads((path/'work/jobs.json').read_text(encoding='utf8'))
    state = json.loads((path/'work/state.json').read_text(encoding='utf8'))
    return {j['id']:j for j in jobs}, state

def conflicts(a,b):
    return any(x==y or x.startswith(y+'/') or y.startswith(x+'/') for x in a for y in b)

def reason(job,jobs,state):
    if job['id'] in state: return state[job['id']]['status']
    for dep in job['needs']:
        if state.get(dep,{}).get('status')!='done': return 'needs '+dep
    for k,v in state.items():
        if v['status']!='done' and conflicts(job['scope'],jobs[k]['scope']):
            return 'locked by '+k
    return ''

def change(jobs,s,op,key,who,ticket='',note=''):
    j = jobs[key]
    now = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds')
    if op=='claim':
        blocked=reason(j,jobs,s)
        if blocked: raise ValueError(blocked)
        if any(v['owner']==who and v['status']!='done' for v in s.values()):
            raise ValueError('finish or release your existing job first')
        s[key]=dict(owner=who,ticket=uuid.uuid4().hex[:16],status='active',since=now)
    else:
        row=s[key]
        if (row['owner'],row['ticket'])!=(who,ticket) or row['status']=='done':
            raise ValueError('stale ticket, wrong owner or already done')
        if not note.strip(): raise ValueError('public evidence path or release reason required')
        if op=='release': del s[key]
        elif op=='submit':
            if row['status']!='active': raise ValueError('not active')
            row.update(status='review',evidence=note,submitted=now)
        elif op=='accept':
            if row['status']!='review': raise ValueError('submit first')
            row.update(status='done',review=note,closed=now)
        elif op=='return':
            if row['status']!='review': raise ValueError('not in review')
            row.update(status='active',feedback=note)
        else: raise ValueError(op)

def main():
    p=argparse.ArgumentParser()
    p.add_argument('op',choices='list claim submit accept return release verify'.split())
    p.add_argument('job',nargs='?')
    p.add_argument('owner',nargs='?',choices=['codex','savi'])
    p.add_argument('ticket',nargs='?',default='')
    p.add_argument('note',nargs='?',default='')
    a=p.parse_args()
    if a.op!='list' and not (a.job and a.owner): p.error('supply JOB and codex or savi')
    remote=git(ROOT,'remote','get-url','origin')
    with tempfile.TemporaryDirectory() as tmp:
        git(ROOT,'clone','--quiet','--branch','main','--depth','1','--no-local',remote,tmp)
        path=Path(tmp)
        jobs,s=read(path)
        if a.op=='list':
            for k,v in s.items():
                if v['status']!='done': print(k,v['owner'],v['status'],v['ticket'],*jobs[k]['scope'])
            for k,j in jobs.items():
                if not reason(j,jobs,s): print('ready',k,j['title'])
            return
        if a.op=='verify':
            r=s[a.job]
            if (r['owner'],r['ticket'],r['status'])!=(a.owner,a.ticket,'active'):
                raise ValueError('no matching active claim')
            print('verified',a.job,*jobs[a.job]['scope'])
            return
        if a.op in ('submit','accept'):
            if not re.fullmatch(r'evidence/[A-Za-z0-9_.-]+\.md',a.note) or not (path/a.note).is_file():
                raise ValueError('push a reviewed evidence/*.md file to main first')
        change(jobs,s,a.op,a.job,a.owner,a.ticket,a.note)
        (path/'work/state.json').write_text(json.dumps(s,indent=2,sort_keys=True)+'\n',encoding='utf8')
        git(path,'add','work/state.json')
        for k in ('user.name','user.email'): git(path,'config',k,git(ROOT,'config',k))
        git(path,'commit','-qm',f'{a.op} {a.job} for {a.owner} {a.note}'.strip())
        git(path,'push','-q','origin','HEAD:main')
        print('landed',a.job,s.get(a.job,'released'))
    print('Refresh your checkout with git pull --ff-only before work.')

if __name__=='__main__':
    try: main()
    except (ValueError,KeyError,subprocess.CalledProcessError) as e:
        sys.exit(f'STOP. Re-read remote board before working. {e}')

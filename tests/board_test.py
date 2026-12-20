import unittest,sys,copy,tempfile,subprocess
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'tools'))
from board import change,git,ROOT,read,reason
class TestBoard(unittest.TestCase):
    def test_rules(self):
        jobs,s=read(ROOT); s={}
        change(jobs,s,'claim','LAB01','codex')
        ticket=s['LAB01']['ticket']
        with self.assertRaises(ValueError): change(jobs,s,'claim','LAB01','savi')
        with self.assertRaises(ValueError): change(jobs,s,'claim','SKY01','codex')
        with self.assertRaises(ValueError): change(jobs,s,'claim','PIX01','savi')
        with self.assertRaises(ValueError): change(jobs,s,'release','LAB01','codex','wrong','no')
        jobs['SKY01']['scope']=['game/bellwater']
        self.assertTrue(reason(jobs['SKY01'],jobs,s))
        change(jobs,s,'submit','LAB01','codex',ticket,'review')
        self.assertTrue(reason(jobs['SKY01'],jobs,s))
        change(jobs,s,'accept','LAB01','codex',ticket,'proof')
        self.assertFalse(reason(jobs['PIX01'],jobs,s))
    def test_race(self):
        with tempfile.TemporaryDirectory() as d:
            d=Path(d)
            git(d,'init','-q','--bare','-b','main','remote')
            def clone(w):
                git(d,'clone','-q','remote',w)
                git(d/w,'config','user.name',w)
                git(d/w,'config','user.email','test@example.invalid')
            clone('first')
            git(d/'first','commit','-qm','init','--allow-empty')
            git(d/'first','push','-q','origin','HEAD:main')
            clone('second')
            for w in ['first','second']:
                (d/w/'claim').write_text(w)
                git(d/w,'add','claim')
                git(d/w,'commit','-qm',w)
            git(d/'first','push','-q','origin','HEAD:main')
            r=subprocess.run(['git','push','origin','HEAD:main'],cwd=d/'second',capture_output=True)
            self.assertNotEqual(r.returncode,0)
            self.assertEqual(git(d/'remote','show','main:claim'),'first')
if __name__=='__main__':unittest.main()

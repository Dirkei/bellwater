import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,advance} from '../game/bellwater/bed.js';
test('dry morning, watered night, and one crew payment',()=>{
  let s=initial();
  for(const [i,row] of [[1,0,false],[1,0,true],[2,1,false],[2,1,true],[3,2,false],[3,2,false],[3,2,false]].entries()){
    s=advance(Object.freeze(s),i);
    assert.deepEqual([s.day,s.growth,s.wet],row);
    assert.equal(s.baskets,Number(i===5));
    assert.equal(s.coins,i===6?19:0);
    assert.equal(advance(s,i),s);
  }
  assert.equal(advance(s,7),s);
});
test('reject insufficient inputs and fuzz stale, repeated and future commands',()=>{
  assert.equal(advance({...initial(),revision:2},2).day,1);
  assert.equal(advance({...initial(),revision:6},6).coins,0);
  let rng=412;
  for(let j=0;j<1000;j++){
    let s=initial();
    for(let i=0;i<120;i++){
      rng=(1664525*rng+1013904223)>>>0;
      const revision=(rng%12)-2;
      const n=advance(s,revision);
      assert.equal(n.revision,s.revision+Number(s.revision===revision && revision<7));
      assert.equal(n.coins,n.revision===7?19:0);
      assert.ok(n.baskets>=0 && n.baskets<=1);
      s=n;
    }
  }
});

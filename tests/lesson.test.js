import test from "node:test";
import assert from "node:assert/strict";

test("LAB01 ride hides garden, ignores inputs and preserves unfinished work", async t => {
  const visible = new Set();
  const parent = {};
  const globals = {
    me: {}, pointer: {touch:false},
    mainCamera: {eye:{own:{at:{parent}}}},
    spawn(node) { visible.add(node); return node; },
    destroy(node) { visible.delete(node); },
    OffscreenCanvas: class {
      getContext() { return {fillRect(){}, getImageData(){return {};}, putImageData(){}}; }
      async convertToBlob() { return new Blob(); }
    }
  };
  for (const [key,value] of Object.entries(globals)) {
    Object.defineProperty(globalThis,key,{configurable:true,value});
    t.after(() => { delete globalThis[key]; });
  }
  const {step} = await import("../game/bellwater/demo.js");
  const demo = {open:false,stage:0};
  function tick(toggle=false,use=false) {
    demo.toggle={pressed:toggle};
    demo.use={pressed:use};
    step({bellwater:{demo}});
  }
  const button = () => [...visible].find(node => node.text);
  tick();
  assert.equal(button().text,"Sunroot garden  B");
  parent.duet={};
  tick(true,true);
  assert.equal(button(),undefined);
  assert.equal(demo.open,false);
  delete parent.duet;
  globals.pointer.touch=true;
  tick();
  assert.equal(button().text,"Sunroot garden");
  button().press.pressed=true;
  tick();
  tick(false,true);
  assert.equal(demo.stage,1);
  parent.duet={};
  tick(false,true);
  assert.equal(demo.open,false);
  assert.equal([...visible].some(node => node.children),false);
  delete parent.duet;
  tick(true);
  assert.equal(demo.open,true);
  assert.equal(demo.stage,1);
  tick(true);
});

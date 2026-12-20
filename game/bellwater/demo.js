import { initial, advance, steps } from "./bed.js";
import { bank } from "./bank.js";

// A player-local field lesson. The existing meadow is never reset by the demo.
export const local = true;
export const schema = { toggle:"button", use:"button", stage:"u8", open:"bool" };
export const starts = { toggle:"KeyB", use:"KeyG" };
spawn({ "bellwater/demo": {} });

let state=initial(), panel=null, action=null, label=null, close=null, entry=null, frame=null;
let generation=0, url=null;
const base="position:absolute;display:flex;justify-content:center;align-items:center;font:700 clamp(12px,2vmin,18px) sans-serif;color:#fff3c2;";
const trim="background:#452f35;border:2px solid #f2b866;border-radius:8px;";
let audio=null;
function cue(i) {
  try {
    audio??=new AudioContext();
    if(audio.state!=="running") return;
    const tones=[[294],[330],[440,587],[392,494],[440,659],[494,587],[587,740],[392,494,587,784]][i];
    tones.forEach((hz,k)=>{
      const osc=audio.createOscillator(), gain=audio.createGain(), t=audio.currentTime+.105*k;
      osc.frequency.value=hz;
      gain.gain.setValueAtTime(0,t);
      gain.gain.linearRampToValueAtTime(.042,t+.012);
      gain.gain.exponentialRampToValueAtTime(.0001,t+.46);
      osc.connect(gain); gain.connect(audio.destination);
      osc.start(t); osc.stop(t+.47);
    });
  } catch { /* Text and art remain usable without sound. */ }
}
function paint() {
  const [verb,line]=steps[state.revision];
  label.text="DAY "+state.day+"    ·    "+state.coins+" shells    /    "+line;
  action.text=state.revision===7?"Return  B":verb+"   G";
  const plate=new OffscreenCanvas(480,270);
  bank(plate.getContext("2d"),state);
  const turn=++generation;
  plate.convertToBlob().then(blob=>{
    if(turn!==generation || !frame) return;
    if(url) URL.revokeObjectURL(url);
    url=URL.createObjectURL(blob);
    frame.style=base+"inset:0;background:center / contain no-repeat url("+url+");image-rendering:pixelated;";
  });
}
function hide() {
  generation++;
  if(panel) destroy(panel);
  if(url) URL.revokeObjectURL(url);
  panel=frame=action=label=close=url=null;
}
function show() {
  frame=spawn({style:base+"inset:0;"});
  label=spawn({style:base+trim+"bottom:3%;left:2%;width:68%;height:13%;padding:0 1%;text-align:center;",text:" "});
  action=spawn({style:base+trim+"bottom:3%;right:2%;width:24%;height:13%;background:#19594b;",press:{},text:" "});
  close=spawn({style:base+trim+"top:3%;right:2%;padding:8px;",press:{},text:"Back  B"});
  panel=spawn({style:base+"inset:0;background:#142934;z-index:1000;",press:{},children:[frame,label,action,close]});
  paint();
}
export function step(t) {
  if(!me) return;
  const pad=t.bellwater.demo;
  if(mainCamera?.eye?.own?.at?.parent?.duet){
    if(entry){destroy(entry);entry=null;}
    if(pad.open){hide();pad.open=false;}
    return;
  }
  if(!pad.open) {
    if(entry?.text?.startsWith("Bellwater")){destroy(entry);entry=null;}
    entry??=spawn({style:base+trim+"left:14px;top:calc(env(safe-area-inset-top) + 56px);padding:6px 10px;z-index:20;font:600 12px sans-serif;border-radius:15px;border:1px solid #efca8966;background:#261729da;",press:{},text:pointer.touch?"Sunroot garden":"Sunroot garden  B"});
    if(pad.toggle.pressed || entry.press.pressed) {
      destroy(entry); entry=null; pad.open=true;
      if(state.revision===7){state=initial();pad.stage=0;}
      show();cue(state.revision);
    }
    return;
  }
  const use=pad.use.pressed || action?.press.pressed;
  if(pad.toggle.pressed || close?.press.pressed || (use && state.revision===7)) {
    hide();pad.open=false;
  } else if(use) {
    state=advance(state,state.revision);
    pad.stage=state.revision;cue(state.revision);
    paint();
  }
}

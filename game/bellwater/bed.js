// LAB01. One training plot, six turns. Only the final receipt pays out.
export const steps = [
  ["Sow sunroot", "Nell left you a packet of sunroot. The ferry crew needs supper."],
  ["Water", "The seed is in. Open the little gate to soak the bed."],
  ["Sleep", "Water reached the ferry steps. Let the seeds rest until dawn."],
  ["Water again", "Day two. The leaves are up and the soil is dry."],
  ["Sleep", "A bee has found your flowers. One more dawn."],
  ["Harvest", "Pull the gold roots before the ferry leaves."],
  ["Feed crew", "One basket for the boat. Somebody has tied a tag to it."],
  ["Delivered", "Nell: “Landing Nine? Funny. Our map only goes up to eight.”"]
];
export function initial() {
  return {revision:0, day:1, seeds:1, wet:false, growth:0, baskets:0, coins:0};
}
export function advance(s, expected) {
  if (s.revision !== expected || expected < 0 || expected >= steps.length-1) return s;
  const n={...s,revision:expected+1};
  if (expected===0) n.seeds--;
  if (expected===1 || expected===3) n.wet=true;
  if (expected===2 || expected===4) {
    if (!s.wet) return s;
    n.wet=false;
    n.growth++;
    n.day++;
  }
  if (expected===5) n.baskets++;
  if (expected===6) {
    if (s.baskets!==1) return s;
    n.baskets--;
    n.coins+=19;
  }
  return n;
}

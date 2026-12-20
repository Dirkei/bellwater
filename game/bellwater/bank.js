// Bellwater · Ferry Bank. Native-resolution opaque pixel plate with seeded clusters.
let terrain=null, terrainSeed=0;
export function bank(c,state) {
  let seed=91477;
  const rnd=n=>{ seed=(1664525*seed+1013904223)>>>0; return Math.floor(seed/4294967296*n); };
  const box=(x,y,w,h,k)=>{c.fillStyle='#'+k;c.fillRect(Math.floor(x),Math.floor(y),w,h)};
  const dot=(x,y,k)=>box(x,y,1,1,k);
  function oval(x,y,w,h,k){
    for(let i=-h;i<=h;i++){
      const dx=Math.floor(w*Math.sqrt(1-i*i/(h+.5)**2));
      box(x-dx,y+i,dx*2+1,1,k);
    }
  }
  const bark='543239',wood='965038',plank='d08447',light='ffc670',edge='34243b',ivory='fff2bf';
  const treeGreen=['183e44','215841','277043','458e3f','75b943','a8da52','d6ec70'];
  const river=y=>365+Math.floor(15*Math.sin(y*.037)+8*Math.cos(y*.068));
  const foot=x=>134+Math.floor(10*Math.sin(x*.047)+4*Math.cos(x*.091));
  const trail=(x,y)=>Math.abs(y-foot(x))<10||Math.abs(x-156-11*Math.sin(y*.041))<12;
  // Cache the expensive static ground. Restore the generator at exactly the same point.
  if(terrain){
    c.putImageData(terrain,0,0);
    seed=terrainSeed;
  } else {
    box(0,0,480,270,'84b746');
    for(let y=0;y<270;y++){
      const left=river(y),right=left+69+Math.floor(12*Math.sin(y/25));
      for(let x=0;x<480;x++){
        const d=Math.min(x-left,right-x),u=Math.sin(x*.05+y*.07)+Math.cos(x*.14-y*.04)+Math.sin(y*.24+x*.09)+rnd(6)*.21;
        if(d>0){
          dot(x,y,d<=2?'b7e4bb':d<6?'67cbba':d<12?'38b9b8':u<0?'208baf':u<1.7?'279dbb':'30a6ba');
          if(rnd(130)===0) box(x,y,1+rnd(6),1,rnd(4)?'65ccd1':'d2f7db');
        } else if(d>-7) dot(x,y,d>-2?'f5ce7f':d>-4?'c88547':'9e623f');
        else if(trail(x+rnd(4),y+rnd(4))) dot(x,y,u<0?'dfa456':u<2?'ebba65':'f0c775');
        else dot(x,y,u<-.7?'559841':u<.65?'6faa3f':u<2?'81b842':'93c64b');
      }
    }
    for(let i=0;i<3100;i++){
      let x=rnd(480),y=rnd(270);
      if(x>river(y)-8 || trail(x,y)){
        if(x<river(y)-8&&rnd(4)===0) box(x,y,1+rnd(3),1,rnd(2)?'cd8b50':'ffe29a');
        continue;
      }
      let k=rnd(2)?'619b39':'abd35a';
      box(x,y,1,2,k);dot(x+1,y+2,k);dot(x+2,y+1,k);
      if(rnd(9)===0){ box(x,y,2,2,['fff5a0','fff4df','fe9e78','c5b6ee'][rnd(4)]);dot(x+1,y+1,'ea912f'); }
    }
    terrain=c.getImageData(0,0,480,270);
    terrainSeed=seed;
  }
  function rock(x,y,w){
    oval(x,y+1,w+1,Math.ceil(w*.55),edge);
    oval(x,y,w,Math.ceil(w*.55),'656778');
    oval(x-1,y-1,w-1,Math.ceil(w*.39),'999693');
    box(x-w+2,y-3,w,1,'cec9ae');
  }
  for(let i=0;i<42;i++){
    const y=rnd(270),x=river(y)+(rnd(2)?2:65);
    if(y<109||y>156) rock(x,y,3+rnd(5));
  }
  for(let i=0;i<12;i++){
    let y=10+rnd(255),x=river(y)+13+rnd(40);
    oval(x,y,5,2,'167584');oval(x,y-1,5,2,'80bb54');box(x-2,y-3,4,1,'d8e779');
    if(i%3===0)box(x,y-4,3,3,'ffc5ac');
  }
  function leaves(x,y,w,h,pal){
    oval(x,y+1,w+1,h+1,pal[0]);oval(x,y,w,h,pal[1]);
    for(let n=0;n<w*h*.64;n++){
      let a=rnd(2*w)-w,b=rnd(2*h)-h;
      if(a*a/(w*w)+b*b/(h*h)>1)continue;
      let v=Math.min(5,Math.max(1,Math.floor(3.5-b/h*1.65-a/w*.64+rnd(3)-1)));
      box(x+a,y+b,3,2,pal[v]);if(!rnd(3))box(x+a,y+b-1,2,1,pal[v+1]);
    }
  }
  function oak(x,y,pal=treeGreen){
    oval(x+4,y,21,6,'457d3b');
    for(let i=0;i<23;i++){
      const w=i<4?9-i:5;
      box(x-w,y-i,w*2,1,edge);box(x-w+1,y-i,w+2,1,wood);box(x-3,y-i,2,1,plank);
    }
    for(const [a,b,w,h] of [[0,-26,20,13],[-12,-30,12,10],[12,-33,13,11],[-3,-40,16,12],[2,-49,10,7]]){
      leaves(x+a,y+b,w,h,pal);
    }
  }
  function pine(x,y){
    oval(x+2,y,16,5,'427839');box(x-4,y-28,8,29,bark);box(x-2,y-18,2,17,plank);
    for(let j=0;j<5;j++){
      const w=19-j*3;
      for(let i=w;i>=0;i--){
        const k=y-9-10*j-w+i;
        box(x-i,k,i*2+1,3,'183e43');
        for(let dx=-i+1;dx<i;dx++){
          let col=dx<0?['428e4a','61a84a','8acc59']:['1e6046','25774b','3d934d'];
          box(x+dx,k+Math.floor((i-Math.abs(dx))*.42),1,2,col[rnd(3)]);
        }
      }
    }
  }
  for(let x=-6;x<490;x+=22+rnd(15))if(x<340||x>430)(rnd(2)?oak:pine)(x,25+rnd(24));
  for(let y=76;y<262;y+=32){pine(470,y);oak(12,y);}
  function post(x,y){
    box(x-3,y-14,7,16,bark);box(x-2,y-13,4,14,plank);box(x-2,y-13,5,3,light);box(x-1,y-7,2,2,wood);
  }
  function fence(x,y,n){
    for(let i=0;i<n;i++){
      box(x,y-11,18,7,bark);box(x,y-10,18,4,plank);box(x,y-10,18,1,light);
      post(x,y);x+=17;
    }
    post(x,y);
  }
  fence(37,113,4);fence(216,107,6);fence(36,211,5);fence(192,229,8);
  const rose=['52354b','834056','bb5473','e37987','ffa09a','ffbfab','ffe7cb'];
  oak(70,97,rose);pine(285,91);oak(323,81);oak(40,155);pine(62,188);
  // Boathouse with a hipped shingle roof and covered porch.
  oval(159,107,62,10,'517c38');box(104,57,104,52,edge);
  for(let y=61;y<107;y+=5){
    box(106,y,100,4,wood);box(107,y,98,2,plank);
    for(let i=0;i<10;i++)box(109+rnd(90),y+2,3,1,'bd7044');
  }
  for(const x of [107,135,170,200]){
    box(x,61,6,47,bark);box(x+1,65,2,41,'c97d46');
  }
  box(142,77,24,33,edge);box(144,79,20,29,'744036');
  for(let x=145;x<163;x+=4)box(x,79,3,28,wood);
  box(146,82,16,9,bark);box(148,83,12,6,'f6ae55');box(153,82,2,9,bark);box(159,96,3,3,light);
  for(const x of [115,179]){
    box(x,76,18,19,edge);box(x+2,78,14,14,'ffdd83');box(x+3,79,12,6,'f1994c');
    box(x+8,76,2,18,bark);box(x,84,18,2,bark);box(x-2,94,22,3,plank);
    leaves(x+8,97,10,3,treeGreen);
    for(let i=0;i<7;i++)box(x+rnd(17),94+rnd(4),2,2,i%2?ivory:'fa8670');
  }
  box(181,19,15,35,bark);box(182,20,12,32,'9c6256');box(179,17,19,5,edge);box(180,17,17,3,'dfa36e');
  for(let i=0;i<8;i++){
    let y=29+i*5,w=33+i*4;
    box(156-w-3,y,w*2+6,8,edge);
    for(let j=-w;j<w;j+=8){
      const x=156+j;
      box(x,y,7,5,['9c3e38','bf4c39','d65c3b','a84439'][rnd(4)]);
      box(x,y,7,1,'e97c46');box(x,y+1,1,3,'f28a4e');
    }
  }
  box(120,27,73,4,bark);box(121,27,71,2,'ffab54');
  for(let i=0;i<24;i++){
    box(154-i,42+i,2*i+1,5,bark);box(154-i,42+i,3,3,light);box(152+i,42+i,3,3,plank);
  }
  oval(154,59,6,6,edge);oval(154,59,4,4,'ffcd72');box(153,54,2,10,bark);
  for(let i=0;i<3;i++){box(138-2*i,108+i*4,32+4*i,4,bark);box(138-2*i,108+i*4,32+4*i,2,light);}
  // Crop rows and a wet/dry practice bed.
  function bed(x,y,wet){
    box(x-1,y-1,17,15,'c89246');box(x,y,16,14,wet?'633c40':'995431');
    for(let i=0;i<18;i++)box(x+rnd(15),y+rnd(13),2,1,wet?'895345':'b96c3c');
    box(x,y,16,1,wet?'85a8af':'e28950');
  }
  function plant(x,y,age,col){
    oval(x,y+1,6,2,'543c30');
    if(!age){box(x-1,y-1,3,2,light);return;}
    if(age>1){oval(x,y-2,5,4,bark);oval(x,y-3,4,3,col);box(x-2,y-5,3,2,ivory);}
    const h=age>1?7:3;
    box(x-1,y-h-6,2,h+2,'28543a');
    for(let i=-1;i<=1;i++){
      oval(x+i*4,y-h-3+Math.abs(i)*2,3,3,'28543a');
      oval(x+i*4,y-h-4+Math.abs(i)*2,2,2,'71b536');dot(x+i*4,y-h-5+Math.abs(i)*2,'c6eb57');
    }
  }
  for(let r=0;r<4;r++)for(let j=0;j<7;j++){
    let x=187+j*17,y=159+r*15;
    bed(x,y,r===1);plant(x+8,y+8,2,['f88135','d16477','ffd059','c37aca'][r]);
  }
  for(let r=0;r<3;r++)for(let j=0;j<3;j++){
    let x=82+j*17,y=156+r*15;
    bed(x,y,state.wet);
    if(state.revision>0&&state.revision<6)plant(x+8,y+9,state.growth,'ffbd32');
  }
  // Footbridge, ropes and a bronze flood bell.
  const by=foot(365);
  for(let i=0;i<16;i++){
    let x=335+i*7,y=by-12+rnd(2);
    box(x,y,8,29,bark);box(x,y+1,6,24,i%2?'c47b46':'d98b50');
    box(x,y+1,2,24,light);dot(x+3,y+3,edge);dot(x+3,y+22,edge);
  }
  for(let y of [by-10,by+12])for(let x=335;x<447;x+=22)post(x,y);
  for(let x of [232,256])post(x,88);
  box(231,57,5,30,wood);box(254,57,5,30,wood);box(227,55,36,6,bark);box(228,55,34,2,light);
  box(243,61,3,16,edge);oval(244,72,6,8,bark);oval(244,72,5,7,'eca43d');box(237,76,15,3,bark);box(238,76,13,1,light);
  for(let i=0;i<18;i++){
    let x=214+rnd(114),y=91+rnd(7);
    leaves(x,y,6,4,treeGreen);box(x,y-4,2,2,i%2?'ffd964':'ff997b');
  }
  // A live channel links the active plot to the river when the sluice opens.
  if(state.wet){
    for(let i=124;i<345;i++){
      const y=145+Math.floor(Math.sin(i*.081)*2);
      box(i,y,1,5,wood); box(i,y+1,1,3,'279eb6');
      if(i%7<3)dot(i,y+2,'8ee3ce');
    }
    box(124,145,5,13,wood);box(125,145,3,13,'4dc4c8');
  }
  if(state.revision<6){
    for(let a of [80,134]) for(let b of [154,201]){
      box(a<90?a:a-5,b,6,1,ivory);
      box(a,b<160?b:b-4,1,5,ivory);
    }
    const y=141;
    for(let i=0;i<5;i++)box(102+i,y+i,10-i*2,1,edge);
    for(let i=0;i<3;i++)box(104+i,y+i,6-i*2,1,'fff085');
  }
  // Courier sprite.
  const x=152,y=171;
  oval(x,y,9,3,'527e39');box(x-6,y-9,12,10,edge);box(x-3,y-4,6,5,'527e39');
  box(x-7,y-17,14,12,edge);box(x-6,y-15,12,8,'1a7277');box(x-5,y-15,4,7,'3abbaa');
  box(x-8,y-25,16,14,edge);box(x-6,y-22,12,10,'ffbd82');box(x+3,y-22,4,6,bark);
  box(x-5,y-19,2,3,edge);box(x,y-19,2,3,edge);box(x-3,y-14,2,1,'b15e42');
  box(x-6,y-14,12,2,'fb693c');box(x-8,y-13,4,6,'e35131');
  oval(x,y-25,9,5,edge);oval(x,y-25,8,4,'e69a41');box(x-7,y-25,15,2,'be4a38');
  box(x-10,y-23,22,3,edge);box(x-9,y-23,20,2,light);box(x-4,y-29,7,1,ivory);
  if(state.baskets){box(x+6,y-10,10,9,bark);box(x+7,y-9,8,6,plank);box(x+8,y-12,6,3,light);}
  for(let i=0;i<12;i++){let a=15+rnd(310);(i%4===0?pine:oak)(a,268+rnd(26));}
  oak(336,236,rose);pine(308,258);oak(25,239);
}

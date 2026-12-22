/* Buzz Tarot · core.js — shared engine, hub and booth loader */
if(!window.gsap){document.getElementById('err').style.display='block';throw new Error('libs');}
const $=s=>document.querySelector(s);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
// phones: iOS reloads the tab when a page uses too much memory, so touch screens get lighter effects and render targets
const LOWMEM=matchMedia('(pointer:coarse)').matches;
const PK=RM?.35:LOWMEM?.6:1;
const INK='#1A1033',TAU=Math.PI*2;
const rnd=(a,b)=>a+Math.random()*(b-a);
const irnd=(a,b)=>Math.floor(rnd(a,b+1));

/* ===== Canvas card art: 3-tone toon shading, thick outer / thin inner lines ===== */
let g;
const YEL=['#FFD23F','#EE9B1C','#FFF4B0'],DRK=['#3B2550','#22143A','#6A4C8C'],WNG=['#EAF8FF','#A9D3EE','#FFFFFF'],WHT=['#FFFFFF','#D5DFEE','#FFFFFF'];
const GOLD=['#FFD84A','#E39A12','#FFF6B8'],SILV=['#EEF2F6','#9AA6B4','#FFFFFF'],WOOD=['#C98A4B','#94582A','#E8B47C'],RED=['#FF6B6B','#D9434E','#FFB3B3'],PINK=['#FF5C8A','#D93366','#FFC2D4'],BLUEJ=['#5AD7FF','#2A86C8','#DFF8FF'];
const shade=(c,k)=>{const n=parseInt(c.slice(1),16);let r=n>>16,gg=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k)));return'#'+[f(r),f(gg),f(b)].map(v=>v.toString(16).padStart(2,'0')).join('')};
const tri=c=>[c,shade(c,-.28),shade(c,.55)];
function toon(path,c,o={}){
  const ox=o.ox??-8,oy=o.oy??-10;
  g.save();path();g.clip();g.fillStyle=c[1];g.fillRect(-3000,-3000,6000,6000);g.translate(ox,oy);path();g.fillStyle=c[0];g.fill();g.restore();
  if(o.hl){const[x,y,rx,ry,r]=o.hl;g.save();path();g.clip();g.fillStyle=c[2];g.beginPath();g.ellipse(x,y,rx,ry,r||0,0,TAU);g.fill();g.restore()}
  if(o.lw!==0){g.save();path();g.lineJoin='round';g.lineCap='round';g.lineWidth=o.lw??7;g.strokeStyle=INK;g.stroke();g.restore()}
}
const E=(x,y,rx,ry,r=0)=>()=>{g.beginPath();g.ellipse(x,y,rx,ry,r,0,TAU)};
const C=(x,y,r)=>E(x,y,r,r);
const R4=(x,y,w,h,r=8)=>()=>{g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h)};
const POLY=pts=>()=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()};
function rr(x,y,w,h,r){g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h)}
function star(x,y,ro,ri,n=5,rot=-Math.PI/2){return()=>{g.beginPath();for(let i=0;i<n*2;i++){const r=i%2?ri:ro,a=rot+i*Math.PI/n;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.closePath()}}
function heart(x,y,s){return()=>{g.beginPath();g.moveTo(x,y+s*.9);g.bezierCurveTo(x-s*1.4,y+s*.1,x-s*.9,y-s*.95,x,y-s*.35);g.bezierCurveTo(x+s*.9,y-s*.95,x+s*1.4,y+s*.1,x,y+s*.9);g.closePath()}}
function hexP(x,y,r,rot=Math.PI/6){return()=>{g.beginPath();for(let i=0;i<6;i++){const a=rot+i*Math.PI/3;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.closePath()}}
function line(pts,w,col=INK){g.save();g.lineCap='round';g.lineJoin='round';g.lineWidth=w;g.strokeStyle=col;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();g.restore()}
function rod(a,b,w,col){line([a,b],w+8);line([a,b],w,col)}
function sparkle(x,y,s,col='#fff'){g.save();g.fillStyle=col;star(x,y,s,s*.28,4,0)();g.fill();g.restore()}
function inf(x,y,s){g.save();g.lineWidth=7;g.strokeStyle=INK;g.beginPath();for(let t=0;t<=TAU+.05;t+=.08){const d=1+Math.sin(t)**2;g.lineTo(x+s*Math.cos(t)/d,y+s*Math.sin(t)*Math.cos(t)/d)}g.stroke();g.lineWidth=3;g.strokeStyle='#FFE45C';g.stroke();g.restore()}
function seeded(str){let h=2166136261;for(const ch of str)h=Math.imul(h^ch.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}

function eye(x,y,type,side){
  const arc=(cx,cy,r,a0,a1,w=6)=>{g.save();g.lineWidth=w;g.lineCap='round';g.strokeStyle=INK;g.beginPath();g.arc(cx,cy,r,a0,a1);g.stroke();g.restore()};
  if(type==='happy'){arc(x,y+8,14,Math.PI*1.12,Math.PI*1.88);return}
  if(type==='sleepy'){arc(x,y-6,14,Math.PI*.12,Math.PI*.88);line([[x+side*12,y+2],[x+side*20,y-4]],4);line([[x+side*5,y+7],[x+side*9,y+14]],4);return}
  toon(E(x,y,16,21),WHT,{lw:4,ox:-3,oy:-4});
  if(type==='star'){toon(star(x+1,y+3,13,6),['#FFD23F','#F29A2E','#fff'],{lw:3,ox:-2,oy:-2});return}
  const py=type==='sad'?7:3,px=type==='half'?-2*side:2*side;
  g.fillStyle=INK;g.beginPath();g.ellipse(x+px,y+py,10,14,0,0,TAU);g.fill();
  g.fillStyle='#fff';g.beginPath();g.arc(x-2,y-4+py-3,4.5,0,TAU);g.fill();g.beginPath();g.arc(x+5,y+8+py-3,2.2,0,TAU);g.fill();
  if(type==='half'){g.save();E(x,y,16,21)();g.clip();g.fillStyle=YEL[1];g.fillRect(x-20,y-24,40,22);g.restore();line([[x-16,y-2],[x+16,y-2]],5);g.save();g.lineWidth=4;g.strokeStyle=INK;E(x,y,16,21)();g.stroke();g.restore()}
  if(type==='sad')line([[x-side*-14,y-34],[x+side*14,y-26]],5);
  if(type==='angry')line([[x-side*14,y-34],[x+side*14,y-26]],5);
}
function mouth(type){
  const M=['#8A2443','#5E1230','#B44A6C'];
  if(type==='smile'){g.save();g.lineWidth=5;g.lineCap='round';g.strokeStyle=INK;g.beginPath();g.arc(0,-48,17,Math.PI*.18,Math.PI*.82);g.stroke();g.restore()}
  if(type==='grin'){const p=()=>{g.beginPath();g.moveTo(-24,-42);g.quadraticCurveTo(0,-4,24,-42);g.closePath()};toon(p,M,{lw:0,ox:-3,oy:-4});
    g.save();p();g.clip();g.fillStyle='#FF8FA8';g.beginPath();g.ellipse(3,-20,12,8,0,0,TAU);g.fill();g.fillStyle='#fff';g.fillRect(-16,-43,32,7);g.restore();g.save();g.lineWidth=5;g.lineJoin='round';g.strokeStyle=INK;p();g.stroke();g.restore()}
  if(type==='o')toon(E(0,-34,9,11),M,{lw:4,ox:-2,oy:-2});
  if(type==='smirk'){line([[-14,-38],[2,-32],[20,-46]],5);line([[20,-46],[24,-50]],4)}
  if(type==='cat'){g.save();g.lineWidth=4.5;g.lineCap='round';g.strokeStyle=INK;g.beginPath();g.arc(-8,-42,8,.1,Math.PI-.1);g.stroke();g.beginPath();g.arc(8,-42,8,.1,Math.PI-.1);g.stroke();g.restore()}
  if(type==='flat')line([[-13,-36],[13,-36]],5);
  if(type==='frown'){g.save();g.lineWidth=5;g.lineCap='round';g.strokeStyle=INK;g.beginPath();g.arc(0,-18,16,Math.PI*1.2,Math.PI*1.8);g.stroke();g.restore()}
  if(type==='wavy')line([[-18,-36],[-9,-42],[0,-36],[9,-42],[18,-36]],4.5);
}
function hat(type,col){
  if(type==='crown')toon(POLY([[-52,-140],[-60,-198],[-28,-168],[0,-214],[28,-168],[60,-198],[52,-140]]),GOLD,{lw:6,ox:-6,oy:-6});
  if(type==='kingcrown'){toon(POLY([[-58,-136],[-64,-204],[-34,-178],[-18,-222],[0,-184],[18,-222],[34,-178],[64,-204],[58,-136]]),GOLD,{lw:6,ox:-6,oy:-6});toon(R4(-62,-150,124,22,8),GOLD,{lw:5,ox:-4,oy:-4})}
  if(type==='crown'||type==='kingcrown'){toon(C(0,-164,9),PINK,{lw:4,ox:-2,oy:-2});toon(C(-36,-158,6),BLUEJ,{lw:3,ox:-1,oy:-1});toon(C(36,-158,6),BLUEJ,{lw:3,ox:-1,oy:-1})}
  if(type==='tiara'){toon(R4(-50,-150,100,14,7),SILV,{lw:4,ox:-2,oy:-3});g.save();g.beginPath();g.arc(0,-176,26,0,TAU);g.arc(10,-182,22,0,TAU,true);g.fillStyle='#EEF2F6';g.fill('evenodd');g.lineWidth=4;g.strokeStyle=INK;g.stroke();g.restore()}
  if(type==='beret'){toon(E(-8,-146,78,26,-.12),tri(col||'#E5537E'),{lw:6,ox:-5,oy:-6});toon(C(-8,-172,10),tri(col||'#E5537E'),{lw:4,ox:-2,oy:-2});toon(()=>{g.beginPath();g.moveTo(40,-160);g.quadraticCurveTo(110,-230,96,-150);g.quadraticCurveTo(80,-170,40,-160);g.closePath()},['#FFFFFF','#CFE0F0','#fff'],{lw:4,ox:-3,oy:-3})}
  if(type==='helmet'){toon(()=>{g.beginPath();g.arc(0,-92,90,Math.PI*1.05,Math.PI*1.95);g.closePath()},SILV,{lw:7,ox:-8,oy:-8,hl:[-36,-150,18,8,-.4]});
    toon(()=>{g.beginPath();g.moveTo(-6,-180);g.quadraticCurveTo(30,-250,70,-230);g.quadraticCurveTo(40,-210,14,-176);g.closePath()},tri(col||'#E5174E'),{lw:5,ox:-3,oy:-3})}
  if(type==='mitre'){toon(()=>{g.beginPath();g.moveTo(-50,-140);g.quadraticCurveTo(-60,-210,0,-262);g.quadraticCurveTo(60,-210,50,-140);g.closePath()},GOLD,{lw:6,ox:-6,oy:-8,hl:[-20,-210,10,24,-.2]});line([[-48,-168],[48,-168]],5);line([[0,-140],[0,-250]],4)}
  if(type==='horns'){for(const s of[-1,1])toon(()=>{g.beginPath();g.moveTo(s*30,-142);g.quadraticCurveTo(s*44,-200,s*84,-206);g.quadraticCurveTo(s*60,-176,s*62,-128);g.closePath()},['#E23A3A','#A01A2A','#FF9A8A'],{lw:5,ox:-3*s,oy:-3})}
  if(type==='halo'){g.save();g.lineWidth=14;g.strokeStyle=INK;g.beginPath();g.ellipse(0,-170,58,16,0,0,TAU);g.stroke();g.lineWidth=7;g.strokeStyle='#FFE45C';g.stroke();g.restore()}
  if(type==='star')toon(star(0,-168,30,13),GOLD,{lw:5,ox:-3,oy:-4});
  if(type==='scarf'){const P=tri('#B03BD1');toon(()=>{g.beginPath();g.arc(0,-72,90,Math.PI,TAU);g.quadraticCurveTo(0,-150,-90,-72);g.closePath()},P,{lw:6,ox:-6,oy:-8,hl:[-40,-140,22,10,-.3]});
    g.save();g.lineCap='round';g.lineWidth=20;g.strokeStyle=INK;g.beginPath();g.moveTo(-88,-80);g.quadraticCurveTo(0,-146,88,-80);g.stroke();g.lineWidth=11;g.strokeStyle='#FFC93C';g.stroke();g.restore();
    toon(POLY([[0,-134],[14,-114],[0,-94],[-14,-114]]),PINK,{lw:4,ox:-2,oy:-2});toon(C(86,-56,16),P,{lw:5,ox:-2,oy:-3});toon(E(98,-22,10,26,-.3),P,{lw:5,ox:-2,oy:-2});
    for(const s of[-1,1])toon(C(s*80,-24,9),GOLD,{lw:3,ox:-1,oy:-1})}
  if(type==='cap'){toon(()=>{g.beginPath();g.arc(0,-72,86,Math.PI*1.13,Math.PI*1.87);g.closePath()},['#2B1A40','#160C26','#5A4A70'],{lw:6,ox:-5,oy:-6,hl:[-30,-140,18,8,-.3]});
    line([[-79,-104],[79,-104]],14);line([[-77,-104],[77,-104]],7,'#FFC93C');toon(C(0,-162,13),['#E8364A','#A8182E','#FF8A96'],{lw:4,ox:-2,oy:-2})}
  if(type==='wreath'){for(let i=0;i<9;i++){const a=Math.PI*(1.1+i*.1);toon(E(Math.cos(a)*70,-80+Math.sin(a)*70,14,8,a+Math.PI/2),['#5FCB5A','#2E8B3A','#B5F0A0'],{lw:3,ox:-2,oy:-2})}}
}
function bee(x,y,s,o={}){
  g.save();g.translate(x,y);g.scale(s*(o.flip?-1:1),s);g.rotate((o.tilt||0)+(o.upside?Math.PI:0));
  const ws=o.wingS||1,hood=o.hat==='hood';
  g.save();g.scale(ws,ws);toon(E(-80,-14,44,70,-.55),WNG,{lw:6/ws,ox:-6,oy:-8,hl:[-92,-46,12,20,-.55]});toon(E(80,-14,44,70,.55),WNG,{lw:6/ws,ox:-6,oy:-8,hl:[68,-46,12,20,.55]});line([[-62,10],[-90,-40]],3/ws);line([[62,10],[90,-40]],3/ws);g.restore();
  if(o.cape)toon(()=>{g.beginPath();g.moveTo(-60,10);g.quadraticCurveTo(-130,120,-110,190);g.lineTo(110,190);g.quadraticCurveTo(130,120,60,10);g.closePath()},tri(o.cape),{lw:7,ox:-10,oy:-6});
  if(hood)toon(C(0,-78,104),tri(o.robe||'#5B4A70'),{lw:8,ox:-10,oy:-10});
  toon(POLY([[-16,150],[0,186],[16,150]]),DRK,{lw:5,ox:-3,oy:-3});
  toon(E(-38,160,22,14),DRK,{lw:5,ox:-3,oy:-4});toon(E(38,160,22,14),DRK,{lw:5,ox:-3,oy:-4});
  const body=E(0,72,88,98);
  if(o.robe){toon(()=>{g.beginPath();g.moveTo(-58,-10);g.quadraticCurveTo(-112,120,-96,166);g.quadraticCurveTo(0,186,96,166);g.quadraticCurveTo(112,120,58,-10);g.closePath()},tri(o.robe),{lw:8,ox:-12,oy:-8,hl:[-50,60,12,40,-.2]});
    line([[0,10],[0,168]],4);if(o.sash)line([[-70,30],[60,150]],12,o.sash)}
  else{toon(body,YEL,{lw:0,ox:-14,oy:-12,hl:[-34,22,20,32,-.4]});
    g.save();body();g.clip();const st=y0=>()=>{g.beginPath();g.moveTo(-110,y0);g.quadraticCurveTo(0,y0+22,110,y0);g.lineTo(110,y0+30);g.quadraticCurveTo(0,y0+52,-110,y0+30);g.closePath()};
    toon(st(48),DRK,{lw:4,ox:-6,oy:-7});toon(st(108),DRK,{lw:4,ox:-6,oy:-7});g.restore();g.save();g.lineWidth=8;g.strokeStyle=INK;body();g.stroke();g.restore()}
  const hands=o.hands||[[-96,104],[96,104]],ac=o.robe?shade(o.robe,.1):YEL[0];
  [[-70,40],[70,40]].forEach((sh,i)=>{const h=hands[i];line([sh,h],30);line([sh,h],20,ac);toon(C(h[0],h[1],15),YEL,{lw:5,ox:-3,oy:-4})});
  if(!hood)for(const sd of[-1,1]){line([[sd*26,-138],[sd*40,-180],[sd*58,-200]],6);toon(C(sd*60,-204,14),DRK,{lw:5,ox:-3,oy:-4})}
  toon(C(0,-72,82),YEL,{lw:8,ox:-12,oy:-14,hl:[-36,-112,20,13,-.6]});
  if(hood)toon(()=>{g.beginPath();g.arc(0,-78,104,Math.PI*1.08,Math.PI*1.92);g.arc(0,-70,80,Math.PI*1.86,Math.PI*1.14,true);g.closePath()},tri(o.robe||'#5B4A70'),{lw:6,ox:-6,oy:-6});
  const eyes=o.eyes||'open';eye(-30,-76,eyes==='wink'?'open':eyes,-1);eye(30,-76,eyes==='wink'?'happy':eyes,1);
  g.save();g.globalAlpha=.8;g.fillStyle='#FF7FA8';g.beginPath();g.ellipse(-54,-48,13,8,0,0,TAU);g.fill();g.beginPath();g.ellipse(54,-48,13,8,0,0,TAU);g.fill();g.restore();
  if(o.blush){line([[-62,-52],[-56,-44]],3);line([[-52,-53],[-46,-45]],3);line([[48,-53],[54,-45]],3);line([[58,-52],[64,-44]],3)}
  mouth(o.mouth||'smile');
  if(o.glasses){g.save();g.lineWidth=11;g.strokeStyle=INK;for(const x of[-30,30]){g.beginPath();g.arc(x,-76,25,0,TAU);g.stroke()}line([[-6,-80],[6,-80]],11);g.lineWidth=5;g.strokeStyle='#FFC93C';for(const x of[-30,30]){g.beginPath();g.arc(x,-76,25,0,TAU);g.stroke()}line([[-6,-80],[6,-80]],5,'#FFC93C');g.restore()}
  if(o.stache)toon(()=>{g.beginPath();g.moveTo(0,-52);g.quadraticCurveTo(-30,-66,-44,-44);g.quadraticCurveTo(-24,-46,0,-44);g.quadraticCurveTo(24,-46,44,-44);g.quadraticCurveTo(30,-66,0,-52);g.closePath()},['#7A4A2A','#52301A','#A87050'],{lw:4,ox:-2,oy:-2});
  if(o.hat&&!hood)hat(o.hat,o.hatCol);
  if(o.hat2)hat(o.hat2);
  g.restore();
}

/* fortune-teller bee avatar for the reading panel; face follows the card's luck tier */
function drawAvatar(cv,t,kind){g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,216,216);g.save();g.beginPath();g.arc(108,108,102,0,TAU);g.fillStyle=['#3A6A78','#1C7346','#1F56B8','#6224B0','#C27200'][t];g.fill();g.clip();
  const ex=[['sleepy','smile'],['open','smile'],['happy','smile'],['happy','grin'],['star','grin']][t];bee(108,200,.95,kind==='siam'?{eyes:ex[0],mouth:ex[1],hat:'cap',glasses:1,robe:'#D7263D',blush:t>=3}:{eyes:ex[0],mouth:ex[1],hat:'scarf',robe:'#6B3BD1',blush:t>=3});
  g.restore();g.lineWidth=8;g.strokeStyle=INK;g.beginPath();g.arc(108,108,102,0,TAU);g.stroke()}

/* ===== Booth illustrations (hub) + เซียมซี slip, same toon rules as the cards ===== */
const REDL=['#E8364A','#A8182E','#FF8A96'],GOLDD=['#FFC93C','#D98A0E','#FFF0A0'];
function boothCanvas(res){const c=document.createElement('canvas');c.width=Math.round(600*res);c.height=Math.round(760*res);g=c.getContext('2d');g.scale(res,res);return c}
function lightsAlong(pts,cols){pts.forEach((p,i)=>{g.save();g.globalAlpha=.35;g.fillStyle=cols[i%cols.length];g.beginPath();g.arc(p[0],p[1],13,0,TAU);g.fill();g.restore();toon(C(p[0],p[1],6.5),[cols[i%cols.length],shade(cols[i%cols.length],-.3),'#fff'],{lw:2.5,ox:-1,oy:-1})})}
function drawTarotBooth(res){
  const c=boothCanvas(res);
  g.fillStyle='rgba(10,4,24,.45)';g.beginPath();g.ellipse(300,712,250,30,0,0,TAU);g.fill();
  toon(R4(92,262,416,446,14),['#6B3BD1','#4A2596','#9A70F0'],{lw:9,ox:-14,oy:-8});
  // doorway with glowing crystal ball inside
  g.save();const door=()=>{g.beginPath();g.moveTo(170,705);g.lineTo(170,420);g.quadraticCurveTo(300,300,430,420);g.lineTo(430,705);g.closePath()};door();g.clip();
  const dg=g.createLinearGradient(0,330,0,705);dg.addColorStop(0,'#1B0E3A');dg.addColorStop(1,'#2E1660');g.fillStyle=dg;g.fillRect(150,300,300,420);
  const rg=g.createRadialGradient(300,560,10,300,560,170);rg.addColorStop(0,'rgba(200,180,255,.95)');rg.addColorStop(.35,'rgba(160,120,255,.45)');rg.addColorStop(1,'rgba(120,80,255,0)');g.fillStyle=rg;g.fillRect(120,380,360,330);
  toon(R4(200,600,200,105,12),['#3F2380','#2A1660','#6A4AB0'],{lw:6,ox:-6,oy:-6});toon(C(300,560,46),['#8E7BFF','#5A3FC8','#E4DCFF'],{lw:6,ox:-6,oy:-8,hl:[284,544,10,7,-.5]});
  bee(372,600,.34,{eyes:'happy',mouth:'smile',hat:'scarf',robe:'#6B3BD1',hands:[[-60,110],[110,20]]});
  g.restore();g.lineWidth=8;g.strokeStyle=INK;door();g.stroke();
  // curtains tied back
  for(const s of[-1,1]){const x0=s<0?170:430;toon(()=>{g.beginPath();g.moveTo(x0,420);g.quadraticCurveTo(300-s*70,330,300,326);g.quadraticCurveTo(300-s*40,470,x0-s*0+s*-0,540);g.quadraticCurveTo(x0+s*-20,620,x0,705);g.lineTo(x0+s*-0,705);g.closePath()},['#C23A9E','#86206F','#F08AD6'],{lw:6,ox:-5*s,oy:-4});toon(C(x0+s*-14,540,11),GOLDD,{lw:4,ox:-2,oy:-2})}
  // striped roof with scalloped edge
  const roof=()=>{g.beginPath();g.moveTo(300,70);g.lineTo(560,280);for(let i=0;i<8;i++){const x1=560-(i+1)*65;g.quadraticCurveTo(x1+32.5,318,x1,280)}g.closePath()};
  g.save();roof();g.clip();g.fillStyle='#7A3FE0';g.fillRect(0,0,600,400);for(let i=-6;i<=6;i+=2){g.fillStyle='#FFC93C';g.beginPath();g.moveTo(300,70);g.lineTo(300+i*45,340);g.lineTo(300+(i+1)*45,340);g.closePath();g.fill()}
  g.fillStyle='rgba(30,10,60,.28)';g.beginPath();g.moveTo(300,70);g.lineTo(560,280);g.lineTo(560,330);g.lineTo(300,330);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.moveTo(300,70);g.lineTo(150,200);g.lineTo(180,205);g.closePath();g.fill();g.restore();
  g.lineWidth=9;g.lineJoin='round';g.strokeStyle=INK;roof();g.stroke();
  lightsAlong([...Array(8)].map((_,i)=>[72+i*65,292]),['#FFE45C','#FF7AB8','#5AD7FF','#7CF06E']);
  line([[300,72],[300,22]],7);toon(POLY([[300,22],[352,36],[300,52]]),PINK,{lw:5,ox:-3,oy:-3});
  // sign
  toon(R4(168,196,264,74,18),GOLDD,{lw:7,ox:-6,oy:-6});toon(R4(180,207,240,52,12),['#3B2066','#2A1650','#5A3A90'],{lw:4,ox:-3,oy:-3});
  g.textAlign='center';g.textBaseline='middle';g.font='600 34px Mitr,sans-serif';g.fillStyle='#FFE680';g.fillText('ไพ่ทาโร่',300,234);
  toon(star(196,233,13,6),GOLDD,{lw:3,ox:-1,oy:-1});g.save();g.beginPath();g.arc(404,233,13,0,TAU);g.arc(411,227,11,0,TAU,true);g.fillStyle='#FFE680';g.fill('evenodd');g.restore();
  return c;
}
function drawSiamBooth(res,variant){
  const c=boothCanvas(res);
  g.fillStyle='rgba(10,4,24,.45)';g.beginPath();g.ellipse(300,712,260,30,0,0,TAU);g.fill();
  toon(R4(70,650,460,56,8),['#B8AFC8','#7E7494','#E6E0F0'],{lw:8,ox:-8,oy:-6});toon(R4(100,628,400,30,6),['#D0C8DE','#8E84A4','#F0ECF8'],{lw:6,ox:-5,oy:-4});
  // interior glow, altar and cylinder
  g.save();rr(150,300,300,330,6);g.clip();const ig=g.createLinearGradient(0,300,0,630);ig.addColorStop(0,'#4A0A14');ig.addColorStop(1,'#7A1420');g.fillStyle=ig;g.fillRect(150,300,300,330);
  const rg=g.createRadialGradient(300,500,10,300,500,170);rg.addColorStop(0,'rgba(255,214,120,.9)');rg.addColorStop(.4,'rgba(255,150,60,.35)');rg.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=rg;g.fillRect(130,330,340,300);
  toon(R4(195,545,210,84,8),REDL,{lw:6,ox:-6,oy:-6});line([[195,560],[405,560]],6,'#FFC93C');
  if(variant==='poe'){crescent2d(262,530,44,true,-.25);crescent2d(338,530,44,false,.25)}else{for(let i=0;i<9;i++){const x=268+i*8;rod([x,470],[x+(i-4)*3,405-(i%3)*10],3,'#E8C07A')}
  toon(R4(258,455,84,92,10),REDL,{lw:6,ox:-6,oy:-5,hl:[272,480,6,20]});for(const y of[466,532])toon(R4(254,y,92,12,5),GOLDD,{lw:4,ox:-2,oy:-2})}
  bee(384,526,.3,{eyes:'happy',mouth:'grin',hat:'cap',glasses:1,robe:'#D7263D',hands:[[-110,20],[100,104]]});
  g.restore();g.lineWidth=7;g.strokeStyle=INK;rr(150,300,300,330,6);g.stroke();
  for(const x of[108,452])toon(R4(x-22,290,44,360,8),REDL,{lw:8,ox:-8,oy:-4,hl:[x-10,400,5,60]});
  // curved Chinese roof with upturned eaves + ridge pearl
  const roof=()=>{g.beginPath();g.moveTo(18,268);g.quadraticCurveTo(70,300,140,286);g.lineTo(460,286);g.quadraticCurveTo(530,300,582,268);g.quadraticCurveTo(540,250,500,210);g.lineTo(420,140);g.lineTo(180,140);g.lineTo(100,210);g.quadraticCurveTo(60,250,18,268);g.closePath()};
  g.save();roof();g.clip();g.fillStyle='#D7263D';g.fillRect(0,100,600,220);g.strokeStyle='rgba(120,10,20,.55)';g.lineWidth=5;for(let x=40;x<600;x+=26){g.beginPath();g.moveTo(x,140);g.quadraticCurveTo(x,240,x+(x-300)*.12,300);g.stroke()}
  g.fillStyle='rgba(255,255,255,.2)';g.fillRect(0,140,600,18);g.restore();g.lineWidth=9;g.lineJoin='round';g.strokeStyle=INK;roof();g.stroke();
  toon(R4(160,122,280,24,12),GOLDD,{lw:7,ox:-4,oy:-4});for(const s of[-1,1])toon(()=>{g.beginPath();g.moveTo(300+s*140,134);g.quadraticCurveTo(300+s*176,128,300+s*178,96);g.quadraticCurveTo(300+s*160,116,300+s*130,124);g.closePath()},GOLDD,{lw:5,ox:-2,oy:-2});
  toon(C(300,104,22),GOLDD,{lw:6,ox:-4,oy:-5,hl:[292,96,6,4]});toon(R4(64,282,472,16,8),GOLDD,{lw:6,ox:-3,oy:-3});
  // sign board
  toon(R4(196,306,208,64,10),GOLDD,{lw:7,ox:-5,oy:-5});toon(R4(206,315,188,46,8),REDL,{lw:4,ox:-3,oy:-3});
  g.textAlign='center';g.textBaseline='middle';g.font='600 34px Mitr,sans-serif';g.fillStyle='#FFE680';g.fillText(variant==='poe'?'ไม้ปวย':'เซียมซี',300,339);
  return c;
}
function drawLantern(res){const c=document.createElement('canvas');c.width=Math.round(80*res);c.height=Math.round(150*res);g=c.getContext('2d');g.scale(res,res);
  line([[40,0],[40,30]],4);g.save();g.globalAlpha=.4;g.fillStyle='#FF8A4C';g.beginPath();g.arc(40,74,40,0,TAU);g.fill();g.restore();
  toon(E(40,74,30,36),REDL,{lw:5,ox:-5,oy:-5,hl:[30,60,6,12,-.3]});for(const x of[30,40,50])line([[x,40],[x,108]],2,'rgba(26,16,51,.5)');
  toon(R4(24,32,32,10,4),GOLDD,{lw:4,ox:-2,oy:-2});toon(R4(24,106,32,10,4),GOLDD,{lw:4,ox:-2,oy:-2});for(const x of[34,40,46])line([[x,116],[x,142]],4,'#FFC93C');return c}
/* ===== สีมงคลประจำวัน: Thai day colours + ทักษา ring (order 1,2,3,4,7,5,8,6) ===== */
const PLANET={sun:['อาทิตย์','แดง','#E8364A'],mon:['จันทร์','เหลือง','#FFD23F'],tue:['อังคาร','ชมพู','#FF7AB8'],wed:['พุธ','เขียว','#4FD35A'],thu:['พฤหัสบดี','ส้ม','#FF9A3D'],fri:['ศุกร์','ฟ้า','#5AB8FF'],sat:['เสาร์','ม่วง','#9B5CFF'],rahu:['ราหู','ดำ / เทาเข้ม','#4A4A5A']};
const TAKSA=['sun','mon','tue','wed','sat','thu','rahu','fri'];

/* ===== Art for the 3 new booths + their result slips ===== */
function wrapText(txt,maxW){const seg=window.Intl&&Intl.Segmenter?[...new Intl.Segmenter('th',{granularity:'word'}).segment(txt)].map(s=>s.segment):Array.from(txt);
  const lines=[];let cur='';for(const w of seg){const t=cur+w;if(g.measureText(t).width>maxW&&cur){lines.push(cur.trim());cur=w.trimStart()}else cur=t}if(cur.trim())lines.push(cur.trim());return lines}
function shirtPath(x,y,s){return()=>{g.beginPath();g.moveTo(x-18*s,y-34*s);g.lineTo(x-44*s,y-22*s);g.lineTo(x-34*s,y);g.lineTo(x-24*s,y-6*s);g.lineTo(x-24*s,y+36*s);g.lineTo(x+24*s,y+36*s);g.lineTo(x+24*s,y-6*s);g.lineTo(x+34*s,y);g.lineTo(x+44*s,y-22*s);g.lineTo(x+18*s,y-34*s);g.quadraticCurveTo(x,y-22*s,x-18*s,y-34*s);g.closePath()}}
function cookie2d(x,y,s,rot=0){g.save();g.translate(x,y);g.rotate(rot);const p=()=>{g.beginPath();g.moveTo(-50*s,4*s);g.bezierCurveTo(-50*s,-38*s,50*s,-38*s,50*s,4*s);g.quadraticCurveTo(40*s,30*s,14*s,28*s);g.quadraticCurveTo(0,12*s,-14*s,28*s);g.quadraticCurveTo(-40*s,30*s,-50*s,4*s);g.closePath()};
  toon(p,['#F2B85A','#C98A2E','#FFE2A0'],{lw:Math.max(3,5*s),ox:-3*s,oy:-4*s,hl:[-18*s,-18*s,10*s,5*s,-.3]});line([[0,-24*s],[0,13*s]],Math.max(2,3*s),'rgba(120,60,10,.55)');g.restore()}
function crescent2d(x,y,r,up,rot=0){g.save();g.translate(x,y);g.rotate(rot);const p=()=>{g.beginPath();g.arc(0,0,r,Math.PI*.08,Math.PI*.92);g.arc(0,-r*.42,r*.78,Math.PI*.86,Math.PI*.14,true);g.closePath()};
  toon(p,up?['#E8364A','#A8182E','#FF8A96']:['#A8182E','#6E0E1E','#D7263D'],{lw:Math.max(3,r*.09),ox:-2,oy:-3});if(up)toon(hexP(0,r*.55,r*.16),GOLDD,{lw:2,ox:-1,oy:-1});g.restore()}
function stall(res,o){
  const c=boothCanvas(res);g.fillStyle='rgba(10,4,24,.45)';g.beginPath();g.ellipse(300,712,250,30,0,0,TAU);g.fill();
  g.save();rr(118,280,364,250,4);g.clip();const ig=g.createLinearGradient(0,280,0,530);ig.addColorStop(0,o.in[0]);ig.addColorStop(1,o.in[1]);g.fillStyle=ig;g.fillRect(100,260,400,280);
  const rg=g.createRadialGradient(300,430,10,300,430,190);rg.addColorStop(0,'rgba(255,240,200,.55)');rg.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=rg;g.fillRect(100,260,400,280);o.inside();g.restore();
  for(const x of[112,488])toon(R4(x-14,240,28,460,8),o.post,{lw:7,ox:-6,oy:-3});
  toon(R4(96,520,408,184,14),o.counter,{lw:8,ox:-12,oy:-8,hl:[160,560,40,10]});o.front&&o.front();
  const aw=()=>{g.beginPath();g.moveTo(70,170);g.lineTo(530,170);g.lineTo(546,262);for(let i=0;i<8;i++){const x1=546-(i+1)*61.5;g.quadraticCurveTo(x1+30.75,304,x1,262)}g.closePath()};
  g.save();aw();g.clip();o.stripes.forEach((col,i)=>{g.fillStyle=col;g.fillRect(54+i*61.5,160,61.5,160)});g.fillStyle='rgba(30,10,60,.18)';g.fillRect(54,230,500,80);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(54,170,500,12);g.restore();
  g.lineWidth=9;g.lineJoin='round';g.strokeStyle=INK;aw();g.stroke();
  toon(R4(150,96,300,74,18),o.sign,{lw:7,ox:-6,oy:-6});g.textAlign='center';g.textBaseline='middle';g.font='600 34px Mitr,sans-serif';g.fillStyle=o.signInk;g.fillText(o.title,300,134);
  o.deco&&o.deco();return c}
function drawColorBooth(res){const dc=TAKSA.map(k=>PLANET[k][2]);return stall(res,{in:['#3B2A6E','#5A3FA0'],post:['#FFFFFF','#C9D2DE','#fff'],counter:['#B8A4FF','#8A70E0','#E0D6FF'],signInk:INK,sign:['#FFFFFF','#D5DFEE','#fff'],title:'สีมงคล',stripes:dc,
  inside(){line([[130,330],[470,330]],8);line([[130,330],[470,330]],4,'#FFC93C');dc.slice(0,6).forEach((col,i)=>{const x=160+i*56;line([[x,330],[x,346]],3);toon(shirtPath(x,380,.62),[col,shade(col,-.3),shade(col,.5)],{lw:4,ox:-3,oy:-3})});
    bee(300,500,.3,{eyes:'happy',mouth:'grin',hat:'beret',hatCol:'#FF7AB8',hands:[[-110,20],[110,20]]})},
  front(){for(let i=0;i<8;i++)toon(C(140+i*46,610+(i%2)*30,11),[dc[i],shade(dc[i],-.3),'#fff'],{lw:3,ox:-1,oy:-1})},
  deco(){toon(star(118,112,20,9),GOLDD,{lw:4,ox:-2,oy:-2});toon(star(482,112,20,9),GOLDD,{lw:4,ox:-2,oy:-2})}})}
function drawCookieBooth(res){return stall(res,{in:['#5A2A3A','#8A3A4E'],post:['#FFB3C8','#E5537E','#FFE0EA'],counter:['#C98A4B','#94582A','#E8B47C'],signInk:'#8A2443',sign:['#FFF4D6','#E8D0A0','#fff'],title:'คุกกี้เสี่ยงทาย',stripes:['#FF7AB8','#FFFFFF','#FF7AB8','#FFFFFF','#FF7AB8','#FFFFFF','#FF7AB8','#FFFFFF'],
  inside(){toon(R4(196,330,120,170,30),['rgba(220,240,255,.55)','rgba(160,200,230,.55)','rgba(255,255,255,.8)'],{lw:6,ox:-6,oy:-6});toon(R4(206,316,100,22,8),['#FF7AB8','#E5537E','#FFC2D6'],{lw:5,ox:-2,oy:-2});
    for(const[x,y,r]of[[230,470,.5],[280,468,.5],[255,440,.5],[230,410,.45],[282,412,.45]])cookie2d(x,y,r,(x-250)*.004);bee(390,500,.3,{eyes:'happy',mouth:'smile',blush:1,hat:'beret',hatCol:'#FFFFFF',hands:[[-110,20],[100,104]]})},
  front(){g.fillStyle='#FFF4D6';g.beginPath();g.moveTo(96,532);for(let x=96;x<=504;x+=34){g.quadraticCurveTo(x+17,575,x+34,532)}g.lineTo(504,520);g.lineTo(96,520);g.closePath();g.fill();g.lineWidth=5;g.strokeStyle=INK;g.stroke();
    cookie2d(200,620,.8,-.2);cookie2d(300,640,.9);cookie2d(400,620,.8,.2)}})}
// ถูต้นไม้ booth: a big sacred tree on a grassy mound, trunk wrapped in ผ้าสามสี with a jasmine garland, a powder-rubbed patch showing lucky digits, a wooden sign hanging from a low branch
function drawTreeBooth(res){const c=boothCanvas(res),BK=['#8A5A34','#55301A','#A87048'],LF=['#4FC062','#2E8A45','#9BEA7C'],LB=['#2E8A45','#1E6A35','#4FC062'],WD=['#E8B47C','#C98A4B','#FFE0B0'];
  g.fillStyle='rgba(10,4,24,.45)';g.beginPath();g.ellipse(300,712,250,30,0,0,TAU);g.fill();
  // back canopy layer
  for(const[x,y,r]of[[150,250,80],[450,250,80],[300,130,100],[200,160,80],[400,160,80]])toon(C(x,y,r),LB,{lw:7,ox:-6,oy:-8});
  // grassy mound, branches, trunk and roots
  toon(E(300,688,236,34),['#5FCB5A','#3E9E46','#A8EE8A'],{lw:8,ox:-10,oy:-6,hl:[200,672,60,8]});
  for(const[a,b2,w]of[[[272,392],[150,300],30],[[328,392],[452,300],30],[[256,436],[56,404],22]]){line([a,b2],w+10);line([a,b2],w,BK[0])}
  const T=()=>{g.beginPath();g.moveTo(196,690);g.quadraticCurveTo(244,664,244,590);g.lineTo(250,330);g.lineTo(350,330);g.lineTo(356,590);g.quadraticCurveTo(356,664,404,690);g.closePath()};
  toon(T,BK,{lw:8,ox:-12,oy:0});g.save();T();g.clip();for(const[x,k]of[[264,1],[292,-1],[318,1],[340,-1]])line([[x,350],[x+k*6,420],[x-k*4,500],[x+k*5,600],[x,680]],4,BK[1]);g.restore();
  for(const s of[-1,1])toon(()=>{g.beginPath();g.moveTo(300+s*36,646);g.quadraticCurveTo(300+s*96,664,300+s*176,686);g.quadraticCurveTo(300+s*104,688,300+s*46,678);g.closePath()},BK,{lw:6,ox:-4*s,oy:-3});
  g.save();g.beginPath();g.rect(0,683,600,80);g.clip();toon(E(300,688,236,34),['#5FCB5A','#3E9E46','#A8EE8A'],{lw:8,ox:-10,oy:-6});g.restore();
  for(const[x,y]of[[96,676],[132,690],[470,690],[508,676]])line([[x-8,y],[x-4,y-14],[x,y-4],[x+5,y-16],[x+8,y]],4,'#2E7A3A');
  // front canopy
  for(const[x,y,r]of[[96,290,56],[504,290,56],[190,268,76],[410,268,76],[300,252,92],[236,168,74],[364,168,74],[300,104,70]])toon(C(x,y,r),LF,{lw:7,ox:-6,oy:-8,hl:[x-r*.3,y-r*.42,r*.3,r*.15,-.4]});
  for(const[x,y]of[[150,250],[250,220],[352,140],[440,240],[300,300],[206,320],[400,322],[500,280],[290,60]])toon(C(x,y,8),['#FF5C8A','#C83A66','#FFC2D6'],{lw:3,ox:-1,oy:-1});
  line([[90,322],[160,342],[230,352],[300,354],[370,352],[440,342],[510,322]],3);
  lightsAlong([[90,322],[160,342],[230,352],[370,352],[440,342],[510,322]],['#FFE45C','#FF7AB8','#5AD7FF','#7CF06E']);
  // powder-rubbed patch with lucky digits
  toon(E(300,452,46,32,-.05),['rgba(255,250,236,.96)','rgba(225,214,190,.96)','#fff'],{lw:0,ox:-4,oy:-4});
  for(const[x,y]of[[252,430],[348,476],[262,486],[342,424],[300,494]])toon(C(x,y,4),['rgba(255,250,236,.9)','rgba(225,214,190,.9)','#fff'],{lw:0,ox:0,oy:0});
  g.font='38px "Lilita One",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#3A1A08';g.fillText('8',282,455);g.fillStyle='rgba(58,26,8,.5)';g.fillText('9',318,455);
  // ผ้าสามสี bands, bow tails and a jasmine garland
  ['#FF5C8A','#FFD23F','#36B85A'].forEach((col,i)=>{const y=540+i*14;toon(()=>{g.beginPath();g.moveTo(240,y);g.quadraticCurveTo(300,y+12,360,y);g.lineTo(360,y+14);g.quadraticCurveTo(300,y+26,240,y+14);g.closePath()},[col,shade(col,-.3),shade(col,.5)],{lw:3.5,ox:-2,oy:-2})});
  for(const[col,dx]of[['#FF5C8A',-10],['#FFD23F',8]])toon(POLY([[300+dx,566],[300+dx+(dx<0?-12:12),618],[300+dx+(dx<0?-2:2),612],[300+dx+(dx<0?4:-4),622]]),[col,shade(col,-.3),shade(col,.5)],{lw:3,ox:-1,oy:-1});
  for(let i=0;i<9;i++){const x=246+i*13.5,y=590+Math.sin(i/8*Math.PI)*30;toon(C(x,y,7),['#FFFDF4','#E2DCCB','#fff'],{lw:3,ox:-1,oy:-1})}toon(C(300,630,10),['#E8364A','#A8182E','#FF8A96'],{lw:3,ox:-1,oy:-2});
  // wooden sign hanging from the low branch
  line([[100,412],[100,456]],4);line([[226,428],[226,456]],4);
  toon(R4(70,452,186,60,12),WD,{lw:6,ox:-5,oy:-5});g.font='600 34px Mitr,sans-serif';g.fillStyle='#4A2A10';g.fillText('ถูต้นไม้',163,483);
  // powder bowl and the bee
  toon(()=>{g.beginPath();g.ellipse(150,656,30,8,0,Math.PI,TAU);g.quadraticCurveTo(176,684,150,684);g.quadraticCurveTo(124,684,120,656);g.closePath()},SILV,{lw:5,ox:-3,oy:-3});toon(E(150,654,24,8),['#FFFDF4','#E2DCCB','#fff'],{lw:3,ox:-1,oy:-1});
  bee(446,604,.3,{eyes:'happy',mouth:'smile',blush:1,hat:'beret',hatCol:'#4FC062',hands:[[-110,-30],[100,104]]});
  return c}
// ไหว้พระขอพร booth: a Thai temple hall (โบสถ์) seen from the front: white walls, tiered red/orange roof with a gold gable, ช่อฟ้า, ใบระกา and หางหงส์, a seated gold Buddha seen through the arched door
function buddha2d(x,y,s){const GD=['#FFC93C','#D98A0E','#FFF0A0'],DK=['#E0A62A','#C88A10','#F0C050'];g.save();g.translate(x,y);g.scale(s,s);g.translate(-300,-450);
  toon(C(300,436,34),['#FFE7A0','#F0C860','#FFF6D0'],{lw:3,ox:-2,oy:-2});
  for(let i=0;i<9;i++){const a=Math.PI*(1.05+i/8*.9);toon(E(300+Math.cos(a)*30,491+Math.sin(a)*4,6,9,a+Math.PI/2),i%2?['#FF9EC0','#E86A96','#FFD6E6']:['#FFB8D2','#E86A96','#FFE6F0'],{lw:2,ox:-1,oy:-1})}toon(R4(270,486,60,8,3),['#E86A96','#C84A76','#FF9EC0'],{lw:2,ox:0,oy:-1});
  for(const s2 of[-1,1])toon(E(300+s2*15,454,5,15,-s2*.22),GD,{lw:2.5,ox:-1,oy:-1});toon(E(300,454,14,20),GD,{lw:3,ox:-2,oy:-3,hl:[294,446,4,7,-.3]});line([[293,438],[309,470]],3,'#D98A0E');
  toon(E(300,476,31,9),GD,{lw:3,ox:-2,oy:-2});toon(E(300,471,9,3.5),GD,{lw:2,ox:0,oy:-1});
  for(const s2 of[-1,1])toon(E(300+s2*9.5,425,1.8,4.5),GD,{lw:1.5,ox:0,oy:0});toon(C(300,424,9),GD,{lw:3,ox:-1,oy:-2});
  toon(()=>{g.beginPath();g.arc(300,423,9,Math.PI*1.05,Math.PI*1.95);g.closePath()},DK,{lw:2,ox:0,oy:0});toon(C(300,413,3.5),DK,{lw:2,ox:0,oy:0});toon(POLY([[298,411],[302,411],[300,400]]),GD,{lw:2,ox:0,oy:0});
  g.lineWidth=1.4;g.strokeStyle=INK;g.lineCap='round';for(const ex of[296.3,303.7]){g.beginPath();g.arc(ex,425,2.2,.15*Math.PI,.85*Math.PI);g.stroke()}g.beginPath();g.arc(300,428.5,1.6,.2*Math.PI,.8*Math.PI);g.stroke();g.restore()}
function drawPrayBooth(res){const c=boothCanvas(res),GD=['#FFC93C','#D98A0E','#FFF0A0'],WH=['#FFF8EC','#D9CFC0','#fff'],RD=['#C8283E','#8E1A2C','#FF7A8E'],GR=['#2E9E6A','#1C6E48','#6ED6A0'];
  g.fillStyle='rgba(10,4,24,.45)';g.beginPath();g.ellipse(300,712,262,30,0,0,TAU);g.fill();
  // stepped white base and front stairs
  toon(R4(56,652,488,52,8),WH,{lw:8,ox:-8,oy:-6});toon(R4(86,628,428,30,6),WH,{lw:6,ox:-5,oy:-4});line([[86,640],[514,640]],4,'#FFC93C');
  for(let i=0;i<3;i++)toon(R4(222-i*14,628+i*24,156+i*28,24,4),WH,{lw:5,ox:-3,oy:-3});
  // white walls, gold-capped pillars
  toon(R4(116,372,368,260,4),WH,{lw:7,ox:-8,oy:-4});
  for(const x of[132,468]){toon(R4(x-16,360,32,272,6),WH,{lw:6,ox:-6,oy:-3,hl:[x-6,470,4,60]});toon(R4(x-22,350,44,18,5),GD,{lw:5,ox:-2,oy:-3});toon(R4(x-20,606,40,24,4),GD,{lw:5,ox:-2,oy:-3})}
  // pointed-arch windows
  const arch=(x,y,w,h)=>()=>{g.beginPath();g.moveTo(x-w,y+h);g.lineTo(x-w,y);g.quadraticCurveTo(x-w,y-h*.35,x,y-h*.6);g.quadraticCurveTo(x+w,y-h*.35,x+w,y);g.lineTo(x+w,y+h);g.closePath()};
  for(const x of[186,414]){toon(arch(x,470,26,64),GD,{lw:5,ox:-3,oy:-3});toon(arch(x,474,16,54),['#5A1A24','#3A0E18','#7A2A34'],{lw:3,ox:-2,oy:-2})}
  // the arched door with the Buddha inside, lit warm
  toon(arch(300,470,66,160),GD,{lw:7,ox:-4,oy:-4});
  g.save();arch(300,476,52,152)();g.clip();const ig=g.createLinearGradient(0,380,0,630);ig.addColorStop(0,'#4A0A14');ig.addColorStop(1,'#7A1420');g.fillStyle=ig;g.fillRect(230,360,140,280);
  const rg=g.createRadialGradient(300,540,8,300,540,110);rg.addColorStop(0,'rgba(255,224,140,.85)');rg.addColorStop(1,'rgba(255,170,80,0)');g.fillStyle=rg;g.fillRect(230,400,140,240);
  buddha2d(300,548,1.3);toon(R4(246,604,108,24,4),RD,{lw:4,ox:-2,oy:-2});g.restore();g.lineWidth=5;g.strokeStyle=INK;arch(300,476,52,152)();g.stroke();
  // tiered roof: lower skirt, back roof tier, main roof, gold gable (หน้าบัน) with a dharma wheel
  toon(POLY([[34,392],[566,392],[506,334],[94,334]]),RD,{lw:7,ox:-6,oy:-6});line([[40,386],[560,386]],6,'#2E9E6A');
  const tiles=(pts,col,dark)=>{g.save();POLY(pts)();g.clip();g.fillStyle=col;g.fillRect(0,60,600,340);g.strokeStyle=dark;g.lineWidth=3;for(let y=90;y<400;y+=18){g.beginPath();g.moveTo(0,y);g.lineTo(600,y);g.stroke()}g.restore();g.lineWidth=8;g.lineJoin='round';g.strokeStyle=INK;POLY(pts)();g.stroke()};
  tiles([[70,356],[530,356],[300,150]],'#C8283E','rgba(110,10,25,.45)');
  tiles([[112,346],[488,346],[300,118]],'#F06A2E','rgba(150,50,10,.4)');
  // ปั้นลม: gold bargeboards with ใบระกา teeth, ending in หางหงส์ curls, and the ช่อฟ้า hook at the top
  for(const s of[-1,1]){const x0=300+s*188,y0=346;line([[300,112],[x0,y0]],14,INK);line([[300,112],[x0,y0]],8,'#FFC93C');
    for(let i=1;i<10;i++){const u=i/10,x=300+(x0-300)*u,y=112+(y0-112)*u;toon(POLY([[x,y-6],[x+s*10,y-20],[x+s*14,y-4]]),GD,{lw:3,ox:-1,oy:-1})}
    toon(()=>{g.beginPath();g.moveTo(x0,y0+6);g.quadraticCurveTo(x0+s*30,y0+8,x0+s*28,y0-18);g.quadraticCurveTo(x0+s*24,y0-30,x0+s*14,y0-24);g.quadraticCurveTo(x0+s*20,y0-12,x0+s*6,y0-4);g.closePath()},GD,{lw:4,ox:-2,oy:-2})}
  toon(()=>{g.beginPath();g.moveTo(292,120);g.quadraticCurveTo(286,80,304,64);g.quadraticCurveTo(320,56,324,72);g.quadraticCurveTo(312,68,306,80);g.quadraticCurveTo(302,96,310,118);g.closePath()},GD,{lw:4,ox:-2,oy:-2});
  toon(POLY([[166,336],[434,336],[300,182]]),GD,{lw:6,ox:-4,oy:-4});
  toon(C(300,288,30),['#FFE7A0','#F0C860','#FFF6D0'],{lw:4,ox:-2,oy:-2});g.save();g.strokeStyle=INK;g.lineWidth=3;for(let i=0;i<8;i++){const a=i/8*TAU;g.beginPath();g.moveTo(300,288);g.lineTo(300+Math.cos(a)*24,288+Math.sin(a)*24);g.stroke()}g.beginPath();g.arc(300,288,24,0,TAU);g.stroke();g.restore();toon(C(300,288,7),GD,{lw:3,ox:-1,oy:-1});
  // sign, offering candles by the stairs, and the bee praying at the right
  toon(R4(204,334,192,40,12),['#FFF4D6','#E8D0A0','#fff'],{lw:5,ox:-3,oy:-3});g.textAlign='center';g.textBaseline='middle';g.font='600 24px Mitr,sans-serif';g.fillStyle='#8E1A2C';g.fillText('ไหว้พระขอพร',300,355);
  for(const x of[196,404]){toon(R4(x-9,598,18,32,4),['#FFE9A8','#E0C070','#fff'],{lw:4,ox:-2,oy:0});toon(E(x,588,6,11),['#FFB23F','#E8762A','#FFE7A0'],{lw:3,ox:-1,oy:-1})}
  bee(466,612,.3,{eyes:'sleepy',mouth:'smile',blush:1,hands:[[-60,40],[60,40]]});
  return c}
// 2D daruma (hub art + result slip): red egg body, cream face, bold brows, mustache, gold honeycomb emblem. eyes: how many are painted (viewer's left first)
function daruma2d(x,y,s,o={}){const RB=o.body||['#E8364A','#A8182E','#FF8A96'];g.save();g.translate(x,y);g.scale(s,s);
  toon(E(0,0,100,112),RB,{lw:7,ox:-12,oy:-12,hl:[-46,-62,16,30,-.5]});
  toon(E(0,-28,66,56),['#FFF4E0','#E8D8BC','#fff'],{lw:5,ox:-4,oy:-4});g.save();g.lineWidth=4;g.strokeStyle='#FFC93C';E(0,-28,72,62)();g.stroke();g.restore();
  for(const sd of[-1,1])line([[sd*12,-62],[sd*34,-76],[sd*56,-64]],9);
  for(const sd of[-1,1]){const ex=sd*28,ey=-38;toon(C(ex,ey,17),['#FFFFFF','#E0E6EE','#fff'],{lw:4,ox:-1,oy:-1});
    if((o.eyes||0)>=(sd<0?1:2)){g.fillStyle=INK;g.beginPath();g.arc(ex,ey,12,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(ex-4,ey-5,3.2,0,TAU);g.fill()}}
  toon(E(0,-14,7,5),['#F2B8A0','#D99080','#fff'],{lw:3,ox:-1,oy:-1});for(const sd of[-1,1])line([[sd*4,-6],[sd*22,-2],[sd*38,-14]],6);
  g.save();g.lineWidth=4;g.strokeStyle='#8A7A6A';for(const bx of[-22,-7,8,23]){g.beginPath();g.arc(bx,10,7,.2,Math.PI*1.4);g.stroke()}g.restore();
  toon(hexP(0,60,26),['#FFC93C','#D98A0E','#FFF0A0'],{lw:4,ox:-2,oy:-3});toon(hexP(0,60,12),['#E8364A','#A8182E','#FF8A96'],{lw:3,ox:-1,oy:-1});
  for(const sd of[-1,1]){g.save();g.lineWidth=6;g.lineCap='round';g.strokeStyle='#FFC93C';g.beginPath();g.arc(sd*70,32,13,sd<0?-.6:Math.PI-.9,sd<0?Math.PI*.9:Math.PI*2.1);g.stroke();g.restore()}
  g.restore()}
// ตาดารุมะ booth: a two-step wooden stand with a purple cushion, a big daruma with one eye painted, small darumas, paper lanterns and the bee with a brush
function drawDarumaBooth(res){const c=boothCanvas(res),WD=['#C98A4B','#94582A','#E8B47C'],PU=['#7A4AE0','#4A2596','#B79CFF'];
  g.fillStyle='rgba(10,4,24,.45)';g.beginPath();g.ellipse(300,712,250,30,0,0,TAU);g.fill();
  // hanging round lanterns on a rope
  line([[30,70],[300,100],[570,70]],4);for(const[x,y]of[[90,80],[510,80]]){line([[x,y],[x,y+26]],4);toon(E(x,y+66,40,44),['#E8364A','#A8182E','#FF8A96'],{lw:5,ox:-5,oy:-5,hl:[x-14,y+50,7,14,-.3]});
    for(const dy of[-18,0,18])line([[x-38,y+66+dy],[x+38,y+66+dy]],2,'rgba(26,16,51,.35)');toon(R4(x-16,y+18,32,10,4),GOLDD,{lw:3,ox:-1,oy:-1});toon(R4(x-16,y+106,32,10,4),GOLDD,{lw:3,ox:-1,oy:-1})}
  // stand: two wooden steps, purple cushion on top
  toon(R4(60,610,480,94,10),WD,{lw:8,ox:-10,oy:-6,hl:[150,630,60,8]});toon(R4(110,548,380,68,10),WD,{lw:7,ox:-8,oy:-5});
  toon(R4(170,520,260,40,18),PU,{lw:6,ox:-6,oy:-4,hl:[230,528,40,6]});for(const x of[178,422])toon(C(x,552,8),GOLDD,{lw:3,ox:-1,oy:-1});
  // small darumas on the lower step, big one in the middle
  daruma2d(112,556,.55,{eyes:2,body:['#F4F0FF','#C9C2DE','#fff']});daruma2d(488,556,.55,{eyes:2,body:['#FFD84A','#E39A12','#FFF6B8']});
  daruma2d(300,382,1.42,{eyes:1});
  // sign
  toon(R4(206,120,188,52,14),['#FFF4D6','#E8D0A0','#fff'],{lw:6,ox:-4,oy:-4});g.textAlign='center';g.textBaseline='middle';g.font='600 30px Mitr,sans-serif';g.fillStyle='#A8182E';g.fillText('ตาดารุมะ',300,147);
  // bee holding a brush, on the right step
  bee(470,640,.27,{eyes:'happy',mouth:'smile',blush:1,hands:[[-110,-20],[100,104]]});rod([408,608],[436,560],5,'#8A5A2E');toon(E(404,616,6,11,.5),['#1A1033','#000','#4A3A60'],{lw:2,ox:0,oy:0});
  return c}
// 2D beckoning cat (hub art + result slip), after the Designer's reference art: big round head, closed happy eyes, ω mouth, dark nose,
// one paw raised and curled, a gold koban held in the other. White is calico: orange left ear, black right ear, spots on head, body and arm. col: white|red|gold|pink|black
// palette from the Designer's spec (main, shade, highlight)
const NK2={white:['#FFF4DA','#E8DCC0','#FFFFFF'],red:['#E0505F','#8E1A2C','#FF8A98'],gold:['#FFD23F','#D98A0E','#FFF2A8'],pink:['#FFB8D2','#E86A96','#FFE6F0'],black:['#2A2540','#1A1033','#4A4370']};
function neko2d(x,y,s,o={}){const col=o.col||'white',B=NK2[col],cal=col==='white',K=col==='black'?'#FFC93C':INK,PNK=['#FF9EC2','#D9668F','#FFE0EC'],GLD=['#FFC93C','#D98A0E','#FFF2A8'],OR='#F2A33A',BK='#2A2540';
  const spots=(path,list)=>{g.save();path();g.clip();for(const[c,sx,sy,rx,ry,r]of list){g.fillStyle=c;E(sx,sy,rx,ry,r||0)();g.fill()}g.restore();g.save();g.lineWidth=7;g.strokeStyle=INK;path();g.stroke();g.restore()};
  g.save();g.translate(x,y);g.scale(s,s);
  line([[62,70],[104,48],[112,6]],28);line([[62,70],[104,48],[112,6]],18,cal?OR:B[0]);   // tail
  toon(E(0,40,78,62),B,{lw:7,ox:-10,oy:-8,hl:[-40,14,12,20,-.4]});
  if(cal)spots(E(0,40,78,62),[[OR,-74,30,20,26],[BK,74,72,18,22]]);else toon(E(0,54,44,36),['#FFF8EE','#E8DCC8','#fff'],{lw:4,ox:-4,oy:-4});
  for(const sd of[-1,1]){toon(E(sd*30,96,24,13),B,{lw:5,ox:-3,oy:-3});for(const t of[-7,7])line([[sd*30+t,91],[sd*30+t,99]],3,K)}
  // raised paw (beckoning) on the viewer's left: upper arm + forearm, curled paw with toe lines
  {const arm=[[-58,16],[-92,-12],[-108,-56]];line(arm,46);line(arm,33,B[0]);if(cal){g.fillStyle=OR;E(-98,-30,11,13,.5)();g.fill()}}   // one smooth arm from the shoulder up beside the head
  // koban: gold oval with a rim and engraved lines, held by the lower paw
  toon(E(58,40,30,42,.15),GLD,{lw:6,ox:-5,oy:-5,hl:[48,22,6,14,.15]});g.save();g.lineWidth=3;g.strokeStyle='#D98A0E';E(58,40,22,33,.15)();g.stroke();for(const dy of[-10,0,10])line([[50,40+dy],[66,42+dy]],3,'#D98A0E');g.restore();
  toon(C(42,70,18),B,{lw:5,ox:-3,oy:-3});for(const t of[-6,4])line([[42+t,58],[44+t,66]],3,K);
  // ears (calico: orange left, black right) and head
  for(const sd of[-1,1]){const ec=cal?(sd<0?[OR,'#C97A1A','#FFC870']:[BK,'#1A1033','#4A4370']):B;toon(POLY([[sd*84,-104],[sd*68,-172],[sd*24,-140]]),ec,{lw:6,ox:-3,oy:-3});toon(POLY([[sd*72,-116],[sd*66,-152],[sd*40,-134]]),PNK,{lw:0,ox:0,oy:0})}
  toon(E(0,-74,92,76),B,{lw:7,ox:-10,oy:-8,hl:[-48,-116,16,12,-.5]});
  if(cal)spots(E(0,-74,92,76),[[OR,-72,-132,54,42,-.5],[BK,72,-130,50,40,.5]]);
  toon(C(-112,-88,25),B,{lw:6,ox:-4,oy:-4});for(const t of[-9,0,9])line([[-112+t,-110],[-112+t,-98]],3.5,K);   // curled paw with toe lines
  // face
  for(const sd of[-1,1])line([[sd*34-15,-74],[sd*34,-88],[sd*34+15,-74]],7,K);
  g.save();g.globalAlpha=.55;g.fillStyle='#FF7FA8';for(const sd of[-1,1]){E(sd*58,-52,14,9)();g.fill()}g.restore();
  toon(E(0,-58,9,6),col==='black'?['#FF9EC2','#D9668F','#FFE0EC']:['#2A2540','#1A1033','#5A5080'],{lw:2,ox:-1,oy:-1});line([[-15,-46],[-7,-39],[0,-46],[7,-39],[15,-46]],5,K);
  // collar and bell
  toon(E(0,-2,62,12),col==='red'?GLD:['#C8283E','#8E1A2C','#E0505F'],{lw:5,ox:-2,oy:-3});toon(C(0,10,14),GLD,{lw:4,ox:-2,oy:-2,hl:[-4,5,4,4]});line([[0,12],[0,20]],3);toon(C(0,10,3),['#1A1033','#1A1033','#1A1033'],{lw:0,ox:0,oy:0});
  g.restore()}
// 2D นางกวัก, after the Designer's spec and reference art: seated พับเพียบ, calm face with gently closed eyes, dark-brown hair with a gold band on the bun
// and a white flower, cream short-sleeved blouse, red sabai over her left shoulder with its end hanging at her side, gold collar and belt, green skirt in two folds;
// right hand raised at shoulder height, palm down with the fingers curled (the Thai beckon), left hand holding a gold money bag on the lap. Kept gentle and respectful
const NW2={skin:['#F5CBA0','#E0A87A','#FFE3C4'],hair:['#4A3226','#2E1E16','#7A5A44'],red:['#B23A48','#7E1A26','#D85060'],green:['#4F8A50','#2F6034','#7AB070'],gold:['#FFC93C','#D98A0E','#FFF2A8'],cream:['#FFF4DA','#E8DCC0','#FFFFFF']};
function nangkwak2d(x,y,s){const P=NW2;g.save();g.translate(x,y);g.scale(s,s);
  toon(C(0,-150,26),P.hair,{lw:6,ox:-3,oy:-3,hl:[-10,-162,8,5]});toon(E(0,-130,24,6),P.gold,{lw:4,ox:-1,oy:-1});   // bun with a gold band
  toon(POLY([[42,-14],[68,-8],[98,92],[72,98]]),P.red,{lw:5,ox:-3,oy:-3});   // sabai end hanging at her side
  toon(E(44,78,62,38),P.green,{lw:7,ox:-8,oy:-6});toon(E(98,98,18,10,-.2),P.skin,{lw:5,ox:-2,oy:-2});   // back fold and the tucked foot
  toon(E(-22,72,76,46),P.green,{lw:7,ox:-10,oy:-6,hl:[-60,52,22,8,-.1]});
  for(const[dx,dy]of[[-70,74],[-40,94],[-6,96],[-30,58],[20,84],[60,96],[84,76]]){g.fillStyle='#FFC93C';g.beginPath();g.arc(dx,dy,4,0,TAU);g.fill()}
  toon(E(0,8,54,54),P.cream,{lw:6,ox:-6,oy:-5});for(const sd of[-1,1])toon(E(sd*46,-14,18,16),P.cream,{lw:5,ox:-3,oy:-3});
  toon(POLY([[20,-52],[46,-36],[-34,58],[-60,42]]),P.red,{lw:5,ox:-3,oy:-3});   // sabai over her left shoulder
  toon(R4(-50,44,100,12,6),P.gold,{lw:4,ox:-1,oy:-1});toon(C(0,50,8),P.gold,{lw:3,ox:-1,oy:-1});   // gold belt
  // raised right hand (viewer's left): upper arm, forearm up to shoulder height, bangle, palm turned down with curled fingers
  line([[-50,-10],[-72,16],[-78,-40]],26);line([[-50,-10],[-72,16],[-78,-40]],17,P.skin[0]);line([[-88,-34],[-68,-34]],7,'#FFC93C');
  toon(E(-84,-52,17,12,-.35),P.skin,{lw:5,ox:-2,oy:-2});for(const[fx,fy]of[[-100,-58],[-104,-50],[-102,-42]])toon(E(fx,fy,9,5,.55),P.skin,{lw:3,ox:-1,oy:-1});
  // money bag on the lap with a flared top, held by the left hand with a bangle
  toon(E(34,70,26,26),P.gold,{lw:6,ox:-4,oy:-4,hl:[24,60,6,9]});toon(POLY([[20,40],[34,48],[48,40],[44,28],[34,36],[24,28]]),P.gold,{lw:4,ox:-1,oy:-1});line([[22,46],[46,46]],5,'#8E1A2C');
  line([[46,-10],[60,30],[30,58]],24);line([[46,-10],[60,30],[30,58]],15,P.skin[0]);line([[34,48],[44,60]],6,'#FFC93C');toon(C(26,60,11),P.skin,{lw:4,ox:-1,oy:-1});
  // gold collar and pendant
  const arc=[...Array(9)].map((_,i)=>{const t=Math.PI*(i/8);return[Math.cos(t)*36,-40+Math.sin(t)*16]});line(arc,14);line(arc,9,'#FFC93C');toon(C(0,-22,7),P.gold,{lw:3,ox:-1,oy:-1});
  // ears, head, hair with a centre peak, calm face
  for(const sd of[-1,1])toon(C(sd*56,-78,11),P.skin,{lw:5,ox:-2,oy:-2});
  toon(C(0,-82,56),P.skin,{lw:7,ox:-8,oy:-6,hl:[-28,-104,10,8]});
  toon(()=>{const a=.32,ex=57*Math.cos(a),ey=-82-57*Math.sin(a);g.beginPath();g.moveTo(-ex,ey);g.arc(0,-82,57,Math.PI+a,-a);g.quadraticCurveTo(28,-122,0,-108);g.quadraticCurveTo(-28,-122,-ex,ey);g.closePath()},P.hair,{lw:6,ox:-3,oy:-3,hl:[-24,-126,12,5,-.3]});
  for(const sd of[-1,1]){line([[sd*22-10,-96],[sd*22,-100],[sd*22+10,-97]],3);line([[sd*22-10,-82],[sd*22,-76],[sd*22+10,-82]],5)}
  g.save();g.globalAlpha=.5;g.fillStyle='#FF8FA8';for(const sd of[-1,1]){E(sd*36,-64,10,6)();g.fill()}g.restore();line([[-3,-68],[3,-68]],3,'#C08060');line([[-8,-58],[0,-54],[8,-58]],4);
  for(let i=0;i<5;i++){const a=i/5*TAU-Math.PI/2;toon(C(24+Math.cos(a)*9,-150+Math.sin(a)*9,7),P.cream,{lw:3,ox:-1,oy:-1})}toon(C(24,-150,5),P.gold,{lw:2,ox:0,oy:0});   // flower
  g.restore()}
// กวักเรียกโชค booth: a little shop front with a tiled awning and short indigo noren, the lucky cat and นางกวัก on a red cushion, the bee beckoning back
function drawNekoBooth(res){const c=boothCanvas(res),WD=['#C98A4B','#94582A','#E8B47C'],RED=['#E8364A','#A8182E','#FF8A96'];
  g.fillStyle='rgba(10,4,24,.45)';g.beginPath();g.ellipse(300,712,250,30,0,0,TAU);g.fill();
  for(const x of[78,522])rod([x,150],[x,640],16,'#94582A');
  toon(POLY([[30,158],[570,158],[520,92],[80,92]]),['#3B4A9E','#232C66','#6A7AD0'],{lw:7,ox:-6,oy:-6});
  for(let i=0;i<7;i++){const x=104+i*65;line([[x,98],[x-14,154]],3,'rgba(26,16,51,.45)')}
  toon(R4(54,150,492,24,6),WD,{lw:6,ox:-4,oy:-3});
  for(const[x,w]of[[96,128],[236,128],[376,128]])toon(R4(x,176,w,92,4),['#2E3F8F','#1E2A66','#5468C8'],{lw:5,ox:-4,oy:-4});
  toon(R4(196,40,208,52,14),['#FFF4D6','#E8D0A0','#fff'],{lw:6,ox:-4,oy:-4});g.textAlign='center';g.textBaseline='middle';g.font='600 30px Mitr,sans-serif';g.fillStyle='#A8182E';g.fillText('กวักเรียกโชค',300,67);
  // counter and cushion
  toon(R4(64,560,472,112,10),WD,{lw:8,ox:-10,oy:-6,hl:[150,580,60,8]});toon(R4(46,536,508,32,8),WD,{lw:7,ox:-6,oy:-4});
  for(const x of[200,300,400]){toon(E(x,616,20,28),['#FFC93C','#D98A0E','#FFF0A0'],{lw:4,ox:-2,oy:-2});g.save();g.lineWidth=2.5;g.strokeStyle='#D98A0E';E(x,616,12,19)();g.stroke();g.restore()}
  toon(R4(110,500,380,44,20),RED,{lw:6,ox:-6,oy:-4,hl:[180,508,50,6]});for(const x of[118,482])toon(C(x,532,8),GOLDD,{lw:3,ox:-1,oy:-1});
  neko2d(208,402,1.0,{col:'white'});nangkwak2d(408,418,.84);
  bee(500,656,.26,{eyes:'happy',mouth:'smile',blush:1,hands:[[-110,-20],[96,-112]]});
  return c}
function drawGamesBooth(res){const c=boothCanvas(res),WD=['#C98A4B','#94582A','#E8B47C'],GR=['#4FAE50','#2F7A3A','#8ED88A'],RD=['#E8364A','#A8182E','#FF8A96'],GO=['#FFD23F','#D98A0E','#FFF0A0'];
  g.fillStyle='rgba(10,4,24,.45)';g.beginPath();g.ellipse(300,712,250,30,0,0,TAU);g.fill();
  for(const x of[78,522])rod([x,150],[x,640],16,'#94582A');
  toon(R4(100,176,400,330,14),['#CDEFA0','#9ADB7A','#F2FFD0'],{lw:8,ox:-8,oy:-6});
  g.save();R4(100,176,400,330,14)();g.clip();toon(E(180,520,200,110),['#7CC86C','#4FAE50','#A8E898'],{lw:6,ox:-4,oy:-4});toon(E(440,530,190,100),['#5FB258','#3F8A3C','#8ED88A'],{lw:6,ox:-4,oy:-4});
  toon(C(430,238,30),GO,{lw:6,ox:-4,oy:-5});for(const[x,y,s]of[[190,230,1],[300,276,.7]]){toon(E(x,y,46*s,20*s),['#fff','#DDE6F5','#fff'],{lw:5,ox:-3,oy:-3})}
  toon(C(236,300,22),RD,{lw:5,ox:-3,oy:-4});toon(E(236,280,12,5),GR,{lw:4,ox:-2,oy:-2});toon(E(330,350,16,32,.3),GO,{lw:5,ox:-3,oy:-3});toon(E(318,370,12,26,-.3),GR,{lw:4,ox:-2,oy:-2});
  g.restore();
  toon(POLY([[30,158],[570,158],[520,92],[80,92]]),GR,{lw:7,ox:-6,oy:-6});
  for(let i=0;i<7;i++){const x=104+i*65;toon(POLY([[x,98],[x+32,98],[x+26,154],[x-6,154]]),i%2?['#FFF4D6','#E8D0A0','#fff']:GR,{lw:3,ox:-2,oy:-2})}
  toon(R4(54,150,492,24,6),WD,{lw:6,ox:-4,oy:-3});
  toon(R4(216,40,168,52,14),['#FFF4D6','#E8D0A0','#fff'],{lw:6,ox:-4,oy:-4});g.textAlign='center';g.textBaseline='middle';g.font='600 30px Mitr,sans-serif';g.fillStyle='#2F7A3A';g.fillText('ซุ้มเกม',300,67);
  toon(R4(64,560,472,112,10),WD,{lw:8,ox:-10,oy:-6,hl:[150,580,60,8]});toon(R4(46,536,508,32,8),WD,{lw:7,ox:-6,oy:-4});
  for(const[x,w]of[[110,100],[250,100],[390,100]]){toon(R4(x,582,w,70,6),['#B77C3A','#8A5A1E','#DDA463'],{lw:5,ox:-3,oy:-3})}
  for(const x of[132,170,208])toon(C(x,574,17),RD,{lw:4,ox:-2,oy:-3});for(const x of[272,310,348])toon(E(x,574,13,24),GO,{lw:4,ox:-2,oy:-3});
  for(const x of[412,450,488-6])toon(C(x,574,17),RD,{lw:4,ox:-2,oy:-3});
  bee(500,656,.26,{eyes:'happy',mouth:'smile',blush:1,hands:[[-110,-20],[96,-112]]});
  return c}
function drawPoeBooth(res){const c=drawSiamBooth(res,'poe');return c}
/* result slips (same 408x680 footprint as the เซียมซี slip) */
function slipBase(T,head,col){const c=document.createElement('canvas');c.width=816;c.height=1360;g=c.getContext('2d');g.scale(2,2);const W=408,H=680;
  g.fillStyle='#FFF8E6';rr(4,4,W-8,H-8,18);g.fill();g.lineWidth=7;g.strokeStyle=INK;rr(4,4,W-8,H-8,18);g.stroke();g.setLineDash([6,8]);g.lineWidth=3;g.strokeStyle=col;rr(20,20,W-40,H-40,12);g.stroke();g.setLineDash([]);
  toon(R4(46,40,W-92,56,12),[col,shade(col,-.3),shade(col,.5)],{lw:5,ox:-4,oy:-4});g.textAlign='center';g.textBaseline='middle';g.font='600 28px Mitr,sans-serif';g.fillStyle='#fff';g.lineWidth=6;g.strokeStyle=INK;g.lineJoin='round';g.strokeText(head,W/2,68);g.fillText(head,W/2,68);
  return{c,W,H}}
function ribbon(y,T,W){toon(()=>{g.beginPath();g.moveTo(56,y);g.lineTo(W-56,y);g.lineTo(W-40,y+26);g.lineTo(W-56,y+52);g.lineTo(56,y+52);g.lineTo(40,y+26);g.closePath()},[T.main,shade(T.main,-.3),shade(T.main,.5)],{lw:5,ox:-3,oy:-4});
  g.font='600 25px Mitr,sans-serif';g.fillStyle=INK;g.fillText(T.th,W/2,y+27)}
function masIdle(m,first,lines){m.bob.position.y=0;m.sq.scale.set(1,1,1);m.eyesSet('open');m.mouth('smile');m.pose('rest',.4);loop(gsap.delayedCall(.7,()=>say(first)));
  const blink=()=>{loop(gsap.to(m.eyes.map(e=>e.scale),{y:.1,duration:.06,yoyo:true,repeat:1}));loop(gsap.delayedCall(rnd(2,4),blink))};loop(gsap.delayedCall(1.2,blink));
  const wave=()=>{m.pose('wave',.3);loop(gsap.delayedCall(1.1,()=>m.pose('rest',.4)));loop(gsap.delayedCall(rnd(5,6.5),()=>{say(lines[irnd(0,lines.length-1)]);wave()}))};loop(gsap.delayedCall(3,wave))}
function masCheer(m,txt){m.eyesSet('happy');m.mouth('grin');m.pose('cheer',.3);m.hop();if(txt)say(txt,false)}
function masPoint(m,txt,wow){m.eyesSet(wow?'wide':'open');m.mouth(wow?'o':'smile');m.pose(m.side<0?'pointR':'pointL',.35);if(wow)m.hop();if(txt)say(txt)}
function masFocus(m){hush();m.eyesSet('closed');m.mouth('smile');m.pose('focus',.4)}
function masWow(m){m.eyesSet('wide');m.mouth('o');m.pose('cheer',.25);m.hop()}
function capsule2d(x,y,r,col,open){const top=()=>{g.beginPath();g.arc(0,0,r,Math.PI,TAU);g.closePath()},bot=()=>{g.beginPath();g.arc(0,0,r,0,Math.PI);g.closePath()};
  g.save();g.translate(x,y);toon(bot,['#FFF8EC','#D5CFC0','#fff'],{lw:Math.max(3,r*.1),ox:-2,oy:-3});if(open){g.translate(r*.55,-r*.95);g.rotate(-.55)}toon(top,[col,shade(col,-.28),shade(col,.55)],{lw:Math.max(3,r*.1),ox:-2,oy:-3,hl:[-r*.35,-r*.55,r*.18,r*.1,-.4]});g.restore()}
function drawGachaBooth(res){return stall(res,{in:['#3A1450','#6A2A8A'],post:['#FFC93C','#D98A0E','#FFF0A0'],counter:['#E8364A','#A8182E','#FF8A96'],signInk:INK,sign:['#FFF4D6','#E8D0A0','#fff'],title:'ตู้กาชา',stripes:['#FF7AB8','#FFE45C','#5AB8FF','#B15CFF','#FF7AB8','#FFE45C','#5AB8FF','#B15CFF'],
  inside(){toon(R4(200,430,130,100,12),REDL,{lw:6,ox:-5,oy:-5});toon(C(265,380,62),['rgba(220,245,255,.55)','rgba(160,210,240,.55)','rgba(255,255,255,.85)'],{lw:6,ox:-5,oy:-6});
    [[240,400,'#5AB8FF'],[272,408,'#F4F1EA'],[298,392,'#B15CFF'],[252,370,'#FFC21A'],[284,372,'#FF7AB8'],[262,345,'#F4F1EA']].forEach(([x,y,col])=>capsule2d(x,y,14,col));
    toon(C(232,474,14),GOLDD,{lw:4,ox:-1,oy:-1});toon(R4(270,488,40,24,6),DRK,{lw:4,ox:-1,oy:-1});
    bee(400,500,.3,{eyes:'happy',mouth:'grin',blush:1,hat:'beret',hatCol:'#B15CFF',hands:[[-110,20],[110,20]]})},
  front(){[[150,612,'#5AB8FF'],[230,630,'#FFC21A'],[370,630,'#B15CFF'],[450,612,'#FF7AB8']].forEach(([x,y,col])=>capsule2d(x,y,20,col))},
  deco(){toon(star(118,112,20,9),GOLDD,{lw:4,ox:-2,oy:-2});toon(star(482,112,20,9),GOLDD,{lw:4,ox:-2,oy:-2})}})}


/* ================= Tunables ================= */
const CFG={
  reversedChance:.35,   // chance a card comes out reversed
  chargeTime:1.0,       // accumulation length (s)
  flashMax:.8,          // white bloom cap
  camPush:.12,          // camera push-in fraction
};
/* luck tiers, low -> high (each card's tier comes from tierOf in the data). burst = explosion strength, shake = px, rib = ribbons, beams = light pillars */
const LUCK=[
 {en:'TAKE CARE',th:'ควรระวังนิดนึง',msg:'ช่วงนี้ขอให้ใจเย็นและรอบคอบ ทุกอย่างผ่านไปได้ ผึ้งน้อยเป็นกำลังใจให้นะ',main:'#7FB8C8',light:'#BFE3EC',bg1:'#14303A',bg2:'#3A6A78',wood:'#4E95A8',band:'#AEBBC8',rivet:'#DDE5EC',gem:'#8FD8F0',burst:.7,shake:0,flash:.35,rib:0,beams:0,note:440},
 {en:'BALANCED',th:'ดวงกลาง ๆ',msg:'ค่อยเป็นค่อยไป แล้วทุกอย่างจะลงตัวเอง',main:'#4FD35A',light:'#C8FF8E',bg1:'#0B3A2B',bg2:'#1C7346',wood:'#69C85C',band:'#8D9AAB',rivet:'#C9D1DB',gem:'#7CF06E',burst:1,shake:5,flash:.5,rib:10,beams:0,note:494},
 {en:'LUCKY!',th:'ดวงดี',msg:'มีแรงหนุนเข้ามาเรื่อย ๆ จังหวะเป็นใจ',main:'#3FA7FF',light:'#A6E4FF',bg1:'#0A1F55',bg2:'#1F56B8',wood:'#4FA3F0',band:'#D3DCE6',rivet:'#FFFFFF',gem:'#5AD7FF',burst:1.35,shake:8,flash:.6,rib:20,beams:0,note:523},
 {en:'SUPER LUCKY!',th:'ดวงดีมาก',msg:'ดวงกำลังขึ้น ลงมือตามที่ตั้งใจได้เลย',main:'#B15CFF',light:'#E6BDFF',bg1:'#250B4C',bg2:'#6224B0',wood:'#A865F0',band:'#DCD3EE',rivet:'#FFFFFF',gem:'#D68BFF',burst:1.8,shake:12,flash:.7,rib:34,beams:5,note:587},
 {en:'JACKPOT!',th:'ดวงเฮงสุด ๆ',msg:'พลังดวงพุ่งสุด จังหวะทองของคุณมาถึงแล้ว',main:'#FFC21A',light:'#FFF2A8',bg1:'#3D1F00',bg2:'#C27200',wood:'#F7B733',band:'#FFD34D',rivet:'#FFF0A0',gem:'#FF7AB8',burst:2.6,shake:18,flash:.8,rib:50,beams:7,note:659},
];
const TOPICS=[
 {id:'general',th:'ภาพรวม',main:'#FFC21A',light:'#FFF2A8',bg1:'#3D1F00',bg2:'#C27200',wood:'#F7B733',band:'#FFD34D',rivet:'#FFF0A0',gem:'#FF7AB8'},
 {id:'love',th:'ความรัก',main:'#FF5C8A',light:'#FFC2D6',bg1:'#4A0B26',bg2:'#B8235A',wood:'#FF7FA3',band:'#FFE0EA',rivet:'#FFFFFF',gem:'#FF3D7F'},
 {id:'money',th:'การเงิน',main:'#4FD35A',light:'#C8FF8E',bg1:'#0B3A2B',bg2:'#1C7346',wood:'#69C85C',band:'#FFD34D',rivet:'#FFF0A0',gem:'#7CF06E'},
 {id:'work',th:'การงาน',main:'#3FA7FF',light:'#A6E4FF',bg1:'#0A1F55',bg2:'#1F56B8',wood:'#4FA3F0',band:'#D3DCE6',rivet:'#FFFFFF',gem:'#5AD7FF'},
];

/* ================= Audio ================= */
const SFX={ctx:null,out:null,muted:false,
  init(){if(this.ctx)return;const Cx=window.AudioContext||window.webkitAudioContext;if(!Cx)return;
    try{this.ctx=new Cx();const comp=this.ctx.createDynamicsCompressor();this.out=this.ctx.createGain();this.out.gain.value=this.muted?0:.6;this.out.connect(comp);comp.connect(this.ctx.destination);}catch(e){this.ctx=null}},
  setMute(m){this.muted=m;if(this.out)this.out.gain.setTargetAtTime(m?0:.6,this.ctx.currentTime,.02)},
  tone(f,d,type='sine',v=.25,f2=0,dl=0){const c=this.ctx;if(!c)return;const t=c.currentTime+dl,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(this.out);o.start(t);o.stop(t+d+.05)},
  noise(d,v=.3,ff=1200,ft='lowpass',dl=0,ff2=0){const c=this.ctx;if(!c)return;const t=c.currentTime+dl,n=Math.floor(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;
    const s=c.createBufferSource();s.buffer=b;const f=c.createBiquadFilter();f.type=ft;f.frequency.setValueAtTime(ff,t);if(ff2)f.frequency.exponentialRampToValueAtTime(ff2,t+d);const g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(this.out);s.start(t)},
  jump(){this.tone(280,.16,'square',.09,620);this.tone(420,.12,'triangle',.12,900)},
  land(){this.tone(140,.18,'sine',.35,55);this.noise(.12,.18,700)},
  shuffle(){for(let i=0;i<7;i++)this.noise(.05,.12,3000,'bandpass',i*.045)},
  rattle(){for(let i=0;i<4;i++)this.tone(rnd(500,700),.04,'square',.04,0,i*.06)},
  chord(f0){[1,1.26,1.5].forEach((k,i)=>{this.tone(f0*k,.5,'triangle',.15,0,i*.06);this.tone(f0*k*2,.3,'sine',.05,0,i*.06)});this.noise(.25,.05,6000,'highpass')},
  rise(d){const c=this.ctx;if(!c)return;const t=c.currentTime,o=c.createOscillator(),l=c.createOscillator(),lg=c.createGain(),g=c.createGain(),f=c.createBiquadFilter();
    o.type='sawtooth';o.frequency.setValueAtTime(160,t);o.frequency.exponentialRampToValueAtTime(1300,t+d);l.frequency.setValueAtTime(8,t);l.frequency.linearRampToValueAtTime(26,t+d);lg.gain.value=.08;l.connect(lg);lg.connect(g.gain);
    f.type='lowpass';f.frequency.setValueAtTime(600,t);f.frequency.exponentialRampToValueAtTime(5000,t+d);g.gain.setValueAtTime(.02,t);g.gain.linearRampToValueAtTime(.2,t+d);g.gain.linearRampToValueAtTime(0,t+d+.05);
    o.connect(f);f.connect(g);g.connect(this.out);o.start(t);l.start(t);o.stop(t+d+.1);l.stop(t+d+.1);this.noise(d,.05,800,'bandpass',0,6000)},
  boom(){this.tone(95,1.1,'sine',.55,28);this.tone(60,1.1,'triangle',.3,30);this.noise(1.4,.45,2600,'lowpass',0,120);this.noise(.35,.25,4000,'highpass')},
  pop(){this.tone(700,.08,'sine',.18,1500)},
  tick(){this.tone(1900,.025,'square',.035)},
  whoosh(){this.noise(.3,.12,600,'bandpass',0,3000)},
  horn(){const n=[523,659,784,1047,988,1047];n.forEach((f,i)=>{const d=i===n.length-1?.7:.16;this.tone(f,d,'sawtooth',.06,0,i*.13);this.tone(f/2,d,'square',.035,0,i*.13);this.tone(f,d,'triangle',.11,0,i*.13)})},
};

/* ================= Three.js ================= */
const glC=$('#gl');
function flatGeo(gm){const n=gm.index?gm.toNonIndexed():gm;n.computeVertexNormals();return n}
// cards (3D, thick, chamfered)
const CW=1.6,CH=2.76;
const KPOSE={rest:[[0,.28],[0,.28]],wave:[[0,.28],[-.15,2.6]],cheer:[[-.2,2.5],[-.2,2.5]],focus:[[-1.15,.55],[-1.15,.55]],point:[[-.35,1.45],[0,.28]]};
// ---- booth mascots: one bee builder, the outfit differs per booth. side = which side of the prop it stands on (-1 left, 1 right) ----
const MPOSE=Object.assign({pointR:[[0,.28],[-.35,1.45]],pointL:[[-.35,1.45],[0,.28]]},KPOSE);
// post: normals+depth edge detection, 1.5x supersampling, MSAA
let cssW=2,cssH=2,dpr=1;
const VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';

/* ================= Layout ================= */
const L={h0:2,dist:10,tf:Math.tan(15*Math.PI/180)};const ZC=2.4;
const fxC=$('#fx'),fx2=fxC.getContext('2d');
function layout(){
  cssW=innerWidth;cssH=innerHeight;dpr=Math.min(devicePixelRatio||1,2);
  fxC.width=Math.round(cssW*dpr);fxC.height=Math.round(cssH*dpr);fxClear=false;
  const asp=cssW/cssH,top=150+(cssW<600?62:0),bot=Math.max(($('#ctrl').offsetHeight||170),fanH())+22,fh=Math.max(.3,(cssH-top-bot)/cssH);
  L.h0=Math.max(3.4/(2*fh*.9),3.4/(1.8*asp),2.2);L.dist=L.h0/L.tf;L.fIdle=(top+(cssH-bot))/2/cssH;
  if(typeof layout3d!=='undefined')layout3d(asp);
}
function fanH(){return Math.min(innerHeight*.2,190)+40}

/* ================= Particles ================= */
const P=[];let orbitC={cx:0,cy:0,rx:0,ry:0};
function add(p){if(P.length<(LOWMEM?700:1400))P.push(Object.assign({life:0,max:1,x:0,y:0,vx:0,vy:0,g:0,drag:.98,size:4,col:'#fff',rot:0,vr:0},p))}
function burstRing(x,y,n,col,sp=260){n=Math.round(n*PK);for(let i=0;i<n;i++){const a=i/n*TAU+rnd(-.1,.1),v=sp*rnd(.7,1.15);add({t:'spark',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,drag:.9,max:rnd(.5,.9),size:rnd(3,5),col})}}
function wave(x,y,col,dl=0,sp=900,mx=.7,r0=12){add({t:'ring',x,y,r:r0,vr:sp,max:mx,col,life:-dl})}
function updFx(dt){
  for(let i=P.length-1;i>=0;i--){const p=P[i];p.life+=dt;if(p.life<0)continue;
    if(p.max>0&&p.life>=p.max){P.splice(i,1);continue}
    if(p.t==='inhale'){const dx=p.tx-p.x,dy=p.ty-p.y,d=Math.hypot(dx,dy)||1;const acc=1400+p.life*2400;p.vx=(p.vx+dx/d*acc*dt)*.93;p.vy=(p.vy+dy/d*acc*dt)*.93;if(d<16){P.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;continue}
    if(p.t==='orbit'){p.a+=p.w*dt;p.tr.unshift([p.x,p.y]);if(p.tr.length>9)p.tr.pop();p.x=orbitC.cx+Math.cos(p.a)*orbitC.rx*p.k;p.y=orbitC.cy+Math.sin(p.a)*orbitC.ry*p.k;continue}
    if(p.t==='ring'){p.r+=p.vr*dt;p.vr*=Math.pow(.9,dt*60);continue}
    if(p.t==='curve'){const u=Math.min(1,p.life/p.max),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,k=1-e;p.x=k*k*p.p0[0]+2*k*e*p.p1[0]+e*e*p.p2[0];p.y=k*k*p.p0[1]+2*k*e*p.p1[1]+e*e*p.p2[1];p.rot+=dt*6;continue}
    const f=Math.pow(p.drag,dt*60);p.vx*=f;p.vy*=f;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;
  }
}
function drawHexP(x,y,r,spin){const c=fx2;c.save();c.translate(x,y);c.rotate(spin*.4);c.scale(Math.max(.15,Math.abs(Math.cos(spin))),1);c.beginPath();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();
  c.fillStyle='#FFC93C';c.fill();c.lineWidth=2.4;c.strokeStyle=INK;c.stroke();c.fillStyle='#FFF2B0';c.beginPath();c.arc(-r*.25,-r*.25,r*.25,0,TAU);c.fill();c.restore()}
function drawMini(x,y,s,spin){const c=fx2;c.save();c.translate(x,y);c.rotate(spin*.5);c.scale(Math.max(.12,Math.abs(Math.cos(spin))),1);c.fillStyle='#4b2a86';c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.roundRect?c.roundRect(-s*.6,-s,s*1.2,s*2,3):c.rect(-s*.6,-s,s*1.2,s*2);c.fill();c.stroke();c.fillStyle='#FFC93C';c.fillRect(-s*.25,-s*.3,s*.5,s*.6);c.restore()}
let fxClear=false;
function drawFx(){
  if(!P.length){if(fxClear)return;fxClear=true}else fxClear=false;// nothing to draw and already wiped: skip the full-screen clear
  const c=fx2;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,cssW,cssH);
  for(const p of P){if(p.life<0)continue;const u=p.max>0?p.life/p.max:0,a=p.max>0?1-u*u:1;
    switch(p.t){
    case'spark':case'inhale':c.globalCompositeOperation='lighter';if(p.t==='inhale'){const d=Math.hypot(p.tx-p.x,p.ty-p.y);if(d<70){c.globalAlpha=a*.5*d/70;c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.size*.8,0,TAU);c.fill();break}}c.globalAlpha=a*.18;c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.size*3.2,0,TAU);c.fill();
      c.globalAlpha=a;c.beginPath();c.arc(p.x,p.y,p.size*(p.t==='inhale'?.8:1-u*.5),0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(p.x,p.y,p.size*.45,0,TAU);c.fill();break;
    case'streak':{c.globalCompositeOperation='lighter';const sp=Math.hypot(p.vx,p.vy),k=Math.min(.09,60/(sp+1)*.1)+.03;c.lineCap='round';
      c.globalAlpha=a*.2;c.strokeStyle=p.col;c.lineWidth=p.size*3;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*k,p.y-p.vy*k);c.stroke();
      c.globalAlpha=a;c.strokeStyle='#fff';c.lineWidth=p.size*.7;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*k*.8,p.y-p.vy*k*.8);c.stroke();break}
    case'star':{c.globalCompositeOperation='lighter';const tw=.6+.4*Math.sin(p.life*22+p.size);c.globalAlpha=a*tw;c.fillStyle=p.col;const s=p.size*tw;
      c.beginPath();for(let i=0;i<8;i++){const r=i%2?s*.25:s,an=i*Math.PI/4;c.lineTo(p.x+Math.cos(an)*r,p.y+Math.sin(an)*r)}c.fill();c.globalAlpha=a*.15;c.beginPath();c.arc(p.x,p.y,s*1.6,0,TAU);c.fill();break}
    case'ring':c.globalCompositeOperation='lighter';c.strokeStyle=p.col;c.globalAlpha=a*.16;c.lineWidth=22*(1-u*.5);c.beginPath();c.arc(p.x,p.y,p.r,0,TAU);c.stroke();
      c.globalAlpha=a*.42;c.lineWidth=8*(1-u*.5);c.stroke();c.strokeStyle='#fff';c.globalAlpha=a*.95;c.lineWidth=2.2;c.stroke();break;
    case'crumb':c.globalCompositeOperation='source-over';c.globalAlpha=Math.min(1,a*1.5);c.fillStyle='#E0A050';c.strokeStyle=INK;c.lineWidth=1.5;c.beginPath();c.arc(p.x,p.y,p.size,0,TAU);c.fill();c.stroke();break;
    case'hex':c.globalCompositeOperation='source-over';c.globalAlpha=Math.min(1,a*1.5);drawHexP(p.x,p.y,p.size,p.rot);break;
    case'mini':case'curve':c.globalCompositeOperation='source-over';c.globalAlpha=Math.min(1,a*1.5);drawMini(p.x,p.y,p.size,p.rot);break;
    case'ribbon':c.globalCompositeOperation='source-over';c.globalAlpha=Math.min(1,a*1.6);c.save();c.translate(p.x,p.y);c.rotate(p.rot);c.scale(1,Math.cos(p.life*p.fl));c.fillStyle=p.col;c.fillRect(-p.size*.35,-p.size,p.size*.7,p.size*2);c.restore();break;
    case'dust':c.globalCompositeOperation='lighter';c.globalAlpha=Math.sin(u*Math.PI)*.55;c.fillStyle=p.col;c.beginPath();c.arc(p.x+Math.sin(p.life*2+p.size)*6,p.y,p.size,0,TAU);c.fill();break;
    case'orbit':{c.globalCompositeOperation='lighter';const fa=Math.min(1,p.life*2);p.tr.forEach((q,j)=>{c.globalAlpha=fa*(1-j/9)*.5;c.fillStyle=p.col;c.beginPath();c.arc(q[0],q[1],p.size*(1-j/12),0,TAU);c.fill()});
      c.globalAlpha=fa*.25;c.beginPath();c.arc(p.x,p.y,p.size*3,0,TAU);c.fill();c.globalAlpha=fa;c.fillStyle='#fff';c.beginPath();c.arc(p.x,p.y,p.size*.8,0,TAU);c.fill();break}
    }}
  c.globalAlpha=1;c.globalCompositeOperation='source-over';
}

/* ================= UI ================= */
const titleEl=$('#title'),subEl=$('#sub');
function graphemes(s){if(window.Intl&&Intl.Segmenter)return[...new Intl.Segmenter('th',{granularity:'grapheme'}).segment(s)].map(x=>x.segment);return Array.from(s)}
function smash(text,sub){
  gsap.killTweensOf('#title span');titleEl.style.fontSize='';titleEl.innerHTML=graphemes(text).map(ch=>ch===' '?'<span class="sp1"> </span>':`<span>${ch}</span>`).join('');
  if(titleEl.scrollWidth>cssW-16)titleEl.style.fontSize=Math.floor(parseFloat(getComputedStyle(titleEl).fontSize)*(cssW-16)/titleEl.scrollWidth)+'px';
  const sp=titleEl.querySelectorAll('span');
  gsap.fromTo(sp,{scale:3.4,y:-60,opacity:0,rotation:()=>rnd(-25,25)},{scale:1,y:0,opacity:1,rotation:0,duration:.42,ease:'back.out(3.2)',stagger:{each:.04,onComplete(){gsap.fromTo(this.targets()[0],{scaleY:.7,scaleX:1.25},{scaleY:1,scaleX:1,duration:.5,ease:'elastic.out(1.2,.35)'})}}});
  if(sub!==undefined){subEl.textContent=sub;gsap.fromTo(subEl,{opacity:0,y:10},{opacity:1,y:0,duration:.35,delay:.2,ease:'back.out(2)'})}
}
$('#topics').innerHTML=TOPICS.map((t,i)=>`<button data-i="${i}" class="${i?'':'on'}">${t.th}</button>`).join('');
['#ctrl','#hud','#panel','#deck'].forEach(s=>$(s).addEventListener('pointerdown',e=>{if(e.target.closest('button,.read,.grid,.dv'))e.stopPropagation()}));
const muteBtn=$('#mute');const icon=m=>`<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#1A1033"/>${m?'<path d="M16 9l5 6M21 9l-5 6" stroke="#E5174E" stroke-width="2.6" stroke-linecap="round"/>':'<path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" stroke="#1A1033" stroke-width="2.2" fill="none" stroke-linecap="round"/>'}</svg>`;
muteBtn.innerHTML=icon(false);muteBtn.addEventListener('click',e=>{e.stopPropagation();SFX.init();SFX.setMute(!SFX.muted);muteBtn.innerHTML=icon(SFX.muted);muteBtn.setAttribute('aria-label',SFX.muted?'เปิดเสียง':'ปิดเสียง')});
/* ===== share: render the open result as a PNG card, then let the viewer pick a channel ===== */
function toast(t){let el=$('#toast');if(!el){el=document.createElement('div');el.id='toast';el.setAttribute('role','status');$('#app').appendChild(el)}el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2200)}
const SHARE_URL=location.origin+location.pathname;
function shareWrap(x,text,maxW,maxLines){
  const out=[];for(const para of String(text).split('\n')){if(!para.trim())continue;
    const words=window.Intl&&Intl.Segmenter?[...new Intl.Segmenter('th',{granularity:'word'}).segment(para)].map(s=>s.segment):Array.from(para);
    let cur='';for(const w of words){if(cur&&x.measureText(cur+w).width>maxW){out.push(cur.trimEnd());cur=w.trimStart()}else cur+=w}if(cur.trim())out.push(cur.trimEnd())}
  if(out.length>maxLines){out.length=maxLines;let l=out[maxLines-1];while(l&&x.measureText(l+'…').width>maxW)l=l.slice(0,-1);out[maxLines-1]=l+'…'}
  return out}
function shareImage(){
  const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const open=getComputedStyle($('#panel')).visibility==='visible',tier=open?Math.max(0,document.querySelectorAll('#luck .lk i.on').length-1):4,LV=LUCK[tier];
  const bg=x.createLinearGradient(0,0,0,H);bg.addColorStop(0,LV.bg2);bg.addColorStop(1,LV.bg1);x.fillStyle=bg;x.fillRect(0,0,W,H);
  x.strokeStyle='rgba(255,255,255,.07)';x.lineWidth=3;for(let row=0;row<18;row++)for(let col=0;col<12;col++){const cx=col*104+(row%2)*52,cy=row*90;x.beginPath();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;x.lineTo(cx+Math.cos(a)*56,cy+Math.sin(a)*56)}x.closePath();x.stroke()}
  const ink=(t,px,py,font,fill,sw)=>{x.font=font;x.lineJoin='round';x.lineWidth=sw;x.strokeStyle=INK;x.strokeText(t,px,py);x.fillStyle=fill;x.fillText(t,px,py)};
  const fit=(t,font,max,size)=>{let s=size;x.font=font.replace('#',s);while(x.measureText(t).width>max&&s>18){s-=2;x.font=font.replace('#',s)}return font.replace('#',s)};
  x.textAlign='center';x.textBaseline='middle';ink('BUZZ FORTUNE FAIR',W/2,92,'64px "Lilita One",sans-serif','#FFFBEA',14);
  const tx=s=>($(s)?.innerText||'').trim();
  if(!open){
    const av=document.createElement('canvas');av.width=av.height=216;drawAvatar(av,4);x.drawImage(av,W/2-230,230,460,460);
    ink('มาดูดวงกับแม่หมอผึ้ง',W/2,800,'600 64px Mitr,sans-serif','#fff',12);
    x.font='500 38px Mitr,sans-serif';x.fillStyle='#FFF2A8';x.fillText('ไพ่ทาโร่ · เซียมซี · ไม้ปวย',W/2,890);x.fillText('สีมงคล · คุกกี้เสี่ยงทาย',W/2,945);
  }else{
    let art=BOOTH[mode]?.shareArt?.()||(mode!=='tarot'&&slipMat.map?.image)||null;
    const AH=700,AW=art?Math.round(AH*art.width/art.height):0,ax=64,ay=170,rx=art?ax+AW+44:80,rw=W-rx-64;
    if(art){x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=40;x.shadowOffsetY=18;x.drawImage(art,ax,ay,AW,AH);x.restore()}
    x.textAlign=art?'left':'center';const cxr=art?rx:W/2;let y=210;
    x.fillStyle=LV.main;x.strokeStyle=INK;x.lineWidth=6;x.beginPath();x.roundRect(rx,y-38,rw,76,38);x.fill();x.stroke();
    x.textAlign='center';const pill=tx('#luck b').split(': ').pop()||LV.th;ink(pill,rx+rw/2,y+2,fit(pill,'600 #px Mitr,sans-serif',rw-40,40),'#fff',9);
    y+=78;for(let i=0;i<5;i++){const hx=rx+rw/2+(i-2)*58,hy=y;x.beginPath();for(let k=0;k<6;k++){const a=-Math.PI/2+k*Math.PI/3;x.lineTo(hx+Math.cos(a)*24,hy+Math.sin(a)*24)}x.closePath();x.fillStyle=i<=tier?LUCK[i].main:'rgba(255,255,255,.18)';x.fill();x.lineWidth=4;x.strokeStyle=INK;x.stroke()}
    x.textAlign=art?'left':'center';y+=84;const en=tx('#pEn');ink(en,cxr,y,fit(en,'#px "Lilita One",sans-serif',rw,60),'#fff',12);
    y+=66;x.font=fit(tx('#pTh'),'600 #px Mitr,sans-serif',rw,40);x.fillStyle=LV.light;x.fillText(tx('#pTh'),cxr,y);
    y+=70;x.font='500 32px Mitr,sans-serif';x.fillStyle='#fff';for(const l of shareWrap(x,tx('#kw'),rw,4)){x.fillText(l,cxr,y);y+=46}
    const chips=[...document.querySelectorAll('#chips .chip')].map(e=>e.textContent.trim()).filter(Boolean);y+=14;x.font='500 26px Mitr,sans-serif';x.fillStyle='rgba(255,255,255,.8)';for(const l of shareWrap(x,chips.join(' · '),rw,3)){x.fillText(l,cxr,y);y+=38}
    const by=ay+AH+40,bh=H-by-96;x.fillStyle='rgba(10,5,22,.5)';x.beginPath();x.roundRect(64,by,W-128,bh,30);x.fill();
    x.textAlign='left';let ly=by+40;const sec=(h,t,n)=>{if(!t||n<1)return;x.font='600 28px Mitr,sans-serif';x.fillStyle=LV.light;x.fillText(h,100,ly);ly+=48;x.font='400 28px Mitr,sans-serif';x.fillStyle='#fff';for(const l of shareWrap(x,t,W-200,n)){x.fillText(l,100,ly);ly+=40}ly+=12};
    // each section costs a 60px heading+gap plus 40px per line; advice gets 1 line (2 when there is room)
    const adv=tx('#adv'),avail=by+bh-ly-20,total=Math.floor((avail-(adv?120:60))/40);x.font='400 28px Mitr,sans-serif';
    const advN=adv?Math.max(0,Math.min(total>4?2:1,shareWrap(x,adv,W-200,9).length,total-1)):0;sec('ความหมาย',tx('#mean'),total-advN);sec('คำแนะนำ',adv,advN)
  }
  x.textAlign='center';x.font='500 30px Mitr,sans-serif';x.fillStyle='rgba(255,255,255,.85)';x.fillText('ดูดวงฟรีที่ '+location.host,W/2,H-46);
  return c}
let shareBlob=null,shareText='';
function shareBox(){let el=$('#shareBox');if(el)return el;el=document.createElement('div');el.id='shareBox';el.setAttribute('role','dialog');el.setAttribute('aria-label','แชร์ผลดวง');
  el.innerHTML=`<div class="sbox"><h3>แชร์ผลดวง</h3><button class="x" data-a="close" aria-label="ปิด">×</button><img alt="รูปผลดวงสำหรับแชร์"><div class="btns"></div>
  <div class="chs"><button data-a="line" style="--cc:#06C755">LINE</button><button data-a="fb" style="--cc:#1877F2">Facebook</button><button data-a="x" style="--cc:#000">X</button><button data-a="link" style="--cc:#5B4A70">คัดลอกลิงก์</button></div>
  <p>LINE ส่งเป็นรูป · Facebook / X จะแชร์เป็นลิงก์ ถ้าอยากโพสต์รูป กดบันทึกรูปก่อนแล้วแนบเอง</p></div>`;
  el.addEventListener('pointerdown',e=>e.stopPropagation());
  el.addEventListener('click',async e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a&&e.target!==el)return;e.stopPropagation();const u=encodeURIComponent(SHARE_URL),t=encodeURIComponent(shareText);
    if(!a){el.classList.remove('on');return}
    if(a!=='close')BOOTH[mode]?.onShared?.();
    if(a==='close')el.classList.remove('on');
    if(a==='native'){try{await navigator.share({files:[new File([shareBlob],'buzz-fortune.png',{type:'image/png'})],title:'Buzz Fortune Fair',text:shareText+' '+SHARE_URL})}catch(err){if(err.name!=='AbortError')toast('แชร์ไม่สำเร็จ ลองบันทึกรูปแทนนะ')}}
    if(a==='save'){const l=document.createElement('a');l.href=URL.createObjectURL(shareBlob);l.download='buzz-fortune.png';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),4000);toast('บันทึกรูปแล้ว')}
    if(a==='copyimg'){try{await navigator.clipboard.write([new ClipboardItem({'image/png':shareBlob})]);toast('คัดลอกรูปแล้ว วางในแชทได้เลย')}catch(err){toast('คัดลอกรูปไม่ได้ ลองบันทึกรูปแทนนะ')}}
    // LINE takes a picture only from the phone's share menu, and only when no text rides along; LINE's web share page sends a link and leaves the game
    if(a==='line'){const f=new File([shareBlob],'buzz-fortune.png',{type:'image/png'});
      if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(err){if(err.name!=='AbortError')toast('แชร์ไม่สำเร็จ ลองบันทึกรูปแทนนะ')}}
      else{try{await navigator.clipboard.write([new ClipboardItem({'image/png':shareBlob})]);toast('คัดลอกรูปแล้ว เปิด LINE แล้ววางในแชทได้เลย')}
        catch(err){const l=document.createElement('a');l.href=URL.createObjectURL(shareBlob);l.download='buzz-fortune.png';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),4000);toast('บันทึกรูปแล้ว แนบในแชท LINE ได้เลย')}}}
    if(a==='fb')open(`https://www.facebook.com/sharer/sharer.php?u=${u}`,'_blank','noopener');
    if(a==='x')open(`https://twitter.com/intent/tweet?text=${t}&url=${u}`,'_blank','noopener');
    if(a==='link'){try{await navigator.clipboard.writeText(shareText+'\n'+SHARE_URL);toast('คัดลอกลิงก์แล้ว')}catch(err){toast(SHARE_URL)}}});
  $('#app').appendChild(el);return el}
$('#share').addEventListener('click',async e=>{e.stopPropagation();SFX.init();SFX.pop&&SFX.pop();
  const open=getComputedStyle($('#panel')).visibility==='visible',tx=s=>($(s)?.textContent||'').trim();
  shareText=open?`ฉันดูดวงได้ "${tx('#pEn')}${tx('#pTh')?' · '+tx('#pTh'):''}" ที่ Buzz Fortune Fair 🐝 มาลองดูดวงกัน!`:'มาดูดวงกับแม่หมอผึ้งที่ Buzz Fortune Fair 🐝';
  if(document.fonts)await document.fonts.ready;
  const cv=shareImage();shareBlob=await new Promise(r=>cv.toBlob(r,'image/png'));if(!shareBlob){toast('สร้างรูปไม่สำเร็จ');return}
  const el=shareBox(),img=el.querySelector('img');if(img.src)URL.revokeObjectURL(img.src);img.src=URL.createObjectURL(shareBlob);
  const canFile=!!(navigator.canShare&&navigator.canShare({files:[new File([shareBlob],'buzz-fortune.png',{type:'image/png'})]}));
  el.querySelector('.btns').innerHTML=(canFile?'<button class="btn" data-a="native">แชร์รูป</button>':'')+'<button class="btn ghost" data-a="save">บันทึกรูป</button>'+(!canFile&&window.ClipboardItem?'<button class="btn" data-a="copyimg">คัดลอกรูป</button>':'');
  el.classList.add('on')});
function setCSS(t){const r=document.documentElement.style;r.setProperty('--bg1',t.bg1);r.setProperty('--bg2',t.bg2);r.setProperty('--main',t.main);r.setProperty('--light',t.light)}

/* ================= State ================= */
let S='idle',queued=null,level=1;const loops=new Set();const W={shake:0,flap:.25,flapSp:9,idle:1,push:0,glow:.1};
let dealt=[],sel=0,inhaleOn=false,pillarsOn=false,pillarCard=null,orbitOn=false,picks=0,fanN=9,bubbleOn=false;
function loop(t){loops.add(t);return t}
// cancel every looping tween and put what it moved back to zero
function stopLoops(){loops.forEach(t=>t.kill());loops.clear();for(const bb of Object.values(BOOTH))bb.stop?.();
  for(const m of Object.values(MAS))m.eyes.forEach(e=>{gsap.killTweensOf(e.scale);e.scale.y=e.scale.x});W.shake=0;$('#stage').style.transform=''}
function say(t,pop=true){bubbleOn=true;$('#bubT').textContent=t;const b=$('#bubble');gsap.to(b,{autoAlpha:1,duration:.2});if(pop)gsap.fromTo(b,{scale:.6},{scale:1,duration:.45,ease:'back.out(3)'})}
function hush(){bubbleOn=false;gsap.to('#bubble',{autoAlpha:0,duration:.2})}
function flash(x,y,peak,dur){const f=$('#flash');f.style.setProperty('--fx',x+'px');f.style.setProperty('--fy',y+'px');gsap.killTweensOf(f);gsap.fromTo(f,{opacity:Math.min(CFG.flashMax,peak),scale:.6},{opacity:0,scale:1.4,duration:dur,ease:'power2.out'})}
function onTap(e){SFX.init();const bb=BOOTH[mode];if(bb)bb.tap(e)}
$('#app').addEventListener('pointerdown',e=>{if(e.target.closest('#hud,#panel,#deck,#ctrl button,#hub,#gm'))return;onTap(e)});
function lightPillars(k,n){pillarsOn=true;pillarCard=k;const org=$('#pillars .org');org.querySelectorAll('.beam').forEach(b=>b.remove());org.style.setProperty('--pc',LUCK[k.tier].light);if(dealt.length>1)n=Math.min(n,5);
  for(let i=0;i<n;i++){const b=document.createElement('div');b.className='beam';const ang=(i-(n-1)/2)*((dealt.length>1?44:70)/(n-1));b.style.transform=`rotate(${ang}deg)`;b.style.width=(i%2?54:76)+'px';org.prepend(b);
    loop(gsap.fromTo(b,{opacity:.55},{opacity:rnd(.8,1),duration:rnd(.25,.5),yoyo:true,repeat:-1,ease:'sine.inOut'}))}
  gsap.fromTo('#pillars',{opacity:0},{opacity:1,duration:.5})}
function startOrbit(col){orbitOn=true;const n=Math.round(12*PK);for(let i=0;i<n;i++)add({t:'orbit',a:i/n*TAU,w:i%2?1.1:.85,k:i%2?1:1.08,max:0,size:rnd(2.2,3.4),tr:[],col:i%3?col:'#fff'})}
$('#again').addEventListener('click',e=>{e.stopPropagation();BOOTH[mode]?.again()});
/* ================= Hub (two booths) + mode switching ================= */
let mode='hub';
/* booths live in their own files (js/<file>.js) and are fetched the first time someone enters them.
   Each registers BOOTH[mode] = {start, tap, again, readStates, hide, stop, leave, frame, layout, inhale, head, ...}; MAS[mode] = its mascot. */
const BUILD='fe22121bb3';// stamped by tools/check.js before each deploy; every js/ file carries the same id
const BOOTH={},MAS={},BOOTH_FILE={tarot:'tarot',siam:'shrine',poe:'shrine',color:'color',cookie:'cookie',gacha:'gacha',tree:'tree',pray:'pray',daruma:'daruma',neko:'neko',games:'games'},booting={};
const THREE_URL='https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.min.js';let engineP=null;
// a js/ file from a newer deploy marks the tab stale (window.__stale) and we reload once instead of running mixed versions
function loadScript(src,ready){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;
  s.onload=()=>{if(ready())return ok();if(window.__stale&&!reloadedFor(BUILD))return location.reload();s.remove();no(new Error(src))};
  s.onerror=()=>{s.remove();no(new Error(src))};document.head.appendChild(s)})}
function loadEngine(){return engineP||(engineP=loadScript(THREE_URL,()=>!!window.THREE).then(()=>loadScript('js/engine.js',()=>typeof renderer!=='undefined')).catch(e=>{engineP=null;throw e}))}
// a booth file builds its scene visible; a hover preload can finish while the player is already inside another booth, so hide the new booths unless one is being played (keeping the shared paint-cursor class as it was)
function loadBooth(m){const f=BOOTH_FILE[m];return booting[f]||(booting[f]=loadEngine().then(()=>{const had=new Set(Object.keys(BOOTH));return loadScript('js/'+f+'.js',()=>!!BOOTH[m]).then(()=>{const app=$('#app').classList,rub=app.contains('rub');for(const[k,bb]of Object.entries(BOOTH))if(!had.has(k)&&k!==mode)bb.hide();app.toggle('rub',rub)})}).catch(e=>{delete booting[f];throw e}))}
// reload at most once per build, so a server that still mixes versions shows the error instead of reloading forever
function reloadedFor(id){try{if(sessionStorage.getItem('buzzReload')===id)return true;sessionStorage.setItem('buzzReload',id)}catch(e){}return false}
function popIn(grp){grp.visible=true;grp.scale.set(0,0,0);gsap.to(grp.scale,{x:1,y:1,z:1,duration:.8,ease:'elastic.out(1.1,.4)'})}
function buildHub(){
  // booth art is drawn at roughly the size it is shown (max ~220 css px wide), not at a fixed 780px: ten oversized canvases cost startup time and video memory
  const res=Math.min(1.3,Math.max(.62,.42*Math.min(devicePixelRatio||1,2)+.1));$('#bcT').prepend(drawTarotBooth(res));$('#bcS').prepend(drawSiamBooth(res));$('#bcP').prepend(drawPoeBooth(res));$('#bcC').prepend(drawColorBooth(res));$('#bcK').prepend(drawCookieBooth(res));$('#bcG').prepend(drawGachaBooth(res));$('#bcR').prepend(drawTreeBooth(res));$('#bcW').prepend(drawPrayBooth(res));$('#bcD').prepend(drawDarumaBooth(res));$('#bcN').prepend(drawNekoBooth(res));$('#bcM').prepend(drawGamesBooth(res));document.querySelectorAll('.bc .lant').forEach(c=>{const l=drawLantern(res*1.2);c.width=l.width;c.height=l.height;c.getContext('2d').drawImage(l,0,0)});
  const hl=$('#hlights');let h='';const cols=['#FFE45C','#FF7AB8','#5AD7FF','#7CF06E','#FF9A4C'];
  for(const[y0,sag,n]of[[14,7,13],[22,6,11]])for(let i=0;i<n;i++){const t=i/(n-1),x=2+t*96,y=y0+Math.sin(t*Math.PI)*sag;h+=`<i style="left:${x}%;top:${y}%;--c:${cols[i%5]};animation-delay:${-(i*.37)%2}s"></i>`}
  hl.innerHTML=h;
  document.querySelectorAll('.booth').forEach(b=>{b.addEventListener('click',e=>{e.stopPropagation();if(S==='hub')enterMode(b.dataset.m)});b.addEventListener('pointerenter',()=>loadBooth(b.dataset.m).catch(()=>{}))});
}
function showHub(){
  mode='hub';S='hub';for(const bb of Object.values(BOOTH))bb.hide();$('#bday').style.display='none';
  ['#titleWrap','#ctrl','#sctrl','#gctrl','#hint','#bubble'].forEach(q=>gsap.set(q,{autoAlpha:0}));$('#openDeck').style.display='none';$('#back').style.display='none';
  setCSS({main:'#B15CFF',light:'#FFE680',bg1:'#120830',bg2:'#3B1E6E'});
  $('#hub').style.display='block';gsap.fromTo('#hub',{opacity:0},{opacity:1,duration:.4,onComplete(){if(S==='hub')document.documentElement.classList.add('inhub')}});
  document.querySelectorAll('.booth').forEach(b=>{b.style.animation='none';gsap.set(b,{clearProps:'transform,opacity'})});
  gsap.fromTo('.booth',{y:60,scale:.8,opacity:0},{y:0,scale:1,opacity:1,duration:.7,ease:'back.out(1.7)',stagger:.12,onComplete(){document.querySelectorAll('.booth').forEach(b=>{gsap.set(b,{clearProps:'transform'});b.style.animation=''})}});
  smashHub();
}
function smashHub(){const t=$('.ht1');t.innerHTML=graphemes('BUZZ FORTUNE FAIR').map(c=>c===' '?'<span class="sp1"> </span>':`<span>${c}</span>`).join('');
  gsap.fromTo('.ht1 span',{scale:3,y:-50,opacity:0},{scale:1,y:0,opacity:1,duration:.4,ease:'back.out(3)',stagger:.035})}
function enterMode(m){
  SFX.init();SFX.pop();S='entering';document.documentElement.classList.remove('inhub');const b=$(`.booth[data-m="${m}"]`);b.style.animation='none';const ready=loadBooth(m),slow=setTimeout(()=>toast('กำลังเปิดซุ้ม...'),700);
  gsap.timeline().to(b,{scaleX:1.12,scaleY:.9,duration:.12,ease:'power2.out'}).to(b,{scale:2.6,opacity:0,duration:.45,ease:'power2.in'})
    .to('#hub',{opacity:0,duration:.3,onComplete(){ready.then(()=>{clearTimeout(slow);$('#hub').style.display='none';start(m)},()=>{clearTimeout(slow);toast('เปิดซุ้มไม่สำเร็จ ลองใหม่อีกครั้งนะ');showHub()})}},'-=.25');
}
function start(m){
  mode=m;document.documentElement.classList.remove('inhub');if(!(history.state&&history.state.booth))history.pushState({booth:m},'');$('#back').style.display='flex';gsap.set('#titleWrap',{autoAlpha:1,y:0});layout();BOOTH[m].start();
}
function burstFx(s,l){const T0=LUCK[l],bs=T0.burst,q=.4+l*.3;SFX.boom();flash(s.x,s.y,T0.flash,.9);
  if(!RM&&T0.shake){const amp={v:T0.shake};gsap.to(amp,{v:0,duration:.7,ease:'power2.out',onUpdate(){$('#stage').style.transform=`translate(${rnd(-1,1)*amp.v}px,${rnd(-1,1)*amp.v}px)`},onComplete(){$('#stage').style.transform=''}})}
  gsap.fromTo(W,{push:0},{push:1,duration:.22,ease:'power2.out',yoyo:true,repeat:1,repeatDelay:.25});
  for(let i=0;i<1+Math.min(l,3);i++)wave(s.x,s.y,i%2?'#fff':T0.light,i*.09,900+i*200,.75);
  for(let i=0;i<50*q*PK;i++){const a=rnd(0,TAU),v=rnd(500,1100)*Math.sqrt(bs);add({t:'streak',x:s.x,y:s.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,drag:.9,g:120,max:rnd(.45,.85),size:rnd(2,3.5),col:T0.light})}
  burstRing(s.x,s.y,60*q,T0.light,520*Math.sqrt(bs));
  for(let i=0;i<26*q*PK;i++)add({t:'star',x:s.x+rnd(-40,40),y:s.y+rnd(-40,40),vx:rnd(-380,380),vy:rnd(-460,160),drag:.93,max:rnd(.7,1.3),size:rnd(7,14),col:i%3?'#fff':T0.light});
  for(let i=0;i<16*q*PK;i++)add({t:'hex',x:s.x,y:s.y,vx:rnd(-420,420),vy:rnd(-820,-380),g:1500,drag:.985,max:rnd(1.1,1.6),size:rnd(9,13),rot:rnd(0,6),vr:rnd(8,16)});
  const rc=['#FF5F6D','#FFC371','#6BFF95','#5BC8FF','#B78CFF','#FFF36B'];for(let i=0;i<T0.rib*PK;i++)add({t:'ribbon',x:s.x,y:s.y,vx:rnd(-520,520),vy:rnd(-900,-300),g:700,drag:.955,max:rnd(1.6,2.4),size:rnd(6,9),rot:rnd(0,6),vr:rnd(-8,8),fl:rnd(8,16),col:rc[i%6]})}
/* ================= shared pieces for the small booths ================= */
function climbSeq(t){return t===0?[0]:[...Array(t)].map((_,i)=>i+1)}
function climbAt(t,count,total){const s=climbSeq(t);return s[Math.min(s.length-1,Math.floor((count-1)*s.length/total))]}
function ctrlFor(prompt,n,count){$('#sprompt').textContent=prompt;$('#spips').innerHTML=[...Array(n)].map((_,i)=>`<i class="${i<count?'on':''}"></i>`).join('');$('#sctrl').style.visibility='visible';gsap.set('#sctrl',{autoAlpha:1,y:0})}
function curtainOver(group){gsap.set('#curtain',{visibility:'visible'});gsap.to('#curtain',{opacity:1,duration:.45});gsap.to(group.scale,{x:0,y:0,z:0,duration:.35,ease:'back.in(2)',onComplete(){group.visible=false}})}
function daySeed(extra){const d=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Bangkok'}).format(new Date());return seeded(d+'|'+extra)}
function todayKey(){const w=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Bangkok',weekday:'short'}).format(new Date()).toLowerCase().slice(0,3);return w}
addEventListener('keydown',e=>{const bb=BOOTH[mode];if(bb&&bb.keydown&&bb.keydown(e))return;if(!bb)return;if((e.key===' '||e.key==='Enter')&&!e.target.closest('button')){e.preventDefault();onTap()}});

/* ================= Main loop ================= */
let last=performance.now(),tm=0;
/* ?perf=1 shows a small readout (fps, slowest frame, render size, quality step, GPU) so a slow machine can report real numbers */
const PERF=/[?&]perf\b/.test(location.search);let pfN=0,pfMax=0,pfT=performance.now(),pfEl=null;
function perfTick(now,raw){if(!pfEl){pfEl=document.createElement('div');pfEl.style.cssText='position:fixed;left:6px;bottom:6px;z-index:99999;padding:6px 8px;background:rgba(0,0,0,.72);color:#9f9;font:11px/1.35 monospace;white-space:pre;pointer-events:none;border-radius:6px';document.body.appendChild(pfEl)}
  pfN++;if(raw<.5&&raw>pfMax)pfMax=raw;if(now-pfT<500)return;
  let gpu='?';try{const g=renderer.getContext(),x=g.getExtension('WEBGL_debug_renderer_info');gpu=x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):'?'}catch(e){}
  const q=typeof QUAL!=='undefined'?`step ${qual}/${QUAL.length-1}${QUAL[qual].lo?' lowfx':''}`:'hub (no 3D)';
  pfEl.textContent=`${Math.round(pfN*1000/(now-pfT))} fps · slowest ${Math.round(pfMax*1000)} ms · ${mode}\n${q} · dpr ${dpr} · ${typeof rtColor!=='undefined'?rtColor.width+'x'+rtColor.height:'-'}\n${gpu.replace(/^ANGLE \(|\)$/g,'').slice(0,80)}`;pfN=0;pfMax=0;pfT=now}
function frame(){
  const now=performance.now();if(now-last<12.5){requestAnimationFrame(frame);return}// at most ~80 frames a second: 120/144Hz screens would draw the 4-pass 3D frame twice as often for no visible gain
  const raw=(now-last)/1000,dt=Math.min(.05,raw);last=now;tm+=dt;if(PERF)perfTick(now,raw);
  if(mode==='hub'||typeof renderer==='undefined'||BOOTH[mode]?.no3d){updFx(dt);drawFx();BOOTH[mode]?.frame?.(dt);requestAnimationFrame(frame);return}// booths on a 2D canvas (no3d) skip the 3D passes entirely
  qualTick(raw);
  cam.position.z=L.dist*(1-CFG.camPush*W.push);shadow.material.opacity=0;
  const bb=BOOTH[mode];if(bb&&bb.frame)bb.frame(dt);
  {const ms=MAS[mode];if(ms){ms.bob.rotation.y=Math.sin(tm*.8)*.15;ms.head.rotation.z=Math.sin(tm*1.1)*.08;const fast=/Spin|Charge|Crack/.test(S);ms.wings.forEach(w=>{w.rotation.z=-w.userData.s*(.3+(Math.sin(tm*(fast?38:9))*.5+.5)*.4)})}}
  if(mode!=='tarot'&&slipGlow.visible){slipGlow.position.set(slipGrp.position.x,slipGrp.position.y,slipGrp.position.z-.4);slipGlow.scale.copy(slipGrp.scale)}
  if(inhaleOn){const s=bb&&bb.inhale?bb.inhale():{x:cssW/2,y:cssH/2};for(let i=0;i<(Math.random()<.9*PK?2:0);i++){const a=rnd(0,TAU),r=rnd(150,260);add({t:'inhale',x:s.x+Math.cos(a)*r,y:s.y+Math.sin(a)*r,tx:s.x,ty:s.y,vx:-Math.sin(a)*140,vy:Math.cos(a)*140,max:2,size:rnd(2.5,4),col:LUCK[level].light})}}
  if(bubbleOn)placeBubble();
  if(pillarsOn&&pillarCard){const r=cardRect(pillarCard),cx=(r.x0+r.x1)/2,cy=(r.y0+r.y1)/2,hw=(r.x1-r.x0)/2,hh=(r.y1-r.y0)/2;
    $('#pillars .org').style.transform=`translate(${cx-cssW/2}px,${cy-cssH/2}px)`;
    if(orbitOn){const m=18;let rx=Math.min(hw*1.45+m,cssW/2-8);const q=hw/(rx-m);orbitC=q<.97?{cx,cy,rx,ry:hh/Math.sqrt(1-q*q)+m}:{cx,cy,rx:hw*1.6+m,ry:hh*1.5+m}}
    if(S!=='reading'&&Math.random()<.5*PK)add({t:'dust',x:cx+rnd(-hw*1.4,hw*1.4),y:cy+hh*rnd(.2,1),vy:-rnd(18,46),drag:1,max:rnd(2.5,4),size:rnd(1.5,3),col:LUCK[pillarCard.tier].light})}
  updFx(dt);
  cam.layers.enableAll();renderer.setRenderTarget(rtColor);renderer.clear();renderer.render(scene,cam);
  cam.layers.set(0);scene.overrideMaterial=normMat;renderer.setRenderTarget(rtNorm);renderer.clear();renderer.render(scene,cam);scene.overrideMaterial=null;cam.layers.enableAll();
  edgeMat.uniforms.tColor.value=rtColor.texture;edgeMat.uniforms.tNorm.value=rtNorm.texture;edgeMat.uniforms.tDepth.value=rtNorm.depthTexture;edgeMat.uniforms.cn.value=cam.near;edgeMat.uniforms.cf.value=cam.far;
  quad.material=edgeMat;renderer.setRenderTarget(rtEdge);renderer.render(quadS,quadC);
  quad.material=outMat;renderer.setRenderTarget(null);renderer.render(quadS,quadC);
  drawFx();requestAnimationFrame(frame);
}
addEventListener('resize',()=>{layout();BOOTH[mode]?.resize?.()});
gsap.set('#panel',{xPercent:-50,yPercent:130});if(history.state&&history.state.booth)history.replaceState(null,'');// a reload lands on the hub
layout();buildHub();showHub();(window.requestIdleCallback||(f=>setTimeout(f,1200)))(()=>loadEngine().catch(()=>{}));

window.__bt={CFG,get mode(){return mode},enter:enterMode,get S(){return S},get level(){return level},tap:onTap};
requestAnimationFrame(frame);
document.fonts&&document.fonts.ready.then(()=>layout());

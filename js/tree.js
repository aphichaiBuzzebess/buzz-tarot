/* Buzz Tarot · tree.js — booth, loaded on first entry by loadBooth() */
if(typeof BUILD==='undefined'||BUILD!=='ca8391b4e0'){window.__stale=1;throw new Error('booth file is from a newer deploy; reloading')}
/* ===== ถูต้นไม้ขอเลข: rub the powder off a sacred tree to reveal three digits. Digits are random, for fun, never lottery tips ===== */
const TREE_MSG=['ต้นไม้บอกให้ใจเย็น ๆ ค่อยเป็นค่อยไป','ทำทีละเรื่อง แล้วทุกอย่างจะลงตัว','มีเรื่องดีเล็ก ๆ รออยู่ข้างหน้า','คนรอบตัวพร้อมช่วยเหลือ ลองขอดูนะ','สิ่งเล็ก ๆ ที่ทำวันนี้จะช่วยวันพรุ่งนี้','สิ่งที่ตั้งใจไว้ มีแรงหนุนเข้ามาแล้ว'];
const TV=2;   // no luck tiers in this booth: one fixed LUCK entry only styles the shared burst / slip / panel effects
const DIGIT_MEAN=['เริ่มต้นใหม่ · โอกาสใหม่','ผู้นำ · ความกล้า','ความรัก · คู่ครอง','ความคิดสร้างสรรค์ · เสน่ห์','ความมั่นคง · ความขยัน','ปัญญา · การเรียนรู้','ครอบครัว · ความสุข','สิ่งศักดิ์สิทธิ์คุ้มครอง','การเงิน · ความมั่งคั่ง','ความก้าวหน้า · ไปได้ไกล'];
const TM_LINES=['ถูแป้งเบา ๆ ตรงลำต้นนะ','ตั้งจิตอธิษฐานก่อนถูนะจ๊ะ','เลขซ่อนอยู่ใต้แป้งนะ','ถูให้ทั่ว เลขจะชัดขึ้น'];

// ---- trunk surface: bark + carved digits (painted once per round) and the powder layer on top, both drawn into one canvas texture ----
const TRH=2.3,TRB=.62,TRT=.48,TRC=TAU*.55;          // trunk height, bottom/top radius, mean circumference (world units)
const TTW=1024,TTH=768,TKX=TTW/TRC,TKY=TTH/TRH;      // texture size and pixels per world unit, across / along the trunk
const TDH=1.4,TDY=(1-TDH/TRH)*TTH;                   // digit row height above the ground, and its texture row
const TREVEAL=.65;
const trCv=n=>{const c=document.createElement('canvas');c.width=TTW;c.height=TTH;return c};
const trBark=trCv(),trDust=trCv(),trSurf=trCv();
const trBx=trBark.getContext('2d'),trDx=trDust.getContext('2d',{willReadFrequently:true}),trSx=trSurf.getContext('2d');
const trTex=texOf(trSurf);let trDirty=false;
function trPaintBark(digits){
  const x=trBx,r=seeded('buzz-tree');x.setTransform(1,0,0,1,0,0);
  x.fillStyle='#6E4224';x.fillRect(0,0,TTW,TTH);
  for(let i=0;i<40;i++){const u=r()*TTW,w=10+r()*28;x.fillStyle=r()<.5?'#8A5A34':'#55301A';x.beginPath();x.moveTo(u,0);
    for(let y=0;y<=TTH;y+=48)x.lineTo(u+Math.sin(y/90+i)*10,y);for(let y=TTH;y>=0;y-=48)x.lineTo(u+w+Math.sin(y/90+i)*10,y);x.fill()}
  x.strokeStyle='#2E170A';x.lineCap='round';x.lineJoin='round';
  for(let i=0;i<26;i++){const u=r()*TTW,y0=r()*TTH*.75,len=120+r()*320;x.lineWidth=3+r()*3;x.beginPath();x.moveTo(u,y0);for(let k=0;k<len;k+=20)x.lineTo(u+Math.sin((y0+k)/40+i)*6,y0+k);x.stroke()}
  for(const[u,v]of[[.2,.72],[.8,.3],[.64,.86],[.04,.4],[.36,.12]]){const cx=u*TTW,cy=v*TTH;
    x.fillStyle='#4A2814';x.beginPath();x.ellipse(cx,cy,22,30,0,0,TAU);x.fill();x.strokeStyle='#2E170A';x.lineWidth=5;x.stroke();
    x.strokeStyle='#8A5A34';x.lineWidth=3;x.beginPath();x.ellipse(cx,cy,12,17,0,0,TAU);x.stroke()}
  // carved digits: light lower lip, dark cut, ink edge; squeezed across so they look round on the trunk
  const fs=Math.round(.44*TKY);x.font=`${fs}px "Lilita One",sans-serif`;x.textAlign='center';x.textBaseline='middle';
  digits.forEach((d,i)=>{x.save();x.translate(TTW/2+(i-1)*.36*TKX,TDY);x.scale(TKX/TKY,1);
    x.fillStyle='#F0C080';x.fillText(d,4,5);x.lineWidth=7;x.strokeStyle='#2A1206';x.strokeText(d,0,0);x.fillStyle='#3A1A08';x.fillText(d,0,0);
    x.fillStyle='rgba(0,0,0,.35)';x.fillText(d,-3,-3);x.restore()});
}
const trDB={x:TTW/2-.62*TKX,y:TDY-.46*TKY,w:1.24*TKX,h:.92*TKY};   // powder box (texture px)
function trPaintDust(){
  const d=trDx,cx=TTW/2,cy=TDY,rx=.58*TKX,ry=.44*TKY;d.setTransform(1,0,0,1,0,0);d.clearRect(0,0,TTW,TTH);
  for(let i=0;i<300;i++){const a=rnd(0,TAU),k=Math.pow(Math.random(),.7),px=cx+Math.cos(a)*rx*k,py=cy+Math.sin(a)*ry*k,rad=rnd(.07,.16)*TKX*(1.2-k*.5),al=.3+(1-k)*.5;
    const gr=d.createRadialGradient(px,py,0,px,py,rad);gr.addColorStop(0,`rgba(255,248,232,${al})`);gr.addColorStop(1,'rgba(255,248,232,0)');d.fillStyle=gr;d.beginPath();d.arc(px,py,rad,0,TAU);d.fill()}
  for(let i=0;i<700;i++){const a=rnd(0,TAU),k=rnd(.45,.85);d.fillStyle=`rgba(255,250,238,${rnd(.3,.9)})`;d.beginPath();d.arc(cx+Math.cos(a)*rx*k,cy+Math.sin(a)*ry*k,rnd(.8,2.6),0,TAU);d.fill()}
}
function trCovered(){const b=trDB,w=Math.round(b.w),h=Math.round(b.h),px=trDx.getImageData(Math.round(b.x),Math.round(b.y),w,h).data;let n=0;
  for(let y=0;y<h;y+=6)for(let x=0;x<w;x+=6)if(px[(y*w+x)*4+3]>110)n++;return n}
function trCompose(){trSx.clearRect(0,0,TTW,TTH);trSx.drawImage(trBark,0,0);trSx.drawImage(trDust,0,0);trTex.needsUpdate=true;trDirty=false}
// one soft dab of the rubbing finger, round on the trunk (an ellipse in texture space)
function trDab(px,py,a){const rx=.1*TKX,ry=.1*TKY,d=trDx;d.save();d.globalCompositeOperation='destination-out';d.translate(px,py);d.scale(1,ry/rx);
  const gr=d.createRadialGradient(0,0,0,0,0,rx);gr.addColorStop(0,`rgba(0,0,0,${a})`);gr.addColorStop(.6,`rgba(0,0,0,${a*.45})`);gr.addColorStop(1,'rgba(0,0,0,0)');d.fillStyle=gr;d.beginPath();d.arc(0,0,rx,0,TAU);d.fill();d.restore()}

// ---- scene: grass mound, tapered trunk with roots, three-colour cloth (ผ้าแพรสามสี), leafy canopy, offering tray with incense ----
const rroot=new THREE.Group();rroot.visible=false;scene.add(rroot);const TRK=1.3,trG=new THREE.Group();trG.scale.setScalar(TRK);rroot.add(trG);   // TRK: the tree is drawn 1.3x, the bee and tray stay at normal size
const TC={grass:toonMat('#5FCB5A'),grassD:toonMat('#3E9E46'),leaf:toonMat('#4FC062'),leaf2:toonMat('#7CDB5E'),bark:toonMat("#5E3A1E"),pink:toonMat('#FF5C8A'),yel:toonMat('#FFD23F'),grn:toonMat('#36B85A'),red:toonMat('#E8364A'),jas:toonMat('#FFFDF4'),stick:toonMat('#C0392B')};
mk(flatGeo(new THREE.CylinderGeometry(1.45,1.6,.16,20)),TC.grass,[0,-.08,0],[TRK,1,TRK],null,rroot);
const trMat=toonMat('#FFFFFF');trMat.map=trTex;
const trTrunk=mk(new THREE.CylinderGeometry(TRT,TRB,TRH,40,1,true,Math.PI),trMat,[0,TRH/2,0],null,null,trG);  // thetaStart PI puts u=.5 facing the camera
mk(new THREE.CircleGeometry(TRT,40),TC.bark,[0,TRH,0],null,[-Math.PI/2,0,0],trG);
for(let i=0;i<5;i++){const a=i/5*TAU+.3,rt=mk(sph(.22,14,10),TC.bark,[Math.sin(a)*.6,.02,Math.cos(a)*.6],[1.3,.45,.8],[0,a,0],trG);rt.rotation.y=a}
const trR=h=>TRB-(TRB-TRT)*h/TRH;
{const y0=.62,cols=[TC.pink,TC.yel,TC.grn];cols.forEach((m,i)=>{const y=y0+i*.1,rad=trR(y)+.025;const band=mk(new THREE.CylinderGeometry(rad,rad+.01,.1,40,1,true),m,[0,y,0],null,null,trG);band.material.side=THREE.DoubleSide});
  const bz=trR(.72)+.06;mk(sph(.09,12,10),TC.pink,[-.1,.74,bz],[1.1,.7,.5],[0,0,.5],trG);mk(sph(.09,12,10),TC.pink,[.1,.74,bz],[1.1,.7,.5],[0,0,-.5],trG);mk(sph(.05,10,8),TC.yel,[0,.74,bz+.02],null,null,trG);
  for(const s of[-1,1])mk(new THREE.BoxGeometry(.07,.32,.02),s<0?TC.yel:TC.grn,[s*.05,.56,bz-.01],null,[0,0,s*.18],trG)}
for(const[x,y,z,r,m]of[[0,2.37,0,.78,TC.leaf],[-.62,2.17,.1,.55,TC.leaf2],[.64,2.2,.05,.56,TC.leaf],[-.3,2.72,-.1,.5,TC.leaf2],[.32,2.74,.05,.48,TC.leaf],[0,2.12,.42,.46,TC.leaf2]])
  mk(sph(r,20,14),m,[x,y,z],[1,.82,1],null,trG);
for(const[x,y,z]of[[-.5,2.44,.5],[.45,2.52,.48],[.05,2.77,.4],[-.8,2.12,.42],[.82,2.14,.4]])mk(sph(.07,10,8),TC.pink,[x,y,z],null,null,trG);
// offering tray in front: gold tray, jasmine garland with a red rose, three incense sticks
const trTray=new THREE.Group();trTray.position.set(-.82,0,.98);rroot.add(trTray);
mk(new THREE.CylinderGeometry(.26,.2,.08,20),SM.gold,[0,.04,0],null,null,trTray);
for(let i=0;i<12;i++){const a=i/12*TAU;mk(sph(.045,8,6),TC.jas,[Math.cos(a)*.17,.11,Math.sin(a)*.17],null,null,trTray)}mk(sph(.07,10,8),TC.red,[0,.12,.17],null,null,trTray);
const trTips=[];for(const dx of[-.06,0,.06]){mk(new THREE.CylinderGeometry(.012,.012,.42,6),TC.stick,[dx,.29,-.04],null,[0,0,dx*1.5],trTray);trTips.push(mk(sph(.025,8,6),TC.red,[dx-dx*.32,.5,-.04],null,null,trTray))}
const trGlow=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.2),tipGlow.material.clone());trGlow.layers.set(1);trGlow.material.opacity=0;scene.add(trGlow);
{const sh=new THREE.Mesh(new THREE.PlaneGeometry(3.4*TRK,2.4*TRK),shadow.material);sh.rotation.x=-Math.PI/2;sh.position.set(0,-.15,0);sh.layers.set(1);rroot.add(sh)}
// ถูต้นไม้: a leaf wreath with a pink flower, right of the trunk
const trMas=beeMascot(rroot,[1.3,0,.66],-.5,.68,1,h=>{for(let i=0;i<9;i++){const a=i/9*TAU;mk(sph(.075,10,8),i%2?TC.leaf:TC.leaf2,[Math.cos(a)*.29,.31,Math.sin(a)*.29],[1,.6,1],null,h)}mk(sph(.08,10,8),TC.pink,[.2,.36,.2],null,null,h)});

/* ================= ถูต้นไม้ ================= */
let tRes=null,tRub=false,tLast=null,tCov0=1,tPct=0,tPips=0,tSnd=0,tAuto=null;
const trRay=new THREE.Raycaster(),trNdc=new THREE.Vector2();
function trHit(e){trNdc.set(e.clientX/cssW*2-1,-(e.clientY/cssH)*2+1);trRay.setFromCamera(trNdc,cam);const h=trRay.intersectObject(trTrunk,false)[0];return h&&h.uv?{x:h.uv.x*TTW,y:(1-h.uv.y)*TTH}:null}
function tReset(){S='rIdle';tRub=false;tLast=null;tPct=0;tPips=0;trGlow.material.opacity=0;
  tRes=tDaily();
  trPaintBark(tRes.digits);trPaintDust();tCov0=Math.max(1,trCovered());trCompose();
  setCSS({main:'#7CDB5E',light:'#FFF2A8',bg1:'#0C2A1C',bg2:'#2F7A45'});rimU.value.set('#FFF2A8');hemi.color.set('#FFFFFF');
  gsap.set('#titleWrap',{autoAlpha:1,y:0});smash('LUCKY TREE','ถูต้นไม้ขอเลขมงคลประจำวัน');ctrlFor('ตั้งจิตอธิษฐาน แล้วลากนิ้วถูแป้งบนลำต้น',5,0);hush();
  masIdle(trMas,'ถูแป้งบนลำต้นเบา ๆ แล้วเลขจะปรากฏนะ',TM_LINES);
  const sway=()=>{loop(gsap.to(trG.rotation,{z:.015,duration:1.6,yoyo:true,repeat:1,ease:'sine.inOut'}));loop(gsap.delayedCall(3.4,sway))};sway()}
// one fixed number per day (Bangkok date, same seed for everyone, like the สีมงคล booth)
function tDaily(){const r=daySeed('tree'),digits=[0,0,0].map(()=>String(Math.floor(r()*10)));return{digits,msg:TREE_MSG[Math.floor(r()*TREE_MSG.length)]}}
function tRubAt(p,sx,sy){
  if(S==='rIdle'){stopLoops();S='rRub';trG.rotation.z=0;masPoint(trMas,'ถูอีก ๆ!',false)}
  const a=tLast||p,dist=Math.hypot(p.x-a.x,p.y-a.y),n=Math.max(1,Math.ceil(dist/6));
  for(let i=1;i<=n;i++)trDab(a.x+(p.x-a.x)*i/n,a.y+(p.y-a.y)*i/n,.3);tLast=p;trDirty=true;
  if(dist>3&&sx!==undefined&&Math.random()<.5*PK)for(let j=0;j<2;j++)add({t:'spark',x:sx+rnd(-8,8),y:sy,vx:rnd(-50,50),vy:rnd(-40,20),g:500,drag:.96,max:rnd(.4,.7),size:rnd(1.6,2.6),col:'#FFF6E2'});
  const now=performance.now();if(dist>3&&now-tSnd>90){tSnd=now;SFX.noise(.08,.05,2600,'bandpass')}
}
function tProgress(){if(S!=='rRub')return;tPct=1-trCovered()/tCov0;const k=Math.min(5,Math.floor(tPct/TREVEAL*5));
  if(k>tPips){tPips=k;ctrlFor(k<5?'ถูต่ออีกนิด เลขเริ่มชัดแล้ว':'เลขปรากฏแล้ว!',5,k);if(k<5){masCheer(trMas,`อีก ${5-k} ขั้น!`);gsap.delayedCall(.6,()=>{if(S==='rRub')masPoint(trMas,null,false)})}
    const s=toward(trTrunk,0,TDH-TRH/2,trR(TDH));gsap.fromTo(trGlow.material,{opacity:.25+k*.1},{opacity:.1+k*.06,duration:.6});SFX.tone(520+k*90,.18,'triangle',.12);
    for(let j=0;j<10*PK;j++){const a=j/10*TAU;add({t:'spark',x:s.x+Math.cos(a)*22,y:s.y+Math.sin(a)*22,vx:Math.cos(a)*160,vy:Math.sin(a)*160,drag:.9,max:rnd(.4,.7),size:rnd(2.5,4),col:'#FFF2A8'})}}
  if(tPct>=TREVEAL)tCharge()}
function tCharge(){S='rCharge';tRub=false;tLast=null;stopLoops();$('#app').classList.remove('rub');masFocus(trMas);SFX.rise(CFG.chargeTime);inhaleOn=true;$('#sprompt').textContent='แป้งกำลังร่วง...';
  const fade={v:0};gsap.timeline({onComplete:tBurst}).to(W,{shake:.7,duration:CFG.chargeTime,ease:'power2.in'},0).to(trGlow.material,{opacity:.8,duration:CFG.chargeTime},0)
    .to(fade,{v:1,duration:CFG.chargeTime,onUpdate(){const d=trDx;d.save();d.globalCompositeOperation='destination-out';d.fillStyle=`rgba(0,0,0,${.06+fade.v*.2})`;d.fillRect(0,0,TTW,TTH);d.restore();trDirty=true;
      if(Math.random()<.6*PK){const s=toward(trTrunk,rnd(-.3,.3),TDH-TRH/2+rnd(-.3,.3),trR(TDH));add({t:'spark',x:s.x,y:s.y,vx:rnd(-60,60),vy:rnd(-30,30),g:600,drag:.96,max:rnd(.5,.9),size:rnd(1.6,3),col:'#FFF6E2'})}}},0)}
function tBurst(){S='rBurst';inhaleOn=false;W.shake=0;trG.position.set(0,0,0);trDx.clearRect(0,0,TTW,TTH);trCompose();masWow(trMas);
  const s=toward(trTrunk,0,TDH-TRH/2,trR(TDH));burstFx(s,TV);gsap.to('#sctrl',{autoAlpha:0,duration:.25});gsap.to(trGlow.material,{opacity:0,duration:.8,delay:.4});
  smash('LUCKY NUMBER',tRes.digits.join(' · '));SFX.pop();
  gsap.delayedCall(1.3,()=>curtainOver(rroot));gsap.delayedCall(1.7,()=>genericSlip(drawTreeSlip(tRes.digits,tRes.msg),TV,'LUCKY NUMBER','เลขมงคล '+tRes.digits.join(''),tRead))}
function drawTreeSlip(digits,msg){const T=LUCK[TV],{c,W,H}=slipBase(T,'เลขมงคลจากต้นไม้','#3FA34D');
  toon(R4(48,118,W-96,150,26),WOOD,{lw:6,ox:-6,oy:-6});for(const y of[150,236])line([[64,y],[W-64,y+6]],3,'rgba(90,40,10,.45)');
  digits.forEach((d,i)=>{const x=W/2+(i-1)*98;toon(C(x,193,42),GOLDD,{lw:5,ox:-3,oy:-4,hl:[x-15,177,10,6,-.5]});g.font='66px "Lilita One",sans-serif';g.fillStyle=INK;g.fillText(d,x,198)});
  ribbon(292,{main:'#7CDB5E',th:'เลขประจำวัน '+new Intl.DateTimeFormat('th-TH',{timeZone:'Asia/Bangkok',day:'numeric',month:'short'}).format(new Date())},W);g.font='600 25px Mitr,sans-serif';g.fillStyle='#1F4A2A';const ls=wrapText(msg,W-100);ls.forEach((l,i)=>g.fillText(l,W/2,402+i*40-(ls.length-1)*20));
  line([[90,470],[W-90,470]],2,'#3FA34D');g.font='500 17px Mitr,sans-serif';g.fillStyle='#2E6B3A';g.fillText('เลข '+digits[0]+' · '+DIGIT_MEAN[+digits[0]],W/2,508);g.fillText('เลข '+digits[2]+' · '+DIGIT_MEAN[+digits[2]],W/2,540);
  g.font='500 14px Mitr,sans-serif';g.fillStyle='#5A4A70';g.fillText('เลขประจำวัน · เพื่อความสนุก ไม่ใช่การบอกเลขหวย',W/2,H-76);g.font='500 15px Mitr,sans-serif';g.fillStyle='#2E6B3A';g.fillText('BUZZ TAROT · เพื่อความบันเทิง',W/2,H-50);return c}
function tRead(){const d=tRes.digits;
  genericPanel({state:'rRead',tier:TV,luckLabel:'ต้นไม้บอกว่า',luckTh:tRes.msg,luckMsg:'ถูกี่รอบก็ได้เลขเดิม · พรุ่งนี้มาถูใหม่นะ',ava:'tarot',en:'LUCKY TREE',th:'เลขมงคล '+d.join(''),chips:d.map(x=>['เลข '+x,null]),
    kw:tRes.msg,meanH:'ความหมายของเลข',lines:[...new Set(d)].map(x=>['เลข '+x,DIGIT_MEAN[+x]]),adv:'เลขนี้ทำขึ้นเพื่อความสนุก ไม่ใช่การบอกเลขหวยนะ',again:'ถูอีกครั้ง'});
  $('#luck b').textContent='เลขมงคลประจำวัน';$('#luck .lk').style.display='none';$('#panel').classList.remove('major')}
// keyboard (Enter / Space): the bee rubs one stroke across the powder for you
function tAutoStroke(){if(S!=='rIdle'&&S!=='rRub')return;const row=tPips;let k=0;tLast=null;const y=TDY+(row%3-1)*.2*TKY;
  gsap.to({},{duration:.5,onUpdate(){const u=this.progress(),p={x:TTW/2+(u*2-1)*.6*TKX*(row%2?-1:1),y};tRubAt(p);if(++k%6===0)tProgress()},onComplete(){tLast=null;tProgress()}})}
// drag handling: core sends pointerdown as tap(e); moves and ups are watched here
const appEl=$('#app');
appEl.addEventListener('pointermove',e=>{if(mode!=='tree'||!tRub||(S!=='rIdle'&&S!=='rRub'))return;const p=trHit(e);if(!p){tLast=null;return}tRubAt(p,e.clientX,e.clientY);if(Math.random()<.15)tProgress()});
const tUp=()=>{if(mode!=='tree'||!tRub)return;tRub=false;tLast=null;tProgress()};appEl.addEventListener('pointerup',tUp);appEl.addEventListener('pointercancel',tUp);

/* ================= booth hooks ================= */
MAS.tree=trMas;
BOOTH.tree={readStates:['rRead'],layout(b){rroot.position.y=b-1.05},
  start(){popIn(rroot);$('#app').classList.add('rub');tReset()},
  tap(e){if(S!=='rIdle'&&S!=='rRub')return;if(!e||e.clientX===undefined){tAutoStroke();return}const p=trHit(e);if(!p)return;tRub=true;tLast=null;try{appEl.setPointerCapture(e.pointerId)}catch(_){}tRubAt(p,e.clientX,e.clientY)},
  again(){if(S==='rRead'){$('#app').classList.add('rub');genericAgain(rroot,tReset)}},
  hide(){rroot.visible=false;trGlow.material.opacity=0;tRub=false;$('#app').classList.remove('rub')},leave(){trG.position.set(0,0,0);trG.rotation.z=0;tRub=false},stop(){gsap.killTweensOf(trG.rotation);trG.rotation.z=0},
  inhale:()=>toward(trTrunk,0,TDH-TRH/2,trR(TDH)),
  frame(dt){if(trDirty)trCompose();if(S==='rCharge'&&W.shake>0)trG.position.set(rnd(-1,1)*.04*W.shake,0,0);trTrunk.localToWorld(_tp.set(0,TDH-TRH/2,0));trGlow.position.set(_tp.x,_tp.y,_tp.z+.9)}};
BOOTH.tree.layout(L.base);

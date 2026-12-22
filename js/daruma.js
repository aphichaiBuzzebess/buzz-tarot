/* Buzz Tarot · daruma.js — booth, loaded on first entry by loadBooth() */
if(typeof BUILD==='undefined'||BUILD!=='35998397b1'){window.__stale=1;throw new Error('booth file is from a newer deploy; reloading')}
/* ===== ตาดารุมะ: pick a goal, paint the doll's first eye with a finger, wish with three taps, then the second eye opens with the luck tier.
   Daruma is shown as a lucky toy (no religious imagery, no claim that it makes wishes come true). Results are random, for fun and encouragement ===== */
const DR_GOALS=[['work','การงาน'],['money','การเงิน'],['love','ความรัก'],['health','สุขภาพ'],['study','การเรียน']];
const DR_MSG=['เป้าหมายนี้ต้องใช้ความอดทน ล้มได้ก็ลุกได้ ค่อย ๆ ไปนะ','ค่อยเป็นค่อยไป ทำทีละขั้น แล้วจะถึงเป้าเอง','มีแรงหนุนเข้ามา จังหวะเริ่มเป็นใจแล้ว','ดวงกำลังขึ้น ลงมือตอนนี้เลย เป้าหมายใกล้แค่เอื้อม','ดวงสำเร็จพุ่งสุด! ตั้งใจไว้แบบไหน มีลุ้นได้แบบนั้น'];
const DR_TIPS={work:['เขียนเป้าหมายงานให้ชัดเป็นข้อ ๆ','แบ่งงานใหญ่เป็นงานเล็กที่ทำเสร็จได้ในวันเดียว','ขอคำแนะนำจากคนที่เคยทำสำเร็จ'],
 money:['ตั้งยอดออมเล็ก ๆ ที่ทำได้ทุกวัน','จดรายจ่ายสักสัปดาห์ จะเห็นทางประหยัด','ลองหารายได้เสริมจากสิ่งที่ถนัด'],
 love:['บอกความรู้สึกดี ๆ ออกไปบ้าง','ให้เวลากับคนสำคัญอย่างตั้งใจ','รักตัวเองก่อน แล้วความรักดี ๆ จะตามมา'],
 health:['นอนให้พอ ดื่มน้ำให้มาก','เดินวันละนิด ร่างกายจะขอบคุณ','ลดหวานลงสักหน่อย'],
 study:['ทบทวนวันละ 15 นาที ดีกว่าอ่านรวดเดียว','ลองสอนเพื่อน แล้วตัวเองจะจำได้แม่น','พักสายตาทุกชั่วโมง'],
 any:['เขียนเป้าหมายไว้ในที่ที่เห็นทุกวัน','เริ่มจากก้าวเล็ก ๆ วันนี้เลย','ชวนเพื่อนมาเป็นกำลังใจให้กัน']};
const DR_LINES=['เลือกเป้าหมายก่อนนะ','ระบายตาข้างที่เรืองแสงเพื่อตั้งเป้า','ล้มแล้วลุกได้เสมอนะ','ลองแตะตัวดารุมะดูสิ โยกได้นะ'];

// ---- the face: a patch of the doll's surface with its own canvas (face art + ink layer), painted with the finger ----
const DFW=640,DFH=512,DPS=Math.PI/2-.92,DPL=1.84,DTS=.46,DTL=1.36;   // canvas size; patch phi start/length, theta start/length
const DEYE=[{x:190,y:350},{x:450,y:350}],DER=60,DFILL=.62;          // eye centres (canvas px), eye radius, painted share that counts as done
const drCv=()=>{const c=document.createElement('canvas');c.width=DFW;c.height=DFH;return c};
const drBase=drCv(),drInk=drCv(),drSurf=drCv(),drBx=drBase.getContext('2d'),drIx=drInk.getContext('2d',{willReadFrequently:true}),drSx=drSurf.getContext('2d');
const drTex=texOf(drSurf);let drDirty=false;
function drPaintFace(){const x=drBx;x.setTransform(1,0,0,1,0,0);x.fillStyle='#D7263D';x.fillRect(0,0,DFW,DFH);
  x.fillStyle='#FFC93C';x.beginPath();x.ellipse(320,318,252,196,0,0,TAU);x.fill();
  x.fillStyle='#FFF4E0';x.beginPath();x.ellipse(320,318,238,182,0,0,TAU);x.fill();
  x.lineCap='round';x.strokeStyle='#1A1033';
  for(const sd of[-1,1]){x.lineWidth=26;x.beginPath();x.moveTo(320+sd*40,250);x.quadraticCurveTo(320+sd*100,196,320+sd*196,236);x.stroke()}   // eyebrows
  for(const e of DEYE){x.fillStyle='#FFFFFF';x.beginPath();x.arc(e.x,e.y,DER,0,TAU);x.fill();x.lineWidth=9;x.stroke()}
  x.fillStyle='#F2B8A0';x.beginPath();x.ellipse(320,410,20,15,0,0,TAU);x.fill();x.lineWidth=5;x.stroke();   // nose
  x.lineWidth=16;for(const sd of[-1,1]){x.beginPath();x.moveTo(320+sd*12,436);x.quadraticCurveTo(320+sd*70,450,320+sd*118,414);x.stroke()}   // mustache
  x.strokeStyle='#8A7A6A';x.lineWidth=9;for(const bx of[-72,-24,24,72]){x.beginPath();x.arc(320+bx,478,18,.15,Math.PI*1.35);x.stroke()}}   // beard curls
function drCompose(){drSx.clearRect(0,0,DFW,DFH);drSx.drawImage(drBase,0,0);drSx.drawImage(drInk,0,0);drTex.needsUpdate=true;drDirty=false}
// one round ink dab, kept inside the eye
function drDab(e,px,py,r=24){const d=drIx;d.save();d.beginPath();d.arc(e.x,e.y,DER*.84,0,TAU);d.clip();
  const gr=d.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(26,16,51,1)');gr.addColorStop(.7,'rgba(26,16,51,.9)');gr.addColorStop(1,'rgba(26,16,51,0)');d.fillStyle=gr;d.beginPath();d.arc(px,py,r,0,TAU);d.fill();d.restore()}
function drCoverage(e){const r=Math.round(DER*.84),px=drIx.getImageData(e.x-r,e.y-r,r*2,r*2).data;let inside=0,ink=0;
  for(let y=0;y<r*2;y+=4)for(let x=0;x<r*2;x+=4){if((x-r)**2+(y-r)**2>r*r)continue;inside++;if(px[(y*r*2+x)*4+3]>140)ink++}return inside?ink/inside:0}
function drFinishEye(e){const d=drIx;d.fillStyle='#1A1033';d.beginPath();d.arc(e.x,e.y,DER*.84,0,TAU);d.fill();d.fillStyle='#FFFFFF';d.beginPath();d.arc(e.x-16,e.y-18,11,0,TAU);d.fill();drDirty=true}

// ---- scene: low wooden platform, purple cushion with gold tassels, the big daruma, two small darumas behind ----
const droot=new THREE.Group();droot.visible=false;scene.add(droot);const drG=new THREE.Group();drG.scale.setScalar(1.15);droot.add(drG);
const DM={red:toonMat('#D7263D'),wood:toonMat('#B07840'),woodD:toonMat('#8A5A2E'),pur:toonMat('#6B3BD1'),cream:toonMat('#FFF4E0'),gold:SM.gold,white:toonMat('#F4F0FF'),ink:M.ink};
mk(chamferBox(2.5,.2,1.5,.08),DM.wood,[0,.1,0],null,null,drG);mk(chamferBox(2.3,.06,1.3,.03),DM.woodD,[0,.23,0],null,null,drG);
mk(chamferBox(1.5,.16,1.1,.1),DM.pur,[0,.34,.05],null,null,drG);
for(const[x,z]of[[-.72,-.5],[.72,-.5],[-.72,.6],[.72,.6]]){mk(sph(.06,10,8),DM.gold,[x,.36,z],null,null,drG);mk(new THREE.ConeGeometry(.04,.14,8),DM.gold,[x,.27,z],null,[Math.PI,0,0],drG)}
const DSC=[.8,.86,.74];   // the doll's egg shape
const drDoll=new THREE.Group();drDoll.position.set(0,.42,.05);drG.add(drDoll);   // pivot at the contact point, so it rocks like a roly-poly
const drBody=mk(sph(1,40,28),DM.red,[0,.84,0],DSC,null,drDoll);
const drFaceMat=toonMat('#FFFFFF');drFaceMat.map=drTex;
const drFace=mk(new THREE.SphereGeometry(1.006,48,32,DPS,DPL,DTS,DTL),drFaceMat,[0,.84,0],DSC,null,drDoll);
// gold belly emblem (a honeycomb, no lettering) and gold side swirls
const drEmb=new THREE.Group();drEmb.position.set(0,.42,.53);drEmb.rotation.x=-.5;drDoll.add(drEmb);
mk(hexPrism(.15,.04),DM.gold,null,null,[Math.PI/2,0,0],drEmb);mk(hexPrism(.07,.05),DM.red,[0,0,.012],null,[Math.PI/2,0,0],drEmb);
for(const sd of[-1,1])mk(new THREE.TorusGeometry(.09,.022,6,16,Math.PI*1.4),DM.gold,[sd*.56,.62,.42],null,[0,sd*.85,sd<0?.6:2.2],drDoll);
// a point on the doll's surface from face-canvas px, in drDoll space
function drSurfAt(px,py){const ph=DPS+px/DFW*DPL,th=DTS+py/DFH*DTL;return new THREE.Vector3(-Math.cos(ph)*Math.sin(th)*DSC[0],.84+Math.cos(th)*DSC[1],Math.sin(ph)*Math.sin(th)*DSC[2])}
const drEyeP=DEYE.map(e=>drSurfAt(e.x,e.y));
// two small darumas on the back corners: white (both eyes done) and gold
function miniDaruma(x,z,mat,ry){const gp=new THREE.Group();gp.position.set(x,.26,z);gp.rotation.y=ry;drG.add(gp);mk(sph(1,24,18),mat,[0,.3,0],[.28,.3,.26],null,gp);
  mk(sph(1,18,12),DM.cream,[0,.36,.16],[.17,.13,.12],null,gp);for(const sd of[-1,1])mk(sph(.028,8,6),DM.ink,[sd*.065,.38,.275],null,null,gp);return gp}
const drMini=[miniDaruma(-1.12,-.42,DM.white,.4),miniDaruma(1.12,-.42,DM.gold,-.4)];
const drGlow=new THREE.Mesh(new THREE.PlaneGeometry(.9,.9),tipGlow.material.clone());drGlow.layers.set(1);drGlow.material.opacity=0;scene.add(drGlow);
const drHalo=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.6),tipGlow.material.clone());drHalo.layers.set(1);drHalo.material.opacity=0;scene.add(drHalo);
{const sh=new THREE.Mesh(new THREE.PlaneGeometry(3.6,2.6),shadow.material);sh.rotation.x=-Math.PI/2;sh.position.set(0,.01,0);sh.layers.set(1);drG.add(sh)}
// ตาดารุมะ: a red-and-white headband (hachimaki) with a knot at the side
const drMas=beeMascot(droot,[1.55,0,.75],-.55,.66,1,h=>{mk(new THREE.TorusGeometry(.41,.05,8,32),DM.white,[0,.14,0],null,[Math.PI/2+.12,0,0],h);
  mk(new THREE.TorusGeometry(.412,.02,6,32),DM.red,[0,.14,0],null,[Math.PI/2+.12,0,0],h);mk(sph(.07,10,8),DM.red,[-.38,.18,-.14],null,null,h);
  for(const s of[-1,1])mk(new THREE.BoxGeometry(.05,.18,.02),DM.white,[-.42,.08,-.18+s*.04],null,[0,0,s*.3],h)});

/* ================= ตาดารุมะ ================= */
let drRes=null,drGoal=null,drPainting=false,drLast=null,drSnd=0,drWish=0,drBusy=false;const drRock={a:0,v:0};
$('#goal').innerHTML=DR_GOALS.map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('');
$('#goal').addEventListener('pointerdown',e=>e.stopPropagation());
$('#goal').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||S!=='dIdle')return;e.stopPropagation();drGoal=b.dataset.k;
  $('#goal').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));SFX.init();SFX.pop();say(`ตั้งเป้าเรื่อง${b.textContent} แล้วระบายตาข้างที่เรืองแสงเลย`)});
const drRay=new THREE.Raycaster(),drNdc=new THREE.Vector2();
function drHit(e){drNdc.set(e.clientX/cssW*2-1,-(e.clientY/cssH)*2+1);drRay.setFromCamera(drNdc,cam);const h=drRay.intersectObjects([drFace,drBody],false)[0];
  if(!h)return null;return h.object===drFace&&h.uv?{x:h.uv.x*DFW,y:(1-h.uv.y)*DFH,doll:true}:{doll:true}}
const drAt=i=>toward(drDoll,drEyeP[i].x,drEyeP[i].y,drEyeP[i].z);
function drKick(v){drRock.v+=v;SFX.tone(220+Math.random()*60,.12,'triangle',.1)}
function drReset(){S='dIdle';drPainting=false;drLast=null;drWish=0;drBusy=false;drRes=null;drGoal=null;drRock.a=drRock.v=0;drDoll.rotation.z=0;
  drIx.clearRect(0,0,DFW,DFH);drPaintFace();drCompose();drGlow.material.opacity=0;drHalo.material.opacity=0;
  $('#goal').querySelectorAll('button').forEach(x=>x.classList.remove('on'));$('#goal').style.display='flex';$('#app').classList.add('rub');
  setCSS({main:'#E8364A',light:'#FFE7A0',bg1:'#2A0A14',bg2:'#8E1A2C'});rimU.value.set('#FFE7A0');hemi.color.set('#FFFFFF');
  gsap.set('#titleWrap',{autoAlpha:1,y:0});smash('DARUMA WISH','ตาดารุมะ ตั้งเป้าให้สำเร็จ');ctrlFor('เลือกเป้าหมาย แล้วลากนิ้วระบายตาข้างที่เรืองแสง',3,0);hush();
  masIdle(drMas,'เลือกเป้าหมาย แล้วระบายตาข้างแรกของดารุมะนะ',DR_LINES);
  const pulse=()=>{loop(gsap.fromTo(drGlow.material,{opacity:.2},{opacity:.65,duration:.8,yoyo:true,repeat:1,ease:'sine.inOut'}));loop(gsap.delayedCall(1.7,pulse))};pulse()}
function drRoll(){const k=drGoal||'any',r=Math.random(),tier=r<.12?4:r<.27?3:r<.55?2:r<.83?1:0,tips=DR_TIPS[k];
  return{goal:k,label:k==='any'?'ทั่วไป':DR_GOALS.find(t=>t[0]===k)[1],tier,msg:DR_MSG[tier],tip:tips[irnd(0,tips.length-1)]}}
function drPaintAt(p,sx,sy){const e=DEYE[0];
  if(S==='dIdle'){stopLoops();S='dPaint';$('#goal').style.display='none';drGlow.material.opacity=.35;masPoint(drMas,'ระบายให้เต็มตาเลย!',false)}
  const a=drLast||p,dist=Math.hypot(p.x-a.x,p.y-a.y),n=Math.max(1,Math.ceil(dist/5));
  for(let i=1;i<=n;i++)drDab(e,a.x+(p.x-a.x)*i/n,a.y+(p.y-a.y)*i/n);drLast=p;drDirty=true;
  if(dist>2&&sx!==undefined&&Math.random()<.35*PK)add({t:'spark',x:sx+rnd(-6,6),y:sy+rnd(-6,6),vx:rnd(-40,40),vy:rnd(-40,10),drag:.94,max:rnd(.3,.5),size:rnd(1.6,2.4),col:'#FFE7A0'});
  const now=performance.now();if(dist>2&&now-drSnd>110){drSnd=now;SFX.noise(.07,.04,1800,'bandpass')}}
function drProgress(){if(S!=='dPaint')return;const c=drCoverage(DEYE[0]);if(c>=DFILL)drEyeDone();else if(c>.3)$('#sprompt').textContent='อีกนิด ระบายให้เต็มตา';}
// first eye done: the goal is set, now three wishing taps
function drEyeDone(){if(S!=='dPaint')return;S='dWish';drPainting=false;drLast=null;$('#app').classList.remove('rub');drFinishEye(DEYE[0]);drRes=drRoll();level=drRes.tier;
  const s=drAt(0);wave(s.x,s.y,'#FFE7A0',0,260,.55,14);SFX.chord(523);for(let j=0;j<14*PK;j++){const a=j/14*TAU;add({t:'star',x:s.x+Math.cos(a)*20,y:s.y+Math.sin(a)*20,vx:Math.cos(a)*140,vy:Math.sin(a)*140,drag:.92,max:rnd(.5,.8),size:rnd(5,8),col:'#FFE7A0'})}
  gsap.to(drGlow.material,{opacity:0,duration:.4});masCheer(drMas,'ตั้งเป้าแล้ว! อธิษฐานแล้วแตะ 3 ครั้งนะ');drKick(1.6);
  ctrlFor('ตั้งใจอธิษฐาน แล้วแตะ 3 ครั้ง',3,0)}
function drWishTap(){if(drBusy)return;drBusy=true;drWish++;drKick(drWish%2?2.6:-2.6);drMas.hop();const s=drAt(1);
  wave(s.x,s.y,'#FFE7A0',0,200+drWish*60,.5,12);SFX.tone(587+drWish*90,.22,'triangle',.14);gsap.fromTo(drHalo.material,{opacity:.25+drWish*.12},{opacity:.12+drWish*.05,duration:.6});
  for(let j=0;j<(6+drWish*3)*PK;j++){const a=rnd(0,TAU);add({t:'spark',x:s.x+Math.cos(a)*30,y:s.y+Math.sin(a)*30,vx:Math.cos(a)*90,vy:Math.sin(a)*90,drag:.9,max:rnd(.4,.7),size:rnd(2,3.2),col:'#FFC93C'})}
  ctrlFor(drWish<3?`แตะอีก ${3-drWish} ครั้ง`:'ตั้งจิตอธิษฐาน...',3,drWish);gsap.delayedCall(.3,()=>{drBusy=false;if(drWish>=3&&S==='dWish')drCharge()})}
function drCharge(){S='dCharge';stopLoops();masFocus(drMas);SFX.rise(CFG.chargeTime);inhaleOn=true;$('#sprompt').textContent='ตาข้างที่สองกำลังเปิด...';
  gsap.timeline({onComplete:drBurst}).to(W,{shake:.6,duration:CFG.chargeTime,ease:'power2.in'},0).to(drGlow.material,{opacity:.9,duration:CFG.chargeTime},0).to(drHalo.material,{opacity:.7,duration:CFG.chargeTime},0)}
// the second eye paints itself in a spiral, then the shared burst in this tier's colours
function drBurst(){S='dBurst';inhaleOn=false;W.shake=0;drDoll.position.x=0;const e=DEYE[1],st={u:0};
  gsap.to(st,{u:1,duration:.45,ease:'power1.in',onUpdate(){const k=st.u,a=k*TAU*2.2,r=DER*.62*(1-k);drDab(e,e.x+Math.cos(a)*r,e.y+Math.sin(a)*r,30);drDirty=true},
    onComplete(){drFinishEye(e);const s=drAt(1),T=LUCK[drRes.tier];burstFx(s,drRes.tier);drKick(3.4);masWow(drMas);gsap.to('#sctrl',{autoAlpha:0,duration:.25});
      gsap.to(drGlow.material,{opacity:0,duration:.8,delay:.3});gsap.to(drHalo.material,{opacity:.3,duration:1.2,delay:.3});smash(T.en,'ตาดารุมะเปิดครบแล้ว');
      gsap.delayedCall(1.4,()=>curtainOver(droot));gsap.delayedCall(1.8,()=>genericSlip(drawDarumaSlip(drRes),drRes.tier,T.en,'เป้าหมาย'+drRes.label,drRead))}})}
function drawDarumaSlip(r){const T=LUCK[r.tier],{c,W,H}=slipBase(T,'ใบอธิษฐานดารุมะ','#D7263D');
  daruma2d(W/2,200,.78,{eyes:2});ribbon(300,{main:T.main,th:'เป้าหมาย · '+r.label},W);
  g.font='600 24px Mitr,sans-serif';g.fillStyle='#7A1E2E';const ls=wrapText(r.msg,W-96);ls.forEach((l,i)=>g.fillText(l,W/2,412+i*38-(ls.length-1)*19));
  line([[90,488],[W-90,488]],2,'#D7263D');g.font='500 17px Mitr,sans-serif';g.fillStyle='#8E1A2C';const tl=wrapText('ลองทำดู · '+r.tip,W-110);tl.forEach((l,i)=>g.fillText(l,W/2,522+i*28));
  g.font='500 14px Mitr,sans-serif';g.fillStyle='#5A4A70';g.fillText('ผลสุ่มเพื่อกำลังใจและความบันเทิง',W/2,H-76);g.font='500 15px Mitr,sans-serif';g.fillStyle='#8E1A2C';g.fillText('BUZZ TAROT · เพื่อความบันเทิง',W/2,H-50);return c}
function drRead(){const r=drRes;
  genericPanel({state:'dRead',tier:r.tier,luckLabel:'ดวงสำเร็จ',luckMsg:r.msg,ava:'tarot',en:'DARUMA WISH',th:'เป้าหมาย'+r.label,chips:[['เป้าหมาย: '+r.label,null],['ระบายตาครบ 2 ข้าง',null]],
    kw:r.msg,meanH:'เคล็ดลับไปถึงเป้า',lines:[['ลองทำดู',r.tip],['กำลังใจ','ล้มกี่ครั้งก็ลุกขึ้นใหม่ได้ เหมือนดารุมะ']],adv:'ผลนี้สุ่มขึ้นเพื่อกำลังใจและความบันเทิง ขอให้ไปถึงเป้านะ',again:'ตั้งเป้าใหม่'})}
// keyboard (Enter / Space) or a tap with no position: the bee paints a stroke for you, or makes the wishing tap
function drAuto(){if(S==='dWish'){drWishTap();return}if(S!=='dIdle'&&S!=='dPaint')return;const e=DEYE[0],st={u:0};drLast=null;
  gsap.to(st,{u:1,duration:.5,onUpdate(){if(S!=='dIdle'&&S!=='dPaint')return;const a=st.u*TAU*1.3,r=DER*.5*(1-st.u*.6);drPaintAt({x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r})},onComplete(){drLast=null;drEyeDone()}})}
const drApp=$('#app');
drApp.addEventListener('pointermove',e=>{if(mode!=='daruma'||!drPainting||(S!=='dIdle'&&S!=='dPaint'))return;const p=drHit(e);if(!p||p.x===undefined){drLast=null;return}drPaintAt(p,e.clientX,e.clientY);if(Math.random()<.2)drProgress()});
const drUp=()=>{if(mode!=='daruma'||!drPainting)return;drPainting=false;drLast=null;drProgress()};drApp.addEventListener('pointerup',drUp);drApp.addEventListener('pointercancel',drUp);

/* ================= booth hooks ================= */
MAS.daruma=drMas;
BOOTH.daruma={readStates:['dRead'],layout(b){droot.position.y=b-.55},
  start(){popIn(droot);drReset()},
  tap(e){if(!e||e.clientX===undefined){drAuto();return}
    if(S==='dWish'){drWishTap();return}
    if(S!=='dIdle'&&S!=='dPaint')return;const p=drHit(e);if(!p)return;
    if(p.x!==undefined&&Math.hypot(p.x-DEYE[0].x,p.y-DEYE[0].y)<DER*1.25){drPainting=true;drLast=null;try{drApp.setPointerCapture(e.pointerId)}catch(_){}drPaintAt(p,e.clientX,e.clientY);return}
    drKick(p.x!==undefined&&p.x>DFW/2?-2.2:2.2);if(S==='dIdle')say('ระบายตาข้างที่เรืองแสงนะ',false)},
  again(){if(S==='dRead')genericAgain(droot,drReset)},
  hide(){droot.visible=false;drGlow.material.opacity=0;drHalo.material.opacity=0;drPainting=false;$('#goal').style.display='none';$('#app').classList.remove('rub')},
  leave(){drPainting=false;drRock.a=drRock.v=0;drDoll.rotation.z=0;drDoll.position.x=0;$('#goal').style.display='none';$('#app').classList.remove('rub')},
  stop(){},
  inhale:()=>drAt(1),
  frame(dt){if(drDirty)drCompose();
    drRock.v+=(-38*drRock.a-2.6*drRock.v)*dt;drRock.a+=drRock.v*dt;drRock.a=Math.max(-.5,Math.min(.5,drRock.a));drDoll.rotation.z=drRock.a;
    if(S==='dCharge'&&W.shake>0)drDoll.position.x=rnd(-1,1)*.03*W.shake;
    const gi=S==='dIdle'||S==='dPaint'?0:1;drDoll.localToWorld(_tp.copy(drEyeP[gi]));drGlow.position.set(_tp.x,_tp.y,_tp.z+.3);
    drDoll.localToWorld(_tp.set(0,.84,0));drHalo.position.set(_tp.x,_tp.y,_tp.z-.9);drHalo.visible=droot.visible;
    drMini.forEach((m,i)=>m.rotation.z=Math.sin(performance.now()/700+i*2)*.04)}};
BOOTH.daruma.layout(L.base);

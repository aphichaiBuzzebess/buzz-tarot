/* Buzz Tarot · gacha.js — booth, loaded on first entry by loadBooth() */
if(typeof BUILD==='undefined'||BUILD!=='1939afeada'){window.__stale=1;throw new Error('booth file is from a newer deploy; reloading')}
/* ===== ตู้กาชา (demo): rarity table + prizes. Demo points live in this browser only; a real build must roll on the server and log every spin ===== */
const GR=[ // w = odds in %, tier = LUCK row used for effects
 {k:'c',en:'COMMON',th:'ธรรมดา',cap:'#F4F1EA',w:70,tier:1},
 {k:'r',en:'RARE',th:'หายาก',cap:'#5AB8FF',w:22,tier:2},
 {k:'e',en:'EPIC',th:'หายากมาก',cap:'#B15CFF',w:7,tier:3},
 {k:'l',en:'LEGENDARY',th:'ตำนาน',cap:'#FFC21A',w:1,tier:4}];
const GP=[['c1',0,'แต้มคืน 10','pts',10],['c2',0,'แต้มคืน 20','pts',20],['c3',0,'แต้มคืน 30','pts',30],['c4',0,'คูปองลด 5%','coupon',0],['c5',0,'สติกเกอร์ผึ้งน้อย','sticker',0],
 ['r1',1,'คูปองลด 50 บาท','coupon',0],['r2',1,'คูปองส่งฟรี','truck',0],['r3',1,'พวงกุญแจผึ้ง','gift',0],
 ['e1',2,'คูปอง 200 บาท','coupon',0],['e2',2,'ชุดสินค้าทดลอง','gift',0],
 ['l1',3,'ตุ๊กตาแม่หมอผึ้ง ลิมิเต็ดซีซั่น','crown',0]].map(([id,r,th,icon,pts])=>({id,r,th,icon,pts}));
const GCFG={cost1:50,cost10:450,pity:30,start:500,refill:500};
const GM_LINES=['หมุนลุ้นของรางวัลกันจ้า','แคปซูลสีทองหายากสุด ๆ เลยนะ','หมุนครบ 30 ครั้ง การันตี Epic จ้า','สะสมให้ครบชุดเลย!'];
const GM_HINT=['สีขาว... ของดีใช้ได้จริงนะ','สีฟ้า! หายากด้วยแหละ','สีม่วง!! ตาโตเลย','สีทอง!!! ตำนานมาแล้ว'];
const GMSG=['ของดีใช้ได้จริง เก็บไว้ก่อนนะ','หายากนะเนี่ย ดวงมาแล้ว','Epic! แม่หมอผึ้งตาโตเลย','LEGENDARY! รางวัลใหญ่ประจำซีซั่นเป็นของคุณ'];
const gCapCol=r=>r===0?'#C9D2DE':GR[r].cap;
function gIcon(icon,x,y,s){
  if(icon==='pts'){toon(hexP(x,y,44*s),GOLDD,{lw:5,ox:-3,oy:-4});g.font=`600 ${40*s}px "Lilita One",sans-serif`;g.fillStyle=INK;g.fillText('P',x,y+2)}
  if(icon==='coupon'){const p=()=>{g.beginPath();g.moveTo(x-64*s,y-34*s);g.lineTo(x+64*s,y-34*s);g.arc(x+64*s,y,12*s,-Math.PI/2,Math.PI/2,true);g.lineTo(x-64*s,y+34*s);g.arc(x-64*s,y,12*s,Math.PI/2,-Math.PI/2,true);g.closePath()};
    toon(p,['#FF7AB8','#D93366','#FFC2D4'],{lw:5,ox:-3,oy:-4});g.setLineDash([5,5]);line([[x+30*s,y-30*s],[x+30*s,y+30*s]],2.5,'#fff');g.setLineDash([]);g.font=`600 ${30*s}px Mitr,sans-serif`;g.fillStyle='#fff';g.fillText('%',x-14*s,y+2)}
  if(icon==='truck'){toon(R4(x-62*s,y-34*s,78*s,54*s,6),['#5AB8FF','#2A86C8','#DFF8FF'],{lw:5,ox:-3,oy:-3});toon(R4(x+16*s,y-16*s,44*s,36*s,8),['#FFC93C','#D98A0E','#FFF0A0'],{lw:5,ox:-2,oy:-2});for(const dx of[-38,36])toon(C(x+dx*s,y+26*s,12*s),DRK,{lw:4,ox:-1,oy:-1})}
  if(icon==='gift'){toon(R4(x-50*s,y-24*s,100*s,62*s,6),['#7CF06E','#3FAF5A','#DFFFD0'],{lw:5,ox:-3,oy:-3});toon(R4(x-58*s,y-42*s,116*s,22*s,6),['#7CF06E','#3FAF5A','#DFFFD0'],{lw:5,ox:-3,oy:-3});
    toon(R4(x-9*s,y-42*s,18*s,80*s,3),PINK,{lw:4,ox:-1,oy:-1});for(const d of[-1,1])toon(E(x+d*20*s,y-52*s,20*s,11*s,d*.4),PINK,{lw:4,ox:-1,oy:-1})}
  if(icon==='sticker'){toon(C(x,y,46*s),['#FFFFFF','#D5DFEE','#fff'],{lw:5,ox:-2,oy:-3});bee(x,y+18*s,.2*s,{eyes:'happy',mouth:'grin'})}
  if(icon==='crown')toon(POLY([[x-56*s,y+30*s],[x-64*s,y-30*s],[x-30*s,y-4*s],[x,y-48*s],[x+30*s,y-4*s],[x+64*s,y-30*s],[x+56*s,y+30*s]]),GOLDD,{lw:6,ox:-5,oy:-5,hl:[x-20*s,y-10*s,10*s,6*s]})}
function drawGachaSlip(p){const R=GR[p.r],T=LUCK[R.tier],col=gCapCol(p.r),{c,W,H}=slipBase(T,'BUZZ GACHA',col);
  capsule2d(W/2,236,86,R.cap,true);gIcon(p.icon,W/2,170,1.05);ribbon(300,{main:col,th:R.th+' · '+R.en},W);
  g.font='600 30px Mitr,sans-serif';g.fillStyle=INK;const ls=wrapText(p.th,W-90);ls.forEach((l,i)=>g.fillText(l,W/2,410+i*42-(ls.length-1)*21));
  g.font='500 18px Mitr,sans-serif';g.fillStyle='#5A4A70';g.fillText(p.pts?'เข้ากระเป๋าแต้มทดลองแล้ว':'เก็บเข้ากระเป๋าแล้ว',W/2,500);
  g.font='500 15px Mitr,sans-serif';g.fillText('BUZZ GACHA · เดโม แต้มทดลอง ไม่มีมูลค่าจริง',W/2,H-50);return c}
// ---- ตู้กาชา: capsule machine with a glass globe (layer 1, so no ink line), crank knob and chute ----
const groot=new THREE.Group();groot.visible=false;scene.add(groot);groot.rotation.x=.1;
const GC={red:toonMat('#E8364A'),dark:toonMat('#4A0E2A'),white:toonMat('#FFF8EC'),glass:new THREE.MeshBasicMaterial({color:'#E6F8FF',transparent:true,opacity:.3,depthWrite:false})};
const gBody=new THREE.Group();groot.add(gBody);
mk(chamferBox(1.5,1.15,1.1,.14),GC.red,[0,-.42,0],null,null,gBody);mk(chamferBox(1.62,.16,1.2,.06),SM.gold,[0,.2,0],null,null,gBody);
for(const[x,z]of[[-.6,-.42],[.6,-.42],[-.6,.42],[.6,.42]])mk(sph(.1,12,10),SM.gold,[x,-1.04,z],null,null,gBody);
mk(chamferBox(.5,.34,.12,.06),GC.dark,[.32,-.74,.55],null,null,gBody);mk(hexPrism(.13,.04),SM.gold,[.32,-.3,.56],null,[Math.PI/2,0,0],gBody);
const gKnob=new THREE.Group();gKnob.position.set(-.34,-.48,.6);gBody.add(gKnob);mk(new THREE.CylinderGeometry(.22,.22,.08,20),SM.gold,null,null,[Math.PI/2,0,0],gKnob);mk(new THREE.BoxGeometry(.4,.1,.1),GC.white,[0,0,.08],null,null,gKnob);
const gGlobe=new THREE.Group();gGlobe.position.y=.9;gBody.add(gGlobe);
{const gl=mk(sph(.72,32,24),GC.glass,null,null,null,gGlobe);gl.layers.set(1);gl.renderOrder=2;const rim=mk(new THREE.TorusGeometry(.715,.02,6,64),new THREE.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.75,depthWrite:false}),null,null,null,gGlobe);rim.layers.set(1);rim.renderOrder=3}
mk(new THREE.TorusGeometry(.62,.05,8,40),SM.gold,[0,-.5,0],null,[Math.PI/2,0,0],gGlobe);mk(new THREE.TorusGeometry(.33,.045,8,32),SM.gold,[0,.64,0],null,[Math.PI/2,0,0],gGlobe);mk(new THREE.CylinderGeometry(.28,.36,.18,20),GC.red,[0,.72,0],null,null,gGlobe);mk(sph(.1),SM.gold,[0,.86,0],null,null,gGlobe);
const capTop=new THREE.SphereGeometry(1,18,10,0,TAU,0,Math.PI/2),capBot=new THREE.SphereGeometry(1,18,10,0,TAU,Math.PI/2,Math.PI/2),capMats=GR.map(r=>toonMat(r.cap)),capBand=new THREE.TorusGeometry(1,.07,6,28);
function capsule(r,s,parent){const g0=new THREE.Group();const top=mk(capTop,capMats[r],null,null,null,g0);mk(capBot,GC.white,null,null,null,g0);mk(capBand,SM.gold,null,null,[Math.PI/2,0,0],g0);g0.scale.setScalar(s);g0.userData={top};if(parent)parent.add(g0);return g0}
const gBalls=[];{const rr=seeded('buzz-gacha');for(let i=0;i<22;i++){const a=rr()*TAU,rad=Math.sqrt(rr())*.47,y=-.44+rr()*.62,c0=capsule([0,1,0,2,1,0,3,1,0,2,1][i%11],.15,gGlobe);c0.position.set(Math.cos(a)*rad,y,Math.sin(a)*rad);c0.rotation.set(.5+rr()*.9,0,rr()*1.6-.8);c0.userData.home=c0.position.clone();c0.userData.k=.6+rr()*.7;c0.userData.p=rr()*TAU;gBalls.push(c0)}}
const gCap=capsule(0,.26,groot);gCap.visible=false;const gCapTop=gCap.userData.top;
const gLight=new THREE.PointLight(0xffffff,0,3);gLight.position.set(0,0,1.5);gCap.add(gLight);
const gGlow=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.2),tipGlow.material.clone());gGlow.layers.set(1);gGlow.material.opacity=0;scene.add(gGlow);
{const sh=new THREE.Mesh(new THREE.PlaneGeometry(3,2.2),shadow.material);sh.rotation.x=-Math.PI/2;sh.position.set(0,-1.12,0);sh.layers.set(1);groot.add(sh)}
// gacha: pillbox hat, left of the machine
const gm=beeMascot(groot,[-1.16,-1.12,.32],.35,.85,-1,h=>{const hat=new THREE.Group();hat.position.set(.1,.38,0);hat.rotation.z=-.3;h.add(hat);mk(new THREE.CylinderGeometry(.2,.23,.16,20),GC.red,null,null,null,hat);mk(new THREE.TorusGeometry(.215,.035,8,24),SM.gold,[0,-.03,0],null,[Math.PI/2,0,0],hat);mk(sph(.05,10,8),SM.gold,[0,.1,0],null,null,hat)});

/* ================= ตู้กาชา (demo wallet in localStorage) ================= */
const GKEY='buzzGacha',bkkDay=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Bangkok'}).format(new Date());
function gLoad(){let v=null;try{v=JSON.parse(localStorage.getItem(GKEY))}catch(e){}return Object.assign({pts:GCFG.start,pity:0,free:'',bonus:0,bag:{}},v&&typeof v==='object'?v:{})}
let GW=gLoad(),gRes=null;const GST={v:0,a:0};// GST.v = how hard the globe is being stirred, GST.a = accumulated stir angle
function gSave(){try{localStorage.setItem(GKEY,JSON.stringify(GW))}catch(e){}}
// one capsule: plain weighted roll; after GCFG.pity spins without Epic+, the next one is Epic or Legendary
function gRoll(){let r=0;if(GW.pity>=GCFG.pity)r=Math.random()*(GR[2].w+GR[3].w)<GR[3].w?3:2;else{let x=Math.random()*100;for(r=0;r<GR.length-1;r++){x-=GR[r].w;if(x<0)break}}
  const pool=GP.filter(p=>p.r===r),p=pool[Math.floor(Math.random()*pool.length)];GW.pity=r>=2?0:GW.pity+1;GW.bag[p.id]=(GW.bag[p.id]||0)+1;GW.pts+=p.pts;return p}
function gStat(){const freeOk=GW.free!==bkkDay()||GW.bonus>0;
  $('#gstat').innerHTML=`แต้มทดลอง <b>${GW.pts}</b> · การันตี Epic <b>${Math.min(GW.pity,GCFG.pity)}/${GCFG.pity}</b>`;
  const [bf,b1,b10]=$('#gbtns').querySelectorAll('button');bf.disabled=!freeOk;bf.firstChild.textContent=GW.bonus>0&&GW.free===bkkDay()?`ฟรี ×${GW.bonus}`:freeOk?'ฟรีวันนี้':'ฟรีพรุ่งนี้';
  b1.disabled=GW.pts<GCFG.cost1;b10.disabled=GW.pts<GCFG.cost10;$('#gctrl [data-g="refill"]').style.display=GW.pts<GCFG.cost1?'':'none'}
function gReset(){S='gIdle';gRes=null;GST.v=0;gCap.visible=false;gCapTop.position.set(0,0,0);gCapTop.rotation.set(0,0,0);gLight.intensity=0;gGlow.material.opacity=0;gKnob.rotation.z=0;gBody.rotation.set(0,0,0);gBody.scale.set(1,1,1);
  setCSS({main:'#FF7AB8',light:'#FFE680',bg1:'#2A0E3A',bg2:'#8A2A7A'});rimU.value.set('#FFE680');hemi.color.set('#FFFFFF');
  gsap.set('#titleWrap',{autoAlpha:1,y:0});smash('BUZZ GACHA','ตู้กาชาปองรังผึ้ง · เดโมแต้มทดลอง');hush();gsap.set('#sctrl',{autoAlpha:0});
  $('#gctrl').style.visibility='visible';gsap.fromTo('#gctrl',{autoAlpha:0,y:20},{autoAlpha:1,y:0,duration:.35,overwrite:true});gStat();
  const wob=()=>{loop(gsap.to(gBody.rotation,{z:.025,duration:.1,yoyo:true,repeat:3}));loop(gsap.delayedCall(3,wob))};loop(gsap.delayedCall(1.6,wob));
  masIdle(gm,GW.free!==bkkDay()?'วันนี้มีหมุนฟรี 1 ครั้งนะ':GM_LINES[irnd(0,GM_LINES.length-1)],GM_LINES)}
function gSpin(kind){if(S!=='gIdle')return;const n=kind==='10'?10:1;
  if(kind==='free'){if(GW.free!==bkkDay())GW.free=bkkDay();else if(GW.bonus>0)GW.bonus--;else return}
  else{const cost=n===10?GCFG.cost10:GCFG.cost1;if(GW.pts<cost){toast('แต้มทดลองไม่พอ');return}GW.pts-=cost}
  const got=[...Array(n)].map(gRoll);gSave();// result is fixed and saved before any animation plays
  const best=got.reduce((a,b)=>b.r>a.r?b:a);gRes={got,best,shared:false};
  stopLoops();gBody.rotation.set(0,0,0);S='gSpin';masCheer(gm,n>1?'สิบลูกเลย! ลุ้น ๆ':'ลุ้น ๆ ๆ!');gsap.to('#gctrl',{autoAlpha:0,y:20,duration:.25,overwrite:true});gCapTop.material=capMats[best.r];gKnob.userData.k=0;
  const tl=gsap.timeline(),CL=4,CT=.34;
  // crank: four ratchet clicks, each a quarter turn that overshoots and settles; the machine takes a small kick per click
  for(let i=0;i<CL;i++)tl.to(gKnob.rotation,{z:-(i+1)*Math.PI/2,duration:.24,ease:'back.out(2.2)'},i*CT)
    .add(()=>{SFX.tick();SFX.tone(150,.07,'square',.06,90);gsap.fromTo(gBody.scale,{x:1.025,y:.975,z:1.025},{x:1,y:1,z:1,duration:.35,ease:'elastic.out(1.2,.45)'});gsap.fromTo(gBody.rotation,{z:-.02},{z:0,duration:.4,ease:'elastic.out(1.2,.4)'})},i*CT+.18);
  tl.to(GST,{v:1,duration:.3,ease:'power1.out'},0).to(GST,{v:0,duration:.9,ease:'power2.out'},CL*CT);
  const chute=()=>toward(gBody,.32,-.74,.62),t0=CL*CT+.1+(n-1)*.12,rr=.2,c=gCap.position,o=gCap.rotation;
  got.slice(0,-1).forEach((p,i)=>tl.add(()=>{const s=chute();SFX.pop();for(let j=0;j<6*PK;j++)add({t:'star',x:s.x,y:s.y,vx:rnd(-160,160),vy:rnd(-260,-60),g:500,drag:.95,max:rnd(.5,.8),size:rnd(5,9),col:gCapCol(p.r)})},CL*CT+.1+i*.12));
  // capsule: slides out of the chute, drops and bounces on the table, rolls to the front (rotation matches the distance rolled), then hops up to be opened
  tl.add(()=>{gCap.visible=true;gCap.scale.setScalar(rr);c.set(.32,-.74,.45);o.set(0,0,0);SFX.whoosh()},t0)
    .to(c,{z:.8,duration:.4,ease:'power1.in'},t0).to(c,{y:-.92,duration:.7,ease:'bounce.out'},t0+.05).to(o,{x:.35/rr,duration:.4,ease:'power1.in'},t0)
    .add(()=>SFX.land(),t0+.3)
    .to(c,{x:0,z:1.25,duration:.6,ease:'power2.out'},t0+.75).to(o,{x:'+='+(.45/rr),z:'+='+(.32/rr),duration:.6,ease:'power2.out'},t0+.75)
    .add(()=>{SFX.jump();const up=v=>Math.round(v/TAU)*TAU;gsap.to(o,{x:up(o.x)+.35,z:up(o.z),duration:.55,ease:'back.out(1.6)'})},t0+1.4)
    .to(c,{y:-.3,duration:.55,ease:'back.out(1.7)'},t0+1.4).to(gCap.scale,{x:.42,y:.42,z:.42,duration:.55,ease:'back.out(1.7)'},t0+1.4)
    .add(()=>gLanded(),t0+2)}
function gLanded(){S='gLanded';const R=GR[gRes.best.r];masPoint(gm,GM_HINT[gRes.best.r],R.r>=2);gGlow.material.color.set(R.r?R.cap:'#FFFFFF');gsap.to(gGlow.material,{opacity:.35+R.tier*.1,duration:.4});
  ctrlFor(gRes.got.length>1?'แคปซูลที่ดีที่สุดใน 10 ลูก · แตะเพื่อเปิด':'สีแคปซูลบอกใบ้ระดับ · แตะเพื่อเปิด',1,0);smash('TAP!','แตะเพื่อเปิดแคปซูล');
  const wob=()=>{loop(gsap.to(gCap.rotation,{z:.18,duration:.09,yoyo:true,repeat:3}));loop(gsap.delayedCall(R.tier>=3?.9:1.8,wob))};loop(gsap.delayedCall(.6,wob))}
function gTap(){if(S==='gLanded')gOpen()}
function gOpen(){S='gCharge';stopLoops();masFocus(gm);gCap.rotation.set(0,0,0);const R=GR[gRes.best.r];level=R.tier;SFX.rise(CFG.chargeTime);inhaleOn=true;ctrlFor('ข้างในคืออะไรน้า...',1,1);
  gsap.timeline({onComplete:gBurst}).to(W,{shake:.4+R.tier*.2,duration:CFG.chargeTime,ease:'power2.in'},0).to(gLight,{intensity:4,duration:CFG.chargeTime},0).to(gGlow.material,{opacity:.85,duration:CFG.chargeTime},0)}
function gBurst(){S='gBurst';inhaleOn=false;W.shake=0;masWow(gm);gCap.position.x=0;const R=GR[gRes.best.r],s=toward(gCap);burstFx(s,R.tier);gsap.to('#sctrl',{autoAlpha:0,duration:.25});
  gsap.to(gCapTop.position,{x:.5,y:1.4,duration:.6,ease:'power2.out'});gsap.to(gCapTop.rotation,{z:-2.2,duration:.6});
  gsap.to(gGlow.material,{opacity:0,duration:.5,delay:.2});gsap.to(gLight,{intensity:0,duration:.6});smash(R.en+'!',R.th);SFX.pop();
  gsap.delayedCall(.6,()=>curtainOver(groot));gsap.delayedCall(1.0,()=>genericSlip(drawGachaSlip(gRes.best),R.tier,R.en+'!',gRes.best.th,gRead))}
function gRead(){const{got,best}=gRes,R=GR[best.r],cnt={};got.forEach(p=>cnt[p.id]=(cnt[p.id]||0)+1);
  const lines=GP.filter(p=>cnt[p.id]).sort((a,b)=>b.r-a.r).map(p=>[GR[p.r].th,p.th+(cnt[p.id]>1?' ×'+cnt[p.id]:''),GR[p.r].cap]);
  genericPanel({state:'gRead',tier:R.tier,luckLabel:'ระดับรางวัล',luckTh:R.th+' · '+R.en,luckMsg:GMSG[best.r],ava:'tarot',en:'BUZZ GACHA',th:best.th,
    chips:[[R.en,R.cap],[got.length>1?'หมุน 10 ครั้ง':'หมุน 1 ครั้ง',null],['แต้มทดลองคงเหลือ '+GW.pts,null]],
    kw:best.th+(best.pts?' · เข้าแต้มทดลองแล้ว':''),meanH:got.length>1?'ได้รับทั้งหมด':'ได้รับ',lines,
    adv:best.r>=2?'กดปุ่มแชร์มุมขวาบนแล้วเลือกช่องทาง รับสิทธิ์หมุนฟรีเพิ่ม 1 ครั้ง':'ของทุกชิ้นเก็บเข้ากระเป๋าให้แล้ว สะสมให้ครบชุดเพื่อลุ้นรางวัลพิเศษ',again:'เก็บเข้ากระเป๋า'})}
function gShared(){if(S==='gRead'&&gRes&&gRes.best.r>=2&&!gRes.shared){gRes.shared=true;GW.bonus++;gSave();setTimeout(()=>toast('ได้สิทธิ์หมุนฟรีเพิ่ม 1 ครั้ง'),2300)}}
function gBox(kind){let el=$('#gachaBox');
  if(!el){el=document.createElement('div');el.id='gachaBox';el.setAttribute('role','dialog');el.innerHTML='<div class="sbox"><h3></h3><button class="x" aria-label="ปิด">×</button><div class="gl"></div><p></p></div>';
    el.addEventListener('pointerdown',e=>e.stopPropagation());el.addEventListener('click',e=>{e.stopPropagation();if(e.target===el||e.target.closest('.x'))el.classList.remove('on')});$('#app').appendChild(el)}
  const h=el.querySelector('h3'),gl=el.querySelector('.gl'),p=el.querySelector('p');
  if(kind==='odds'){h.textContent='รางวัลในตู้';el.setAttribute('aria-label','รางวัลในตู้และอัตราออก');
    gl.innerHTML=GR.map((R,i)=>`<div class="gr" style="--c:${R.cap}"><i></i><div><b>${R.th} · ${R.en}</b><span>${GP.filter(x=>x.r===i).map(x=>x.th).join(' · ')}</span></div><em>${R.w}%</em></div>`).join('');
    p.textContent=`หมุนครบ ${GCFG.pity} ครั้งแล้วยังไม่ได้ Epic ขึ้นไป ครั้งถัดไปการันตี · ฟรีวันละ 1 ครั้ง · แชร์ตอนได้ Epic/Legendary รับหมุนฟรีเพิ่ม · เดโมนี้สุ่มในเครื่องด้วยแต้มทดลอง ไม่มีมูลค่าจริง`}
  else{const own=GP.filter(x=>GW.bag[x.id]).length;h.textContent=`กระเป๋า ${own}/${GP.length}`;el.setAttribute('aria-label','กระเป๋ารางวัล');
    gl.innerHTML=GP.map(x=>`<div class="gr" style="--c:${GR[x.r].cap};opacity:${GW.bag[x.id]?1:.45}"><i></i><div><b>${x.th}</b><span>${GR[x.r].th}</span></div><em>${GW.bag[x.id]?'×'+GW.bag[x.id]:'ยังไม่มี'}</em></div>`).join('');
    p.textContent=own===GP.length?'สะสมครบชุดแล้ว! ระบบจริงจะให้แลกรางวัลพิเศษ':'สะสมให้ครบทุกชิ้นเพื่อแลกรางวัลพิเศษ (ในระบบจริง)'}
  el.classList.add('on')}
$('#gctrl').addEventListener('pointerdown',e=>e.stopPropagation());
$('#gbtns').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;e.stopPropagation();SFX.init();SFX.pop();gSpin(b.dataset.n)});
$('#gctrl .glinks').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();SFX.init();SFX.pop();
  if(b.dataset.g==='refill'){GW.pts+=GCFG.refill;gSave();gStat();toast('เติมแต้มทดลอง +'+GCFG.refill)}else gBox(b.dataset.g)});

/* ================= booth hooks ================= */
MAS.gacha=gm;
BOOTH.gacha={backStates:['gIdle','gLanded','gRead'],readStates:['gRead'],layout(b){groot.position.y=b+1.03-.5},
  start(){popIn(groot);gReset()},tap(){gTap()},again(){if(S==='gRead'){toast('เก็บเข้ากระเป๋าแล้ว');genericAgain(groot,gReset)}},
  hide(){groot.visible=false;gGlow.material.opacity=0},onShared(){gShared()},
  inhale:()=>toward(gCap),
  frame(dt){GST.a+=dt*GST.v*2.6;// capsules swirl around the globe's axis and hop, scaled by how hard the crank is stirring
    if(GST.v>.001)gBalls.forEach(b=>{const u=b.userData,h=u.home,a=GST.a*u.k,c=Math.cos(a),s=Math.sin(a);b.position.set(h.x*c-h.z*s,h.y+Math.abs(Math.sin(tm*7+u.p))*.07*GST.v,h.x*s+h.z*c);b.rotation.x+=dt*GST.v*u.k*3;b.rotation.z+=dt*GST.v*2});
    if(S==='gCharge'&&W.shake>0)gCap.position.x=rnd(-1,1)*.04*W.shake;gCap.getWorldPosition(_tp);gGlow.position.set(_tp.x,_tp.y,_tp.z+.3)}};
BOOTH.gacha.layout(L.base);

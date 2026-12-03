/* Buzz Tarot · color.js — booth, loaded on first entry by loadBooth() */
if(typeof BUILD==='undefined'||BUILD!=='0cc12d15ec'){window.__stale=1;throw new Error('booth file is from a newer deploy; reloading')}
const ROLES=[['บริวาร','เสน่ห์ · คนรอบข้าง'],['อายุ','สุขภาพ · อารมณ์ดี'],['เดช','การงาน · อำนาจ'],['ศรี','การเงิน · โชคลาภ'],['มูละ','ความมั่นคง · ทรัพย์สิน'],['อุตสาหะ','ความขยัน · ทำงานคล่อง'],['มนตรี','ผู้ใหญ่อุปถัมภ์'],['กาลกิณี','ควรเลี่ยง']];
const DAYKEYS=['sun','mon','tue','wed','thu','fri','sat'];
const BDAYS=[['sun','อา'],['mon','จ'],['tue','อ'],['wed','พ'],['rahu','พ(คืน)'],['thu','พฤ'],['fri','ศ'],['sat','ส']];
function colorChart(dayKey){const i=TAKSA.indexOf(dayKey);return ROLES.map((r,k)=>({role:r[0],mean:r[1],p:TAKSA[(i+k)%8]}))}
const COLOR_MSG=['วันนี้เน้นใจเย็น แต่งตัวสบาย ๆ แล้วทุกอย่างจะผ่านไปด้วยดี','วันธรรมดาที่ราบรื่น ใส่สีมงคลเพิ่มกำลังใจได้','ดวงดี สีมงคลจะช่วยเสริมเสน่ห์และงานให้เด่น','ดวงดีมาก วันนี้ใส่สีศรีแล้วออกไปลุยได้เลย','ดวงเฮงสุด ๆ วันนี้ใส่สีไหนก็ดูดี แต่สีศรีจะเสริมโชคที่สุด'];
function drawColorCard(chart,today,tier){const T=LUCK[tier],{c,W,H}=slipBase(T,'สีมงคลวัน'+PLANET[today][0],'#7A3FE0');const pick=r=>chart.find(x=>x.role===r);
  const sri=PLANET[pick('ศรี').p];toon(shirtPath(W/2,176,1.55),[sri[2],shade(sri[2],-.3),shade(sri[2],.5)],{lw:6,ox:-5,oy:-5});g.font='600 18px Mitr,sans-serif';g.fillStyle=INK;g.fillText('สีเด่นวันนี้ · '+sri[1],W/2,252);
  ribbon(272,T,W);const rows=['เดช','ศรี','มนตรี','บริวาร','อายุ','กาลกิณี'];
  rows.forEach((r,i)=>{const it=pick(r),p=PLANET[it.p],x=i%2?W/2+12:52,y=360+Math.floor(i/2)*82;toon(C(x+24,y+18,22),[p[2],shade(p[2],-.3),shade(p[2],.5)],{lw:4,ox:-2,oy:-2});
    if(r==='กาลกิณี')line([[x+8,y+34],[x+40,y+2]],5,'#E5174E');g.textAlign='left';g.font='600 18px Mitr,sans-serif';g.fillStyle=INK;g.fillText(p[1],x+54,y+8);g.font='500 14px Mitr,sans-serif';g.fillStyle='#5A4A70';g.fillText(it.mean,x+54,y+32);g.textAlign='center'});
  g.font='500 15px Mitr,sans-serif';g.fillStyle='#5A4A70';g.fillText('BUZZ TAROT · เพื่อความบันเทิง',W/2,H-50);return c}
const CM_LINES=['วันนี้ใส่สีอะไรดีน้า','สีศรีช่วยเสริมโชคการเงินนะ','เลี่ยงสีกาลกิณีไว้ก่อนนะจ๊ะ','เลือกวันเกิดแล้วหมุนเลย!'];
// ---- สีมงคล: honeycomb colour wheel on a stand ----
const wroot=new THREE.Group();wroot.visible=false;scene.add(wroot);
mk(hexPrism(.75,.22,.62),SM.gold,[0,-.9,0],null,null,wroot);mk(new THREE.CylinderGeometry(.09,.12,1.9,12),toonMat('#7A3FE0'),[0,0,-.22],null,null,wroot);
const wheel=new THREE.Group();wheel.position.set(0,.95,0);wroot.add(wheel);
const WSEG=TAKSA.map((k,i)=>{const gm=new THREE.CylinderGeometry(1.25,1.25,.2,6,1,false,i*Math.PI/4,Math.PI/4);gm.rotateX(Math.PI/2);const m=mk(flatGeo(gm),toonMat(PLANET[k][2]),null,null,null,wheel);
  const th=i*Math.PI/4+Math.PI/8;return{k,phi:Math.atan2(-Math.cos(th),Math.sin(th))}});
for(let i=0;i<8;i++){const th=i*Math.PI/4,sp=mk(new THREE.BoxGeometry(.05,1.25,.24),SM.gold,null,null,null,wheel);const x=Math.sin(th)*.62,y=-Math.cos(th)*.62;sp.position.set(x,y,0);sp.rotation.z=Math.atan2(y,x)-Math.PI/2}
mk(new THREE.TorusGeometry(1.27,.08,10,48),SM.gold,null,null,null,wheel);mk(hexPrism(.26,.28),SM.gold,null,null,[Math.PI/2,0,Math.PI/6],wheel);mk(new THREE.OctahedronGeometry(.12,0),M.gem,[0,0,.18],[1,1,.5],null,wheel);
const bulbs=[];for(let i=0;i<16;i++){const a=i/16*TAU,b=mk(sph(.055,10,8),toonMat('#FFF6C4'),[Math.cos(a)*1.27,Math.sin(a)*1.27,.1],null,null,wheel);bulbs.push(b)}
const pointer=new THREE.Group();pointer.position.set(0,.95+1.43,.12);wroot.add(pointer);mk(new THREE.ConeGeometry(.17,.36,6),SM.gold,[0,0,0],null,[0,0,Math.PI],pointer);mk(sph(.09),SM.lac,[0,.2,0],null,null,pointer);
const ptrGlow=new THREE.Mesh(new THREE.PlaneGeometry(.9,.9),tipGlow.material.clone());ptrGlow.layers.set(1);ptrGlow.material.opacity=0;scene.add(ptrGlow);
{const sh=new THREE.Mesh(new THREE.PlaneGeometry(3,2.2),shadow.material);sh.rotation.x=-Math.PI/2;sh.position.set(0,-1.02,0);sh.layers.set(1);wroot.add(sh)}
// สีมงคล: pink beret, left of the colour wheel, in front of its stand
const cm=beeMascot(wroot,[-1.28,-1.02,.6],.4,.72,-1,h=>{const mt=toonMat('#FF7AB8');mk(sph(.31,22,12),mt,[-.06,.35,.02],[1,.34,1],[0,0,.28],h);mk(sph(.055,10,8),mt,[-.14,.47,.02],null,null,h)});

/* ================= สีมงคลประจำวัน ================= */
const CTAPS=3;let cCount=0,cBusy=false,cQ=0,cRes=null,wSpin=.25,bday=null;try{bday=localStorage.getItem('buzzBday')}catch(e){}
$('#bday').innerHTML=BDAYS.map(([k,t])=>`<button data-k="${k}" class="${k===bday?'on':''}">${t}</button>`).join('');
$('#bday').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||S!=='cIdle')return;e.stopPropagation();bday=b.dataset.k;try{localStorage.setItem('buzzBday',bday)}catch(_){}
  $('#bday').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));SFX.init();SFX.pop();say(`เกิดวัน${PLANET[bday][0]} สีประจำวันเกิดคือ${PLANET[bday][1]}จ้า`)});
$('#bday').addEventListener('pointerdown',e=>e.stopPropagation());
function cReset(){S='cIdle';ptrGlow.userData.lv=undefined;cCount=0;cBusy=false;cQ=0;cRes=null;wSpin=.25;ptrGlow.material.opacity=0;bulbs.forEach(b=>b.material.color.set('#FFF6C4'));
  setCSS({main:'#B15CFF',light:'#FFE680',bg1:'#1E0E44',bg2:'#5A2CA0'});rimU.value.set('#FFE680');hemi.color.set('#FFFFFF');
  gsap.set('#titleWrap',{autoAlpha:1,y:0});smash('LUCKY COLOR','สีมงคลประจำวัน'+PLANET[todayKey()][0]);$('#bday').style.display='flex';ctrlFor('เลือกวันเกิด แล้วแตะเพื่อหมุนวงล้อ',CTAPS,0);masIdle(cm,bday?`เกิดวัน${PLANET[bday][0]} หมุนดูสีมงคลวันนี้กัน`:'เลือกวันเกิดก่อนนะ แล้วแตะหมุนวงล้อ',CM_LINES);
  hush();const tw=()=>{loop(gsap.to(bulbs.map(b=>b.scale),{x:1.5,y:1.5,z:1.5,duration:.2,yoyo:true,repeat:1,stagger:.04}));loop(gsap.delayedCall(2.4,tw))};loop(gsap.delayedCall(.8,tw))}
function cTap(){if(S!=='cIdle'&&S!=='cSpin')return;if(cBusy){cQ=Math.min(cQ+1,CTAPS-cCount);return}cKick()}
function cKick(){
  if(S==='cIdle'){stopLoops();S='cSpin';$('#bday').style.display='none';const tk=todayKey(),chart=colorChart(tk),rnd2=daySeed(bday||'-'),r=rnd2();const tier=r<.12?4:r<.27?3:r<.55?2:r<.83?1:0;
    cRes={tk,chart,tier,target:chart.find(x=>x.role==='ศรี').p}}
  cBusy=true;cCount++;ctrlFor('หมุนแรงอีก!',CTAPS,cCount);masCheer(cm,cCount<CTAPS?`อีก ${CTAPS-cCount} ครั้ง!`:'หมุนเลย!');SFX.whoosh();SFX.tone(400+cCount*120,.12,'triangle',.12,900);wSpin=1.5+cCount*3;
  gsap.fromTo(wheel.scale,{x:1.08,y:.94},{x:1,y:1,duration:.45,ease:'elastic.out(1.2,.4)'});const s=toward(pointer);
  const lv=climbAt(cRes.tier,cCount,CTAPS);if(lv!==ptrGlow.userData.lv){ptrGlow.userData.lv=lv;levelUp(lv,s.x,s.y,ptrGlow.material);gsap.fromTo(ptrGlow.material,{opacity:.95},{opacity:.55,duration:.6});bulbs.forEach(b=>b.material.color.set(LUCK[lv].light))}
  gsap.delayedCall(.32,()=>{cBusy=false;if(cCount>=CTAPS){cQ=0;cCharge();return}if(cQ>0){cQ--;cKick()}});
}
function cCharge(){S='cCharge';stopLoops();masFocus(cm);SFX.rise(CFG.chargeTime);inhaleOn=true;$('#sprompt').textContent='กำลังหาสีมงคล...';
  gsap.timeline({onComplete:cStop}).to(W,{shake:.6,duration:CFG.chargeTime,ease:'power2.in'},0).to({v:0},{v:1,duration:CFG.chargeTime,onUpdate(){wSpin=10+this.progress()*14}},0)}
function cStop(){
  S='cStop';inhaleOn=false;W.shake=0;masPoint(cm,null,false);wheel.position.set(0,.95,0);const seg=WSEG.find(s=>s.k===cRes.target),cur=wheel.rotation.z,base=Math.PI/2-seg.phi;let fin=base+Math.ceil((cur-base)/TAU+2)*TAU;wSpin=0;
  let lastSeg=-1;const tl=gsap.timeline({onComplete:cBurst});
  tl.to(wheel.rotation,{z:fin,duration:1.7,ease:'power3.out',onUpdate(){const k=Math.floor(wheel.rotation.z/(Math.PI/4));if(k!==lastSeg){lastSeg=k;SFX.tick();gsap.fromTo(pointer.rotation,{z:.35},{z:0,duration:.12})}}});
}
function cBurst(){S='cBurst';masWow(cm);const T0=cRes.tier,s=toward(pointer);burstFx(s,T0);gsap.to('#sctrl',{autoAlpha:0,duration:.25});gsap.to(ptrGlow.material,{opacity:0,duration:.4});
  const p=PLANET[cRes.target];smash('COLOR!','สีเด่นวันนี้ · '+p[1]);SFX.pop();
  gsap.fromTo(wheel.scale,{x:1.15,y:1.15},{x:1,y:1,duration:.6,ease:'elastic.out(1.3,.35)'});
  gsap.delayedCall(.6,()=>curtainOver(wroot));gsap.delayedCall(1.0,()=>genericSlip(drawColorCard(cRes.chart,cRes.tk,cRes.tier),cRes.tier,LUCK[cRes.tier].en,'สีมงคลวัน'+PLANET[cRes.tk][0],cRead))}
function cRead(){const ch=cRes.chart,pick=r=>ch.find(x=>x.role===r),kal=pick('กาลกิณี').p;let adv=COLOR_MSG[cRes.tier];
  if(bday)adv+=` · สีวันเกิดของคุณคือ${PLANET[bday][1]}`+(bday===kal?' แต่วันนี้เป็นสีกาลกิณี ลองเลี่ยงไว้ก่อน':'');
  genericPanel({state:'cRead',tier:cRes.tier,luckLabel:'ดวงวันนี้ของคุณ',ava:'tarot',en:'LUCKY COLOR',th:'สีมงคลวัน'+PLANET[cRes.tk][0],chips:[['ใส่สี'+PLANET[pick('ศรี').p][1]+' เสริมโชค',PLANET[pick('ศรี').p][2]],['เลี่ยงสี'+PLANET[kal][1],null]],
    kw:'สีเด่นวันนี้: '+PLANET[pick('ศรี').p][1],meanH:'สีมงคลแต่ละด้าน',lines:['เดช','ศรี','มนตรี','บริวาร','อายุ','อุตสาหะ','มูละ','กาลกิณี'].map(r=>{const it=pick(r);return[it.mean,PLANET[it.p][1],PLANET[it.p][2]]}),adv,again:'หมุนใหม่'})}

/* ================= booth hooks ================= */
MAS.color=cm;
BOOTH.color={readStates:['cRead'],layout(b){wroot.position.y=b+1.03-.7},
  start(){popIn(wroot);cReset()},tap(){cTap()},again(){if(S==='cRead')genericAgain(wroot,cReset)},
  hide(){wroot.visible=false;ptrGlow.material.opacity=0},leave(){wheel.scale.set(1,1,1);wheel.position.set(0,.95,0);pointer.rotation.z=0},stop(){bulbs.forEach(b=>{gsap.killTweensOf(b.scale);b.scale.setScalar(1)})},
  inhale:()=>toward(pointer),
  frame(dt){if(S==='cIdle'||S==='cSpin'||S==='cCharge'){if(S==='cSpin')wSpin=Math.max(.6,wSpin*Math.pow(.985,dt*60));wheel.rotation.z-=wSpin*dt}
    if(S==='cCharge'&&W.shake>0)wheel.position.set(rnd(-1,1)*.04*W.shake,.95+rnd(-1,1)*.03*W.shake,0);pointer.getWorldPosition(_tp);ptrGlow.position.set(_tp.x,_tp.y,_tp.z+.25)}};
BOOTH.color.layout(L.base);

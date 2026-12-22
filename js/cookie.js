/* Buzz Tarot · cookie.js — booth, loaded on first entry by loadBooth() */
if(typeof BUILD==='undefined'||BUILD!=='d71069b3fe'){window.__stale=1;throw new Error('booth file is from a newer deploy; reloading')}
/* ===== คุกกี้เสี่ยงทาย: [tier, message] (original) ===== */
const COOKIES=[
 [4,'วันนี้คือวันของคุณ สิ่งที่ตั้งใจจะสำเร็จเกินคาด'],[4,'โชคใหญ่กำลังเดินทางมา เปิดประตูรอรับไว้เลย'],[4,'มีข่าวดีที่ทำให้ยิ้มได้ทั้งวัน'],[4,'คนที่คุณคิดถึง ก็กำลังคิดถึงคุณอยู่เหมือนกัน'],[4,'ความพยายามที่ผ่านมากำลังจะออกดอกออกผล'],
 [3,'ไอเดียที่เพิ่งนึกได้ เป็นไอเดียที่ดีมาก'],[3,'จะมีคนยื่นมือมาช่วยในจังหวะที่ใช่'],[3,'ลองทักคนที่ไม่ได้คุยกันนาน จะได้เรื่องดี ๆ'],[3,'เงินเล็ก ๆ ที่ไม่คาดคิดกำลังจะเข้ามา'],[3,'รอยยิ้มของคุณวันนี้มีพลังมากกว่าที่คิด'],[3,'สิ่งที่ลังเลอยู่ ให้เชื่อใจตัวเองได้เลย'],[3,'มีโอกาสได้ลองอะไรใหม่ที่สนุกมาก'],
 [2,'ทำทีละอย่าง แล้วทุกอย่างจะเสร็จทันเวลา'],[2,'มื้ออร่อยรอคุณอยู่ไม่ไกล'],[2,'วันนี้เหมาะกับการเริ่มนิสัยดี ๆ สักอย่าง'],[2,'คำชมเล็ก ๆ จากคุณ จะทำให้ใครบางคนมีความสุขทั้งวัน'],[2,'สิ่งของที่หาไม่เจอ กำลังจะโผล่มาเอง'],[2,'การเดินทางวันนี้ราบรื่น'],[2,'เพื่อนจะชวนไปทำอะไรสนุก ๆ ตอบตกลงไว้'],[2,'งานที่ค้างอยู่ จะง่ายกว่าที่คิด'],[2,'ฟังเพลงที่ชอบสักเพลง แล้วโชคจะตามมา'],[2,'วันนี้ใจดีกับตัวเองได้เต็มที่'],[2,'ความอดทนวันนี้คือของขวัญของพรุ่งนี้'],[2,'สิ่งดี ๆ มักมาในรูปแบบที่ไม่คาดคิด'],
 [1,'วันธรรมดาที่สงบ ก็เป็นวันที่ดีได้'],[1,'ดื่มน้ำเยอะ ๆ แล้วหัวจะแล่น'],[1,'ไม่ต้องรีบ ทุกอย่างมีจังหวะของมัน'],[1,'พักสายตาจากหน้าจอบ้าง ใจจะเบาขึ้น'],[1,'เก็บโต๊ะให้เรียบร้อย แล้วความคิดจะเป็นระเบียบตาม'],[1,'ลองเดินทางใหม่ไปที่เดิม อาจเจออะไรน่าสนใจ'],[1,'คำตอบที่ต้องการ อาจอยู่ในคำถามที่ถามผิด'],[1,'นอนให้พอคืนนี้ พรุ่งนี้จะสดใส'],[1,'ค่อย ๆ คิด ค่อย ๆ ทำ แล้วจะไม่พลาด'],[1,'บางเรื่องปล่อยไว้ก่อน แล้วมันจะคลี่คลายเอง'],
 [0,'วันนี้อย่าเพิ่งเซ็นอะไรโดยไม่อ่านให้ครบ'],[0,'ระวังของหาย เช็กกระเป๋าก่อนออกจากที่'],[0,'ใจเย็นเข้าไว้ ถ้ามีเรื่องให้หงุดหงิด'],[0,'ใช้จ่ายวันนี้ให้น้อยลงหน่อย กระเป๋าจะขอบคุณ'],[0,'อย่าเพิ่งตัดสินใจตอนหิว กินก่อนแล้วค่อยคิด'],[0,'ฟังให้จบก่อนตอบ จะเลี่ยงเรื่องเข้าใจผิดได้'],
];
const LUCKY_ITEMS=['ร่มสีเหลือง','ปากกาสีน้ำเงิน','แก้วน้ำใบโปรด','รองเท้าผ้าใบ','พวงกุญแจรูปสัตว์','ผ้าเช็ดหน้าสีขาว','หูฟัง','ขนมหวานสักชิ้น','กระเป๋าผ้า','ต้นไม้เล็ก ๆ','ชาร้อนสักแก้ว','สมุดโน้ต','นาฬิกาข้อมือ','ยางรัดผมสีชมพู','น้ำผึ้งมะนาว','ถุงเท้าลายสนุก','เพลงโปรดสักเพลง','รูปถ่ายคนที่รัก'];
function drawCookieSlip(msg,item,tier){const T=LUCK[tier],{c,W,H}=slipBase(T,'คุกกี้เสี่ยงทาย','#E5537E');
  cookie2d(W/2-70,172,1.1,-.35);cookie2d(W/2+70,172,1.1,.35);ribbon(250,T,W);
  g.font='600 26px Mitr,sans-serif';g.fillStyle='#5A1A2A';const ls=wrapText(msg,W-100);ls.forEach((l,i)=>g.fillText(l,W/2,360+i*42-(ls.length-1)*21));
  line([[90,470],[W-90,470]],2,'#E5537E');g.font='500 18px Mitr,sans-serif';g.fillStyle='#8A2443';g.fillText('ของนำโชควันนี้',W/2,510);g.font='600 26px Mitr,sans-serif';g.fillStyle=INK;g.fillText(item,W/2,548);
  g.font='500 15px Mitr,sans-serif';g.fillStyle='#8A2443';g.fillText('BUZZ TAROT · เพื่อความบันเทิง',W/2,H-50);return c}
const KM_LINES=['ข้างในมีคำทำนายนะ','แตะ 3 ครั้งหักคุกกี้เลย','อธิษฐานก่อนหักนะจ๊ะ','ของนำโชคซ่อนอยู่ในคุกกี้ด้วยนะ'];
// ---- คุกกี้: fortune cookie (two halves) on a plate on a round table, a jar behind ----
const kroot=new THREE.Group();kroot.visible=false;scene.add(kroot);
const KC={cookie:toonMat('#F2B85A'),pink:toonMat('#FF9EC0'),white:toonMat('#FFF8EC'),jar:toonMat('#CFE8FF'),wood:toonMat('#C98A4B')};
mk(flatGeo(new THREE.CylinderGeometry(1.45,1.45,.14,20)),KC.pink,[0,0,0],null,null,kroot);mk(new THREE.TorusGeometry(1.45,.05,8,40),KC.white,[0,-.02,0],null,[Math.PI/2,0,0],kroot);
mk(new THREE.CylinderGeometry(.16,.24,.95,14),KC.wood,[0,-.55,0],null,null,kroot);mk(flatGeo(new THREE.CylinderGeometry(.6,.7,.1,16)),KC.wood,[0,-1.0,0],null,null,kroot);
mk(new THREE.CylinderGeometry(.82,.66,.08,32),KC.white,[0,.11,.15],null,null,kroot);mk(new THREE.TorusGeometry(.8,.025,6,40),SM.gold,[0,.15,.15],null,[Math.PI/2,0,0],kroot);
mk(new THREE.CylinderGeometry(.34,.34,.85,24),KC.jar,[-.95,.5,-.45],null,null,kroot);mk(new THREE.CylinderGeometry(.37,.37,.12,24),KC.pink,[-.95,.98,-.45],null,null,kroot);mk(sph(.07),KC.pink,[-.95,1.08,-.45],null,null,kroot);
for(const[x,y]of[[-1.02,.32],[-.88,.5],[-1.0,.66]])mk(sph(.12,12,10),KC.cookie,[x,y,-.14],[1.2,.7,.6],null,kroot);
kroot.rotation.x=.38;const cookieG=new THREE.Group();cookieG.position.set(0,.45,.15);cookieG.rotation.set(-.3,.55,0);kroot.add(cookieG);const ckSq=new THREE.Group();cookieG.add(ckSq);
const ckHalves=[0,1].map(i=>{const h=new THREE.Group();ckSq.add(h);const m=mk(new THREE.TorusGeometry(.42,.3,16,18,Math.PI/2),KC.cookie,null,[1,1,.72],null,h);if(i===0)m.rotation.y=Math.PI;m.position.y=-.12;return h});
const ckLight=new THREE.PointLight(0xffffff,0,3);ckLight.position.set(0,.25,.35);cookieG.add(ckLight);
const ckGlow=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.1),tipGlow.material.clone());ckGlow.layers.set(1);ckGlow.material.opacity=0;scene.add(ckGlow);
{const sh=new THREE.Mesh(new THREE.PlaneGeometry(3,2.2),shadow.material);sh.rotation.x=-Math.PI/2;sh.position.set(0,-1.06,0);sh.layers.set(1);kroot.add(sh)}
// คุกกี้: chef's toque, on the right of the table (the jar is on the left); undo the table tilt so it stands upright
const km=beeMascot(kroot,[1.04,.07,-.22],-.45,.66,1,h=>{mk(new THREE.CylinderGeometry(.21,.22,.2,20),M.white,[0,.42,0],null,null,h);mk(sph(.27,20,14),M.white,[0,.6,0],[1,.72,1],null,h);for(const a of[-1,0,1])mk(sph(.13,12,10),M.white,[a*.16,.62,.1],null,null,h)});km.root.rotation.x=-.38;

/* ================= คุกกี้เสี่ยงทาย ================= */
const KTAPS=3;let kCount=0,kBusy=false,kQ=0,kRes=null;
function kReset(){S='kIdle';ckGlow.userData.lv=undefined;kCount=0;kBusy=false;kQ=0;kRes=null;ckHalves.forEach((h,i)=>{gsap.killTweensOf(h.position);gsap.killTweensOf(h.rotation);h.position.set(0,0,0);h.rotation.set(0,0,0);h.visible=true});ckLight.intensity=0;ckGlow.material.opacity=0;
  setCSS({main:'#FF7AB8',light:'#FFE0A8',bg1:'#3A0E22',bg2:'#A8386A'});rimU.value.set('#FFE0A8');hemi.color.set('#FFFFFF');
  gsap.set('#titleWrap',{autoAlpha:1,y:0});smash('FORTUNE COOKIE','คุกกี้เสี่ยงทายรังผึ้ง');ctrlFor('ตั้งใจถามในใจ แล้วแตะ 3 ครั้งเพื่อหักคุกกี้',KTAPS,0);hush();masIdle(km,'ตั้งใจถามในใจ แล้วหักคุกกี้ได้เลย',KM_LINES);
  const wob=()=>{loop(gsap.to(ckSq.rotation,{z:.08,duration:.08,yoyo:true,repeat:3}));loop(gsap.delayedCall(2.6,wob))};loop(gsap.delayedCall(1.4,wob))}
function kTap(){if(S!=='kIdle'&&S!=='kCrack')return;if(kBusy){kQ=Math.min(kQ+1,KTAPS-kCount);return}kCrack()}
function kCrack(){
  if(S==='kIdle'){stopLoops();S='kCrack';const c=COOKIES[irnd(0,COOKIES.length-1)];kRes={tier:c[0],msg:c[1],item:LUCKY_ITEMS[irnd(0,LUCKY_ITEMS.length-1)]}}
  kBusy=true;kCount++;ctrlFor('หักอีก!',KTAPS,kCount);masCheer(km,kCount<KTAPS?`อีก ${KTAPS-kCount} ครั้ง!`:'แตกแล้ว!');SFX.noise(.08,.35,2400,'bandpass');SFX.tone(180,.08,'square',.06,90);
  gsap.timeline().to(ckSq.scale,{x:1.12,y:.86,z:1.12,duration:.06}).to(ckSq.scale,{x:1,y:1,z:1,duration:.45,ease:'elastic.out(1.2,.4)'});
  ckHalves.forEach((h,i)=>gsap.to(h.position,{x:(i?1:-1)*.02*kCount,duration:.2,ease:'back.out(3)'}));ckLight.intensity=kCount*.7;
  const s=toward(cookieG,0,.3,.3);for(let j=0;j<8*PK;j++)add({t:'crumb',x:s.x+rnd(-30,30),y:s.y,vx:rnd(-160,160),vy:rnd(-260,-80),g:900,drag:.97,max:rnd(.5,.9),size:rnd(2.5,4.5)});
  const lv=climbAt(kRes.tier,kCount,KTAPS);if(lv!==ckGlow.userData.lv){ckGlow.userData.lv=lv;levelUp(lv,s.x,s.y,ckGlow.material);ckLight.color.set(LUCK[lv].light);gsap.fromTo(ckGlow.material,{opacity:.9},{opacity:.4,duration:.6})}
  gsap.delayedCall(.32,()=>{kBusy=false;if(kCount>=KTAPS){kQ=0;kCharge();return}if(kQ>0){kQ--;kCrack()}});
}
function kCharge(){S='kCharge';stopLoops();masFocus(km);SFX.rise(CFG.chargeTime);inhaleOn=true;$('#sprompt').textContent='ข้างในมีอะไรน้า...';
  gsap.timeline({onComplete:kBurst}).to(W,{shake:kRes.tier?1:.5,duration:CFG.chargeTime,ease:'power2.in'},0).to(ckLight,{intensity:4,duration:CFG.chargeTime},0).to(ckGlow.material,{opacity:.8,duration:CFG.chargeTime},0)
    .to(ckHalves[0].position,{x:-.09,duration:CFG.chargeTime,ease:'power2.in'},0).to(ckHalves[1].position,{x:.09,duration:CFG.chargeTime,ease:'power2.in'},0)}
function kBurst(){S='kBurst';inhaleOn=false;W.shake=0;masWow(km);ckSq.position.set(0,0,0);const s=toward(cookieG,0,.3,.3);burstFx(s,kRes.tier);gsap.to('#sctrl',{autoAlpha:0,duration:.25});
  for(let j=0;j<24*PK;j++)add({t:'crumb',x:s.x,y:s.y,vx:rnd(-420,420),vy:rnd(-620,-150),g:1100,drag:.975,max:rnd(.7,1.2),size:rnd(3,6)});
  ckHalves.forEach((h,i)=>{const d=i?1:-1;gsap.to(h.position,{x:d*1.6,y:.9,z:.4,duration:.6,ease:'power2.out'});gsap.to(h.rotation,{z:d*-2.4,y:d*1.2,duration:.6,ease:'power1.out'})});
  gsap.to(ckGlow.material,{opacity:0,duration:.5,delay:.2});gsap.to(ckLight,{intensity:0,duration:.6});smash('OPEN!','คุกกี้แตกแล้ว');SFX.pop();
  gsap.delayedCall(.6,()=>curtainOver(kroot));gsap.delayedCall(1.0,()=>genericSlip(drawCookieSlip(kRes.msg,kRes.item,kRes.tier),kRes.tier,LUCK[kRes.tier].en,'คำทำนายในคุกกี้',kRead))}
function kRead(){genericPanel({state:'kRead',tier:kRes.tier,luckLabel:'ดวงจากคุกกี้',ava:'tarot',en:'FORTUNE COOKIE',th:'คำทำนายในคุกกี้',chips:[['ของนำโชค: '+kRes.item,null]],
  kw:kRes.msg,meanH:'วันนี้',lines:[['ของนำโชค',kRes.item],['ระดับดวง',LUCK[kRes.tier].th]],adv:LUCK[kRes.tier].msg,again:'แกะชิ้นใหม่'})}

/* ================= booth hooks ================= */
MAS.cookie=km;
BOOTH.cookie={readStates:['kRead'],layout(b){kroot.position.y=b+1.03-.05},
  start(){popIn(kroot);kReset()},tap(){kTap()},again(){if(S==='kRead')genericAgain(kroot,kReset)},
  hide(){kroot.visible=false;ckGlow.material.opacity=0},leave(){ckSq.scale.set(1,1,1);ckSq.position.set(0,0,0)},stop(){gsap.killTweensOf(ckSq.rotation);ckSq.rotation.set(0,0,0)},
  inhale:()=>toward(cookieG,0,.3,.3),
  frame(dt){if(S==='kCharge'&&W.shake>0)ckSq.position.set(rnd(-1,1)*.04*W.shake,rnd(-1,1)*.03*W.shake,0);cookieG.getWorldPosition(_tp);ckGlow.position.set(_tp.x,_tp.y+.15,_tp.z+.5)}};
BOOTH.cookie.layout(L.base);

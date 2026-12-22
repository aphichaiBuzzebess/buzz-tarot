/* Buzz Tarot · pray.js — booth, loaded on first entry by loadBooth() */
if(typeof BUILD==='undefined'||BUILD!=='7ed97f1fef'){window.__stale=1;throw new Error('booth file is from a newer deploy; reloading')}
/* ===== ไหว้พระขอพร: pick a wish topic, light three incense sticks, bow three times, then receive a blessing slip.
   The Buddha is kept calm and dignified: all gold, serene face, always the highest object in the scene. Blessings are random, for encouragement and fun ===== */
const PW_TOPICS=[['work','การงาน'],['money','การเงิน'],['love','ความรัก'],['health','สุขภาพ'],['study','การเรียน']];
const PW_BLESS={
 work:['ขอให้งานที่ตั้งใจไว้สำเร็จลุล่วง มีผู้ใหญ่คอยสนับสนุน','ขอให้มีปัญญาแก้ทุกปัญหาในงาน และได้ร่วมงานกับคนดี','ขอให้ความขยันวันนี้ผลิดอกออกผลในเร็ววัน','ขอให้มีโอกาสใหม่เข้ามา และกล้าที่จะคว้าไว้'],
 money:['ขอให้มีกินมีใช้ไม่ขาดมือ เงินทองไหลมาเทมา','ขอให้รู้จักเก็บรู้จักใช้ ทรัพย์สินงอกเงย','ขอให้ค้าขายคล่อง มีลูกค้าอุดหนุนไม่ขาดสาย','ขอให้หนี้สินคลี่คลาย ใจสบายขึ้นทุกวัน'],
 love:['ขอให้ได้พบคนที่ใช่ ที่รักและเข้าใจกัน','ขอให้ความรักที่มีอยู่มั่นคงและอบอุ่นขึ้นทุกวัน','ขอให้คนในครอบครัวรักใคร่กลมเกลียว','ขอให้ใจเปิดรับความรักดี ๆ ที่กำลังเข้ามา'],
 health:['ขอให้ร่างกายแข็งแรง ห่างไกลโรคภัย','ขอให้นอนหลับสบาย ตื่นมาสดชื่นทุกเช้า','ขอให้คนที่รักทุกคนสุขภาพแข็งแรง','ขอให้ใจสงบ อารมณ์ดี แล้วกายจะดีตาม'],
 study:['ขอให้อ่านอะไรก็จำได้ สอบผ่านฉลุย','ขอให้มีสมาธิ ตั้งใจเรียนได้เต็มที่','ขอให้เจอครูดีและเพื่อนดีที่ช่วยกันเรียน','ขอให้สิ่งที่เรียนวันนี้เป็นทางสู่ความฝัน'],
 any:['ขอให้มีความสุขกายสบายใจทุกวันทุกคืน','ขอให้สิ่งที่ตั้งใจไว้สำเร็จสมปรารถนา','ขอให้แคล้วคลาดปลอดภัย ไปไหนก็ราบรื่น','ขอให้คิดสิ่งใด สมความปรารถนาทุกประการ']};
const PW_MERIT=['ใส่บาตรตอนเช้า','ปล่อยปลา ปล่อยนก','บริจาคโลหิต','ถวายสังฆทาน','ช่วยเหลือคนรอบข้าง','สวดมนต์ก่อนนอน','กรวดน้ำอุทิศส่วนกุศล','ให้อาหารสัตว์จร','บริจาคหนังสือ','ยิ้มให้คนแปลกหน้า'];
const PW_LINES=['เลือกเรื่องที่อยากขอพรก่อนนะ','จุดธูป 3 ดอก แล้วกราบ 3 ครั้งนะจ๊ะ','ตั้งใจขอพรดี ๆ นะ','ใจสงบ พรก็มาเอง'];
const PW_TV=4;   // no luck tiers here: one fixed LUCK entry only styles the shared burst / slip / panel effects

// ---- scene: three-tier gold and red pedestal, a บุษบก pavilion with a seated Buddha, a โต๊ะหมู่ with incense and candles ----
const proot=new THREE.Group();proot.visible=false;scene.add(proot);const pwG=new THREE.Group();pwG.scale.setScalar(1.2);proot.add(pwG);   // whole shrine drawn 1.2x (popIn animates proot's own scale)
const PC={red:toonMat('#C8283E'),redD:toonMat('#8E1A2C'),gold:SM.gold,cream:toonMat('#FFF4DA'),lotus:toonMat('#FF9EC0'),lotusD:toonMat('#FF6E9E'),wax:toonMat('#FFE9A8'),stick:toonMat('#B0352B'),tip:toonMat('#5A3A2A'),flame:toonMat('#FFB23F'),leaf:toonMat('#4FC062')};
const pwBox=(w,h,d,m,p)=>mk(new THREE.BoxGeometry(w,h,d),m,p,null,null,pwG);
pwBox(2.3,.22,1.5,PC.red,[0,.11,0]);pwBox(2.05,.1,1.3,PC.gold,[0,.27,0]);pwBox(1.8,.22,1.12,PC.redD,[0,.43,0]);pwBox(1.6,.08,1,PC.gold,[0,.58,0]);
// บุษบก: four pillars and a stepped roof of square tiers with a spire
const pwPav=new THREE.Group();pwPav.position.set(0,.62,-.08);pwG.add(pwPav);
for(const[x,z]of[[-.55,-.35],[.55,-.35],[-.55,.35],[.55,.35]])mk(new THREE.CylinderGeometry(.05,.06,1.15,10),PC.gold,[x,.58,z],null,null,pwPav);
[[.86,.22,PC.red],[.68,.2,PC.gold],[.5,.2,PC.red],[.32,.18,PC.gold]].forEach(([r,h,m],i)=>mk(flatGeo(new THREE.CylinderGeometry(r*.7,r,h,4)),m,[0,1.25+i*.2,0],[1,1,.72],[0,Math.PI/4,0],pwPav));
mk(new THREE.ConeGeometry(.08,.6,10),PC.gold,[0,2.3,0],null,null,pwPav);mk(sph(.06,10,8),PC.gold,[0,2.62,0],null,null,pwPav);
// พระประธาน ปางสมาธิ (seated, hands resting on the lap), all gold, on a lotus throne; spec: Shared/pray-booth-design/pray-booth-spec.md
// a dark back panel makes the gold figure readable; a pale gold aura disc (pwOrb) behind the body is where the light and the bow rings come from
mk(new THREE.BoxGeometry(1,1.08,.04),toonMat('#4A1420'),[0,.6,-.33],null,null,pwPav);
mk(new THREE.BoxGeometry(.62,.1,.46),PC.redD,[0,.05,-.06],null,null,pwPav);mk(new THREE.BoxGeometry(.66,.03,.5),PC.gold,[0,.115,-.06],null,null,pwPav);
const pwLotus=new THREE.Group();pwLotus.position.set(0,.13,-.08);pwPav.add(pwLotus);
const PB={skin:SM.gold,deep:toonMat('#E0A62A'),ink:M.ink};
mk(new THREE.CylinderGeometry(.27,.24,.06,24),PC.lotusD,[0,.03,0],null,null,pwLotus);
for(let i=0;i<12;i++){const a=i/12*TAU;mk(sph(.09,10,8),i%2?PC.lotus:PC.lotusD,[Math.cos(a)*.26,.06,Math.sin(a)*.26],[.75,.5,1.25],[.55,-a+Math.PI/2,0],pwLotus).rotation.order='YXZ'}
const pwOrb=mk(new THREE.CylinderGeometry(.3,.3,.02,40),toonMat('#FFE7A0'),[0,.6,-.16],null,[Math.PI/2,0,0],pwLotus);   // ประภามณฑล aura
mk(sph(1,24,14),PB.skin,[0,.18,0],[.34,.1,.24],null,pwLotus);                      // crossed legs / lap
mk(sph(1,24,18),PB.skin,[0,.41,-.01],[.17,.25,.13],null,pwLotus);mk(sph(1,18,12),PB.skin,[0,.55,-.01],[.2,.08,.12],null,pwLotus);   // body + shoulders
mk(new THREE.BoxGeometry(.05,.36,.02),PB.deep,[.07,.42,.135],null,[0,0,.5],pwLotus);    // สังฆาฏิ sash over the left shoulder
mk(new THREE.CylinderGeometry(.045,.05,.06,12),PB.skin,[0,.66,-.01],null,null,pwLotus);    // neck
const pwHead=new THREE.Group();pwHead.position.set(0,.77,0);pwLotus.add(pwHead);
mk(sph(.088,20,16),PB.skin,[0,0,0],[1,1.1,1],null,pwHead);
for(const s of[-1,1])mk(sph(.025,10,8),PB.skin,[s*.088,-.02,0],[.6,2.2,.9],null,pwHead);   // long ear lobes
for(const s of[-1,1])mk(new THREE.TorusGeometry(.019,.0045,6,12,Math.PI),PB.ink,[s*.033,.002,.083],null,[0,0,Math.PI],pwHead);   // downcast eyes
mk(new THREE.TorusGeometry(.009,.0028,6,10,Math.PI*.8),PB.ink,[0,-.046,.084],null,[0,0,Math.PI*1.1],pwHead);   // a faint, calm smile
mk(new THREE.SphereGeometry(.09,18,10,0,TAU,0,Math.PI/2),PB.deep,[0,.02,-.004],[1.02,1.02,1.02],null,pwHead);   // hair
mk(sph(.038,12,10),PB.deep,[0,.105,0],null,null,pwHead);mk(new THREE.ConeGeometry(.024,.1,10),PB.skin,[0,.18,0],null,null,pwHead);   // อุษณีษะ + flame
for(const s of[-1,1])mk(sph(1,12,10),PB.skin,[s*.17,.38,.01],[.06,.17,.075],[0,0,s*.22],pwLotus);   // arms down the sides
mk(sph(1,12,10),PB.skin,[0,.255,.2],[.1,.03,.06],null,pwLotus);mk(sph(1,12,10),PB.skin,[0,.28,.205],[.09,.025,.055],null,pwLotus);   // hands on the lap, right over left
const pwHalo=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.4),tipGlow.material.clone());pwHalo.layers.set(1);pwHalo.material.opacity=.35;scene.add(pwHalo);
// โต๊ะหมู่บูชา in front, all lower than the Buddha: incense urn on the lowest centre table, candles on the next pair, lotus vases on the outer pair
const pwAlt=new THREE.Group();pwAlt.position.set(0,.62,.4);pwG.add(pwAlt);
const pwTable=(x,z,w,h,d)=>{mk(new THREE.BoxGeometry(w,.035,d),PC.gold,[x,h-.017,z],null,null,pwAlt);mk(new THREE.BoxGeometry(w*.92,h-.035,d*.9),PC.red,[x,(h-.035)/2,z],null,null,pwAlt);return h};
const hC=pwTable(0,.04,.34,.05,.24),hK=pwTable(.36,-.02,.2,.12,.2),hV=pwTable(.62,-.08,.2,.2,.2);pwTable(-.36,-.02,.2,.12,.2);pwTable(-.62,-.08,.2,.2,.2);
mk(new THREE.CylinderGeometry(.12,.09,.11,16),PC.gold,[0,hC+.055,.04],null,null,pwAlt);
const pwSticks=[-.05,0,.05].map(dx=>{mk(new THREE.CylinderGeometry(.011,.011,.2,6),PC.stick,[dx,hC+.2,.04],null,[0,0,dx*1.6],pwAlt);return mk(sph(.024,8,6),PC.tip,[dx-dx*.17,hC+.3,.04],null,null,pwAlt)});
const pwFlames=[-1,1].map(s=>{mk(new THREE.CylinderGeometry(.05,.06,.03,12),PC.gold,[s*.36,hK+.015,-.02],null,null,pwAlt);mk(new THREE.CylinderGeometry(.035,.035,.2,12),PC.wax,[s*.36,hK+.13,-.02],null,null,pwAlt);const f=mk(new THREE.ConeGeometry(.026,.08,8),PC.flame,[s*.36,hK+.28,-.02],null,null,pwAlt);f.visible=false;return f});
for(const s of[-1,1]){mk(new THREE.CylinderGeometry(.045,.065,.13,12),PC.gold,[s*.62,hV+.065,-.08],null,null,pwAlt);mk(sph(.065,10,8),PC.lotus,[s*.62,hV+.2,-.08],[1,1.35,1],null,pwAlt);mk(sph(.05,8,6),PC.leaf,[s*.62+s*.06,hV+.15,-.05],[1.2,.5,.8],null,pwAlt)}
const pwGlow=new THREE.Mesh(new THREE.PlaneGeometry(1.9,1.9),tipGlow.material.clone());pwGlow.layers.set(1);pwGlow.material.opacity=0;scene.add(pwGlow);
{const sh=new THREE.Mesh(new THREE.PlaneGeometry(3.6,2.6),shadow.material);sh.rotation.x=-Math.PI/2;sh.position.set(0,.01,0);sh.layers.set(1);pwG.add(sh)}
// ไหว้พระ: a small pink lotus on the bee's head
MPOSE.wai=[[-1.75,.62],[-1.75,.62]];   // hands pressed together, raised to the forehead (pose used only by this booth)
const pwMas=beeMascot(pwG,[1.2,0,.7],-.55,.62,1,h=>{for(let i=0;i<6;i++){const a=i/6*TAU;mk(sph(.07,10,8),PC.lotus,[Math.cos(a)*.08,.36,Math.sin(a)*.08],[.7,1.3,.7],[Math.sin(a)*.5,0,-Math.cos(a)*.5],h)}mk(sph(.05,8,6),PC.wax,[0,.42,0],null,null,h)});

/* ================= ไหว้พระขอพร ================= */
const PW_STEPS=6;let pwRes=null,pwTopic=null,pwStep=0,pwBusy=false,pwSmoke=0;
$('#wish').innerHTML=PW_TOPICS.map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('');
$('#wish').addEventListener('pointerdown',e=>e.stopPropagation());
$('#wish').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||S!=='wIdle')return;e.stopPropagation();pwTopic=b.dataset.k;
  $('#wish').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));SFX.init();SFX.pop();say(`ขอพรเรื่อง${b.textContent} แตะเพื่อจุดธูปได้เลย`)});
const pwAt=()=>toward(pwOrb);
function pwReset(){S='wIdle';pwStep=0;pwBusy=false;pwRes=null;pwTopic=null;pwSmoke=0;pwGlow.material.opacity=0;pwHalo.material.opacity=.35;
  pwSticks.forEach(t=>t.material=PC.tip);pwFlames.forEach(f=>f.visible=false);pwMas.root.rotation.order='YXZ';pwMas.root.rotation.set(0,-.55,0);pwMas.bob.position.y=0;pwOrb.scale.set(1,1,1);
  $('#wish').querySelectorAll('button').forEach(x=>x.classList.remove('on'));$('#wish').style.display='flex';
  setCSS({main:'#FFC93C',light:'#FFF2A8',bg1:'#2A0E14',bg2:'#7A2232'});rimU.value.set('#FFE7A0');hemi.color.set('#FFFFFF');
  gsap.set('#titleWrap',{autoAlpha:1,y:0});smash('MAKE A WISH','ไหว้พระขอพร');ctrlFor('เลือกเรื่องที่อยากขอพร แล้วแตะเพื่อจุดธูป',PW_STEPS,0);
  masIdle(pwMas,'เลือกเรื่องที่อยากขอพร แล้วแตะเพื่อจุดธูปนะ',PW_LINES);
  const breathe=()=>{loop(gsap.to(pwHalo.material,{opacity:.55,duration:1.6,yoyo:true,repeat:1,ease:'sine.inOut'}));loop(gsap.delayedCall(3.3,breathe))};breathe()}
function pwTap(){if((S!=='wIdle'&&S!=='wRite')||pwBusy)return;
  if(S==='wIdle'){stopLoops();S='wRite';$('#wish').style.display='none';const k=pwTopic||'any',list=PW_BLESS[k];
    pwRes={topic:k,label:k==='any'?'ทั่วไป':PW_TOPICS.find(t=>t[0]===k)[1],bless:list[irnd(0,list.length-1)],merit:PW_MERIT[irnd(0,PW_MERIT.length-1)]};
    pwMas.eyesSet('closed');pwMas.mouth('smile');pwMas.pose('focus',.4);gsap.to(pwMas.root.rotation,{y:-1.35,duration:.6,ease:'power2.inOut'})}   // turn to face the Buddha
  pwBusy=true;pwStep++;const s=pwAt();
  if(pwStep<=3){   // light one incense stick (and the candles with the first one)
    const t=pwSticks[pwStep-1];t.material=PC.flame;if(pwStep===1)pwFlames.forEach(f=>{f.visible=true;f.scale.set(.1,.1,.1);gsap.to(f.scale,{x:1,y:1,z:1,duration:.4,ease:'back.out(2)'})});
    pwSmoke++;SFX.tone(660+pwStep*60,.25,'triangle',.12);const ts=toward(t);for(let j=0;j<8*PK;j++)add({t:'spark',x:ts.x,y:ts.y,vx:rnd(-50,50),vy:rnd(-80,-20),drag:.92,max:rnd(.3,.6),size:rnd(1.6,2.6),col:'#FFB23F'});
    ctrlFor(pwStep<3?`จุดธูปดอกที่ ${pwStep+1}`:'พนมมือ แล้วแตะเพื่อกราบ',PW_STEPS,pwStep);gsap.delayedCall(.35,()=>{pwBusy=false})}
  else pwBow(pwStep-3)}
// one bow (กราบ): hands to the forehead, a deep bow toward the Buddha; at the bottom a bell rings and golden light flows from the bee to the Buddha,
// whose aura answers with a pulse that grows with each bow
function pwBow(n){if(n<3)ctrlFor(`กราบครั้งที่ ${n+1}`,PW_STEPS,pwStep);else ctrlFor('ตั้งจิตอธิษฐาน...',PW_STEPS,pwStep);
  gsap.timeline({onComplete(){pwMas.pose('focus',.3);pwBusy=false;if(pwStep>=PW_STEPS)pwCharge()}})
    .add(()=>pwMas.pose('wai',.22),0)
    .to(pwMas.root.rotation,{x:1.05,duration:.38,ease:'power2.inOut'},.18).to(pwMas.bob.position,{y:-.07,duration:.38,ease:'power2.inOut'},.18)
    .add(()=>pwBowFx(n),.52)
    .to(pwMas.root.rotation,{x:0,duration:.42,ease:'back.out(1.5)'},.85).to(pwMas.bob.position,{y:0,duration:.42,ease:'back.out(1.5)'},.85)}
function pwBowFx(n){const b=toward(pwMas.head),o=pwAt();SFX.tone(392,1.6,'sine',.18);SFX.tone(784,1.2,'sine',.06,0,.02);SFX.tone(1176,.9,'sine',.03,0,.04);
  wave(b.x,b.y,'#FFE7A0',0,180,.5,10);
  for(let j=0;j<(10+n*6)*PK;j++){const a=rnd(-Math.PI,0);add({t:'inhale',x:b.x+Math.cos(a)*rnd(6,26),y:b.y+Math.sin(a)*rnd(6,26),vx:Math.cos(a)*rnd(60,160),vy:Math.sin(a)*rnd(60,160)-60,tx:o.x+rnd(-8,8),ty:o.y+rnd(-8,8),max:2.5,size:rnd(2,3.4),col:j%3?'#FFE7A0':'#FFC93C'})}
  gsap.delayedCall(.45,()=>{const o2=pwAt();wave(o2.x,o2.y,'#FFE7A0',0,300+n*90,.65,20);if(n===2)wave(o2.x,o2.y,'#fff',.12,420,.7,24);
    gsap.fromTo(pwOrb.scale,{x:1.12+n*.06,y:1.12+n*.06,z:1.12+n*.06},{x:1,y:1,z:1,duration:.7,ease:'elastic.out(1.1,.45)'});gsap.fromTo(pwHalo.material,{opacity:.75+n*.1},{opacity:.42+n*.06,duration:.8});
    for(let j=0;j<(6+n*4)*PK;j++){const a=rnd(0,TAU),r=rnd(30,70);add({t:'star',x:o2.x+Math.cos(a)*r,y:o2.y+Math.sin(a)*r,vx:Math.cos(a)*30,vy:Math.sin(a)*30-20,drag:.96,max:rnd(.6,1),size:rnd(5,9),col:'#FFE7A0'})}})}
function pwCharge(){S='wCharge';stopLoops();masFocus(pwMas);gsap.to(pwMas.root.rotation,{y:-.55,duration:.5,ease:'power2.inOut'});pwMas.pose('focus',.3);SFX.rise(CFG.chargeTime);inhaleOn=true;$('#sprompt').textContent='ตั้งจิตอธิษฐาน...';
  gsap.timeline({onComplete:pwBurst}).to(pwHalo.material,{opacity:1,duration:CFG.chargeTime},0).to(pwOrb.scale,{x:1.25,y:1.25,z:1.25,duration:CFG.chargeTime,ease:'power2.in'},0).to(pwGlow.material,{opacity:.8,duration:CFG.chargeTime},0)}
function pwBurst(){S='wBurst';inhaleOn=false;masWow(pwMas);gsap.to(pwOrb.scale,{x:1,y:1,z:1,duration:.6,ease:'elastic.out(1.2,.4)'});
  const s=pwAt();burstFx(s,PW_TV);gsap.to('#sctrl',{autoAlpha:0,duration:.25});gsap.to(pwGlow.material,{opacity:0,duration:.8,delay:.4});
  for(let j=0;j<40*PK;j++)add({t:'ribbon',x:s.x+rnd(-cssW*.35,cssW*.35),y:s.y-rnd(120,320),vx:rnd(-20,20),vy:rnd(40,110),g:30,drag:.99,max:rnd(2.2,3.4),size:rnd(5,8),col:j%3?'#FF9EC0':'#FFE7A0',rot:rnd(0,TAU),vr:rnd(-2,2),fl:rnd(3,6)});
  smash('BLESSING','พรเรื่อง'+pwRes.label);SFX.pop();
  gsap.delayedCall(1.3,()=>curtainOver(proot));gsap.delayedCall(1.7,()=>genericSlip(drawWishSlip(pwRes),PW_TV,'BLESSING','พรเรื่อง'+pwRes.label,pwRead))}
function drawWishSlip(r){const T=LUCK[PW_TV],{c,W,H}=slipBase(T,'ใบพรจากการไหว้พระ','#C8283E');
  g.save();g.translate(W/2,190);for(let i=0;i<10;i++){g.save();g.rotate(i/10*TAU);toon(E(0,-40,16,34),i%2?['#FF9EC0','#E86A96','#FFD6E6']:['#FFB8D2','#E86A96','#FFE6F0'],{lw:4,ox:-2,oy:-2});g.restore()}
  toon(C(0,0,30),['#FFD23F','#D99A0E','#FFF6C2'],{lw:5,ox:-3,oy:-4,hl:[-10,-10,9,6,-.5]});g.restore();
  ribbon(292,{main:'#FFC93C',th:'ขอพรเรื่อง'+r.label},W);g.font='600 25px Mitr,sans-serif';g.fillStyle='#7A1E2E';const ls=wrapText(r.bless,W-96);ls.forEach((l,i)=>g.fillText(l,W/2,410+i*40-(ls.length-1)*20));
  line([[90,488],[W-90,488]],2,'#C8283E');g.font='500 17px Mitr,sans-serif';g.fillStyle='#8E1A2C';g.fillText('บุญที่แนะนำ · '+r.merit,W/2,520);
  g.font='500 14px Mitr,sans-serif';g.fillStyle='#5A4A70';g.fillText('พรนี้สุ่มขึ้นเพื่อกำลังใจและความบันเทิง',W/2,H-76);g.font='500 15px Mitr,sans-serif';g.fillStyle='#8E1A2C';g.fillText('BUZZ TAROT · เพื่อความบันเทิง',W/2,H-50);return c}
function pwRead(){
  genericPanel({state:'wRead',tier:PW_TV,luckLabel:'พร',ava:'tarot',en:'BLESSING',th:'พรเรื่อง'+pwRes.label,chips:[['ขอพรเรื่อง'+pwRes.label,null],['จุดธูป 3 ดอก',null],['กราบ 3 ครั้ง',null]],
    kw:pwRes.bless,meanH:'ทำบุญเสริมพร',lines:[['บุญที่แนะนำ',pwRes.merit],['เคล็ดลับ','พรจะสมหวังเมื่อเราลงมือทำด้วย']],adv:'พรนี้สุ่มขึ้นเพื่อกำลังใจและความบันเทิง ขอให้เป็นวันที่ดีนะ',again:'ขอพรอีกครั้ง'});
  $('#luck b').textContent='พรจากการไหว้พระ';$('#luck span').textContent='ขอพรเรื่อง'+pwRes.label;$('#luck .lk').style.display='none';$('#panel').classList.remove('major')}

/* ================= booth hooks ================= */
MAS.pray=pwMas;
BOOTH.pray={readStates:['wRead'],layout(b){proot.position.y=b-1.2},
  start(){popIn(proot);pwReset()},tap(){pwTap()},
  again(){if(S==='wRead')genericAgain(proot,pwReset)},
  hide(){proot.visible=false;pwHalo.material.opacity=0;pwGlow.material.opacity=0;$('#wish').style.display='none'},leave(){$('#wish').style.display='none';pwMas.root.rotation.set(0,-.55,0);pwMas.bob.position.y=0},stop(){gsap.killTweensOf(pwHalo.material)},
  inhale:pwAt,
  frame(dt){pwOrb.getWorldPosition(_tp);pwHalo.position.set(_tp.x,_tp.y,_tp.z-.55);pwHalo.visible=proot.visible;pwGlow.position.set(_tp.x,_tp.y,_tp.z+.8);
    pwFlames.forEach((f,i)=>{if(f.visible)f.scale.y=1+Math.sin(performance.now()/90+i*2)*.12});
    if(proot.visible&&pwSmoke&&Math.random()<.25*pwSmoke*PK){const t=pwSticks[irnd(0,pwSmoke-1)],s=toward(t);add({t:'dust',x:s.x,y:s.y-4,vy:-rnd(20,40),drag:1,max:rnd(1.8,2.8),size:rnd(2,3.5),col:'#E8E0F0'})}}};
BOOTH.pray.layout(L.base);

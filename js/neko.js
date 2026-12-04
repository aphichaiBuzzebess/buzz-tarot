/* Buzz Tarot · neko.js — booth, loaded on first entry by loadBooth() */
if(typeof BUILD==='undefined'||BUILD!=='b690c6cf72'){window.__stale=1;throw new Error('booth file is from a newer deploy; reloading')}
/* ===== กวักเรียกโชค: choose the lucky cat or นางกวัก, pick a colour (cat) or a topic (นางกวัก), tap fast so the figure beckons and coins pile up,
   then the luck tier. Cat colour meanings are told as folk belief; left/right paw meanings are not used (sources disagree).
   นางกวัก is shown gently and respectfully (calm face, no squash or jokes, no origin story stated as fact). Results are random, for fun ===== */
const NK_COL=[
 {k:'white',th:'ขาว',call:'โชคดีรอบด้าน',hex:'#FFF4DA'},
 {k:'gold',th:'ทอง',call:'เงินทอง',hex:'#FFD23F'},
 {k:'red',th:'แดง',call:'สุขภาพ',hex:'#E0505F'},
 {k:'pink',th:'ชมพู',call:'ความรัก',hex:'#FFB8D2'},
 {k:'black',th:'ดำ',call:'ปัดเป่าสิ่งไม่ดี',hex:'#2A2540'}];
const NK_MSG=['โชคกำลังเดินทางมาช้า ๆ กวักไปเรื่อย ๆ อย่าเพิ่งท้อนะ','โชคเล็ก ๆ กำลังเข้ามา เปิดประตูรอไว้เลย','แมวกวักเรียกโชคมาได้แล้ว มีเรื่องดี ๆ เข้ามาหา','โชคไหลมาเทมา จังหวะดีแบบนี้อย่าปล่อยให้หลุดมือ','แมวกวักเรียกโชคเต็มแรง! ดวงเปิดรับทุกเรื่องดี ๆ'];
const NK_TIPS={white:['ยิ้มให้คนรอบตัวบ่อย ๆ โชคดีชอบคนอารมณ์ดี','ลองทำสิ่งใหม่สักอย่างวันนี้','จัดบ้านให้โล่ง ใจจะโล่งตาม'],
 gold:['แบ่งเงินออมก่อนใช้ทุกครั้ง','ทบทวนรายจ่ายรายเดือนสักรอบ','ลองหารายได้เสริมจากสิ่งที่ถนัด'],
 red:['นอนให้พอ ดื่มน้ำให้มาก','ออกไปเดินรับแดดเช้าสักหน่อย','กินผักผลไม้เพิ่มอีกนิด'],
 pink:['ทักทายคนที่คิดถึงสักข้อความ','ชมคนข้าง ๆ จากใจสักครั้ง','รักตัวเองก่อน แล้วความรักดี ๆ จะตามมา'],
 black:['ห่างจากเรื่องที่ทำให้ไม่สบายใจสักพัก','จัดโต๊ะให้โล่ง ใจจะโล่งตาม','พักจากหน้าจอ แล้วหายใจลึก ๆ']};
// นางกวัก: a topic instead of a colour (Designer spec 3.2)
const NW_TOP=[
 {k:'trade',th:'ค้าขาย',hex:'#FFC93C',wish:'ขอให้ลูกค้าเดินเข้ามาเรื่อย ๆ ค้าขายคล่อง'},
 {k:'money',th:'เงินทอง',hex:'#D98A0E',wish:'ขอให้เงินทองไหลเข้ามาอย่างมั่นคง'},
 {k:'kind',th:'เมตตามหานิยม',hex:'#FF9EC0',wish:'ขอให้คนรอบข้างเอ็นดูและเปิดใจ'},
 {k:'any',th:'ทั่วไป',hex:'#FFF4DA',wish:'ขอให้เรื่องดี ๆ เข้ามาหาเอง'}];
const NW_MSG=['โชคค่อย ๆ เดินทางมา ใจเย็น ๆ แล้วเรื่องดีจะตามมา','มีสัญญาณดีเล็ก ๆ เข้ามา เปิดใจรับไว้','นางกวักเรียกโชคมาให้แล้ว มีเรื่องดี ๆ เข้ามาหา','โชคไหลมาเทมา จังหวะดีแบบนี้อย่าปล่อยให้หลุดมือ','นางกวักเรียกโชคเต็มที่! เรื่องดี ๆ หลั่งไหลเข้ามา'];
const NW_TIPS={trade:['ทักทายลูกค้าด้วยรอยยิ้มทุกคน','จัดหน้าร้านให้สะอาด สว่าง น่าเดินเข้า','ขอบคุณลูกค้าประจำสักครั้ง'],
 money:['แบ่งเงินออมก่อนใช้ทุกครั้ง','จดรายรับรายจ่ายสักสัปดาห์','ทบทวนค่าใช้จ่ายที่ไม่จำเป็น'],
 kind:['พูดดีกับคนรอบตัว แล้วเขาจะเอ็นดู','ช่วยเหลือคนอื่นเล็ก ๆ น้อย ๆ ทุกวัน','ยิ้มให้บ่อย ๆ เสน่ห์อยู่ที่ความอ่อนโยน'],
 any:['เริ่มวันด้วยเรื่องดี ๆ สักเรื่อง','จัดที่ทำงานให้โล่ง ใจจะโล่งตาม','ขอบคุณสิ่งดี ๆ ที่มีอยู่แล้ว']};
const NK_LINES=['เลือกแมวหรือนางกวักก่อนนะ','แตะรัว ๆ ให้กวักเลย','กวักเร็ว ๆ โชคมาไว','สลับไปลองอีกตัวก็ได้นะ'];
const NK_TAPS=12,NK_PIPS=6;   // taps to fill the meter, pips shown (two taps per pip, one coin drops per pip)

// ---- scene: wooden stand, red cushion with gold tassels, the figure, coins that pile up in front ----
const nkroot=new THREE.Group();nkroot.visible=false;scene.add(nkroot);const nkG=new THREE.Group();nkG.scale.setScalar(1.15);nkroot.add(nkG);
const NM={wood:toonMat('#B07840'),woodD:toonMat('#8A5A2E'),red:toonMat('#D7263D'),gold:SM.gold,goldD:toonMat('#D98A0E'),cream:toonMat('#FFF8EE'),pink:toonMat('#FF9EC2'),orange:toonMat('#E8822A'),patch:toonMat('#2A2540'),white:toonMat('#FFFFFF'),nose:toonMat('#E0507A')};
const nkBody=toonMat('#FFF4DA'),nkFeat=toonMat('#2B1A40'),nkCol=toonMat('#C8283E');   // recoloured by the colour choice
// a limb: cylinder from a to b with a round joint at b
function nkLimb(a,b,r,mat,parent){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),12),mat);
  m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());parent.add(m);mk(sph(r,12,10),mat,b,null,null,parent);return m}
mk(chamferBox(2.5,.2,1.5,.08),NM.wood,[0,.1,0],null,null,nkG);mk(chamferBox(2.3,.06,1.3,.03),NM.woodD,[0,.23,0],null,null,nkG);
mk(chamferBox(1.5,.16,1.1,.1),NM.red,[0,.34,.05],null,null,nkG);
for(const[x,z]of[[-.72,-.5],[.72,-.5],[-.72,.6],[.72,.6]]){mk(sph(.06,10,8),NM.gold,[x,.36,z],null,null,nkG);mk(new THREE.ConeGeometry(.04,.14,8),NM.gold,[x,.27,z],null,[Math.PI,0,0],nkG)}

/* --- the lucky cat (after the Designer's reference art): big round head, calico patches painted on the surface, ω mouth, curled paw --- */
// head and body skins are canvas textures (sphere UVs), so the calico patches follow the surface instead of sticking out
const NKT={head:document.createElement('canvas'),body:document.createElement('canvas')};for(const c of Object.values(NKT)){c.width=512;c.height=256}
const nkHeadM=toonMat('#FFFFFF'),nkTrunkM=toonMat('#FFFFFF');nkHeadM.map=texOf(NKT.head);nkTrunkM.map=texOf(NKT.body);
// u=.25 is the front centre (canvas x 128), viewer's left is x<128, the top of the sphere is y=0
function nkSkin(hex,cal){for(const[k,c]of Object.entries(NKT)){const x=c.getContext('2d');x.fillStyle=hex;x.fillRect(0,0,512,256);
    if(!cal)continue;const blob=(col,cx,cy,rx,ry,r)=>{x.fillStyle=col;for(const o of[-512,0,512]){x.beginPath();x.ellipse(cx+o,cy,rx,ry,r,0,TAU);x.fill()}};
    if(k==='head'){blob('#E8822A',50,48,64,56,.25);blob('#2A2540',208,46,58,52,-.25)}else{blob('#E8822A',40,118,30,38,0);blob('#2A2540',226,168,24,30,0)}}
  nkHeadM.map.needsUpdate=true;nkTrunkM.map.needsUpdate=true}
const nkCat=new THREE.Group();nkCat.position.set(0,.42,.05);nkG.add(nkCat);const nkSq=new THREE.Group();nkCat.add(nkSq);
mk(sph(1,36,26),nkTrunkM,[0,.46,0],[.6,.5,.5],null,nkSq);mk(sph(1,24,18),NM.cream,[0,.42,.24],[.38,.34,.28],null,nkSq);
for(const sd of[-1,1]){mk(sph(1,14,10),nkBody,[sd*.24,.05,.38],[.16,.09,.14],null,nkSq);for(const t of[-.04,.04])mk(new THREE.BoxGeometry(.012,.06,.012),nkFeat,[sd*.24+t,.07,.515],null,[.3,0,0],nkSq)}   // feet with toe lines
mk(new THREE.TorusGeometry(.2,.06,8,16,Math.PI*1.2),nkBody,[.44,.34,-.34],null,[0,-.7,-.3],nkSq);
mk(sph(1,40,28),nkHeadM,[0,1.22,.02],[.7,.57,.54],null,nkSq);
const nkEarM=[toonMat('#E8822A'),toonMat('#2A2540')];
for(const sd of[-1,1]){mk(new THREE.ConeGeometry(.19,.32,12),nkEarM[sd<0?0:1],[sd*.42,1.68,0],null,[0,0,-sd*.45],nkSq);mk(new THREE.ConeGeometry(.1,.18,12),NM.pink,[sd*.41,1.66,.09],null,[0,0,-sd*.45],nkSq)}
// face: big closed happy eyes, dark nose, ω mouth, round blush
for(const sd of[-1,1]){mk(new THREE.TorusGeometry(.1,.028,6,14,Math.PI),nkFeat,[sd*.24,1.25,.5],null,null,nkSq);
  mk(new THREE.TorusGeometry(.05,.016,6,10,Math.PI),nkFeat,[sd*.05,1.06,.52],null,[0,0,Math.PI],nkSq);mk(sph(1,12,8),NM.pink,[sd*.4,1.12,.43],[.1,.06,.03],null,nkSq)}
const nkNose=toonMat('#2A2540');mk(sph(1,10,8),nkNose,[0,1.13,.53],[.06,.04,.03],null,nkSq);
mk(new THREE.TorusGeometry(.42,.05,8,32),nkCol,[0,.76,0],[1.2,1.02,1],[Math.PI/2,0,0],nkSq);mk(sph(.095,14,10),NM.gold,[0,.68,.48],null,null,nkSq);mk(new THREE.BoxGeometry(.012,.05,.01),M.ink,[0,.64,.57],null,null,nkSq);
// the koban: gold oval with a darker rim and three engraved lines, held low in front of the belly
const nkKob=new THREE.Group();nkKob.position.set(.13,.44,.5);nkKob.rotation.z=-.12;nkSq.add(nkKob);
mk(new THREE.CylinderGeometry(1,1,.05,28),NM.gold,null,[.17,1,.25],[Math.PI/2,0,0],nkKob);mk(new THREE.TorusGeometry(.92,.1,6,28),NM.goldD,[0,0,.028],[.17,.25,.25],null,nkKob);
for(const dy of[-.08,0,.08])mk(new THREE.BoxGeometry(.13,.014,.01),NM.goldD,[0,dy,.03],null,null,nkKob);
// the other arm runs down the body side to a paw gripping the koban's edge
mk(sph(1,18,14),nkBody,[.33,.5,.3],[.15,.25,.16],[0,0,-.35],nkSq);   // a chubby arm hugging the body side, mostly sunk into it like a real maneki-neko
mk(sph(1,14,10),nkBody,[.27,.38,.5],[.13,.11,.11],null,nkSq);for(const t of[-.04,0,.04])mk(new THREE.BoxGeometry(.012,.045,.012),nkFeat,[.27+t,.34,.6],null,[.35,0,0],nkSq);   // paw over the koban edge
// the beckoning arm in two pieces: shoulder pivot, elbow, curled paw with toe lines that bends forward at the wrist
const nkArm=new THREE.Group();nkArm.position.set(-.5,.8,.26);nkArm.rotation.set(.15,0,.55);nkSq.add(nkArm);
mk(sph(.125,14,10),nkBody,null,null,null,nkArm);   // round shoulder so the arm doesn't end in a flat cut
mk(new THREE.CylinderGeometry(.11,.12,.28,12),nkBody,[0,.14,0],null,null,nkArm);
const nkElb=new THREE.Group();nkElb.position.set(0,.27,0);nkElb.rotation.z=-.2;nkArm.add(nkElb);mk(sph(.11,12,10),nkBody,null,null,null,nkElb);
mk(new THREE.CylinderGeometry(.1,.11,.26,12),nkBody,[0,.13,0],null,null,nkElb);
const nkPaw=new THREE.Group();nkPaw.position.set(0,.28,0);nkElb.add(nkPaw);mk(sph(.15,18,14),nkBody,null,null,null,nkPaw);
for(const dx of[-.05,0,.05])mk(new THREE.BoxGeometry(.014,.07,.014),nkFeat,[dx,.06,.135],null,[.45,0,0],nkPaw);

/* --- นางกวัก --- */
const NWM={skin:toonMat('#E8AE80'),hair:toonMat('#4A3226'),red:toonMat('#B23A48'),green:toonMat('#4F8A50'),gold:SM.gold,cream:toonMat('#FFF4DA'),blush:toonMat('#FF9EB0'),rope:toonMat('#8E1A2C')};
const nwFig=new THREE.Group();nwFig.position.set(0,.42,.05);nwFig.scale.setScalar(1.08);nwFig.visible=false;nkG.add(nwFig);
// seated พับเพียบ: wide green skirt with small gold dots, feet tucked to one side
mk(sph(1,36,24),NWM.green,[0,.26,0],[.62,.3,.5],null,nwFig);
for(const[x,y]of[[-.4,.3],[-.16,.36],[.4,.28],[-.26,.15],[.02,.13],[.28,.13]]){const z=.5*Math.sqrt(Math.max(0,1-(x/.62)**2-((y-.24)/.28)**2));if(z>.05)mk(sph(.025,8,6),NWM.gold,[x,y,z],null,null,nwFig)}
mk(sph(1,14,10),NWM.skin,[.52,.08,-.2],[.15,.07,.1],null,nwFig);
// torso, red sabai over her left shoulder (viewer's right), neck, gold collar with a pendant
mk(sph(1,32,22),NWM.cream,[0,.66,0],[.36,.36,.3],null,nwFig);
{const sb=new THREE.Group();sb.position.set(0,.66,0);sb.rotation.z=.72;nwFig.add(sb);mk(new THREE.TorusGeometry(.35,.065,8,40),NWM.red,null,[1.04,.9,1.6],[Math.PI/2,0,0],sb)}   // the sash wraps the torso diagonally
mk(new THREE.CylinderGeometry(.08,.09,.16,12),NWM.skin,[0,1.0,0],null,null,nwFig);
// short sleeves, gold belt, the sabai's end hanging at her left side
for(const sd of[-1,1])mk(sph(.115,14,10),NWM.cream,[sd*.31,.84,.04],null,null,nwFig);
mk(new THREE.TorusGeometry(.33,.035,8,32),NWM.gold,[0,.52,0],[1,.86,1],[Math.PI/2,0,0],nwFig);mk(sph(.05,10,8),NWM.gold,[0,.52,.29],[1,.8,.6],null,nwFig);
mk(chamferBox(.14,.5,.04,.02),NWM.red,[.4,.6,-.1],null,[0,0,.18],nwFig);
mk(new THREE.TorusGeometry(.2,.035,8,28),NWM.gold,[0,.94,.03],[1,1.15,1],[Math.PI/2-.35,0,0],nwFig);mk(sph(.045,10,8),NWM.gold,[0,.86,.25],null,null,nwFig);
// head: calm face with lowered eyes, hair cap, bun with a white flower
const nwHead=new THREE.Group();nwHead.position.set(0,1.32,0);nwFig.add(nwHead);mk(sph(.32,32,24),NWM.skin,null,null,null,nwHead);
mk(new THREE.SphereGeometry(.335,32,20,0,TAU,0,1.72),NWM.hair,null,null,[-.5,0,0],nwHead);mk(sph(.3,24,18),NWM.hair,[0,-.05,-.1],[1.02,1,.9],null,nwHead);
mk(sph(.14,18,14),NWM.hair,[0,.36,-.12],null,null,nwHead);mk(new THREE.TorusGeometry(.115,.022,6,20),NWM.gold,[0,.27,-.1],null,[Math.PI/2-.35,0,0],nwHead);
for(const sd of[-1,1]){mk(sph(.06,10,8),NWM.skin,[sd*.31,-.03,0],[.7,1,1],null,nwHead);mk(new THREE.TorusGeometry(.05,.01,6,10,Math.PI),M.ink,[sd*.11,.1,.3],null,null,nwHead)}   // ears and brows
for(let i=0;i<5;i++){const a=i/5*TAU;mk(sph(.045,10,8),NWM.cream,[.17+Math.cos(a)*.06,.33+Math.sin(a)*.06,0],null,null,nwHead)}mk(sph(.035,8,6),NWM.gold,[.17,.33,.03],null,null,nwHead);
for(const sd of[-1,1]){mk(new THREE.TorusGeometry(.05,.015,6,12,Math.PI),M.ink,[sd*.11,0,.3],null,[0,0,Math.PI],nwHead);mk(sph(1,10,8),NWM.blush,[sd*.19,-.07,.25],[.06,.035,.02],null,nwHead)}
mk(new THREE.TorusGeometry(.035,.012,6,10,Math.PI),M.ink,[0,-.11,.3],null,[0,0,Math.PI],nwHead);
// right hand (viewer's left) beckons at shoulder height: upper arm, elbow pivot, forearm with a gold bangle, hand bends at the wrist
nkLimb([-.3,.86,.04],[-.46,.62,.14],.07,NWM.skin,nwFig);
const nwElb=new THREE.Group();nwElb.position.set(-.46,.62,.14);nwFig.add(nwElb);nkLimb([0,0,0],[-.04,.4,.06],.06,NWM.skin,nwElb);
mk(new THREE.TorusGeometry(.065,.018,6,16),NWM.gold,[-.035,.33,.05],null,[Math.PI/2,0,0],nwElb);
const nwHand=new THREE.Group();nwHand.position.set(-.04,.42,.06);nwElb.add(nwHand);const nwHandIn=new THREE.Group();nwHandIn.rotation.y=-1.05;nwHand.add(nwHandIn);   // fingers point outward, the wrist hinge flaps them down
mk(sph(1,14,10),NWM.skin,[0,.03,.05],[.085,.05,.095],null,nwHandIn);for(let i=0;i<4;i++)mk(sph(1,8,6),NWM.skin,[(i-1.5)*.036,.0,.15],[.021,.021,.05],[.7,0,0],nwHandIn);
// left hand rests on the lap holding a gold money bag tied with a red cord
nkLimb([.3,.86,.04],[.42,.6,.14],.07,NWM.skin,nwFig);nkLimb([.42,.6,.14],[.28,.5,.42],.06,NWM.skin,nwFig);
{const bg=mk(new THREE.TorusGeometry(.065,.018,6,16),NWM.gold,[.32,.53,.34],null,null,nwFig);bg.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(-.14,-.1,.28).normalize())}   // left bangle
const nwBag=new THREE.Group();nwBag.position.set(.17,.48,.42);nwFig.add(nwBag);mk(sph(.12,18,14),NWM.gold,null,[1,1.05,.9],null,nwBag);mk(sph(.05,12,10),NWM.gold,[0,.13,0],null,null,nwBag);mk(sph(1,12,8),NWM.gold,[0,.17,0],[.09,.045,.09],null,nwBag);   // flared top
mk(new THREE.TorusGeometry(.055,.016,6,16),NWM.rope,[0,.1,0],null,[Math.PI/2,0,0],nwBag);mk(sph(.08,12,10),NWM.skin,[.1,.02,.06],null,null,nwBag);

// coins that drop onto the stand, one per pip
const NK_SPOT=[[-.95,.29,.45],[.95,.29,.45],[-.66,.29,.62],[.66,.29,.62],[-.95,.34,.45],[.95,.34,.45]];
const nkCoins=NK_SPOT.map(()=>{const c=new THREE.Group();c.visible=false;nkG.add(c);mk(new THREE.CylinderGeometry(1,1,.05,24),NM.gold,null,[.15,1,.22],null,c);mk(new THREE.CylinderGeometry(1,1,.02,20),NM.goldD,[0,.03,0],[.1,1,.15],null,c);return c});
const nkGlow=new THREE.Mesh(new THREE.PlaneGeometry(.9,.9),tipGlow.material.clone());nkGlow.layers.set(1);nkGlow.material.opacity=0;scene.add(nkGlow);
const nkHalo=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.6),tipGlow.material.clone());nkHalo.layers.set(1);nkHalo.material.opacity=0;scene.add(nkHalo);
{const sh=new THREE.Mesh(new THREE.PlaneGeometry(3.6,2.6),shadow.material);sh.rotation.x=-Math.PI/2;sh.position.set(0,.01,0);sh.layers.set(1);nkG.add(sh)}
// the bee wears cat ears with the cat, a small white flower with นางกวัก
let nkEarG=null,nkBeeFl=null;
const nkMas=beeMascot(nkroot,[1.55,0,.75],-.55,.66,1,h=>{nkEarG=new THREE.Group();h.add(nkEarG);nkBeeFl=new THREE.Group();h.add(nkBeeFl);
  for(const sd of[-1,1]){mk(new THREE.ConeGeometry(.13,.24,12),NM.white,[sd*.27,.36,0],null,[0,0,-sd*.5],nkEarG);mk(new THREE.ConeGeometry(.07,.13,12),NM.pink,[sd*.26,.35,.06],null,[0,0,-sd*.5],nkEarG)}
  for(let i=0;i<5;i++){const a=i/5*TAU;mk(sph(.05,10,8),NWM.cream,[-.3+Math.cos(a)*.065,.26+Math.sin(a)*.065,.14],null,null,nkBeeFl)}mk(sph(.04,8,6),NWM.gold,[-.3,.26,.17],null,null,nkBeeFl)});
MPOSE.nkBeckA=[[0,.28],[-.1,2.3]];MPOSE.nkBeckB=[[0,.28],[-.9,2.0]];   // the bee beckons back (poses used only by this booth)

/* ================= กวักเรียกโชค ================= */
let nkRes=null,nkFig='cat',nkPickK='white',nwPickK='any',nkCount=0,nkSpd=0,nkPh=0,nkLastTap=0;
const nkC=k=>NK_COL.find(c=>c.k===k),nwT=k=>NW_TOP.find(t=>t.k===k);
const nkDot=hex=>`<i style="display:inline-block;width:12px;height:12px;border-radius:50%;border:2px solid var(--ink);margin-right:5px;vertical-align:-1px;background:${hex}"></i>`;
$('#fig').innerHTML=[['cat','แมวกวัก'],['kwak','นางกวัก']].map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('');
for(const id of['#fig','#cat'])$(id).addEventListener('pointerdown',e=>e.stopPropagation());
$('#fig').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||S!=='nIdle'||b.dataset.k===nkFig)return;e.stopPropagation();SFX.init();SFX.pop();nkSetFig(b.dataset.k,true)});
$('#cat').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||S!=='nIdle')return;e.stopPropagation();SFX.init();SFX.pop();if(nkFig==='cat')nkPick(b.dataset.k,true);else nwPick(b.dataset.k,true)});
const nkPrompt=()=>nkFig==='cat'?'เลือกสีแมว แล้วแตะรัว ๆ ให้แมวกวัก':'เลือกเรื่องที่อยากเรียก แล้วแตะรัว ๆ ให้นางกวักกวัก';
function nkSetFig(k,talk){nkFig=k;const cat=k==='cat';nkCat.visible=cat;nwFig.visible=!cat;nkEarG.visible=cat;nkBeeFl.visible=!cat;
  $('#fig').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.k===k));
  $('#cat').innerHTML=cat?NK_COL.map(c=>`<button data-k="${c.k}">${nkDot(c.hex)}${c.th}</button>`).join(''):NW_TOP.map(t=>`<button data-k="${t.k}">${nkDot(t.hex)}${t.th}</button>`).join('');
  if(cat)nkPick(nkPickK,false);else nwPick(nwPickK,false);
  if(talk){const f=cat?nkCat:nwFig;gsap.fromTo(f.scale,{x:.85,y:.85,z:.85},{x:1,y:1,z:1,duration:.5,ease:'back.out(1.6)',overwrite:true});
    ctrlFor(nkPrompt(),NK_PIPS,0);say(cat?'แมวกวักมาแล้ว เลือกสีตามโชคที่อยากเรียกนะ':'นางกวักกวักเรียกโชคและลูกค้า เลือกเรื่องที่อยากเรียกได้เลย',false)}}
function nkPick(k,talk){nkPickK=k;const c=nkC(k);nkBody.color.set(c.hex);nkFeat.color.set(k==='black'?'#FFC93C':'#2B1A40');nkCol.color.set(k==='red'?'#FFC93C':'#C8283E');nkSkin(c.hex,k==='white');nkEarM[0].color.set(k==='white'?'#E8822A':c.hex);nkEarM[1].color.set(k==='white'?'#2A2540':c.hex);nkNose.color.set(k==='black'?'#FF9EC2':'#2A2540');
  $('#cat').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.k===k));
  if(talk){gsap.fromTo(nkSq.scale,{x:1.12,y:.88,z:1.12},{x:1,y:1,z:1,duration:.5,ease:'elastic.out(1.2,.4)',overwrite:true});say(`แมว${c.th} ตามความเชื่อที่เล่าต่อกันมา ช่วยเรื่อง${c.call}`,false)}}
function nwPick(k,talk){nwPickK=k;const t=nwT(k);$('#cat').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.k===k));
  if(talk){gsap.fromTo(nkHalo.material,{opacity:.35},{opacity:0,duration:.8});say(`เรื่อง${t.th} · ${t.wish}`,false)}}
const nkHand=()=>nkFig==='cat'?nkPaw:nwHand;
const nkAt=()=>toward(nkHand(),0,0,0);
function nkReset(){S='nIdle';nkRes=null;nkCount=0;nkSpd=0;nkLastTap=0;nkGlow.material.opacity=0;nkHalo.material.opacity=0;nkKob.rotation.y=0;nkSq.scale.set(1,1,1);nwBag.scale.set(1,1,1);
  nkCoins.forEach(c=>{gsap.killTweensOf(c.position);c.visible=false});nkSetFig(nkFig,false);$('#fig').style.display='flex';$('#cat').style.display='flex';
  setCSS({main:'#FFB000',light:'#FFF1B8',bg1:'#2A1A06',bg2:'#8A5A10'});rimU.value.set('#FFF1B8');hemi.color.set('#FFFFFF');
  gsap.set('#titleWrap',{autoAlpha:1,y:0});smash('LUCKY BECKON','กวักเรียกโชค');ctrlFor(nkPrompt(),NK_PIPS,0);hush();
  masIdle(nkMas,'เลือกแมวกวักหรือนางกวัก แล้วแตะรัว ๆ ให้กวักเรียกโชคเลย',NK_LINES)}
function nkRoll(){const r=Math.random(),tier=r<.12?4:r<.27?3:r<.55?2:r<.83?1:0;
  if(nkFig==='cat'){const c=nkC(nkPickK),tips=NK_TIPS[c.k];return{fig:'cat',col:c.k,th:c.th,call:c.call,tier,msg:NK_MSG[tier],tip:tips[irnd(0,tips.length-1)]}}
  const t=nwT(nwPickK),tips=NW_TIPS[t.k];return{fig:'kwak',top:t.k,th:t.th,wish:t.wish,tier,msg:NW_MSG[tier],tip:tips[irnd(0,tips.length-1)]}}
function nkDrop(i){const c=nkCoins[i],p=NK_SPOT[i];if(!c)return;c.visible=true;c.position.set(p[0],p[1]+2.2,p[2]);c.rotation.set(rnd(-.3,.3),rnd(0,TAU),rnd(-.3,.3));
  gsap.to(c.position,{y:p[1],duration:.42,ease:'bounce.out'});gsap.to(c.rotation,{x:.28,z:0,duration:.42});gsap.delayedCall(.14,()=>SFX.tone(1760,.06,'square',.03))}
function nkTap(){if(S==='nIdle'){S='nTap';stopLoops();$('#fig').style.display='none';$('#cat').style.display='none';masCheer(nkMas,'กวักเลย! รัว ๆ')}
  if(S!=='nTap')return;const now=performance.now();if(now-nkLastTap<60)return;nkLastTap=now;
  nkCount++;nkSpd=Math.min(3.2,nkSpd+.7);
  if(nkFig==='cat')gsap.fromTo(nkSq.scale,{x:1.05,y:.95,z:1.05},{x:1,y:1,z:1,duration:.3,ease:'elastic.out(1.2,.4)',overwrite:true});
  else gsap.fromTo(nkHalo.material,{opacity:.18+nkCount*.02},{opacity:.06+nkCount*.01,duration:.5,overwrite:true});   // นางกวัก: a soft glow instead of a squash
  const s=nkAt();for(let j=0;j<4*PK;j++){const a=rnd(-2.6,-.5);add({t:'star',x:s.x+rnd(-10,10),y:s.y+rnd(-10,10),vx:Math.cos(a)*rnd(80,160),vy:Math.sin(a)*rnd(80,160),drag:.92,max:rnd(.4,.7),size:rnd(4,6),col:'#FFC93C'})}
  SFX.tone(620+nkCount*35,.08,'triangle',.08);if(nkCount%3===0)nkMas.hop();
  const per=NK_TAPS/NK_PIPS,pip=Math.floor(nkCount/per);if(nkCount%per===0)nkDrop(pip-1);
  ctrlFor(nkCount<NK_TAPS?`กวักอีก ${NK_TAPS-nkCount} ครั้ง!`:'โชคมาแล้ว!',NK_PIPS,pip);
  if(nkCount>=NK_TAPS)nkCharge()}
function nkCharge(){S='nCharge';nkRes=nkRoll();level=nkRes.tier;masFocus(nkMas);SFX.rise(CFG.chargeTime);inhaleOn=true;$('#sprompt').textContent=nkFig==='cat'?'แมวกำลังเรียกโชค...':'นางกวักกำลังเรียกโชค...';
  gsap.timeline({onComplete:nkBurst}).to(W,{shake:.6,duration:CFG.chargeTime,ease:'power2.in'},0).to(nkGlow.material,{opacity:.9,duration:CFG.chargeTime},0).to(nkHalo.material,{opacity:.7,duration:CFG.chargeTime},0)}
// the cat's koban spins (or นางกวัก's money bag glows), the shared burst in this tier's colours, the bee beckons back
function nkBurst(){S='nBurst';inhaleOn=false;W.shake=0;nkCat.position.x=nwFig.position.x=0;const cat=nkRes.fig==='cat',s=toward(cat?nkKob:nwBag,0,0,0),T=LUCK[nkRes.tier];burstFx(s,nkRes.tier);
  if(cat){gsap.to(nkKob.rotation,{y:TAU*2,duration:.9,ease:'power2.out'});gsap.fromTo(nkSq.scale,{x:1.15,y:.85,z:1.15},{x:1,y:1,z:1,duration:.6,ease:'elastic.out(1.2,.4)',overwrite:true})}
  else gsap.fromTo(nwBag.scale,{x:1.35,y:1.35,z:1.35},{x:1,y:1,z:1,duration:.7,ease:'elastic.out(1.1,.5)'});
  masWow(nkMas);gsap.delayedCall(.35,()=>{let n=0;const b=()=>{if(S!=='nBurst')return;nkMas.pose(n++%2?'nkBeckB':'nkBeckA',.18);if(n<8)gsap.delayedCall(.2,b)};b()});
  gsap.to('#sctrl',{autoAlpha:0,duration:.25});gsap.to(nkGlow.material,{opacity:0,duration:.8,delay:.3});gsap.to(nkHalo.material,{opacity:.3,duration:1.2,delay:.3});smash(T.en,cat?'แมวกวักเรียกโชคมาแล้ว':'นางกวักเรียกโชคมาแล้ว');
  gsap.delayedCall(1.6,()=>curtainOver(nkroot));gsap.delayedCall(2,()=>genericSlip(drawNekoSlip(nkRes),nkRes.tier,T.en,nkSub(nkRes),nkRead))}
const nkSub=r=>r.fig==='cat'?'แมว'+r.th+' · '+r.call:'นางกวัก · '+r.th;
function drawNekoSlip(r){const T=LUCK[r.tier],cat=r.fig==='cat',{c,W,H}=slipBase(T,cat?'ใบเรียกโชคแมวกวัก':'ใบเรียกโชคนางกวัก','#C27200');
  if(cat)neko2d(W/2,216,.64,{col:r.col});else nangkwak2d(W/2,222,.66);ribbon(300,{main:T.main,th:nkSub(r)},W);
  g.font='600 24px Mitr,sans-serif';g.fillStyle='#7A4A00';const ls=wrapText(r.msg,W-96);ls.forEach((l,i)=>g.fillText(l,W/2,412+i*38-(ls.length-1)*19));
  line([[90,488],[W-90,488]],2,'#C27200');g.font='500 17px Mitr,sans-serif';g.fillStyle='#8A5A10';const tl=wrapText('ลองทำดู · '+r.tip,W-110);tl.forEach((l,i)=>g.fillText(l,W/2,522+i*28));
  g.font='500 14px Mitr,sans-serif';g.fillStyle='#5A4A70';g.fillText(cat?'ความหมายสีตามความเชื่อที่เล่าต่อกันมา':'ผลสุ่มเพื่อกำลังใจและความบันเทิง',W/2,H-76);g.font='500 15px Mitr,sans-serif';g.fillStyle='#8A5A10';g.fillText('BUZZ TAROT · เพื่อความบันเทิง',W/2,H-50);return c}
function nkRead(){const r=nkRes,cat=r.fig==='cat';
  genericPanel({state:'nRead',tier:r.tier,luckLabel:'ดวงโชคลาภ',luckMsg:r.msg,ava:'tarot',en:cat?'LUCKY CAT':'NANG KWAK',th:nkSub(r),
    chips:cat?[['แมวสี'+r.th,null],['กวักครบ '+NK_TAPS+' ครั้ง',null]]:[['นางกวัก',null],['เรื่อง: '+r.th,null]],kw:r.msg,
    meanH:cat?'แมว'+r.th+'ช่วยเรื่องอะไร':'คำอวยพร',lines:cat?[['ความหมาย',`ตามความเชื่อที่เล่าต่อกันมา แมว${r.th}ช่วยเรื่อง${r.call}`],['ลองทำดู',r.tip]]:[['ขอให้',r.wish.replace(/^ขอให้/,'')],['ลองทำดู',r.tip]],
    adv:'ผลนี้สุ่มขึ้นเพื่อความบันเทิง ขอให้โชคดีนะ',again:'กวักอีกครั้ง'})}

/* ================= booth hooks ================= */
MAS.neko=nkMas;
BOOTH.neko={readStates:['nRead'],layout(b){nkroot.position.y=b-.55},
  start(){popIn(nkroot);nkReset()},
  tap(){nkTap()},
  again(){if(S==='nRead')genericAgain(nkroot,nkReset)},
  hide(){nkroot.visible=false;nkGlow.material.opacity=0;nkHalo.material.opacity=0;$('#fig').style.display='none';$('#cat').style.display='none'},
  leave(){nkSpd=0;nkCat.position.x=nwFig.position.x=0;$('#fig').style.display='none';$('#cat').style.display='none'},
  stop(){},
  inhale:()=>nkAt(),
  frame(dt){nkSpd=Math.max(0,nkSpd-dt*(S==='nTap'?1.4:3));const sp=S==='nCharge'?4:nkSpd,cat=nkFig==='cat';nkPh+=dt*(cat?2.2+sp*6:1.8+sp*4.5);const b=(1-Math.cos(nkPh))/2;
    if(cat){nkPaw.rotation.x=1.1*b;nkElb.rotation.x=.2*b;nkArm.rotation.x=.15+.25*b}
    else{nwElb.rotation.x=.35*b;nwHand.rotation.z=.15+.8*b;nwHead.rotation.z=Math.sin(performance.now()/1300)*.05}
    if(S==='nCharge'&&W.shake>0)(cat?nkCat:nwFig).position.x=rnd(-1,1)*.03*W.shake;
    nkHand().getWorldPosition(_tp);nkGlow.position.set(_tp.x,_tp.y,_tp.z+.3);(cat?nkCat:nwFig).localToWorld(_tp.set(0,.9,0));nkHalo.position.set(_tp.x,_tp.y,_tp.z-.9);nkHalo.visible=nkroot.visible}};
BOOTH.neko.layout(L.base);

/* Buzz Tarot · games.js — ซุ้มเกม (booth, loaded on first entry by loadBooth()): farm mini-games on a 2D canvas.
   The objects are the site's 3D toon models baked into sprites (gsBake), so the games look like the booths. Three timed games: catcher, shooter, pest smasher. */
if(typeof BUILD==='undefined'||BUILD!=='7b5bb85848'){window.__stale=1;throw new Error('booth file is from a newer deploy; reloading')}
// a limb: thin cylinder from a to b with a round joint at b
function gsLimb(a,b,r,mat,parent){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),8),mat);
  m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());parent.add(m);mk(sph(r,8,6),mat,b,null,null,parent);return m}

/* ---- the objects: each builder fills a group, about 2 units across, centred on the origin ---- */
const GS_OBJ={
  tomato(g){const red=toonMat('#E8364A'),dark=toonMat('#B8202F'),leaf=toonMat('#4FAE50');
    mk(sph(1,28,20),red,[0,0,0],[.92,.8,.92],null,g);
    mk(sph(1,12,8),dark,[0,.68,0],[.34,.1,.34],null,g);
    for(let i=0;i<5;i++){const a=i/5*TAU;mk(sph(1,8,6),leaf,[Math.cos(a)*.3,.74,Math.sin(a)*.3],[.34,.08,.13],[0,-a,0],g)}
    mk(new THREE.CylinderGeometry(.07,.09,.3,8),toonMat('#3B8A3F'),[0,.92,0],null,null,g);
    mk(sph(1,8,6),toonMat('#FF9AA6'),[-.42,.32,.6],[.17,.1,.05],[0,.55,.5],g)},
  corn(g){const gold=toonMat('#FFD23F'),ring=toonMat('#E0A62A'),leaf=toonMat('#4FAE50');
    const t=new THREE.Group();t.rotation.z=.28;g.add(t);
    mk(sph(1,24,18),gold,[0,.1,0],[.42,.98,.42],null,t);
    for(let y=-.55;y<=.8;y+=.22){const r=.42*Math.sqrt(Math.max(.02,1-((y-.1)/.98)**2));mk(new THREE.TorusGeometry(r,.026,5,20),ring,[0,y,0],null,[Math.PI/2,0,0],t)}
    for(let i=0;i<3;i++){const h=new THREE.Group();h.rotation.y=i/3*TAU+.4;t.add(h);mk(sph(1,12,8),leaf,[0,-.42,.3],[.24,.78,.1],[.42,0,0],h)}},
  apple(g){const green=toonMat('#8FD14F'),dark=toonMat('#5E9E2E'),leaf=toonMat('#3B8A3F');
    mk(sph(1,28,20),green,[0,-.02,0],[.96,.88,.96],null,g);
    mk(sph(1,12,8),dark,[0,.74,0],[.3,.12,.3],null,g);
    mk(new THREE.CylinderGeometry(.05,.07,.4,8),toonMat('#7A4A1E'),[.02,.9,0],null,[0,0,.18],g);
    mk(sph(1,10,8),leaf,[.3,1.02,0],[.3,.07,.15],[0,0,.5],g);
    mk(sph(1,8,6),toonMat('#D7F5A6'),[-.45,.32,.6],[.17,.1,.05],[0,.55,.5],g)},
  eggplant(g){const pur=toonMat('#7B3FA0'),leaf=toonMat('#4FAE50'),stem=toonMat('#3B8A3F');
    const t=new THREE.Group();t.rotation.z=.5;g.add(t);
    mk(sph(1,26,20),pur,[0,-.12,0],[.58,.92,.58],null,t);
    mk(sph(1,12,8),pur,[0,.46,0],[.4,.4,.4],null,t);
    mk(sph(1,12,8),leaf,[0,.74,0],[.46,.16,.46],null,t);
    for(let i=0;i<5;i++){const a=i/5*TAU;mk(sph(1,8,6),leaf,[Math.cos(a)*.3,.66,Math.sin(a)*.3],[.22,.06,.1],[0,-a,.35],t)}
    mk(new THREE.CylinderGeometry(.06,.09,.34,8),stem,[0,.98,0],null,null,t);
    mk(sph(1,8,6),toonMat('#C9A0E8'),[-.3,.0,.5],[.14,.34,.06],[0,.5,.15],t)},
  carrot(g){const org=toonMat('#FF8A2A'),ring=toonMat('#D96A12'),leaf=toonMat('#4FAE50');
    const t=new THREE.Group();t.rotation.z=.62;g.add(t);
    mk(new THREE.CylinderGeometry(.4,.04,1.5,14),org,[0,-.1,0],null,null,t);
    mk(sph(1,14,10),org,[0,.65,0],[.4,.2,.4],null,t);
    for(const y of[-.5,-.15,.2]){const r=.4-(y+.85)/1.5*.36+.01;mk(new THREE.TorusGeometry(Math.max(.05,r),.022,5,18),ring,[0,y,0],null,[Math.PI/2,0,0],t)}
    for(let i=0;i<3;i++){const h=new THREE.Group();h.rotation.y=i/3*TAU+.5;t.add(h);mk(sph(1,10,8),leaf,[0,.95,.14],[.12,.4,.07],[.38,0,0],h)}},
  mallet(g){const wood=toonMat('#C9853F'),dark=toonMat('#8A5A22'),band=toonMat('#E8364A');
    const t=new THREE.Group();g.add(t);
    mk(new THREE.CylinderGeometry(.075,.09,1.5,10),dark,[0,-.45,0],null,null,t);
    mk(sph(1,10,8),dark,[0,-1.2,0],[.12,.1,.12],null,t);
    mk(new THREE.CylinderGeometry(.38,.38,1.15,18),wood,[0,.55,0],null,[0,0,Math.PI/2],t);
    for(const x of[-.5,.5])mk(new THREE.CylinderGeometry(.4,.4,.1,18),band,[x,.55,0],null,[0,0,Math.PI/2],t);
    mk(sph(1,8,6),toonMat('#F2C58A'),[-.1,.8,.34],[.22,.06,.04],[0,0,.1],t)},
  basket(g){const tan=toonMat('#D9A15B'),band=toonMat('#A8702F'),rim=toonMat('#B77C3A'),inner=toonMat('#7A4A1E');tan.side=THREE.DoubleSide;
    const t=new THREE.Group();t.rotation.x=.5;g.add(t);
    mk(new THREE.CylinderGeometry(.95,.7,.7,24,1,true),tan,[0,0,0],null,null,t);
    mk(new THREE.CylinderGeometry(.7,.7,.04,24),tan,[0,-.34,0],null,null,t);
    mk(new THREE.CylinderGeometry(.9,.9,.02,24),inner,[0,.28,0],null,null,t);
    for(const y of[-.22,0,.22]){const r=.7+(y+.35)/.7*.25+.012;mk(new THREE.TorusGeometry(r,.035,6,28),band,[0,y,0],null,[Math.PI/2,0,0],t)}
    mk(new THREE.TorusGeometry(.95,.07,8,28),rim,[0,.35,0],null,[Math.PI/2,0,0],t);
    mk(new THREE.TorusGeometry(.92,.06,8,24,Math.PI),rim,[0,.35,0],null,null,t)},
  grasshopper(g){const green=toonMat('#7BC043'),belly=toonMat('#B6E07A'),ink=toonMat('#2A2540'),white=toonMat('#FFFFFF'),wing=toonMat('#CFEFA0'),red=toonMat('#E8364A');
    const t=new THREE.Group();t.rotation.y=-.5;t.position.set(-.2,-.1,0);t.scale.setScalar(.78);g.add(t);
    mk(sph(1,20,14),green,[0,0,0],[.82,.3,.3],null,t);mk(sph(1,12,8),belly,[.05,-.14,0],[.7,.16,.22],null,t);
    mk(sph(1,18,14),green,[.82,.12,0],[.38,.34,.34],null,t);
    for(const s of[-1,1]){mk(sph(.14,12,10),white,[.98,.26,s*.2],null,null,t);mk(sph(.075,8,6),ink,[1.08,.25,s*.22],null,null,t);
      mk(new THREE.BoxGeometry(.2,.04,.04),ink,[1.0,.42,s*.2],null,[0,0,-.45],t);
      gsLimb([.95,.4,s*.1],[1.35,.82,s*.28],.025,ink,t);gsLimb([1.35,.82,s*.28],[1.62,.78,s*.4],.02,ink,t);
      gsLimb([-.2,.12,s*.25],[-.62,.58,s*.38],.075,green,t);gsLimb([-.62,.58,s*.38],[-.98,-.34,s*.42],.05,green,t);
      gsLimb([.3,-.1,s*.2],[.52,-.4,s*.3],.05,green,t)}
    mk(sph(1,10,8),wing,[-.2,.3,0],[.7,.06,.22],[0,0,.08],t);mk(sph(1,8,6),red,[1.1,-.02,0],[.12,.06,.1],null,t)},
  /* หอยเชอรี่ (golden apple snail): round golden shell with a dark swirl, soft cream body, two long feelers, grumpy eyes */
  snail(g){const shell=toonMat('#E3A935'),swirl=toonMat('#8A5A1E'),mouth=toonMat('#C98F3A'),skin=toonMat('#F0CFA0'),skinD=toonMat('#D9AE78'),white=toonMat('#FFFFFF'),ink=toonMat('#2A2540');
    const t=new THREE.Group();t.rotation.y=-.35;t.position.set(-.42,-.02,0);t.scale.setScalar(.8);g.add(t);
    mk(sph(1,24,18),skin,[.12,-.42,0],[1.05,.2,.46],null,t);mk(sph(1,12,8),skinD,[.12,-.58,0],[.95,.07,.4],null,t);// foot
    mk(sph(1,14,10),skin,[.98,-.2,0],[.36,.3,.34],null,t);// head
    mk(sph(1,28,20),shell,[-.22,.28,0],[.74,.7,.62],null,t);// shell
    mk(sph(1,14,10),shell,[-.58,.82,-.08],[.34,.3,.3],null,t);// spire
    {const pts=[];const N=36;for(let i=0;i<=N;i++){const k=i/N,a=k*Math.PI*3.4,r=.62*(1-k*.86),x=Math.cos(a)*r,y=Math.sin(a)*r;pts.push(new THREE.Vector3(-.22+x,.28+y*.95,.6*Math.sqrt(Math.max(.02,1-(x/.74)**2-(y/.7)**2))+.02))}
      mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),48,.04,6),swirl,null,null,null,t)}
    mk(new THREE.CylinderGeometry(.34,.34,.05,18),mouth,[.42,-.02,.26],null,[Math.PI/2.4,0,-.2],t);// shell mouth rim
    for(const s of[-1,1]){gsLimb([1.02,-.02,s*.14],[1.28,.52,s*.34],.045,skin,t);mk(sph(.085,10,8),skinD,[1.28,.52,s*.34],null,null,t);
      gsLimb([1.1,-.18,s*.18],[1.42,-.18,s*.34],.035,skin,t);
      mk(sph(.1,10,8),white,[1.2,-.1,s*.25],null,null,t);mk(sph(.05,8,6),ink,[1.27,-.1,s*.27],null,null,t);
      mk(new THREE.BoxGeometry(.16,.035,.035),ink,[1.2,.02,s*.25],null,[0,0,-.4],t)}},
  /* ปลาหมอคางดำ (black-chin tilapia): grey-green fish, dark bars, black chin, spiky dorsal fin; faces right */
  fish(g){const body=toonMat('#8FA39A'),back=toonMat('#5E6B66'),belly=toonMat('#D7E0D6'),fin=toonMat('#6F857C'),finD=toonMat('#4E5E58'),chin=toonMat('#1F1B33'),white=toonMat('#FFFFFF'),ink=toonMat('#2A2540'),red=toonMat('#E8364A');
    const t=new THREE.Group();t.rotation.set(0,-.3,-.08);t.position.x=.08;t.scale.setScalar(.82);g.add(t);
    const A=.98,B=.52,C=.24;// body half-length, half-height, half-thickness
    mk(sph(1,26,18),body,[0,0,0],[A,B,C],null,t);mk(sph(1,18,12),belly,[.05,-.2,.02],[A*.82,B*.52,C*.92],null,t);
    for(const x of[-.55,-.2,.15]){const f=Math.sqrt(1-(x/A)**2);mk(sph(1,10,8),back,[x,.04,0],[.06,B*f*1.01,C*f*1.05],[0,0,x*.18],t)}// dark bars
    mk(sph(1,12,8),chin,[.88,-.24,0],[.13,.08,.14],null,t);mk(sph(1,10,8),chin,[.7,-.36,.02],[.2,.06,.13],null,t);// black chin and throat
    mk(new THREE.BoxGeometry(.2,.035,.04),ink,[1.0,-.07,.1],null,[0,0,-.25],t);// mouth line
    for(let i=0;i<6;i++){const x=-.55+i*.2,f=Math.sqrt(Math.max(.05,1-(x/A)**2));mk(new THREE.ConeGeometry(.045,.3,6),finD,[x,B*f+.12,0],null,[0,0,-.18],t)}
    mk(sph(1,12,8),fin,[-.1,B*.86+.06,0],[.58,.16,.04],[0,0,-.05],t);// dorsal fin
    mk(sph(1,12,8),fin,[-.2,-B*.86-.02,0],[.3,.12,.04],null,t);// anal fin
    mk(sph(1,12,8),fin,[-1.12,.1,0],[.32,.34,.045],[0,0,.5],t);mk(sph(1,12,8),fin,[-1.12,-.1,0],[.32,.3,.045],[0,0,-.5],t);mk(sph(1,10,8),body,[-.98,0,0],[.2,.14,.12],null,t);// tail
    mk(sph(1,12,8),fin,[.32,-.1,C*.95],[.24,.12,.03],[0,0,.55],t);// side fin
    mk(sph(.14,12,10),white,[.62,.14,C*.9],null,null,t);mk(sph(.075,8,6),ink,[.68,.13,C*.9+.1],null,null,t);mk(new THREE.BoxGeometry(.2,.04,.04),ink,[.62,.3,C*.95],null,[0,0,-.3],t);
    mk(sph(1,8,6),red,[.62,.0,C*.7],[.05,.12,.03],null,t)}
};
// squashed pests ("S" models): the creature pressed flat towards the camera on a splat, with yellow sparkles above
for(const[n,col]of[['snail','#F6E3A1'],['grasshopper','#A8D86A'],['fish','#B9C9C2']])GS_OBJ[n+'S']=g=>{
  const goo=toonMat(col),sp=toonMat('#FFE45C');
  const f=new THREE.Group();f.scale.set(1.12,1,.16);f.position.z=.06;g.add(f);GS_OBJ[n](f);
  mk(sph(1,18,12),goo,[0,-.1,-.12],[1.0,.66,.1],null,g);
  for(let i=0;i<7;i++){const a=i/7*TAU+.3,r=.8+(i%2)*.14;mk(sph(1,10,8),goo,[Math.cos(a)*r,-.1+Math.sin(a)*r*.66,-.14],[.24+(i%3)*.05,.2,.08],null,g)}
  for(const[x,y]of[[-.8,.98],[0,1.12],[.8,.98]])mk(new THREE.BoxGeometry(.22,.22,.05),sp,[x,y,.15],null,[0,0,Math.PI/4],g)};

/* ---- น้องผึ้งชาวไร่ (the player of the catcher game): the booth bee in a straw hat and a checked ผ้าขาวม้า scarf, holding a basket ---- */
let gsGing=null;
function gsGingham(){if(gsGing)return gsGing;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#D7263D';x.fillRect(0,0,64,64);
  x.fillStyle='rgba(255,255,255,.72)';x.fillRect(0,0,64,16);x.fillRect(0,0,16,64);x.fillRect(32,32,32,16);x.fillRect(32,32,16,32);// two-tone check
  const t=texOf(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(10,2);return gsGing=t}
// pose: 'idle' | 'catch' (happy, basket up) | 'oops' (surprised, arms out)
function gsFarmer(g,pose){const straw=toonMat('#EBCB7A'),strawD=toonMat('#C9A24E'),ging=toonMat('#FFFFFF');ging.map=gsGingham();
  const bee=beeMascot(g,[0,-.82,0],0,.98,1,h=>{
    mk(new THREE.ConeGeometry(.74,.36,28),straw,[0,.5,.01],null,[-.06,0,0],h);
    mk(new THREE.TorusGeometry(.73,.035,6,32),strawD,[0,.335,.01],null,[Math.PI/2-.06,0,0],h);
    for(const y of[.43,.52]){const r=.74*(1-(y-.32)/.36);mk(new THREE.TorusGeometry(r,.022,5,24),strawD,[0,y,.01],null,[Math.PI/2-.06,0,0],h)}
    mk(sph(.05,8,6),strawD,[0,.69,.01],null,null,h)});
  mk(new THREE.TorusGeometry(.32,.075,8,26),ging,[0,.86,0],[1,1,1],[Math.PI/2,0,0],bee.sq);mk(sph(.11,10,8),ging,[.12,.8,.3],null,null,bee.sq);// scarf and knot
  const arms=bee.sq.children.filter(c=>c.userData&&c.userData.s&&Math.abs(c.position.y-.72)<.01);
  const bk=new THREE.Group();bee.sq.add(bk);GS_OBJ.basket(bk);bk.scale.setScalar(.52);
  const P={idle:{a:[-1.05,.38],b:[0,.28,.56],e:'open',m:'smile'},catch:{a:[-1.15,.38],b:[0,.37,.56],e:'happy',m:'grin'},oops:{a:[-.6,.95],b:[0,.2,.5],e:'wide',m:'o'}}[pose]||{};
  arms.forEach(a=>a.rotation.set(P.a[0],0,a.userData.s*P.a[1]));bk.position.set(...P.b);bee.eyesSet(P.e);bee.mouth(P.m);
  bee.wings.forEach(w=>{w.rotation.z=-w.userData.s*.5})}
GS_OBJ.farmer=g=>gsFarmer(g,'idle');GS_OBJ.farmerCatch=g=>gsFarmer(g,'catch');GS_OBJ.farmerOops=g=>gsFarmer(g,'oops');

/* ---- bake: draw one object (or one frame of it) with the real render pipeline, crop it from the GL canvas into a 2D canvas ----
   o.size   sprite size in device pixels (default 160)
   o.frames number of rotation frames around the vertical axis (default 1)
   o.extent how many world units the sprite shows across (default 2.4)
   Run it from a booth or the hub, never from inside a frame: it draws on the shared GL canvas and clears it afterwards. */
function gsBake(name,o={}){
  const S=o.size||160,n=o.frames||1,E=o.extent||2.4,fov=22,out=[];
  const gc=renderer.domElement,aspect=gc.width/gc.height;
  const cm=new THREE.PerspectiveCamera(fov,aspect,.5,60),fh=gc.height*E/S,dist=fh/(2*Math.tan(fov*Math.PI/360));cm.position.set(0,0,dist);cm.lookAt(0,0,0);
  // hide the booth's objects but keep the lights
  const hidden=scene.children.filter(c=>c.visible&&!c.isLight);hidden.forEach(c=>c.visible=false);
  const root=new THREE.Group(),spin=new THREE.Group();root.add(spin);GS_OBJ[name](spin);scene.add(root);
  try{for(let i=0;i<n;i++){
    spin.rotation.y=i/n*TAU;
    cm.layers.enableAll();renderer.setRenderTarget(rtColor);renderer.clear();renderer.render(scene,cm);
    cm.layers.set(0);scene.overrideMaterial=normMat;renderer.setRenderTarget(rtNorm);renderer.clear();renderer.render(scene,cm);scene.overrideMaterial=null;cm.layers.enableAll();
    edgeMat.uniforms.tColor.value=rtColor.texture;edgeMat.uniforms.tNorm.value=rtNorm.texture;edgeMat.uniforms.tDepth.value=rtNorm.depthTexture;edgeMat.uniforms.cn.value=cm.near;edgeMat.uniforms.cf.value=cm.far;
    quad.material=edgeMat;renderer.setRenderTarget(rtEdge);renderer.render(quadS,quadC);outMat.uniforms.tSrc.value=rtEdge.texture;
    quad.material=outMat;renderer.setRenderTarget(null);renderer.render(quadS,quadC);
    const c=document.createElement('canvas');c.width=c.height=S;c.getContext('2d').drawImage(gc,Math.round((gc.width-S)/2),Math.round((gc.height-S)/2),S,S,0,0,S,S);out.push(c)}}
  finally{scene.remove(root);root.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}});hidden.forEach(c=>c.visible=true);renderer.setRenderTarget(null);renderer.clear()}
  return out}

/* ===================== ซุ้มเกม: shared shell + two timed games =====================
   Logical field 480x640 scaled to fit. Everything runs on seconds (dt), not frames, so any refresh rate plays the same.
   Both games are timed and end on a score summary. States: gmReady -> gmPlay -> gmOver. gmCur picks the game.
   Catcher: rules follow the original (3 lives, 25% pests, speed-up every 10 s) plus a 60 s limit. Shooter: bubble-shooter rules of the original plus a 90 s limit. */
const GM_W=480,GM_H=640,GM_FY=GM_H-78,GM_FS=170;
const GM_GOOD=['tomato','corn'],GM_BAD=['grasshopper','snail','fish'];
const GM_GAMES=[{k:'catch',th:'ชาวไร่รับผลผลิต',en:'HARVEST CATCH',ok:true},{k:'shoot',th:'ยิงผลิตผล',en:'FRUIT SHOOTER',ok:true},{k:'smash',th:'บี้ศัตรูพืช',en:'PEST SMASH',ok:true}];
const GM_TIME={catch:60,shoot:90,smash:45};
const GM_RANK={catch:[[10,'ชาวไร่มือใหม่'],[25,'ชาวไร่ฝีมือดี'],[45,'ชาวไร่เทพ'],[1e9,'ราชาแห่งไร่']],shoot:[[300,'มือใหม่หัดยิง'],[800,'นักยิงผลผลิต'],[1600,'เซียนสวนผลไม้'],[1e9,'ราชาแห่งสวน']],smash:[[100,'มือใหม่หัดบี้'],[200,'นักกำจัดศัตรูพืช'],[300,'เซียนบี้'],[1e9,'ผู้พิทักษ์แปลงนา']]};
let gmEl=null,gmCv=null,gmG=null,gmK=1,gmSp=null,gmBg=null,gmBgDirty=true,gmIcons={};
const gmKeys={};
let gmCur='catch',gmLeft=60,gmPlayed=0,gmParts=[],gmFloats=[],gmShake=0,gmFlash=0,gmBests={catch:0,shoot:0,smash:0};
let gmF={x:GM_W/2,tx:GM_W/2,ptr:false,pose:'idle',poseT:0,vx:0};
let gmItems=[],gmScore=0,gmLives=3,gmSpawnT=0,gmInterval=70/60,gmSpeed=132,gmRamp=0,gmGot={tomato:0,corn:0},gmHit=0,gmMiss=0;
try{gmBests.catch=+localStorage.getItem('buzzCatchBest')||0;gmBests.shoot=+localStorage.getItem('buzzShootBest')||0;gmBests.smash=+localStorage.getItem('buzzSmashBest')||0}catch(e){}
const gmKey=e=>e.key.length===1?e.key.toLowerCase():e.key;
function gmSfx(n,...a){try{if(SFX[n])SFX[n](...a)}catch(e){}}
function gmBake(){if(gmSp)return;gmSp={};
  for(const k of['tomato','corn','apple','eggplant','carrot','grasshopper','snail','fish'])gmSp[k]=gsBake(k,{size:160,extent:2.4})[0];
  gmSp.mallet=gsBake('mallet',{size:200,extent:3.1})[0];
  for(const k of['snail','grasshopper','fish'])gmSp[k+'S']=gsBake(k+'S',{size:210,extent:3.2})[0];
  for(const[k,n]of[['farmer','farmer'],['catch','farmerCatch'],['oops','farmerOops']])gmSp[k]=gsBake(n,{size:300,extent:2.7})[0]}
function gmIcon(k){return gmIcons[k]||(gmIcons[k]=gmSp[k].toDataURL())}
function gmPanel(html){const p=$('#gover');p.innerHTML=html;p.style.display='flex'}
const gmImgs=a=>`<div class="ico">${a.map(k=>`<img src="${gmIcon(k)}" alt="">`).join('')}</div>`;
const gmTime=t=>{t=Math.max(0,Math.ceil(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
function gmTitle(){const g=GM_GAMES.find(x=>x.k===gmCur);smash(g.en,g.th);for(const b of document.querySelectorAll('#gpick button'))b.classList.toggle('on',b.dataset.g===gmCur)}
function gmReady(){S='gmReady';gmItems=[];gmParts=[];gmFloats=[];gmF.pose='idle';gmLeft=GM_TIME[gmCur];gmPlayed=0;gmScore=0;gmLives=3;shScore=0;
  const lim=`<div>จับเวลา ${GM_TIME[gmCur]} วินาที เล่นให้ได้คะแนนสูงสุด</div>`;
  if(gmCur==='catch')gmPanel(`<b>ชาวไร่รับผลผลิต</b><div>ลากนิ้ว เลื่อนเมาส์ หรือกด ← → เพื่อเลื่อนน้องผึ้ง</div>${gmImgs(GM_GOOD)}<div>รับผลผลิตใส่กระบุง</div>${gmImgs(GM_BAD)}<div>หลบศัตรูพืช โดนแล้วเสียหัวใจ 1 ดวง</div>${lim}<div class="btns one"><button class="btn" data-a="go">เริ่มเล่น</button></div>`);
  else if(gmCur==='shoot'){shSetup();gmPanel(`<b>ยิงผลิตผล</b><div>เล็งด้วยเมาส์ นิ้ว หรือกด ← → แล้วแตะหรือกดเว้นวรรคเพื่อยิง</div>${gmImgs(SH_TYPES)}<div>ยิงให้ผลผลิตชนิดเดียวกันติดกัน 3 ลูกขึ้นไปเพื่อเก็บเกี่ยว ลูกที่หลุดลอยจะได้โบนัส</div>${lim}<div class="btns one"><button class="btn" data-a="go">เริ่มเล่น</button></div>`)}else{smSetup();gmPanel(`<b>บี้ศัตรูพืช</b><div>แตะศัตรูพืชที่โผล่ออกมาจากหลุมก่อนมันหนีไป กำจัดได้ตัวละ 10 คะแนน</div>${gmImgs(GM_BAD)}<div>ห้ามตีผลผลิต! ตีผิดเสียตัวละ 5 คะแนน</div>${gmImgs(['tomato','corn','carrot'])}<div>บนคอมพิวเตอร์กดเลข 1–9 หรือ Q W E / A S D / Z X C ตามตำแหน่งหลุมได้</div>${lim}<div class="btns one"><button class="btn" data-a="go">เริ่มเล่น</button></div>`)}}
function gmBegin(){gmParts=[];gmFloats=[];gmShake=0;gmFlash=0;gmLeft=GM_TIME[gmCur];gmPlayed=0;gmF.pose='idle';gmF.poseT=0;
  if(gmCur==='catch'){gmItems=[];gmScore=0;gmLives=3;gmSpawnT=.4;gmInterval=70/60;gmSpeed=132;gmRamp=0;gmGot={tomato:0,corn:0};gmHit=0;gmMiss=0;gmF.x=gmF.tx=GM_W/2}
  else if(gmCur==='shoot')shSetup();
  else smSetup();
  S='gmPlay';$('#gover').style.display='none'}
function gmRank(g,s){return GM_RANK[g].find(r=>s<r[0])[1]}
function gmFinish(why){if(S!=='gmPlay')return;S='gmOver';const g=gmCur;let score=g==='catch'?gmScore:g==='shoot'?shScore:smScore,bonus=0;
  if(g==='shoot'&&why==='win'){bonus=Math.round(gmLeft)*5;score+=bonus;shScore=score}
  const isNew=score>gmBests[g]&&score>0;if(isNew){gmBests[g]=score;try{localStorage.setItem({catch:'buzzCatchBest',shoot:'buzzShootBest',smash:'buzzSmashBest'}[g],score)}catch(e){}}
  gmSfx('rise');
  let title,chips;
  if(g==='catch'){title=why==='time'?'หมดเวลา!':'หัวใจหมดแล้ว';
    chips=[['มะเขือเทศ',gmGot.tomato,'tomato'],['ข้าวโพด',gmGot.corn,'corn'],['โดนศัตรูพืช',gmHit,'grasshopper'],['ผลผลิตตกพื้น',gmMiss,null]]}
  else if(g==='shoot'){title=why==='win'?'เก็บผลผลิตหมดแล้ว!':why==='over'?'ผลผลิตล้นไร่!':'หมดเวลา!';
    chips=[['เก็บเกี่ยวได้',shPops+' ลูก',null],['ลูกหลุดลอย',shDrops+' ลูก',null],['ยิงทั้งหมด',shShots+' ครั้ง',null],[why==='win'?'โบนัสเวลา':'เวลาที่เล่น',why==='win'?'+'+bonus:gmTime(Math.round(gmPlayed)),null]]}
  else{title='หมดเวลา!';chips=[['หอยเชอรี่',smKill.snail,'snail'],['ตั๊กแตน',smKill.grasshopper,'grasshopper'],['ปลาหมอคางดำ',smKill.fish,'fish'],['ตีผลผลิตพลาด',smBad,'tomato']]}
  gmPanel(`<b>${title}</b><div class="rank">${gmRank(g,score)}</div><div class="big">${score}<small>คะแนน</small></div><div class="stats">${chips.map(c=>`<div>${c[2]?`<img src="${gmIcon(c[2])}" alt="">`:''}<span>${c[0]}</span><b>${c[1]}</b></div>`).join('')}</div><div class="${isNew?'new':''}">${isNew?'สถิติใหม่!':'สถิติสูงสุด '+gmBests[g]}</div><div class="btns"><button class="btn ghost" data-a="back">กลับซุ้ม</button><button class="btn" data-a="go">เล่นอีกครั้ง</button></div>`)}
function gmBurst(x,y,col,n){for(let i=0;i<n;i++){const a=rnd(0,TAU),v=rnd(60,200);gmParts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,life:0,max:rnd(.35,.7),r:rnd(2.5,5),col})}}

/* ---- ชาวไร่รับผลผลิต ---- */
function gmSpawn(){const bad=Math.random()<.25,pool=bad?GM_BAD:GM_GOOD;
  gmItems.push({k:pool[irnd(0,pool.length-1)],bad,x:rnd(34,GM_W-34),y:-34,vy:gmSpeed+rnd(0,72),a:rnd(-.5,.5),va:rnd(-2,2),done:false})}
function gmUpdate(dt){
  const dir=(gmKeys.ArrowRight||gmKeys.d?1:0)-(gmKeys.ArrowLeft||gmKeys.a?1:0),px=gmF.x;
  if(dir){gmF.ptr=false;gmF.x+=dir*420*dt}else if(gmF.ptr)gmF.x+=(gmF.tx-gmF.x)*Math.min(1,dt*22);
  gmF.x=Math.max(46,Math.min(GM_W-46,gmF.x));gmF.vx=(gmF.x-px)/Math.max(dt,.001);
  gmSpawnT-=dt;if(gmSpawnT<=0){gmSpawn();gmSpawnT=gmInterval}
  gmRamp+=dt;if(gmRamp>=10){gmRamp-=10;gmSpeed+=18;gmInterval=Math.max(25/60,gmInterval-.1)}
  const rim=GM_FY-6;
  for(const it of gmItems){it.y+=it.vy*dt;it.a+=it.va*dt;
    if(!it.done&&it.y+24>=rim&&it.y-24<=rim+36&&Math.abs(it.x-gmF.x)<=GM_FS*.27+12){it.done=true;
      if(it.bad){gmLives--;gmHit++;gmF.pose='oops';gmF.poseT=.6;gmShake=1;gmFlash=1;gmBurst(it.x,rim,'#E8364A',10);gmSfx('land')}
      else{gmScore++;gmGot[it.k]++;gmF.pose='catch';gmF.poseT=.3;gmBurst(it.x,rim,'#FFD23F',9);gmFloats.push({x:it.x,y:rim-30,t:0,tx:'+1'});gmSfx('pop')}}}
  gmItems=gmItems.filter(it=>{const gone=!it.done&&it.y>=GM_H+40;if(gone&&!it.bad)gmMiss++;return!it.done&&!gone});
  if(gmF.poseT>0){gmF.poseT-=dt;if(gmF.poseT<=0)gmF.pose='idle'}
  if(gmLives<=0)gmFinish('life')}
function gmDrawCatch(c){
  for(const it of gmItems){const sp=gmSp[it.k];c.save();c.translate(it.x,it.y);c.rotate(it.a);c.drawImage(sp,-34,-34,68,68);c.restore()}
  const sp=gmSp[gmF.pose==='idle'?'farmer':gmF.pose],tilt=Math.max(-.14,Math.min(.14,gmF.vx*.00045)),sq=gmF.pose==='catch'?1+gmF.poseT*.25:1;
  c.save();c.translate(gmF.x,GM_FY);c.rotate(tilt);c.scale(1/sq,sq);c.drawImage(sp,-GM_FS/2,-GM_FS/2,GM_FS,GM_FS);c.restore()}

/* ---- ยิงผลิตผล (bubble shooter on a honeycomb grid; odd rows sit half a cell right, and the offset flips when a row is added on top) ---- */
const SH_R=20,SH_ROW=SH_R*Math.sqrt(3),SH_ROWS=14,SH_COLS=11,SH_X0=30,SH_Y0=70,SH_SX=GM_W/2,SH_SY=GM_H-48,SH_DANGER=11,SH_ADD=8,SH_V=660;
const SH_TYPES=['tomato','corn','apple','eggplant','carrot'];
const SH_TINT={tomato:'#FFB3B3',corn:'#FFE88A',apple:'#C6EE9A',eggplant:'#D5B8F2',carrot:'#FFC48C'};
let shGrid=[],shOff=0,shCur='tomato',shNxt='corn',shProj=null,shAng=-Math.PI/2,shScore=0,shShots=0,shPops=0,shDrops=0,shFall=[];
const shFilled=(r,c)=>shGrid[r][c]!==null;
const shShift=r=>(r+shOff)%2;
const shCenter=(r,c)=>({x:SH_X0+c*2*SH_R+shShift(r)*SH_R,y:SH_Y0+r*SH_ROW});
function shNeighbors(r,c){const d=shShift(r)===0?[[-1,-1],[-1,0],[0,-1],[0,1],[1,-1],[1,0]]:[[-1,0],[-1,1],[0,-1],[0,1],[1,0],[1,1]];
  return d.map(([a,b])=>[r+a,c+b]).filter(([a,b])=>a>=0&&a<SH_ROWS&&b>=0&&b<SH_COLS)}
function shRnd(){const have=[];for(const row of shGrid)for(const k of row)if(k&&!have.includes(k))have.push(k);const p=have.length?have:SH_TYPES;return p[irnd(0,p.length-1)]}
function shSetup(){shGrid=Array.from({length:SH_ROWS},()=>Array(SH_COLS).fill(null));shOff=0;
  for(let r=0;r<5;r++)for(let c=0;c<SH_COLS;c++)shGrid[r][c]=SH_TYPES[irnd(0,4)];
  shCur=shRnd();shNxt=shRnd();shProj=null;shScore=0;shShots=0;shPops=0;shDrops=0;shFall=[];shAng=-Math.PI/2}
function shFire(){if(shProj||S!=='gmPlay')return;shProj={x:SH_SX,y:SH_SY,vx:Math.cos(shAng),vy:Math.sin(shAng),k:shCur};shCur=shNxt;shNxt=shRnd();shShots++;gmF.pose='catch';gmF.poseT=.3;gmSfx('pop')}
function shAim(e){const r=gmCv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*GM_W,y=(e.clientY-r.top)/r.height*GM_H,dy=Math.min(y-SH_SY,-1);
  shAng=Math.max(-Math.PI+.15,Math.min(-.15,Math.atan2(dy,x-SH_SX)))}
function shHit(x,y){if(y<=SH_Y0-SH_R/2)return true;
  for(let r=0;r<SH_ROWS;r++)for(let c=0;c<SH_COLS;c++){if(!shFilled(r,c))continue;const p=shCenter(r,c);if(Math.hypot(p.x-x,p.y-y)<2*SH_R-4)return true}return false}
function shLand(){let best=null,bd=1e9;const p0=shProj;
  for(let r=0;r<SH_ROWS;r++)for(let c=0;c<SH_COLS;c++){if(shFilled(r,c))continue;if(r!==0&&!shNeighbors(r,c).some(([a,b])=>shFilled(a,b)))continue;
    const p=shCenter(r,c),d=Math.hypot(p.x-p0.x,p.y-p0.y);if(d<bd){bd=d;best=[r,c]}}
  shProj=null;if(!best)return;
  const[r,c]=best;shGrid[r][c]=p0.k;gmSfx('land');
  const popped=shPop(r,c);for(const[a,b]of popped)shGrid[a][b]=null;
  const dropped=shDropFloating();
  if(popped.length){const n=popped.length;let mx=0,my=0;for(const[a,b]of popped){const p=shCenter(a,b);mx+=p.x;my+=p.y;gmBurst(p.x,p.y,SH_TINT[p0.k],5)}
    shPops+=n;shScore+=n*10;gmFloats.push({x:mx/n,y:my/n,t:0,tx:'+'+n*10});gmSfx('pop')}
  if(dropped.length){for(const[a,b]of dropped){const p=shCenter(a,b);shFall.push({x:p.x,y:p.y,vx:rnd(-50,50),vy:rnd(-120,-40),k:shGrid[a][b],a:0,va:rnd(-4,4)});shGrid[a][b]=null}
    shDrops+=dropped.length;shScore+=dropped.length*20;const p=shFall[shFall.length-1];gmFloats.push({x:p.x,y:p.y-20,t:0,tx:'+'+dropped.length*20+' โบนัส'})}
  let over=false;if(shShots%SH_ADD===0){over=shAddRow();gmShake=.8;gmF.pose='oops';gmF.poseT=.5}
  let any=false,low=false;for(let a=0;a<SH_ROWS;a++)for(let b=0;b<SH_COLS;b++)if(shFilled(a,b)){any=true;if(a>=SH_DANGER)low=true}
  if(over||low)gmFinish('over');else if(!any)gmFinish('win')}
function shPop(r,c){const t=shGrid[r][c],seen=new Set([r+','+c]),q=[[r,c]],g=[];
  while(q.length){const[a,b]=q.pop();g.push([a,b]);for(const[x,y]of shNeighbors(a,b)){const k=x+','+y;if(!seen.has(k)&&shGrid[x][y]===t){seen.add(k);q.push([x,y])}}}
  return g.length>=3?g:[]}
function shDropFloating(){const seen=new Set(),q=[];for(let c=0;c<SH_COLS;c++)if(shFilled(0,c)){seen.add('0,'+c);q.push([0,c])}
  while(q.length){const[a,b]=q.pop();for(const[x,y]of shNeighbors(a,b)){const k=x+','+y;if(!seen.has(k)&&shFilled(x,y)){seen.add(k);q.push([x,y])}}}
  const out=[];for(let r=0;r<SH_ROWS;r++)for(let c=0;c<SH_COLS;c++)if(shFilled(r,c)&&!seen.has(r+','+c))out.push([r,c]);return out}
function shAddRow(){const bottom=shGrid.pop(),full=bottom.some(v=>v!==null);shOff^=1;shGrid.unshift(Array.from({length:SH_COLS},()=>SH_TYPES[irnd(0,4)]));return full}
function shUpdate(dt){
  const dir=(gmKeys.ArrowRight||gmKeys.d?1:0)-(gmKeys.ArrowLeft||gmKeys.a?1:0);if(dir)shAng=Math.max(-Math.PI+.15,Math.min(-.15,shAng+dir*1.7*dt));
  if(shProj){const dist=SH_V*dt,n=Math.max(1,Math.ceil(dist/6)),st=dist/n;
    for(let i=0;i<n&&shProj;i++){const p=shProj;p.x+=p.vx*st;p.y+=p.vy*st;
      if(p.x<SH_R){p.x=SH_R;p.vx=-p.vx}else if(p.x>GM_W-SH_R){p.x=GM_W-SH_R;p.vx=-p.vx}
      if(p.y>GM_H+20){shProj=null;break}
      if(shHit(p.x,p.y)){shLand();break}}}
  for(let i=shFall.length-1;i>=0;i--){const f=shFall[i];f.vy+=900*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.a+=f.va*dt;if(f.y>GM_H+40)shFall.splice(i,1)}
  if(gmF.poseT>0){gmF.poseT-=dt;if(gmF.poseT<=0)gmF.pose='idle'}}
function shBall(c,x,y,k,s=1,al=1){c.save();c.globalAlpha=al;c.translate(x,y);c.scale(s,s);c.beginPath();c.arc(0,0,SH_R-1,0,TAU);c.fillStyle=SH_TINT[k];c.fill();c.lineWidth=2.5;c.strokeStyle=INK;c.stroke();
  c.drawImage(gmSp[k],-21,-21,42,42);c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(-8,-10,4.5,2.6,-.6,0,TAU);c.fill();c.restore()}
function shDraw(c){
  const dy=shCenter(SH_DANGER,0).y+SH_R;c.save();c.setLineDash([8,7]);c.lineWidth=3;c.strokeStyle='rgba(232,54,74,.75)';c.beginPath();c.moveTo(0,dy);c.lineTo(GM_W,dy);c.stroke();c.restore();
  for(let r=0;r<SH_ROWS;r++)for(let q=0;q<SH_COLS;q++){if(!shFilled(r,q))continue;const p=shCenter(r,q);shBall(c,p.x,p.y,shGrid[r][q])}
  for(const f of shFall){c.save();c.translate(f.x,f.y);c.rotate(f.a);shBall(c,0,0,f.k);c.restore()}
  // aim dots (one wall bounce), stop at the first ball
  if(S==='gmPlay'&&!shProj){let x=SH_SX,y=SH_SY,vx=Math.cos(shAng),vy=Math.sin(shAng),d=0;c.fillStyle=INK;
    while(d<320){x+=vx*14;y+=vy*14;d+=14;if(x<SH_R){x=2*SH_R-x;vx=-vx}else if(x>GM_W-SH_R){x=2*(GM_W-SH_R)-x;vx=-vx}if(shHit(x,y))break;c.globalAlpha=Math.max(.15,.8-d/400);c.beginPath();c.arc(x,y,3,0,TAU);c.fill()}c.globalAlpha=1}
  // farmer cheers on the left; wooden launcher in the middle; next ball on the right
  {const sp=gmSp[gmF.pose==='idle'?'farmer':gmF.pose];c.drawImage(sp,10,GM_H-150,130,130)}
  c.fillStyle='#B77C3A';c.strokeStyle=INK;c.lineWidth=4;c.beginPath();if(c.roundRect)c.roundRect(SH_SX-40,SH_SY+8,80,30,10);else c.rect(SH_SX-40,SH_SY+8,80,30);c.fill();c.stroke();
  c.fillStyle='#8A5A22';c.fillRect(SH_SX-34,SH_SY+20,68,4);
  c.fillStyle='#B77C3A';c.beginPath();if(c.roundRect)c.roundRect(SH_SX+66,SH_SY+14,52,24,8);else c.rect(SH_SX+66,SH_SY+14,52,24);c.fill();c.stroke();
  c.font='500 13px Mitr,sans-serif';c.textAlign='center';c.fillStyle=INK;c.fillText('ถัดไป',SH_SX+92,SH_SY-14);
  if(shProj)shBall(c,shProj.x,shProj.y,shProj.k);
  shBall(c,SH_SX,SH_SY,shCur);shBall(c,SH_SX+92,SH_SY+2,shNxt,.8)}

/* ---- บี้ศัตรูพืช (whack-a-mole: 3x3 holes; pests +10, crops -5). The pest info lines are copied from the supplied original and are not verified. ---- */
const SM_PESTS={snail:{name:'หอยเชอรี่',info:'หอยเชอรี่กินต้นข้าวอ่อน ถ้าไม่ป้องกันผลผลิตเสียเกินครึ่ง'},grasshopper:{name:'ตั๊กแตนปาทังก้า',info:'ช่วงปี 2525–2530 ตั๊กแตนปาทังก้าบินเข้าไทยเป็นฝูงใหญ่'},fish:{name:'ปลาหมอคางดำ',info:'สัตว์น้ำต่างถิ่น แพร่เร็ว ห้ามนำเข้าโดยไม่ได้รับอนุญาต'}};
const SM_CROPS=['tomato','corn','carrot'],SM_SRC='ที่มาข้อมูล: ONEP และข่าว/งานวิจัยที่ค้นได้',SM_HINT='แตะศัตรูพืชเพื่อกำจัด (ห้ามตีผลผลิต)';
const SM_KEYS=['7','8','9','4','5','6','1','2','3'],SM_KEYS2=['q','w','e','a','s','d','z','x','c'];
const smHoleAt=k=>({x:100+(k%3)*140,y:200+Math.floor(k/3)*130});
let smHoles=[],smScore=0,smKill={snail:0,grasshopper:0,fish:0},smBad=0,smEsc=0,smSpawnT=0,smInfo=null,smMal=null;
function smSetup(){smHoles=Array.from({length:9},(_,k)=>({...smHoleAt(k),it:null}));smScore=0;smKill={snail:0,grasshopper:0,fish:0};smBad=0;smEsc=0;smSpawnT=0;smInfo=null;smMal=null}
function smSpawn(){const e=smHoles.filter(h=>!h.it);if(!e.length)return;const h=e[irnd(0,e.length-1)],pest=Math.random()<.6,pk=Object.keys(SM_PESTS);
  h.it={k:pest?pk[irnd(0,2)]:SM_CROPS[irnd(0,2)],pest,age:0,sm:0}}
function smUpdate(dt){const el=gmPlayed,life=Math.max(.7,1.5-el/60),every=Math.max(.4,.9-el/80);
  smSpawnT+=dt;if(smSpawnT>=every){smSpawnT=0;smSpawn()}
  for(const h of smHoles){const it=h.it;if(!it)continue;
    if(it.sm>0){it.sm-=dt;if(it.sm<=0)h.it=null}else{it.age+=dt;it.life=life;if(it.age>=life){if(it.pest)smEsc++;h.it=null}}}
  if(smMal){smMal.t+=dt;if(smMal.t>.45)smMal=null}}
function smHit(k){const h=smHoles[k];if(!h)return;smMal={x:h.x,y:h.y,t:0};const it=h.it;if(!it||it.sm>0)return;
  it.sm=it.pest?.55:.35;
  if(it.pest){smScore+=10;smKill[it.k]++;smInfo=SM_PESTS[it.k];gmBurst(h.x,h.y-10,'#FFE45C',10);gmFloats.push({x:h.x,y:h.y-50,t:0,tx:'+10'});gmSfx('pop')}
  else{smScore=Math.max(0,smScore-5);smBad++;smInfo={name:'อย่าตีผลผลิต!',info:'ผลผลิตคือรายได้ของชาวไร่ ตีผิดเสียตัวละ 5 คะแนน'};gmFlash=1;gmShake=.7;gmBurst(h.x,h.y-10,'#E8364A',8);gmFloats.push({x:h.x,y:h.y-50,t:0,tx:'-5',col:'#FF8C8C'});gmSfx('land')}}
function smTap(x,y){for(let k=0;k<9;k++){const h=smHoles[k];if(Math.hypot(x-h.x,(y-(h.y+10))*1.2)<62){smHit(k);return}}}
// wrap Thai text: break only where the next character does not need the previous one (no leading vowel before, no combining mark after)
function gmWrap(c,t,w){const out=[];let line='';const lead=/[เแโใไ]/,comb=/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/;
  for(let i=0;i<t.length;i++){const ch=t[i];line+=ch;
    if(c.measureText(line).width>w&&i<t.length-1){let j=line.length-1;while(j>1&&(lead.test(line[j-1])||comb.test(line[j])))j--;out.push(line.slice(0,j));line=line.slice(j)}}
  if(line)out.push(line);return out}
function smDraw(c){
  c.fillStyle='#9A6A3A';c.strokeStyle=INK;c.lineWidth=4;c.beginPath();if(c.roundRect)c.roundRect(16,118,GM_W-32,404,22);else c.rect(16,118,GM_W-32,404);c.fill();c.stroke();
  c.fillStyle='rgba(60,32,10,.18)';for(let i=0;i<8;i++)c.fillRect(26,136+i*48,GM_W-52,8);
  for(const h of smHoles){c.fillStyle='#3B2410';c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.ellipse(h.x,h.y+30,56,21,0,0,TAU);c.fill();c.stroke();
    const it=h.it;
    if(it){let pop=1;if(it.sm>0)pop=1;else{const L=it.life||1.5;pop=Math.min(1,it.age/.15,Math.max(0,(L-it.age)/.15));pop=1-(1-pop)*(1-pop)}
      c.save();c.beginPath();c.rect(h.x-80,h.y-110,160,152);c.clip();
      c.translate(h.x,h.y+30+(1-pop)*80);
      if(it.sm>0&&it.pest){const z=1+Math.max(0,it.sm-.45)*3;c.scale(z,z);c.drawImage(gmSp[it.k+'S'],-61,-95,122,122)}
      else{const sq=it.sm>0?1-Math.min(1,(.35-it.sm)/.1)*.55:1;c.scale(1+(1-sq)*.5,sq);c.drawImage(gmSp[it.k],-46,-80,92,92)}
      c.restore();
      if(it.sm>0){c.font='600 26px Mitr,sans-serif';c.textAlign='center';c.fillStyle='#FFE45C';c.strokeStyle=INK;c.lineWidth=5;c.strokeText('ปั้ง!',h.x+34,h.y-52);c.fillText('ปั้ง!',h.x+34,h.y-52)}}
    c.fillStyle='#B07A44';c.beginPath();c.ellipse(h.x,h.y+30,56,21,0,0,Math.PI);c.fill();c.lineWidth=4;c.stroke();
    if(it&&it.sm<=0){const left=Math.max(0,1-it.age/(it.life||1.5));c.fillStyle='rgba(26,16,51,.35)';c.fillRect(h.x-34,h.y+58,68,6);c.fillStyle=it.pest?'#7BC043':'#FFD23F';c.fillRect(h.x-34,h.y+58,68*left,6)}}
  if(smMal){const t=smMal.t,a=.55-1.4*Math.min(1,t/.16),al=t>.33?1-(t-.33)/.12:1;c.save();c.globalAlpha=al;c.translate(smMal.x+64,smMal.y+78);c.rotate(a);c.drawImage(gmSp.mallet,-85,-153,170,170);c.restore()}
  // info card
  c.fillStyle='rgba(255,244,214,.96)';c.strokeStyle=INK;c.lineWidth=4;c.beginPath();if(c.roundRect)c.roundRect(16,536,GM_W-32,92,16);else c.rect(16,536,GM_W-32,92);c.fill();c.stroke();
  c.fillStyle=INK;c.textAlign='center';
  if(smInfo){c.font='600 18px Mitr,sans-serif';c.fillText(smInfo.name,GM_W/2,560);c.font='500 15px Mitr,sans-serif';const ls=gmWrap(c,smInfo.info,GM_W-70);ls.slice(0,2).forEach((l,i)=>c.fillText(l,GM_W/2,582+i*20))}
  else{c.font='500 17px Mitr,sans-serif';c.fillText(SM_HINT,GM_W/2,578)}
  c.font='500 12px Mitr,sans-serif';c.fillStyle='rgba(26,16,51,.6)';c.fillText(SM_SRC,GM_W/2,619)}

/* ---- shared drawing ---- */
function gmMakeBg(){const w=gmCv.width,h=gmCv.height,k=w/GM_W;gmBg=document.createElement('canvas');gmBg.width=w;gmBg.height=h;const c=gmBg.getContext('2d');c.scale(k,k);
  const sky=c.createLinearGradient(0,0,0,GM_H);sky.addColorStop(0,'#FFF1B8');sky.addColorStop(.55,'#DDF3A6');sky.addColorStop(1,'#A6E08A');c.fillStyle=sky;c.fillRect(0,0,GM_W,GM_H);
  const sg=c.createRadialGradient(400,92,6,400,92,110);sg.addColorStop(0,'rgba(255,240,160,.9)');sg.addColorStop(1,'rgba(255,240,160,0)');c.fillStyle=sg;c.fillRect(280,0,200,230);
  c.lineWidth=4;c.strokeStyle=INK;c.fillStyle='#FFD23F';c.beginPath();c.arc(400,92,30,0,TAU);c.fill();c.stroke();
  for(const[x,y,s]of[[90,110,1],[250,70,.75],[330,190,.6]]){c.fillStyle='#fff';c.beginPath();c.ellipse(x,y,46*s,22*s,0,0,TAU);c.ellipse(x-26*s,y+6*s,26*s,16*s,0,0,TAU);c.ellipse(x+28*s,y+8*s,28*s,16*s,0,0,TAU);c.fill()}
  for(const[x,y,rx,ry,col]of[[90,GM_H-70,190,96,'#7CC86C'],[390,GM_H-60,210,84,'#5FB258']]){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,Math.PI,TAU);c.fill();c.lineWidth=4;c.stroke()}
  c.fillStyle='#8B5A2B';c.fillRect(0,GM_H-10,GM_W,10);c.fillStyle='#6E4521';c.fillRect(0,GM_H-10,GM_W,3);c.fillStyle=INK;c.fillRect(0,GM_H-12,GM_W,3);
  c.fillStyle='#4FAE50';for(let x=14;x<GM_W;x+=34){c.beginPath();c.moveTo(x-6,GM_H-12);c.lineTo(x,GM_H-24-(x*7%9));c.lineTo(x+6,GM_H-12);c.fill()}
  gmBgDirty=false}
function gmHeart(c,x,y,s,full){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,10);c.bezierCurveTo(-22,-4,-10,-22,0,-8);c.bezierCurveTo(10,-22,22,-4,0,10);c.fillStyle=full?'#E8364A':'rgba(26,16,51,.22)';c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();
  if(full){c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(-6,-6,3,2,-.6,0,TAU);c.fill()}c.restore()}
// pill with text; ax is the x anchor (align 'l' | 'c' | 'r')
function gmPill(c,t,ax,al,hot){c.font='600 22px Mitr,sans-serif';const w=c.measureText(t).width+26,x=al==='r'?ax-w:al==='c'?ax-w/2:ax;
  c.beginPath();if(c.roundRect)c.roundRect(x,10,w,38,14);else c.rect(x,10,w,38);c.fillStyle=hot?'#FF8C8C':'#FFF4D6';c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();
  c.fillStyle=INK;c.textAlign='center';c.textBaseline='middle';c.fillText(t,x+w/2,30);c.textBaseline='alphabetic'}
function gmDraw(dt){if(!gmEl||gmEl.style.display==='none')return;const c=gmG,k=gmK;if(gmBgDirty)gmMakeBg();
  c.setTransform(1,0,0,1,0,0);c.drawImage(gmBg,0,0);c.setTransform(k,0,0,k,0,0);
  if(gmShake>0){gmShake=Math.max(0,gmShake-dt*3);c.translate(rnd(-1,1)*7*gmShake,rnd(-1,1)*5*gmShake)}
  if(gmCur==='catch')gmDrawCatch(c);else if(gmCur==='shoot')shDraw(c);else smDraw(c);
  for(let i=gmParts.length-1;i>=0;i--){const p=gmParts[i];p.life+=dt;if(p.life>=p.max){gmParts.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=360*dt;c.globalAlpha=1-p.life/p.max;c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.r,0,TAU);c.fill()}
  c.globalAlpha=1;
  for(let i=gmFloats.length-1;i>=0;i--){const f=gmFloats[i];f.t+=dt;if(f.t>.9){gmFloats.splice(i,1);continue}c.globalAlpha=1-f.t/.9;c.font='600 28px Mitr,sans-serif';c.textAlign='center';c.lineWidth=6;c.strokeStyle=INK;c.lineJoin='round';c.strokeText(f.tx,f.x,f.y-f.t*50);c.fillStyle=f.col||'#FFE45C';c.fillText(f.tx,f.x,f.y-f.t*50)}
  c.globalAlpha=1;c.setTransform(k,0,0,k,0,0);
  if(gmFlash>0){gmFlash=Math.max(0,gmFlash-dt*2.4);c.fillStyle=`rgba(232,54,74,${gmFlash*.3})`;c.fillRect(0,0,GM_W,GM_H)}
  if(gmCur==='catch'){for(let i=0;i<3;i++)gmHeart(c,28+i*34,28,1,i<gmLives);gmPill(c,'คะแนน '+gmScore,GM_W-12,'r')}
  else if(gmCur==='shoot'){gmPill(c,'ยิง '+shShots,12,'l');gmPill(c,'คะแนน '+shScore,GM_W-12,'r')}
  else{gmPill(c,'กำจัด '+(smKill.snail+smKill.grasshopper+smKill.fish),12,'l');gmPill(c,'คะแนน '+smScore,GM_W-12,'r')}
  gmPill(c,'เหลือ '+gmTime(gmLeft),GM_W/2+(gmCur==='catch'?-4:gmCur==='shoot'?6:10),'c',S==='gmPlay'&&gmLeft<=10&&Math.floor(gmLeft*2)%2===0)}
function gmFit(){if(!gmEl)return;gmEl.style.display='flex';const tw=$('#titleWrap').getBoundingClientRect(),top=Math.max(96,Math.round(tw.bottom)+4);gmEl.style.top=top+'px';
  const ph=$('#gpick').offsetHeight+8,sc=Math.max(.3,Math.min((cssW-24)/GM_W,(cssH-top-ph-26)/GM_H)),w=Math.round(GM_W*sc),h=Math.round(GM_H*sc),d=Math.min(devicePixelRatio||1,2);
  gmCv.style.width=w+'px';gmCv.style.height=h+'px';gmCv.width=Math.round(w*d);gmCv.height=Math.round(h*d);gmK=gmCv.width/GM_W;gmBgDirty=true}
function gmInit(){if(gmEl)return;gmEl=document.createElement('div');gmEl.id='gm';
  gmEl.innerHTML='<div class="seg" id="gpick"></div><div id="gbox"><canvas id="gcv"></canvas><div id="gover"></div></div>';$('#app').appendChild(gmEl);gmCv=$('#gcv');gmG=gmCv.getContext('2d');
  $('#gpick').innerHTML=GM_GAMES.map(g=>`<button data-g="${g.k}"${g.ok?'':' disabled'}>${g.th}${g.ok?'':'<small>เร็ว ๆ นี้</small>'}</button>`).join('');
  $('#gpick').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||b.dataset.g===gmCur)return;e.stopPropagation();SFX.init();SFX.pop();gmCur=b.dataset.g;gmTitle();gmReady()});
  const px=e=>{const r=gmCv.getBoundingClientRect();return(e.clientX-r.left)/r.width*GM_W};
  gmCv.addEventListener('pointerdown',e=>{e.stopPropagation();SFX.init();
    if(gmCur==='shoot'){if(S==='gmPlay'){shAim(e);shFire()}return}
    if(gmCur==='smash'){if(S==='gmPlay'){const r=gmCv.getBoundingClientRect();smTap((e.clientX-r.left)/r.width*GM_W,(e.clientY-r.top)/r.height*GM_H)}return}
    gmF.tx=px(e);gmF.ptr=true;try{gmCv.setPointerCapture(e.pointerId)}catch(_){}});
  gmCv.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'&&!e.buttons)return;
    if(gmCur==='shoot'){if(S==='gmPlay')shAim(e)}else if(gmCur==='catch'){gmF.tx=px(e);gmF.ptr=true}});
  $('#gover').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();SFX.init();SFX.pop();if(b.dataset.a==='back')goHub();else gmBegin()});
  addEventListener('keyup',e=>{gmKeys[gmKey(e)]=false});addEventListener('blur',()=>{for(const k in gmKeys)gmKeys[k]=false})}
function gmHide(){if(gmEl)gmEl.style.display='none';for(const k in gmKeys)gmKeys[k]=false}
BOOTH.games={no3d:true,readStates:['gmOver'],layout(){if(gmEl&&mode==='games')gmFit()},
  start(){gmInit();gmBake();setCSS({main:'#4FAE50',light:'#E8FFB8',bg1:'#0E2A1A',bg2:'#2F7A3A'});gsap.set('#titleWrap',{autoAlpha:1,y:0});hush();gmTitle();
    gmFit();gmReady()},
  tap(){if(S==='gmReady'||S==='gmOver')gmBegin()},again(){},
  keydown(e){const k=gmKey(e);if(gmCur==='smash'&&S==='gmPlay'){let i=SM_KEYS.indexOf(k);if(i<0)i=SM_KEYS2.indexOf(k);if(i>=0){smHit(i);e.preventDefault();return true}}
    if(k==='ArrowLeft'||k==='ArrowRight'||k==='a'||k==='d'){gmKeys[k]=true;e.preventDefault();return true}
    if(k==='Enter'||k===' '){if(S==='gmReady'||S==='gmOver')gmBegin();else if(S==='gmPlay'&&gmCur==='shoot'){e.preventDefault();shFire()}return true}return false},
  resize(){if(mode==='games')gmFit()},
  hide:gmHide,leave:gmHide,stop(){},
  frame(dt){if(S==='gmPlay'){gmLeft-=dt;gmPlayed+=dt;if(gmCur==='catch')gmUpdate(dt);else if(gmCur==='shoot')shUpdate(dt);else smUpdate(dt);if(S==='gmPlay'&&gmLeft<=0){gmLeft=0;gmFinish('time')}}gmDraw(dt)}};

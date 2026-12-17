/* Buzz Tarot · games.js — ซุ้มเกม (booth, loaded on first entry by loadBooth()): farm mini-games on a 2D canvas.
   The objects are the site's 3D toon models baked into sprites (gsBake), so the games look like the booths. Three timed games: catcher, shooter, pest smasher. */
if(typeof BUILD==='undefined'||BUILD!=='03224d3875'){window.__stale=1;throw new Error('booth file is from a newer deploy; reloading')}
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
GS_OBJ.farmer=g=>gsFarmer(g,'idle');const gsBack=(g,pose,t)=>{const h=new THREE.Group();gsFarmer(h,pose);h.rotation.y=Math.PI+t;g.add(h)};GS_OBJ.farmerBackIdle=g=>gsBack(g,'idle',.3);GS_OBJ.farmerBackCatch=g=>gsBack(g,'catch',.3);GS_OBJ.farmerBackOops=g=>gsBack(g,'oops',.3);GS_OBJ.farmerCatch=g=>gsFarmer(g,'catch');GS_OBJ.farmerOops=g=>gsFarmer(g,'oops');
GS_OBJ.honey=g=>{const amber=toonMat('#FFB300'),deep=toonMat('#E08A00'),hi=toonMat('#FFF2B0');
  mk(sph(1,24,18),amber,[0,-.12,0],[.5,.5,.5],null,g);mk(new THREE.ConeGeometry(.34,.62,20),amber,[0,.38,0],null,null,g);
  mk(sph(1,10,8),hi,[-.16,-.04,.4],[.1,.17,.05],[0,0,.4],g);mk(sph(1,12,8),deep,[0,-.5,.1],[.34,.07,.34],null,g)};
// flying bee: wing = wing angle (up / down), pose = 'fly' | 'yum' | 'oops'
function gsBeeFly(g,wing,pose){const bee=beeMascot(g,[0,-.82,0],0,.98,1,()=>{});
  const arms=bee.sq.children.filter(c=>c.userData&&c.userData.s&&Math.abs(c.position.y-.72)<.01),aa=pose==='oops'?[-.6,.95]:[-1.0,.55];
  arms.forEach(a=>a.rotation.set(aa[0],0,a.userData.s*aa[1]));
  bee.eyesSet(pose==='oops'?'wide':pose==='yum'?'happy':'open');bee.mouth(pose==='oops'?'o':pose==='yum'?'grin':'smile');
  bee.wings.forEach(w=>{w.rotation.z=-w.userData.s*wing})}
GS_OBJ.beeUp=g=>gsBeeFly(g,.95,'fly');GS_OBJ.beeDn=g=>gsBeeFly(g,-.05,'fly');GS_OBJ.beeYum=g=>gsBeeFly(g,.6,'yum');GS_OBJ.beeOops=g=>gsBeeFly(g,.5,'oops');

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
/* ---- light and shade: the sun is top-right, so shadows fall down-left. Static shading is baked once per canvas size (gmCache); per frame it costs a few drawImage calls, no shadowBlur. ---- */
let gmGen=0,gmBlobC=null;const gmLay={};
function gmCache(key,w,h,fn){const L=gmLay[key];if(L&&L.g===gmGen)return L.c;const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*gmK));c.height=Math.max(1,Math.round(h*gmK));const x=c.getContext('2d');x.scale(gmK,gmK);fn(x);gmLay[key]={c,g:gmGen};return c}
function gmShadow(c,x,y,w,h,a){if(!gmBlobC){const b=gmBlobC=document.createElement('canvas');b.width=128;b.height=64;const bx=b.getContext('2d');bx.scale(1,.5);const g=bx.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(24,12,44,.8)');g.addColorStop(.55,'rgba(24,12,44,.38)');g.addColorStop(1,'rgba(24,12,44,0)');bx.fillStyle=g;bx.fillRect(0,0,128,128)}
  const pa=c.globalAlpha;c.globalAlpha=pa*a;c.drawImage(gmBlobC,x-w/2,y-h/2,w,h);c.globalAlpha=pa}
function gmVigBake(x){const g=x.createRadialGradient(GM_W*.64,GM_H*.28,GM_H*.22,GM_W/2,GM_H/2,GM_H*.8);g.addColorStop(0,'rgba(255,236,170,.12)');g.addColorStop(.55,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(20,10,50,.34)');x.fillStyle=g;x.fillRect(0,0,GM_W,GM_H)}
const GM_W=480,GM_H=640,GM_FY=GM_H-78,GM_FS=170;
const GM_GOOD=['tomato','corn'],GM_BAD=['grasshopper','snail','fish'];
const GM_GAMES=[{k:'catch',th:'ชาวไร่รับผลผลิต',en:'HARVEST CATCH',ok:true},{k:'shoot',th:'ยิงผลิตผล',en:'FRUIT SHOOTER',ok:true},{k:'smash',th:'บี้ศัตรูพืช',en:'PEST SMASH',ok:true},{k:'match',th:'จับคู่ผลผลิต',en:'HARVEST MATCH',ok:true},{k:'run',th:'รันนี่',en:'RANNEE',ok:true},{k:'fly',th:'ผึ้งบินเก็บน้ำหวาน',en:'HONEY FLIGHT',ok:true}];
const GM_TIME={catch:60,shoot:90,smash:45,match:60,run:120,fly:60};
const GM_RANK={fly:[[300,'ผึ้งหัดบิน'],[700,'ผึ้งนักเก็บน้ำหวาน'],[1300,'ผึ้งนักบินฝีมือดี'],[1e9,'ราชินีน้ำหวาน']],catch:[[10,'ชาวไร่มือใหม่'],[25,'ชาวไร่ฝีมือดี'],[45,'ชาวไร่เทพ'],[1e9,'ราชาแห่งไร่']],shoot:[[300,'มือใหม่หัดยิง'],[800,'นักยิงผลผลิต'],[1600,'เซียนสวนผลไม้'],[1e9,'ราชาแห่งสวน']],smash:[[100,'มือใหม่หัดบี้'],[200,'นักกำจัดศัตรูพืช'],[300,'เซียนบี้'],[1e9,'ผู้พิทักษ์แปลงนา']],match:[[500,'มือใหม่หัดเก็บ'],[1200,'คนสวนฝีมือดี'],[2200,'เซียนเก็บเกี่ยว'],[1e9,'ราชาแห่งผลผลิต']],run:[[400,'นักวิ่งหน้าใหม่'],[900,'นักวิ่งคล่องแคล่ว'],[1600,'เซียนวิ่งหนี'],[1e9,'ราชาแห่งแปลงผัก']]};
let gmEl=null,gmCv=null,gmG=null,gmK=1,gmSp=null,gmBg=null,gmBgDirty=true,gmIcons={};
const gmKeys={};
let gmCur='catch',gmLeft=60,gmPlayed=0,gmParts=[],gmFloats=[],gmShake=0,gmFlash=0,gmBests={catch:0,shoot:0,smash:0,match:0,run:0,fly:0};
let gmF={x:GM_W/2,tx:GM_W/2,ptr:false,pose:'idle',poseT:0,vx:0};
let gmItems=[],gmScore=0,gmLives=3,gmSpawnT=0,gmInterval=70/60,gmSpeed=132,gmRamp=0,gmGot={tomato:0,corn:0},gmHit=0,gmMiss=0;
try{gmBests.catch=+localStorage.getItem('buzzCatchBest')||0;gmBests.shoot=+localStorage.getItem('buzzShootBest')||0;gmBests.smash=+localStorage.getItem('buzzSmashBest')||0;gmBests.match=+localStorage.getItem('buzzMatchBest')||0;gmBests.run=+localStorage.getItem('buzzRanNeeBest')||0;gmBests.fly=+localStorage.getItem('buzzHoneyFlightBest')||0}catch(e){}
const gmKey=e=>e.key.length===1?e.key.toLowerCase():e.key;
function gmSfx(n,...a){try{if(SFX[n])SFX[n](...a)}catch(e){}}
/* Each game bakes only the sprites it draws, when it is opened, and drops them again on the way back to the lobby. */
const GM_BK={tomato:['tomato',160,2.4],corn:['corn',160,2.4],apple:['apple',160,2.4],eggplant:['eggplant',160,2.4],carrot:['carrot',160,2.4],grasshopper:['grasshopper',160,2.4],snail:['snail',160,2.4],fish:['fish',160,2.4],
  honey:['honey',120,1.9],bfUp:['beeUp',240,2.7],bfDn:['beeDn',240,2.7],bfYum:['beeYum',240,2.7],bfOops:['beeOops',240,2.7],mallet:['mallet',200,3.1],snailS:['snailS',210,3.2],grasshopperS:['grasshopperS',210,3.2],fishS:['fishS',210,3.2],
  farmer:['farmer',300,2.7],catch:['farmerCatch',300,2.7],oops:['farmerOops',300,2.7],rbIdle:['farmerBackIdle',300,2.7],rbCatch:['farmerBackCatch',300,2.7],rbOops:['farmerBackOops',300,2.7]};
const GM_SET={catch:['farmer','catch','oops','tomato','corn','grasshopper','snail','fish'],shoot:['farmer','catch','oops','tomato','corn','apple','eggplant','carrot'],smash:['mallet','snail','grasshopper','fish','snailS','grasshopperS','fishS','tomato','corn','carrot'],
  match:['tomato','corn','apple','eggplant','carrot'],run:['rbIdle','rbCatch','rbOops','tomato','corn','carrot','grasshopper','snail','fish'],fly:['honey','bfUp','bfDn','bfYum','bfOops']};
const GM_CARD={catch:['🧺','รับผลผลิตใส่กระบุง หลบศัตรูพืช'],shoot:['🎯','ยิงผลผลิตให้ติดกัน 3 ลูก'],smash:['🔨','ตีศัตรูพืชที่โผล่จากหลุม'],match:['🧩','สลับผลไม้ เรียง 3 ชิ้นขึ้นไป'],run:['🏃','วิ่งขึ้นเนิน เก็บผลผลิต กระโดดข้ามสิ่งกีดขวาง'],fly:['🐝','แตะให้ผึ้งบิน เก็บน้ำหวาน หลบกิ่งไม้']};
let gmView='lobby';
function gmBake(g){if(!gmSp)gmSp={};for(const k of GM_SET[g]||[]){if(!gmSp[k]){const[n,sz,ex]=GM_BK[k];gmSp[k]=gsBake(n,{size:sz,extent:ex})[0]}}}
function gmFree(){gmSp={};gmIcons={};for(const k in gmLay)delete gmLay[k];gmGen++;gmBg=null;gmBgDirty=true;gmParts=[];gmFloats=[];gmItems=[]}
function gmLobby(){if(!gmEl)return;S='gmLobby';gmView='lobby';gmFree();for(const k in gmKeys)gmKeys[k]=false;
  $('#globby').innerHTML=GM_GAMES.filter(g=>g.ok).map(g=>{const c=GM_CARD[g.k],b=gmBests[g.k];return`<button class="gcard" data-g="${g.k}"><i>${c[0]}</i><b>${g.th}</b><span>${c[1]}</span><small>${b?'สถิติ '+b:'ยังไม่เคยเล่น'}</small></button>`}).join('');
  $('#globby').style.display='grid';$('#gpick').style.display='none';$('#gbox').style.display='none';$('#gover').style.display='none';smash('FARM GAMES','เลือกเกมที่อยากเล่น');gmFit()}
function gmOpen(k){gmCur=k;gmView='game';$('#globby').style.display='none';$('#gpick').style.display='flex';$('#gbox').style.display='block';gmBake(k);gmTitle();gmFit();gmReady()}
function gmIcon(k){return gmIcons[k]||(gmIcons[k]=gmSp[k].toDataURL())}
function gmPanel(html){const p=$('#gover');p.innerHTML=html;p.style.display='flex'}
const gmImgs=a=>`<div class="ico">${a.map(k=>`<img src="${gmIcon(k)}" alt="">`).join('')}</div>`;
const gmTime=t=>{t=Math.max(0,Math.ceil(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
function gmTitle(){gmBgDirty=true;const g=GM_GAMES.find(x=>x.k===gmCur);smash(g.en,g.th);for(const b of document.querySelectorAll('#gpick button'))b.classList.toggle('on',b.dataset.g===gmCur)}
function gmReady(){S='gmReady';gmItems=[];gmParts=[];gmFloats=[];gmF.pose='idle';gmLeft=GM_TIME[gmCur];gmPlayed=0;gmScore=0;gmLives=3;shScore=0;
  const lim=`<div>จับเวลา ${GM_TIME[gmCur]} วินาที เล่นให้ได้คะแนนสูงสุด</div>`;
  if(gmCur==='catch')gmPanel(`<b>ชาวไร่รับผลผลิต</b><div>ลากนิ้ว เลื่อนเมาส์ หรือกด ← → เพื่อเลื่อนน้องผึ้ง</div>${gmImgs(GM_GOOD)}<div>รับผลผลิตใส่กระบุง</div>${gmImgs(GM_BAD)}<div>หลบศัตรูพืช โดนแล้วเสียหัวใจ 1 ดวง</div>${lim}<div class="btns one"><button class="btn" data-a="go">เริ่มเล่น</button></div>`);
  else if(gmCur==='shoot'){shSetup();gmPanel(`<b>ยิงผลิตผล</b><div>เล็งด้วยเมาส์ นิ้ว หรือกด ← → แล้วแตะหรือกดเว้นวรรคเพื่อยิง</div>${gmImgs(SH_TYPES)}<div>ยิงให้ผลผลิตชนิดเดียวกันติดกัน 3 ลูกขึ้นไปเพื่อเก็บเกี่ยว ลูกที่หลุดลอยจะได้โบนัส</div>${lim}<div class="btns one"><button class="btn" data-a="go">เริ่มเล่น</button></div>`)}else if(gmCur==='smash'){smSetup();gmPanel(`<b>บี้ศัตรูพืช</b><div>แตะศัตรูพืชที่โผล่ออกมาจากหลุมก่อนมันหนีไป กำจัดได้ตัวละ 10 คะแนน</div>${gmImgs(GM_BAD)}<div>ห้ามตีผลผลิต! ตีผิดเสียตัวละ 5 คะแนน</div>${gmImgs(['tomato','corn','carrot'])}<div>บนคอมพิวเตอร์กดเลข 1–9 หรือ Q W E / A S D / Z X C ตามตำแหน่งหลุมได้</div>${lim}<div class="btns one"><button class="btn" data-a="go">เริ่มเล่น</button></div>`)}else if(gmCur==='run'){rnSetup();gmPanel(`<b>รันนี่</b><div>น้องผึ้งวิ่งไปข้างหน้า 3 เลน กด ← → หรือ A D เปลี่ยนเลน บนมือถือปัดซ้ายขวาหรือแตะครึ่งซ้าย/ขวาของจอ ถนนมีเนินขึ้นลง ขึ้นเนินช้าลง ลงเนินเร็วขึ้น</div>${gmImgs(RN_CROPS)}<div>วิ่งผ่านผลผลิตเพื่อเก็บ ได้ชิ้นละ 10 คะแนน เก็บต่อเนื่องทุก 5 ชิ้นคะแนนคูณเพิ่ม สูงสุด x3</div>${gmImgs(GM_BAD)}<div>หลบศัตรูพืช! โดนแล้วเสียหัวใจ 1 ดวง เสีย 15 คะแนน และคอมโบหาย ครบ 3 ดวงเกมจบ กด ↑ หรือเว้นวรรค (มือถือปัดขึ้น) เพื่อกระโดดข้ามศัตรูพืชและท่อนไม้ที่ขวางทั้งถนน</div><div>รถพ่วงฟาร์ม! วิ่งขึ้นทางลาดไม้ไปบนรถพ่วงได้ บนพื้นรถมีผลผลิตให้เก็บ แต่ถ้าชนฟางมัดหน้ารถพ่วงตรงๆ เสียหัวใจ 1 ดวงและถูกเด้งไปเลนข้าง</div><div>เก็บลูกปีกทอง น้องผึ้งจะบินสูงยาวๆ ไม่ชนอะไรเลย เก็บผลผลิตกลางอากาศได้ แล้วค่อยร่อนลง</div>${lim}<div class="btns one"><button class="btn" data-a="go">เริ่มเล่น</button></div>`)}else if(gmCur==='fly'){hfSetup();gmPanel(`<b>ผึ้งบินเก็บน้ำหวาน</b><div>แตะหน้าจอ คลิกเมาส์ หรือกดเว้นวรรค (หรือ ↑ / W) เพื่อกระพือปีกให้ผึ้งบินขึ้น ถ้าไม่แตะผึ้งจะตกลง</div>${gmImgs(['bfUp','honey'])}<div>เก็บหยดน้ำหวานได้หยดละ 10 คะแนน เก็บติดกัน 5 หยดคะแนนคูณขึ้น สูงสุด ×3 บินผ่านช่องกิ่งไม้ได้อีก 5 คะแนน</div><div>ชนกิ่งไม้หรือพื้นเสียหัวใจ 1 ดวง หัวใจหมดเกมจบ</div>${lim}<div class="btns one"><button class="btn" data-a="go">เริ่มเล่น</button></div>`)}else{mtSetup();gmPanel(`<b>จับคู่ผลผลิต</b><div>แตะผลผลิต 2 ช่องที่ติดกันเพื่อสลับ หรือลากนิ้วสลับ ให้ชนิดเดียวกันเรียงกัน 3 ชิ้นขึ้นไป</div>${gmImgs(SH_TYPES)}<div>เรียง 4 ชิ้นขึ้นไปจะได้ผลไม้พิเศษที่เรืองแสงกะพริบ ลองจับคู่หรือสลับมันดู แล้วจะรู้เอง เรียง 4-5 ชิ้นยังได้เวลาเพิ่ม 2-4 วินาที</div><div>บนคอมพิวเตอร์ใช้ลูกศรเลื่อน กดเว้นวรรคเลือก แล้วกดลูกศรเพื่อสลับ</div>${lim}<div class="btns one"><button class="btn" data-a="go">เริ่มเล่น</button></div>`)}}
function gmBegin(){gmParts=[];gmFloats=[];gmShake=0;gmFlash=0;gmLeft=GM_TIME[gmCur];gmPlayed=0;gmF.pose='idle';gmF.poseT=0;
  if(gmCur==='catch'){gmItems=[];gmScore=0;gmLives=3;gmSpawnT=.4;gmInterval=70/60;gmSpeed=132;gmRamp=0;gmGot={tomato:0,corn:0};gmHit=0;gmMiss=0;gmF.x=gmF.tx=GM_W/2}
  else if(gmCur==='shoot')shSetup();
  else if(gmCur==='smash')smSetup();
  else if(gmCur==='run')rnSetup();
  else if(gmCur==='fly')hfSetup();
  else mtSetup();
  S='gmPlay';$('#gover').style.display='none'}
function gmRank(g,s){return GM_RANK[g].find(r=>s<r[0])[1]}
function gmFinish(why){if(S!=='gmPlay')return;S='gmOver';const g=gmCur;let score=g==='catch'?gmScore:g==='shoot'?shScore:g==='smash'?smScore:g==='run'?rnScore:g==='fly'?hfScore:mtScore,bonus=0;
  if(g==='shoot'&&why==='win'){bonus=Math.round(gmLeft)*5;score+=bonus;shScore=score}
  const isNew=score>gmBests[g]&&score>0;if(isNew){gmBests[g]=score;try{localStorage.setItem({catch:'buzzCatchBest',shoot:'buzzShootBest',smash:'buzzSmashBest',match:'buzzMatchBest',run:'buzzRanNeeBest',fly:'buzzHoneyFlightBest'}[g],score)}catch(e){}}
  gmSfx('rise');
  let title,chips;
  if(g==='catch'){title=why==='time'?'หมดเวลา!':'หัวใจหมดแล้ว';
    chips=[['มะเขือเทศ',gmGot.tomato,'tomato'],['ข้าวโพด',gmGot.corn,'corn'],['โดนศัตรูพืช',gmHit,'grasshopper'],['ผลผลิตตกพื้น',gmMiss,null]]}
  else if(g==='shoot'){title=why==='win'?'เก็บผลผลิตหมดแล้ว!':why==='over'?'ผลผลิตล้นไร่!':'หมดเวลา!';
    chips=[['เก็บเกี่ยวได้',shPops+' ลูก',null],['ลูกหลุดลอย',shDrops+' ลูก',null],['ยิงทั้งหมด',shShots+' ครั้ง',null],[why==='win'?'โบนัสเวลา':'เวลาที่เล่น',why==='win'?'+'+bonus:gmTime(Math.round(gmPlayed)),null]]}
  else if(g==='smash'){title='หมดเวลา!';chips=[['หอยเชอรี่',smKill.snail,'snail'],['ตั๊กแตน',smKill.grasshopper,'grasshopper'],['ปลาหมอคางดำ',smKill.fish,'fish'],['ตีผลผลิตพลาด',smBad,'tomato']]}
  else if(g==='run'){title=why==='time'?'หมดเวลา!':'หัวใจหมดแล้ว';chips=[['มะเขือเทศ',rnGot.tomato,'tomato'],['ข้าวโพด',rnGot.corn,'corn'],['แครอท',rnGot.carrot,'carrot'],['โดนศัตรูพืช',rnHit,'grasshopper']]}
  else if(g==='fly'){title=why==='time'?'หมดเวลา!':'หัวใจหมดแล้ว';chips=[['น้ำหวาน',hfHoney+' หยด','honey'],['ผ่านกิ่งไม้',hfPassed+' ช่อง',null],['ติดกันสูงสุด',hfBestStreak+' หยด',null],['ชนกิ่งไม้',hfHits+' ครั้ง',null]]}
  else{title='หมดเวลา!';chips=[['จับคู่ได้',mtMatches+' ครั้ง',null],['คอมโบสูงสุด','x'+mtMaxCombo,null],['เก็บได้',mtTiles+' ชิ้น',null],['ไอเทมพิเศษ',mtMade+' ชิ้น',null]]}
  gmPanel(`<b>${title}</b><div class="rank">${gmRank(g,score)}</div><div class="big">${score}<small>คะแนน</small></div><div class="stats">${chips.map(c=>`<div>${c[2]?`<img src="${gmIcon(c[2])}" alt="">`:''}<span>${c[0]}</span><b>${c[1]}</b></div>`).join('')}</div><div class="${isNew?'new':''}">${isNew?'สถิติใหม่!':'สถิติสูงสุด '+gmBests[g]}</div><div class="btns"><button class="btn ghost" data-a="back">เลือกเกมอื่น</button><button class="btn" data-a="go">เล่นอีกครั้ง</button></div>`)}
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
  gmShadow(c,gmF.x-12,GM_H-26,128,26,.5);
  for(const it of gmItems){const f=Math.max(0,Math.min(1,it.y/GM_FY));gmShadow(c,it.x-6,GM_H-24,16+f*30,6+f*10,.12+f*.28)}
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
function shBallSp(k){const W=2*SH_R+8;return gmCache('b'+k,W,W,c=>{c.translate(W/2,W/2);
  c.beginPath();c.arc(0,0,SH_R-1,0,TAU);c.fillStyle=SH_TINT[k];c.fill();c.drawImage(gmSp[k],-21,-21,42,42);
  const g=c.createRadialGradient(6,-8,2,0,0,SH_R);g.addColorStop(0,'rgba(255,255,255,.4)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(20,10,50,.4)');c.beginPath();c.arc(0,0,SH_R-1,0,TAU);c.fillStyle=g;c.fill();
  c.lineWidth=2.5;c.strokeStyle=INK;c.stroke();c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.ellipse(8,-10,4.5,2.6,.6,0,TAU);c.fill()})}
function shBall(c,x,y,k,s=1,al=1){c.save();c.globalAlpha=al;c.translate(x,y);c.scale(s,s);gmShadow(c,-4,SH_R-5,SH_R*1.9,SH_R*.7,.34);const W=2*SH_R+8;c.drawImage(shBallSp(k),-W/2,-W/2,W,W);c.restore()}
function shDraw(c){
  const dy=shCenter(SH_DANGER,0).y+SH_R;c.save();c.setLineDash([8,7]);c.lineWidth=3;c.strokeStyle='rgba(232,54,74,.75)';c.beginPath();c.moveTo(0,dy);c.lineTo(GM_W,dy);c.stroke();c.restore();
  for(let r=0;r<SH_ROWS;r++)for(let q=0;q<SH_COLS;q++){if(!shFilled(r,q))continue;const p=shCenter(r,q);shBall(c,p.x,p.y,shGrid[r][q])}
  for(const f of shFall){c.save();c.translate(f.x,f.y);c.rotate(f.a);shBall(c,0,0,f.k);c.restore()}
  // aim dots (one wall bounce), stop at the first ball
  if(S==='gmPlay'&&!shProj){let x=SH_SX,y=SH_SY,vx=Math.cos(shAng),vy=Math.sin(shAng),d=0;c.fillStyle=INK;
    while(d<320){x+=vx*14;y+=vy*14;d+=14;if(x<SH_R){x=2*SH_R-x;vx=-vx}else if(x>GM_W-SH_R){x=2*(GM_W-SH_R)-x;vx=-vx}if(shHit(x,y))break;c.globalAlpha=Math.max(.15,.8-d/400);c.beginPath();c.arc(x,y,3,0,TAU);c.fill()}c.globalAlpha=1}
  // farmer cheers on the left; wooden launcher in the middle; next ball on the right
  {const sp=gmSp[gmF.pose==='idle'?'farmer':gmF.pose];gmShadow(c,72,GM_H-30,104,22,.45);c.drawImage(sp,10,GM_H-150,130,130)}
  gmShadow(c,SH_SX-8,SH_SY+42,112,22,.42);gmShadow(c,SH_SX+86,SH_SY+42,70,16,.36);
  c.fillStyle='#B77C3A';c.strokeStyle=INK;c.lineWidth=4;c.beginPath();if(c.roundRect)c.roundRect(SH_SX-40,SH_SY+8,80,30,10);else c.rect(SH_SX-40,SH_SY+8,80,30);c.fill();c.stroke();
  c.fillStyle='#8A5A22';c.fillRect(SH_SX-34,SH_SY+20,68,4);c.fillStyle='rgba(255,232,180,.55)';c.fillRect(SH_SX-34,SH_SY+12,68,3);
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
function smBake(x){
  mtRR(x,10,130,GM_W-32,404,22);x.fillStyle='rgba(20,10,40,.34)';x.fill();
  mtRR(x,16,118,GM_W-32,404,22);let g=x.createLinearGradient(0,118,0,522);g.addColorStop(0,'#BC8A53');g.addColorStop(1,'#8A5A2C');x.fillStyle=g;x.fill();
  x.save();x.clip();x.fillStyle='rgba(60,32,10,.16)';for(let i=0;i<8;i++)x.fillRect(26,136+i*48,GM_W-52,8);
  g=x.createRadialGradient(440,120,10,440,120,400);g.addColorStop(0,'rgba(255,236,170,.4)');g.addColorStop(1,'rgba(255,236,170,0)');x.fillStyle=g;x.fillRect(0,100,GM_W,440);
  g=x.createLinearGradient(0,430,0,522);g.addColorStop(0,'rgba(40,20,5,0)');g.addColorStop(1,'rgba(40,20,5,.32)');x.fillStyle=g;x.fillRect(0,430,GM_W,100);x.restore();
  x.lineWidth=4;x.strokeStyle=INK;mtRR(x,16,118,GM_W-32,404,22);x.stroke();x.lineWidth=3;x.strokeStyle='rgba(255,232,175,.5)';mtRR(x,22,124,GM_W-44,392,17);x.stroke();
  for(const h of smHoles0()){
    x.beginPath();x.ellipse(h.x-3,h.y+35,68,27,0,0,TAU);x.fillStyle='rgba(50,26,8,.32)';x.fill();
    x.beginPath();x.ellipse(h.x,h.y+29,65,25,0,0,TAU);x.fillStyle='#C99159';x.fill();x.lineWidth=2;x.strokeStyle='rgba(60,32,10,.5)';x.stroke();
    g=x.createLinearGradient(0,h.y+9,0,h.y+51);g.addColorStop(0,'#100702');g.addColorStop(1,'#4C2C14');x.beginPath();x.ellipse(h.x,h.y+30,56,21,0,0,TAU);x.fillStyle=g;x.fill();x.lineWidth=4;x.strokeStyle=INK;x.stroke()}}
const smHoles0=()=>Array.from({length:9},(_,k)=>smHoleAt(k));
function smDraw(c){
  c.drawImage(gmCache('sm',GM_W,GM_H,smBake),0,0,GM_W,GM_H);
  for(const h of smHoles){
    const it=h.it;
    if(it){let pop=1;if(it.sm>0)pop=1;else{const L=it.life||1.5;pop=Math.min(1,it.age/.15,Math.max(0,(L-it.age)/.15));pop=1-(1-pop)*(1-pop)}
      c.save();c.beginPath();c.rect(h.x-80,h.y-110,160,152);c.clip();
      c.translate(h.x,h.y+30+(1-pop)*80);
      if(it.sm>0&&it.pest){const z=1+Math.max(0,it.sm-.45)*3;c.scale(z,z);c.drawImage(gmSp[it.k+'S'],-61,-95,122,122)}
      else{const sq=it.sm>0?1-Math.min(1,(.35-it.sm)/.1)*.55:1;c.scale(1+(1-sq)*.5,sq);c.drawImage(gmSp[it.k],-46,-80,92,92)}
      c.restore();
      if(it.sm>0){c.font='600 26px Mitr,sans-serif';c.textAlign='center';c.fillStyle='#FFE45C';c.strokeStyle=INK;c.lineWidth=5;c.strokeText('ปั้ง!',h.x+34,h.y-52);c.fillText('ปั้ง!',h.x+34,h.y-52)}}
    c.fillStyle='#C99159';c.beginPath();c.ellipse(h.x,h.y+30,56,21,0,0,Math.PI);c.fill();c.lineWidth=4;c.stroke();
    if(it&&it.sm<=0){const left=Math.max(0,1-it.age/(it.life||1.5));c.fillStyle='rgba(26,16,51,.35)';c.fillRect(h.x-34,h.y+58,68,6);c.fillStyle=it.pest?'#7BC043':'#FFD23F';c.fillRect(h.x-34,h.y+58,68*left,6)}}
  if(smMal){gmShadow(c,smMal.x+8,smMal.y+66,96,30,Math.max(0,.4-smMal.t*.7));const t=smMal.t,a=.55-1.4*Math.min(1,t/.16),al=t>.33?1-(t-.33)/.12:1;c.save();c.globalAlpha=al;c.translate(smMal.x+64,smMal.y+78);c.rotate(a);c.drawImage(gmSp.mallet,-85,-153,170,170);c.restore()}
  // info card
  c.fillStyle='rgba(20,10,40,.3)';c.beginPath();if(c.roundRect)c.roundRect(11,544,GM_W-32,92,16);else c.rect(11,544,GM_W-32,92);c.fill();
  c.fillStyle='rgba(255,244,214,.96)';c.strokeStyle=INK;c.lineWidth=4;c.beginPath();if(c.roundRect)c.roundRect(16,536,GM_W-32,92,16);else c.rect(16,536,GM_W-32,92);c.fill();c.stroke();
  c.fillStyle=INK;c.textAlign='center';
  if(smInfo){c.font='600 18px Mitr,sans-serif';c.fillText(smInfo.name,GM_W/2,560);c.font='500 15px Mitr,sans-serif';const ls=gmWrap(c,smInfo.info,GM_W-70);ls.slice(0,2).forEach((l,i)=>c.fillText(l,GM_W/2,582+i*20))}
  else{c.font='500 17px Mitr,sans-serif';c.fillText(SM_HINT,GM_W/2,578)}
  c.font='500 12px Mitr,sans-serif';c.fillStyle='rgba(26,16,51,.6)';c.fillText(SM_SRC,GM_W/2,619)}

/* ---- รันนี่ (RANNEE): Subway-style runner. 3 lanes, hills, jump. Trains: run up the ramp onto the roof (crops up there), hit one head-on and lose a heart. A golden wing lifts the bee high for a long flight. ---- */
const RN_X=[120,240,360],RN_PY=GM_H-132,RN_TILE=160,RN_GAP=190,RN_CROPS=['tomato','corn','carrot'];
const RN_HT=100,RN_RR=120,RN_TW=42,RN_OFF=44,RN_FLY=9,RN_TC=[['#C8473A','#A5382C','#DDB878'],['#4E9A3E','#3A7B30','#D8BF86'],['#C98B45','#9A6431','#E3C58C']];
let rnLane=1,rnX=240,rnVx=0,rnItems=[],rnScroll=0,rnDist=0,rnFree=1,rnScore=0,rnLives=3,rnCombo=0,rnBestCombo=0,rnGot={tomato:0,corn:0,carrot:0},rnHit=0,rnInv=0,rnPose='idle',rnPoseT=0,rnDn=null,rnTot=0,rnHR=0,rnH=0,rnVy=0,rnFly=0,rnSolid=0,rnWingT=0,rnWings=0,rnRoofed=false;
const rnE=w=>90*(Math.sin(w/650)+.6*Math.sin(w/300+1.3));
const rnSpeed=()=>Math.min(470,260+gmPlayed*1.7);  const rnMult=()=>1+Math.min(2,Math.floor(rnCombo/5));
// height of the highest thing under lane x at the bee's row: a ramp slope or a train roof (a solid train counts as footing only for a bee high enough to land on it)
function rnSurf(x,st){let h=0;for(const t of rnItems){if(!t.tr||Math.abs(t.x-x)>=36)continue;
  if(t.ramp&&RN_PY>=t.y&&RN_PY<=t.y+RN_RR)h=Math.max(h,RN_HT*(1-(RN_PY-t.y)/RN_RR));
  if(RN_PY<=t.y&&RN_PY>=t.y-t.len&&(t.ramp||!st||rnH>=RN_HT-14||rnSolid>0))h=Math.max(h,RN_HT)}
  return h}
const rnJump=()=>{if(S==='gmPlay'&&rnFly<=0&&rnH<=rnSurf(rnX,true)+3){rnVy=525;gmSfx('tick')}};
const rnOcc=()=>[0,1,2].filter(l=>rnItems.some(t=>t.tr&&t.x===RN_X[l]&&t.y-t.len<46));
function rnSetup(){rnLane=1;rnX=RN_X[1];rnVx=0;rnItems=[];rnScroll=0;rnDist=RN_GAP*.4;rnFree=1;rnScore=0;rnLives=3;rnCombo=0;rnBestCombo=0;rnGot={tomato:0,corn:0,carrot:0};rnHit=0;rnInv=0;rnPose='idle';rnPoseT=0;rnDn=null;rnTot=rnd(0,1500);rnHR=0;rnH=0;rnVy=0;rnFly=0;rnSolid=0;rnWingT=0;rnWings=0;rnRoofed=false}
function rnMove(d){if(S!=='gmPlay')return;const n=Math.max(0,Math.min(2,rnLane+d));if(n===rnLane)return;
  if(rnFly<=0&&rnSurf(RN_X[n],false)>rnH+14){gmShake=.3;gmSfx('tick');return}// a train side blocks the lane change
  rnLane=n;gmSfx('tick')}
function rnTrain(l,ramp,len){const x=RN_X[l];rnItems=rnItems.filter(i=>i.tr||i.x!==x||i.y>0);
  const t={tr:true,ramp,x,y:-130,py:-130,len,col:irnd(0,2),crops:[],done:false,bad:false};
  if(ramp)for(let o=50;o<len-30;o+=60)t.crops.push({k:RN_CROPS[irnd(0,2)],off:o,got:false,ph:rnd(0,6)});
  rnItems.push(t)}
// one row: trains now and then (ramp train with crops on the roof, or a solid wall), else a free lane (moves at most one lane from the last) with pests in the others and a crop on the free lane. While flying: crops in the air only.
function rnRow(){const t=gmPlayed;rnHR++;
  if(rnFly>0){if(rnFly>1.8){rnFree=Math.max(0,Math.min(2,rnFree+irnd(-1,1)));for(let q=0;q<2;q++)rnItems.push({k:RN_CROPS[irnd(0,2)],bad:false,x:RN_X[rnFree],y:-44-q*95,h:175,a:0,va:rnd(-1.5,1.5),done:false})}return}
  let occ=rnOcc();
  if(!occ.length&&t>6&&Math.random()<.24){const l=irnd(0,2),r=Math.random();
    if(t>25&&r<.35){rnTrain(l,false,irnd(300,480));rnTrain(l===1?(Math.random()<.5?0:2):1,true,irnd(320,520))}
    else if(r<.62)rnTrain(l,true,irnd(320,560));else rnTrain(l,false,irnd(260,460));
    rnHR=0;occ=rnOcc()}
  else if(!occ.length&&t>8&&rnHR>=4&&Math.random()<Math.min(.3,(t-8)/90)){rnHR=0;rnItems.push({k:'log',bad:true,hurdle:true,x:GM_W/2,y:-44,a:0,va:0,done:false});rnDist-=RN_GAP*.7;return}
  const av=[0,1,2].filter(l=>!occ.includes(l));if(!av.length)return;
  if(!av.includes(rnFree))rnFree=av.reduce((b,l)=>Math.abs(l-rnFree)<Math.abs(b-rnFree)?l:b);
  else{const nb=av.filter(l=>Math.abs(l-rnFree)<=1);rnFree=nb[irnd(0,nb.length-1)]}
  const others=av.filter(l=>l!==rnFree),two=t>12&&Math.random()<Math.min(.5,(t-12)/160),pests=!others.length||Math.random()<.15?[]:two?others:[others[irnd(0,others.length-1)]];
  for(const l of pests)rnItems.push({k:GM_BAD[irnd(0,GM_BAD.length-1)],bad:true,x:RN_X[l],y:-44,a:0,va:rnd(-1.5,1.5),done:false});
  const spare=others.filter(l=>!pests.includes(l)),cl=Math.random()<.75||!spare.length?rnFree:spare[0];
  if(t>10&&t-rnWingT>22&&Math.random()<.45){rnWingT=t;rnItems.push({k:'wing',wing:true,bad:false,x:RN_X[cl],y:-44,a:0,va:0,done:false});return}
  if(Math.random()<.85)rnItems.push({k:RN_CROPS[irnd(0,2)],bad:false,x:RN_X[cl],y:-44,a:0,va:rnd(-1.5,1.5),done:false})}
function rnCollect(k,x,h){rnCombo++;rnBestCombo=Math.max(rnBestCombo,rnCombo);const pts=10*rnMult();rnScore+=pts;rnGot[k]++;rnPose='catch';rnPoseT=.25;
  gmBurst(x,RN_PY-h,'#FFD23F',8);gmFloats.push({x,y:RN_PY-60-h,t:0,tx:'+'+pts});gmSfx('pop')}
function rnHurt(hx){rnLives--;rnHit++;rnCombo=0;rnScore=Math.max(0,rnScore-15);rnInv=1.6;rnPose='oops';rnPoseT=.6;gmShake=1;gmFlash=1;
  gmBurst(hx,RN_PY-rnH,'#E8364A',12);gmFloats.push({x:hx,y:RN_PY-60-rnH,t:0,tx:'-15',col:'#FF8C8C'});gmSfx('land')}
// head-on with a solid train: lose a heart (unless protected) and get knocked into the lowest neighbouring lane
function rnCrash(){if(rnInv<=0)rnHurt(rnX);
  let best=-1,bh=1e9;for(const l of[rnLane-1,rnLane+1]){if(l<0||l>2)continue;const h=rnSurf(RN_X[l],false);if(h<bh){bh=h;best=l}}
  if(best>=0)rnLane=best}
function rnStartFly(x){rnFly=RN_FLY;rnVy=0;rnWingT=gmPlayed;rnWings++;rnPose='catch';rnPoseT=.4;rnFree=rnLane;gmSfx('pop');gmFlash=.6;gmBurst(x,RN_PY-rnH,'#FFE45C',16);
  gmFloats.push({x,y:RN_PY-70-rnH,t:0,tx:'บินสูง!',col:'#FFE45C'});
  for(let i=0;i<9;i++)rnItems.push({k:RN_CROPS[irnd(0,2)],bad:false,x:RN_X[rnLane],y:RN_PY-130-i*95,h:175,a:0,va:rnd(-1.5,1.5),done:false});rnDist=0}
function rnUpdate(dt){const sl=(rnE(rnTot+30)-rnE(rnTot))/30,spd=rnSpeed()*(1-Math.max(-.25,Math.min(.25,sl*1.1)))*(rnFly>0?1.3:1),px=rnX;
  rnTot+=spd*dt;rnScroll=(rnScroll+spd*dt)%(RN_TILE*2);rnX+=(RN_X[rnLane]-rnX)*Math.min(1,dt*16);rnVx=(rnX-px)/Math.max(dt,.001);
  rnDist+=spd*dt;while(rnDist>=RN_GAP){rnDist-=RN_GAP;rnRow()}
  if(rnInv>0)rnInv-=dt;if(rnSolid>0)rnSolid-=dt;if(rnPoseT>0){rnPoseT-=dt;if(rnPoseT<=0)rnPose='idle'}
  for(const it of rnItems){it.py=it.y;it.y+=spd*dt;if(it.va!==undefined)it.a+=it.va*dt}
  if(rnFly<=0&&rnSolid<=0)for(const t of rnItems)if(t.tr&&!t.ramp&&!t.hit&&t.py<RN_PY&&t.y>=RN_PY&&Math.abs(t.x-rnX)<40&&rnH<RN_HT-12){t.hit=true;rnCrash()}
  if(rnFly>0){rnFly-=dt;rnH+=((rnFly>1.2?175:110)-rnH)*Math.min(1,dt*3);rnVy=0;if(Math.random()<dt*14)gmBurst(rnX,RN_PY-rnH+30,'#FFE45C',2);
    if(rnFly<=0){rnFly=0;rnSolid=1.3;rnInv=Math.max(rnInv,1.6)}}
  else{const sf=rnSurf(rnX,true);rnVy-=1300*dt;rnH+=rnVy*dt;if(rnH<=sf){rnH=sf;rnVy=0}if(rnH>=RN_HT-6)rnRoofed=true}
  for(const it of rnItems){if(it.tr||it.done||Math.abs(it.y-RN_PY)>=44||(!it.hurdle&&Math.abs(it.x-rnX)>=46))continue;
    if(it.bad){if(rnInv>0||rnFly>0||rnH>30)continue;it.done=true;rnHurt(it.hurdle?rnX:it.x)}
    else if(it.wing){if(rnH>90)continue;it.done=true;rnStartFly(it.x)}
    else if(Math.abs(rnH-(it.h||0))<60){it.done=true;rnCollect(it.k,it.x,it.h||0)}}
  for(const t of rnItems)if(t.tr)for(const k of t.crops)if(!k.got&&Math.abs(t.y-k.off-RN_PY)<36&&Math.abs(t.x-rnX)<46&&Math.abs(rnH-RN_HT)<60){k.got=true;rnCollect(k.k,t.x,RN_HT)}
  rnItems=rnItems.filter(it=>!it.done&&it.y-(it.len||0)<GM_H+50);
  if(rnLives<=0)gmFinish('life')}
/* perspective (pseudo-3D): z = distance ahead of the bee (logical y = RN_PY - z); s = 1 at the bee, shrinks toward the horizon */
const RN_HY=172,RN_Z0=330,rnS=z=>1/(1+z/RN_Z0),rnY=z=>RN_HY+(RN_PY-RN_HY)*rnS(z),rnPX=(x,s)=>GM_W/2+(x-GM_W/2)*s;
function rnSkyBake(x){const W=GM_W,H=RN_HY+6;
  let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#7EC8F2');g.addColorStop(1,'#FFF1C4');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle='rgba(255,236,150,.5)';x.beginPath();x.arc(360,92,46,0,TAU);x.fill();x.fillStyle='#FFE27A';x.strokeStyle=INK;x.lineWidth=3;x.beginPath();x.arc(360,92,26,0,TAU);x.fill();x.stroke();
  x.fillStyle='rgba(255,255,255,.92)';for(const[cx,cy,r]of[[90,60,22],[130,52,28],[170,62,20],[300,36,16],[330,30,20]]){x.beginPath();x.arc(cx,cy,r,0,TAU);x.fill()}
  x.fillStyle='#7FC46B';x.strokeStyle=INK;x.lineWidth=3;x.beginPath();x.moveTo(0,H);for(let i=0;i<=12;i++)x.lineTo(i*40,H-34-Math.sin(i*1.3)*12-(i%3)*6);x.lineTo(W,H);x.closePath();x.fill();x.stroke();
  x.fillStyle='#5FAE55';x.beginPath();x.moveTo(0,H);for(let i=0;i<=12;i++)x.lineTo(i*40,H-14-Math.cos(i*1.7)*8);x.lineTo(W,H);x.closePath();x.fill()}
function rnDraw(c){
  c.drawImage(gmCache('rnSky',GM_W,RN_HY+6,rnSkyBake),0,0);
  const HY=RN_HY,E0=rnE(rnTot),ye=z=>rnY(z)-(rnE(rnTot+z)-E0)*rnS(z);c.drawImage(gmCache('rnGnd',GM_W,GM_H-HY,x=>{const g=x.createLinearGradient(0,0,0,GM_H-HY);g.addColorStop(0,'#A9DE7A');g.addColorStop(1,'#6FBF4E');x.fillStyle=g;x.fillRect(0,0,GM_W,GM_H-HY)}),0,HY);
  const PT=(x,h,z)=>{z=Math.max(z,-95);const s=rnS(z);return[rnPX(x,s),ye(z)+RN_OFF*s-h*s]};
  const quad=(a,b,d,e,fill,lw)=>{c.fillStyle=fill;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(d[0],d[1]);c.lineTo(e[0],e[1]);c.closePath();c.fill();if(lw){c.lineWidth=lw;c.stroke()}};
  const drawIt=(it,z)=>{const s=rnS(z),sy=ye(z)-(it.h||0)*s+(it.roof?17*s:0),sx=rnPX(it.x,s);c.globalAlpha=Math.min(1,Math.max(0,(560-z)/110));
    if(it.hurdle){const xl=rnPX(48,s),xr=rnPX(432,s),h=34*s,w=Math.max(1.5,3*s);gmShadow(c,GM_W/2,sy+h*.5,(xr-xl)*.95,h*.8,.4);
      c.fillStyle='#9A6A3A';c.strokeStyle=INK;c.lineWidth=w;c.beginPath();c.rect(xl,sy-h,xr-xl,h);c.fill();c.stroke();
      c.fillStyle='rgba(255,226,170,.45)';c.fillRect(xl+3*s,sy-h+4*s,xr-xl-6*s,6*s);c.fillStyle='rgba(60,30,8,.3)';for(let q=1;q<6;q++)c.fillRect(xl+(xr-xl)*q/6,sy-h+2*s,3*s,h-4*s);
      for(const ex of[xl,xr]){c.fillStyle='#D9B070';c.beginPath();c.ellipse(ex,sy-h/2,9*s,h/2,0,0,TAU);c.fill();c.stroke()}}
    else if(it.wing){const r=26*s,wy=sy-34*s-Math.sin(gmPlayed*5)*5*s;gmShadow(c,sx,sy+8*s,50*s,14*s,.35);
      let gg=c.createRadialGradient(sx,wy,2,sx,wy,r*2.2);gg.addColorStop(0,'rgba(255,240,150,.85)');gg.addColorStop(1,'rgba(255,240,150,0)');c.fillStyle=gg;c.beginPath();c.arc(sx,wy,r*2.2,0,TAU);c.fill();
      c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=Math.max(1.5,3*s);
      for(const d of[-1,1]){c.save();c.translate(sx+d*r*.6,wy);c.rotate(-d*(.45+Math.sin(gmPlayed*14)*.2));c.beginPath();c.ellipse(d*r*.8,0,r*.95,r*.4,0,0,TAU);c.fill();c.stroke();c.restore()}
      gg=c.createRadialGradient(sx-r*.25,wy-r*.3,1,sx,wy,r*.8);gg.addColorStop(0,'#FFF6B0');gg.addColorStop(1,'#FFAE1A');c.fillStyle=gg;c.beginPath();c.arc(sx,wy,r*.72,0,TAU);c.fill();c.stroke();
      c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(sx-r*.25,wy-r*.28,r*.16,0,TAU);c.fill()}
    else{const sz=80*s;if(it.h&&!it.roof)gmShadow(c,sx,ye(z)+27*s,sz*.7,sz*.22,.25);else gmShadow(c,sx,sy+sz*.34,sz*.85,sz*.28,.42);c.save();c.translate(sx,sy-sz*.1);c.rotate(it.bad?Math.sin(it.a)*.25:it.a*.2);c.drawImage(gmSp[it.k],-sz/2,-sz/2,sz,sz);c.restore()}
    c.globalAlpha=1};
  // a farm trailer is a box in perspective: wooden side with slats and wheels, a plank deck on top (crops up there), then a hay-bale wall at the front or, for the ramp trailer, a wooden ramp
  const drawTr=t=>{const zf=RN_PY-t.y,zb=zf+t.len,zr=zf-RN_RR,cl=RN_TC[t.col],hw=RN_TW,x=t.x,H=RN_HT,sn=rnS(Math.max(t.ramp?zr:zf,0)),lw=Math.max(1.5,3*sn),sd=x<240?1:x>240?-1:0,xs=x+sd*hw;
    c.strokeStyle=INK;c.lineJoin='round';c.globalAlpha=1;
    quad(PT(x-hw*1.15,0,zf),PT(x+hw*1.15,0,zf),PT(x+hw*1.15,0,zb),PT(x-hw*1.15,0,zb),'rgba(0,0,0,.2)');
    const ln=(a,b,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.strokeStyle=INK},
      lines=(col,w,fn)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();const m=(a,b)=>{c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1])};fn(m);c.stroke();c.strokeStyle=INK};
    if(sd){quad(PT(xs,0,zf),PT(xs,0,zb),PT(xs,H,zb),PT(xs,H,zf),cl[1],lw);
      lines('rgba(50,25,8,.45)',Math.max(1,2*sn),m=>{for(let z=zf+30;z<zb-10;z+=44)m(PT(xs,H*.12,z),PT(xs,H*.97,z));m(PT(xs,H*.55,zf),PT(xs,H*.55,zb))});// plank joints
      c.fillStyle='#3A3A42';c.lineWidth=Math.max(1,2.4*sn);c.beginPath();for(let z=zf+60;z<zb-30;z+=150){const p=PT(xs,14,z),s2=rnS(Math.max(z,-95));c.moveTo(p[0]+Math.max(1.5,6*s2),p[1]);c.ellipse(p[0],p[1],Math.max(1.5,6*s2),17*s2,0,0,TAU)}c.fill();c.stroke()}
    quad(PT(x-hw,H,zf),PT(x+hw,H,zf),PT(x+hw,H,zb),PT(x-hw,H,zb),cl[2],lw);
    lines('rgba(90,55,20,.35)',Math.max(1,2*sn),m=>{for(let z=zf+24;z<zb-10;z+=34)m(PT(x-hw,H,z),PT(x+hw,H,z))});// deck planks
    lines(INK,lw,m=>{m(PT(x-hw,H,zf),PT(x-hw,H,zb));m(PT(x+hw,H,zf),PT(x+hw,H,zb))});
    for(const k of t.crops.filter(k=>!k.got).sort((a,b)=>b.off-a.off)){const z=zf+k.off;if(z>-90)drawIt({k:k.k,x,bad:false,a:Math.sin(gmPlayed*3+k.ph)*.3,h:H,roof:true},z)}
    c.strokeStyle=INK;
    if(t.ramp){const rw=hw*.92;
      if(sd)quad(PT(xs,0,zr),PT(xs,0,zf),PT(xs,H,zf),PT(xs,0,zr),'#9C6A34',lw);
      quad(PT(x-rw,H,zf),PT(x+rw,H,zf),PT(x+rw,0,zr),PT(x-rw,0,zr),'#D9A55B',lw);
      lines('rgba(90,55,20,.55)',Math.max(1.2,2.6*sn),m=>{for(let q=1;q<7;q++){const u=q/7,z=zf+(zr-zf)*u;m(PT(x-rw,H*(1-u),z),PT(x+rw,H*(1-u),z))}})
      c.lineWidth=lw;c.beginPath();let p=PT(x-rw,H,zf),q2=PT(x-rw,0,zr);c.moveTo(p[0],p[1]);c.lineTo(q2[0],q2[1]);p=PT(x+rw,H,zf);q2=PT(x+rw,0,zr);c.moveTo(p[0],p[1]);c.lineTo(q2[0],q2[1]);c.stroke()}
    else if(zf>-95){quad(PT(x-hw,0,zf),PT(x+hw,0,zf),PT(x+hw,H,zf),PT(x-hw,H,zf),'#EBC85C',lw);// hay bale wall
      lines('rgba(150,100,20,.45)',Math.max(1,2*sn),m=>{for(let q=1;q<6;q++){const h=H*q/6;m(PT(x-hw*.96,h,zf),PT(x+hw*.96,h,zf))}})
      for(const sx of[-.45,.45])quad(PT(x+hw*sx-4,0,zf),PT(x+hw*sx+4,0,zf),PT(x+hw*sx+4,H,zf),PT(x+hw*sx-4,H,zf),'#8A5A2B');
      quad(PT(x-hw,0,zf),PT(x+hw,0,zf),PT(x+hw,H*.1,zf),PT(x-hw,H*.1,zf),cl[1],lw*.7);
      for(const hx of[-1,1]){const p=PT(x+hx*hw*.78,8,zf);c.fillStyle='#3A3A42';c.beginPath();c.ellipse(p[0],p[1],Math.max(2,9*sn),Math.max(2,15*sn),0,0,TAU);c.fill();c.lineWidth=lw*.7;c.stroke()}}};
  const key=it=>{if(!it.tr)return RN_PY-it.y;const zf=RN_PY-it.y,zn=(it.ramp?zf-RN_RR:zf)-90;return zf+it.len>=0?Math.max(zn,0):zn};
  const its=rnItems.map(it=>({it,z:key(it)})).sort((a,b)=>b.z-a.z);let ip=0;
  const vis=e=>e.it.tr?RN_PY-e.it.y+e.it.len>-95:e.z>-100,drawE=e=>e.it.tr?drawTr(e.it):drawIt(e.it,e.z);
  const zmax=1500,jmax=Math.floor((zmax+rnScroll)/80),jmin=Math.floor((rnScroll-100)/80)-1;
  for(let j=jmax;j>=jmin;j--){const z0=j*80-rnScroll,z1=z0+80;
    if(z1>-100){const zc=Math.max(z0,-100),s0=rnS(zc),s1=rnS(z1),y0=ye(zc),y1=ye(z1),odd=(j&1)!==0;
      if(y0>y1+.4){
        c.fillStyle=odd?'rgba(40,110,30,.13)':'rgba(255,255,200,.07)';c.fillRect(0,y1,GM_W,y0-y1);
        const xl0=rnPX(40,s0),xr0=rnPX(440,s0),xl1=rnPX(40,s1),xr1=rnPX(440,s1);
        c.fillStyle=odd?'#C99558':'#D5A468';c.beginPath();c.moveTo(xl0,y0);c.lineTo(xr0,y0);c.lineTo(xr1,y1);c.lineTo(xl1,y1);c.closePath();c.fill();
        if(odd){c.fillStyle='rgba(255,244,214,.5)';for(const lx of[180,300]){const w0=5*s0,w1=5*s1,a0=rnPX(lx,s0),a1=rnPX(lx,s1);c.beginPath();c.moveTo(a0-w0,y0);c.lineTo(a0+w0,y0);c.lineTo(a1+w1,y1);c.lineTo(a1-w1,y1);c.closePath();c.fill()}}
        c.strokeStyle=INK;c.lineWidth=Math.max(1.4,3*s0);c.beginPath();c.moveTo(xl0,y0);c.lineTo(xl1,y1);c.moveTo(xr0,y0);c.lineTo(xr1,y1);c.stroke()}
      if(!(j&1)&&z0>-90){const s=rnS(z0),y=ye(z0),w=Math.max(1,3*s),k=(Math.floor(j/2))&1;c.globalAlpha=Math.min(1,(900-z0)/250);
        for(const sx of[-1,1]){const px=GM_W/2+sx*218*s,kk=(k+(sx>0?1:0))&1;gmShadow(c,px-8*s,y+2*s,34*s,12*s,.3);
          if(kk){c.fillStyle='#B77C3A';c.strokeStyle=INK;c.lineWidth=w;c.beginPath();c.rect(px-6*s,y-34*s,12*s,36*s);c.fill();c.stroke()}
          else{const bx=GM_W/2+sx*268*s;c.fillStyle='#3E9B45';c.strokeStyle=INK;c.lineWidth=w;c.beginPath();c.arc(bx,y-20*s,24*s,0,TAU);c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.arc(bx-7*s,y-28*s,9*s,0,TAU);c.fill()}}
        c.globalAlpha=1}}
    while(ip<its.length&&its[ip].z>=Math.max(z0,110)){drawE(its[ip]);ip++}}
  c.drawImage(gmCache('rnHaze',GM_W,60,x=>{const g=x.createLinearGradient(0,0,0,60);g.addColorStop(0,'rgba(255,244,214,.5)');g.addColorStop(1,'rgba(255,244,214,0)');x.fillStyle=g;x.fillRect(0,0,GM_W,60)}),0,HY);// haze
  for(;ip<its.length&&its[ip].z>=0;ip++)if(vis(its[ip]))drawE(its[ip]);
  // the bee: stands on the road, a ramp or a roof (shadow on that surface), or flies high with a golden glow
  const fl=rnFly>0,sf=rnSurf(rnX,true),air=rnH-sf;
  if(rnInv<=0||Math.floor(rnInv*12)%2===0){const bob=air>3?0:Math.abs(Math.sin(gmPlayed*12))*7,tilt=Math.max(-.22,Math.min(.22,rnVx*.0007))+(fl?-.1:air>3?(rnVy>0?-.08:.08):0);
    gmShadow(c,rnX,RN_PY+56-sf,Math.max(40,92-air*.35),Math.max(10,22-air*.06),Math.max(.2,.5-air*.003));
    if(fl){c.drawImage(gmCache('rnGlow',192,192,x=>{const gg=x.createRadialGradient(96,96,10,96,96,96);gg.addColorStop(0,'rgba(255,240,140,.6)');gg.addColorStop(1,'rgba(255,240,140,0)');x.fillStyle=gg;x.fillRect(0,0,192,192)}),rnX-96,RN_PY-rnH-96)}
    c.save();c.translate(rnX,RN_PY-bob-rnH);c.rotate(tilt);c.drawImage(gmSp[fl||rnPose==='catch'?'rbCatch':rnPose==='idle'?'rbIdle':'rbOops'],-70,-70,140,140);c.restore()}
  for(;ip<its.length;ip++)if(vis(its[ip]))drawE(its[ip]);
  c.textAlign='center';c.lineJoin='round';
  if(rnMult()>1){c.font='600 24px Mitr,sans-serif';c.lineWidth=6;c.strokeStyle=INK;c.strokeText('คอมโบ x'+rnMult(),GM_W/2,82);c.fillStyle='#FFE45C';c.fillText('คอมโบ x'+rnMult(),GM_W/2,82)}
  if(fl){c.globalAlpha=rnFly<2&&Math.floor(rnFly*6)%2?.45:1;c.font='600 22px Mitr,sans-serif';c.lineWidth=6;c.strokeStyle=INK;const tx='บินสูง! '+rnFly.toFixed(1),ty=rnMult()>1?112:82;c.strokeText(tx,GM_W/2,ty);c.fillStyle='#8FE3FF';c.fillText(tx,GM_W/2,ty);c.globalAlpha=1}
  c.font='500 17px Mitr,sans-serif';c.lineWidth=5;c.strokeStyle='#FFF4D6';c.fillStyle=INK;
  const tip=(t,y)=>{c.strokeText(t,GM_W/2,y);c.fillText(t,GM_W/2,y)};
  if(S==='gmPlay'&&gmPlayed<7){tip('ปัดซ้าย/ขวา เปลี่ยนเลน  ·  ← →',GM_H-48);tip('ปัดขึ้น กระโดดข้ามสิ่งกีดขวาง  ·  ↑ หรือ เว้นวรรค',GM_H-24)}
  else if(S==='gmPlay'&&!rnRoofed&&rnFly<=0&&rnItems.some(t=>t.tr&&t.ramp&&RN_PY-t.y-RN_RR>-30&&RN_PY-t.y-RN_RR<480))tip('วิ่งขึ้นทางลาดไม้ ไปบนรถพ่วงฟาร์ม',GM_H-24)}
/* ---- shared drawing ---- */
/* ---- จับคู่ผลผลิต (match-3) ---- */
const MT_N=7,MT_C=60,MT_X=30,MT_Y=128,MT_COL={tomato:'#E8364A',corn:'#FFD23F',apple:'#8ED45A',eggplant:'#8E4FC9',carrot:'#FF9A2E'};
let mtG=[],mtPh='idle',mtT=0,mtSel=null,mtCur=[3,3],mtKbd=false,mtDown=null,mtCombo=0,mtMaxCombo=0,mtScore=0,mtMatches=0,mtTiles=0,mtBad=0,mtIdle=0,mtHint=null,mtTry=null,mtMsg=null,mtFx=[],mtMade=0;
const mtNew=(k,sc)=>({k,dx:0,dy:0,sp:0,ac:0,sc:sc===undefined?1:sc,clr:false,p:null});
const mtRand=()=>SH_TYPES[irnd(0,SH_TYPES.length-1)];
function mtFind(){const hit=new Set(),rl=[];
  for(let r=0;r<MT_N;r++){let c=0;while(c<MT_N){const k=mtG[r][c]&&mtG[r][c].k;let e=c;while(k&&e+1<MT_N&&mtG[r][e+1]&&mtG[r][e+1].k===k)e++;if(k&&e-c>=2){const a=[];for(let i=c;i<=e;i++){a.push(r*MT_N+i);hit.add(r*MT_N+i)}rl.push(a)}c=e+1}}
  for(let c=0;c<MT_N;c++){let r=0;while(r<MT_N){const k=mtG[r][c]&&mtG[r][c].k;let e=r;while(k&&e+1<MT_N&&mtG[e+1][c]&&mtG[e+1][c].k===k)e++;if(k&&e-r>=2){const a=[];for(let i=r;i<=e;i++){a.push(i*MT_N+c);hit.add(i*MT_N+c)}rl.push(a)}r=e+1}}
  const gs=[];for(const a of rl){const m=new Set(a);for(const g of gs.filter(g=>a.some(i=>g.has(i)))){for(const i of g)m.add(i);gs.splice(gs.indexOf(g),1)}gs.push(m)}
  const groups=gs.map(g=>({cells:[...g],n:g.size}));return{hit,groups,runs:groups.map(g=>g.n)}}
function mtSwapK(r,c,r2,c2){const t=mtG[r][c];mtG[r][c]=mtG[r2][c2];mtG[r2][c2]=t}
function mtMove(){for(let r=0;r<MT_N;r++)for(let c=0;c<MT_N;c++)for(const[dr,dc]of[[0,1],[1,0]]){const r2=r+dr,c2=c+dc;if(r2>=MT_N||c2>=MT_N)continue;if(mtG[r][c].p||mtG[r2][c2].p)return[[r,c],[r2,c2]];mtSwapK(r,c,r2,c2);const n=mtFind().hit.size;mtSwapK(r,c,r2,c2);if(n)return[[r,c],[r2,c2]]}return null}
function mtFill(sc){do{mtG=Array.from({length:MT_N},()=>Array(MT_N).fill(null));
  for(let r=0;r<MT_N;r++)for(let c=0;c<MT_N;c++){let k;do k=mtRand();while((c>=2&&mtG[r][c-1].k===k&&mtG[r][c-2].k===k)||(r>=2&&mtG[r-1][c].k===k&&mtG[r-2][c].k===k));mtG[r][c]=mtNew(k,sc)}}while(!mtMove())}
function mtSetup(){mtFill();mtPh='idle';mtT=0;mtSel=null;mtDown=null;mtCombo=0;mtMaxCombo=0;mtScore=0;mtMatches=0;mtTiles=0;mtBad=0;mtIdle=0;mtHint=null;mtTry=null;mtMsg=null;mtFx=[];mtMade=0}
function mtCell(e){const r=gmCv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*GM_W,y=(e.clientY-r.top)/r.height*GM_H,c=Math.floor((x-MT_X)/MT_C),rr=Math.floor((y-MT_Y)/MT_C);return c>=0&&c<MT_N&&rr>=0&&rr<MT_N?[rr,c]:null}
function mtSwap(p,q,back){const a=mtG[p[0]][p[1]],b=mtG[q[0]][q[1]];mtG[p[0]][p[1]]=b;mtG[q[0]][q[1]]=a;
  a.dx=p[1]-q[1];a.dy=p[0]-q[0];b.dx=q[1]-p[1];b.dy=q[0]-p[0];a.sp=b.sp=7;a.ac=b.ac=0;
  mtPh=back?'back':'swap';mtTry=[p,q];mtIdle=0;mtHint=null;gmSfx('tick')}
function mtPress(e){if(S!=='gmPlay'||mtPh!=='idle')return;const p=mtCell(e);mtKbd=false;mtIdle=0;mtHint=null;if(!p){mtSel=null;return}
  if(mtSel){if(mtSel[0]===p[0]&&mtSel[1]===p[1]){mtSel=null;return}
    if(Math.abs(mtSel[0]-p[0])+Math.abs(mtSel[1]-p[1])===1){const s=mtSel;mtSel=null;mtDown=null;mtSwap(s,p);return}}
  mtSel=p;mtDown={x:e.clientX,y:e.clientY,p}}
function mtDrag(e){if(!mtDown||S!=='gmPlay'||mtPh!=='idle')return;const k=gmCv.getBoundingClientRect().width/GM_W,dx=(e.clientX-mtDown.x)/k,dy=(e.clientY-mtDown.y)/k;
  if(Math.max(Math.abs(dx),Math.abs(dy))<MT_C*.4)return;const[a,b]=Math.abs(dx)>Math.abs(dy)?[0,dx>0?1:-1]:[dy>0?1:-1,0],p=mtDown.p,q=[p[0]+a,p[1]+b];mtDown=null;
  if(q[0]<0||q[1]<0||q[0]>=MT_N||q[1]>=MT_N)return;mtSel=null;mtSwap(p,q)}
function mtKey(e,k){const d={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0],a:[0,-1],d:[0,1],w:[-1,0],s:[1,0]}[k];
  if(d){e.preventDefault();mtKbd=true;mtIdle=0;mtHint=null;if(mtPh!=='idle')return true;const b=mtSel||mtCur,q=[b[0]+d[0],b[1]+d[1]];
    if(q[0]>=0&&q[1]>=0&&q[0]<MT_N&&q[1]<MT_N){if(mtSel){const s=mtSel;mtSel=null;mtCur=q;mtSwap(s,q)}else mtCur=q}return true}
  if(k==='Enter'||k===' '){e.preventDefault();mtKbd=true;mtIdle=0;mtHint=null;if(mtPh==='idle')mtSel=mtSel?null:mtCur.slice();return true}return false}
const MT_PMSG={row:'ผลไม้พิเศษ!',bomb:'ผลไม้พิเศษ!',star:'ผลไม้สายรุ้ง!'};
function mtResolve(f,seeds,pref){mtCombo++;mtMaxCombo=Math.max(mtMaxCombo,mtCombo);let pts=0,bt=0;const mk=[];
  for(const g of f.groups){const n=g.n;pts+=n*10+(n===4?20:n>=5?50:0);if(n===4)bt+=2;else if(n>=5)bt+=4;
    if(n>=4){let i=(pref||[]).find(q=>g.cells.includes(q));if(i===undefined)i=g.cells[g.cells.length>>1];const st=g.cells.every(q=>q%MT_N===g.cells[0]%MT_N)||g.cells.every(q=>Math.floor(q/MT_N)===Math.floor(g.cells[0]/MT_N));mk.push({i,p:n>=6||(n>=5&&st)?'star':n>=5?'bomb':'row'})}}
  const all=new Set(f.hit),done=new Set();for(const i of seeds||[])all.add(i);let act=null;
  for(let go=true;go;){go=false;for(const i of[...all]){if(done.has(i))continue;done.add(i);const r=Math.floor(i/MT_N),c=i%MT_N,t=mtG[r][c];if(!t||!t.p)continue;go=true;act=t.p;
    if(t.p==='row'){for(let q=0;q<MT_N;q++)all.add(r*MT_N+q);mtFx.push({t:'row',r,c,a:0});gmSfx('whoosh')}
    else if(t.p==='bomb'){for(let y=r-1;y<=r+1;y++)for(let x=c-1;x<=c+1;x++)if(y>=0&&x>=0&&y<MT_N&&x<MT_N)all.add(y*MT_N+x);mtFx.push({t:'bomb',r,c,a:0});gmShake=Math.max(gmShake,.5);gmSfx('land')}
    else{for(let q=0;q<MT_N*MT_N;q++)all.add(q);mtFx.push({t:'star',r,c,a:0});gmShake=Math.max(gmShake,1);gmSfx('boom')}}}
  pts+=(all.size-f.hit.size)*10;
  for(const m of mk)all.delete(m.i);
  pts*=Math.min(mtCombo,5);mtScore+=pts;mtMatches+=f.groups.length;mtTiles+=all.size;
  let sx=0,sy=0;for(const i of all){const r=Math.floor(i/MT_N),c=i%MT_N,t=mtG[r][c];t.clr=true;const x=MT_X+(c+.5)*MT_C,y=MT_Y+(r+.5)*MT_C;sx+=x;sy+=y;gmBurst(x,y,MT_COL[t.k],5)}
  for(const m of mk){const r=Math.floor(m.i/MT_N),c=m.i%MT_N,t=mtG[r][c];t.p=m.p;t.sc=.5;mtMade++;gmBurst(MT_X+(c+.5)*MT_C,MT_Y+(r+.5)*MT_C,'#FFE45C',10)}
  if(all.size)gmFloats.push({x:sx/all.size,y:sy/all.size,t:0,tx:'+'+pts});
  if(bt){gmLeft+=bt;gmFloats.push({x:GM_W/2+70,y:64,t:0,tx:'+'+bt+' วิ',col:'#7CFF9A'})}
  mtMsg=act?{tx:{row:'ล้างทั้งแถว!',bomb:'ระเบิด!',star:'ล้างทั้งกระดาน!'}[act],t:0}:mk.length?{tx:MT_PMSG[mk[mk.length-1].p],t:0}:mtCombo>=2?{tx:'คอมโบ x'+mtCombo+'!',t:0}:mtMsg;
  if(!act)gmSfx(mk.length?'chord':mtCombo>=3?'rise':'pop');mtPh='clear';mtT=0}
function mtCollapse(){for(let c=0;c<MT_N;c++){const keep=[];for(let r=MT_N-1;r>=0;r--){const t=mtG[r][c];if(t&&!t.clr)keep.push([t,r])}
    let r=MT_N-1;for(const[t,r0]of keep){mtG[r][c]=t;if(r0!==r){t.dy=r0-r;t.sp=2;t.ac=45}r--}
    const miss=r+1;for(;r>=0;r--){const t=mtNew(mtRand());t.dy=-miss;t.sp=2;t.ac=45;mtG[r][c]=t}}
  mtPh='fall'}
function mtSettle(){mtPh='idle';mtCombo=0;if(!mtMove()){mtFill(0);mtMsg={tx:'สลับกระดานใหม่',t:0}}}
function mtUpdate(dt){let mv=false;
  for(let r=0;r<MT_N;r++)for(let c=0;c<MT_N;c++){const t=mtG[r][c];if(!t)continue;
    if(t.clr)t.sc=Math.max(0,1-mtT/.25);else if(t.sc<1)t.sc=Math.min(1,t.sc+dt*5);
    if(t.dx||t.dy){mv=true;const d=Math.hypot(t.dx,t.dy),st=t.sp*dt;t.sp+=t.ac*dt;if(st>=d){t.dx=t.dy=0;t.sp=t.ac=0}else{t.dx-=t.dx/d*st;t.dy-=t.dy/d*st}}}
  if(mtMsg){mtMsg.t+=dt;if(mtMsg.t>1.1)mtMsg=null}
  for(let i=mtFx.length-1;i>=0;i--){mtFx[i].a+=dt;if(mtFx[i].a>.55)mtFx.splice(i,1)}
  if(mtPh==='swap'&&!mv){const f=mtFind(),ix=mtTry.map(q=>q[0]*MT_N+q[1]),sd=ix.filter(i=>mtG[Math.floor(i/MT_N)][i%MT_N].p);if(f.hit.size||sd.length)mtResolve(f,sd,ix);else{mtBad++;mtSwap(mtTry[0],mtTry[1],true);gmSfx('land')}}
  else if(mtPh==='back'&&!mv)mtPh='idle';
  else if(mtPh==='clear'){mtT+=dt;if(mtT>=.25)mtCollapse()}
  else if(mtPh==='fall'&&!mv){const f=mtFind();if(f.hit.size)mtResolve(f);else mtSettle()}
  if(mtPh==='idle'){mtIdle+=dt;if(mtIdle>5&&!mtHint)mtHint=mtMove()}}
function mtRR(c,x,y,w,h,r){c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)}
function mtBake(x){const B=MT_N*MT_C;
  mtRR(x,MT_X-16,MT_Y,B+20,B+20,18);x.fillStyle='rgba(20,10,40,.34)';x.fill();
  mtRR(x,MT_X-10,MT_Y-10,B+20,B+20,18);let g=x.createLinearGradient(0,MT_Y-10,0,MT_Y+B+10);g.addColorStop(0,'#E2AA63');g.addColorStop(1,'#A06A2C');x.fillStyle=g;x.fill();x.lineWidth=4;x.strokeStyle=INK;x.stroke();
  x.lineWidth=3;x.strokeStyle='rgba(255,236,190,.5)';mtRR(x,MT_X-6,MT_Y-6,B+12,B+12,15);x.stroke();
  x.save();mtRR(x,MT_X,MT_Y,B,B,10);x.clip();
  for(let r=0;r<MT_N;r++)for(let q=0;q<MT_N;q++){const tx=MT_X+q*MT_C,ty=MT_Y+r*MT_C;x.fillStyle=(r+q)%2?'#FFE9A8':'#FFF4D6';x.fillRect(tx,ty,MT_C,MT_C);x.fillStyle='rgba(255,255,255,.55)';x.fillRect(tx,ty,MT_C,2);x.fillStyle='rgba(150,100,30,.16)';x.fillRect(tx,ty+MT_C-2,MT_C,2)}
  x.restore();x.lineWidth=3;x.strokeStyle='rgba(26,16,51,.55)';mtRR(x,MT_X,MT_Y,B,B,10);x.stroke()}
function mtBakeI(x){const B=MT_N*MT_C;x.save();mtRR(x,MT_X,MT_Y,B,B,10);x.clip();
  let g=x.createLinearGradient(0,MT_Y,0,MT_Y+30);g.addColorStop(0,'rgba(40,20,5,.36)');g.addColorStop(1,'rgba(40,20,5,0)');x.fillStyle=g;x.fillRect(MT_X,MT_Y,B,30);
  g=x.createLinearGradient(MT_X+B,0,MT_X+B-22,0);g.addColorStop(0,'rgba(40,20,5,.28)');g.addColorStop(1,'rgba(40,20,5,0)');x.fillStyle=g;x.fillRect(MT_X+B-22,MT_Y,22,B);x.restore()}
function mtGlowBake(col){return x=>{const g=x.createRadialGradient(32,32,6,32,32,32);g.addColorStop(0,col[0]);g.addColorStop(1,col[1]);x.fillStyle=g;x.fillRect(0,0,64,64)}}
function mtRainBake(x){for(let i=0;i<24;i++){x.beginPath();x.moveTo(32,32);x.arc(32,32,32,i/24*TAU,(i+1.05)/24*TAU);x.closePath();x.fillStyle='hsl('+i*15+',100%,55%)';x.fill()}
  x.globalCompositeOperation='destination-in';const g=x.createRadialGradient(32,32,8,32,32,32);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(.6,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}
function mtSparkBake(x){x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,r=i%2?2.2:8;x[i?'lineTo':'moveTo'](8+Math.cos(a)*r,8+Math.sin(a)*r)}x.closePath();x.fillStyle='#fff';x.fill()}
const MT_GL={row:['rgba(40,170,255,1)','rgba(40,170,255,0)'],bomb:['rgba(255,120,30,1)','rgba(255,60,20,0)'],star:['rgba(255,255,255,.95)','rgba(255,255,255,0)']};
function mtPower(c,t,x,y,z,now,r,q){const ph=now*6+r*1.7+q*2.3,k=.5+.5*Math.sin(ph);
  if(t.p==='star'){c.save();c.translate(x,y);c.rotate(now*2.4);c.globalAlpha=.85+.15*Math.sin(now*9);c.drawImage(gmCache('mtRb',64,64,mtRainBake),-z*.95,-z*.95,z*1.9,z*1.9);c.restore();c.globalAlpha=.35+.35*k;c.drawImage(gmCache('mtGlstar',64,64,mtGlowBake(MT_GL.star)),x-z*.6,y-z*.6,z*1.2,z*1.2)}
  else{c.globalAlpha=.6+.4*k;c.drawImage(gmCache('mtGl'+t.p,64,64,mtGlowBake(MT_GL[t.p])),x-z*.85,y-z*.85,z*1.7,z*1.7)}
  const sp=gmCache('mtSp',16,16,mtSparkBake);for(let i=0;i<(t.p==='star'?3:2);i++){const a=now*(t.p==='star'?3:1.8)+i*TAU/(t.p==='star'?3:2)+r+q,s2=7+6*Math.max(0,Math.sin(now*7+i*2+r));c.globalAlpha=.9;c.drawImage(sp,x+Math.cos(a)*z*.46-s2/2,y+Math.sin(a)*z*.46-s2/2,s2,s2)}
  c.globalAlpha=1}
function mtDrawFx(c,B){for(const f of mtFx){const k=f.a/(f.t==='star'?.55:.4);if(k>=1)continue;c.save();
  if(f.t==='row'){const g=c.createLinearGradient(0,MT_Y+f.r*MT_C,0,MT_Y+(f.r+1)*MT_C);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');c.globalAlpha=1-k;c.fillStyle=g;c.fillRect(MT_X,MT_Y+f.r*MT_C-6,B,MT_C+12)}
  else if(f.t==='bomb'){const x=MT_X+(f.c+.5)*MT_C,y=MT_Y+(f.r+.5)*MT_C;c.globalAlpha=1-k;c.beginPath();c.arc(x,y,MT_C*.5+k*MT_C*1.4,0,TAU);c.fillStyle='rgba(255,214,90,.5)';c.fill();c.lineWidth=6;c.strokeStyle='#FFF6B8';c.stroke()}
  else{c.globalAlpha=(1-k)*.8;c.fillStyle='#FFF6D0';c.fillRect(MT_X,MT_Y,B,B)}
  c.restore()}}
function mtDraw(c){const B=MT_N*MT_C,now=performance.now()/1000;
  c.drawImage(gmCache('mt',GM_W,GM_H,mtBake),0,0,GM_W,GM_H);
  c.save();mtRR(c,MT_X,MT_Y,B,B,10);c.clip();
  if(mtSel){mtRR(c,MT_X+mtSel[1]*MT_C+3,MT_Y+mtSel[0]*MT_C+3,MT_C-6,MT_C-6,10);c.fillStyle='#FFD23F';c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke()}
  for(let r=0;r<MT_N;r++)for(let q=0;q<MT_N;q++){const t=mtG[r][q];if(!t||t.sc<=0)continue;
    let s=t.sc;if(mtSel&&mtSel[0]===r&&mtSel[1]===q)s*=1+.06*Math.sin(now*10);
    if(mtHint&&mtHint.some(h=>h[0]===r&&h[1]===q))s*=1+.1*Math.sin(now*8);
    let x=MT_X+(q+t.dx+.5)*MT_C,y=MT_Y+(r+t.dy+.5)*MT_C,z=56*s,zw=z,zh=z;
    if(t.p){mtPower(c,t,x,y,z,now,r,q);const w=Math.sin(now*8+r+q);if(t.p==='row'){zw*=1+.07*w;zh*=1-.04*w}else if(t.p==='bomb'){x+=Math.sin(now*34+q)*1.4;y+=Math.cos(now*29+r)*1.4;zw*=1+.05*w;zh*=1+.05*w}else{zw*=1+.06*w;zh*=1+.06*w}}
    gmShadow(c,x-4,y+z*.33,z*.82,z*.3,.32*s);c.drawImage(gmSp[t.k],x-zw/2,y-zh/2,zw,zh);
    }
  mtDrawFx(c,B);
  c.restore();c.drawImage(gmCache('mtI',GM_W,GM_H,mtBakeI),0,0,GM_W,GM_H);
  if(mtKbd&&S==='gmPlay'){c.save();c.setLineDash([7,5]);c.lineWidth=4;c.strokeStyle=INK;mtRR(c,MT_X+mtCur[1]*MT_C+2,MT_Y+mtCur[0]*MT_C+2,MT_C-4,MT_C-4,10);c.stroke();c.restore()}
  c.textAlign='center';c.lineJoin='round';
  if(mtMsg){const a=Math.min(1,(1.1-mtMsg.t)*3),z=1+Math.max(0,.25-mtMsg.t)*1.2;c.save();c.globalAlpha=a;c.translate(GM_W/2,98);c.scale(z,z);c.font='600 36px Mitr,sans-serif';c.lineWidth=7;c.strokeStyle=INK;c.strokeText(mtMsg.tx,0,0);c.fillStyle='#FFE45C';c.fillText(mtMsg.tx,0,0);c.restore()}
  if(S==='gmPlay'&&gmPlayed<9){c.font='500 19px Mitr,sans-serif';c.lineWidth=5;c.strokeStyle='#FFF4D6';c.strokeText('แตะ 2 ช่องที่ติดกัน หรือลากสลับ',GM_W/2,MT_Y+B+42);c.fillStyle=INK;c.fillText('แตะ 2 ช่องที่ติดกัน หรือลากสลับ',GM_W/2,MT_Y+B+42)}}

/* ---- ผึ้งบินเก็บน้ำหวาน (HONEY FLIGHT): flappy-style. Tap / Space / Up flaps; branch pairs scroll left. Honey +10 (x1..x3 for streaks of 5), passing a gap +5, a hit costs a heart. 60 s. ---- */
const HF_X=130,HF_TOP=64,HF_FLOOR=GM_H-58,HF_G=1250,HF_FLAP=-410,HF_COLW=60,HF_HITW=50,HF_GX=270,HF_R=21;
let hfY=300,hfVy=0,hfGo=false,hfObs=[],hfHon=[],hfNext=0,hfLast=300,hfScore=0,hfLives=3,hfHoney=0,hfPassed=0,hfHits=0,hfStreak=0,hfBestStreak=0,hfInv=0,hfScroll=0,hfPose='fly',hfPoseT=0,hfWing=0;
const hfSpeed=()=>Math.min(250,170+gmPlayed*1.4),hfGapH=()=>Math.max(152,186-gmPlayed*.55),hfMult=()=>1+Math.min(2,Math.floor(hfStreak/5));
function hfSetup(){hfY=300;hfVy=0;hfGo=false;hfObs=[];hfHon=[];hfNext=0;hfLast=300;hfScore=0;hfLives=3;hfHoney=0;hfPassed=0;hfHits=0;hfStreak=0;hfBestStreak=0;hfInv=0;hfScroll=0;hfPose='fly';hfPoseT=0;hfWing=0}
function hfFlap(){if(S!=='gmPlay')return;hfGo=true;hfVy=HF_FLAP;hfWing=0;gmSfx('tick')}
function hfSpawn(){const gh=hfGapH(),x=GM_W+70,lo=HF_TOP+gh/2+14,hi=HF_FLOOR-gh/2-6,gy=Math.max(lo,Math.min(hi,hfLast+rnd(-170,170)));
  hfObs.push({x,gy,gh,pass:false,hit:false});hfHon.push({x,y:gy,ph:rnd(0,TAU),taken:false},{x:x-HF_GX/2,y:(hfLast+gy)/2,ph:rnd(0,TAU),taken:false});hfLast=gy}
function hfHurt(){if(hfInv>0)return;hfLives--;hfHits++;hfStreak=0;hfInv=1.6;hfPose='oops';hfPoseT=.6;gmShake=1;gmFlash=1;gmBurst(HF_X,hfY,'#E8364A',10);gmSfx('land');if(hfLives<=0)gmFinish('over')}
function hfCirc(x0,x1,y0,y1){const cx=Math.max(x0,Math.min(HF_X,x1)),cy=Math.max(y0,Math.min(hfY,y1));return(HF_X-cx)**2+(hfY-cy)**2<HF_R*HF_R}
function hfUpdate(dt){dt=Math.min(dt,.05);const sp=hfSpeed();
  if(!hfGo&&gmPlayed>1.4)hfGo=true;
  if(hfGo){hfVy+=HF_G*dt;hfY+=hfVy*dt}else hfY=300+Math.sin(gmPlayed*5)*7;
  if(hfY<HF_TOP){hfY=HF_TOP;if(hfVy<0)hfVy=0}
  if(hfY>HF_FLOOR){hfY=HF_FLOOR;hfHurt();hfVy=-340}
  hfInv=Math.max(0,hfInv-dt);if(hfPoseT>0){hfPoseT-=dt;if(hfPoseT<=0)hfPose='fly'}
  hfWing+=dt*(hfVy<0?18:11);hfScroll+=sp*dt;hfNext-=sp*dt;if(hfNext<=0){hfSpawn();hfNext+=HF_GX}
  for(const o of hfObs){o.x-=sp*dt;
    if(!o.pass&&o.x+HF_COLW/2<HF_X-HF_R){o.pass=true;if(!o.hit){hfPassed++;hfScore+=5;gmFloats.push({x:HF_X+34,y:hfY-40,t:0,tx:'+5',col:'#FFFFFF'})}}
    if(hfInv<=0&&(hfCirc(o.x-HF_HITW/2,o.x+HF_HITW/2,-60,o.gy-o.gh/2)||hfCirc(o.x-HF_HITW/2,o.x+HF_HITW/2,o.gy+o.gh/2,GM_H))){o.hit=true;hfHurt();hfVy=Math.min(hfVy,-120)}}
  for(const h of hfHon){h.x-=sp*dt;if(h.taken)continue;
    if(Math.hypot(h.x-HF_X,h.y-hfY)<HF_R+16){h.taken=true;hfHoney++;hfStreak++;hfBestStreak=Math.max(hfBestStreak,hfStreak);const pts=10*hfMult();hfScore+=pts;hfPose='yum';hfPoseT=.28;
      gmBurst(h.x,h.y,'#FFB300',9);gmFloats.push({x:h.x,y:h.y-24,t:0,tx:'+'+pts});gmSfx(hfStreak%5===0?'rise':'pop')}
    else if(h.x<-30){h.taken=true;hfStreak=0}}
  while(hfObs.length&&hfObs[0].x<-80)hfObs.shift();while(hfHon.length&&hfHon[0].x<-60)hfHon.shift()}
function hfLogBake(x){const g=x.createLinearGradient(0,0,64,0);g.addColorStop(0,'#7A4A22');g.addColorStop(.55,'#B77C3A');g.addColorStop(.85,'#DDA661');g.addColorStop(1,'#B77C3A');x.fillStyle=g;x.fillRect(2,0,60,64);
  x.fillStyle='rgba(50,26,8,.32)';for(const bx of[16,30,42])x.fillRect(bx,0,3,64);x.fillStyle='rgba(255,236,190,.38)';x.fillRect(49,0,4,64);x.fillStyle=INK;x.fillRect(0,0,4,64);x.fillRect(60,0,4,64)}
function hfCapBake(x){const leaf=(cx,cy,rx,ry,a,col)=>{x.save();x.translate(cx,cy);x.rotate(a);x.beginPath();x.ellipse(0,0,rx,ry,0,0,TAU);x.fillStyle=col;x.fill();x.lineWidth=3;x.strokeStyle=INK;x.stroke();x.restore()};
  leaf(12,26,16,8,-.75,'#3F9A45');leaf(84,26,16,8,.75,'#4FAE50');leaf(22,10,15,7,-.35,'#5DB650');leaf(74,10,15,7,.35,'#6BC25A');leaf(48,6,13,7,0,'#78CE63');
  x.beginPath();x.ellipse(48,42,34,14,0,0,TAU);let g=x.createLinearGradient(14,0,82,0);g.addColorStop(0,'#7A4A22');g.addColorStop(1,'#D9A05A');x.fillStyle=g;x.fill();x.lineWidth=4;x.strokeStyle=INK;x.stroke();
  x.beginPath();x.ellipse(48,39,25,8.5,0,0,TAU);x.fillStyle='#EBC688';x.fill();x.lineWidth=2;x.strokeStyle='#A8742F';x.stroke();x.beginPath();x.ellipse(48,39,14,4.5,0,0,TAU);x.stroke()}
const hfHillBake=(f,ph,base,amp,c0,c1)=>x=>{x.beginPath();x.moveTo(-6,GM_H);for(let px=-6;px<=GM_W+6;px+=6)x.lineTo(px,base-amp*(Math.sin(px/GM_W*TAU*f+ph)*.6+Math.sin(px/GM_W*TAU*f*2+ph*2)*.4));x.lineTo(GM_W+6,GM_H);x.closePath();
  const g=x.createLinearGradient(0,base-amp,0,GM_H);g.addColorStop(0,c1);g.addColorStop(1,c0);x.fillStyle=g;x.fill();x.lineWidth=4;x.strokeStyle=INK;x.stroke()};
function hfGroundBake(x){x.fillStyle='#4FAE50';x.fillRect(0,6,GM_W,28);x.fillStyle='#8B5A2B';x.fillRect(0,22,GM_W,12);x.fillStyle='#6E4521';x.fillRect(0,22,GM_W,3);
  x.fillStyle='#6BC25A';for(let px=0;px<=GM_W;px+=40){x.beginPath();x.moveTo(px-8,8);x.lineTo(px,0);x.lineTo(px+8,8);x.fill()}
  x.fillStyle=INK;x.fillRect(0,5,GM_W,3);x.fillStyle='rgba(255,255,255,.28)';x.fillRect(0,8,GM_W,3)}
function hfGlowBake(x){const g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(255,214,90,.85)');g.addColorStop(1,'rgba(255,214,90,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}
function hfDraw(c){const now=performance.now()/1000,tile=(img,sc)=>{const o=-((hfScroll*sc)%GM_W);c.drawImage(img,o,0,GM_W,GM_H);c.drawImage(img,o+GM_W,0,GM_W,GM_H)};
  tile(gmCache('hfH1',GM_W,GM_H,hfHillBake(1,.6,GM_H-170,30,'#7FC66D','#A8DE8C')),.18);tile(gmCache('hfH2',GM_W,GM_H,hfHillBake(2,2.2,GM_H-112,26,'#5DB052','#86D474')),.4);
  const log=gmCache('hfLog',64,64,hfLogBake),cap=gmCache('hfCap',96,64,hfCapBake);
  for(const o of hfObs){const tx=o.x-HF_COLW/2,ty=o.gy-o.gh/2,by=o.gy+o.gh/2;
    c.drawImage(log,tx,by+6,HF_COLW,GM_H-by);c.drawImage(cap,o.x-48,by-40,96,64);
    c.drawImage(log,tx,-8,HF_COLW,ty+2);c.save();c.translate(o.x,ty);c.scale(1,-1);c.drawImage(cap,-48,-40,96,64);c.restore()}
  {const g=gmCache('hfG',GM_W,34,hfGroundBake),o=-((hfScroll)%GM_W);c.drawImage(g,o,GM_H-34,GM_W,34);c.drawImage(g,o+GM_W,GM_H-34,GM_W,34)}
  for(const o of hfObs)gmShadow(c,o.x-16,GM_H-24,104,14,.4);
  const glow=gmCache('hfGl',64,64,hfGlowBake);
  for(const h of hfHon){if(h.taken)continue;const bob=Math.sin(now*4+h.ph)*4,p=1+.12*Math.sin(now*6+h.ph);c.drawImage(glow,h.x-30*p,h.y+bob-30*p,60*p,60*p);gmShadow(c,h.x-4,h.y+bob+24,26,8,.2);c.drawImage(gmSp.honey,h.x-20,h.y+bob-22,40,40)}
  const f=hfPose==='oops'?'bfOops':hfPose==='yum'?'bfYum':(Math.floor(hfWing)%2?'bfDn':'bfUp'),hh=Math.max(0,Math.min(1,(HF_FLOOR-hfY)/(HF_FLOOR-HF_TOP)));
  gmShadow(c,HF_X-8,GM_H-24,84-34*hh,16-5*hh,.4-.2*hh);
  if(!(hfInv>0&&Math.floor(hfInv*12)%2)){c.save();c.translate(HF_X,hfY);c.rotate(Math.max(-.35,Math.min(.5,hfVy*.0013)));c.drawImage(gmSp[f],-62,-70,124,124);c.restore()}
  c.textAlign='center';c.lineJoin='round';
  if(S==='gmPlay'&&!hfGo){const t='แตะหรือกดเว้นวรรคเพื่อกระพือปีก';c.font='500 19px Mitr,sans-serif';c.lineWidth=5;c.strokeStyle='#FFF4D6';c.strokeText(t,GM_W/2,hfY+84);c.fillStyle=INK;c.fillText(t,GM_W/2,hfY+84)}
  if(hfMult()>1){const t='น้ำหวาน x'+hfMult();c.font='600 24px Mitr,sans-serif';c.lineWidth=6;c.strokeStyle=INK;c.strokeText(t,GM_W/2,82);c.fillStyle='#FFE45C';c.fillText(t,GM_W/2,82)}}

function gmMakeBg(){const w=gmCv.width,h=gmCv.height,k=w/GM_W;gmBg=document.createElement('canvas');gmBg.width=w;gmBg.height=h;const c=gmBg.getContext('2d');c.scale(k,k);
  const sky=c.createLinearGradient(0,0,0,GM_H);sky.addColorStop(0,'#FFF1B8');sky.addColorStop(.55,'#DDF3A6');sky.addColorStop(1,'#A6E08A');c.fillStyle=sky;c.fillRect(0,0,GM_W,GM_H);
  const sg=c.createRadialGradient(400,92,6,400,92,110);sg.addColorStop(0,'rgba(255,240,160,.95)');sg.addColorStop(1,'rgba(255,240,160,0)');c.fillStyle=sg;c.fillRect(280,0,200,230);
  c.lineWidth=4;c.strokeStyle=INK;c.fillStyle='#FFD23F';c.beginPath();c.arc(400,92,30,0,TAU);c.fill();c.stroke();
  c.save();c.translate(400,92);for(let i=0;i<5;i++){const a1=(100+i*17)*Math.PI/180,a2=a1+.11;c.fillStyle='rgba(255,250,200,.13)';c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a1)*900,Math.sin(a1)*900);c.lineTo(Math.cos(a2)*900,Math.sin(a2)*900);c.closePath();c.fill()}c.restore();
  for(const[x,y,s]of[[90,110,1],[250,70,.75],[330,190,.6]]){const cg=c.createLinearGradient(0,y-22*s,0,y+24*s);cg.addColorStop(0,'#fff');cg.addColorStop(1,'#C9DDEC');c.fillStyle=cg;c.beginPath();c.ellipse(x,y,46*s,22*s,0,0,TAU);c.ellipse(x-26*s,y+6*s,26*s,16*s,0,0,TAU);c.ellipse(x+28*s,y+8*s,28*s,16*s,0,0,TAU);c.fill()}
  if(gmCur!=='fly')for(const[x,y,rx,ry,c0,c1]of[[90,GM_H-70,190,96,'#66B258','#8CDA7A'],[390,GM_H-60,210,84,'#489446','#6EC868']]){const hg=c.createLinearGradient(x-rx,0,x+rx,0);hg.addColorStop(0,c0);hg.addColorStop(1,c1);c.fillStyle=hg;c.beginPath();c.ellipse(x,y,rx,ry,0,Math.PI,TAU);c.fill();c.lineWidth=4;c.stroke()}
  c.fillStyle='#8B5A2B';c.fillRect(0,GM_H-10,GM_W,10);c.fillStyle='#6E4521';c.fillRect(0,GM_H-10,GM_W,3);c.fillStyle=INK;c.fillRect(0,GM_H-12,GM_W,3);
  c.fillStyle='#4FAE50';for(let x=14;x<GM_W;x+=34){c.beginPath();c.moveTo(x-6,GM_H-12);c.lineTo(x,GM_H-24-(x*7%9));c.lineTo(x+6,GM_H-12);c.fill()}
  gmBgDirty=false}
function gmHeart(c,x,y,s,full){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,10);c.bezierCurveTo(-22,-4,-10,-22,0,-8);c.bezierCurveTo(10,-22,22,-4,0,10);c.fillStyle=full?'#E8364A':'rgba(26,16,51,.22)';c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();
  if(full){c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(-6,-6,3,2,-.6,0,TAU);c.fill()}c.restore()}
// pill with text; ax is the x anchor (align 'l' | 'c' | 'r')
function gmPill(c,t,ax,al,hot){c.font='600 22px Mitr,sans-serif';const w=c.measureText(t).width+26,x=al==='r'?ax-w:al==='c'?ax-w/2:ax;
  c.beginPath();if(c.roundRect)c.roundRect(x-3,15,w,38,14);else c.rect(x-3,15,w,38);c.fillStyle='rgba(20,10,40,.32)';c.fill();
  c.beginPath();if(c.roundRect)c.roundRect(x,10,w,38,14);else c.rect(x,10,w,38);c.fillStyle=hot?'#FF8C8C':'#FFF4D6';c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();
  c.fillStyle=INK;c.textAlign='center';c.textBaseline='middle';c.fillText(t,x+w/2,30);c.textBaseline='alphabetic'}
function gmDraw(dt){if(!gmEl||gmEl.style.display==='none')return;const c=gmG,k=gmK;if(gmBgDirty)gmMakeBg();
  c.setTransform(1,0,0,1,0,0);c.drawImage(gmBg,0,0);c.setTransform(k,0,0,k,0,0);
  if(gmShake>0){gmShake=Math.max(0,gmShake-dt*3);c.translate(rnd(-1,1)*7*gmShake,rnd(-1,1)*5*gmShake)}
  if(gmCur==='catch')gmDrawCatch(c);else if(gmCur==='shoot')shDraw(c);else if(gmCur==='smash')smDraw(c);else if(gmCur==='run')rnDraw(c);else if(gmCur==='fly')hfDraw(c);else mtDraw(c);
  c.drawImage(gmCache('vig',GM_W,GM_H,gmVigBake),0,0,GM_W,GM_H);
  for(let i=gmParts.length-1;i>=0;i--){const p=gmParts[i];p.life+=dt;if(p.life>=p.max){gmParts.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=360*dt;c.globalAlpha=1-p.life/p.max;c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.r,0,TAU);c.fill()}
  c.globalAlpha=1;
  for(let i=gmFloats.length-1;i>=0;i--){const f=gmFloats[i];f.t+=dt;if(f.t>.9){gmFloats.splice(i,1);continue}c.globalAlpha=1-f.t/.9;c.font='600 28px Mitr,sans-serif';c.textAlign='center';c.lineWidth=6;c.strokeStyle=INK;c.lineJoin='round';c.strokeText(f.tx,f.x,f.y-f.t*50);c.fillStyle=f.col||'#FFE45C';c.fillText(f.tx,f.x,f.y-f.t*50)}
  c.globalAlpha=1;c.setTransform(k,0,0,k,0,0);
  if(gmFlash>0){gmFlash=Math.max(0,gmFlash-dt*2.4);c.fillStyle=`rgba(232,54,74,${gmFlash*.3})`;c.fillRect(0,0,GM_W,GM_H)}
  if(gmCur==='catch'){for(let i=0;i<3;i++)gmHeart(c,28+i*34,28,1,i<gmLives);gmPill(c,'คะแนน '+gmScore,GM_W-12,'r')}
  else if(gmCur==='shoot'){gmPill(c,'ยิง '+shShots,12,'l');gmPill(c,'คะแนน '+shScore,GM_W-12,'r')}
  else if(gmCur==='smash'){gmPill(c,'กำจัด '+(smKill.snail+smKill.grasshopper+smKill.fish),12,'l');gmPill(c,'คะแนน '+smScore,GM_W-12,'r')}
  else if(gmCur==='run'){for(let i=0;i<3;i++)gmHeart(c,28+i*34,28,1,i<rnLives);gmPill(c,'คะแนน '+rnScore,GM_W-12,'r')}
  else if(gmCur==='fly'){for(let i=0;i<3;i++)gmHeart(c,28+i*34,28,1,i<hfLives);gmPill(c,'คะแนน '+hfScore,GM_W-12,'r')}
  else{gmPill(c,'จับคู่ '+mtMatches,12,'l');gmPill(c,'คะแนน '+mtScore,GM_W-12,'r')}
  gmPill(c,'เหลือ '+gmTime(gmLeft),GM_W/2+(gmCur==='catch'||gmCur==='run'||gmCur==='fly'?-4:gmCur==='shoot'?6:10),'c',S==='gmPlay'&&gmLeft<=10&&Math.floor(gmLeft*2)%2===0)}
function gmFit(){if(!gmEl)return;gmEl.style.display='flex';const tw=$('#titleWrap').getBoundingClientRect(),top=Math.max(96,Math.round(tw.bottom)+4);gmEl.style.top=top+'px';if(gmView==='lobby')return;
  const ph=$('#gpick').offsetHeight+8,sc=Math.max(.3,Math.min((cssW-24)/GM_W,(cssH-top-ph-26)/GM_H)),w=Math.round(GM_W*sc),h=Math.round(GM_H*sc),d=Math.min(devicePixelRatio||1,1.5);
  gmCv.style.width=w+'px';gmCv.style.height=h+'px';gmCv.width=Math.round(w*d);gmCv.height=Math.round(h*d);gmK=gmCv.width/GM_W;gmGen++;gmBgDirty=true}
function gmInit(){if(gmEl)return;gmEl=document.createElement('div');gmEl.id='gm';
  gmEl.innerHTML='<div id="globby"></div><div class="seg" id="gpick"><button data-g="lobby">‹ เลือกเกมอื่น</button></div><div id="gbox"><canvas id="gcv"></canvas><div id="gover"></div></div>';$('#app').appendChild(gmEl);gmCv=$('#gcv');gmG=gmCv.getContext('2d');
  $('#gpick').addEventListener('click',e=>{if(!e.target.closest('button'))return;e.stopPropagation();SFX.init();SFX.pop();gmLobby()});
  $('#globby').addEventListener('click',e=>{const b=e.target.closest('.gcard');if(!b||b.classList.contains('ld'))return;e.stopPropagation();SFX.init();SFX.pop();b.classList.add('ld');b.querySelector('small').textContent='กำลังเตรียมเกม…';setTimeout(()=>gmOpen(b.dataset.g),60)});
  const px=e=>{const r=gmCv.getBoundingClientRect();return(e.clientX-r.left)/r.width*GM_W};
  gmCv.addEventListener('pointerdown',e=>{e.stopPropagation();SFX.init();
    if(gmCur==='shoot'){if(S==='gmPlay'){shAim(e);shFire()}return}
    if(gmCur==='smash'){if(S==='gmPlay'){const r=gmCv.getBoundingClientRect();smTap((e.clientX-r.left)/r.width*GM_W,(e.clientY-r.top)/r.height*GM_H)}return}
    if(gmCur==='fly'){hfFlap();return}
    if(gmCur==='run'){if(S==='gmPlay'){rnDn={x:e.clientX,y:e.clientY,done:false};try{gmCv.setPointerCapture(e.pointerId)}catch(_){}}return}
    if(gmCur==='match'){mtPress(e);try{gmCv.setPointerCapture(e.pointerId)}catch(_){}return}
    gmF.tx=px(e);gmF.ptr=true;try{gmCv.setPointerCapture(e.pointerId)}catch(_){}});
  gmCv.addEventListener('pointerup',e=>{mtDown=null;if(rnDn){if(!rnDn.done&&S==='gmPlay'){const r=gmCv.getBoundingClientRect();rnMove(e.clientX-r.left<r.width/2?-1:1)}rnDn=null}});gmCv.addEventListener('pointercancel',()=>{mtDown=null;rnDn=null});
  gmCv.addEventListener('pointermove',e=>{if(gmCur==='run'){if(rnDn&&!rnDn.done&&S==='gmPlay'){const dx=e.clientX-rnDn.x,dy=e.clientY-rnDn.y;if(dy<-28&&-dy>Math.abs(dx)){rnJump();rnDn.done=true}else if(Math.abs(dx)>28){rnMove(dx>0?1:-1);rnDn.done=true}}return}if(gmCur==='match'){mtDrag(e);return}if(e.pointerType!=='mouse'&&!e.buttons)return;
    if(gmCur==='shoot'){if(S==='gmPlay')shAim(e)}else if(gmCur==='catch'){gmF.tx=px(e);gmF.ptr=true}});
  $('#gover').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();SFX.init();SFX.pop();if(b.dataset.a==='back')gmLobby();else gmBegin()});
  addEventListener('keyup',e=>{gmKeys[gmKey(e)]=false});addEventListener('blur',()=>{for(const k in gmKeys)gmKeys[k]=false})}
function gmHide(){document.body.classList.remove('gmOn');if(gmEl)gmEl.style.display='none';for(const k in gmKeys)gmKeys[k]=false;gmView='lobby';gmFree()}
BOOTH.games={no3d:true,readStates:['gmOver'],layout(){if(gmEl&&mode==='games')gmFit()},
  start(){document.body.classList.add('gmOn');gmInit();setCSS({main:'#4FAE50',light:'#E8FFB8',bg1:'#0E2A1A',bg2:'#2F7A3A'});gsap.set('#titleWrap',{autoAlpha:1,y:0});hush();gmLobby()},
  tap(){if(S==='gmReady'||S==='gmOver')gmBegin()},again(){},
  keydown(e){if(S==='gmLobby')return false;const k=gmKey(e);if(gmCur==='smash'&&S==='gmPlay'){let i=SM_KEYS.indexOf(k);if(i<0)i=SM_KEYS2.indexOf(k);if(i>=0){smHit(i);e.preventDefault();return true}}
    if(gmCur==='run'&&S==='gmPlay'&&(k==='ArrowLeft'||k==='ArrowRight'||k==='a'||k==='d')){e.preventDefault();if(!e.repeat)rnMove(k==='ArrowLeft'||k==='a'?-1:1);return true}
    if(gmCur==='run'&&S==='gmPlay'&&(k==='ArrowUp'||k==='w'||k===' ')){e.preventDefault();if(!e.repeat)rnJump();return true}
    if(gmCur==='fly'&&S==='gmPlay'&&(k===' '||k==='Enter'||k==='ArrowUp'||k==='w')){e.preventDefault();if(!e.repeat)hfFlap();return true}
    if(gmCur==='match'&&S==='gmPlay'&&mtKey(e,k))return true;
    if(k==='ArrowLeft'||k==='ArrowRight'||k==='a'||k==='d'){gmKeys[k]=true;e.preventDefault();return true}
    if(k==='Enter'||k===' '){if(S==='gmReady'||S==='gmOver')gmBegin();else if(S==='gmPlay'&&gmCur==='shoot'){e.preventDefault();shFire()}return true}return false},
  resize(){if(mode==='games')gmFit()},
  hide:gmHide,leave:gmHide,stop(){},
  frame(dt){if(S==='gmLobby')return;if(S==='gmPlay'){gmLeft-=dt;gmPlayed+=dt;if(gmCur==='catch')gmUpdate(dt);else if(gmCur==='shoot')shUpdate(dt);else if(gmCur==='smash')smUpdate(dt);else if(gmCur==='run')rnUpdate(dt);else if(gmCur==='fly')hfUpdate(dt);else mtUpdate(dt);if(S==='gmPlay'&&gmLeft<=0){gmLeft=0;gmFinish('time')}}gmDraw(dt)}};

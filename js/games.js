/* Buzz Tarot · games.js — ซุ้มเกม (booth, loaded on first entry by loadBooth()): farm mini-games on a 2D canvas.
   The objects are the site's 3D toon models baked into sprites (gsBake), so the games look like the booths. Three timed games: catcher, shooter, pest smasher. */
if(typeof BUILD==='undefined'||BUILD!=='0d324cfd55'){window.__stale=1;throw new Error('booth file is from a newer deploy; reloading')}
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
   o.yaws   list of angles (radians) to use in place of o.frames
   o.tilt   lean the model towards the camera, so it is seen from above
   o.dist   camera distance (keeps depth edges the same on any canvas size); o.ink scales the outline
   o.each   called with (model group, frame number) before each frame, to move parts
   Run it from a booth or the hub, never from inside a frame: it draws on the shared GL canvas and clears it afterwards. */
function gsBake(name,o={}){
  const S=o.size||160,yaws=o.yaws,n=yaws?yaws.length:o.frames||1,E=o.extent||2.4,out=[];
  const gc=renderer.domElement,aspect=gc.width/gc.height;
  const fh=gc.height*E/S,fov=o.dist?Math.atan(fh/(2*o.dist))*360/Math.PI:22,dist=o.dist||fh/(2*Math.tan(fov*Math.PI/360)),cm=new THREE.PerspectiveCamera(fov,aspect,.5,60);cm.position.set(0,0,dist);cm.lookAt(0,0,0);
  // hide the booth's objects but keep the lights
  const hidden=scene.children.filter(c=>c.visible&&!c.isLight);hidden.forEach(c=>c.visible=false);
  const root=new THREE.Group(),spin=new THREE.Group();root.add(spin);GS_OBJ[name](spin);root.rotation.x=o.tilt||0;scene.add(root);
  const th=edgeMat.uniforms.thick.value,tn=edgeMat.uniforms.thin.value,rts=[rtColor,rtNorm,rtEdge];edgeMat.uniforms.thick.value=th*(o.ink||1);edgeMat.uniforms.thin.value=tn*(o.ink||1);
  // the passes only need the square that gets cropped out (plus a margin for the outline)
  for(const rt of rts){const q=rt.width/gc.width,a=Math.ceil((S+16)*q);rt.scissor.set(Math.floor((rt.width-a)/2),Math.floor((rt.height-a)/2),a,a);rt.scissorTest=true}
  try{for(let i=0;i<n;i++){
    spin.rotation.y=yaws?yaws[i]:i/n*TAU;if(o.each)o.each(spin,i);
    cm.layers.enableAll();renderer.setRenderTarget(rtColor);renderer.clear();renderer.render(scene,cm);
    cm.layers.set(0);scene.overrideMaterial=normMat;renderer.setRenderTarget(rtNorm);renderer.clear();renderer.render(scene,cm);scene.overrideMaterial=null;cm.layers.enableAll();
    edgeMat.uniforms.tColor.value=rtColor.texture;edgeMat.uniforms.tNorm.value=rtNorm.texture;edgeMat.uniforms.tDepth.value=rtNorm.depthTexture;edgeMat.uniforms.cn.value=cm.near;edgeMat.uniforms.cf.value=cm.far;
    quad.material=edgeMat;renderer.setRenderTarget(rtEdge);renderer.render(quadS,quadC);outMat.uniforms.tSrc.value=rtEdge.texture;
    quad.material=outMat;renderer.setRenderTarget(null);renderer.render(quadS,quadC);
    const c=document.createElement('canvas');c.width=c.height=S;c.getContext('2d').drawImage(gc,Math.round((gc.width-S)/2),Math.round((gc.height-S)/2),S,S,0,0,S,S);out.push(c)}}
  finally{for(const rt of rts){rt.scissorTest=false;rt.scissor.set(0,0,rt.width,rt.height)}edgeMat.uniforms.thick.value=th;edgeMat.uniforms.thin.value=tn;scene.remove(root);root.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}});hidden.forEach(c=>c.visible=true);renderer.setRenderTarget(null);renderer.clear()}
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
const GM_GAMES=[{k:'catch',th:'ชาวไร่รับผลผลิต',en:'HARVEST CATCH',ok:true},{k:'shoot',th:'ยิงผลิตผล',en:'FRUIT SHOOTER',ok:true},{k:'smash',th:'บี้ศัตรูพืช',en:'PEST SMASH',ok:true},{k:'match',th:'จับคู่ผลผลิต',en:'HARVEST MATCH',ok:true},{k:'run',th:'รันนี่',en:'RANNEE',ok:true},{k:'fly',th:'ผึ้งบินเก็บน้ำหวาน',en:'HONEY FLIGHT',ok:true},{k:'kart',th:'ผึ้งซิ่ง',en:'HONEY KART',ok:true},{k:'pok',th:'โต๊ะไพ่ทาโรต์',en:'TAROT CARD TABLE',ok:true}];
const GM_TIME={catch:60,shoot:90,smash:45,match:60,run:120,fly:60,kart:170};
const GM_RANK={kart:[[600,'มือใหม่หัดซิ่ง'],[1200,'นักซิ่งฝีมือดี'],[1700,'เซียนสนามแข่ง'],[1e9,'ราชาผึ้งซิ่ง']],fly:[[300,'ผึ้งหัดบิน'],[700,'ผึ้งนักเก็บน้ำหวาน'],[1300,'ผึ้งนักบินฝีมือดี'],[1e9,'ราชินีน้ำหวาน']],catch:[[10,'ชาวไร่มือใหม่'],[25,'ชาวไร่ฝีมือดี'],[45,'ชาวไร่เทพ'],[1e9,'ราชาแห่งไร่']],shoot:[[300,'มือใหม่หัดยิง'],[800,'นักยิงผลผลิต'],[1600,'เซียนสวนผลไม้'],[1e9,'ราชาแห่งสวน']],smash:[[100,'มือใหม่หัดบี้'],[200,'นักกำจัดศัตรูพืช'],[300,'เซียนบี้'],[1e9,'ผู้พิทักษ์แปลงนา']],match:[[500,'มือใหม่หัดเก็บ'],[1200,'คนสวนฝีมือดี'],[2200,'เซียนเก็บเกี่ยว'],[1e9,'ราชาแห่งผลผลิต']],run:[[400,'นักวิ่งหน้าใหม่'],[900,'นักวิ่งคล่องแคล่ว'],[1600,'เซียนวิ่งหนี'],[1e9,'ราชาแห่งแปลงผัก']]};
let gmEl=null,gmCv=null,gmG=null,gmK=1,gmSp=null,gmBg=null,gmBgDirty=true,gmIcons={};
const gmKeys={};
let gmCur='catch',gmLeft=60,gmPlayed=0,gmParts=[],gmFloats=[],gmShake=0,gmFlash=0,gmBests={catch:0,shoot:0,smash:0,match:0,run:0,fly:0,kart:0};
let gmF={x:GM_W/2,tx:GM_W/2,ptr:false,pose:'idle',poseT:0,vx:0};
let gmItems=[],gmScore=0,gmLives=3,gmSpawnT=0,gmInterval=70/60,gmSpeed=132,gmRamp=0,gmGot={tomato:0,corn:0},gmHit=0,gmMiss=0;
try{gmBests.catch=+localStorage.getItem('buzzCatchBest')||0;gmBests.shoot=+localStorage.getItem('buzzShootBest')||0;gmBests.smash=+localStorage.getItem('buzzSmashBest')||0;gmBests.match=+localStorage.getItem('buzzMatchBest')||0;gmBests.run=+localStorage.getItem('buzzRanNeeBest')||0;gmBests.fly=+localStorage.getItem('buzzHoneyFlightBest')||0;gmBests.kart=+localStorage.getItem('buzzHoneyKartBest')||0}catch(e){}
const gmKey=e=>e.key.length===1?e.key.toLowerCase():e.key;
function gmSfx(n,...a){try{if(SFX[n])SFX[n](...a)}catch(e){}}
/* Each game bakes only the sprites it draws, when it is opened, and drops them again on the way back to the lobby. */
const GM_BK={tomato:['tomato',160,2.4],corn:['corn',160,2.4],apple:['apple',160,2.4],eggplant:['eggplant',160,2.4],carrot:['carrot',160,2.4],grasshopper:['grasshopper',160,2.4],snail:['snail',160,2.4],fish:['fish',160,2.4],
  honey:['honey',120,1.9],bfUp:['beeUp',240,2.7],bfDn:['beeDn',240,2.7],bfYum:['beeYum',240,2.7],bfOops:['beeOops',240,2.7],mallet:['mallet',200,3.1],snailS:['snailS',210,3.2],grasshopperS:['grasshopperS',210,3.2],fishS:['fishS',210,3.2],
  farmer:['farmer',300,2.7],catch:['farmerCatch',300,2.7],oops:['farmerOops',300,2.7],rbIdle:['farmerBackIdle',300,2.7],rbCatch:['farmerBackCatch',300,2.7],rbOops:['farmerBackOops',300,2.7]};
const GM_SET={catch:['farmer','catch','oops','tomato','corn','grasshopper','snail','fish'],shoot:['farmer','catch','oops','tomato','corn','apple','eggplant','carrot'],smash:['mallet','snail','grasshopper','fish','snailS','grasshopperS','fishS','tomato','corn','carrot'],
  match:['tomato','corn','apple','eggplant','carrot'],run:['rbIdle','rbCatch','rbOops','tomato','corn','carrot','grasshopper','snail','fish'],fly:['honey','bfUp','bfDn','bfYum','bfOops'],kart:['honey','snail']};
const GM_CARD={pok:['🃏','ป๊อกเด้ง เก้าเก แบล็กแจ็ก โป๊กเกอร์ อีแก่'],catch:['🧺','รับผลผลิตใส่กระบุง หลบศัตรูพืช'],shoot:['🎯','ยิงผลผลิตให้ติดกัน 3 ลูก'],smash:['🔨','ตีศัตรูพืชที่โผล่จากหลุม'],match:['🧩','สลับผลไม้ เรียง 3 ชิ้นขึ้นไป'],run:['🏃','วิ่งขึ้นเนิน เก็บผลผลิต กระโดดข้ามสิ่งกีดขวาง'],fly:['🐝','แตะให้ผึ้งบิน เก็บน้ำหวาน หลบกิ่งไม้'],kart:['🏎️','ซิ่งรถแข่งผึ้ง 3 รอบ ชิงอันดับ 1']};
let gmView='lobby';
function gmBake(g){if(!gmSp)gmSp={};for(const k of GM_SET[g]||[]){if(!gmSp[k]){const[n,sz,ex]=GM_BK[k];gmSp[k]=gsBake(n,{size:sz,extent:ex})[0]}}
  if(g==='kart')KT_COL.forEach((_,i)=>{if(!gmSp['ktK'+i])gmSp['ktK'+i]=ktKartSprites(i)})}
function gmFree(){gmSp={};gmIcons={};for(const k in gmLay)delete gmLay[k];gmGen++;gmBg=null;gmBgDirty=true;gmParts=[];gmFloats=[];gmItems=[]}
/* โต๊ะไพ่ซ่อนจากเมนูจนกว่าจะใส่รหัสถูก (ตั้งรหัสที่ /admin) เครื่องที่ผ่านแล้วเก็บตั๋วไว้ใช้จนกว่ารหัสจะเปลี่ยน */
const GM_PASS='buzz-pd-pass';let gmPok=false,gmPassSeq=0;
const gmCardHtml=g=>{const c=GM_CARD[g.k],b=gmBests[g.k];return`<button class="gcard" data-g="${g.k}"><i>${c[0]}</i><b>${g.th}</b><span>${c[1]}</span><small>${g.k==='pok'?'คนเดียว หรือ 2-6 คน':b?'สถิติ '+b:'ยังไม่เคยเล่น'}</small></button>`};
function gmTicket(v){try{if(v===undefined)return localStorage.getItem(GM_PASS);localStorage.setItem(GM_PASS,v)}catch(e){return null}}
function gmPassShow(msg){const box=$('#globby'),card=box.querySelector('[data-g="pok"]');let f=$('#gpass');
  if(gmPok){if(f)f.remove();if(!card)box.insertAdjacentHTML('beforeend',gmCardHtml(GM_GAMES.find(g=>g.k==='pok')));return}
  if(card)card.remove();
  if(!f){box.insertAdjacentHTML('afterbegin','<form id="gpass"><label for="gpassIn">มีรหัส? ใส่เพื่อเปิดเกมพิเศษ</label><div><input id="gpassIn" inputmode="numeric" maxlength="8" placeholder="รหัส" autocomplete="off"><button class="btn" type="submit">ยืนยัน</button></div><small role="status"></small></form>');f=$('#gpass')}
  if(msg!==undefined)f.querySelector('small').textContent=msg}
async function gmPassCheck(body){
  const n=++gmPassSeq,typed=body.code!==undefined;let r=null,j={};
  try{r=await fetch('/api/pdcode',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});j=await r.json()}catch(e){}
  if(n!==gmPassSeq)return;
  if(r&&r.ok&&j.token){const fresh=!gmPok;gmPok=true;gmTicket(j.token);gmPassShow();if(typed&&fresh){toast('เปิดโต๊ะไพ่แล้ว');$('#globby [data-g="pok"]').scrollIntoView({block:'nearest'})}return}
  /* ตรวจตั๋วเก่าไม่ได้เพราะเน็ต ให้คงหน้าเดิมไว้ */
  if(!typed&&j.error!=='changed'&&j.error!=='not_set')return;
  gmPok=false;
  gmPassShow({bad_code:'รหัสไม่ถูกต้อง',changed:'รหัสถูกเปลี่ยนแล้ว ใส่รหัสใหม่',too_many:'ลองผิดหลายครั้งเกินไป รอ 1 ชั่วโมงแล้วลองใหม่',not_set:typed?'ยังไม่ได้ตั้งรหัส แจ้งผู้ดูแลก่อน':''}[j.error]??'ตรวจรหัสไม่ได้ เช็กอินเทอร์เน็ตแล้วลองใหม่')}
function gmLobby(){if(!gmEl)return;gmPdClose();ktLeave();ktFsEnd();S='gmLobby';gmView='lobby';gmFree();for(const k in gmKeys)gmKeys[k]=false;
  $('#globby').innerHTML=GM_GAMES.filter(g=>g.ok&&(g.k!=='pok'||gmPok)).map(gmCardHtml).join('');
  gmPassShow();const tk=gmTicket();if(tk)gmPassCheck({token:tk});
  $('#globby').style.display='grid';$('#gpick').style.display='none';$('#gbox').style.display='none';$('#gover').style.display='none';smash('FARM GAMES','เลือกเกมที่อยากเล่น');gmFit()}
function gmPdOpen(){S='gmPd';$('#gbox').style.display='none';gmTitle();gmFit();
  const still=()=>gmCur==='pok'&&gmView==='game'&&mode==='games';
  loadScript('js/cardgames.js',()=>!!window.CG).then(()=>loadScript('js/cardtable.js',()=>!!window.PD)).then(()=>{if(still())window.PD.open(gmEl,ktLoadPeer)},()=>{if(still()){toast('เปิดเกมไม่สำเร็จ ลองใหม่อีกครั้ง');gmLobby()}})}
const gmPdClose=()=>{if(window.PD)window.PD.close()};
function gmOpen(k){gmCur=k;gmView='game';$('#globby').style.display='none';$('#gpick').style.display='flex';$('#gbox').style.display='block';if(k==='pok')return gmPdOpen();gmBake(k);gmTitle();gmFit();gmReady()}
function gmIcon(k){return gmIcons[k]||(gmIcons[k]=gmSp[k].toDataURL())}
function gmPanel(html){const p=$('#gover');p.classList.remove('tight');p.innerHTML=html;p.style.display='flex'}
const gmImgs=a=>`<div class="ico">${a.map(k=>`<img src="${gmIcon(k)}" alt="">`).join('')}</div>`;
const gmTime=t=>{t=Math.max(0,Math.ceil(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
function gmTitle(){gmBgDirty=true;const g=GM_GAMES.find(x=>x.k===gmCur);smash(g.en,g.th);for(const b of document.querySelectorAll('#gpick button'))b.classList.toggle('on',b.dataset.g===gmCur)}
const gmLimit=()=>gmCur==='kart'?KT_MAPS[ktMapId].time:GM_TIME[gmCur];
function gmReady(){S='gmReady';if(gmCur==='kart')ktMapId=ktPickId;gmItems=[];gmParts=[];gmFloats=[];gmF.pose='idle';gmLeft=gmLimit();gmPlayed=0;gmScore=0;gmLives=3;shScore=0;
  const lim=`<div>จับเวลา ${gmLimit()} วินาที เล่นให้ได้คะแนนสูงสุด</div>`;
  if(gmCur==='catch')gmPanel(`<b>ชาวไร่รับผลผลิต</b><div>ลากนิ้ว เลื่อนเมาส์ หรือกด ← → เพื่อเลื่อนน้องผึ้ง</div>${gmImgs(GM_GOOD)}<div>รับผลผลิตใส่กระบุง</div>${gmImgs(GM_BAD)}<div>หลบศัตรูพืช โดนแล้วเสียหัวใจ 1 ดวง</div>${lim}<div class="btns one"><button class="btn" data-a="go">เริ่มเล่น</button></div>`);
  else if(gmCur==='kart'){ktSetup();gmPanel(`<b>ผึ้งซิ่ง</b><div>แข่ง 3 รอบกับผึ้งอีก 5 ตัว ชิงอันดับ 1 · เข้าโค้งต้องเลี้ยวเอง</div>${ktPicker(ktMapId)}<div>${ktTouch()?'กดปุ่ม ◀ ▶ มุมซ้ายล่างเพื่อเลี้ยว กดปุ่มดริฟต์ค้างตอนเลี้ยว':'← → (A D) หรือแตะค้างซ้าย/ขวาเพื่อเลี้ยว · กด Shift ค้างตอนเลี้ยวเพื่อดริฟต์'} ปล่อยแล้วได้บูสต์</div><div>ชนกล่องรังผึ้งรับไอเทม แล้ว${ktTouch()?'กดปุ่มไอเทมมุมขวาล่าง':'กดเว้นวรรค (↑ ใช้ไปหน้า ↓ ไปหลัง)'}</div>${ktGuide()}<div>น้ำหวาน +5 · แผ่นเหลืองเร่งความเร็ว · หอยเชอรี่ทำให้หมุน</div>${lim}<div class="btns"><button class="btn ghost" data-a="net">เล่นกับเพื่อน</button><button class="btn" data-a="go">เล่นคนเดียว</button></div>`);const p=$('#gover');if(p.scrollHeight>p.clientHeight)p.classList.add('tight')}
  else if(gmCur==='shoot'){shSetup();gmPanel(`<b>ยิงผลิตผล</b><div>เล็งด้วยเมาส์ นิ้ว หรือกด ← → แล้วแตะหรือกดเว้นวรรคเพื่อยิง</div>${gmImgs(SH_TYPES)}<div>ยิงให้ผลผลิตชนิดเดียวกันติดกัน 3 ลูกขึ้นไปเพื่อเก็บเกี่ยว ลูกที่หลุดลอยจะได้โบนัส</div>${lim}<div class="btns one"><button class="btn" data-a="go">เริ่มเล่น</button></div>`)}else if(gmCur==='smash'){smSetup();gmPanel(`<b>บี้ศัตรูพืช</b><div>แตะศัตรูพืชที่โผล่ออกมาจากหลุมก่อนมันหนีไป กำจัดได้ตัวละ 10 คะแนน</div>${gmImgs(GM_BAD)}<div>ห้ามตีผลผลิต! ตีผิดเสียตัวละ 5 คะแนน</div>${gmImgs(['tomato','corn','carrot'])}<div>บนคอมพิวเตอร์กดเลข 1–9 หรือ Q W E / A S D / Z X C ตามตำแหน่งหลุมได้</div>${lim}<div class="btns one"><button class="btn" data-a="go">เริ่มเล่น</button></div>`)}else if(gmCur==='run'){rnSetup();gmPanel(`<b>รันนี่</b><div>น้องผึ้งวิ่งไปข้างหน้า 3 เลน กด ← → หรือ A D เปลี่ยนเลน บนมือถือปัดซ้ายขวาหรือแตะครึ่งซ้าย/ขวาของจอ ถนนมีเนินขึ้นลง ขึ้นเนินช้าลง ลงเนินเร็วขึ้น</div>${gmImgs(RN_CROPS)}<div>วิ่งผ่านผลผลิตเพื่อเก็บ ได้ชิ้นละ 10 คะแนน เก็บต่อเนื่องทุก 5 ชิ้นคะแนนคูณเพิ่ม สูงสุด x3</div>${gmImgs(GM_BAD)}<div>หลบศัตรูพืช! โดนแล้วเสียหัวใจ 1 ดวง เสีย 15 คะแนน และคอมโบหาย ครบ 3 ดวงเกมจบ กด ↑ หรือเว้นวรรค (มือถือปัดขึ้น) เพื่อกระโดดข้ามศัตรูพืชและท่อนไม้ที่ขวางทั้งถนน</div><div>รถพ่วงฟาร์ม! วิ่งขึ้นทางลาดไม้ไปบนรถพ่วงได้ บนพื้นรถมีผลผลิตให้เก็บ แต่ถ้าชนฟางมัดหน้ารถพ่วงตรงๆ เสียหัวใจ 1 ดวงและถูกเด้งไปเลนข้าง</div><div>เก็บลูกปีกทอง น้องผึ้งจะบินสูงยาวๆ ไม่ชนอะไรเลย เก็บผลผลิตกลางอากาศได้ แล้วค่อยร่อนลง</div>${lim}<div class="btns one"><button class="btn" data-a="go">เริ่มเล่น</button></div>`)}else if(gmCur==='fly'){hfSetup();gmPanel(`<b>ผึ้งบินเก็บน้ำหวาน</b><div>แตะหน้าจอ คลิกเมาส์ หรือกดเว้นวรรค (หรือ ↑ / W) เพื่อกระพือปีกให้ผึ้งบินขึ้น ถ้าไม่แตะผึ้งจะตกลง</div>${gmImgs(['bfUp','honey'])}<div>เก็บหยดน้ำหวานได้หยดละ 10 คะแนน เก็บติดกัน 5 หยดคะแนนคูณขึ้น สูงสุด ×3 บินผ่านช่องกิ่งไม้ได้อีก 5 คะแนน</div><div>ชนกิ่งไม้หรือพื้นเสียหัวใจ 1 ดวง หัวใจหมดเกมจบ</div>${lim}<div class="btns one"><button class="btn" data-a="go">เริ่มเล่น</button></div>`)}else{mtSetup();gmPanel(`<b>จับคู่ผลผลิต</b><div>แตะผลผลิต 2 ช่องที่ติดกันเพื่อสลับ หรือลากนิ้วสลับ ให้ชนิดเดียวกันเรียงกัน 3 ชิ้นขึ้นไป</div>${gmImgs(SH_TYPES)}<div>เรียง 4 ชิ้นขึ้นไปจะได้ผลไม้พิเศษที่เรืองแสงกะพริบ ลองจับคู่หรือสลับมันดู แล้วจะรู้เอง เรียง 4-5 ชิ้นยังได้เวลาเพิ่ม 2-4 วินาที</div><div>บนคอมพิวเตอร์ใช้ลูกศรเลื่อน กดเว้นวรรคเลือก แล้วกดลูกศรเพื่อสลับ</div>${lim}<div class="btns one"><button class="btn" data-a="go">เริ่มเล่น</button></div>`)}}
function gmBegin(){gmParts=[];gmFloats=[];gmShake=0;gmFlash=0;gmLeft=gmLimit();gmPlayed=0;gmF.pose='idle';gmF.poseT=0;
  if(gmCur==='catch'){gmItems=[];gmScore=0;gmLives=3;gmSpawnT=.4;gmInterval=70/60;gmSpeed=132;gmRamp=0;gmGot={tomato:0,corn:0};gmHit=0;gmMiss=0;gmF.x=gmF.tx=GM_W/2}
  else if(gmCur==='shoot')shSetup();
  else if(gmCur==='smash')smSetup();
  else if(gmCur==='run')rnSetup();
  else if(gmCur==='fly')hfSetup();
  else if(gmCur==='kart')ktSetup();
  else mtSetup();
  S='gmPlay';$('#gover').style.display='none'}
function gmRank(g,s){return GM_RANK[g].find(r=>s<r[0])[1]}
function gmFinish(why){if(S!=='gmPlay')return;S='gmOver';const g=gmCur;let score=g==='catch'?gmScore:g==='shoot'?shScore:g==='smash'?smScore:g==='run'?rnScore:g==='fly'?hfScore:g==='kart'?ktCalc(why):mtScore,bonus=0;
  if(g==='shoot'&&why==='win'){bonus=Math.round(gmLeft)*5;score+=bonus;shScore=score}
  const isNew=score>gmBests[g]&&score>0;if(isNew){gmBests[g]=score;try{localStorage.setItem({catch:'buzzCatchBest',shoot:'buzzShootBest',smash:'buzzSmashBest',match:'buzzMatchBest',run:'buzzRanNeeBest',fly:'buzzHoneyFlightBest',kart:'buzzHoneyKartBest'}[g],score)}catch(e){}}
  gmSfx('rise');
  if(g==='kart'&&ktLive()){ktNet.sig='';ktResults();return}
  let title,chips;
  if(g==='catch'){title=why==='time'?'หมดเวลา!':'หัวใจหมดแล้ว';
    chips=[['มะเขือเทศ',gmGot.tomato,'tomato'],['ข้าวโพด',gmGot.corn,'corn'],['โดนศัตรูพืช',gmHit,'grasshopper'],['ผลผลิตตกพื้น',gmMiss,null]]}
  else if(g==='shoot'){title=why==='win'?'เก็บผลผลิตหมดแล้ว!':why==='over'?'ผลผลิตล้นไร่!':'หมดเวลา!';
    chips=[['เก็บเกี่ยวได้',shPops+' ลูก',null],['ลูกหลุดลอย',shDrops+' ลูก',null],['ยิงทั้งหมด',shShots+' ครั้ง',null],[why==='win'?'โบนัสเวลา':'เวลาที่เล่น',why==='win'?'+'+bonus:gmTime(Math.round(gmPlayed)),null]]}
  else if(g==='smash'){title='หมดเวลา!';chips=[['หอยเชอรี่',smKill.snail,'snail'],['ตั๊กแตน',smKill.grasshopper,'grasshopper'],['ปลาหมอคางดำ',smKill.fish,'fish'],['ตีผลผลิตพลาด',smBad,'tomato']]}
  else if(g==='run'){title=why==='time'?'หมดเวลา!':'หัวใจหมดแล้ว';chips=[['มะเขือเทศ',rnGot.tomato,'tomato'],['ข้าวโพด',rnGot.corn,'corn'],['แครอท',rnGot.carrot,'carrot'],['โดนศัตรูพืช',rnHit,'grasshopper']]}
  else if(g==='fly'){title=why==='time'?'หมดเวลา!':'หัวใจหมดแล้ว';chips=[['น้ำหวาน',hfHoney+' หยด','honey'],['ผ่านกิ่งไม้',hfPassed+' ช่อง',null],['ติดกันสูงสุด',hfBestStreak+' หยด',null],['ชนกิ่งไม้',hfHits+' ครั้ง',null]]}
  else if(g==='kart'){title=why==='time'&&!ktFin?'หมดเวลา!':ktRank===1?'ชนะเลิศ!':ktRank<=3?'ขึ้นโพเดียม!':'เข้าเส้นชัย!';chips=[['อันดับ',ktRank+' จาก 6',null],['น้ำหวาน',ktHoney+' หยด','honey'],['บูสต์',ktBoosts+' ครั้ง',null],['ชนศัตรูพืช',ktHits+' ครั้ง','snail']]}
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
/* ---- ผึ้งซิ่ง (HONEY KART): pseudo-3D kart race from behind. 6 bees, 3 laps. The road is a list of 200-unit segments (curve + height) projected with a pinhole camera, drawn far to near; sprites are drawn near to far with a hill clip.
   Auto-accelerate; hold left/right to steer; holding a turn builds a drift boost. Honey drops +5, hive boxes give an item (honey boost or a pest trap), yellow pads boost, pests on the road spin you out. Score = finishing place + honey + time left. ---- */
const KT_SEG=200,KT_RW=850,KT_CH=1000,KT_CD=.84,KT_PZ=840,KT_HY=214,KT_K=340,KT_DD=95,KT_MAX=6300,KT_LAPS=3,KT_PRE=1000,KT_CW=520,KT_KY=548,KT_NR=160,KT_SLIDE=.6;
const KT_COL=[['#FFB020','#C77A12','#FFE29A'],['#4C8DF6','#2F63C4','#B2D1FF'],['#E8564A','#A8352C','#FFA59C'],['#9A6BE0','#6A43B0','#D2B8FF'],['#2FC4B2','#1C8A7C','#97F0E2'],['#F57AB5','#B94C86','#FFBEDC']];
const KT_ZC=[[[139,220,98],[122,208,85]],[[194,220,90],[179,208,76]],[[134,217,142],[116,204,128]]];/* meadow, sunflower field, blossom orchard */
let ktSegs=null,ktL=0,ktDT=0,ktY0=0,ktSeed=7,ktRv=[],ktTraps=[],ktD=0,ktX=0,ktSp=0,ktBoost=0,ktSpin=0,ktInv=0,ktDrD=0,ktDrT=0,ktSv=0,ktItem=null,ktHoney=0,ktHits=0,ktBoosts=0,ktCd=3,ktT=0,ktFin=false,ktFinT=0,ktLap=1,ktMsg=null,ktPtr={},ktFrame=0,ktScore=0,ktRank=3,ktBumpT=0;
const ktR=()=>{ktSeed=ktSeed*16807%2147483647;return ktSeed/2147483647};
const ktEI=(a,b,p)=>a+(b-a)*p*p,ktEIO=(a,b,p)=>a+(b-a)*(.5-Math.cos(p*Math.PI)/2);
const ktZ=d=>(ktL-KT_PRE+d)%ktL;
const ktDz=(a,b)=>{const d=((a-b)%ktL+ktL)%ktL;return d>ktL/2?d-ktL:d};
function ktAdd(c,y){ktSegs.push({i:ktSegs.length,c,y1:ktY0,y2:y,pk:[],sc:[],pad:null,vis:0,zn:0,sx:0,sy:0,k1:0,sx2:0,sy2:0,k2:0,sw:0,clip:0,g0:'',g1:''});ktY0=y}
function ktRoad(e,h,l,c,dy){const y1=ktY0,y2=y1+dy*KT_SEG,n=e+h+l;
  for(let i=0;i<e;i++)ktAdd(ktEI(0,c,i/e),ktEIO(y1,y2,i/n));
  for(let i=0;i<h;i++)ktAdd(c,ktEIO(y1,y2,(e+i)/n));
  for(let i=0;i<l;i++)ktAdd(ktEIO(c,0,i/l),ktEIO(y1,y2,(e+h+i)/n))}
function ktPut(o){const z=Math.min(ktL-1,Math.max(0,o.z));o.z=z;o.t=false;ktSegs[Math.floor(z/KT_SEG)].pk.push(o)}
/* สนามจริง: จุดควบคุมบนผัง → เส้นโค้งปิด แบ่งเป็นช่วงยาวเท่ากัน ถนนที่วาด แรงเหวี่ยง และมินิแมพ ใช้เส้นเดียวกันนี้ */
const KT_CP=[[26,0],[44,0],[54,0],[70,0],[77,-1.5],[79.5,-6],[76,-10],[68,-10],[58,-10.5],[50,-14],[46,-20],[50,-26],[58,-27],[70,-26],[80,-27],[88,-33],[88,-42],[82,-48],[74,-47],[68,-41],[60,-39],[53,-43],[48,-50],[40,-52],[28,-52],[22,-49],[21.5,-45],[25,-42],[34,-41],[40,-37],[40,-30],[35,-25.5],[27,-26],[21,-30],[14,-34],[7,-32],[4,-25],[8,-18],[8,-12],[3,-7],[5,-2],[11,0]];
let ktNode=null;
/* สนาม 2 ยาวกว่าราว 1.5 เท่า มุมเยอะกว่า เนินสูงกว่า คู่แข่งเร็วกว่า · hill = [จำนวนช่วง, ความสูงที่ขึ้น/ลง] */
const KT_CP2=[[30,0],[48,0],[62,0],[78,0],[92,0],[102,-3],[106,-10],[102,-17],[93,-19],[84,-16],[75,-19],[66,-16],[57,-19],[54,-26],[61,-32],[74,-31],[87,-28],[99,-26],[109,-30],[111,-40],[104,-47],[94,-45],[85,-41],[76,-44],[67,-42],[61,-48],[64,-56],[75,-57],[88,-54],[101,-57],[106,-66],[100,-74],[88,-75],[76,-70],[64,-72],[52,-74],[41,-69],[39,-60],[47,-52],[45,-43],[35,-40],[25,-45],[22,-55],[25,-66],[18,-74],[7,-72],[2,-62],[8,-52],[5,-42],[10,-34],[21,-31],[34,-33],[43,-27],[39,-19],[27,-18],[16,-23],[6,-19],[4,-10],[8,-3],[18,0]];
const KT_MAPS=[
 {th:'ทุ่งผึ้ง',tag:'สนามแรก',cp:KT_CP,time:170,ai:[.9,.985],honey:11,pads:8,zc:KT_ZC,mini:['#9FD873','#FFDD55','#FFA9CC'],disc:'#D6F0AA',petal:[2,'rgba(255,170,205,.85)'],fence:[0,2],
  side:(zn,r)=>zn===0?(r<.7?'tree':'bush'):zn===1?(r<.55?'sun':r<.8?'hay':'tree'):(r<.4?'apple':r<.8?'blos':'bush'),near:zn=>zn===1?'sun':'bush',
  art:{sky:['#5DB6F0','#A9DCF6','#FFF1C4'],glow:['255,244,170','255,236,150'],sun:'#FFE27A',cloud:['#fff','#CFE2F2'],mt:['#C3CCF2','#93B2E2'],cap:'#fff',haze:'255,241,196',hill:['#B3E48F','#7DCB6B'],tree:['#4C9F4F','#6DBE5F']}},
 {th:'เขายามเย็น',tag:'ยาวและยากกว่า',cp:KT_CP2,time:245,ai:[.93,.995],honey:16,pads:11,zc:[[[112,168,98],[98,154,88]],[[222,160,74],[206,144,64]],[[172,152,120],[156,137,108]]],mini:['#6FA866','#F0A04B','#C2AC86'],disc:'#F6D9A8',petal:[1,'rgba(255,128,40,.9)'],fence:[0,2],
  hill:[[90,0],[100,35],[80,-20],[110,45],[70,0],[90,-40],[100,20],[80,40],[60,-35],[120,-30],[70,25],[90,35],[100,-55],[80,15],[90,-25],[110,50],[60,-30],[100,-20],[80,30],[70,-40]],
  side:(zn,r)=>zn===0?(r<.75?'pine':'bush'):zn===1?(r<.6?'maple':r<.85?'hay':'rock'):(r<.5?'rock':r<.85?'pine':'bush'),near:zn=>zn===2?'rock':'bush',
  art:{sky:['#4F4A9C','#E0708F','#FFC47E'],glow:['255,196,120','255,150,110'],sun:'#FF9F4F',cloud:['#FFE6D2','#D9849F'],mt:['#9A74B4','#6E528F'],cap:'#FFE0D0',haze:'255,196,126',hill:['#D7A45C','#9A7A48'],tree:['#35634C','#4F8460']}}];
let ktMapId=0,ktPickId=0,ktBuilt=-1;
try{ktPickId=localStorage.getItem('buzzKartMap')==='1'?1:0}catch(e){}
const ktArt=()=>KT_MAPS[ktMapId].art;
function ktPick(i){ktPickId=i===1?1:0;try{localStorage.setItem('buzzKartMap',ktPickId)}catch(e){}}
const ktPicker=cur=>`<div class="btns kmap">${KT_MAPS.map((m,i)=>`<button class="btn${i===cur?'':' ghost'}" data-a="map${i}" aria-pressed="${i===cur}">${i===cur?'✓ ':''}${m.th}<small>${m.tag}</small></button>`).join('')}</div>`;
function ktGeo(){const N=ktSegs.length,CP=KT_MAPS[ktMapId].cp,n=CP.length,D=[];
  const mix=(a,b,ta,tb,u)=>[0,1].map(i=>a[i]*(tb-u)/(tb-ta)+b[i]*(u-ta)/(tb-ta)),gap=(a,b)=>Math.sqrt(Math.hypot(b[0]-a[0],b[1]-a[1]));
  for(let i=0;i<n;i++){const p0=CP[(i+n-1)%n],p1=CP[i],p2=CP[(i+1)%n],p3=CP[(i+2)%n],t1=gap(p0,p1),t2=t1+gap(p1,p2),t3=t2+gap(p2,p3);
    for(let j=0;j<60;j++){const u=t1+(t2-t1)*j/60,a1=mix(p0,p1,0,t1,u),a2=mix(p1,p2,t1,t2,u),a3=mix(p2,p3,t2,t3,u);D.push(mix(mix(a1,a2,0,t2,u),mix(a2,a3,t1,t3,u),t1,t2,u))}}
  const len=[0];for(let i=1;i<=D.length;i++){const a=D[i-1],b=D[i%D.length];len.push(len[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}
  const T=len[D.length],sc=N*KT_SEG/T,P=[];let k=0;
  for(let i=0;i<N;i++){const d=T*i/N;while(len[k+1]<d)k++;const t=(d-len[k])/(len[k+1]-len[k]),a=D[k],b=D[(k+1)%D.length];P.push([(a[0]+(b[0]-a[0])*t)*sc,(a[1]+(b[1]-a[1])*t)*sc])}
  const dif=a=>Math.atan2(Math.sin(a),Math.cos(a)),H=P.map((p,i)=>{const q=P[(i+1)%N],o=P[(i+N-1)%N];return Math.atan2(q[0]-o[0],q[1]-o[1])});
  for(let i=1;i<N;i++)H[i]=H[i-1]+dif(H[i]-H[i-1]);
  const turn=H.map((h,i)=>dif(H[(i+1)%N]-h));
  ktNode=P.map((p,i)=>({x:p[0],z:p[1],h:H[i],d:turn[i]}));
  for(const s of ktSegs){let t=0;for(let j=-4;j<=4;j++)t+=turn[(s.i+j+N)%N];s.c=Math.max(-5,Math.min(5,t/9*70));s.y1*=.35;s.y2*=.35}}
function ktAt(z){z=((z%ktL)+ktL)%ktL;const i=Math.floor(z/KT_SEG)%ktSegs.length,t=(z%KT_SEG)/KT_SEG,a=ktNode[i],b=ktNode[(i+1)%ktNode.length],s=ktSegs[i];return{x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t,h:a.h+a.d*t,y:s.y1+(s.y2-s.y1)*t}}
/* ของประกอบฉากที่ไปทับถนนช่วงอื่น (ด้านในโค้งหักศอก) ให้เอาออก */
function ktClear(){for(const s of ktSegs){const a=ktNode[s.i];s.sc=s.sc.filter(o=>{const x=a.x+Math.cos(a.h)*o.off*KT_RW,z=a.z-Math.sin(a.h)*o.off*KT_RW,min=KT_RW*1.25+(KT_SP[o.k].w>1500?900:150);
  for(let i=0;i<ktNode.length;i+=2){const n=ktNode[i];if(Math.abs(n.x-x)<min&&Math.abs(n.z-z)<min&&Math.hypot(n.x-x,n.z-z)<min)return false}return true})}}
function ktBuild(){if(ktSegs&&ktBuilt===ktMapId)return;const M=KT_MAPS[ktMapId];ktBuilt=ktMapId;ktSegs=[];ktY0=0;ktMapPt=null;const R=ktRoad;
  if(M.hill){for(const[len,dy]of M.hill)R(0,len,0,0,dy);R(0,1800-ktSegs.length,0,0,-ktY0/KT_SEG)}
  else{
  /* meadow */ R(0,45,0,0,0);R(15,30,15,2.5,0);R(20,30,20,0,25);R(15,25,15,-3.5,10);R(25,15,25,0,-35);
  /* sunflower field */ R(10,20,10,4,0);R(15,25,15,-2.5,0);R(0,25,0,0,0);R(20,40,20,3,30);R(10,20,10,-4.5,0);R(30,20,30,0,-30);R(12,18,12,3.5,0);R(12,18,12,-3.5,0);R(0,30,0,0,0);
  /* blossom orchard */ R(20,30,20,-3,15);R(10,25,10,5,0);R(20,20,20,0,-15);R(15,25,15,-2,8);R(15,25,15,3.5,0);R(25,30,25,0,20);R(10,20,10,-4.5,-10);
  R(30,10,30,0,-ktY0/KT_SEG)}
  const N=ktSegs.length;ktL=N*KT_SEG;ktDT=KT_PRE+KT_LAPS*ktL;ktSegs[N-1].y2=0;
  const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
  for(const s of ktSegs){const z=s.i/N*3,b=Math.min(2,Math.floor(z)),f=b<2?Math.max(0,Math.min(1,(z-b-.8)/.2)):0,n2=Math.min(2,b+1);
    s.g0='rgb('+mix(M.zc[b][0],M.zc[n2][0],f)+')';s.g1='rgb('+mix(M.zc[b][1],M.zc[n2][1],f)+')';s.zn=b}
  ktGeo();
  ktSeed=7;const put=(s,k,off)=>s.sc.push({k,off,f:.85+ktR()*.3});
  for(const s of ktSegs){const i=s.i,zn=s.zn;
    for(const sd of[-1,1]){
      if(ktR()<.34){const r=ktR();put(s,M.side(zn,r),sd*(1.75+ktR()*2.6))}
      if(ktR()<.26)put(s,M.near(zn),sd*(1.55+ktR()*.3));
      if(M.fence.includes(zn)&&((i>>5)&1)===0&&i%2===0&&i>8)put(s,'fence',sd*1.5)}
    if(Math.abs(s.c)>=3.5&&i%5===0)put(s,s.c>0?'chevR':'chevL',s.c>0?-1.45:1.45)}
  const at=(i,k,off)=>ktSegs[i%N].sc.push({k,off,f:1});
  at(6,'skep',-1.9);at(6,'skep',1.9);at(110,'barn',3.9);at(190,'windmill',-4.2);at(Math.floor(N*.36)+20,'barn',-3.9);at(Math.floor(N*.5),'windmill',4.3);at(Math.floor(N*.72),'barn',3.9);at(Math.floor(N*.88),'windmill',-4.2);
  for(const i of[Math.floor(N*.34),Math.floor(N*.67)]){at(i,'skep',-1.9);at(i,'skep',1.9)}
  ktClear();
  /* honey trails, hive boxes, boost pads (หอยมีจากไอเทมกับดักเท่านั้น) */
  const G=M.honey,gs=Math.floor((N-70)/G);
  for(let g=0;g<G;g++){const s0=40+g*gs,cx=(ktR()-.5)*.8;
    for(let j=0;j<7;j++)ktPut({k:'honey',z:s0*KT_SEG+j*290,x:Math.max(-.8,Math.min(.8,cx+Math.sin(j*.9)*.3)),ph:ktR()*6});
    if(g%4!==3)for(const bx of[-.5,0,.5])ktPut({k:'box',z:(s0+15)*KT_SEG,x:bx,ph:ktR()*6})}
  const pp=Math.floor((N-150)/M.pads);for(let p=0;p<M.pads;p++){const px=[-.4,0,.4][Math.floor(ktR()*3)],s0=100+p*pp+5;for(let q=0;q<3;q++)ktSegs[s0+q].pad=px}}
let ktMe=0,ktWet=0,ktFinTm=0;
function ktResetPk(keep){for(const s of ktSegs){if(!keep)s.pk=s.pk.filter(o=>!o.trap);for(const o of s.pk)if(!o.trap)o.t=false}if(!keep)ktTraps=[]}
function ktSetup(){ktBuild();ktResetPk();ktSp=0;ktBoost=0;ktSpin=0;ktInv=0;ktDrD=0;ktDrT=0;ktSv=0;ktItem=null;ktHoney=0;ktHits=0;ktBoosts=0;ktCd=3;ktT=0;ktShield=0;ktFly=0;ktRain=0;ktShots=[];ktIcons();ktFin=false;ktFinT=0;ktLap=1;ktMsg=null;ktPtr={};ktDrPtr={};ktDrD=0;ktYaw=0;ktHop=0;ktPaused=false;ktScore=0;ktRank=3;ktBumpT=0;
  ktWet=0;ktFinTm=0;const hum=ktLive()?ktNet.roster:[0];ktMe=ktLive()?ktNet.col:0;
  /* people start in the back two rows (solo keeps its old spot, third from the front), bees take the rest */
  const slot={};hum.forEach((k,i)=>slot[k]=2+i);const free=[0,1,2,3,4,5].filter(i=>!Object.values(slot).includes(i));
  [ktD,ktX]=KT_GRID[slot[ktMe]];
  ktRv=[0,1,2,3,4,5].filter(k=>k!==ktMe).map(k=>{const human=hum.includes(k),g=KT_GRID[human?slot[k]:free.shift()];
    return{d:g[0],td:g[0],x:g[1],tx:g[1],sp:0,f:rnd(...KT_MAPS[ktMapId].ai),col:k,human,remote:human||(ktLive()&&!ktNet.host),age:0,boost:0,spin:0,shield:0,fly:0,aiT:rnd(0,.5),itT:rnd(7,13),fin:false,tm:0,wet:0,zi:0,zp:0,z:0}});ktPlace()}
function ktPlace(){for(const r of ktRv){const z=ktZ(r.d);r.z=z;r.zi=Math.floor(z/KT_SEG);r.zp=(z%KT_SEG)/KT_SEG}}
/* items: names, button labels and the odds by place (leaders get defence, back markers get catch-up) */
const KT_IT={boost:{n:'น้ำหวานเร่ง',b:'ใช้น้ำหวาน'},trap:{n:'กับดักหอย',b:'วางกับดัก'},shield:{n:'เกราะรวงผึ้ง',b:'กางเกราะ'},shot:{n:'จรวดข้าวโพด',b:'ยิงข้าวโพด'},storm:{n:'เมฆฝน',b:'เรียกฝน'},fly:{n:'ปีกผึ้ง',b:'กางปีกบิน'}};
const KT_ODDS=[{boost:3,trap:4,shield:3},{boost:3,trap:2,shield:2,shot:3,storm:1},{boost:2,shield:1,shot:2,storm:2,fly:3}];
let ktShield=0,ktFly=0,ktRain=0,ktShots=[];
function ktRoll(){const rk=ktRankNow(),w=KT_ODDS[rk===1?0:rk<=3?1:2];let t=0;for(const k in w)t+=w[k];let r=Math.random()*t;for(const k in w){r-=w[k];if(r<0)return k}return'boost'}
const ktIcoKey=k=>k==='boost'?'honey':k==='trap'?'snail':'kt_'+k;
function ktIco(x,k){x.lineJoin='round';x.lineCap='round';x.strokeStyle=INK;x.lineWidth=5;
  const hex=(r)=>{x.beginPath();for(let i=0;i<6;i++){const a=-Math.PI/2+i*Math.PI/3;x[i?'lineTo':'moveTo'](50+Math.cos(a)*r,50+Math.sin(a)*r)}x.closePath()};
  if(k==='shield'){const g=x.createRadialGradient(64,32,4,50,50,48);g.addColorStop(0,'#FFF6B8');g.addColorStop(1,'#F2A413');x.fillStyle=g;hex(44);x.fill();x.stroke();x.lineWidth=4;x.strokeStyle='#FFF4D6';hex(27);x.stroke();x.fillStyle='#FFF4D6';hex(10);x.fill()}
  else if(k==='shot'){x.translate(50,50);x.rotate(.7);x.fillStyle='#FF8C1E';x.beginPath();x.moveTo(-13,24);x.quadraticCurveTo(0,58,13,24);x.fill();x.stroke();
    x.fillStyle='#FFD23F';x.beginPath();x.ellipse(0,-10,20,36,0,0,TAU);x.fill();x.stroke();x.lineWidth=2.5;x.strokeStyle='#C98A0E';for(const a of[-8,0,8]){x.beginPath();x.moveTo(a,-40);x.lineTo(a,18);x.stroke()}for(let y=-32;y<=8;y+=10){x.beginPath();x.moveTo(-18,y);x.lineTo(18,y);x.stroke()}
    x.lineWidth=5;x.strokeStyle=INK;x.fillStyle='#57B947';for(const sd of[-1,1]){x.beginPath();x.moveTo(0,32);x.quadraticCurveTo(sd*30,20,sd*21,-8);x.quadraticCurveTo(sd*10,14,0,32);x.fill();x.stroke()}}
  else if(k==='storm'){ktLobes(x,[[28,42,17],[50,30,23],[73,42,18],[50,46,19]],'#E3EEFA','#8CA6C8',64,24,54);
    x.fillStyle='#FFE45C';x.lineWidth=4;x.beginPath();x.moveTo(52,52);x.lineTo(38,76);x.lineTo(50,75);x.lineTo(44,96);x.lineTo(66,67);x.lineTo(53,68);x.lineTo(61,52);x.closePath();x.fill();x.stroke();
    x.strokeStyle='#4C8DF6';x.lineWidth=6;for(const[a,b]of[[24,70],[78,72]]){x.beginPath();x.moveTo(a,b);x.lineTo(a-5,b+13);x.stroke()}}
  else{for(const sd of[-1,1]){x.save();x.translate(50+sd*6,58);x.scale(sd,1);x.fillStyle='#FFFFFF';x.beginPath();x.moveTo(0,0);x.bezierCurveTo(8,-52,52,-50,42,-22);x.bezierCurveTo(48,-8,36,2,28,-2);x.bezierCurveTo(28,14,8,14,0,0);x.fill();x.stroke();x.strokeStyle='#9CC9F0';x.lineWidth=3;x.beginPath();x.moveTo(6,-6);x.quadraticCurveTo(22,-28,36,-32);x.stroke();x.restore()}
    x.fillStyle='#FFC21E';x.beginPath();x.ellipse(50,62,9,17,0,0,TAU);x.fill();x.stroke()}}
function ktIcons(){for(const k of['shield','shot','storm','fly'])if(!gmSp['kt_'+k]){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.scale(1.28,1.28);ktIco(x,k);gmSp['kt_'+k]=c}}
const ktGuide=()=>{ktIcons();return`<div class="ktab">${Object.keys(KT_IT).map(k=>`<div><img src="${gmIcon(ktIcoKey(k))}" alt=""><span>${KT_IT[k].n}</span></div>`).join('')}</div>`};
const ktSay=(tx,t,col)=>{ktMsg={tx,t,max:t,col:col||'#FFE45C'}};
const ktPDir=()=>{let s=0;for(const k in ktPtr)s+=ktPtr[k];return Math.sign(s)};
const ktRankNow=()=>1+ktRv.filter(r=>r.d>ktD).length;
function ktCalc(why){ktMsg=null;if(why==='time'&&!ktFin)ktRank=1+ktRv.filter(r=>r.fin||r.d>ktD).length;
  const pl=[1000,700,480,300,160,60][ktRank-1];ktScore=(why==='time'&&!ktFin?Math.floor(pl/2):pl+Math.floor(Math.max(0,gmLeft))*3)+ktHoney*5;return ktScore}
function ktDrop(z,x,id){z=((z%ktL)+ktL)%ktL;const o={k:'snail',trap:true,z,x,t:false,ph:rnd(0,6),life:0,id:id||ktMe+':'+(ktNet?++ktNet.seq:0)},s=ktSegs[Math.floor(z/KT_SEG)];s.pk.push(o);ktTraps.push([o,s]);return o}
function ktLay(z,x){const o=ktDrop(z,x);if(ktLive())ktSend({t:'trap',p:ktMe,id:o.id,z:o.z,x:o.x});return o}
function ktUsed(o){o.t=true;if(ktLive())ktSend({t:'gone',id:o.id})}
function ktStormBots(d){for(const r of ktRv)if(!r.remote&&!r.fin&&r.d>d){r.wet=3;r.spin=Math.max(r.spin,.6);r.boost=0}}
/* dir 1 = ใช้ไปข้างหน้า, -1 = ไปข้างหลัง, 0 = ตามปกติของไอเทมนั้น */
function ktUse(dir=0){if(S!=='gmPlay'||ktPaused||ktCd>0||ktFin||!ktItem)return;const it=ktItem,ahead=ktRv.filter(r=>!r.fin&&r.d>ktD);ktItem=null;
  if(it==='boost'){ktBoost=Math.max(ktBoost,1.9);ktBoosts++;gmSfx('rise');gmFlash=.25;ktSay('น้ำหวานเร่งสปีด!',.9,'#FFD23F')}
  else if(it==='trap'){const o=ktLay(ktZ(ktD)+(dir>0?2600:-320),ktX);if(dir>0)o.fwd=true;gmSfx('tick');ktSay(dir>0?'โยนกับดักไปข้างหน้า':'วางกับดักแล้ว',.8,'#FFFFFF')}
  else if(it==='shield'){ktShield=6;gmSfx('rise');ktSay('เกราะรวงผึ้ง!',.9,'#FFD23F')}
  else if(it==='shot'){const back=dir<0,tr=back?ktRv.filter(r=>!r.fin&&r.d<ktD).sort((p,q)=>q.d-p.d)[0]:ahead.sort((p,q)=>p.d-q.d)[0],tg=tr?tr.col:-1,d0=ktD+(back?-250:150),z=ktZ(d0),q={id:ktMe+':'+(ktNet?++ktNet.seq:0),own:ktMe,d:d0,x:ktX,tg,sp:back?-KT_MAX*1.2:ktSp+KT_MAX*1.5,life:2.5,zi:Math.floor(z/KT_SEG),zp:(z%KT_SEG)/KT_SEG};ktShots.push(q);if(ktLive())ktSend({t:'shot',p:ktMe,id:q.id,d:q.d,x:q.x,tg,sp:q.sp});gmSfx('rise');ktSay(back?'ยิงข้าวโพดไปข้างหลัง!':'จรวดข้าวโพด!',.7,'#FFE45C')}
  else if(it==='storm'){ktStormBots(ktD);if(ktLive())ktSend({t:'storm',p:ktMe,d:ktD});ktRain=1.4;gmFlash=.5;gmSfx('boom');ktSay(ahead.length?'ฝนตกใส่ '+ahead.length+' คัน!':'ข้างหน้าไม่มีใคร',1.1,'#8FE3FF')}
  else{ktFly=3;ktSpin=0;ktDrT=0;ktDrD=0;ktBoosts++;gmSfx('rise');gmFlash=.3;ktSay('บินเลย!',.9,'#FFFFFF')}}
/* มือถือ: ตอนแข่งขยายเต็มจอ (แนวนอนผืนผ้าใบกว้างขึ้น แนวตั้งสูงขึ้น) ปุ่ม ◀ ▶ ซ้ายล่าง ปุ่มไอเทมขวาล่าง และปุ่มดริฟต์เหนือไอเทม */
let ktVW=GM_W,ktVH=GM_H,ktVS=0,ktHY=KT_HY,ktKY=KT_KY,ktFX=KT_CD*GM_W/2,ktFull=false,ktFsAsked=false,ktDrPtr={},ktYaw=0,ktHop=0,ktPaused=false;
const ktTouch=()=>matchMedia('(pointer:coarse)').matches;
const ktWantFull=()=>gmCur==='kart'&&gmView==='game'&&ktTouch()&&(S==='gmPlay'||S==='gmOver'||cssW>cssH);
function ktFsAsk(){if(ktFsAsked||!ktTouch()||document.fullscreenElement)return;ktFsAsked=true;document.documentElement.requestFullscreen?.().catch(()=>{})}
function ktFsEnd(){if(ktFsAsked&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});ktFsAsked=false}
const ktDrHeld=()=>Object.keys(ktDrPtr).length>0||!!(gmKeys.Shift||gmKeys.x);
function ktPad(){const sm=ktVH<760&&ktVH>ktVW,r=sm?42:54,x=sm?[56,152]:[70,190],y=ktVH-r-36,ir=sm?50:62,dr=sm?46:54;return{r,x,y,ix:ktVW-80,ir,dr,dy:y-ir-dr-18,px:ktVW-178,py:88,pr:26}}
/* พื้นที่กดกว้างกว่าตัวปุ่ม: ฝั่งขวาครึ่งล่างเป็นไอเทม เหนือขึ้นไปเป็นดริฟต์ */
function ktPadAt(lx,ly){const p=ktPad();if(lx>p.ix-p.ir-34)return ly>(p.dy+p.dr+p.y-p.ir)/2?'item':ly>p.dy-p.dr-30?'drift':0;if(ly<p.y-p.r-40)return 0;if(lx<(p.x[0]+p.x[1])/2)return-1;return lx<p.x[1]+p.r+30?1:0}
/* หยุดชั่วคราวได้เฉพาะเล่นคนเดียว ห้องเล่นกับเพื่อนต้องวิ่งตรงกันทุกเครื่อง */
function ktPause(on){if(S!=='gmPlay'||ktLive()||ktFin)on=false;ktPaused=on;if(on){ktDrPtr={};ktPtr={};for(const k in gmKeys)gmKeys[k]=false}}
function ktPadDraw(c){const p=ktPad(),steer=Object.values(ktPtr),held=ktDrHeld();
  const key=(x,y,r,fill,on)=>{c.fillStyle='rgba(20,10,40,.3)';c.beginPath();c.arc(x+2,y+6,r,0,TAU);c.fill();c.fillStyle=fill;c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.arc(x,y+(on?4:0),r,0,TAU);c.fill();c.stroke()};
  c.save();c.textAlign='center';
  [-1,1].forEach((d,i)=>{const on=steer.includes(d),x=p.x[i],y=p.y+(on?4:0),a=p.r*.42;key(x,p.y,p.r,on?'#FFD23F':'rgba(255,246,214,.82)',on);
    c.fillStyle=INK;c.beginPath();c.moveTo(x+d*a,y);c.lineTo(x-d*a*.7,y-a);c.lineTo(x-d*a*.7,y+a);c.closePath();c.fill()});
  key(p.ix,p.dy,p.dr,held?'#FFD23F':'rgba(255,246,214,.75)',held);c.font='700 28px Mitr,sans-serif';c.fillStyle=INK;c.fillText('ดริฟต์',p.ix,p.dy+(held?14:10));
  if(ktDrD){const t=Math.min(1,ktDrT/1.7);c.strokeStyle=ktDrT>=1.7?'#FF8A1F':ktDrT>=.9?'#FFE45C':'#7FD4FF';c.lineWidth=9;c.beginPath();c.arc(p.ix,p.dy+(held?4:0),p.dr-8,-Math.PI/2,-Math.PI/2+TAU*Math.max(.03,t));c.stroke()}
  const k=ktItem?1+.05*Math.sin(ktT*9):1;key(p.ix,p.y,p.ir*k,ktItem?'#FFD23F':'rgba(255,246,214,.5)',false);
  if(ktItem){const sz=p.ir*1.2;c.drawImage(gmSp[ktIcoKey(ktItem)],p.ix-sz/2,p.y-sz/2,sz,sz)}
  else{c.font='600 26px Mitr,sans-serif';c.fillStyle='rgba(26,16,51,.4)';c.fillText('ไอเทม',p.ix,p.y+9)}
  if(!ktLive()){c.fillStyle='rgba(255,246,214,.9)';c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.arc(p.px,p.py,p.pr,0,TAU);c.fill();c.stroke();c.fillStyle=INK;c.fillRect(p.px-10,p.py-11,7,22);c.fillRect(p.px+3,p.py-11,7,22)}
  c.restore()}
function ktPtrAt(e){const r=gmCv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*ktVW,(e.clientY-r.top)/r.height*ktVH]}
function ktPtrDown(e){const[lx,ly]=ktPtrAt(e);
  if(ktPaused){ktPause(false);return}
  if(ktFull){const p=ktPad();if(!ktLive()&&Math.hypot(lx-p.px,ly-p.py)<p.pr+12){ktPause(true);return}
    const b=ktPadAt(lx,ly);if(b==='item')ktUse();else if(b==='drift')ktDrPtr[e.pointerId]=1;else if(b)ktPtr[e.pointerId]=b;return}
  if(ktItem&&((lx>150&&lx<330&&ly>556)||(lx<96&&ly>54&&ly<140))){ktUse();return}ktPtr[e.pointerId]=lx<GM_W/2?-1:1}
function ktPtrMove(e){if(ktPtr[e.pointerId]===undefined)return;const[lx]=ktPtrAt(e),p=ktPad();ktPtr[e.pointerId]=lx<(ktFull?(p.x[0]+p.x[1])/2:GM_W/2)?-1:1}
function ktPtrUp(e){delete ktPtr[e.pointerId];delete ktDrPtr[e.pointerId]}
/* มือถือบางครั้งไม่ส่งสัญญาณยกนิ้ว (แจ้งเตือนเด้ง สลับแอป จอเปลี่ยนขนาด) ปุ่มจะค้าง จึงล้างเมื่อรู้ว่าไม่มีนิ้วแตะอยู่แล้ว */
function ktPtrDrop(){ktPtr={};ktDrPtr={}}
function ktRival(r,dt,ref){const L=ktL,N=ktSegs.length;
  r.aiT-=dt;if(r.aiT<=0){r.aiT=rnd(.4,.9);if(Math.random()<.25)r.tx=[-.6,-.2,.2,.6][irnd(0,3)];
    for(let si=1;si<=6;si++)for(const o of ktSegs[(r.zi+si)%N].pk)if(o.k==='snail'&&!o.t&&Math.abs(o.x-r.tx)<.34)r.tx=Math.max(-.8,Math.min(.8,o.x>0?o.x-.55:o.x+.55))}
  r.x+=(r.tx-r.x)*Math.min(1,dt*1.8);r.x=Math.max(-.85,Math.min(.85,r.x));
  r.itT-=dt;if(r.itT<=0&&!r.fin){r.itT=rnd(8,15);if(Math.random()<.5)r.boost=1.4;else if(ref<r.d+5000)ktLay(r.z-320,r.x)}
  if(r.boost>0)r.boost-=dt;if(r.spin>0)r.spin-=dt;if(r.wet>0)r.wet-=dt;
  const gap=r.d-ref,rub=1-Math.max(-1,Math.min(1,gap/(L*.22)))*.065,cv=1-Math.min(.1,Math.abs(ktSegs[r.zi%N].c)*.015);
  let tsp=KT_MAX*r.f*rub*cv*(r.boost>0?1.3:1)*(r.spin>0?.3:1)*(r.wet>0?.6:1);if(r.fin)tsp=KT_MAX*.6;
  r.sp+=(tsp-r.sp)*Math.min(1,dt*1.7);r.d+=r.sp*dt;if(!r.fin&&r.d>=ktDT){r.fin=true;r.tm=ktT}
  for(let si=0;si<=1;si++)for(const o of ktSegs[(r.zi+si)%N].pk){if(o.k!=='snail'||o.t||r.spin>0)continue;if(Math.abs(ktDz(o.z,r.z))<150&&Math.abs(o.x-r.x)<.3){r.spin=.9;r.sp*=.4;if(o.trap)ktUsed(o)}}}
/* bees run here; anyone on another phone glides toward the last position it sent */
function ktMoveRivals(dt){const ref=Math.max(ktD,...ktRv.filter(r=>r.human).map(r=>r.d));
  for(const r of ktRv){if(!r.remote){ktRival(r,dt,ktLive()?ref:ktD);continue}
    r.age+=dt;if(r.age<.5){r.td+=r.sp*dt;r.d+=r.sp*dt}const e=r.td-r.d;r.d+=Math.abs(e)>3000?e:e*Math.min(1,dt*6);r.x+=(r.tx-r.x)*Math.min(1,dt*10)}}
function ktShotStep(dt){for(let i=ktShots.length-1;i>=0;i--){const q=ktShots[i],d0=q.d;q.life-=dt;q.d+=q.sp*dt;
    const tx=q.tg===ktMe?ktX:ktRv.find(r=>r.col===q.tg)?.x;if(tx!==undefined)q.x+=(tx-q.x)*Math.min(1,dt*5);
    /* the rocket is locked on its target: that one is hit on reaching it, others only if they are in the way */
    const lo=Math.min(d0,q.d)-150,hi=Math.max(d0,q.d)+150,hit=ktRv.find(r=>r.col!==q.own&&!(r.fly>0)&&r.d>=lo&&r.d<=hi&&(r.col===q.tg||Math.abs(r.x-q.x)<.34));
    if(hit){q.life=0;if(!hit.remote){hit.spin=1.4;hit.sp*=.25;hit.boost=0}gmSfx('land');if(q.own===ktMe&&!hit.human)ktSay('โดนเต็มๆ!',.9,'#8CFF70')}
    else if(q.own!==ktMe&&S==='gmPlay'&&!ktFin&&ktFly<=0&&ktD>=lo&&ktD<=hi&&(q.tg===ktMe||Math.abs(ktX-q.x)<.34)){q.life=0;
      if(ktShield>0){gmBurst(ktVW/2,ktKY-68,'#FFE45C',10);gmSfx('pop')}else{ktSpin=1.4;ktSp*=.25;ktBoost=0;ktHits++;gmShake=.8;gmFlash=.7;gmSfx('land');ktSay((KT_NM[q.own]||'เพื่อน')+'ยิงโดน!',1,'#FF8C8C');ktSend({t:'ouch',by:q.own})}}
    if(q.life<=0)ktShots.splice(i,1);else{const z2=ktZ(q.d);q.zi=Math.floor(z2/KT_SEG);q.zp=(z2%KT_SEG)/KT_SEG}}}
function ktUpdate(dt){dt=Math.min(dt,.05);ktT+=dt;const L=ktL,N=ktSegs.length,SEG=KT_SEG,W=GM_W;
  if(ktMsg){ktMsg.t-=dt;if(ktMsg.t<=0)ktMsg=null}
  ktPlace();
  if(ktCd>0){const p=Math.ceil(ktCd);ktCd-=dt;if(Math.ceil(ktCd)!==p&&ktCd>0)gmSfx('tick');if(ktCd<=0){ktCd=0;ktSay('ไป!',1,'#8CFF70');gmSfx('rise')}return}
  const z=ktZ(ktD),sg=ktSegs[Math.floor(z/SEG)];
  const raw=ktFin?0:Math.max(-1,Math.min(1,(gmKeys.ArrowRight||gmKeys.d?1:0)-(gmKeys.ArrowLeft||gmKeys.a?1:0)+ktPDir()));
  ktSv+=(raw-ktSv)*Math.min(1,dt*9);
  ktShield=Math.max(0,ktShield-dt);ktWet=Math.max(0,ktWet-dt);ktFly=Math.max(0,ktFly-dt);ktRain=Math.max(0,ktRain-dt);
  const fl=ktFly>0,off=Math.abs(ktX)>1.02&&!fl,spn=ktSpin>0;
  ktSpin=Math.max(0,ktSpin-dt);ktInv=Math.max(0,ktInv-dt);ktBoost=Math.max(0,ktBoost-dt);
  let top=KT_MAX*(fl?1.55:ktBoost>0?1.38:1)*(off?.5:1)*(ktWet>0&&!fl?.6:1);if(ktFin)top=KT_MAX*.55;
  if(ktSp<top)ktSp=Math.min(top,ktSp+KT_MAX*(fl||ktBoost>0?2.4:.58)*(spn?.25:1)*dt);else ktSp=Math.max(top,ktSp-KT_MAX*(off?1.6:.9)*dt);
  const sp=ktSp/KT_MAX;
  /* ดริฟต์: กดปุ่มดริฟต์ค้างตอนเลี้ยว รถไถลเข้าโค้ง ประกายเปลี่ยนสีตามเวลา ปล่อยแล้วได้บูสต์ */
  ktHop=Math.max(0,ktHop-dt);
  if(!ktDrD){if(ktDrHeld()&&!ktFin&&!fl&&!spn&&Math.abs(raw)>.3&&sp>.5&&Math.abs(ktX)<1.15){ktDrD=Math.sign(raw);ktDrT=0;ktHop=.22;gmSfx('tick')}}
  else if(spn||fl||ktFin||sp<.35||Math.abs(ktX)>1.3){ktDrD=0;ktDrT=0}
  else if(!ktDrHeld()){if(ktDrT>=.9){ktBoost=Math.max(ktBoost,ktDrT>=1.7?1.4:.75);ktBoosts++;ktSay('ดริฟต์บูสต์!',.9,'#8FE3FF');gmSfx('rise')}ktDrD=0;ktDrT=0}
  else ktDrT+=dt*(1+.4*Math.max(0,raw*ktDrD));
  /* รถมีทิศของตัวเอง (ktYaw = มุมเทียบกับแนวถนน): ไม่กดเลี้ยวก็วิ่งตรง พอถนนโค้งจะหลุดออกด้านนอก ต้องเลี้ยวเอง
     ช่วยจัดรถให้ตรงเฉพาะบนทางตรง และตอนครูดขอบสนาม */
  {const turned=ktAt(z+ktSp*dt).h-ktAt(z).h,bend=Math.atan2(Math.sin(turned),Math.cos(turned)),ease=r=>ktYaw-=ktYaw*Math.min(1,dt*r);
  if(fl||ktFin){ease(6);ktX+=(0-ktX)*Math.min(1,dt*(fl?2:1.5))}
  else{
    if(spn)ease(4);else ktYaw+=(ktDrD?ktDrD*(1.7+1.5*Math.max(-.7,Math.min(1,ktSv*ktDrD))):ktSv*2.6)*Math.min(1,sp*1.6)*dt;
    ktYaw-=bend;
    if(!ktDrD&&Math.abs(raw)<.05&&Math.abs(sg.c)<.6)ease(4);
    ktX+=Math.sin(ktYaw)*ktSp*KT_SLIDE*dt/KT_RW;
    if((ktX>=1.45&&ktYaw>0)||(ktX<=-1.45&&ktYaw<0))ease(6)}
  ktYaw=Math.max(-.9,Math.min(.9,ktYaw))}
  ktX=Math.max(-1.45,Math.min(1.45,ktX));
  if(ktDrD&&ktDrT>.3&&ktHop<=0)for(const w of[-1,1])if(Math.random()<dt*28)gmBurst(ktVW/2+w*ktFX*.23,ktKY-4,ktDrT>=1.7?'#FFB020':ktDrT>=.9?'#FFE45C':'#9FDFFF',1);
  if(off&&sp>.3&&Math.random()<dt*26)gmBurst(ktVW/2+rnd(-45,45),ktKY,'#7A5A2B',1);
  ktD+=ktSp*dt;
  const zn=ktZ(ktD),in0=Math.floor(zn/SEG);
  for(let si=-1;si<=2;si++){const s=ktSegs[(in0+si+N)%N];
    if(si===0&&!fl&&s.pad!==null&&Math.abs(ktX-s.pad)<.3&&ktBoost<.8&&!ktFin){ktBoost=1;gmSfx('rise')}
    for(const o of s.pk){if(o.t||(o.fwd&&o.id.startsWith(ktMe+':'))||Math.abs(ktDz(o.z,zn))>110+ktSp*dt||Math.abs(o.x-ktX)>(o.k==='honey'?.3:.27)||(fl&&o.k!=='honey'))continue;
      if(o.k==='honey'){o.t=true;ktHoney++;gmBurst(ktVW/2,ktKY-118,'#FFC933',6);gmFloats.push({x:ktVW/2+rnd(-30,30),y:ktKY-128,t:0,tx:'+5'});gmSfx('pop')}
      else if(o.k==='box'){if(ktItem)continue;o.t=true;ktItem=ktRoll();gmBurst(ktVW/2,ktKY-118,'#FFE45C',12);gmSfx('rise')}
      else if(ktShield>0){if(o.trap)ktUsed(o);else o.t=true;gmBurst(ktVW/2,ktKY-68,'#FFE45C',10);gmSfx('pop')}
      else if(ktInv<=0&&ktSpin<=0&&!ktFin){ktSpin=.9;ktInv=2.2;ktSp*=.35;ktHits++;gmShake=.8;gmFlash=.7;gmBurst(ktVW/2,ktKY-68,'#8B5A2B',10);ktSay('ชนศัตรูพืช!',1,'#FF8C8C');gmSfx('land');if(o.trap)ktUsed(o)}}}
  ktMoveRivals(dt);
  for(const r of ktRv){const dz=r.d-ktD;if(!fl&&!(r.fly>0)&&!(r.human&&r.fin)&&Math.abs(dz)<340&&Math.abs(r.x-ktX)<.36){const sd=ktX>=r.x?1:-1;
    if(r.shield>0&&ktShield<=0&&ktSpin<=0&&ktInv<=0&&!ktFin){ktSpin=.7;ktInv=1.6;ktSp*=.6;gmSfx('pop')}
    if(ktShield>0){r.x-=sd*dt*2;if(r.spin<=0){r.spin=.7;r.sp*=.6;gmBurst(ktVW/2,ktKY-78,'#FFE45C',8);gmSfx('pop')}continue}
    if(dz>0&&ktSp>r.sp)ktSp=Math.max(r.sp*.95,ktSp*(1-dt*4));
    ktX+=sd*dt*1.4;r.x-=sd*dt;if(ktBumpT<=0){ktBumpT=.35;gmSfx('tick');gmShake=Math.max(gmShake,.25)}}}
  ktBumpT-=dt;
  ktShotStep(dt);
  for(let i=ktTraps.length-1;i>=0;i--){const[o,s]=ktTraps[i];o.life+=dt;if(o.t||o.life>30){const j=s.pk.indexOf(o);if(j>=0)s.pk.splice(j,1);ktTraps.splice(i,1)}}
  const lp=Math.max(1,Math.min(KT_LAPS,Math.floor((ktD-KT_PRE)/L)+1));
  if(lp>ktLap){ktLap=lp;ktResetPk(ktLive());ktSay(lp===KT_LAPS?'รอบสุดท้าย!':'รอบที่ '+lp,1.6,lp===KT_LAPS?'#FF9C5A':'#FFE45C');gmSfx('rise')}
  if(!ktFin&&ktD>=ktDT){ktFin=true;ktFinT=0;ktFinTm=ktT;ktRank=1+ktRv.filter(r=>r.fin&&r.tm<=ktT).length;ktSay('เข้าเส้นชัย! อันดับ '+ktRank,2.4,ktRank<=3?'#FFE45C':'#FFFFFF');gmSfx('rise');gmFlash=.4}
  if(ktFin){ktFinT+=dt;if(ktFinT>2.6)gmFinish('done')}}
/* ---- ผึ้งซิ่ง ห้องสด 2-4 คน: players connect straight to each other (PeerJS, WebRTC); the room owner relays and drives the CPU bees.
   Each phone is the judge of its own kart (position, hits, items). Peer data is untrusted: only numbers are read, names come from colours. ---- */
const KT_NM=['ผึ้งเหลือง','ผึ้งฟ้า','ผึ้งแดง','ผึ้งม่วง','ผึ้งเขียว','ผึ้งชมพู'],KT_GRID=[[560,-.4],[560,.4],[280,-.4],[280,.4],[0,-.4],[0,.4]],KT_PID='bzkart1-';
const KT_PEERJS='https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.5/peerjs.min.js',KT_PEERSRI='sha512-XEKeWX+mI3Ov+tg2evDlVQFzVOIp4T8J3cNcCEPaEUGpxJV3eZaN8rHuvnFPvQpGJBHPmrozJDMpm2xcDvtmyQ==';
let ktNet=null,ktPeerLoad=null;
const ktLive=()=>!!(ktNet&&ktNet.racing);
const ktNum=(v,a,b)=>Number.isFinite(v)?Math.max(a,Math.min(b,v)):0;
/* Room connections. STUN finds a phone's public address; a relay (TURN) from /api/ice carries the game when two
   phones cannot reach each other directly. PeerJS's own free relays no longer exist, so they are not used. */
const KT_STUN=[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}];
let ktIceList=null,ktIceAt=0;
function ktIce(){if(ktIceList&&Date.now()-ktIceAt<3600000)return Promise.resolve(ktIceList);
  const c=new AbortController(),to=setTimeout(()=>c.abort(),4000);
  return fetch('/api/ice',{signal:c.signal,cache:'no-store'}).then(r=>r.ok?r.json():null).then(d=>{if(d&&Array.isArray(d.iceServers)&&d.iceServers.length){ktIceAt=Date.now();return ktIceList=d.iceServers}return KT_STUN}).catch(()=>KT_STUN).finally(()=>clearTimeout(to))}
/* resolves with the options every new Peer takes */
function ktPeerScript(){return ktPeerLoad||(ktPeerLoad=new Promise((ok,no)=>{if(window.Peer)return ok();const s=document.createElement('script');s.src=KT_PEERJS;s.integrity=KT_PEERSRI;s.crossOrigin='anonymous';s.onload=()=>ok();s.onerror=()=>{ktPeerLoad=null;s.remove();no()};document.head.appendChild(s)}))}
function ktLoadPeer(){return Promise.all([ktPeerScript(),ktIce()]).then(([,iceServers])=>({config:{iceServers,sdpSemantics:'unified-plan'}}))}
function ktNetPanel(html){S='gmRoom';if(ktFull)gmFit();gmPanel(html);const p=$('#gover');if(p.scrollHeight>p.clientHeight)p.classList.add('tight')}
function ktNetMenu(msg){ktNetPanel(`<b>เล่นกับเพื่อน</b><div>แข่งพร้อมกันได้ 2-4 คน ช่องที่ว่างมีผึ้งคอมพิวเตอร์ลงแข่งแทน</div>${msg?`<div class="rank">${msg}</div>`:''}<div class="btns one"><button class="btn" data-a="nhost">สร้างห้อง</button></div><div>หรือใส่รหัสห้องของเพื่อน</div><input id="ktcode" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="0000" aria-label="รหัสห้อง 4 ตัว"><div class="btns"><button class="btn ghost" data-a="nback">กลับ</button><button class="btn" data-a="njoin">เข้าห้อง</button></div>`)}
function ktNetWait(t){ktNetPanel(`<b>${t}</b><div class="btns one"><button class="btn ghost" data-a="nleave">ยกเลิก</button></div>`)}
function ktRoom(){const n=ktNet;if(!n)return;const rows=n.cols.map(k=>`<div><i style="background:${KT_COL[k][0]}"></i>${KT_NM[k]}${k===n.col?' (คุณ)':''}${k===0?' · เจ้าของห้อง':''}</div>`).join('');
  ktNetPanel(`<b>ห้อง ${n.code}</b><div>บอกรหัสนี้ให้เพื่อน แล้วให้กด เล่นกับเพื่อน › เข้าห้อง</div>${n.host?'<div>เปิดหน้านี้ค้างไว้จนเพื่อนเข้าครบ</div>':''}<div class="kplayers">${rows}</div>${n.host?ktPicker(n.map):`<div>สนาม: ${KT_MAPS[n.map].th}</div>`}${n.host?`<div>${n.cols.length<2?'รอเพื่อนเข้าห้อง…':'พร้อมแล้ว '+n.cols.length+' คน'}</div>`:'<div>รอเจ้าของห้องกดเริ่ม…</div>'}<div class="btns${n.host?'':' one'}"><button class="btn ghost" data-a="nleave">ออกจากห้อง</button>${n.host?`<button class="btn" data-a="nstart"${n.cols.length<2?' disabled':''}>เริ่มแข่ง</button>`:''}</div>`)}
function ktLeave(){const n=ktNet;if(!n)return;ktSend({t:n.host?'end':'bye'});ktNet=null;ktMe=0;clearInterval(n.hb);clearTimeout(n.to);
  const off=()=>{try{n.peer&&n.peer.destroy()}catch(e){}};if(n.ready)setTimeout(off,250);else off()}/* the short wait lets the goodbye go out */
function ktFail(msg){ktLeave();ktSetup();ktNetMenu(msg)}
/* one heartbeat for both sides: say hello every 2 s, drop whoever has been silent for 20 s */
/* one heartbeat for both sides: say hello every 2 s, drop whoever has been silent for 20 s.
   A phone that slept (switched to a chat app) gets a fresh 20 s, and its room number is put back online. */
function ktBeat(n){n.tick=Date.now();n.hb=setInterval(()=>{if(ktNet!==n)return;const now=Date.now();if(now-n.tick>8000)ktWake(n);n.tick=now;ktRelink(n);
  for(const c of n.host?[...n.conns.values()]:[n.conn]){if(!c)continue;if(now-c.seen>20000)ktDropConn(n,c);else if(c.open)c.send({t:'hb'})}},2000)}
function ktWake(n){for(const c of n.host?n.conns.values():[n.conn])if(c)c.seen=Date.now()}
function ktRelink(n){const p=n.peer;if(p&&p.disconnected&&!p.destroyed)try{p.reconnect()}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&ktNet)ktRelink(ktNet)});
function ktDropConn(n,c){if(ktNet!==n)return;
  if(!n.host){if(c===n.conn)ktFail('เจ้าของห้องออกแล้ว');return}
  if(n.conns.get(c.col)!==c)return;n.conns.delete(c.col);n.cols=n.cols.filter(k=>k!==c.col);try{c.close()}catch(e){}
  ktSend({t:'left',p:c.col});ktGone(c.col);ktSend({t:'room',cols:n.cols,map:n.map});if(S==='gmRoom')ktRoom()}
function ktGone(col){const i=ktRv.findIndex(r=>r.col===col&&r.human);if(i>=0){ktRv.splice(i,1);if(S==='gmPlay')ktSay(KT_NM[col]+' ออกแล้ว',1.4,'#FFFFFF')}}
function ktNewPeer(n,id,opts){const p=new Peer(id,opts);n.peer=p;p.on('disconnected',()=>setTimeout(()=>{if(ktNet===n)ktRelink(n)},1000));return p}
function ktHost(tries=0){ktLeave();const n=ktNet={host:true,col:0,cols:[0],conns:new Map(),code:String(irnd(1000,9999)),map:ktPickId,racing:false,seq:0,meT:0,botT:0};ktNetWait('กำลังสร้างห้อง…');
  ktLoadPeer().then(o=>{if(ktNet!==n)return;const p=ktNewPeer(n,KT_PID+n.code,o);
    p.on('open',()=>{if(ktNet!==n||n.ready)return;n.ready=true;clearTimeout(n.to);ktBeat(n);ktRoom()});
    p.on('connection',c=>{c.on('open',()=>{if(ktNet!==n)return;const col=[1,2,3].find(k=>!n.conns.has(k));if(col===undefined){c.send({t:'full'});setTimeout(()=>c.close(),500);return}
        c.col=col;c.seen=Date.now();n.conns.set(col,c);n.cols=[0,...n.conns.keys()].sort();
        c.on('data',m=>{if(ktNet!==n||!m||n.conns.get(col)!==c)return;c.seen=Date.now();
          if(m.t==='hello'){if(m.b!==BUILD){c.send({t:'old'});setTimeout(()=>ktDropConn(n,c),500);return}c.send({t:'welcome',you:col,cols:n.cols});ktSend({t:'room',cols:n.cols,map:n.map},c);if(S==='gmRoom')ktRoom();return}
          if(m.t==='bye'){ktDropConn(n,c);return}
          if(['me','trap','gone','shot','storm','ouch'].includes(m.t)){m.p=col;ktSend(m,c);ktApply(m)}});
        c.on('close',()=>ktDropConn(n,c))})});
    p.on('error',e=>{if(ktNet!==n||n.ready)return;if(e.type==='unavailable-id'&&tries<4)ktHost(tries+1);else ktFail('สร้างห้องไม่สำเร็จ ลองใหม่อีกครั้ง')});
    n.to=setTimeout(()=>{if(ktNet===n&&!n.ready)ktFail('ต่อเน็ตไม่สำเร็จ ลองใหม่อีกครั้ง')},15000)
  }).catch(()=>{if(ktNet===n)ktFail('โหลดระบบห้องไม่สำเร็จ เช็กอินเทอร์เน็ต')})}
function ktJoin(code,tries=0){if(!/^\d{4}$/.test(code))return ktNetMenu('ใส่รหัสให้ครบ 4 ตัว');ktLeave();const n=ktNet={host:false,col:1,cols:[],code,map:0,racing:false,seq:0,meT:0,botT:0};ktNetWait(tries?'ยังต่อไม่ติด กำลังลองใหม่ (ครั้งที่ '+(tries+1)+')…':'กำลังเข้าห้อง '+code+'…');
  /* the owner may be away sending the code for a moment, so try again before giving up */
  const retry=(max,msg)=>{if(ktNet!==n||n.ready)return;clearTimeout(n.to);if(tries+1<max)n.to=setTimeout(()=>{if(ktNet===n)ktJoin(code,tries+1)},4000);else ktFail(msg)};
  ktLoadPeer().then(o=>{if(ktNet!==n)return;const p=ktNewPeer(n,undefined,o);
    p.on('open',()=>{if(ktNet!==n||n.conn)return;const c=n.conn=p.connect(KT_PID+code,{reliable:true,serialization:'json'});
      c.on('open',()=>{if(ktNet!==n)return;c.seen=Date.now();c.send({t:'hello',b:BUILD});ktBeat(n)});
      c.on('data',m=>{if(ktNet!==n||!m)return;c.seen=Date.now();ktGuestMsg(n,m)});
      c.on('close',()=>ktDropConn(n,c))});
    p.on('error',e=>{if(ktNet!==n||n.ready)return;if(e.type==='peer-unavailable')retry(4,'ไม่พบห้อง '+code+' · เช็กรหัส และให้เจ้าของห้องเปิดหน้าเกมค้างไว้');else retry(2,'เข้าห้องไม่สำเร็จ ลองใหม่อีกครั้ง')});
    n.to=setTimeout(()=>retry(2,'ต่อกับห้องไม่ติด · ให้เจ้าของห้องเปิดหน้าเกมค้างไว้ หรือลองใช้ Wi-Fi เดียวกัน'),12000)
  }).catch(()=>{if(ktNet===n)ktFail('โหลดระบบห้องไม่สำเร็จ เช็กอินเทอร์เน็ต')})}
const ktCols=a=>Array.isArray(a)?[0,1,2,3].filter(k=>a.includes(k)):[];
function ktGuestMsg(n,m){
  if(m.t==='welcome'){n.ready=true;clearTimeout(n.to);n.col=[1,2,3].includes(m.you)?m.you:1;n.cols=ktCols(m.cols);ktRoom()}
  else if(m.t==='room'){n.cols=ktCols(m.cols);n.map=m.map===1?1:0;if(S==='gmRoom'&&n.ready)ktRoom()}
  else if(m.t==='end')ktFail('เจ้าของห้องออกแล้ว');
  else if(m.t==='full')ktFail('ห้องนี้เต็มแล้ว (4 คน)');
  else if(m.t==='old')ktFail('เกมคนละรุ่น รีเฟรชหน้าทั้งสองเครื่องก่อน');
  else if(m.t==='start'){const cols=ktCols(m.cols);n.map=m.map===1?1:0;if(cols.includes(n.col))ktStart(cols)}
  else if(m.t==='left'){if([1,2,3].includes(m.p))ktGone(m.p)}
  else ktApply(m)}
function ktStart(cols){ktMapId=ktNet.map;ktNet.roster=cols;ktNet.racing=true;ktNet.sig='';if(document.activeElement)document.activeElement.blur();gmBegin()}
/* host: to every guest (but `skip`); guest: to the host */
function ktSend(m,skip){const n=ktNet;if(!n)return;for(const c of n.host?n.conns.values():[n.conn])if(c&&c!==skip&&c.open)c.send(m)}
function ktApply(m){if(!ktLive())return;const n=ktNet;
  if(m.t==='me'){const r=ktRv.find(r=>r.human&&r.col===m.p);if(r&&Array.isArray(m.s))ktSet(r,m.s)}
  else if(m.t==='bots'&&!n.host&&Array.isArray(m.a))for(const b of m.a){const r=Array.isArray(b)&&ktRv.find(r=>!r.human&&r.col===b[0]);if(r)ktSet(r,b.slice(1))}
  else if(m.t==='trap'){if(typeof m.id==='string'&&ktTraps.length<60)ktDrop(ktNum(m.z,0,ktL-1),ktNum(m.x,-1.5,1.5),m.id.slice(0,12))}
  else if(m.t==='gone'){for(const[o]of ktTraps)if(o.id===m.id)o.t=true}
  else if(m.t==='shot'){if(ktShots.length<12){const d=ktNum(m.d,0,ktDT*2),z=ktZ(d);ktShots.push({id:String(m.id).slice(0,12),own:m.p,d,x:ktNum(m.x,-1.5,1.5),tg:ktNum(m.tg,-1,5),sp:ktNum(m.sp,-KT_MAX*4,KT_MAX*4),life:2.5,zi:Math.floor(z/KT_SEG),zp:(z%KT_SEG)/KT_SEG})}}
  else if(m.t==='storm'){const d=ktNum(m.d,0,ktDT*2);if(n.host)ktStormBots(d);
    if(S==='gmPlay'&&!ktFin&&ktCd<=0&&ktD>d){if(ktShield>0){gmBurst(GM_W/2,470,'#8FE3FF',14);ktSay('เกราะกันฝนไว้ได้!',1,'#FFD23F');gmSfx('pop')}else{ktWet=3;ktSpin=Math.max(ktSpin,.6);ktBoost=0;ktRain=1.4;gmFlash=.5;gmSfx('boom');ktSay((KT_NM[m.p]||'เพื่อน')+'เรียกฝนใส่!',1.2,'#8FE3FF')}}}
  else if(m.t==='ouch'&&m.by===n.col&&S==='gmPlay')ktSay('โดนเต็มๆ!',.9,'#8CFF70')}
function ktSet(r,s){r.td=ktNum(s[0],0,ktDT*2);r.tx=ktNum(s[1],-1.5,1.5);r.sp=ktNum(s[2],0,KT_MAX*2);r.spin=ktNum(s[3],0,2);r.boost=ktNum(s[4],0,9);r.shield=ktNum(s[5],0,9);r.fly=ktNum(s[6],0,3);r.wet=ktNum(s[7],0,3);r.fin=!!s[8];r.tm=ktNum(s[9],0,999);r.age=0}
const ktPack=(d,x,sp,spin,boost,shield,fly,wet,fin,tm)=>[Math.round(d),+x.toFixed(2),Math.round(sp),+spin.toFixed(2),+boost.toFixed(2),+shield.toFixed(2),+fly.toFixed(2),+wet.toFixed(2),fin?1:0,+(tm||0).toFixed(2)];
/* called every frame while a room race is on, also after this player has finished, so the bees of the others keep moving */
function ktNetTick(dt){const n=ktNet;dt=Math.min(dt,.05);
  if(S!=='gmPlay'){ktT+=dt;if(ktMsg){ktMsg.t-=dt;if(ktMsg.t<=0)ktMsg=null}
    ktD+=KT_MAX*.55*dt;ktSp=KT_MAX*.55;ktX+=(0-ktX)*Math.min(1,dt*1.5);ktBoost=ktShield=ktFly=ktWet=ktSpin=ktRain=0;
    ktPlace();ktMoveRivals(dt);ktShotStep(dt)}
  n.meT-=dt;if(n.meT<=0){n.meT=1/15;ktSend({t:'me',p:n.col,s:ktPack(ktD,ktX,ktSp,ktSpin,ktBoost,ktShield,ktFly,ktWet,ktFin,ktFinTm)})}
  if(n.host){n.botT-=dt;if(n.botT<=0){n.botT=1/12;ktSend({t:'bots',a:ktRv.filter(r=>!r.human).map(r=>[r.col,...ktPack(r.d,r.x,r.sp,r.spin,r.boost,0,0,r.wet,r.fin,r.tm)])})}}
  if(S==='gmOver')ktResults()}
function ktStandings(){const a=[{col:ktMe,me:true,fin:ktFin,tm:ktFinTm,d:ktFin?ktDT:ktD},...ktRv];return a.sort((p,q)=>p.fin&&q.fin?p.tm-q.tm:p.fin?-1:q.fin?1:q.d-p.d)}
function ktResults(){const n=ktNet,a=ktStandings(),busy=a.some(r=>(r.me||r.human)&&!r.fin&&!r.me),sig=a.map(r=>r.col+(r.fin?'f':'r')).join()+ktScore;if(sig===n.sig)return;n.sig=sig;
  const my=a.findIndex(r=>r.me)+1;
  gmPanel(`<b>${!ktFin?'หมดเวลา!':my===1?'ชนะเลิศ!':'อันดับ '+my}</b><div class="kboard">${a.map((r,i)=>`<div class="${r.me?'me':''}"><em>${i+1}</em><i style="background:${KT_COL[r.col][0]}"></i><span>${KT_NM[r.col]}${r.me?' (คุณ)':r.human?' · เพื่อน':''}</span><b>${r.fin?(r.tm-3).toFixed(1)+' วิ':'กำลังแข่ง'}</b></div>`).join('')}</div><div>คะแนนของคุณ ${ktScore}</div>${n.host&&busy?'<div>เพื่อนบางคนยังแข่งไม่จบ</div>':''}<div class="btns"><button class="btn ghost" data-a="nleave">ออกจากห้อง</button><button class="btn" data-a="nroom">กลับเข้าห้อง</button></div>`);
  const p=$('#gover');if(p.scrollHeight>p.clientHeight)p.classList.add('tight')}
function ktNetClick(a){const n=ktNet;
  if(a==='net')ktNetMenu();
  else if(a==='nback'){ktLeave();gmReady()}
  else if(a==='nhost')ktHost();
  else if(a==='njoin'){const i=$('#ktcode');ktJoin(i?i.value.trim():'')}
  else if(a==='nleave'){ktLeave();ktSetup();ktNetMenu()}
  else if(a==='nroom')ktRoom();
  else if(a==='nstart'&&n&&n.host&&n.cols.length>1){const cols=[...n.cols];ktSend({t:'start',cols,map:n.map});ktStart(cols)}
  else if(a==='map0'||a==='map1'){ktPick(+a[3]);if(S!=='gmRoom')gmReady();else if(n&&n.host){n.map=ktPickId;ktSend({t:'room',cols:n.cols,map:n.map});ktRoom()}}}
/* ---- baked art (cartoon outline like the other games, lit from the top right) ---- */
function ktRR(x,a,b,w,h,r){x.beginPath();if(x.roundRect)x.roundRect(a,b,w,h,r);else x.rect(a,b,w,h)}
const ktShd=(x,cx,y,rx)=>{x.fillStyle='rgba(24,12,44,.28)';x.beginPath();x.ellipse(cx-rx*.18,y,rx,rx*.14,0,0,TAU);x.fill()};
function ktLobes(x,L,c0,c1,hx,hy,hr){x.lineWidth=6;x.strokeStyle=INK;x.lineJoin='round';for(const[a,b,r]of L){x.beginPath();x.arc(a,b,r,0,TAU);x.stroke()}
  const g=x.createRadialGradient(hx,hy,2,hx,hy,hr);g.addColorStop(0,c0);g.addColorStop(1,c1);x.fillStyle=g;for(const[a,b,r]of L){x.beginPath();x.arc(a,b,r,0,TAU);x.fill()}}
/* ---- รถ 3 มิติ: a code-built model, baked once per race colour at many headings; the race only picks the right picture ----
   Units: 2 across the wheels, ground at y=-.55, nose towards -z (away from the camera). */
const KT_CAR_E=2.8,KT_CAR_TILT=.4,KT_CAR_PX=240,KT_CAR_U=.47;// one model unit = dw*KT_CAR_U on screen
// wheel positions per tread gap
const KT_WPH=3;
/* Turn the wheels by one drawn frame: the step is the share of top speed, so at full speed they move one position every frame
   (the fastest that still reads as rolling forward) and half speed is visibly half as fast, on any frame rate. */
let ktMyWheel={wh:0};
function ktWheelTurn(k,sp){if(S==='gmPlay'&&!ktPaused)k.wh=((k.wh||0)+Math.max(0,Math.min(1,sp/KT_MAX)))%KT_WPH;return k.wh||0}
// headings in degrees (+ = nose to the right): fine steps for steering, coarse ones for spinning
const KT_ANG=[-45,-37.5,-30,-22.5,-15,-7.5,0,7.5,15,22.5,30,37.5,45,60,90,120,150,180,-150,-120,-90,-60];
function ktKartModel(g,col){const[c0,c1,c2]=KT_COL[col];
  const body=toonMat(c0),dark=toonMat(c1),lite=toonMat(c2),ink=toonMat('#2A1C42'),tyre=toonMat('#3A3155'),tread=toonMat('#8D7FBA'),spoke=toonMat('#B9730A'),metal=toonMat('#C9C6DA'),yel=toonMat('#FFD23F'),bee=toonMat('#FFC928'),red=toonMat('#FF5A4A'),white=toonMat('#FFFFFF'),wing=toonMat('#DFF2FF');
  const cyl=(a,b,h,n=20)=>new THREE.CylinderGeometry(a,b,h,n),ax=[0,0,Math.PI/2],az=[Math.PI/2,0,0];
  // wheels: the back pair is bigger, so the kart sits like a racer. Each one is a group, turned frame by frame when baking
  g.userData.wheels=[];
  for(const sd of[-1,1])for(const[x,z,r,w]of[[.8,.55,.36,.4],[.74,-.7,.28,.3]]){const y=-.55+r,wh=new THREE.Group();wh.position.set(sd*x,y,z);g.add(wh);g.userData.wheels.push(wh);
    mk(cyl(r,r,w,24),tyre,null,null,ax,wh);
    for(const e of[-1,1])mk(new THREE.TorusGeometry(r-.05,.05,8,24),tyre,[e*(w/2-.02),0,0],null,[0,Math.PI/2,0],wh);
    for(let i=0;i<8;i++){const q=i/8*TAU;mk(new THREE.BoxGeometry(w*.9,.06,.11),tread,[0,Math.cos(q)*r,Math.sin(q)*r],null,[q,0,0],wh)}
    mk(cyl(r*.56,r*.56,.06),yel,[sd*(w/2+.02),0,0],null,ax,wh);
    for(let i=0;i<4;i++)mk(new THREE.BoxGeometry(.03,r*1.04,.028),spoke,[sd*(w/2+.05),0,0],null,[i/4*Math.PI,0,0],wh);
    mk(sph(r*.18,10,8),metal,[sd*(w/2+.08),0,0],null,null,wh);
    mk(cyl(.06,.06,.4,8),metal,[sd*(x-w/2-.1),y,z],null,ax,g)}
  // chassis, side pods, nose and bumpers
  mk(chamferBox(1.14,.3,1.5,.12,.04),body,[0,-.2,0],null,null,g);
  for(const sd of[-1,1]){mk(chamferBox(.26,.24,.68,.1,.04),body,[sd*.55,-.16,-.08],null,null,g);mk(new THREE.BoxGeometry(.03,.07,.6),yel,[sd*.69,-.14,-.08],null,null,g)}
  mk(sph(1,24,16),body,[0,-.17,-.72],[.46,.21,.42],null,g);
  mk(new THREE.BoxGeometry(.22,.04,.62),yel,[0,.02,-.55],null,[.14,0,0],g);
  mk(cyl(.09,.09,1.16,12),dark,[0,-.28,-1.02],null,ax,g);
  mk(chamferBox(1.24,.17,.16,.06,.03),dark,[0,-.24,.82],null,null,g);
  for(const sd of[-1,1]){mk(chamferBox(.2,.1,.05,.03,.012),red,[sd*.47,-.1,.82],null,null,g);
    mk(cyl(.1,.09,.34,16),metal,[sd*.27,-.24,.98],null,az,g);mk(cyl(.062,.062,.04,14),ink,[sd*.27,-.24,1.15],null,az,g)}
  // steering wheel
  mk(cyl(.03,.03,.3,8),ink,[0,.06,-.3],null,[.7,0,0],g);mk(new THREE.TorusGeometry(.16,.035,8,22),ink,[0,.17,-.22],null,[-.85,0,0],g);
  // the bee at the wheel: striped tail over the engine deck, round head with goggles and antennae
  mk(sph(.34,24,18),bee,[0,.12,.4],[1.02,.9,1.02],null,g);
  for(const[y,r]of[[.03,.333],[.22,.327]])mk(new THREE.TorusGeometry(r,.042,8,32),ink,[0,y,.4],null,[Math.PI/2,0,0],g);// flat bands, so they read as stripes from behind
  mk(new THREE.ConeGeometry(.075,.2,10),ink,[0,.12,.81],null,az,g);
  mk(sph(.27,20,14),bee,[0,.3,.06],null,null,g);
  mk(sph(.29,28,20),body,[0,.68,.02],null,null,g);mk(sph(.08,10,8),lite,[.13,.86,.18],[1,.6,.8],null,g);
  mk(new THREE.TorusGeometry(.285,.04,8,30),ink,[0,.66,.02],null,az,g);
  for(const sd of[-1,1]){mk(sph(.095,14,10),white,[sd*.11,.66,-.25],[1,1.15,.6],null,g);mk(sph(.052,10,8),ink,[sd*.11,.66,-.31],[1,1.2,.6],null,g);
    gsLimb([sd*.1,.93,.02],[sd*.24,1.14,.08],.022,ink,g);mk(sph(.065,10,8),yel,[sd*.24,1.14,.08],null,null,g);
    gsLimb([sd*.22,.34,0],[sd*.14,.18,-.22],.06,bee,g);
    const w=new THREE.Group();w.position.set(sd*.24,.4,.2);w.rotation.set(0,sd*-.45,sd*.5);g.add(w);
    mk(sph(1,18,12),wing,[sd*.3,0,0],[.33,.035,.19],null,w);mk(new THREE.BoxGeometry(.42,.02,.02),metal,[sd*.28,.035,0],null,null,w)}}
KT_COL.forEach((_,i)=>GS_OBJ['kart'+i]=g=>ktKartModel(g,i));
function ktKartSprites(col){
  // sun is top-right in the games, so the baking light moves to that side and back again
  const kx=key.position.x,fx=fill.position.x;key.position.x=Math.abs(kx);fill.position.x=-Math.abs(fx);
  const shots=[];KT_ANG.forEach((a,i)=>{for(let w=0;w<(Math.abs(a)<=45?KT_WPH:1);w++)shots.push([i,w])});
  try{const im=gsBake('kart'+col,{size:KT_CAR_PX,extent:KT_CAR_E,yaws:shots.map(([i])=>-KT_ANG[i]*Math.PI/180),tilt:KT_CAR_TILT,dist:9,ink:1.5,
      each:(m,n)=>{for(const wh of m.userData.wheels)wh.rotation.x=-shots[n][1]*TAU/8/KT_WPH}}),out=KT_ANG.map(()=>[]);// negative = rolling forward
    shots.forEach(([i],n)=>out[i].push(im[n]));return out}
  finally{key.position.x=kx;fill.position.x=fx}}
/* where a point of the model lands on screen, in units from the kart's ground anchor (under the back wheels) */
const KT_CAR_GY=-.55*Math.cos(KT_CAR_TILT)-.55*Math.sin(KT_CAR_TILT);
function ktPt3(x,y,z,h){const t=-h,X=x*Math.cos(t)+z*Math.sin(t),Z=-x*Math.sin(t)+z*Math.cos(t);return[X,-(y*Math.cos(KT_CAR_TILT)-Z*Math.sin(KT_CAR_TILT)-KT_CAR_GY)]}
// draw kart `col` heading `h` (radians), dw wide, back wheels touching y=gy
function ktCar(c,col,h,x,gy,dw,roll,turn){const set=gmSp['ktK'+col];if(!set)return;const d=Math.atan2(Math.sin(h),Math.cos(h))*180/Math.PI;let best=0,bd=999;
  for(let i=0;i<KT_ANG.length;i++){let q=Math.abs(d-KT_ANG[i]);if(q>180)q=360-q;if(q<bd){bd=q;best=i}}
  const u=dw*KT_CAR_U,side=KT_CAR_E*u,mid=gy+KT_CAR_GY*u;c.save();c.translate(x,mid);if(roll)c.rotate(roll);const f=set[best];c.drawImage(f[Math.floor(turn)%f.length],-side/2,-side/2,side,side);c.restore()}
function ktFlames(c,x,gy,dw,h,fs){if(Math.cos(h)<0)return;// facing us: the exhausts are hidden behind the kart
  const im=gmCache('ktFl',64,64,ktFlameSp);for(const sd of[-1,1]){const[px,py]=ktPt3(sd*.27,-.24,1.2,h);c.drawImage(im,x+px*dw*KT_CAR_U-fs/2,gy+py*dw*KT_CAR_U-fs/2,fs,fs)}}
function ktBoxSp(x){x.lineJoin='round';const hex=(r,cx,cy)=>{x.beginPath();for(let i=0;i<6;i++){const a=-Math.PI/2+i*Math.PI/3;x[i?'lineTo':'moveTo'](cx+Math.cos(a)*r,cy+Math.sin(a)*r)}x.closePath()};
  let g=x.createLinearGradient(14,10,82,90);g.addColorStop(0,'#FFE67A');g.addColorStop(1,'#F29A12');hex(38,48,50);x.fillStyle=g;x.fill();x.lineWidth=4.5;x.strokeStyle=INK;x.stroke();
  hex(27,48,50);x.fillStyle='rgba(255,255,255,.3)';x.fill();x.lineWidth=2.4;x.strokeStyle='rgba(120,60,0,.55)';x.stroke();
  x.font='700 40px Mitr,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=6;x.strokeStyle=INK;x.strokeText('?',48,52);x.fillStyle='#fff';x.fillText('?',48,52);x.textBaseline='alphabetic';
  x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.ellipse(66,26,8,4,-.7,0,TAU);x.fill()}
function ktFlameSp(x){const g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'#FFFFFF');g.addColorStop(.28,'#FFE45C');g.addColorStop(.65,'rgba(255,140,30,.8)');g.addColorStop(1,'rgba(255,90,20,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}
function ktTreeSp(x,v){x.lineJoin='round';ktShd(x,100,222,72);
  const tr=x.createLinearGradient(86,0,114,0);tr.addColorStop(0,v===2?'#6E4A3E':'#7A4A22');tr.addColorStop(1,v===2?'#A8745F':'#B77C3A');x.fillStyle=tr;x.strokeStyle=INK;x.lineWidth=4;x.beginPath();x.rect(88,138,24,82);x.fill();x.stroke();
  const L=[[100,78,60],[54,112,42],[146,112,42],[100,124,48]];
  if(v===0)ktLobes(x,L,'#9BE882','#3A9444',135,48,170);
  else if(v===1){ktLobes(x,L,'#86DA72','#2F8A3C',135,48,170);for(const[a,b]of[[72,102],[124,70],[150,118],[96,132],[52,122],[110,104]]){x.fillStyle='#E8364A';x.strokeStyle=INK;x.lineWidth=2.4;x.beginPath();x.arc(a,b,8,0,TAU);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.arc(a+2.5,b-3,2.3,0,TAU);x.fill()}}
  else if(v===3){ktLobes(x,L,'#FFC64D','#D4531F',135,48,170);x.fillStyle='rgba(255,240,170,.6)';for(const[a,b]of[[84,58],[124,84],[58,104],[142,122],[96,128],[134,54]]){x.beginPath();x.arc(a,b,5,0,TAU);x.fill()}}
  else{ktLobes(x,L,'#FFE6F0','#EE86B0',135,48,170);x.fillStyle='rgba(255,255,255,.55)';for(const[a,b]of[[84,60],[120,90],[60,100],[140,126],[100,130],[130,56]]){x.beginPath();x.arc(a,b,5,0,TAU);x.fill()}}
  x.fillStyle='rgba(255,255,255,.2)';x.beginPath();x.ellipse(128,46,20,11,-.5,0,TAU);x.fill()}
function ktBushSp(x){ktShd(x,100,124,78);ktLobes(x,[[58,92,32],[100,76,42],[142,92,32],[100,100,34]],'#8FE07A','#3F9D47',130,56,120);
  const cs=['#fff','#FFE45C','#FF8FB8','#FF9B3D'];[[70,84],[100,60],[128,84],[96,96],[50,100],[148,104],[116,70]].forEach(([a,b],i)=>{x.fillStyle=cs[i%4];x.strokeStyle=INK;x.lineWidth=1.8;x.beginPath();x.arc(a,b,6,0,TAU);x.fill();x.stroke();x.fillStyle='#D9822B';x.beginPath();x.arc(a,b,2,0,TAU);x.fill()})}
function ktPineSp(x){x.lineJoin='round';ktShd(x,100,308,66);x.fillStyle='#7A4A22';x.strokeStyle=INK;x.lineWidth=4;x.beginPath();x.rect(89,250,22,58);x.fill();x.stroke();
  for(const[top,base,half]of[[118,270,82],[64,200,66],[14,132,50]]){x.beginPath();x.moveTo(100,top);x.lineTo(100+half,base);x.lineTo(100-half,base);x.closePath();x.fillStyle='#2F7350';x.fill();x.lineWidth=5;x.strokeStyle=INK;x.stroke();x.beginPath();x.moveTo(100,top+4);x.lineTo(100+half-6,base-3);x.lineTo(104,base-3);x.closePath();x.fillStyle='#4C9A66';x.fill()}}
function ktRockSp(x){x.lineJoin='round';ktShd(x,100,128,86);const poly=(P,col)=>{x.beginPath();P.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fillStyle=col;x.fill()};
  const O=[[18,128],[30,76],[72,34],[126,22],[168,60],[186,128]];poly(O,'#8E8294');poly([[126,22],[168,60],[186,128],[140,128],[112,70]],'#B7AAB4');poly([[72,34],[126,22],[112,70],[78,66]],'#D3C6C4');
  x.beginPath();O.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.lineWidth=5;x.strokeStyle=INK;x.stroke()}
function ktSunSp(x){ktShd(x,100,252,80);x.lineCap='round';
  const head=(cx,cy,r)=>{x.save();x.translate(cx,cy);for(let i=0;i<14;i++){x.rotate(TAU/14);x.fillStyle=i%2?'#FFD23F':'#FFC21E';x.strokeStyle=INK;x.lineWidth=2.4;x.beginPath();x.ellipse(r*.78,0,r*.42,r*.2,0,0,TAU);x.fill();x.stroke()}
    x.fillStyle='#6B4423';x.strokeStyle=INK;x.lineWidth=3;x.beginPath();x.arc(0,0,r*.5,0,TAU);x.fill();x.stroke();x.fillStyle='rgba(255,210,120,.35)';for(let i=0;i<9;i++){const q=r*.27*((i%3)+1)/2;x.beginPath();x.arc(Math.cos(i*2.4)*q,Math.sin(i*2.4)*q,2,0,TAU);x.fill()}x.restore()};
  const stem=(sx,sy,hx,hy)=>{x.strokeStyle=INK;x.lineWidth=11;x.beginPath();x.moveTo(sx,sy);x.lineTo(hx,hy);x.stroke();x.strokeStyle='#3E9B45';x.lineWidth=6;x.stroke()};
  stem(60,250,60,110);stem(104,250,108,84);stem(146,250,148,130);
  for(const[a,b,s]of[[82,205,1],[40,196,-1],[128,214,1],[128,190,-1]]){x.save();x.translate(a,b);x.rotate(s*-.5);x.fillStyle='#4FAE50';x.strokeStyle=INK;x.lineWidth=3;x.beginPath();x.ellipse(s*14,0,18,8,0,0,TAU);x.fill();x.stroke();x.restore()}
  head(60,100,28);head(108,70,34);head(148,120,26)}
function ktHaySp(x){ktShd(x,100,142,76);const g=x.createRadialGradient(125,55,4,100,80,70);g.addColorStop(0,'#FFE9A0');g.addColorStop(1,'#D9A33A');x.fillStyle=g;x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.arc(100,80,62,0,TAU);x.fill();x.stroke();
  x.strokeStyle='rgba(140,90,20,.5)';x.lineWidth=3;for(const r of[46,32,18]){x.beginPath();x.arc(100,80,r,.3,TAU-.5);x.stroke()}x.fillStyle='rgba(255,255,255,.3)';x.beginPath();x.ellipse(126,52,16,8,-.7,0,TAU);x.fill()}
function ktBarnSp(x){x.lineJoin='round';x.lineCap='round';ktShd(x,200,322,170);
  const g=x.createLinearGradient(50,0,350,0);g.addColorStop(0,'#B93D31');g.addColorStop(1,'#E0584A');x.fillStyle=g;x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.moveTo(52,320);x.lineTo(52,142);x.lineTo(86,94);x.lineTo(200,54);x.lineTo(314,94);x.lineTo(348,142);x.lineTo(348,320);x.closePath();x.fill();x.stroke();
  x.strokeStyle='rgba(60,10,10,.25)';x.lineWidth=3;for(let a=78;a<348;a+=26){x.beginPath();x.moveTo(a,150);x.lineTo(a,316);x.stroke()}
  x.strokeStyle=INK;x.lineWidth=22;x.beginPath();x.moveTo(38,152);x.lineTo(82,86);x.lineTo(200,42);x.lineTo(318,86);x.lineTo(362,152);x.stroke();x.strokeStyle='#8A4B2A';x.lineWidth=13;x.stroke();x.strokeStyle='rgba(255,220,170,.4)';x.lineWidth=4;x.beginPath();x.moveTo(200,42);x.lineTo(318,86);x.lineTo(362,152);x.stroke();
  x.fillStyle='#9A2F26';x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.rect(146,214,108,106);x.fill();x.stroke();x.strokeStyle='#FFF1D6';x.lineWidth=7;x.beginPath();x.rect(152,220,96,94);x.moveTo(152,220);x.lineTo(248,314);x.moveTo(248,220);x.lineTo(152,314);x.stroke();
  x.fillStyle='#FFE9A8';x.strokeStyle=INK;x.lineWidth=4.5;x.beginPath();x.rect(174,104,52,44);x.fill();x.stroke();x.strokeStyle='#FFF1D6';x.lineWidth=4;x.beginPath();x.moveTo(200,104);x.lineTo(200,148);x.moveTo(174,126);x.lineTo(226,126);x.stroke()}
function ktMillSp(x){x.lineJoin='round';ktShd(x,150,552,110);
  let g=x.createLinearGradient(70,0,230,0);g.addColorStop(0,'#E9D3A6');g.addColorStop(1,'#FFF2D0');x.fillStyle=g;x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.moveTo(66,548);x.lineTo(234,548);x.lineTo(194,170);x.lineTo(106,170);x.closePath();x.fill();x.stroke();
  x.strokeStyle='rgba(120,80,40,.3)';x.lineWidth=3;for(let y=200;y<540;y+=36){const t=(y-170)/378,h2=44+t*40;x.beginPath();x.moveTo(150-h2,y);x.lineTo(150+h2,y);x.stroke()}
  x.fillStyle='#C8473A';x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.moveTo(88,178);x.lineTo(212,178);x.lineTo(150,76);x.closePath();x.fill();x.stroke();
  x.fillStyle='rgba(255,255,255,.2)';x.beginPath();x.moveTo(150,76);x.lineTo(212,178);x.lineTo(160,178);x.closePath();x.fill();
  x.fillStyle='#7A4A22';x.strokeStyle=INK;x.beginPath();x.moveTo(126,548);x.lineTo(126,496);x.arc(150,496,24,Math.PI,0);x.lineTo(174,548);x.closePath();x.fill();x.stroke();
  x.fillStyle='#FFE9A8';x.beginPath();x.arc(150,320,13,0,TAU);x.fill();x.stroke();x.fillStyle='#8A5A2B';x.beginPath();x.arc(150,152,12,0,TAU);x.fill();x.stroke()}
function ktBladeSp(x){x.translate(130,130);x.lineJoin='round';
  for(let i=0;i<4;i++){x.rotate(Math.PI/2);x.fillStyle='#FFF3D6';x.strokeStyle=INK;x.lineWidth=4;x.beginPath();x.rect(6,-120,38,76);x.fill();x.stroke();x.strokeStyle='rgba(120,80,40,.5)';x.lineWidth=2;x.beginPath();for(let q=1;q<4;q++){x.moveTo(6,-120+q*19);x.lineTo(44,-120+q*19)}x.moveTo(25,-120);x.lineTo(25,-44);x.stroke();
    x.fillStyle='#B77C3A';x.strokeStyle=INK;x.lineWidth=4;x.beginPath();x.rect(-5,-124,11,124);x.fill();x.stroke()}
  x.fillStyle='#8A5A2B';x.beginPath();x.arc(0,0,13,0,TAU);x.fill();x.lineWidth=4;x.strokeStyle=INK;x.stroke()}
function ktFenceSp(x){x.lineJoin='round';ktShd(x,100,96,86);
  const wood=(a,b,w,h)=>{const g=x.createLinearGradient(a,0,a+w,0);g.addColorStop(0,'#A8702F');g.addColorStop(1,'#DDA661');x.fillStyle=g;x.strokeStyle=INK;x.lineWidth=3.5;x.beginPath();x.rect(a,b,w,h);x.fill();x.stroke()};
  wood(10,40,180,12);wood(10,66,180,12);wood(22,22,20,76);wood(158,22,20,76)}
function ktSkepSp(x){x.lineJoin='round';ktShd(x,80,184,70);
  for(const[a,b,w,h]of[[26,146,108,38],[34,110,92,40],[44,76,72,38],[56,46,48,36]]){const g=x.createLinearGradient(a,0,a+w,0);g.addColorStop(0,'#E5A02A');g.addColorStop(1,'#FFD45C');ktRR(x,a,b,w,h,16);x.fillStyle=g;x.fill();x.lineWidth=3.5;x.strokeStyle=INK;x.stroke()}
  x.fillStyle='#FFD45C';x.beginPath();x.arc(80,40,10,0,TAU);x.fill();x.stroke();x.fillStyle='#4A2E12';x.beginPath();x.ellipse(80,166,15,17,0,0,TAU);x.fill();x.stroke()}
function ktChevSp(d){return x=>{x.lineJoin='round';x.lineCap='round';ktShd(x,70,194,40);x.fillStyle='#6B4A2A';x.strokeStyle=INK;x.lineWidth=3.5;x.beginPath();x.rect(63,100,14,92);x.fill();x.stroke();
  ktRR(x,14,12,112,100,10);x.fillStyle='#FFC21E';x.fill();x.stroke();x.lineWidth=14;x.beginPath();x.moveTo(70-d*18,34);x.lineTo(70+d*18,62);x.lineTo(70-d*18,90);x.stroke();
  x.fillStyle='rgba(255,255,255,.35)';x.fillRect(20,18,100,6)}}
const KT_SP={pine:{w:950,a:1.6,bw:200,fn:ktPineSp},maple:{w:1150,a:1.15,bw:200,fn:x=>ktTreeSp(x,3)},rock:{w:700,a:.7,bw:200,fn:ktRockSp},tree:{w:1150,a:1.15,bw:200,fn:x=>ktTreeSp(x,0)},apple:{w:1150,a:1.15,bw:200,fn:x=>ktTreeSp(x,1)},blos:{w:1200,a:1.15,bw:200,fn:x=>ktTreeSp(x,2)},bush:{w:640,a:.65,bw:200,fn:ktBushSp},sun:{w:640,a:1.3,bw:200,fn:ktSunSp},hay:{w:560,a:.75,bw:200,fn:ktHaySp},
  barn:{w:3000,a:.825,bw:400,fn:ktBarnSp},windmill:{w:1800,a:1.8667,bw:300,fn:ktMillSp},fence:{w:420,a:.5,bw:200,fn:ktFenceSp},skep:{w:520,a:1.1875,bw:160,fn:ktSkepSp},chevR:{w:420,a:1.4286,bw:140,fn:ktChevSp(1)},chevL:{w:420,a:1.4286,bw:140,fn:ktChevSp(-1)},
  box:{w:380,a:1,bw:96,fn:ktBoxSp},blade:{w:1,a:1,bw:260,fn:ktBladeSp}};
for(const k in KT_SP)KT_SP[k].key='kt_'+k;
const ktSpr=k=>{const m=KT_SP[k];return gmCache(m.key,m.bw,m.bw*m.a,m.fn)};
/* sky, drifting clouds with hot-air balloons, two mountain ranges, farm hills and a tree line: each layer scrolls sideways at its own speed when the road bends */
function ktSkyBake(x){const W=GM_W,H=KT_HY+40;let g=x.createLinearGradient(0,0,0,H);const A=ktArt(),[s0,s1,s2]=A.sky;g.addColorStop(0,s0);g.addColorStop(.5,s1);g.addColorStop(.9,s2);g.addColorStop(1,s2);x.fillStyle=g;x.fillRect(0,0,W,H);
  g=x.createRadialGradient(372,92,4,372,92,130);g.addColorStop(0,`rgba(${A.glow[0]},.95)`);g.addColorStop(.35,`rgba(${A.glow[1]},.4)`);g.addColorStop(1,`rgba(${A.glow[1]},0)`);x.fillStyle=g;x.fillRect(220,0,260,230);
  x.fillStyle=A.sun;x.strokeStyle=INK;x.lineWidth=3.5;x.beginPath();x.arc(372,92,27,0,TAU);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.arc(364,84,9,0,TAU);x.fill()}
function ktCloudBake(x){const W=GM_W;
  const cloud=(cx,cy,s)=>{for(const o of[-W,0,W]){const X=cx+o,g=x.createLinearGradient(0,cy-24*s,0,cy+26*s);const[c0,c1]=ktArt().cloud;g.addColorStop(0,c0);g.addColorStop(1,c1);x.fillStyle=g;x.beginPath();x.ellipse(X,cy,50*s,22*s,0,0,TAU);x.ellipse(X-30*s,cy+6*s,30*s,17*s,0,0,TAU);x.ellipse(X+32*s,cy+8*s,32*s,17*s,0,0,TAU);x.ellipse(X+6*s,cy-12*s,30*s,20*s,0,0,TAU);x.fill()}};
  cloud(70,64,1);cloud(250,38,.8);cloud(420,96,.9);cloud(170,134,.62);
  const balloon=(cx,cy,s,c1,c2)=>{x.lineJoin='round';x.strokeStyle=INK;x.lineWidth=1.6;x.beginPath();x.moveTo(cx-10*s,cy+34*s);x.lineTo(cx-18*s,cy+16*s);x.moveTo(cx+10*s,cy+34*s);x.lineTo(cx+18*s,cy+16*s);x.stroke();
    x.fillStyle='#B77C3A';x.lineWidth=2.4;x.beginPath();x.rect(cx-8*s,cy+34*s,16*s,10*s);x.fill();x.stroke();
    x.lineWidth=2.8;x.fillStyle=c1;x.beginPath();x.arc(cx,cy,24*s,0,TAU);x.fill();x.stroke();x.fillStyle=c2;x.beginPath();x.ellipse(cx,cy,11*s,24*s,0,0,TAU);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(cx+9*s,cy-10*s,5*s,8*s,.5,0,TAU);x.fill()};
  balloon(150,118,.8,'#E8564A','#FFE45C');balloon(372,150,.55,'#4C8DF6','#FFFFFF');
  x.strokeStyle='#3B3355';x.lineWidth=2.2;x.lineCap='round';for(const[bx,by]of[[300,92],[318,84],[330,100]]){x.beginPath();x.moveTo(bx-7,by-3);x.quadraticCurveTo(bx-3,by-7,bx,by);x.quadraticCurveTo(bx+3,by-7,bx+7,by-3);x.stroke()}}
function ktMtBake(x){const W=GM_W,H=150,q=W/6;
  const ridge=(vs,ps,base,col,lit,cap)=>{x.fillStyle=col;x.beginPath();x.moveTo(0,H);x.lineTo(0,base-vs[0]);const pk=[];for(let k=0;k<6;k++){const px=(k+.5)*q;x.lineTo(px,base-ps[k]);x.lineTo((k+1)*q,base-vs[(k+1)%6]);pk.push([px,base-ps[k],(k+1)*q,base-vs[(k+1)%6]])}x.lineTo(W,H);x.closePath();x.fill();
    x.fillStyle=lit;for(const[a,b,e,d]of pk){x.beginPath();x.moveTo(a,b);x.lineTo(e,d);x.lineTo(a,d);x.closePath();x.fill()}
    if(cap){x.fillStyle=ktArt().cap;for(let k=0;k<6;k++)if(ps[k]>=cap){const[a,b]=pk[k];x.beginPath();x.moveTo(a,b);x.lineTo(a-15,b+19);x.lineTo(a-6,b+14);x.lineTo(a,b+24);x.lineTo(a+7,b+14);x.lineTo(a+16,b+19);x.closePath();x.fill()}}};
  ridge([40,52,36,48,44,56],[92,70,104,76,98,66],H-6,ktArt().mt[0],'rgba(255,255,255,.3)',82);
  ridge([22,30,18,34,26,20],[56,74,48,66,52,70],H,ktArt().mt[1],'rgba(255,255,255,.22)',68);
  const g=x.createLinearGradient(0,H-70,0,H);const hz=ktArt().haze;g.addColorStop(0,`rgba(${hz},0)`);g.addColorStop(1,`rgba(${hz},.65)`);x.fillStyle=g;x.fillRect(0,H-70,W,70)}
function ktHillBake(x){const W=GM_W,H=96,hy=px=>H-40-18*(Math.sin(px/W*TAU*2+1)*.6+Math.sin(px/W*TAU*5+.4)*.4);
  x.beginPath();x.moveTo(0,H);for(let px=0;px<=W;px+=6)x.lineTo(px,hy(px));x.lineTo(W,H);x.closePath();
  const g=x.createLinearGradient(0,20,0,H);const[h0,h1]=ktArt().hill;g.addColorStop(0,h0);g.addColorStop(1,h1);x.fillStyle=g;x.fill();
  x.save();x.clip();x.strokeStyle='rgba(255,255,255,.13)';x.lineWidth=7;for(let px=-30;px<W+30;px+=26){x.beginPath();x.moveTo(px,30);x.lineTo(px-34,H);x.stroke()}x.restore();
  x.lineJoin='round';x.lineWidth=2;x.strokeStyle=INK;
  const fy=hy(120);x.fillStyle='#C8473A';x.beginPath();x.rect(108,fy-14,30,15);x.fill();x.stroke();x.fillStyle='#8A4B2A';x.beginPath();x.moveTo(104,fy-13);x.lineTo(123,fy-26);x.lineTo(142,fy-13);x.closePath();x.fill();x.stroke();
  const my=hy(340);x.fillStyle='#F3E3BC';x.beginPath();x.moveTo(334,my+1);x.lineTo(346,my+1);x.lineTo(343,my-26);x.lineTo(337,my-26);x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(340,my-26);x.lineTo(329,my-37);x.moveTo(340,my-26);x.lineTo(351,my-37);x.moveTo(340,my-26);x.lineTo(351,my-15);x.moveTo(340,my-26);x.lineTo(329,my-15);x.stroke()}
function ktTreeBake(x){const W=GM_W,H=52,[t0,t1]=ktArt().tree;x.fillStyle=t0;x.fillRect(0,32,W,H-32);
  for(let i=0;i<=27;i++){const cx=i*W/27,r=13+((i*7)%27%6),cy=34-(i%3)*3;x.fillStyle=t0;x.beginPath();x.arc(cx,cy,r,0,TAU);x.fill();x.fillStyle=t1;x.beginPath();x.arc(cx+r*.3,cy-r*.3,r*.55,0,TAU);x.fill()}}
function ktHazeBake(x){const g=x.createLinearGradient(0,0,0,120);const hz=ktArt().haze;g.addColorStop(0,`rgba(${hz},0)`);g.addColorStop(.15,`rgba(${hz},.72)`);g.addColorStop(1,`rgba(${hz},0)`);x.fillStyle=g;x.fillRect(0,0,GM_W,120)}
/* แผนที่สนาม: วงปิดที่โค้งซ้ายขวาตามทางจริง มุมขวาบน */
const KT_MY=130,KT_MR=66;
let ktMapPt=null;
function ktMapBuild(){const xs=ktNode.map(n=>n.x),zs=ktNode.map(n=>n.z),cx=(Math.min(...xs)+Math.max(...xs))/2,cz=(Math.min(...zs)+Math.max(...zs))/2,far=Math.max(...ktNode.map(n=>Math.hypot(n.x-cx,n.z-cz)));
  ktMapPt=ktNode.map(n=>[(n.x-cx)/far*(KT_MR-8),-(n.z-cz)/far*(KT_MR-8)])}
function ktMapBake(c){const m=KT_MR+6,N=ktMapPt.length;c.lineJoin=c.lineCap='round';
  c.fillStyle='rgba(20,10,40,.32)';c.beginPath();c.arc(m+2,m+4,KT_MR,0,TAU);c.fill();
  c.fillStyle=KT_MAPS[ktMapId].disc;c.beginPath();c.arc(m,m,KT_MR,0,TAU);c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();
  const path=(a,b)=>{c.beginPath();for(let i=a;i<=b;i+=4){const p=ktMapPt[i%N];i===a?c.moveTo(m+p[0],m+p[1]):c.lineTo(m+p[0],m+p[1])}};
  /* สีข้างทางบอกโซน: ทุ่งหญ้า ทานตะวัน สวนดอกไม้ */
  c.lineWidth=13;c.lineCap='butt';KT_MAPS[ktMapId].mini.forEach((col,z)=>{const a=ktSegs.findIndex(s=>s.zn===z),n=ktSegs.filter(s=>s.zn===z).length;if(a<0)return;c.strokeStyle=col;path(a,a+n);c.stroke()});
  c.lineCap='round';path(0,N);c.closePath();c.lineWidth=8;c.strokeStyle=INK;c.stroke();c.lineWidth=4.5;c.strokeStyle='#8C89A6';c.stroke();
  const p=ktMapPt[0],q=ktMapPt[6];c.save();c.translate(m+p[0],m+p[1]);c.rotate(Math.atan2(q[1]-p[1],q[0]-p[0]));
  c.fillStyle=INK;c.fillRect(-5,-9,10,18);c.fillStyle='#fff';for(let i=0;i<4;i++)c.fillRect(i%2?0:-4,-8+i*4,4,4);c.restore()}
function ktMapDraw(c){if(!ktMapPt)ktMapBuild();const m=KT_MR+6,N=ktMapPt.length;
  const KT_MX=ktVW-KT_MR-10;c.drawImage(gmCache('ktMap'+ktMapId,m*2,m*2,ktMapBake),KT_MX-m,KT_MY-m,m*2,m*2);
  const dot=(d,col,r,ring)=>{const p=ktMapPt[Math.floor(ktZ(d)/KT_SEG)%N],X=KT_MX+p[0],Y=KT_MY+p[1];c.fillStyle=col;c.beginPath();c.arc(X,Y,r,0,TAU);c.fill();c.lineWidth=2;c.strokeStyle=ring;c.stroke()};
  for(const r of ktRv)dot(r.d,KT_COL[r.col][0],r.human?5.5:4.5,r.human?'#fff':INK);
  /* ตัวเรา: ลูกศรชี้ทิศที่รถหันจริง */
  const zz=ktZ(ktD),p=ktMapPt[Math.floor(zz/KT_SEG)%N],h=ktAt(zz).h+ktYaw;c.save();c.translate(KT_MX+p[0],KT_MY+p[1]);c.rotate(Math.atan2(-Math.cos(h),Math.sin(h)));
  c.beginPath();c.moveTo(11,0);c.lineTo(-7,-7.5);c.lineTo(-3,0);c.lineTo(-7,7.5);c.closePath();c.lineJoin='round';c.lineWidth=4;c.strokeStyle='#fff';c.stroke();c.fillStyle=KT_COL[ktMe][0];c.fill();c.lineWidth=1.5;c.strokeStyle=INK;c.stroke();c.restore()}
function ktRaysBake(x){x.fillStyle='rgba(255,250,210,.07)';for(let i=0;i<5;i++){const a1=(104+i*15)*Math.PI/180,a2=a1+.1;x.beginPath();x.moveTo(372,92);x.lineTo(372+Math.cos(a1)*900,92+Math.sin(a1)*900);x.lineTo(372+Math.cos(a2)*900,92+Math.sin(a2)*900);x.closePath();x.fill()}}
function ktPoly(c,col,a,b,d,e,f,g,h,i){c.fillStyle=col;c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.lineTo(f,g);c.lineTo(h,i);c.closePath();c.fill()}
function ktImg(c,im,dx,dy,dw,dh,clip){if(dw<2||dx>ktVW||dx+dw<0)return;if(dy+dh>clip){const v=clip-dy;if(v<=1)return;c.drawImage(im,0,0,im.width,im.height*v/dh,dx,dy,dw,v)}else c.drawImage(im,dx,dy,dw,dh)}
function ktWings(c,cx,py,dw,dh){const fp=Math.sin(ktT*34)*.3,ww=dw*.95;for(const sd of[-1,1]){c.save();c.translate(cx+sd*dw*.3,py-dh*.62);c.rotate(sd*(-.28+fp));c.fillStyle='rgba(255,255,255,.88)';c.strokeStyle=INK;c.lineWidth=3.5;c.beginPath();c.ellipse(sd*ww*.34,0,ww*.36,ww*.15,0,0,TAU);c.fill();c.stroke();c.strokeStyle='#9CC9F0';c.lineWidth=2.5;c.beginPath();for(const vy of[-.07,0,.07]){c.moveTo(sd*ww*.05,0);c.quadraticCurveTo(sd*ww*.3,ww*vy*.6,sd*ww*.58,ww*vy)}c.stroke();c.restore()}}
function ktBubble(c,cx,cy,r0){const R=r0*(1+.03*Math.sin(ktT*9));c.save();c.lineJoin='round';c.beginPath();for(let i=0;i<6;i++){const a=-Math.PI/2+i*Math.PI/3;c[i?'lineTo':'moveTo'](cx+Math.cos(a)*R,cy+Math.sin(a)*R*.86)}c.closePath();c.fillStyle='rgba(255,214,70,.32)';c.fill();c.lineWidth=7;c.strokeStyle='rgba(255,196,30,.95)';c.stroke();c.lineWidth=2;c.strokeStyle='rgba(255,252,225,.95)';c.stroke();c.restore()}
/* วาดสนามแบบสามมิติจริง: กล้องตามหลังรถและหันตามแนวถนน ทุกมุมของถนนคำนวณจากตำแหน่งในผัง โค้งบนจอจึงตรงกับมินิแมพ */
let ktV={hw:240,hy:KT_HY,fx:201.6,fy:285.6,camY:KT_CH};
/* จุดเป็น [ซ้ายขวา, ความสูง, ระยะลึก] เทียบกับกล้อง ส่วนที่อยู่หลังกล้องตัดทิ้งก่อนฉายลงจอ */
function ktFace(c,col,P){const V=ktV,Q=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],ia=a[2]>=KT_NR,ib=b[2]>=KT_NR;if(ia)Q.push(a);if(ia!==ib){const t=(KT_NR-a[2])/(b[2]-a[2]);Q.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,KT_NR])}}
  if(Q.length<3)return;c.beginPath();for(let i=0;i<Q.length;i++){const p=Q[i],X=V.hw+V.fx*p[0]/p[2],Y=V.hy+V.fy*(V.camY-p[1])/p[2];i?c.lineTo(X,Y):c.moveTo(X,Y)}c.closePath();c.fillStyle=col;c.fill()}
/* แถบบนพื้นระหว่างปลายช่วง A กับ B ตั้งแต่ระยะข้างถนน o1 ถึง o2 (ยืดปลายไกลนิดเดียวกันเห็นรอยต่อ) */
function ktBand(c,col,A,B,o1,o2,t0=0,t1=1.05){const at=(t,o)=>[A[0]+(B[0]-A[0])*t+(A[2]+(B[2]-A[2])*t)*o,A[4]+(B[4]-A[4])*t,A[1]+(B[1]-A[1])*t+(A[3]+(B[3]-A[3])*t)*o];
  ktFace(c,col,[at(t0,o1),at(t0,o2),at(t1,o2),at(t1,o1)])}
function ktDraw(c){ktFrame++;const W=ktVW,H=ktVH,HY=ktHY,L=ktL,SEG=KT_SEG,N=ktSegs.length,hw=W/2,RW=KT_RW,fx=ktFX,fy=(ktKY-HY)*KT_PZ/KT_CH;
  const pz=ktZ(ktD),pi=Math.floor(pz/SEG),ps=ktSegs[pi],me=ktAt(pz),head=me.h+ktYaw,sh=Math.sin(head),ch=Math.cos(head),
    camX=me.x+Math.cos(me.h)*ktX*RW-sh*KT_PZ,camZ=me.z-Math.sin(me.h)*ktX*RW-ch*KT_PZ,camY=KT_CH+me.y;
  ktV={hw,hy:HY,fx,fy,camY};
  /* ฟ้าและฉากไกลเลื่อนตามทิศที่กล้องหัน */
  {const sky=gmCache('ktSky'+ktMapId,GM_W,KT_HY+40,ktSkyBake);if(ktVS>0){c.fillStyle=ktArt().sky[0];c.fillRect(0,0,W,ktVS+1)}if(W>GM_W)c.drawImage(sky,0,0,1,sky.height,0,ktVS,W-GM_W+1,KT_HY+40);c.drawImage(sky,W-GM_W,ktVS,GM_W,KT_HY+40)}
  c.fillStyle=ps.g0;c.fillRect(0,HY+10,W,H-HY);
  const turn=head/TAU,lay=(key,fn,off,y,h)=>{const im=gmCache(key+ktMapId,GM_W,h,fn),o=((off%GM_W)+GM_W)%GM_W;for(let x=-o;x<W;x+=GM_W)c.drawImage(im,x,y,GM_W+1,h)};
  lay('ktCl',ktCloudBake,turn*GM_W*2+ktT*7,ktVS,200);lay('ktMt',ktMtBake,turn*GM_W*3,HY+34-150,150);lay('ktHl',ktHillBake,turn*GM_W*3,HY+34-96,96);lay('ktTr',ktTreeBake,turn*GM_W*4,HY+34-52,52);
  /* ปลายช่วงถนนแต่ละจุด: [ข้าง, ลึก, ทิศขวาของถนน (ข้าง, ลึก), สูง] เทียบกับกล้อง */
  const end=(i,y)=>{const n=ktNode[i%N],dx=n.x-camX,dz=n.z-camZ;return[dx*ch-dz*sh,dx*sh+dz*ch,Math.cos(n.h-head),-Math.sin(n.h-head),y]};
  const list=[],side=hw/fx;
  for(let n=-5;n<KT_DD;n++){const i=(pi+n+N)%N,s=ktSegs[i],A=end(i,s.y1),B=end(i+1,s.y2);s.vis=0;
    if((A[1]<KT_NR&&B[1]<KT_NR)||Math.min(A[0],B[0])-2600>Math.max(A[1],B[1],0)*side||Math.max(A[0],B[0])+2600<-Math.max(A[1],B[1],0)*side)continue;
    s.vis=ktFrame;list.push({s,n,A,B,z:(A[1]+B[1])/2})}
  list.sort((a,b)=>b.z-a.z);
  /* หญ้าข้างทางทั้งหมดก่อน แล้วจึงถนน หญ้าของช่วงใกล้จะได้ไม่ทับถนนที่วกกลับมา */
  for(const{s,A,B}of list)ktBand(c,(s.i>>1)&1?s.g1:s.g0,A,B,-2.3*RW,2.3*RW);
  for(const{s,n,A,B}of list){const band=(s.i>>1)&1,rum=band?'#FFC21E':'#FFF3D6';
    ktBand(c,rum,A,B,-1.14*RW,-RW+4);ktBand(c,rum,A,B,RW-4,1.14*RW);ktBand(c,band?'#7D7A96':'#8A87A3',A,B,-RW,RW);
    if(s.i<2){ktBand(c,'#FFFFFF',A,B,-RW,RW);for(let q=0;q<12;q++)if((q+s.i)&1)ktBand(c,INK,A,B,(-1+q/6)*RW,(-1+(q+1)/6)*RW,0,1)}
    if(n<48){ktBand(c,'rgba(255,255,255,.85)',A,B,-.95*RW,-.89*RW,0,1.01);ktBand(c,'rgba(255,255,255,.85)',A,B,.89*RW,.95*RW,0,1.01);
      if(!band&&s.i>1){ktBand(c,'rgba(255,255,255,.85)',A,B,-.352*RW,-.316*RW,0,1.01);ktBand(c,'rgba(255,255,255,.85)',A,B,.316*RW,.352*RW,0,1.01)}}
    if(s.pad!==null){const m=s.pad*RW;ktBand(c,'#FFD23F',A,B,m-.3*RW,m+.3*RW,0,1.02);for(const t of[.12,.52])ktBand(c,'#E8941A',A,B,m-.3*RW,m+.3*RW,t,t+.26)}}
  /* สิ่งของ ต้นไม้ และรถคันอื่น เรียงไกลไปใกล้ */
  const items=[],add=(e,pc,off,kind,o,extra)=>{const{A,B}=e,z=A[1]+(B[1]-A[1])*pc+(A[3]+(B[3]-A[3])*pc)*off*RW;if(z<KT_NR+90)return;
    const x=A[0]+(B[0]-A[0])*pc+(A[2]+(B[2]-A[2])*pc)*off*RW,y=A[4]+(B[4]-A[4])*pc,k=fx/z,X=hw+x*k,Y=HY+(camY-y)*fy/z;if(X<-700||X>W+700)return;items.push({z,X,Y,k,kind,o,extra,a:Math.min(1,(KT_DD-e.n)/16)})};
  const bySeg={};for(const e of list){bySeg[e.s.i]=e;for(const o of e.s.sc)add(e,0,o.off,'sc',o,e.s.i);for(const o of e.s.pk)if(!o.t)add(e,(o.z%SEG)/SEG,o.x,'pk',o)}
  for(const r of ktRv){const e=bySeg[r.zi];if(e)add(e,r.zp,r.x,'rv',r)}
  for(const q of ktShots){const e=bySeg[q.zi];if(e)add(e,q.zp,q.x,'shot',q)}
  if(bySeg[1])items.push({z:bySeg[1].A[1],kind:'gate',o:bySeg[1],a:1});
  items.sort((a,b)=>b.z-a.z);
  for(const it of items){const{X,Y,k,o}=it;c.globalAlpha=it.a;
    if(it.kind==='sc'){const m=KT_SP[o.k],dw=m.w*o.f*k;if(dw<3)continue;const dh=dw*m.a;if(X-dw/2>W||X+dw/2<0)continue;
      ktImg(c,ktSpr(o.k),X-dw/2,Y-dh,dw,dh,H*3);
      if(o.k==='windmill'){const bsz=dw*1.05;c.save();c.translate(X,Y-dh+dh*.271);c.rotate(ktT*.8+it.extra);c.drawImage(ktSpr('blade'),-bsz/2,-bsz/2,bsz,bsz);c.restore()}}
    else if(it.kind==='pk'){
      if(o.k==='honey'){const dw=260*k;if(dw<3)continue;const lift=dw*(.32+.08*Math.sin(ktT*4+o.ph));gmShadow(c,X-dw*.1,Y,dw*.7,dw*.2,.3);ktImg(c,gmSp.honey,X-dw/2,Y-lift-dw/2,dw,dw,H*3)}
      else if(o.k==='box'){const dw=380*k;if(dw<3)continue;const lift=dw*(.2+.06*Math.sin(ktT*3+o.ph)),sw=dw*(.72+.28*Math.abs(Math.cos(ktT*2.2+o.ph)));gmShadow(c,X-dw*.1,Y,dw*.8,dw*.22,.32);ktImg(c,ktSpr('box'),X-sw/2,Y-lift-dw,sw,dw,H*3)}
      else{const dw=440*k;if(dw<3)continue;gmShadow(c,X-dw*.1,Y,dw*.9,dw*.24,.42);c.save();c.translate(X,Y);c.rotate(Math.sin(ktT*5+o.ph)*.06);c.drawImage(gmSp.snail,-dw/2,-dw*.92,dw,dw);c.restore()}}
    else if(it.kind==='rv'){const r=o,dw=KT_CW*k;if(dw<4)continue;const dh=dw*.875,road=ktNode[r.zi%N].h-head;
      // heading as seen from here: the road's direction, less the angle we look at them from, plus their own steering or spin
      const hd=Math.atan2(Math.sin(road),Math.cos(road))-Math.atan((X-hw)/fx)+Math.max(-.35,Math.min(.35,(r.tx-r.x)*.7))+(r.spin>0?(1-r.spin/.9)*TAU*1.5:0);
      gmShadow(c,X-dw*.1,Y-dw*.06,dw*1.2,dw*.36,.45);
      const up=r.fly>0?dh*.5*Math.max(0,Math.min(1,r.fly*3,(3-r.fly)*4)):0;if(r.fly>0)ktWings(c,X,Y-up,dw,dh);
      ktCar(c,r.col,hd,X,Y-up,dw,(r.tx-r.x)*.05,ktWheelTurn(r,r.sp));
      if(r.boost>0)ktFlames(c,X,Y-up,dw,hd,dw*.28*(1+.25*Math.sin(ktT*50)));
      if(r.wet>0){const cw=dw*.62;c.drawImage(gmSp.kt_storm,X-cw/2,Y-dh-cw*.8,cw,cw)}
      if(r.shield>0)ktBubble(c,X,Y-dh*.5,dw*.64);
      if(r.human&&dw>22){c.font='600 '+Math.round(Math.max(13,Math.min(20,dw*.16)))+'px Mitr,sans-serif';c.textAlign='center';c.lineJoin='round';c.lineWidth=5;c.strokeStyle=INK;c.fillStyle=KT_COL[r.col][2];const ny=Y-dh-(r.fly>0?dh*.5:6);c.strokeText(KT_NM[r.col],X,ny);c.fillText(KT_NM[r.col],X,ny)}}
    else if(it.kind==='shot'){const dw=300*k;if(dw<3)continue;gmShadow(c,X-dw*.1,Y,dw*.8,dw*.2,.35);c.drawImage(gmSp.kt_shot,X-dw/2,Y-dw*1.15,dw,dw)}
    else{/* ซุ้มเส้นชัย: เสาสองข้างถนน ป้ายพาดระหว่างเสา */
      const A=o.A,post=sd=>{const z=A[1]+A[3]*sd*1.2*RW,x=A[0]+A[2]*sd*1.2*RW;if(z<KT_NR+90)return null;return{X:hw+fx*x/z,Y:HY+fy*(camY-A[4])/z,w:RW*fx/z}},l=post(-1),r=post(1);if(!l||!r||l.w<8)continue;
      c.lineJoin='round';c.strokeStyle=INK;const top=p=>p.Y-p.w*1.15;
      for(const p of[l,r]){const pw=Math.max(3,p.w*.1);c.lineWidth=Math.max(1.5,p.w*.03);c.fillStyle='#B77C3A';c.beginPath();c.rect(p.X-pw/2,top(p),pw,p.w*1.15);c.fill();c.stroke()}
      const bl=l.w*.3,br=r.w*.3;c.lineWidth=Math.max(1.5,(l.w+r.w)*.015);c.fillStyle='#FFC21E';c.beginPath();c.moveTo(l.X,top(l)-bl*.4);c.lineTo(r.X,top(r)-br*.4);c.lineTo(r.X,top(r)+br*.6);c.lineTo(l.X,top(l)+bl*.6);c.closePath();c.fill();c.stroke();
      const bh=(bl+br)/2;if(bh>16){c.save();c.translate((l.X+r.X)/2,(top(l)+top(r))/2+bh*.1);c.rotate(Math.atan2(top(r)-top(l),r.X-l.X));c.font='700 '+Math.round(bh*.5)+'px Mitr,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=INK;c.fillText('HONEY KART',0,0);c.restore()}}}
  c.globalAlpha=1;
  c.drawImage(gmCache('ktHaze'+ktMapId,GM_W,120,ktHazeBake),0,HY-6,W,120);
  /* the player's kart */
  {const dw=KT_CW*fx/KT_PZ,dh=dw*.875,off=Math.abs(ktX)>1.02,bob=Math.sin(ktT*40)*1.3*(ktSp/KT_MAX)+(off?Math.sin(ktT*75)*2.4:0),ky=ktKY+bob;
    const lift=ktFly>0?84*Math.max(0,Math.min(1,ktFly*3,(3-ktFly)*4)):ktHop>0?Math.sin(ktHop/.22*Math.PI)*14:0,py=ky-lift,cx=hw+ktSv*6+ktDrD*16;
    const hd=ktSv*.3+ktDrD*.36+(ktSpin>0?(1-ktSpin/.9)*TAU*2:0);
    gmShadow(c,cx-14,ky-dw*.07,dw*(1.22-lift/260),dw*.38*(1-lift/220),.5);
    if(ktFly>0)ktWings(c,cx,py,dw,dh);
    if(!(ktInv>0&&ktSpin<=0&&Math.floor(ktInv*14)%2)){ktCar(c,ktMe,hd,cx,py,dw,ktSv*.03+ktDrD*.05,ktWheelTurn(ktMyWheel,ktSp))}
    /* ประกายที่ล้อหลังตอนดริฟต์ */
    if(ktDrD&&ktDrT>.3&&ktHop<=0){const col=ktDrT>=1.7?'#FF8A1F':ktDrT>=.9?'#FFE45C':'#7FD4FF',n=ktDrT>=.9?6:4;c.lineCap='round';
      for(const w of[-1,1]){const[wx,wy]=ktPt3(w*.8,-.5,.75,hd),x0=cx+wx*dw*KT_CAR_U,y0=ky+wy*dw*KT_CAR_U;for(let i=0;i<n;i++){const a=(i*.7+ktT*23+w)%2.2,len=10+((i*13+ktT*170)%22),ux=-ktDrD*(.5+a*.45),uy=-.55+a*.25;c.strokeStyle=i&1?'#FFFFFF':col;c.lineWidth=3.5;c.beginPath();c.moveTo(x0+ux*6,y0+uy*6);c.lineTo(x0+ux*(6+len),y0+uy*(6+len));c.stroke()}}}
    if(ktBoost>0||ktFly>0)ktFlames(c,cx,py,dw,hd,dw*.3*(1+.25*Math.sin(ktT*60)));
    if(ktShield>0&&(ktShield>1.5||Math.floor(ktShield*8)%2))ktBubble(c,cx,py-dh*.5,dw*.64);
    if(ktWet>0){const cw=dw*.62;c.drawImage(gmSp.kt_storm,cx-cw/2,py-dh-cw*.8,cw,cw)}}
  if((ktBoost>0||ktFly>0)&&S==='gmPlay'){c.strokeStyle='rgba(255,255,255,.38)';c.lineWidth=2;c.beginPath();for(let i=0;i<12;i++){const a=i*.5236+Math.sin(ktT*30+i*3)*.08,r0=170+((i*37+ktT*900)%160);c.moveTo(hw+Math.cos(a)*r0*1.2,330+ktVS+Math.sin(a)*r0*.9);c.lineTo(hw+Math.cos(a)*(r0+70)*1.2,330+ktVS+Math.sin(a)*(r0+70)*.9)}c.stroke()}
  c.fillStyle='rgba(255,246,190,.7)';for(let i=0;i<14;i++){const X=((i*83+ktT*(9+i*2.7))%(W+40))-20,Y=170+ktVS+((i*59)%400)+Math.sin(ktT*.8+i)*14;c.beginPath();c.arc(X,Y,1.3+(i%3)*.6,0,TAU);c.fill()}
  const[pzn,pcol]=KT_MAPS[ktMapId].petal;if(ps.zn===pzn){c.fillStyle=pcol;for(let i=0;i<16;i++){const X=((i*47+ktT*(22+(i%4)*8)+Math.sin(ktT+i)*20)%(W+60))-30,Y=((i*71+ktT*(48+(i%3)*14))%(H+40))-20;c.save();c.translate(X,Y);c.rotate(ktT*2+i);c.beginPath();c.ellipse(0,0,4,2.3,0,0,TAU);c.fill();c.restore()}}
  c.drawImage(gmCache('ktRays',W,H,x=>{x.translate(W-GM_W,0);ktRaysBake(x)}),0,0,W,H);
  if(ktRain>0){const a=Math.min(1,ktRain*2);c.fillStyle='rgba(45,70,130,'+.24*a+')';c.fillRect(0,0,W,H);c.strokeStyle='rgba(205,230,255,'+.7*a+')';c.lineWidth=2;c.beginPath();for(let i=0;i<46;i++){const X=(i*97+ktT*60)%(W+40)-20,Y=(i*137+ktT*900)%(H+40)-20;c.moveTo(X,Y);c.lineTo(X-5,Y+18)}c.stroke()}
  /* HUD: track map, item slot, messages */
  c.textAlign='center';c.lineJoin='round';
  ktMapDraw(c);
  if(ktFull){if(S==='gmPlay')ktPadDraw(c)}
  else{const bx=14,by=60;ktRR(c,bx+2,by+4,72,68,14);c.fillStyle='rgba(20,10,40,.32)';c.fill();ktRR(c,bx,by,72,68,14);c.fillStyle=ktItem?'#FFF4D6':'rgba(255,244,214,.55)';c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();
    if(ktItem){const p=1+.08*Math.sin(ktT*8),sz=46*p;c.drawImage(gmSp[ktIcoKey(ktItem)],bx+36-sz/2,by+34-sz/2,sz,sz)}
    else{c.font='600 26px Mitr,sans-serif';c.fillStyle='rgba(26,16,51,.3)';c.fillText('ไอเทม',bx+36,by+42)}}
  c.font='500 17px Mitr,sans-serif';c.lineWidth=5;c.strokeStyle='#FFF4D6';c.fillStyle=INK;
  if(S==='gmPlay'&&!ktFull&&ktCd<=0&&!ktItem&&ktPlayedHint()){const tip=t=>{c.strokeText(t,hw,H-24);c.fillText(t,hw,H-24)};tip('← → เลี้ยว  ·  กด Shift ค้างเพื่อดริฟต์')}
  if(S==='gmPlay'&&!ktFull&&ktItem&&ktCd<=0&&!ktFin){const bw=172,by=H-50,p=1+.04*Math.sin(ktT*9);c.save();c.translate(hw,by+19);c.scale(p,p);ktRR(c,-bw/2,-19,bw,38,16);c.fillStyle='#FFD23F';c.fill();c.lineWidth=4;c.strokeStyle=INK;c.stroke();c.font='600 20px Mitr,sans-serif';c.fillStyle=INK;c.fillText(KT_IT[ktItem].b,0,7);c.restore()}
  if(S==='gmPlay'&&ktCd>0){const n=Math.ceil(ktCd),p=1+(ktCd%1)*.35;c.save();c.translate(hw,300+ktVS*.5);c.scale(p,p);c.font='700 120px Mitr,sans-serif';c.lineWidth=14;c.strokeStyle=INK;c.strokeText(n,0,40);c.fillStyle=n===1?'#8CFF70':'#FFE45C';c.fillText(n,0,40);c.restore()}
  if(ktMsg){const a=Math.min(1,ktMsg.t*3,(ktMsg.max-ktMsg.t)*8+.2),p=1+Math.max(0,(ktMsg.max-ktMsg.t)<.15?.25-(ktMsg.max-ktMsg.t):0);c.save();c.globalAlpha=a;c.translate(hw,(ktMsg.max>2?250:200)+ktVS*.5);c.scale(p,p);c.font='700 40px Mitr,sans-serif';c.lineWidth=9;c.strokeStyle=INK;c.strokeText(ktMsg.tx,0,0);c.fillStyle=ktMsg.col;c.fillText(ktMsg.tx,0,0);c.restore();c.globalAlpha=1}
  if(ktPaused&&S==='gmPlay'){c.save();c.fillStyle='rgba(20,10,40,.6)';c.fillRect(0,0,W,H);c.textAlign='center';c.fillStyle='#FFF4D6';c.font='700 46px Mitr,sans-serif';c.fillText('หยุดชั่วคราว',hw,H/2-10);c.font='500 22px Mitr,sans-serif';c.fillText(ktTouch()?'แตะเพื่อเล่นต่อ':'กด P หรือคลิกเพื่อเล่นต่อ',hw,H/2+32);c.restore()}
}
const ktPlayedHint=()=>gmPlayed<9;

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
  if(gmCur==='catch')gmDrawCatch(c);else if(gmCur==='shoot')shDraw(c);else if(gmCur==='smash')smDraw(c);else if(gmCur==='run')rnDraw(c);else if(gmCur==='fly')hfDraw(c);else if(gmCur==='kart')ktDraw(c);else mtDraw(c);
  const vh=gmCur==='kart'?ktVH:GM_H,vw=gmCur==='kart'?ktVW:GM_W;c.drawImage(gmCache('vig',GM_W,GM_H,gmVigBake),0,0,vw,vh);
  for(let i=gmParts.length-1;i>=0;i--){const p=gmParts[i];p.life+=dt;if(p.life>=p.max){gmParts.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=360*dt;c.globalAlpha=1-p.life/p.max;c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.r,0,TAU);c.fill()}
  c.globalAlpha=1;
  for(let i=gmFloats.length-1;i>=0;i--){const f=gmFloats[i];f.t+=dt;if(f.t>.9){gmFloats.splice(i,1);continue}c.globalAlpha=1-f.t/.9;c.font='600 28px Mitr,sans-serif';c.textAlign='center';c.lineWidth=6;c.strokeStyle=INK;c.lineJoin='round';c.strokeText(f.tx,f.x,f.y-f.t*50);c.fillStyle=f.col||'#FFE45C';c.fillText(f.tx,f.x,f.y-f.t*50)}
  c.globalAlpha=1;c.setTransform(k,0,0,k,0,0);
  if(gmFlash>0){gmFlash=Math.max(0,gmFlash-dt*2.4);c.fillStyle=`rgba(232,54,74,${gmFlash*.3})`;c.fillRect(0,0,vw,vh)}
  if(gmCur==='catch'){for(let i=0;i<3;i++)gmHeart(c,28+i*34,28,1,i<gmLives);gmPill(c,'คะแนน '+gmScore,GM_W-12,'r')}
  else if(gmCur==='shoot'){gmPill(c,'ยิง '+shShots,12,'l');gmPill(c,'คะแนน '+shScore,GM_W-12,'r')}
  else if(gmCur==='smash'){gmPill(c,'กำจัด '+(smKill.snail+smKill.grasshopper+smKill.fish),12,'l');gmPill(c,'คะแนน '+smScore,GM_W-12,'r')}
  else if(gmCur==='run'){for(let i=0;i<3;i++)gmHeart(c,28+i*34,28,1,i<rnLives);gmPill(c,'คะแนน '+rnScore,GM_W-12,'r')}
  else if(gmCur==='fly'){for(let i=0;i<3;i++)gmHeart(c,28+i*34,28,1,i<hfLives);gmPill(c,'คะแนน '+hfScore,GM_W-12,'r')}
  else if(gmCur==='kart'){gmPill(c,'รอบ '+ktLap+'/'+KT_LAPS,12,'l');gmPill(c,'อันดับ '+(ktFin?ktRank:ktRankNow())+'/'+(ktRv.length+1),ktVW-12,'r')}
  else{gmPill(c,'จับคู่ '+mtMatches,12,'l');gmPill(c,'คะแนน '+mtScore,GM_W-12,'r')}
  gmPill(c,'เหลือ '+gmTime(gmLeft),vw/2+(gmCur==='catch'||gmCur==='run'||gmCur==='fly'||gmCur==='kart'?-4:gmCur==='shoot'?6:10),'c',S==='gmPlay'&&gmLeft<=10&&Math.floor(gmLeft*2)%2===0)}
function gmFit(){if(!gmEl)return;gmEl.style.display='flex';ktFull=ktWantFull();gmEl.classList.toggle('ktfull',ktFull);ktVW=GM_W;ktVH=GM_H;ktHY=KT_HY;ktKY=KT_KY;ktFX=KT_CD*GM_W/2;ktVS=0;
  const tw=$('#titleWrap').getBoundingClientRect(),top=Math.max(96,Math.round(tw.bottom)+4);gmEl.style.top=top+'px';if(gmView==='lobby')return;
  if(ktFull){if(cssW>cssH){ktVH=520;ktVW=Math.round(Math.max(640,Math.min(1200,520*cssW/cssH)));ktHY=170;ktKY=430;ktFX=260}
    else{ktVH=Math.round(Math.max(GM_H,Math.min(1100,GM_W*cssH/cssW)));const d=Math.round((ktVH-GM_H)*.6);ktHY+=d;ktKY+=d}ktVS=ktHY-KT_HY}
  const ph=$('#gpick').offsetHeight+8,sc=ktFull?Math.min(cssW/ktVW,cssH/ktVH):Math.max(.3,Math.min((cssW-24)/GM_W,(cssH-top-ph-26)/GM_H)),w=Math.round(ktVW*sc),h=Math.round(ktVH*sc),d=Math.min(devicePixelRatio||1,1.5);
  gmCv.style.width=w+'px';gmCv.style.height=h+'px';gmCv.width=Math.round(w*d);gmCv.height=Math.round(h*d);gmK=gmCv.width/ktVW;gmGen++;gmBgDirty=true;$('#ktx').style.top=Math.round(90*sc)+'px';$('#ktx').style.left=Math.round(110*sc)+'px'}
function gmInit(){if(gmEl)return;gmEl=document.createElement('div');gmEl.id='gm';
  gmEl.innerHTML='<div id="globby"></div><div class="seg" id="gpick"><button data-g="lobby">‹ เลือกเกมอื่น</button></div><div id="gbox"><canvas id="gcv"></canvas><button id="ktx" aria-label="ออกจากเกม">✕</button><div id="gover"></div></div>';$('#app').appendChild(gmEl);gmCv=$('#gcv');gmG=gmCv.getContext('2d');
  $('#ktx').addEventListener('click',e=>{e.stopPropagation();SFX.pop();gmLobby()});$('#ktx').addEventListener('pointerdown',e=>e.stopPropagation());
  $('#gpick').addEventListener('click',e=>{if(!e.target.closest('button'))return;e.stopPropagation();SFX.init();SFX.pop();gmLobby()});
  $('#globby').addEventListener('submit',e=>{e.preventDefault();SFX.init();const v=$('#gpassIn').value.trim();if(!/^\d{4,8}$/.test(v))return gmPassShow('รหัสเป็นตัวเลข 4-8 หลัก');gmPassShow('กำลังตรวจรหัส…');gmPassCheck({code:v})});
  $('#globby').addEventListener('click',e=>{const b=e.target.closest('.gcard');if(!b||b.classList.contains('ld'))return;e.stopPropagation();SFX.init();SFX.pop();b.classList.add('ld');b.querySelector('small').textContent='กำลังเตรียมเกม…';setTimeout(()=>gmOpen(b.dataset.g),60)});
  const px=e=>{const r=gmCv.getBoundingClientRect();return(e.clientX-r.left)/r.width*GM_W};
  gmCv.addEventListener('pointerdown',e=>{e.stopPropagation();SFX.init();
    if(gmCur==='kart'){if(e.isPrimary&&e.pointerType!=='mouse')ktPtrDrop();if(S==='gmPlay')ktPtrDown(e);try{gmCv.setPointerCapture(e.pointerId)}catch(_){}return}
    if(gmCur==='shoot'){if(S==='gmPlay'){shAim(e);shFire()}return}
    if(gmCur==='smash'){if(S==='gmPlay'){const r=gmCv.getBoundingClientRect();smTap((e.clientX-r.left)/r.width*GM_W,(e.clientY-r.top)/r.height*GM_H)}return}
    if(gmCur==='fly'){hfFlap();return}
    if(gmCur==='run'){if(S==='gmPlay'){rnDn={x:e.clientX,y:e.clientY,done:false};try{gmCv.setPointerCapture(e.pointerId)}catch(_){}}return}
    if(gmCur==='match'){mtPress(e);try{gmCv.setPointerCapture(e.pointerId)}catch(_){}return}
    gmF.tx=px(e);gmF.ptr=true;try{gmCv.setPointerCapture(e.pointerId)}catch(_){}});
  gmCv.addEventListener('pointerup',e=>{if(gmCur==='kart'&&S==='gmPlay')ktFsAsk();ktPtrUp(e);mtDown=null;if(rnDn){if(!rnDn.done&&S==='gmPlay'){const r=gmCv.getBoundingClientRect();rnMove(e.clientX-r.left<r.width/2?-1:1)}rnDn=null}});gmCv.addEventListener('pointercancel',e=>{ktPtrUp(e);mtDown=null;rnDn=null});
  gmCv.addEventListener('pointermove',e=>{if(gmCur==='kart'){if(S==='gmPlay')ktPtrMove(e);return}if(gmCur==='run'){if(rnDn&&!rnDn.done&&S==='gmPlay'){const dx=e.clientX-rnDn.x,dy=e.clientY-rnDn.y;if(dy<-28&&-dy>Math.abs(dx)){rnJump();rnDn.done=true}else if(Math.abs(dx)>28){rnMove(dx>0?1:-1);rnDn.done=true}}return}if(gmCur==='match'){mtDrag(e);return}if(e.pointerType!=='mouse'&&!e.buttons)return;
    if(gmCur==='shoot'){if(S==='gmPlay')shAim(e)}else if(gmCur==='catch'){gmF.tx=px(e);gmF.ptr=true}});
  $('#gover').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();SFX.init();SFX.pop();const a=b.dataset.a;if(gmCur==='kart'&&(a==='go'||a==='nstart'))ktFsAsk();if(a==='back')gmLobby();else if(a==='go')gmBegin();else ktNetClick(a)});
  gmCv.addEventListener('lostpointercapture',ktPtrUp);
  const lift=e=>{if(!e.touches.length)ktPtrDrop()};addEventListener('touchend',lift,{capture:true,passive:true});addEventListener('touchcancel',lift,{capture:true,passive:true});
  const letGo=()=>{ktPtrDrop();for(const k in gmKeys)gmKeys[k]=false};addEventListener('blur',letGo);addEventListener('pagehide',letGo);document.addEventListener('visibilitychange',()=>{if(document.hidden)letGo()});
  addEventListener('keydown',e=>{if(!e.shiftKey)gmKeys.Shift=false},true);
  addEventListener('keyup',e=>{gmKeys[gmKey(e)]=false;if(!e.shiftKey)gmKeys.Shift=false;if(e.code==='KeyX')gmKeys.x=false})}
function gmHide(){gmPdClose();ktLeave();ktFsEnd();ktFull=false;if(gmEl)gmEl.classList.remove('ktfull');document.body.classList.remove('gmOn');if(gmEl)gmEl.style.display='none';for(const k in gmKeys)gmKeys[k]=false;gmView='lobby';gmFree()}
BOOTH.games={no3d:true,readStates:['gmOver'],layout(){if(gmEl&&mode==='games')gmFit()},
  start(){document.body.classList.add('gmOn');gmInit();setCSS({main:'#4FAE50',light:'#E8FFB8',bg1:'#0E2A1A',bg2:'#2F7A3A'});gsap.set('#titleWrap',{autoAlpha:1,y:0});hush();gmLobby()},
  tap(){if(!ktNet&&(S==='gmReady'||S==='gmOver'))gmBegin()},again(){},
  keydown(e){if(S==='gmLobby')return!!(e.target.closest&&e.target.closest('#gpass'));/* ให้ Enter ในช่องรหัสส่งฟอร์มได้ */if(gmCur==='pok')return!!window.PD&&window.PD.key(e);if(e.target&&e.target.tagName==='INPUT'){if(e.key==='Enter')ktNetClick('njoin');return true}const k=gmKey(e);if(S==='gmRoom')return true;if(gmCur==='smash'&&S==='gmPlay'){let i=SM_KEYS.indexOf(k);if(i<0)i=SM_KEYS2.indexOf(k);if(i>=0){smHit(i);e.preventDefault();return true}}
    if(gmCur==='run'&&S==='gmPlay'&&(k==='ArrowLeft'||k==='ArrowRight'||k==='a'||k==='d')){e.preventDefault();if(!e.repeat)rnMove(k==='ArrowLeft'||k==='a'?-1:1);return true}
    if(gmCur==='run'&&S==='gmPlay'&&(k==='ArrowUp'||k==='w'||k===' ')){e.preventDefault();if(!e.repeat)rnJump();return true}
    if(gmCur==='fly'&&S==='gmPlay'&&(k===' '||k==='Enter'||k==='ArrowUp'||k==='w')){e.preventDefault();if(!e.repeat)hfFlap();return true}
    if(gmCur==='kart'&&S==='gmPlay'&&(k===' '||k==='Enter'||k==='ArrowUp'||k==='w'||k==='ArrowDown'||k==='s')){e.preventDefault();if(!e.repeat)ktUse(k==='ArrowUp'||k==='w'?1:k==='ArrowDown'||k==='s'?-1:0);return true}
    if(gmCur==='kart'&&S==='gmPlay'&&k==='p'){e.preventDefault();if(!e.repeat)ktPause(!ktPaused);return true}
    if(gmCur==='kart'&&S==='gmPlay'&&(k==='Shift'||k==='x')){gmKeys[k]=true;e.preventDefault();return true}
    if(gmCur==='match'&&S==='gmPlay'&&mtKey(e,k))return true;
    if(k==='ArrowLeft'||k==='ArrowRight'||k==='a'||k==='d'){gmKeys[k]=true;e.preventDefault();return true}
    if(k==='Enter'||k===' '){if(S==='gmReady'||S==='gmOver'){if(!ktNet)gmBegin()}else if(S==='gmPlay'&&gmCur==='shoot'){e.preventDefault();shFire()}return true}return false},
  resize(){if(mode!=='games')return;gmFit();if(gmCur==='pok'&&window.PD)window.PD.fit()},
  hide:gmHide,leave:gmHide,stop(){},
  frame(dt){if(S==='gmLobby'||gmCur==='pok')return;if(S==='gmPlay'&&!(gmCur==='kart'&&ktPaused)){gmLeft-=dt;gmPlayed+=dt;if(gmCur==='catch')gmUpdate(dt);else if(gmCur==='shoot')shUpdate(dt);else if(gmCur==='smash')smUpdate(dt);else if(gmCur==='run')rnUpdate(dt);else if(gmCur==='fly')hfUpdate(dt);else if(gmCur==='kart')ktUpdate(dt);else mtUpdate(dt);if(S==='gmPlay'&&gmLeft<=0){gmLeft=0;gmFinish('time')}}if(gmCur==='kart'&&ktLive())ktNetTick(dt);if(ktWantFull()!==ktFull)gmFit();gmDraw(dt)}};

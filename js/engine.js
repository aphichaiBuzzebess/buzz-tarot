/* Buzz Tarot · engine.js — three.js renderer, outlines, shared 3D pieces; loaded with the first booth (or when the hub is idle) */
if(typeof BUILD==='undefined'||BUILD!=='fe22121bb3'){window.__stale=1;throw new Error('engine file is from a newer deploy; reloading')}
const renderer=new THREE.WebGLRenderer({canvas:glC,antialias:false,alpha:true,powerPreference:'high-performance'});
renderer.useLegacyLights=true;renderer.setClearColor(0x000000,0);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,100),CY=.45;
const gradMap=(()=>{const d=new Uint8Array([90,150,210,255]);const t=new THREE.DataTexture(d,4,1,THREE.RedFormat);t.minFilter=t.magFilter=THREE.NearestFilter;t.needsUpdate=true;return t})();
const rimU={value:new THREE.Color('#FFF2A8')};
function toonMat(color){const m=new THREE.MeshToonMaterial({color,gradientMap:gradMap});
  m.onBeforeCompile=s=>{s.uniforms.rimColor=rimU;s.fragmentShader='uniform vec3 rimColor;\n'+s.fragmentShader.replace('#include <opaque_fragment>',
  `{float fr=1.0-max(dot(normalize(normal),normalize(vViewPosition)),0.0);fr=smoothstep(.62,.72,fr);outgoingLight+=rimColor*fr*.55;}\n#include <opaque_fragment>`)};return m}
function rrShape(w,h,r){const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
function chamferBox(w,h,d,r,b=.025){const gm=new THREE.ExtrudeGeometry(rrShape(w-2*b,h-2*b,Math.max(.001,r-b)),{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:3});gm.translate(0,0,-(d-2*b)/2);return gm}
function hexPrism(ap,h,ap2){const R1=(ap2??ap)/Math.cos(Math.PI/6),R0=ap/Math.cos(Math.PI/6);const gm=new THREE.CylinderGeometry(R1,R0,h,6);gm.rotateY(Math.PI/6);return flatGeo(gm)}
const M={yel:toonMat('#FFD23F'),robe:toonMat('#6B3BD1'),scarf:toonMat('#B03BD1'),gold:toonMat('#FFC93C'),wing:toonMat('#EEF9FF'),ink:toonMat('#2B1A40'),white:toonMat('#FFFFFF'),pink:toonMat('#FF8FB0'),wood:toonMat('#7A3FB0'),cloth:toonMat('#3F2380'),gem:toonMat('#FF7AB8'),ball:toonMat('#BFE8FF')/*unused*/};
const sph=(r,a=24,b=16)=>new THREE.SphereGeometry(r,a,b);
function mk(geo,mat,p,s,r,parent){const m=new THREE.Mesh(geo,mat);if(p)m.position.set(...p);if(s)m.scale.set(...s);if(r)m.rotation.set(...r);if(parent)parent.add(m);return m}
function radialTex(stops){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');const gr=x.createRadialGradient(128,128,0,128,128,128);stops.forEach(s=>gr.addColorStop(s[0],s[1]));x.fillStyle=gr;x.fillRect(0,0,256,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
const shadow=new THREE.Mesh(new THREE.PlaneGeometry(4.6,4.6),new THREE.MeshBasicMaterial({map:radialTex([[0,'rgba(10,4,24,.75)'],[.45,'rgba(10,4,24,.35)'],[1,'rgba(10,4,24,0)']]),transparent:true,depthWrite:false}));
function texOf(c){const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=renderer.capabilities.getMaxAnisotropy();t.minFilter=THREE.LinearMipmapLinearFilter;return t}
const glowTex=radialTex([[0,'rgba(255,255,255,1)'],[.35,'rgba(255,255,255,.75)'],[.6,'rgba(255,255,255,.22)'],[1,'rgba(255,255,255,0)']]);
// ---- เซียมซี shrine: altar table, lacquer cylinder with 28 sticks, swaying lanterns ----
const SM={lac:toonMat('#D7263D'),dark:toonMat('#7A1420'),gold:toonMat('#FFC93C'),stick:toonMat('#E8C07A'),tip:toonMat('#D7263D'),cloth:toonMat('#8A0E20'),lan:toonMat('#E8364A')};
const tipGlow=new THREE.Mesh(new THREE.PlaneGeometry(.7,.7),new THREE.MeshBasicMaterial({map:radialTex([[0,'rgba(255,255,255,1)'],[.3,'rgba(255,255,255,.5)'],[1,'rgba(255,255,255,0)']]),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));
tipGlow.layers.set(1);
const slipMat=new THREE.MeshBasicMaterial({color:0xffffff}),slipBack=new THREE.MeshBasicMaterial({color:'#F2E2BC'});
const slipGrp=new THREE.Group();slipGrp.visible=false;scene.add(slipGrp);
{const f=new THREE.Mesh(new THREE.PlaneGeometry(CW,CH),slipMat);f.position.z=.004;slipGrp.add(f);const b=new THREE.Mesh(new THREE.PlaneGeometry(CW,CH),slipBack);b.rotation.y=Math.PI;b.position.z=-.004;slipGrp.add(b)}
const slipGlow=new THREE.Mesh(new THREE.PlaneGeometry(CW*2.1,CH*1.7),new THREE.MeshBasicMaterial({map:glowTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));slipGlow.layers.set(1);slipGlow.visible=false;scene.add(slipGlow);
const slipK={grp:slipGrp,glow:slipGlow,tier:0,cd:null,open:false,i:0};
function beeMascot(parent,pos,rotY,scale,side,outfit){
  const root=new THREE.Group();root.position.set(...pos);root.rotation.y=rotY;root.scale.setScalar(scale);parent.add(root);
  const bob=new THREE.Group();root.add(bob);const sq=new THREE.Group();bob.add(sq);
  mk(sph(.42,24,18),M.yel,[0,.5,0],[1,1.1,.95],null,sq);
  for(const[y,r]of[[.42,.415],[.67,.385]])mk(new THREE.TorusGeometry(r,.06,8,28),M.ink,[0,y,0],[1,.95,1],[Math.PI/2,0,0],sq);
  for(const sd of[-1,1])mk(new THREE.ConeGeometry(.075,.15,10),M.pink,[sd*.075,.88,.33],null,[0,0,sd*Math.PI/2],sq);mk(sph(.04,10,8),M.pink,[0,.88,.37],null,null,sq);
  const head=new THREE.Group();head.position.set(0,1.18,0);sq.add(head);mk(sph(.42,28,20),M.yel,null,null,null,head);outfit(head);
  for(const sd of[-1,1]){const cv=new THREE.CatmullRomCurve3([new THREE.Vector3(sd*.14,.3,.05),new THREE.Vector3(sd*.24,.56,.04),new THREE.Vector3(sd*.38,.66,.1)]);head.add(new THREE.Mesh(new THREE.TubeGeometry(cv,10,.022,6),M.ink));mk(sph(.07,12,10),M.pink,[sd*.38,.66,.1],null,null,head)}
  const eyes=[];for(const sd of[-1,1]){const eg=new THREE.Group();eg.position.set(sd*.15,0,.37);head.add(eg);const open=new THREE.Group();eg.add(open);
    mk(sph(.075),M.white,null,[1,1.3,.5],null,open);mk(sph(.056),M.ink,[0,-.008,.026],[1,1.25,.55],null,open);mk(sph(.02,8,6),M.white,[-.02,.032,.052],null,null,open);
    const ag=new THREE.TorusGeometry(.055,.016,6,12,Math.PI);const happy=mk(ag,M.ink,[0,-.02,.03],null,null,eg),closed=mk(ag,M.ink,[0,.015,.03],null,[0,0,Math.PI],eg);eg.userData={open,happy,closed};eyes.push(eg);
    mk(sph(.06),M.pink,[sd*.25,-.13,.31],[1,.6,.45],null,head)}
  const smile=mk(new THREE.TorusGeometry(.06,.017,6,12,Math.PI),M.ink,[0,-.15,.39],null,[0,0,Math.PI],head),oh=mk(sph(.045),M.ink,[0,-.18,.385],[1,1.25,.5],null,head);
  const arms=[];for(const sd of[-1,1]){const sh=new THREE.Group();sh.position.set(sd*.36,.72,0);sq.add(sh);mk(new THREE.CylinderGeometry(.065,.085,.34,12),M.yel,[0,-.17,0],null,null,sh);mk(sph(.09),M.yel,[0,-.38,0],null,null,sh);sh.userData.s=sd;arms.push(sh)}
  const wings=[];for(const sd of[-1,1]){const wg=new THREE.Group();wg.position.set(sd*.25,.85,-.3);sq.add(wg);mk(sph(1,16,12),M.wing,[sd*.03,.26,-.06],[.04,.32,.46],[-.5,0,0],wg);wg.userData.s=sd;wings.push(wg)}
  return{root,bob,sq,head,eyes,wings,side,
    eyesSet(t){eyes.forEach(e=>{const u=e.userData;u.open.visible=t==='open'||t==='wide';u.happy.visible=t==='happy';u.closed.visible=t==='closed';e.scale.set(t==='wide'?1.2:1,t==='wide'?1.2:1,1)})},
    mouth(t){smile.visible=t!=='o';oh.visible=t==='o';smile.scale.setScalar(t==='grin'?1.45:1)},
    pose(n,d=.35){MPOSE[n].forEach((q,k)=>{const a=arms[k];gsap.to(a.rotation,{x:q[0],z:a.userData.s*q[1],duration:d,ease:'back.out(1.8)',overwrite:true})})},
    hop(){gsap.timeline().to(sq.scale,{x:1.15,y:.85,z:1.15,duration:.07}).to(bob.position,{y:.22,duration:.16,ease:'power2.out'}).to(sq.scale,{x:.92,y:1.1,z:.92,duration:.12},'<')
      .to(bob.position,{y:0,duration:.14,ease:'power2.in'}).to(sq.scale,{x:1.12,y:.88,z:1.12,duration:.06}).to(sq.scale,{x:1,y:1,z:1,duration:.4,ease:'elastic.out(1.2,.4)'})}}}

const key=new THREE.DirectionalLight(0xffffff,1.05);key.position.set(-3,5,6);scene.add(key);
const hemi=new THREE.HemisphereLight(0xffffff,0x3a2050,.55);scene.add(hemi);
const fill=new THREE.DirectionalLight(0xffffff,.25);fill.position.set(4,1,3);scene.add(fill);
// no MSAA on desktop: the frame is drawn 1.5x oversized and averaged down, and the ink pass paints over every silhouette, so 4x MSAA only added ~45% to the GPU time
const rtColor=new THREE.WebGLRenderTarget(2,2,{samples:LOWMEM?2:0});
const rtNorm=new THREE.WebGLRenderTarget(2,2);rtNorm.depthTexture=new THREE.DepthTexture(2,2);rtNorm.depthTexture.type=THREE.UnsignedIntType;
const rtEdge=new THREE.WebGLRenderTarget(2,2,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});
const normMat=new THREE.MeshNormalMaterial();
const edgeMat=new THREE.ShaderMaterial({vertexShader:VS,depthTest:false,depthWrite:false,blending:THREE.NoBlending,
  uniforms:{tColor:{value:null},tNorm:{value:null},tDepth:{value:null},texel:{value:new THREE.Vector2()},cn:{value:.1},cf:{value:100},thick:{value:3},thin:{value:1.5},ink:{value:new THREE.Color(INK)}},
  fragmentShader:`precision highp float;varying vec2 vUv;uniform sampler2D tColor,tNorm,tDepth;uniform vec2 texel;uniform float cn,cf,thick,thin;uniform vec3 ink;
  float ld(vec2 uv){float z=texture2D(tDepth,uv).x*2.-1.;return 2.*cn*cf/(cf+cn-z*(cf-cn));}
  void main(){vec4 c=texture2D(tColor,vUv);vec4 s0=texture2D(tNorm,vUv);float a0=s0.a;float sil=0.;
   // 8 taps on the outer ring first; empty background (most of the screen) stops here, only pixels near an edge pay for the inner ring
   for(int i=0;i<8;i++){float an=float(i)*.7853982+.2;vec2 d=vec2(cos(an),sin(an))*texel;sil=max(sil,abs(texture2D(tNorm,vUv+d*thick).a-a0));}
   if(sil>0.){for(int i=0;i<8;i++){float an=float(i)*.7853982;vec2 d=vec2(cos(an),sin(an))*texel;sil=max(sil,abs(texture2D(tNorm,vUv+d*thick*.55).a-a0));}}
   else if(a0<.5){gl_FragColor=c;return;}
   float e=0.;
   if(a0>.5){vec3 n0=s0.rgb*2.-1.;float d0=ld(vUv);
     for(int i=0;i<8;i++){float an=float(i)*.7853982;vec2 o=vec2(cos(an),sin(an))*texel*thin;vec4 s=texture2D(tNorm,vUv+o);
       if(s.a<.5)continue;vec3 n=s.rgb*2.-1.;e=max(e,smoothstep(.3,.48,1.-dot(n0,n)));float dd=abs(ld(vUv+o)-d0)/d0;e=max(e,smoothstep(.045,.07,dd));}}
   float edge=clamp(max(sil,e),0.,1.);gl_FragColor=vec4(mix(c.rgb,ink,edge),max(c.a,edge));}`});
const outMat=new THREE.ShaderMaterial({vertexShader:VS,depthTest:false,depthWrite:false,blending:THREE.NoBlending,uniforms:{tSrc:{value:rtEdge.texture},off:{value:new THREE.Vector2()}},
  fragmentShader:`precision highp float;varying vec2 vUv;uniform sampler2D tSrc;uniform vec2 off;
  vec3 srgb(vec3 c){c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
  void main(){vec4 s=(texture2D(tSrc,vUv+off*vec2(-1,-1))+texture2D(tSrc,vUv+off*vec2(1,-1))+texture2D(tSrc,vUv+off*vec2(-1,1))+texture2D(tSrc,vUv+off))*.25;
   float A=clamp(max(s.a,max(s.r,max(s.g,s.b))),0.,1.);vec3 rgb=A>.001?srgb(s.rgb/A)*A:vec3(0.);gl_FragColor=vec4(rgb,A);}`});
const quadS=new THREE.Scene(),quadC=new THREE.OrthographicCamera(-1,1,1,-1,0,1),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),edgeMat);quadS.add(quad);
// css-space slot -> world position/scale on plane z=ZC
function slots(n,top,bottom,maxFrac){
  const hw=L.tf*(L.dist-ZC),u=2*hw/cssH;const gap=n>1?14:0;
  let ch=Math.min(maxFrac*cssH,bottom-top-16),cw=ch*CW/CH;const maxW=(cssW*.94-gap*(n-1))/n;if(cw>maxW){cw=maxW;ch=cw*CH/CW}
  const y=(top+bottom)/2,tot=n*cw+(n-1)*gap;
  return[...Array(n)].map((_,i)=>{const x=cssW/2-tot/2+cw/2+i*(cw+gap);return{x:(x-cssW/2)*u,y:CY+(cssH/2-y)*u,z:ZC,s:ch*u/CH}});
}
const _v=new THREE.Vector3();
function toScreen(v){_v.copy(v).project(cam);return{x:(_v.x+1)/2*cssW,y:(1-_v.y)/2*cssH}}
function placeBubble(){const ms=MAS[mode],bb=BOOTH[mode],hd=ms?ms.head:bb&&bb.head;if(!hd)return;const p=new THREE.Vector3();hd.getWorldPosition(p);const c=toScreen(p),e=toScreen(p.clone().add(new THREE.Vector3(ms?.42*ms.root.scale.x:bb.headR||.62,0,0))),r=Math.abs(e.x-c.x);const b=$('#bubble'),bw=b.offsetWidth,bh=b.offsetHeight;
  let x,y;if(ms){const L=ms.side<0;x=cssW>=600?(L?c.x-bw-r*1.2:c.x+r*1.2):(L?Math.min(c.x-r,cssW-bw-8):c.x-bw+r);y=cssW>=600?c.y-r*1.4-bh*.5:Math.min(c.y-r*4.2-bh,$('#titleWrap').getBoundingClientRect().bottom+8)}else if(cssW>=600){x=c.x+r*1.1;y=c.y-r*1.2-bh*.4}else if(mode==='siam'){x=Math.min(c.x-bw*.55,cssW-bw-8);y=c.y-r*3.4-bh}else{x=Math.min(c.x+r*.3,cssW-bw-8);y=c.y-r*1.6-bh}b.style.left=Math.max(8,x)+'px';b.style.top=Math.max(8,y)+'px'}
function cardRect(k){const grp=k.grp;grp.updateMatrixWorld();const pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>toScreen(new THREE.Vector3(a*CW/2,b*CH/2,0).applyMatrix4(grp.matrixWorld)));
  const xs=pts.map(p=>p.x),ys=pts.map(p=>p.y);return{x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys)}}
function leave(){
  gsap.globalTimeline.getChildren(false,true,true).forEach(a=>a.kill());// every running tween, timeline and delayed call (exportRoot().kill() let delayed calls through)
  Object.assign(W,{shake:0,push:0,glow:.1,flap:.25,flapSp:9,idle:1});gsap.set('#flash',{opacity:0});
  document.querySelectorAll('#shareBox,#gachaBox').forEach(x=>x.classList.remove('on'));
  stopLoops();hush();orbitOn=false;pillarsOn=false;inhaleOn=false;P.length=0;queued=null;
  gsap.to('#panel',{yPercent:130,duration:.3,onComplete(){gsap.set('#panel',{visibility:'hidden'})}});gsap.to('#pillars',{opacity:0,duration:.3});
  gsap.to('#curtain',{opacity:0,duration:.3,onComplete(){gsap.set('#curtain',{visibility:'hidden'})}});
  for(const bb of Object.values(BOOTH))bb.leave?.();
  slipGrp.visible=false;slipGlow.visible=false;tipGlow.material.opacity=0;dealt=[];
  // the hub does not render 3D, so wipe the booth's last frame: otherwise it shows through while the hub fades out into the next booth
  renderer.setRenderTarget(null);renderer.clear();SFX.pop();showHub();
}
$('#back').addEventListener('click',e=>{e.stopPropagation();if(mode!=='hub'&&S!=='entering')goHub()});
// HUD back and the browser/phone back gesture both return to the hub, in any state: entering a booth pushes one history entry
function goHub(){if(history.state&&history.state.booth)history.back();else leave()}
addEventListener('popstate',()=>{if(mode!=='hub'&&S!=='entering')leave()});
const tipMat=toonMat('#D7263D'),_tp=new THREE.Vector3();
function levelUp(l,sx,sy,mat){const t=LUCK[l];setCSS(t);rimU.value.set(t.light);if(mat)mat.color.set(t.light);smash(t.en,'ระดับดวง: '+t.th);SFX.chord(t.note);wave(sx,sy,t.light,0,l?420:280,.45,18);
  for(let j=0;j<(l?16:8)*PK;j++){const a=j/(l?16:8)*TAU;add({t:'spark',x:sx+Math.cos(a)*22,y:sy+Math.sin(a)*22,vx:Math.cos(a)*(l?220:130),vy:Math.sin(a)*(l?220:130),drag:.9,max:rnd(.4,.7),size:rnd(2.5,4),col:t.light})}}
// the result slip unrolls and flips in WebGL, then the reading panel
function genericSlip(canvas,tier,en,sub,done){
  const KT=LUCK[tier],top=$('#titleWrap').getBoundingClientRect().bottom+8,sl=slots(1,top,cssH-50,.62)[0];slipK.slot=sl;slipK.tier=tier;
  slipMat.map?.dispose();slipMat.map=texOf(canvas);slipMat.needsUpdate=true;setCSS(KT);
  slipGrp.visible=true;slipGrp.position.set(sl.x,sl.y,sl.z);slipGrp.scale.set(sl.s,sl.s*.04,sl.s);slipGrp.rotation.set(-.5,Math.PI,0);slipGlow.visible=true;slipGlow.material.color.set(KT.light);slipGlow.material.opacity=0;
  const tl=gsap.timeline({onComplete(){gsap.delayedCall(.9,done)}});
  tl.add(()=>SFX.whoosh(),0).to(slipGrp.scale,{y:sl.s,duration:.55,ease:'elastic.out(1.1,.45)'},0).to(slipGrp.rotation,{x:0,duration:.45,ease:'back.out(2)'},0)
    .to(slipGrp.rotation,{y:TAU,duration:.55,ease:'back.out(1.6)'},.45).to(slipGrp.scale,{x:sl.s*.85,duration:.15,yoyo:true,repeat:1},.45).to(slipGlow.material,{opacity:.4+tier*.12,duration:.5},.6)
    .add(()=>{SFX.pop();if(tier===4)SFX.horn();else SFX.chord(KT.note);smash(en,sub);const r=cardRect(slipK),cx=(r.x0+r.x1)/2,cy=(r.y0+r.y1)/2,col=KT.light;
      for(let w=0;w<1+(tier>>1);w++)wave(cx,cy,w%2?'#fff':col,w*.1,480,.6,(r.y1-r.y0)*.62);
      for(let j=0;j<(8+tier*8)*PK;j++){const a=rnd(0,TAU);add({t:'star',x:cx+Math.cos(a)*(r.x1-r.x0)*.62,y:cy+Math.sin(a)*(r.y1-r.y0)*.6,vx:Math.cos(a)*rnd(60,180),vy:Math.sin(a)*rnd(60,180),drag:.93,max:rnd(.6,1.1),size:rnd(6,12),col:j%2?'#fff':col})}
      if(KT.beams){lightPillars(slipK,KT.beams);startOrbit(col)}},.75);
}
function genericPanel(o){
  S=o.state;stopLoops();gsap.to('#pillars',{opacity:.6,duration:.4});gsap.to('#titleWrap',{opacity:0,y:-16,duration:.3});const LV=LUCK[o.tier];
  $('#panel').classList.toggle('major',o.tier>=3);setCSS(LV);$('#luck').style.setProperty('--lc',LV.light);
  $('#luck').innerHTML=`<canvas class="ava" width="216" height="216"></canvas><div><b>${o.luckLabel}: ${o.luckTh||LV.th}</b><span>${o.luckMsg||LV.msg}</span><div class="lk">${LUCK.map((t,j)=>`<i style="--c:${t.main}" class="${j<=o.tier?'on':''}"></i>`).join('')}</div></div>`;drawAvatar($('#luck .ava'),o.tier,o.ava);
  $('#tabs').style.display='none';const pl=$('#plate');pl.className='plate '+(o.tier>=3?'gold':'silver');pl.style.setProperty('--c',LV.main);$('#pEn').textContent=o.en;$('#pTh').textContent=o.th;
  $('#chips').innerHTML=o.chips.map(c=>`<span class="chip"${c[1]?` style="background:${c[1]};color:#1A1033"`:''}>${c[0]}</span>`).join('');
  $('#kw').textContent=o.kw;const m=$('#mean');m.textContent='';o.lines.forEach(([h,t,dot])=>{const d=document.createElement('div');if(dot){const i=document.createElement('i');i.className='dot';i.style.background=dot;d.append(i)}const b=document.createElement('b');b.className='tp';b.textContent=h+' · ';d.append(b,t);m.append(d)});
  $('#mean').previousElementSibling.textContent=o.meanH||'ความหมาย';$('#advH').textContent='คำแนะนำ';$('#adv').textContent=o.adv;$('.read').scrollTop=0;$('#toDeck').textContent='กลับหน้าซุ้ม';$('#again').textContent=o.again;
  gsap.set('#panel',{visibility:'visible'});const ph=$('#panel').offsetHeight,en=slots(1,58,cssH-ph-26,.5)[0];slipK.slot=en;
  gsap.to(slipGrp.position,{x:en.x,y:en.y,z:en.z,duration:.6,ease:'back.out(1.5)'});gsap.to(slipGrp.scale,{x:en.s,y:en.s,z:en.s,duration:.6,ease:'back.out(1.5)'});
  gsap.fromTo('#panel',{yPercent:130},{yPercent:0,duration:.55,ease:'back.out(1.5)',delay:.1});gsap.fromTo('#panel .plate',{scale:.4},{scale:1,duration:.5,ease:'elastic.out(1.2,.4)',delay:.35});
}
function genericAgain(group,resetFn){
  S='resetting';stopLoops();orbitOn=false;pillarsOn=false;for(let i=P.length-1;i>=0;i--)if(P[i].t==='orbit'||P[i].t==='dust')P.splice(i,1);
  gsap.to('#panel',{yPercent:130,duration:.4,ease:'back.in(1.6)',onComplete(){gsap.set('#panel',{visibility:'hidden'})}});gsap.to('#pillars',{opacity:0,duration:.4});
  gsap.to(slipGlow.material,{opacity:0,duration:.3,onComplete(){slipGlow.visible=false}});gsap.to(slipGrp.scale,{x:0,y:0,z:0,duration:.35,ease:'back.in(2)',onComplete(){slipGrp.visible=false}});
  gsap.to('#curtain',{opacity:0,duration:.5,delay:.2,onComplete(){gsap.set('#curtain',{visibility:'hidden'})}});
  gsap.delayedCall(.45,()=>{group.visible=true;group.scale.set(0,0,0);gsap.to(group.scale,{x:1,y:1,z:1,duration:.8,ease:'elastic.out(1.1,.4)'});resetFn()});
}
function toward(obj,dx=0,dy=0,dz=0){const p=new THREE.Vector3(dx,dy,dz);obj.localToWorld(p);return toScreen(p)}$('#toDeck').addEventListener('click',e=>{e.stopPropagation();const bb=BOOTH[mode];if(!bb)return;if(bb.toDeck)bb.toDeck();else if(bb.readStates.includes(S))goHub()});
/* render quality: if frames stay slow (under ~50fps) step down: pixel ratio 2 -> 1.5 -> 1, then turn off the blurred and
   blended background layers (html.lowfx, the same cuts phones get), then render fewer pixels per frame.
   Supersampling stays 1.5x until the last steps: below that the ink outlines shimmer on anything that moves.
   Weak integrated GPUs start at the lowfx step. Never steps back up; kept per device. */
const QUAL=[{ss:1.5,dpr:2},{ss:1.5,dpr:1.5},{ss:1.5,dpr:1},{ss:1.5,dpr:1,lo:1},{ss:1.25,dpr:1,lo:1,cap:2.2e6},{ss:1,dpr:1,lo:1,cap:1.4e6}];let qual=0,qAvg=1/60,qN=0;
function qPix(q){const d=Math.min(dpr,q.dpr);return Math.min(cssW*cssH*(d*q.ss)**2,LOWMEM?1.8e6:3.4e6,q.cap||Infinity)}
function qNext(){const c=QUAL[qual];for(let i=qual+1;i<QUAL.length;i++){const q=QUAL[i];if(q.lo&&!c.lo||qPix(q)<qPix(c)*.95)return i}return -1}
const weakGPU=(()=>{try{const g=renderer.getContext(),x=g.getExtension('WEBGL_debug_renderer_info'),r=x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):'';return /Intel|UHD|Iris|HD Graphics|Radeon\(TM\) Graphics|Radeon Vega|Mali|Adreno|PowerVR|SwiftShader|llvmpipe|Basic Render/i.test(r)}catch(e){return false}})();
try{qual=Math.min(+localStorage.getItem('buzzQ3')||0,QUAL.length-1)}catch(e){}
if(weakGPU&&!LOWMEM)qual=Math.max(qual,3);
function qualTick(raw){if(raw>.5)return;
  qAvg+=(Math.min(raw,.1)-qAvg)*.03;// cap one hitch's weight; skip tab-switch gaps
  if(++qN<150||qAvg<1/50)return;
  const n=qNext();qN=0;qAvg=1/60;if(n<0)return;qual=n;try{localStorage.setItem('buzzQ3',qual)}catch(e){}layout()}
function layout3d(asp){const q=QUAL[qual],d=Math.min(dpr,q.dpr);document.documentElement.classList.toggle('lowfx',!!q.lo);
  let w=Math.round(cssW*d*q.ss),h=Math.round(cssH*d*q.ss);const cap=Math.min(LOWMEM?1.8e6:3.4e6,q.cap||Infinity);if(w*h>cap){const k=Math.sqrt(cap/(w*h));w=Math.round(w*k);h=Math.round(h*k)}
  renderer.setPixelRatio(d);renderer.setSize(cssW,cssH,false);rtColor.setSize(w,h);rtNorm.setSize(w,h);rtEdge.setSize(w,h);
  const px=w/cssW;edgeMat.uniforms.texel.value.set(1/w,1/h);edgeMat.uniforms.thick.value=1.6*px;edgeMat.uniforms.thin.value=Math.max(1,.75*px);
  outMat.uniforms.off.value.set(.25*(w/(cssW*d))/w,.25*(h/(cssH*d))/h);
  cam.aspect=asp;cam.position.set(0,CY,L.dist);cam.lookAt(0,CY,0);cam.updateProjectionMatrix();
  L.base=CY+(.5-L.fIdle)*2*L.h0-1.03;for(const bb of Object.values(BOOTH))bb.layout(L.base)}
layout();

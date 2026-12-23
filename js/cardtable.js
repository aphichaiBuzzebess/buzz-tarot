/* Buzz Tarot · cardtable.js — โต๊ะไพ่ทาโรต์ (opened from ซุ้มเกม): the menu, the game picker, the rooms and the table
   for the five games in cardgames.js. A standard 52-card deck (♣ ♥ ♠ ♦) with the Bees Tarot art in cards/deck/.
   The table is 3D: แม่หมอ deals, the others sit around holding their cards; my own hand is DOM under the table.
   Big cards show the deck image; small ones draw a large rank and suit so they stay readable. In-game coins only.
   One side is the authority (solo: this phone; room: the owner's phone). It runs the rules and sends every player a view
   with the other hands hidden. Friends connect through the same PeerJS rooms as the kart race. */
if(typeof BUILD==='undefined'||BUILD!=='0d324cfd55'){window.__stale=1;throw new Error('booth file is from a newer deploy; reloading')}
function cardTable(){
  const CG=window.CG,GAMES=CG.GAMES,SEATS=CG.SEATS,BETS=CG.BETS;
  /* card suit = c/13: ♣ ♥ ♠ ♦. The image files keep their tarot names (wands, cups, swords, pentacles). */
  const SUIT_COL=['#17121F','#C4122F','#17121F','#C4122F'],SUIT_TH=['ดอกจิก','โพแดง','โพดำ','ข้าวหลามตัด'],SUIT_FILE=['wands','cups','swords','pentacles'];
  /* club, heart, spade, diamond — each in a 24x24 box */
  const SUIT_D=['M12 1.7a4.8 4.8 0 1 1 0 9.6a4.8 4.8 0 1 1 0-9.6zM6.5 9.2a4.8 4.8 0 1 1 0 9.6a4.8 4.8 0 1 1 0-9.6zM17.5 9.2a4.8 4.8 0 1 1 0 9.6a4.8 4.8 0 1 1 0-9.6zM10 9h4l-.5 6c.2 3.500 1 6 2.5 7.500H8c1.500-1.500 2.300-4 2.500-7.500z',
    'M12 21.6C5.2 16.2 2 12.6 2 8.4 2 5.2 4.4 2.8 7.4 2.8c1.9 0 3.6 1 4.6 2.7 1-1.7 2.7-2.7 4.6-2.7 3 0 5.4 2.4 5.4 5.6 0 4.2-3.2 7.8-10 13.2z',
    'M12 1.5C9 6 2 9.5 2 14.5c0 2.8 2.2 4.8 4.8 4.8 1.7 0 3.1-.7 4-1.9-.2 2.4-1 4-2.8 5.1h8c-1.8-1.1-2.6-2.7-2.8-5.1.9 1.2 2.3 1.9 4 1.9 2.6 0 4.8-2 4.8-4.8C22 9.5 15 6 12 1.5z',
    'M12 1l8.5 11L12 23 3.5 12z'];
  const CARD_BACK='cards/deck/back.webp',cardImg=c=>`cards/deck/${SUIT_FILE[Math.floor(c/13)]}-${RANK[c%13]}.webp`;
  /* small-card colours; Q♠ (อีแก่) is gold on black like its picture */
  const tone=c=>c===GAMES.maid.MAID?['#F2CE6A','#17121F']:[SUIT_COL[Math.floor(c/13)],'#FFFBF0'];
  const RANK=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  const NAME=['ผึ้งเหลือง','ผึ้งชมพู','ผึ้งฟ้า','ผึ้งเขียว','ผึ้งม่วง','ผึ้งส้ม'],COL=['#FFC21A','#FF7EB6','#5EC8FF','#6FD66A','#B794FF','#FF9A4D'];
  const PID='buzz-pd-',COUNT={pok:'2-6 คน',gao:'2-6 คน',bj:'1-6 คน',poker:'2-6 คน',maid:'2-6 คน'};
  const PHASES=['wait','shuffle','bet','cut','deal','draw','dealer','play','house','run','show'];
  const ACTS=['draw','stand','cut','hit','double','fold','check','call','raise','allin','pick'];

  let G=null,net=null,view=null,me=0,gid='pok',root=null,el=null,loadPeer=null,timer=0,els=[],peeked=new Set(),seenRound=-1,actsKey='',boardKey='',soundKey='',fxSeen=0;
  /* what the rules are given to work with */
  const tbl={get G(){return G},get online(){return!!net},change};
  function step(){
    if(G&&(!net||net.host)){const game=GAMES[G.game],now=Date.now(),late=!!G.end&&now>G.end;
      if(G.phase==='show'){if(late)CG.start(game,tbl)}
      else if(G.phase!=='wait')game.step(tbl,now,late)}
    tick()}
  const tick=()=>{const t=el&&el.querySelector('.pd-time');if(t)t.textContent=view&&view.end?' · เหลือ '+Math.max(0,Math.ceil((view.end-Date.now())/1000))+' วิ':''};
  function change(){
    const game=GAMES[G.game];
    if(net&&net.host)for(const[k,c]of net.conns)if(c.open)c.send({t:'view',v:CG.view(game,tbl,k)});
    show(CG.view(game,tbl,me))}

  /* ---- the 3D table ---- */
  let T=null;
  /* seats by number of other players, in degrees: 0 is where I sit, 180 is แม่หมอ */
  const SLOTS=[[],[-140],[-105,105],[-82,-137,90],[-78,-132,132,78],[-68,-108,-146,112,72]];
  const faces=new Map();
  /* the faces on the 3D table are small on screen: large rank and suit, J Q K with the picture under them */
  function faceTex(c){
    if(faces.has(c))return faces.get(c);
    const s=Math.floor(c/13),r=c%13,[ink,paper]=tone(c),cv=document.createElement('canvas');cv.width=160;cv.height=280;
    const g=cv.getContext('2d'),tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;faces.set(c,tex);
    let pic=null;
    const put=(x,y,w)=>{g.save();g.translate(x,y);g.scale(w/24,w/24);g.fillStyle=ink;g.fill(new Path2D(SUIT_D[s]));g.restore()};
    const paint=()=>{g.fillStyle=paper;g.fillRect(0,0,160,280);g.lineWidth=10;g.strokeStyle='#1A1033';g.strokeRect(5,5,150,270);
      g.fillStyle=ink;g.textAlign='center';g.textBaseline='alphabetic';
      if(r>9){g.font='700 82px Mitr,sans-serif';g.fillText(RANK[r],48,86);put(90,22,56);if(pic.complete&&pic.naturalWidth)g.drawImage(pic,56,165,368,481,18,102,124,162)}
      else{g.font=`700 ${r===9?106:128}px Mitr,sans-serif`;g.fillText(RANK[r],80,132);put(36,154,88)}
      tex.needsUpdate=true};
    if(r>9){pic=new Image();pic.addEventListener('load',paint);pic.src=cardImg(c)}
    paint();return tex}
  function stage(){if(T===null){try{T=buildStage()}catch(e){console.warn(e);T=false}}return T}
  function buildStage(){
    const box=document.createElement('div');box.className='pd-stage';const cv=document.createElement('canvas');box.appendChild(cv);
    const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.useLegacyLights=true;R.setPixelRatio(Math.min(devicePixelRatio||1,2));
    const sc=new THREE.Scene(),cm=new THREE.PerspectiveCamera(32,1,.1,60);
    const sun=new THREE.DirectionalLight(0xffffff,1);sun.position.set(-3,6,5);sc.add(sun,new THREE.HemisphereLight(0xffffff,0x3a2050,.6));
    /* the table is its own group: on a wide box it stretches into an oval so the seats spread out */
    const oval=new THREE.Group();sc.add(oval);let sx=1;
    const cyl=(a,b,h,mat,y)=>mk(new THREE.CylinderGeometry(a,b,h,44),mat,[0,y,0],null,null,oval);
    cyl(1.62,1.34,.5,M.cloth,.3);cyl(1.72,1.72,.1,M.wood,.58);cyl(1.52,1.52,.02,toonMat('#2F8A4A'),.64);cyl(.5,.9,.12,M.wood,0);
    mk(new THREE.TorusGeometry(1.72,.045,8,60),M.gold,[0,.63,0],null,[Math.PI/2,0,0],oval);
    mk(sph(.17,32,24),toonMat('#BFE8FF'),[0,.86,.3],null,null,sc);mk(new THREE.CylinderGeometry(.11,.16,.09,6),M.gold,[0,.69,.3],null,null,sc);
    const back=new THREE.TextureLoader().load(CARD_BACK);back.colorSpace=THREE.SRGBColorSpace;
    /* ไพ่มุมมน มีขอบเข้ม */
    const rounded=(w,h,r)=>{const o=new THREE.Shape(),x=-w/2,y=-h/2;o.moveTo(x+r,y);o.lineTo(-x-r,y);o.quadraticCurveTo(-x,y,-x,y+r);o.lineTo(-x,-y-r);o.quadraticCurveTo(-x,-y,-x-r,-y);o.lineTo(x+r,-y);o.quadraticCurveTo(x,-y,x,-y-r);o.lineTo(x,y+r);o.quadraticCurveTo(x,y,x+r,y);
      const g=new THREE.ShapeGeometry(o,5),at=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<at.count;i++)uv.setXY(i,at.getX(i)/w+.5,at.getY(i)/h+.5);return g};
    const backMat=new THREE.MeshBasicMaterial({map:back}),cardGeo=rounded(.38,.665,.036),edgeGeo=rounded(.4,.685,.044),edgeMat=new THREE.MeshBasicMaterial({color:'#1A1033',side:THREE.DoubleSide});
    /* แขนสองท่อนมีข้อศอกของผู้เล่น ปลายมือเลื่อนไปจับพัดไพ่ได้ · geometry ใช้ร่วมกันทุกที่นั่ง */
    const seg=new THREE.CylinderGeometry(1,1,1,10),knob=sph(1,14,10),UP=new THREE.Vector3(0,1,0),SH=new THREE.Vector3(),EL=new THREE.Vector3(),DIR=new THREE.Vector3();
    function limb(parent,sd,cuff){
      const ball=(mat,r,to)=>mk(knob,mat,null,r,null,to),upper=mk(seg,M.yel,null,null,null,parent),fore=mk(seg,M.yel,null,null,null,parent),elbow=ball(M.yel,[.074,.074,.074],parent),wrist=ball(cuff,[.079,.079,.079],parent),hand=new THREE.Group();parent.add(hand);
      ball(M.yel,[.085,.092,.055],hand);
      for(let n=0;n<3;n++)ball(M.yel,[.05,.023,.026],hand).position.set(-sd*.052,.046-n*.046,.088);
      return{sd,upper,fore,elbow,wrist,hand,at:new THREE.Vector3(sd*.22,.78,.5)}}
    function bone(m,a,b,r){DIR.subVectors(b,a);const len=DIR.length()||.001;m.position.addVectors(a,b).multiplyScalar(.5);m.scale.set(r,len,r);m.quaternion.setFromUnitVectors(UP,DIR.divideScalar(len))}
    function reach(l,to,q,j){l.at.lerp(to,j);SH.set(l.sd*.36,.72,0);EL.addVectors(SH,l.at).multiplyScalar(.5);EL.x+=l.sd*.13;EL.y-=.1;
      bone(l.upper,SH,EL,.076);bone(l.fore,EL,l.at,.062);l.elbow.position.copy(EL);l.wrist.position.lerpVectors(EL,l.at,.8);l.hand.position.copy(l.at);l.hand.quaternion.slerp(q,j)}
    /* เงานุ่มๆ ใต้มือที่ถือไพ่ */
    const blur=document.createElement('canvas');blur.width=blur.height=64;{const g=blur.getContext('2d'),f=g.createRadialGradient(32,32,4,32,32,32);f.addColorStop(0,'rgba(10,0,30,.55)');f.addColorStop(1,'rgba(10,0,30,0)');g.fillStyle=f;g.fillRect(0,0,64,64)}
    const shadeGeo=new THREE.PlaneGeometry(.8,.46),shadeMat=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(blur),transparent:true,depthWrite:false});
    /* แม่หมอ: taller seat, hat with a gem, robe */
    const q=beeMascot(sc,[0,.34,-2.2],0,1.12,1,h=>{
      mk(new THREE.SphereGeometry(.455,28,12,0,TAU,0,Math.PI*.42),M.scarf,null,null,[-.35,0,0],h);
      mk(new THREE.TorusGeometry(.43,.04,8,32),M.gold,[0,.11,-.04],null,[Math.PI/2-.35,0,0],h);
      mk(new THREE.OctahedronGeometry(.09,0),M.gem,[0,.3,.34],[1,1.25,.6],null,h)});
    mk(new THREE.CylinderGeometry(.34,.6,.75,24),M.robe,[0,.36,0],null,null,q.sq);
    mk(new THREE.TorusGeometry(.33,.055,8,24),M.gold,[0,.76,0],null,[Math.PI/2,0,0],q.sq);
    const deckPos=new THREE.Vector3(0,.8,-1.15);
    mk(new THREE.BoxGeometry(.38,.13,.62),M.gold,[0,.71,-1.15],null,null,sc);const deckTop=mk(cardGeo,backMat,[0,.78,-1.15],[1,.93,1],[-Math.PI/2,0,0],sc);
    const qTag=document.createElement('div');qTag.className='pd-tag';qTag.innerHTML='<b class="nm">🔮 แม่หมอ</b>';box.appendChild(qTag);
    const arms=b=>b.sq.children.filter(o=>o.userData.s&&o.position.y<.8);
    for(const a of arms(q))a.visible=false;
    const qLimbs=[-1,1].map(sd=>limb(q.sq,sd,M.gold));
    let shuf=null;const HOLD=new THREE.Vector3(0,1.08,-1.45),CYC=1.05;
    const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
    const seats=[],flying=[],tricks=[],tmp=new THREE.Vector3(),right=new THREE.Vector3(),near=new THREE.Vector3();
    let raf=0,last=0,w=0,h=0,now=0,round=-1;
    /* must stay in view: แม่หมอ's hat, the side and back seats, the front of the table */
    const KEEP=[[0,2.45,-2.2],[-2.55,.3,0],[2.55,.3,0],[-2.35,1.8,.3],[2.35,1.8,.3],[-1.5,1.8,-1.8],[1.5,1.8,-1.8],[0,.35,1.75]];
    const card=()=>{const grp=new THREE.Group(),front=new THREE.Mesh(cardGeo,backMat.clone()),rear=new THREE.Mesh(cardGeo,backMat),edge=new THREE.Mesh(edgeGeo,edgeMat);
      rear.rotation.y=Math.PI;rear.position.z=-.005;edge.position.z=-.0025;grp.add(front,edge,rear);grp.position.copy(deckPos);grp.rotation.x=-Math.PI/2;sc.add(grp);return{grp,front,c:-1,wait:0}};
    const drop=k=>{sc.remove(k.grp);k.front.material.dispose()};
    function unseat(i){const e=seats[i];if(!e)return;e.cards.forEach(drop);sc.remove(e.bee.root,e.shade);e.tag.remove();seats[i]=null}
    /* สับให้เห็น: แม่หมอยกกองขึ้น แบ่งสองมือ ปล่อยไพ่สลับกันลงกอง แล้ววางคืน */
    function endShuffle(){if(!shuf)return;shuf.cards.forEach(drop);shuf=null;deckTop.visible=true}
    function riffle(cycles){endShuffle();if(RM)return;const cards=[];for(let n=0;n<18;n++)cards.push(card());shuf={t:0,cycles,end:.7+cycles*CYC,cards};deckTop.visible=false}
    function reset(){endShuffle();sync.shuf=-1;for(let i=0;i<SEATS;i++)unseat(i);flying.splice(0).forEach(drop);tricks.splice(0).forEach(drop);round=-1;sync.fx=0}
      /* ตัด: ยกครึ่งบนไปข้างๆ แล้วสอดไว้ข้างล่าง */
      function trick(k){if(k==='mix')return riffle(1);if(RM)return;for(let n=0;n<9;n++){const d=card();Object.assign(d,{n,t:0,dur:1.2});tricks.push(d)}}
    function seatUp(i){
      const bee=beeMascot(sc,[0,0,0],0,.9,1,hd=>{const m=toonMat(COL[i]);
        mk(new THREE.SphereGeometry(.44,24,10,0,TAU,0,Math.PI*.34),m,null,null,[-.2,0,0],hd);mk(sph(.085,12,10),m,[0,.47,-.08],null,null,hd)});
      mk(new THREE.TorusGeometry(.32,.075,8,28),toonMat(COL[i]),[0,.86,0],null,[Math.PI/2,0,0],bee.sq);
      mk(new THREE.CylinderGeometry(.36,.3,.12,20),M.wood,[0,.06,0],null,null,bee.root);
      for(const a of arms(bee))a.visible=false;
      const cuff=toonMat(COL[i]),limbs=[-1,1].map(sd=>limb(bee.sq,sd,cuff)),shade=mk(shadeGeo,shadeMat,null,null,null,sc);shade.visible=false;
      const tag=document.createElement('div');tag.className='pd-tag';tag.style.setProperty('--c',COL[i]);box.appendChild(tag);
      return seats[i]={bee,tag,limbs,shade,blink:now+1+Math.random()*3,cards:[],deg:0,open:false,ask:false,no:false,phase:i*1.7}}
    /* draw the table as seat i of view v sees it; info(i) is the text of a seat's tag */
    function sync(v,info){
      if(v.round!==round){for(const e of seats)if(e){e.cards.splice(0).forEach(drop)}flying.splice(0).forEach(drop);round=v.round}
      if(v.fx&&v.fx.n!==sync.fx){sync.fx=v.fx.n;if(v.fx.k!=='hand')trick(v.fx.k)}
      if(v.phase==='shuffle'&&sync.shuf!==v.round){sync.shuf=v.round;riffle(2)}
      const others=[];for(let k=1;k<SEATS;k++){const i=(me+k)%SEATS;if(v.seats[i])others.push(i)}
      for(let i=0;i<SEATS;i++)if(!others.includes(i))unseat(i);
      const order=j=>((j-v.dealer+SEATS-1)%SEATS)*.14;
      others.forEach((i,n)=>{const e=seats[i]||seatUp(i),s=v.seats[i],deg=SLOTS[others.length][n],a=deg*Math.PI/180;
        e.deg=a;e.bee.root.position.set(Math.sin(a)*2.18*sx,0,Math.cos(a)*2.18);e.bee.root.rotation.y=a+Math.PI;
        const hand=s.fold?[]:s.cards.slice(0,7);
        while(e.cards.length>hand.length)drop(e.cards.pop());
        hand.forEach((c,k)=>{let d=e.cards[k];if(!d){d=e.cards[k]=card();d.wait=k<2?k*.6+order(i):0;if(RM)d.wait=0;q.hop()}
          if(c!==d.c){d.c=c;d.front.material.map=c<0?back:faceTex(c);d.front.material.needsUpdate=true}});
        const open=hand.length>0&&hand.every(c=>c>=0);if(open&&!e.open)e.bee.hop();e.open=open;
        const mood=s.delta===null||v.phase!=='show'?'open':s.delta>=0?'happy':'wide';if(mood!==e.mood){e.mood=mood;e.bee.eyesSet(mood);if(s.delta>0)e.bee.hop()}
        const t=info(i);if(t.ask&&!e.ask&&!RM)e.bee.hop();e.ask=t.ask;e.no=t.no;
        e.tag.classList.toggle('dealer',t.boss);e.tag.classList.toggle('act',t.act);
        if(e.html!==t.html){e.html=t.html;e.tag.innerHTML=t.html}});
      const mine=v.seats[me],n=mine?mine.cards.length:0;
      if(n>(sync.mine||0)&&!RM)for(let k=sync.mine||0;k<Math.min(n,(sync.mine||0)+5);k++){const d=card();d.wait=k<2?k*.6+order(me):0;d.life=d.wait+.55;flying.push(d)}
      sync.mine=n;
      if(!raf){last=0;raf=requestAnimationFrame(frame)}}
    function place(node,p){tmp.copy(p).project(cm);const half=node.offsetWidth/2;
      node.style.left=Math.max(half,Math.min(w-half,(tmp.x+1)/2*w))+'px';node.style.top=Math.max(node.offsetHeight,(1-tmp.y)/2*h)+'px'}
    function resize(){const W=box.clientWidth,H=box.clientHeight;if(!W||!H||W===w&&H===h)return;w=W;h=H;R.setSize(w,h,false);
      cm.aspect=w/h;cm.clearViewOffset();
      sx=Math.max(1,Math.min(1.3,cm.aspect/1.55));oval.scale.x=sx;for(const e of seats)if(e)e.bee.root.position.x=Math.sin(e.deg)*2.18*sx;
      let lo=4,hi=30,mid=0;
      for(let n=0;n<14;n++){const d=(lo+hi)/2;cm.position.set(0,.75+d*.6,-.25+d*.8);cm.lookAt(0,.75,-.25);cm.updateProjectionMatrix();cm.updateMatrixWorld();
        let x=0,y0=9,y1=-9;for(const p of KEEP){tmp.set(p[0]*sx,p[1],p[2]).project(cm);x=Math.max(x,Math.abs(tmp.x));y0=Math.min(y0,tmp.y);y1=Math.max(y1,tmp.y)}
        if(x<=.97&&y1-y0<=1.8){hi=d;mid=(y0+y1)/2}else lo=d}
      cm.position.set(0,.75+hi*.6,-.25+hi*.8);cm.lookAt(0,.75,-.25);cm.setViewOffset(w,h,0,-mid*h/2,w,h);cm.updateProjectionMatrix();cm.updateMatrixWorld()}
    const fan=new THREE.Quaternion(),inv=new THREE.Quaternion(),palm=new THREE.Quaternion(),eul=new THREE.Euler(),P=new THREE.Vector3(),to=new THREE.Vector3(),goal=new THREE.Vector3(),turn=new THREE.Quaternion(),roll=new THREE.Quaternion(),Z=new THREE.Vector3(0,0,1),top=new THREE.Vector3();
    function move(d,dt){const k=1-Math.exp(-dt*11);d.grp.position.lerp(goal,k);d.grp.quaternion.slerp(turn,k)}
    function frame(ms){
      if(!box.isConnected||!box.offsetParent){raf=0;return}
      raf=requestAnimationFrame(frame);const dt=last?Math.min(.1,(ms-last)/1000):.016;last=ms;now+=dt;resize();
      right.setFromMatrixColumn(cm.matrixWorld,0);near.setFromMatrixColumn(cm.matrixWorld,2);
      const flap=b=>{for(const wg of b.wings)wg.rotation.y=wg.userData.s*(RM?.3:.3+Math.sin(now*9)*.18)};
      flap(q);if(!RM)q.bob.position.x=Math.sin(now*1.1)*.03;
      {let lift=0,sep=0;
        if(shuf){shuf.t+=dt;if(shuf.t>=shuf.end)endShuffle()}
        if(shuf){const t=shuf.t,c=Math.floor((t-.35)/CYC),u=c>=0&&c<shuf.cycles?t-.35-c*CYC:-1;
          lift=ease(t/.35)*(1-ease((t-shuf.end+.35)/.35));sep=u<0?0:ease(u/.22)*(1-ease((u-.78)/.22));
          fan.setFromEuler(eul.set(-Math.PI/2+.85*lift,0,0));near.set(0,0,1).applyQuaternion(fan);P.copy(deckPos).lerp(HOLD,lift);
          shuf.cards.forEach((d,n)=>{const side=n%2?1:-1,w=u<0?0:ease((u-.3-n*.03)/.17),a=u<0?0:ease(u/.22)*(1-w);
            d.grp.position.copy(P).addScaledVector(near,(n+((n>>1)*1.7-n)*a)*.0055);d.grp.position.x+=side*.36*a;d.grp.position.y+=Math.sin(Math.PI*w)*.07;
            d.grp.quaternion.copy(fan).multiply(roll.setFromAxisAngle(Z,side*.3*a));d.grp.scale.setScalar(1+.2*lift)})}
        near.setFromMatrixColumn(cm.matrixWorld,2);
        q.head.rotation.x=.18*lift;q.sq.updateWorldMatrix(true,false);q.sq.getWorldQuaternion(inv).invert();
        for(const l of qLimbs){to.set(l.sd*.3,.58,.5);palm.setFromEuler(eul.set(-1.25,0,0));
          if(shuf){q.sq.worldToLocal(goal.set(l.sd*(.29+.33*sep),-.2,.045).applyQuaternion(fan).add(P));to.lerp(goal,lift);turn.copy(inv).multiply(fan);palm.slerp(turn,lift)}
          reach(l,to,palm,1-Math.exp(-dt*18))}}
      for(const e of seats)if(e){flap(e.bee);const sq=e.bee.sq,head=e.bee.head,n=e.cards.length,held=!e.open&&e.cards.some(d=>d.wait<=0),j=1-Math.exp(-dt*12);
        /* ก้มดูไพ่ โน้มตัวเข้าโต๊ะ แอบแง้มดูเป็นพักๆ และกะพริบตา */
        const peek=held&&!RM?Math.pow(Math.max(0,Math.sin(now*.8+e.phase*2)),10):0;
        if(!RM)sq.rotation.z=Math.sin(now*1.6+e.phase)*.028;
        sq.rotation.x+=((held?.07:0)-sq.rotation.x)*j;
        head.rotation.x+=((held?.13+peek*.16:0)-head.rotation.x)*j;
        head.rotation.y=e.no&&!RM?Math.sin(now*11)*.35:0;
        if(e.mood==='open'&&!RM&&now>e.blink){const end=now>e.blink+.13;e.bee.eyesSet(end?'open':'closed');if(end)e.blink=now+2.5+Math.random()*3}
        e.bee.root.updateMatrixWorld();
        /* พัดไพ่หันตามตัวผึ้ง แต่บิดเข้าหากล้องพอให้เห็นว่าถือไพ่อยู่ */
        sq.localToWorld(P.set(0,.85+peek*.05,.74));
        const face=e.bee.root.rotation.y,aim=Math.atan2(cm.position.x-P.x,cm.position.z-P.z)-face,d=Math.atan2(Math.sin(aim),Math.cos(aim)),side=Math.abs(d);
        /* องศาไพ่ตามที่นั่ง บิดแค่พอไม่ให้เห็นเป็นสันไพ่ (เกิน 65 องศา) */
        let yaw=face;if(side>1.13&&side<=Math.PI/2)yaw+=Math.sign(d)*(side-1.13);else if(side>Math.PI/2&&side<Math.PI-1.13)yaw-=Math.sign(d)*(Math.PI-1.13-side);
        fan.setFromEuler(eul.set(-.4*Math.cos(d)+peek*.22,yaw,0,'YXZ'));
        sq.getWorldQuaternion(inv).invert();
        for(const l of e.limbs){const up=e.ask&&l.sd===(e.deg<0?-1:1);
          if(up){to.set(l.sd*.72,1.3,.14);if(!RM)to.x+=Math.sin(now*14)*.09;palm.identity()}
          else if(held){sq.worldToLocal(to.set(l.sd*.19,.09,-.048).applyQuaternion(fan).add(P));palm.copy(inv).multiply(fan)}
          else{to.set(l.sd*(e.open?.36:.22),.78,e.open?.44:.5);palm.setFromEuler(eul.set(-1.25,0,0))}
          reach(l,to,palm,j)}
        e.shade.visible=held;if(held){e.shade.position.set(P.x,.662,P.z);e.shade.rotation.set(-Math.PI/2,0,yaw)}
        e.cards.forEach((d,k)=>{const off=k-(n-1)/2;d.grp.visible=d.wait<=0;if(d.wait>0){d.wait-=dt;return}
          if(e.open){const back=Math.cos(e.deg)<-.25;e.bee.root.localToWorld(goal.set(0,back?1.34:1.02,back?.85:1.2));goal.addScaledVector(right,off*Math.min(.43,1.25/n)).addScaledVector(near,.1+k*.014);turn.copy(cm.quaternion);d.grp.scale.setScalar(n>3?1:1.22)}
          else{const lean=off*Math.min(.46,1.4/n);goal.set(Math.sin(lean)*.31+off*.06,Math.cos(lean)*.31,k*.014).applyQuaternion(fan).add(P);
            turn.copy(fan).multiply(roll.setFromAxisAngle(Z,-lean));d.grp.scale.setScalar(.96)}
          move(d,dt)});
        place(e.tag,top.copy(e.bee.root.position).setY(1.72))}
      for(let k=flying.length-1;k>=0;k--){const d=flying[k];d.grp.visible=d.wait<=0;if(d.wait>0)d.wait-=dt;else{goal.set(0,1,2.6);turn.copy(cm.quaternion);move(d,dt)}
        d.life-=dt;if(d.life<=0){drop(d);flying.splice(k,1)}}
      for(let k=tricks.length-1;k>=0;k--){const d=tricks[k];d.t+=dt;d.grp.visible=d.t>=0;if(d.t<0)continue;const u=d.t/d.dur;
        if(u>=1){drop(d);tricks.splice(k,1);continue}const a=Math.sin(Math.PI*u);
        d.grp.position.set(deckPos.x+a*.62,deckPos.y+(d.n*.012+.1)*(1-u)+a*.3,deckPos.z)}
      place(qTag,top.set(0,2.3,-2.2));R.render(sc,cm)}
    return{box,sync,reset(){reset();sync.mine=0}}}

  /* ---- the table on screen ---- */
  const num=(x,d=0)=>Number.isFinite(x)?Math.round(x):d;
  const cardNum=c=>Number.isInteger(c)&&c>=0&&c<52?c:-1;
  /* peer data is untrusted: only numbers, flags and known words are read, names come from the seat */
  function clean(v){if(!v||!GAMES[v.game]||!PHASES.includes(v.phase)||!Array.isArray(v.seats))return null;
    const n=v.note;
    return{game:v.game,phase:v.phase,dealer:num(v.dealer,-1),round:num(v.round),turn:num(v.turn,-1),cutter:num(v.cutter,-1),left:num(v.left),
      cur:num(v.cur),raise:num(v.raise),street:num(v.street),pot:num(v.pot),
      board:Array.isArray(v.board)?v.board.slice(0,12).map(cardNum):[],
      note:n?{by:num(n.by,-1),from:num(n.from,-1),pair:Number.isInteger(n.pair)&&n.pair>=0&&n.pair<13?n.pair:-1,card:cardNum(n.card)}:null,
      fx:v.fx&&['mix','cut','hand'].includes(v.fx.k)?{k:v.fx.k,by:num(v.fx.by,-1),n:num(v.fx.n)}:null,
      seats:Array.from({length:SEATS},(_,i)=>{const s=v.seats[i];return s?{bot:!!s.bot,coins:num(s.coins),bet:num(s.bet),act:ACTS.includes(s.act)?s.act:'',done:!!s.done,in:!!s.in,delta:s.delta===null?null:num(s.delta),
        mixed:!!s.mixed,acted:!!s.acted,fold:!!s.fold,allin:!!s.allin,place:num(s.place),cards:Array.isArray(s.cards)?s.cards.slice(0,52).map(cardNum):[]}:null})}}
  const sfx=(n,...a)=>{try{SFX[n](...a)}catch(e){}};
  const icon=(s,x,y,w,ink=SUIT_COL[s])=>`<path transform="translate(${x} ${y}) scale(${w/24})" fill="${ink}" d="${SUIT_D[s]}"/>`;
  const sym=s=>`<svg class="su" viewBox="0 0 24 24" role="img" aria-label="${SUIT_TH[s]}">${icon(s,0,0,24)}</svg>`;
  /* big: my own cards, the deck image. mini: small cards, just a large rank and suit (J Q K over their picture) */
  function face(c){
    const s=Math.floor(c/13),r=c%13,t=RANK[r],[ink,paper]=tone(c),name=`${t} ${SUIT_TH[s]}`;
    const txt=(x,y,w)=>`<text x="${x}" y="${y}" font-size="${w}" fill="${ink}">${t}</text>`;
    const mini=r>9?`<svg x="4" y="21" width="32" height="45" viewBox="56 150 368 518" preserveAspectRatio="xMidYMin slice"><image href="${cardImg(c)}" width="480" height="840"/></svg>${txt(11,17,17)}${icon(s,23,5,12,ink)}`
      :txt(20,31,r===9?25:29)+icon(s,9,37,22,ink);
    return`<img class="big" src="${cardImg(c)}" alt="${name}"><svg class="mini" viewBox="0 0 40 70" role="img" aria-label="${name}"><rect width="40" height="70" fill="${paper}"/>${mini}</svg>`}
  function table(){
    els=[];peeked=new Set();seenRound=-1;actsKey='';boardKey='';soundKey='';fxSeen=0;
    el.innerHTML=`<div class="pd-bar"><span class="pd-room"></span><button data-p="rules">กติกา</button><button data-p="menu">ออกจากโต๊ะ</button></div>
      <div class="pd-others"></div><div class="pd-mid" aria-live="polite"><div class="pd-board"></div><span class="pd-msg"></span><span class="pd-time"></span></div><div class="pd-me"></div><div class="pd-acts"></div>`;
    const t=stage();el.classList.toggle('pd-3d',!!t);document.body.classList.toggle('pd-table',!!t);
    if(t){t.reset();el.querySelector('.pd-others').after(t.box)}fit()}

  /* ---- what each game shows ---- */
  const opened=(i,k,v)=>v.seats[i].cards[k]>=0&&(i!==me||!GAMES[v.game].peek||v.phase==='show'||peeked.has(k)||v.game==='gao'&&v.phase==='deal'&&v.seats[i].done);
  const known=(i,v)=>{const s=v.seats[i];return s.cards.length>0&&s.cards.every((c,k)=>opened(i,k,v))};
  const who=i=>i===me?'คุณ':NAME[i]||'';
  const cardName=c=>c===GAMES.maid.MAID?'อีแก่ 👵':RANK[c%13]+' '+SUIT_TH[Math.floor(c/13)];
  const btn=(a,label,o={})=>`<button class="btn${o.cls?' '+o.cls:''}" data-p="act" data-a="${a}"${o.v!==undefined?` data-v="${o.v}"`:''}${o.off?' disabled':''}>${label}</button>`;
  const plain=(p,label,off)=>`<button class="btn" data-p="${p}"${off?' disabled':''}>${label}</button>`;
  const big=(cls,t)=>`<b class="${cls}">${t}</b>`,mult=m=>m>1?`<em>${m} เด้ง</em>`:'';
  /* the line under a seat: hand, stake and result */
  function result(i,v){
    const s=v.seats[i],g=v.game,done=v.phase==='show';
    if(!s.in&&v.phase!=='wait')return GAMES[g].alive(s)?'รอตาหน้า':'เหรียญหมด';
    if(g==='maid'){if(v.phase==='wait'||v.phase==='shuffle')return'';
      if(done&&s.delta<0)return'<span class="lose">โดนอีแก่ 👵</span>';
      return s.cards.length?`<span>เหลือ ${s.cards.length} ใบ</span>`:`<span class="win">${s.place===1?'ออกคนแรก 🥇':'รอดแล้ว 🎉'}</span>`}
    let txt='';
    if(g==='pok'){const r=known(i,v)?GAMES.pok.rate(s.cards):null;
      if(r)txt=big(r.cls>1?'sp':'',r.name)+mult(r.mult);
      else if((v.phase==='draw'||v.phase==='dealer')&&s.cards.length===3)txt='จั่วแล้ว';
      else if((v.phase==='draw'||v.phase==='dealer')&&s.done&&i!==v.dealer&&i!==me)txt='อยู่'}
    else if(g==='gao'){if(known(i,v)&&s.cards.length===3){const r=GAMES.gao.rate(s.cards);txt=big(r.cls>1?'sp':'',r.name)+mult(r.mult)}}
    else if(g==='bj'){if(known(i,v)){const n=CG.count21(s.cards).total,nat=s.cards.length===2&&n===21;txt=big(nat?'sp':'',nat?'แบล็กแจ็ก!':n>21?'เกิน '+n:n+' แต้ม')}}
    else if(g==='poker'){if(s.fold)txt='หมอบ';
      else{const all=[...s.cards,...(i===me||done||v.phase==='run'?v.board:[])];if(known(i,v)){const name=CG.pokerName(all);if(name)txt=big(name===CG.pokerName([])?'':'sp',name)}
        if(s.allin&&!done)txt+='<span class="lose">เทหมดแล้ว</span>'}
      if(s.bet&&!done)txt+=`<span class="bet">ลง ${s.bet}</span>`}
    if(g!=='poker'&&s.in&&i!==v.dealer&&s.bet&&!(done&&i!==me))txt+=`<span class="bet">เดิมพัน ${s.bet}</span>`;
    if(done&&s.delta!==null&&s.in)txt+=`<span class="${s.delta>0?'win':s.delta<0?'lose':'draw'}">${s.delta>0?'ได้ +'+s.delta:s.delta<0?'เสีย '+(-s.delta):'เสมอ'}</span>`;
    return txt}
  const drawing=v=>v.phase==='draw'||v.phase==='dealer';
  /* who the table is waiting for */
  function acting(i,v){const s=v.seats[i],g=v.game;if(!s.in)return false;
    if(v.phase==='cut'||v.phase==='play')return v.turn===i;
    if(v.phase==='bet')return!s.done&&i!==v.dealer;
    if(drawing(v))return!s.done&&v.turn===i;
    return g==='gao'&&v.phase==='deal'&&!s.done}
  function saying(i,v){const s=v.seats[i],g=v.game;
    if(v.phase==='cut')return v.turn===i?'cut':'';
    if(v.phase==='bet')return v.cutter===i?'cut':v.fx&&v.fx.k==='mix'&&v.fx.by===i?'mix':'';
    if(g==='pok')return drawing(v)&&v.turn===i?s.act:'';
    if(g==='gao')return v.phase==='deal'&&s.done?'ready':'';
    if(g==='bj')return v.phase==='play'&&v.turn===i?s.act:'';
    if(g==='poker')return v.phase==='play'?s.act:'';
    if(v.phase!=='play')return'';
    return v.turn===i&&s.act==='pick'?'pick':v.fx&&v.fx.k==='hand'&&v.fx.by===i&&s.mixed?'shift':''}
  const SAYS={draw:'✋ ขอจั่ว!',stand:'อยู่จ้า',cut:'✂️ ตัดไพ่',mix:'🔀 สับใหม่',ready:'🙌 หงายแล้ว',hit:'✋ ขออีกใบ',double:'💪 ดับเบิล!',
    fold:'🏳️ หมอบ',check:'เช็ก',call:'ตาม',raise:'⬆️ เพิ่ม!',allin:'🔥 เทหมด!',pick:'🫳 ขอหยิบ!',shift:'🔀 สลับไพ่'};
  const boss=(i,v)=>i===v.dealer&&v.phase!=='wait';
  const tag=(i,v)=>{const s=v.seats[i],say=saying(i,v),up=boss(i,v);
    return{boss:up,act:acting(i,v),say,ask:['draw','hit','pick','raise','allin'].includes(say),no:say==='stand'||say==='fold',
      html:`${say?`<strong class="pd-say ${say}">${SAYS[say]}</strong>`:''}<b class="nm">${up?'👑 ':''}${NAME[i]}${v.game==='maid'?'':' · 🪙'+s.coins}</b><div class="pd-res">${result(i,v)}</div>`}};
  function seat(i,v){
    const s=v.seats[i];let e=els[i];
    if(!s){if(e){e.box.remove();els[i]=null}return}
    const mine=i===me,home=el.querySelector(mine?'.pd-me':'.pd-others');
    if(!e){const box=document.createElement('div');box.className='pd-seat';box.style.order=i;box.style.setProperty('--c',COL[i]);
      box.innerHTML=`<div class="pd-who"></div><div class="pd-cards"></div><div class="pd-res"></div>`;e=els[i]={box,cards:[]};home.appendChild(box)}
    const up=boss(i,v),cards=mine?s.cards:s.cards.slice(0,7);e.box.classList.toggle('dealer',up);
    e.box.classList.toggle('act',acting(i,v));e.box.classList.toggle('folded',s.fold);
    e.box.querySelector('.pd-who').innerHTML=`<i></i><b>${who(i)}</b>${up?'<em>👑 '+(v.game==='poker'?'ปุ่มเจ้ามือ':'เจ้ามือ')+'</em>':''}${v.game==='maid'?'':`<span>🪙 ${s.coins}</span>`}`;
    const wrap=e.box.querySelector('.pd-cards');wrap.classList.toggle('many',cards.length>6);wrap.classList.toggle('lots',cards.length>14);
    while(e.cards.length>cards.length)e.cards.pop().remove();
    cards.forEach((c,k)=>{let d=e.cards[k];
      if(!d){d=document.createElement('div');d.className='pc in';d.style.animationDelay=(k<3?k*.25+((i-v.dealer+SEATS-1)%SEATS)*.06:0)+'s';d.dataset.k=k;
        d.innerHTML='<div class="pcin"><div class="pcb"><img src="'+CARD_BACK+'" alt="ไพ่คว่ำ"></div><div class="pcf"></div></div>';wrap.appendChild(d);e.cards[k]=d;sfx('tick')}
      if(c>=0&&d.dataset.c!==String(c)){d.dataset.c=c;d.querySelector('.pcf').innerHTML=face(c)}
      d.classList.toggle('maid',v.game==='maid'&&c===GAMES.maid.MAID);
      d.classList.toggle('up',opened(i,k,v))});
    e.box.querySelector('.pd-res').innerHTML=result(i,v)}

  /* the strip above the message: แม่หมอ's hand, the shared cards, or the cards to pick from */
  const mini=c=>`<span class="bc">${c<0?`<img src="${CARD_BACK}" alt="ไพ่คว่ำ">`:face(c)}</span>`;
  const drawFrom=(v,i)=>CG.target({seats:v.seats.map(s=>s&&{in:s.in,hand:s.cards})},i);
  function board(v){
    const head=(t,cards)=>`<small>${t}</small><div>${cards}</div>`;
    if(v.game==='bj'&&v.board.length){const all=v.board.every(c=>c>=0);return head('ไพ่แม่หมอ'+(all?' · '+CG.count21(v.board).total+' แต้ม':''),v.board.map(mini).join(''))}
    if(v.game==='poker'&&!['wait','shuffle'].includes(v.phase))return head('กองกลาง'+(v.pot?' · หม้อ 🪙 '+v.pot:''),Array.from({length:5},(_,k)=>k<v.board.length?mini(v.board[k]):'<span class="bc none"></span>').join(''));
    if(v.game==='maid'&&v.phase==='play'){const from=drawFrom(v,v.turn),o=v.seats[from],t=v.seats[v.turn];if(!o||!t)return'';
      if(v.turn===me&&t.act!=='pick')return head('แตะเพื่อหยิบ 1 ใบจาก'+NAME[from],o.cards.map((_,k)=>`<button class="bc" data-p="pick" data-v="${k}" aria-label="ใบที่ ${k+1}"><img src="${CARD_BACK}" alt=""></button>`).join(''));
    }
    return''}
  /* the message and the buttons for my seat */
  function ask(v){
    const s=v.seats[me],g=v.game,game=GAMES[g],count=v.seats.filter(Boolean).length,owner=!net||net.host,next=plain('next','ตาต่อไป');
    const rich=v.seats.map((x,i)=>x&&game.alive(x)?i:-1).filter(i=>i>=0);
    const over=v.phase==='show'&&count>=game.need&&(rich.length<game.need||!net&&!rich.includes(me));
    let msg='',acts='';
    if(v.phase==='wait'){msg=owner?(count<game.need?'บอกรหัสให้เพื่อน แล้วเปิดหน้านี้ค้างไว้':count<2?'เริ่มได้เลย หรือรอเพื่อนก่อน':'ครบแล้วกดเริ่มได้เลย'):'รอเจ้าของห้องกดเริ่ม';
      if(owner&&net)acts=plain('start',`เริ่มเกม (${count} คน)`,count<game.need)}
    else if(over){msg=!net&&!rich.includes(me)?'เหรียญหมดแล้ว คุณแพ้ 💸':!rich.length?'แม่หมอกวาดเหรียญหมดโต๊ะ 🔮':who(rich[0])+' ชนะทั้งโต๊ะ 🏆';
      if(owner)acts=plain('restart','เริ่มเกมใหม่');else msg+=' · รอเจ้าของห้องเริ่มใหม่'}
    else if(!s.in){msg=game.alive(s)?'เข้าห้องแล้ว รอเริ่มตาหน้า':'เหรียญหมดแล้ว ตกรอบ นั่งดูได้จนจบเกม';if(owner&&v.phase==='show')acts=next}
    else if(v.phase==='shuffle')msg='แม่หมอกำลังสับไพ่ 🔀';
    else if(v.phase==='bet'){const note=v.cutter>=0?who(v.cutter)+' ขอตัดไพ่ ✂️':v.fx&&v.fx.k==='mix'?who(v.fx.by)+' สับใหม่แล้ว 🔀':'';
      acts=btn('cut','✂️ ตัด',{cls:'ghost tool',off:v.cutter>=0})+btn('mix','🔀 สับ',{cls:'ghost tool',off:s.mixed});
      if(me===v.dealer)msg='คุณเป็นเจ้ามือ รอทุกคนวางเดิมพัน';else if(s.done)msg='วางแล้ว รอคนอื่น';
      else{msg='วางเดิมพันเท่าไร';acts+=BETS.map(b=>btn('bet','🪙 '+b,{v:b,off:b>s.coins})).join('')}
      if(note)msg=note+' · '+msg}
    else if(v.phase==='cut'){const t=v.seats[v.turn],cut=t&&t.act==='cut';
      if(v.turn===me&&!cut){msg='แตะกองไพ่ตรงจุดที่จะตัด';acts='<button class="pd-deck" data-p="cutat" aria-label="ตัดกองไพ่"></button>'}
      else msg=who(v.turn)+(cut?' ตัดไพ่แล้ว ✂️':' กำลังตัดไพ่ ✂️')}
    else if(g==='maid'){const n=v.note;
      const last=n&&n.by>=0?(n.by===me&&n.card>=0?'คุณได้ '+cardName(n.card):n.from===me&&n.card>=0?who(n.by)+' หยิบ '+cardName(n.card)+' ของคุณ':who(n.by)+' หยิบจาก '+who(n.from))+(n.pair>=0?' · ทิ้งคู่ '+RANK[n.pair]:''):'';
      if(v.phase==='deal')msg='แจกหมดกองแล้ว จับคู่ทิ้งให้เรียบร้อย';
      else if(v.phase==='play'){const t=v.seats[v.turn],busy=t&&t.act==='pick';
        msg=busy?last:(last?last+' · ':'')+(v.turn===me?'ตาคุณ หยิบ 1 ใบ':'ตาของ'+who(v.turn));
        if(!busy&&v.turn!==me&&drawFrom(v,v.turn)===me)acts=btn('mix','🔀 สลับไพ่ในมือ',{cls:'ghost',off:s.mixed})}
      else{const lose=v.seats.findIndex(x=>x&&x.delta<0);msg=lose===me?'คุณโดนอีแก่ 👵':who(lose)+' โดนอีแก่ 👵 · คุณรอด 🎉';if(owner)acts=next}}
    else if(v.phase==='show'){const d=s.delta,win=v.seats.map((x,i)=>x&&x.delta>0?i:-1).filter(i=>i>=0);
      msg=d>0?`คุณได้ +${d} 🎉`:d<0?`คุณเสีย ${-d}`:'ตานี้เสมอตัว';acts=owner?next:'';
      if(g==='poker'&&win.length){const i=win[0],w=v.seats[i],name=w.cards.every(c=>c>=0)?CG.pokerName([...w.cards,...v.board]):'';if(i!==me)msg+=' · '+who(i)+' ชนะ'+(name?'ด้วย'+name:' (คนอื่นหมอบหมด)')}
      if(!game.alive(s))msg+=' · เหรียญหมด ตกรอบ'}
    else if(g==='pok'){const all=known(me,v);
      if(v.phase==='deal'){msg='รอบแจกไพ่ · '+(all?'เดี๋ยวเริ่มรอบจั่ว':'แตะไพ่เพื่อเปิดดู')}
      else{const mine=!s.done&&!s.act&&v.turn===me,t=v.seats[v.turn],say=t?saying(v.turn,v):'';
        msg='รอบจั่ว · '+(say?who(v.turn)+(say==='draw'?' ขอจั่ว ✋':' ไม่จั่ว ขออยู่'):mine?(all?'ตาคุณ จั่วเพิ่มไหม':'ตาคุณ แตะไพ่ดูก่อน'):'ตาของ'+who(v.turn));
        if(all&&mine)acts=btn('stand','อยู่',{cls:'ghost'})+btn('draw','ขอจั่ว')}
      if(!all)acts=plain('open','เปิดไพ่')}
    else if(g==='gao'){if(s.done)msg='หงายแล้ว รอคนอื่น';
      else{const all=known(me,v);msg=all?'กดหงายเมื่อพร้อม':'แตะไพ่แอบดู หรือกดหงายเลย';acts=(all?'':plain('open','แอบดู'))+btn('reveal','หงายไพ่')}}
    else if(g==='bj'){if(v.phase==='deal')msg='แจกไพ่แล้ว';
      else if(v.phase==='house')msg='แม่หมอเปิดไพ่ 🔮';
      else if(v.turn===me&&!s.act){msg='ตาคุณ · ได้ '+CG.count21(s.cards).total+' แต้ม';
        acts=btn('stand','อยู่',{cls:'ghost'})+btn('hit','ขออีกใบ')+(s.cards.length===2&&s.coins>=s.bet*2?btn('double','ดับเบิล',{cls:'ghost'}):'')}
      else msg='ตาของ'+who(v.turn)}
    else{ /* poker */
      if(v.phase==='run')msg='หงายไพ่กันแล้ว แม่หมอเปิดกองกลางต่อ';
      else if(v.turn!==me)msg='ตาของ'+who(v.turn);
      else{const owe=Math.max(0,v.cur-s.bet),max=s.bet+s.coins;msg='ตาคุณ · '+(owe?'ต้องตาม '+Math.min(owe,s.coins):'ยังไม่มีใครเพิ่ม');
        acts=btn('fold','หมอบ',{cls:'ghost'})+btn('call',owe?(owe>=s.coins?'เทหมด '+s.coins:'ตาม '+owe):'เช็ก');
        if(!s.acted&&max>v.cur){const sizes=[...new Set([v.cur+v.raise,v.cur+Math.max(v.raise,v.pot+owe),max].map(x=>Math.min(x,max)))];
          acts+=sizes.map(x=>btn('raise',x===max?'เทหมด '+(max-s.bet):(v.cur?'เพิ่มเป็น ':'ลง ')+x,{v:x,cls:'ghost tool'})).join('')}}}
    return{msg,acts}}
  function show(v){
    if(!v||!el||!el.querySelector('.pd-acts'))return;
    v.end=v.left?Date.now()+v.left*1000:0;view=v;gid=v.game;
    if(v.round!==seenRound){seenRound=v.round;peeked=new Set();for(const e of els)if(e){e.cards.forEach(d=>d.remove());e.cards=[]}}
    for(let i=0;i<SEATS;i++)if(!T||i===me)seat(i,v);
    const s=v.seats[me];if(!s)return;
    if(T)T.sync(v,i=>tag(i,v));
    const count=v.seats.filter(Boolean).length;
    el.classList.toggle('pd-crowd',count>4);
    el.querySelector('.pd-room').innerHTML=`${GAMES[v.game].name} · ${net?`ห้อง <b>${net.code}</b> · ${count}/${SEATS} คน`:'เล่นกับคอม'}`;
    if(v.fx&&v.fx.n!==fxSeen){fxSeen=v.fx.n;sfx('tick')}
    if(v.phase==='shuffle'&&soundKey!=='s'+v.round){soundKey='s'+v.round;for(let k=0;k<14;k++)setTimeout(()=>sfx('tick'),(k<7?700:1750)+k%7*80)}
    if(v.phase==='show'&&s.in){const d=s.delta,key=v.round+':'+d;if(key!==soundKey){soundKey=key;if(d>0)sfx('chord',523);else if(d<0)sfx('tone',220,.4,'triangle',.18,110)}}
    const{msg,acts}=ask(v),cards=board(v);
    el.querySelector('.pd-msg').textContent=msg;
    if(cards!==boardKey){boardKey=cards;el.querySelector('.pd-board').innerHTML=cards}
    if(acts!==actsKey){actsKey=acts;el.querySelector('.pd-acts').innerHTML=acts}
    tick()}

  /* ---- menu, game picker, rules ---- */
  const SUITS=()=>`<p>ดอกไพ่ ${[0,1,2,3].map(i=>sym(i)+' '+SUIT_TH[i]).join(' ')} · ใช้เหรียญในเกมเท่านั้น ไม่มีเงินจริง</p>`;
  const CUTS='<p><b>ก่อนแจก</b> กด ✂️ ขอตัดไพ่ (ตาละ 1 คน) หรือ 🔀 ขอสับใหม่ (คนละครั้ง)</p>';
  const RULES={
    pok:`<p>แต้ม = เอาเลขรวมกันแล้วดูหลักหน่วย · A = 1 · 10, J, Q, K = 0</p>
      <p><b>ลำดับมือ</b> ป๊อก 9 › ป๊อก 8 › ตอง › สเตรทฟลัช › เรียง › สามเหลือง (J Q K คละกัน) › แต้ม 9 ถึง 0</p>
      <p><b>เด้ง</b> (คูณเงิน) ดอกเดียวกันหรือคู่ 2 ใบ = 2 · สามใบดอกเดียวกัน = 3 · เรียง = 3 · สามเหลือง = 3 · สเตรทฟลัช = 5 · ตอง = 5</p>
      <p><b>2 รอบ</b> รอบแจกได้คนละ 2 ใบ · รอบจั่วถามทีละคน ขอได้อีก 1 ใบ เจ้ามือเป็นคนสุดท้าย</p>
      <p>ได้ป๊อกไม่ต้องจั่ว · เจ้ามือป๊อกคิดเงินทันที · แต้มเท่ากันเสมอ · เจ้ามือเปลี่ยนคนทุกตา</p>${CUTS}
      <p><b>เหรียญหมดคือตกรอบ</b> ไม่มีการเติม จ่ายได้ไม่เกินที่มี เหลือคนเดียวชนะ</p>`,
    gao:`<p>ได้คนละ 3 ใบ ไม่มีจั่วเพิ่ม เทียบกับเจ้ามือทีละคน</p>
      <p><b>ลำดับมือ</b> ตอง › สเตรทฟลัช › เซียน (J Q K คละกัน) › เรียง › สี (ดอกเดียวกัน) › แต้ม 9 ถึง 0 (A = 1 · 10, J, Q, K = 0)</p>
      <p><b>เด้ง</b> ตอง = 5 · สเตรทฟลัช = 5 · เซียน = 3 · เรียง = 3 · สี = 2 · ผู้ชนะใช้เด้งของตัวเอง</p>
      <p>มือชนิดเดียวกันเทียบใบสูงสุด (A สูงสุด) เท่ากันคือเสมอ · เจ้ามือเปลี่ยนคนทุกตา</p>${CUTS}
      <p><b>เหรียญหมดคือตกรอบ</b> เหลือคนเดียวชนะ</p>`,
    bj:`<p>ทุกคนดวลกับแม่หมอ แต้มใกล้ 21 กว่าโดยไม่เกินคือชนะ</p>
      <p>A = 1 หรือ 11 · J, Q, K = 10</p>
      <p><b>ขออีกใบ</b> ได้เรื่อย ๆ จนกว่าจะพอ · <b>ดับเบิล</b> เพิ่มเดิมพันเท่าตัว แล้วรับอีกใบเดียว</p>
      <p><b>แบล็กแจ็ก</b> (A + ใบ 10 ตั้งแต่สองใบแรก) จ่าย 1.5 เท่า · แม่หมอต้องจั่วจนถึง 17 · แต้มเท่ากันคืนเดิมพัน · ไม่มีแยกคู่</p>${CUTS}`,
    poker:`<p>Texas Hold'em: มีไพ่ในมือ 2 ใบ ผสมกับกองกลาง 5 ใบ เลือก 5 ใบที่ดีที่สุด</p>
      <p><b>ลำดับมือ</b> เรียงสี › โฟร์การ์ด › ฟูลเฮาส์ › สี › เรียง › ตอง › สองคู่ › หนึ่งคู่ › ไพ่สูง</p>
      <p>เปิดกองกลาง 3 ใบ แล้วทีละใบจนครบ 5 มีรอบลงเหรียญทุกครั้ง</p>
      <p><b>บังคับลง</b> สองคนถัดจากปุ่มเจ้ามือลง ${CG.BB/2} และ ${CG.BB} · <b>หมอบ</b> ทิ้งตา · <b>เช็ก</b> ผ่านโดยไม่ลง · <b>ตาม</b> ลงให้เท่า · <b>เพิ่ม</b> ลงให้สูงขึ้น · <b>เทหมด</b> ได้หม้อเท่าส่วนที่ลงถึง</p>
      <p><b>เหรียญหมดคือตกรอบ</b> เหลือคนเดียวชนะ</p>`,
    maid:`<p>ในกองมี Q ใบเดียว คือ Q โพดำ = <b>อีแก่ 👵</b></p>
      <p>แจกไพ่จนหมดกอง แล้วทิ้งคู่ที่เลขเดียวกันออก</p>
      <p>ผลัดกันหยิบ 1 ใบจากคนถัดไป ได้คู่ก็ทิ้งทันที ใครไพ่หมดก่อนก็รอด</p>
      <p>คนสุดท้ายที่เหลืออีแก่คือคนแพ้ · คนที่กำลังถูกหยิบกดสลับไพ่ในมือได้</p>`};
  const rules=k=>RULES[k]+SUITS();
  const screen=html=>{leave();G=null;view=null;document.body.classList.remove('pd-table');el.classList.remove('pd-3d','pd-crowd');fit();el.innerHTML=`<div class="pd-menu">${html}</div>`};
  function menu(msg){
    screen(`<h3>โต๊ะไพ่ทาโรต์</h3><p>ป๊อกเด้ง · เก้าเก · แบล็กแจ็ก · โป๊กเกอร์ · อีแก่กินน้ำ</p>${msg?`<p class="err">${msg}</p>`:''}
      <button class="btn" data-p="solo">เล่นกับคอม</button><button class="btn" data-p="host">สร้างห้องเล่นกับเพื่อน</button>
      <div class="pd-join"><input inputmode="numeric" maxlength="4" placeholder="รหัส" aria-label="รหัสห้อง"><button class="btn ghost" data-p="join">เข้าห้อง</button></div>`)}
  function pick(mode){
    screen(`<h3>จะเล่นเกมอะไร</h3><p>${mode==='host'?'เลือกเกมของห้องนี้ เพื่อนใส่รหัสแล้วเข้าเกมเดียวกัน':'เล่นกับผึ้งคอม 3 ตัว'}</p>
      ${Object.values(GAMES).map(g=>`<button class="pd-game" data-p="go" data-m="${mode}" data-v="${g.id}"><b>${g.name}</b><span>${g.blurb}</span><small>${COUNT[g.id]}</small></button>`).join('')}
      <button class="btn ghost" data-p="menu">กลับ</button>`)}

  /* ---- rooms ---- */
  const waiting=t=>{document.body.classList.remove('pd-table');el.classList.remove('pd-3d','pd-crowd');fit();el.innerHTML=`<div class="pd-menu"><h3>${t}</h3><button class="btn ghost" data-p="menu">ยกเลิก</button></div>`};
  function solo(id){leave();gid=id;const game=GAMES[id];G=CG.newGame(id);me=0;G.seats[0]=CG.newSeat();for(let i=1;i<=game.bots;i++)G.seats[i]=CG.newSeat(true);table();CG.start(game,tbl,1)}
  function leave(){const n=net;if(!n)return;net=null;clearInterval(n.hb);clearTimeout(n.to);
    for(const c of n.host?n.conns.values():[n.conn])if(c&&c.open)c.send({t:n.host?'end':'bye'});
    const off=()=>{try{n.peer&&n.peer.destroy()}catch(e){}};if(n.ready)setTimeout(off,250);else off()}/* the short wait lets the goodbye go out */
  function peerFor(n,id,opts){const p=new Peer(id,opts);n.peer=p;p.on('disconnected',()=>setTimeout(()=>{if(net===n)relink(n)},1000));return p}
  function relink(n){const p=n.peer;if(p&&p.disconnected&&!p.destroyed)try{p.reconnect()}catch(e){}}
  /* a phone that slept (switched to a chat app) gives everyone a fresh 20 s and puts its room number back online */
  function wake(n){for(const c of n.host?n.conns.values():[n.conn])if(c)c.seen=Date.now()}
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&net)relink(net)});
  function drop(n,k){const c=n.conns.get(k);if(net!==n||!c)return;n.conns.delete(k);try{c.close()}catch(e){}
    const wasDealer=k===G.dealer,gone=G.seats[k];if(!gone)return;if(gone.cid)G.ledger.set(gone.cid,gone.coins);G.seats[k]=null;toast(NAME[k]+' ออกจากห้อง');
    GAMES[G.game].left(tbl,k,wasDealer,gone)}
  function beat(n){n.tick=Date.now();n.hb=setInterval(()=>{if(net!==n)return;const now=Date.now();if(now-n.tick>10000)wake(n);n.tick=now;relink(n);
    if(n.host){for(const[k,c]of n.conns){if(now-c.seen>20000)drop(n,k);else if(c.open)c.send({t:'ping'})}}
    else if(n.conn){if(now-n.conn.seen>20000)join(n.code);else if(n.conn.open)n.conn.send({t:'ping'})}},4000)}
  function host(id,tries=0){
    leave();gid=id;const n=net={host:true,conns:new Map(),code:String(1000+Math.floor(Math.random()*9000))};waiting('กำลังสร้างห้อง…');
    loadPeer().then(o=>{if(net!==n)return;const p=peerFor(n,PID+n.code,o);
      p.on('open',()=>{if(net!==n||n.ready)return;n.ready=true;clearTimeout(n.to);beat(n);G=CG.newGame(id);me=0;G.seats[0]=CG.newSeat();table();change()});
      p.on('connection',c=>{let k=-1;
        c.on('data',m=>{if(net!==n||!m)return;c.seen=Date.now();
          if(m.t==='hello'){if(k>=0||!G)return;
            const bye=t=>{c.send({t});setTimeout(()=>c.close(),500)};
            if(m.b!==BUILD)return bye('old');
            const cid=typeof m.id==='string'?m.id.slice(0,40):'';
            /* the same device coming back takes over its silent old seat, so ghosts do not fill the room */
            const ghost=G.seats.findIndex((s,i)=>i>0&&s&&cid&&s.cid===cid&&n.conns.has(i)&&Date.now()-n.conns.get(i).seen>9000);if(ghost>0)drop(n,ghost);
            k=G.seats.findIndex((s,i)=>i>0&&!s);if(k<0)return bye('full');
            /* leaving and coming back keeps the same coins, so a new join is not a top-up */
            const x=G.seats[k]=CG.newSeat();
            if(cid&&!G.seats.some(o=>o&&o.cid===cid)){x.cid=cid;if(G.ledger.has(cid))x.coins=G.ledger.get(cid)}
            n.conns.set(k,c);c.send({t:'welcome',you:k,game:G.game});sfx('pop');return change()}
          if(k<0||n.conns.get(k)!==c)return;
          if(m.t==='bye')drop(n,k);else if(m.t==='act'&&typeof m.a==='string')GAMES[G.game].act(tbl,k,m.a,m.v)});
        c.on('close',()=>{if(net===n&&k>=0&&n.conns.get(k)===c)drop(n,k)})});
      p.on('error',e=>{if(net!==n||n.ready)return;if(e.type==='unavailable-id'&&tries<4)host(id,tries+1);else menu('สร้างห้องไม่สำเร็จ ลองใหม่อีกครั้ง')});
      n.to=setTimeout(()=>{if(net===n&&!n.ready)menu('ต่อเน็ตไม่สำเร็จ ลองใหม่อีกครั้ง')},15000)
    }).catch(()=>{if(net===n)menu('โหลดระบบห้องไม่สำเร็จ เช็กอินเทอร์เน็ต')})}
  function deviceId(){const make=()=>Array.from(crypto.getRandomValues(new Uint32Array(3)),x=>x.toString(36)).join('');
    try{let v=localStorage.getItem('buzz-pd-id');if(!v)localStorage.setItem('buzz-pd-id',v=make());return v}catch(e){return deviceId.v||(deviceId.v=make())}}
  function join(code,tries=0){
    if(!/^\d{4}$/.test(code))return menu('ใส่รหัสให้ครบ 4 ตัว');
    leave();const n=net={host:false,code};view=null;waiting(tries?'ยังต่อไม่ติด กำลังลองใหม่ (ครั้งที่ '+(tries+1)+')…':'กำลังเข้าห้อง '+code+'…');
    /* the owner may be away sending the code for a moment, so try again before giving up */
    const retry=(max,msg)=>{if(net!==n||n.ready)return;clearTimeout(n.to);if(tries+1<max)n.to=setTimeout(()=>{if(net===n)join(code,tries+1)},4000);else menu(msg)};
    loadPeer().then(o=>{if(net!==n)return;const p=peerFor(n,undefined,o);
      p.on('open',()=>{if(net!==n||n.conn)return;const c=n.conn=p.connect(PID+code,{reliable:true,serialization:'json'});
        c.on('open',()=>{if(net!==n)return;c.seen=Date.now();c.send({t:'hello',b:BUILD,id:deviceId()});beat(n)});
        c.on('data',m=>{if(net!==n||!m)return;c.seen=Date.now();
          if(m.t==='welcome'){n.ready=true;clearTimeout(n.to);me=Number.isInteger(m.you)&&m.you>0&&m.you<SEATS?m.you:1;gid=GAMES[m.game]?m.game:'pok';table()}
          else if(m.t==='view'){if(n.ready)show(clean(m.v))}
          else if(m.t==='full')menu('ห้องเต็มแล้ว (6 คน)');
          else if(m.t==='old')menu('เวอร์ชันไม่ตรงกับเจ้าของห้อง รีเฟรชหน้าทั้งสองเครื่องแล้วลองใหม่');
          else if(m.t==='end')menu('เจ้าของห้องปิดห้องแล้ว')});
        /* lost without the owner closing the room: go back in, coins are kept */
        c.on('close',()=>{if(net===n&&n.ready)join(code)})});
      p.on('error',e=>{if(net!==n||n.ready)return;if(e.type==='peer-unavailable')retry(4,'ไม่พบห้อง '+code+' · เช็กรหัส และให้เจ้าของห้องเปิดหน้าเกมค้างไว้');else retry(2,'เข้าห้องไม่สำเร็จ ลองใหม่อีกครั้ง')});
      n.to=setTimeout(()=>retry(2,'ต่อกับห้องไม่ติด · ให้เจ้าของห้องเปิดหน้าเกมค้างไว้ หรือลองใช้ Wi-Fi เดียวกัน'),12000)
    }).catch(()=>{if(net===n)menu('โหลดระบบห้องไม่สำเร็จ เช็กอินเทอร์เน็ต')})}


  /* ---- input ---- */
  function send(a,v){if(net&&!net.host){if(net.conn&&net.conn.open)net.conn.send({t:'act',a,v})}else if(G)GAMES[G.game].act(tbl,me,a,v)}
  const again=()=>{if(view)show({...view,left:view.end?Math.max(1,Math.ceil((view.end-Date.now())/1000)):0})};
  const peekAll=()=>{if(view&&view.seats[me]){view.seats[me].cards.forEach((_,k)=>peeked.add(k));again()}};
  function click(e){
    const card=e.target.closest('.pd-me .pc'),b=e.target.closest('button');
    if(card&&view&&GAMES[view.game].peek){const k=+card.dataset.k;if(!peeked.has(k)){peeked.add(k);sfx('pop');again()}return}
    if(!b||!b.dataset.p)return;e.stopPropagation();SFX.init();sfx('pop');const a=b.dataset.p;
    if(a==='solo'||a==='host')pick(a);else if(a==='go'){if(GAMES[b.dataset.v])(b.dataset.m==='host'?host:solo)(b.dataset.v)}
    else if(a==='join')join(el.querySelector('input').value.trim());else if(a==='menu')menu();
    else if(a==='rules'){const o=el.querySelector('.pd-rules');if(o)o.remove();else el.insertAdjacentHTML('beforeend',`<div class="pd-rules"><h3>กติกา${GAMES[gid].name}</h3>${rules(gid)}<button class="btn" data-p="rules">ปิด</button></div>`)}
    else if(a==='start'){if(G&&G.phase==='wait')CG.start(GAMES[G.game],tbl,0)}
    else if(a==='next'){if(G&&G.phase==='show')CG.start(GAMES[G.game],tbl)}
    else if(a==='restart'){if(G&&G.phase==='show'&&CG.over(GAMES[G.game],tbl))CG.restart(GAMES[G.game],tbl)}
    else if(a==='cutat'){const r=b.getBoundingClientRect();send(a,e.clientX?Math.max(1,Math.min(51,Math.round((e.clientX-r.left)/r.width*52))):1+Math.floor(Math.random()*51))}
    else if(a==='open')peekAll();
    else if(a==='pick')send('pick',+b.dataset.v);
    else if(a==='act'){const act=b.dataset.a;if(act==='reveal')peekAll();send(act,b.dataset.v===undefined?undefined:+b.dataset.v)}}

  const CSS=`#pd{position:relative;display:none;flex-direction:column;gap:6px;width:min(460px,96vw);padding:8px;border-radius:22px;border:4px solid var(--ink);overflow:auto;color:#fff;font:500 14px/1.3 var(--ft);text-align:center;
    background:radial-gradient(ellipse at 50% 40%,#2f8a4a,#0f3b25 80%);box-shadow:inset 0 0 0 3px #c9962f,0 6px 0 var(--ink)}
  #pd h3{margin:4px 0;font:28px/1.15 var(--ff);-webkit-text-stroke:6px var(--ink);paint-order:stroke fill}
  #pd p{margin:4px 0}#pd .err{color:#FFE45C}
  #pd .btn{min-height:46px;font-size:17px;padding:0 8px}#pd .btn:disabled{opacity:.5;cursor:default}
  .pd-menu{display:flex;flex-direction:column;gap:10px;margin:auto;width:100%;max-width:340px;padding:6px 0}
  .pd-join{display:flex;gap:8px}.pd-join input{width:45%;min-width:0;text-align:center;font:26px/1 var(--ff);letter-spacing:5px;border-radius:14px;border:4px solid var(--ink);color:var(--ink);background:#FFF4D6;user-select:text;-webkit-user-select:text}
  #pd summary{cursor:pointer;min-height:32px;line-height:32px;font-weight:600}#pd details p{font-size:13px;text-align:left}
  .pd-bar{display:flex;gap:6px;align-items:center;text-align:left}.pd-bar span{flex:1;padding-left:4px}.pd-bar span b{font:20px var(--ff);color:#FFE45C;letter-spacing:2px}
  .pd-bar button{min-height:32px;padding:0 10px;border-radius:12px;border:3px solid var(--ink);background:#fff;color:var(--ink);font:600 12px var(--ft);cursor:pointer}
  .pd-others{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;--cw:clamp(30px,5.4vh,40px)}
  .pd-others .pd-seat{width:calc((100% - 10px)/3)}
  .pd-seat{display:flex;flex-direction:column;align-items:center;gap:3px;padding:4px 2px;border-radius:14px;background:rgba(0,0,0,.26);border:3px solid transparent;min-width:0}
  .pd-seat.dealer{border-color:#FFD23A}.pd-seat.act .pd-who i{animation:pdBlink .7s infinite alternate}
  .pd-who{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;column-gap:5px;font-size:12px;line-height:1.25}.pd-who i{width:10px;height:10px;border-radius:50%;background:var(--c);border:2px solid var(--ink)}
  .pd-who em{font-style:normal;color:#FFE45C;font-weight:600}.pd-who span{width:100%;opacity:.9}
  .pd-cards{display:flex;justify-content:center;gap:2px;min-height:calc(var(--cw)*1.75)}
  .pd-res{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px;min-height:19px;font-size:12px;white-space:nowrap}
  .pd-res b.sp{color:var(--ink);background:#FFE45C;border-radius:8px;padding:0 6px;animation:pdPop .4s}.pd-res em{font-style:normal;background:#E0457B;border-radius:8px;padding:0 5px;font-weight:600}
  .pd-res span{border-radius:8px;padding:0 6px;background:rgba(0,0,0,.4)}.pd-res .win{background:#2FBF4A;color:var(--ink);font-weight:700}.pd-res .lose{background:#D23B3B;font-weight:700}
  .pd-mid{margin:auto 0;min-height:22px;font-weight:600;font-size:15px}
  .pd-me{display:flex;justify-content:center;--cw:clamp(58px,11vh,88px)}.pd-me .pd-seat{width:100%}.pd-me .pd-who span{width:auto}.pd-me .pd-res{font-size:15px}.pd-me .pc{cursor:pointer}
  .pd-acts{display:flex;flex-wrap:wrap;gap:8px;min-height:50px;flex:none;position:sticky;bottom:0;z-index:1}.pd-acts .btn{flex:1}
  #pd .pd-acts .btn.tool{font-size:14px;padding:0 8px;flex:1 0 calc(50% - 4px);width:auto;min-width:0}
  .pd-deck{flex:1;min-height:50px;border-radius:12px;border:3px solid var(--ink);box-shadow:0 4px 0 var(--ink);cursor:pointer;touch-action:manipulation;
    background:repeating-linear-gradient(90deg,#3b2758 0 5px,#c9962f 5px 6px,#FFF4D6 6px 8px)}
  #pd.pd-crowd{gap:3px}.pd-crowd .pd-others{--cw:clamp(24px,3.6vh,32px);gap:3px}.pd-crowd .pd-me{--cw:clamp(46px,7.6vh,72px)}.pd-crowd .pd-seat{gap:1px;padding:1px 2px}.pd-crowd .pd-who{line-height:1.15}
  .pd-game{display:grid;grid-template-columns:1fr auto;gap:0 8px;text-align:left;padding:7px 12px;border-radius:14px;border:3px solid var(--ink);box-shadow:0 4px 0 var(--ink);background:#FFF4D6;color:var(--ink);font:500 12px/1.35 var(--ft);cursor:pointer}
  .pd-game b{font:19px/1.3 var(--ff)}.pd-game span{grid-column:1/-1;grid-row:2}.pd-game small{grid-column:2;grid-row:1;align-self:center;font-size:11px;font-weight:600}
  .pd-board{--cw:clamp(30px,5.6vh,46px);display:flex;flex-direction:column;align-items:center;gap:2px;max-height:24vh;overflow:auto;flex:none}.pd-board:empty{display:none}
  .pd-board small{font-size:12px;font-weight:600;color:#FFE45C;text-shadow:0 1px 3px #000}.pd-board>div{display:flex;flex-wrap:wrap;justify-content:center;gap:3px}
  .bc{display:block;width:var(--cw);aspect-ratio:4/7;padding:0;overflow:hidden;border-radius:calc(var(--cw)*.1);border:2px solid var(--ink);background:#FFF4D6}
  button.bc{cursor:pointer;touch-action:manipulation}button.bc:active{transform:translateY(-4px)}.bc.none{background:rgba(0,0,0,.2);border:2px dashed rgba(255,255,255,.4)}
  .bc img,.bc>svg{display:block;width:100%;height:100%;object-fit:cover}.bc .big{display:none}.bc text{font-family:var(--ft);font-weight:700;text-anchor:middle;letter-spacing:-.5px}
  .pd-seat.folded .pd-cards{opacity:.4}.pc.maid .pcf::after{content:'';position:absolute;inset:0;box-shadow:inset 0 0 0 3px #E0457B}
  .pd-me .pd-cards{flex-wrap:wrap}#pd .pd-me .pd-cards.many{--cw:clamp(34px,6vh,50px)}#pd .pd-me .pd-cards.lots{--cw:clamp(28px,4.4vh,40px)}
  .pd-me .pd-cards.many .big{display:none}.pd-me .pd-cards.many .mini{display:block}
  body.pd-table #titleWrap{display:none}body.pd-table #gpick{visibility:hidden}
  /* at the table the game takes the whole screen, under the page's own corner buttons */
  #pd.pd-3d{position:fixed;inset:0;width:auto;gap:4px;border:0;border-radius:0;background:none;box-shadow:none;padding:calc(max(10px,env(safe-area-inset-top)) + 50px) 8px max(8px,env(safe-area-inset-bottom))}
  #pd.pd-3d>.pd-bar,#pd.pd-3d>.pd-me,#pd.pd-3d>.pd-acts{width:100%;max-width:520px;align-self:center}
  .pd-3d .pd-rules{padding-top:calc(max(10px,env(safe-area-inset-top)) + 58px)}
  @media (orientation:landscape) and (max-height:560px){
    #pd.pd-3d{display:grid!important;grid-template-columns:minmax(0,1fr) 250px;grid-template-rows:auto minmax(0,1fr) auto auto;column-gap:8px;padding-top:max(8px,env(safe-area-inset-top))}
    #pd.pd-3d>.pd-bar{grid-column:1/-1;justify-self:center;width:auto;min-height:42px;max-width:calc(100% - 210px);gap:8px}
    #pd.pd-3d>.pd-stage{grid-column:1;grid-row:2/5;min-height:0;margin:0}
    #pd.pd-3d>.pd-mid{grid-column:2;grid-row:2;align-self:end}
    #pd.pd-3d>.pd-me{grid-column:2;grid-row:3;--cw:clamp(40px,13vh,60px)}
    #pd.pd-3d>.pd-acts{grid-column:2;grid-row:4;position:static}
    #pd.pd-3d .pd-acts .btn{font-size:14px;padding:0 4px}
    .pd-3d .pd-rules{padding-top:58px}}
  .pd-3d .pd-others{display:none}.pd-3d .pd-mid{margin:0}
  #pd.pd-3d .pd-me{--cw:clamp(44px,7.4vh,72px)}.pd-3d .pd-me .pd-seat{gap:1px;padding:2px}
  .pd-stage{position:relative;flex:1;min-height:236px;margin:0 -8px}.pd-stage canvas{position:absolute;inset:0;width:100%;height:100%}
  .pd-tag{position:absolute;left:-99px;transform:translate(-50%,-100%);display:flex;flex-direction:column;align-items:center;gap:1px;font-size:11px;line-height:1.3;white-space:nowrap;pointer-events:none}
  .pd-tag .nm{background:rgba(16,8,36,.75);border-radius:9px;padding:0 6px;border:2px solid var(--c,#C9A0FF)}.pd-tag.dealer .nm{border-color:#FFD23A;box-shadow:0 0 0 2px #FFD23A}
  .pd-tag.act .nm{animation:pdGlow .7s infinite alternate}.pd-tag .pd-res{flex-wrap:nowrap;gap:2px;font-size:11px;min-height:0}.pd-tag .pd-res .bet{display:none}.pd-tag .pd-res{text-shadow:0 1px 3px #000}.pd-tag .pd-res .win{text-shadow:none}
  .pd-say{font-size:15px;line-height:1.5;padding:0 10px;margin-bottom:3px;border-radius:12px;background:#fff;color:var(--ink);border:3px solid var(--ink);animation:pdPop .3s}.pd-say.draw{background:#FFE45C}
  @keyframes pdGlow{to{background:#6B3BD1}}
  .pc{width:var(--cw);aspect-ratio:4/7;perspective:600px;flex:none}.pc.in{animation:pdIn .35s both}
  .pcin{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .45s}.pc.up .pcin{transform:rotateY(180deg)}
  .pcb,.pcf{position:absolute;inset:0;overflow:hidden;border-radius:calc(var(--cw)*.1);border:2px solid var(--ink);background:#FFF4D6;backface-visibility:hidden;-webkit-backface-visibility:hidden}
  .pcb{background:#3b2758}.pcf{transform:rotateY(180deg)}.pcb img{display:block;width:100%;height:100%;object-fit:cover}
  .pcf>img,.pcf>svg{display:block;width:100%;height:100%;object-fit:cover}.pcf text{font-family:var(--ft);font-weight:700;text-anchor:middle;letter-spacing:-.5px}
  .pd-me .mini,.pd-others .big{display:none}.su{width:1.15em;height:1.15em;vertical-align:-.25em;background:#FFF4D6;border-radius:4px;padding:1px}
  .pd-rules{position:absolute;inset:0;z-index:2;overflow:auto;display:flex;flex-direction:column;gap:6px;padding:14px;background:rgba(10,36,22,.97);text-align:left}.pd-rules h3{text-align:center}.pd-rules .btn{flex:none;margin-top:auto}
  @keyframes pdIn{from{opacity:0;transform:translateY(-50px) rotate(-18deg) scale(.6)}}@keyframes pdBlink{to{transform:scale(1.5);background:#fff}}@keyframes pdPop{from{transform:scale(1.8)}}`;

  function fit(){if(!el||el.style.display==='none')return;if(el.classList.contains('pd-3d')){el.style.height='';return}el.style.height=Math.max(360,Math.round(innerHeight-el.getBoundingClientRect().top-12))+'px'}
  function open(parent,peerLoader){
    root=parent;loadPeer=peerLoader;
    if(!el){const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
      el=document.createElement('div');el.id='pd';el.addEventListener('click',click);el.addEventListener('pointerdown',e=>e.stopPropagation());root.appendChild(el)}
    el.style.display='flex';menu();fit();clearInterval(timer);timer=setInterval(step,200)}
  function close(){clearInterval(timer);leave();G=null;view=null;document.body.classList.remove('pd-table');if(T)T.reset();if(el){el.style.display='none';el.innerHTML=''}}
  function key(e){if(e.key==='Enter'&&e.target&&e.target.tagName==='INPUT'&&el)join(e.target.value.trim());return e.target&&e.target.tagName==='INPUT'}
  return{open,close,fit,key}}
window.PD=cardTable();

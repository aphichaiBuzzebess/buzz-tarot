/* Buzz Tarot · pokdeng.js — ป๊อกเด้งไพ่ทาโรต์ (opened from ซุ้มเกม). A real 52-card deck in the four tarot suits.
   The table is 3D: แม่หมอ deals, the others sit around holding their cards; my own hand is DOM under the table.
   Faces are drawn here as SVG; J, Q, K borrow the art of The Fool, The Empress, The Emperor. In-game coins only.
   One side is the authority (solo: this phone; room: the owner's phone). It deals and settles, and sends every player a view
   with the other hands hidden. Friends connect through the same PeerJS rooms as the kart race. */
if(typeof BUILD==='undefined'||BUILD!=='c2528b1de5'){window.__stale=1;throw new Error('booth file is from a newer deploy; reloading')}
function pokDengGame(){
  const SUIT_COL=['#C2410C','#1D4ED8','#6D28D9','#A66F00'],SUIT_TH=['ไม้เท้า','ถ้วย','ดาบ','เหรียญ'];
  /* wand with a honey gem, goblet, sword, star coin — each in a 24x24 box */
  const SUIT_D=['M4.2 20.3 13.6 9.6l2.3 2L6.500 22.300zM17 1l5 3v6l-5 3-5-3V4zM9.500 13.500C5 13.500 3.500 11 3.500 8c4 0 6 2 6 5.500z',
    'M4 2h16c0 7-3 11-6.600 11.900V19H18v3H6v-3h4.600v-5.100C7 13 4 9 4 2z',
    'M12 0l3 4v11h-6V4zM5 15h14v3H5zM10.400 18h3.200v3h-3.200zM12 20a2 2 0 1 0 .010 0z',
    'M12 1a11 11 0 1 0 .010 0zM12 4.500l2.100 5 5.400 .500-4.100 3.600 1.200 5.300L12 16.100l-4.600 2.800 1.200-5.300L4.500 10l5.400-.500z'];
  const ART=['00-the-fool','03-the-empress','04-the-emperor'];
  const RANK=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  const NAME=['ผึ้งเหลือง','ผึ้งชมพู','ผึ้งฟ้า','ผึ้งเขียว','ผึ้งม่วง','ผึ้งส้ม'],COL=['#FFC21A','#FF7EB6','#5EC8FF','#6FD66A','#B794FF','#FF9A4D'];
  const SEATS=6,BETS=[10,50,100],START=1000,PID='buzz-pd-',WAIT={bet:20,cut:12,draw:15,dealer:15,show:12};
  /* how long the deal round is on show, a bee's hand stays up before the card comes, and the card is looked at */
  const SHUFFLE=2900,DEAL=4500,SAY=1100,GOT=900,CUT=1300;
  const PHASES=['wait','shuffle','bet','cut','deal','draw','dealer','show'];

  /* ---- rules ---- */
  const pip=c=>{const r=c%13;return r<9?r+1:0};
  /* cls: 6 ป๊อก · 5 ตอง · 4 สเตรทฟลัช · 3 เรียง · 2 สามเหลือง · 1 แต้ม. key breaks ties inside a class, mult is the เด้ง */
  function rate(h){
    const rk=h.map(c=>c%13),flush=h.every(c=>Math.floor(c/13)===Math.floor(h[0]/13)),pts=h.reduce((a,c)=>a+pip(c),0)%10,label=pts?pts+' แต้ม':'บอด';
    if(h.length===2){const mult=flush||rk[0]===rk[1]?2:1;return pts>=8?{cls:6,key:pts,mult,name:'ป๊อก '+pts}:{cls:1,key:pts,mult,name:label}}
    if(rk[0]===rk[1]&&rk[1]===rk[2])return{cls:5,key:rk[0]||13,mult:5,name:'ตอง'};
    const v=rk.map(r=>r+1).sort((a,b)=>a-b),top=v[1]===v[0]+1&&v[2]===v[1]+1?v[2]:v[0]===1&&v[1]===12&&v[2]===13?14:0;
    if(top)return flush?{cls:4,key:top,mult:5,name:'สเตรทฟลัช'}:{cls:3,key:top,mult:3,name:'เรียง'};
    if(rk.every(r=>r>=10))return{cls:2,key:0,mult:3,name:'สามเหลือง'};
    return{cls:1,key:pts,mult:flush?3:1,name:label}}
  const cmp=(a,b)=>Math.sign(a.cls-b.cls||a.key-b.key);
  /* ตัวสุ่มเข้ารหัสของเบราว์เซอร์ ค่าที่เกินรอบเต็มทิ้งแล้วสุ่มใหม่ ไพ่ทุกใบจึงมีโอกาสเท่ากันพอดี */
  function below(n){const u=new Uint32Array(1),lim=4294967296-4294967296%n;do crypto.getRandomValues(u);while(u[0]>=lim);return u[0]%n}
  function shuffled(){const d=[...Array(52).keys()];for(let i=51;i>0;i--){const j=below(i+1);[d[i],d[j]]=[d[j],d[i]]}return d}

  /* ---- the authority ---- */
  let G=null,net=null,view=null,me=0,root=null,el=null,loadPeer=null,timer=0,els=[],peeked=new Set(),seenRound=-1,actsKey='',soundKey='',fxSeen=0;
  const newSeat=bot=>({bot:!!bot,coins:START,hand:[],bet:0,act:'',done:false,in:false,delta:null,at:0,mixed:false,cid:''});
  const newGame=()=>({phase:'wait',seats:Array(SEATS).fill(null),dealer:-1,round:0,turn:-1,at:0,deck:[],end:0,cutter:-1,fx:null,fxn:0,ledger:new Map()});
  /* เหรียญหมดคือตกรอบ ไม่มีการเติม เกมจบเมื่อเหลือคนมีเหรียญคนเดียว (เล่นกับคอม: จบทันทีที่เราหมด) */
  const alive=s=>s.coins>=BETS[0];
  const over=()=>{const t=taken();return t.length>1&&(t.filter(i=>alive(G.seats[i])).length<2||!net&&!alive(G.seats[0]))};
  const taken=()=>G.seats.map((s,i)=>s?i:-1).filter(i=>i>=0);
  const players=()=>taken().filter(i=>i!==G.dealer&&G.seats[i].in);
  const isPok=s=>s.hand.length===2&&rate(s.hand).cls===6;
  const think=()=>Date.now()+500+Math.random()*1100;
  function setPhase(p){G.phase=p;G.turn=-1;G.end=net&&WAIT[p]?Date.now()+WAIT[p]*1000:0;for(const s of G.seats)if(s)s.at=think()}
  function startRound(first){
    const t=taken();if(t.length<2){setPhase('wait');return change()}
    for(const i of t){const x=G.seats[i];Object.assign(x,{hand:[],bet:0,act:'',done:false,in:alive(x),mixed:false,delta:null})}
    G.cutter=-1;G.fx=null;
    if(over()){setPhase('show');G.end=0;return change()}
    const live=t.filter(i=>G.seats[i].in);
    G.dealer=first!==undefined&&live.includes(first)?first:live.find(i=>i>G.dealer)??live[0];G.round++;G.seats[G.dealer].done=true;
    /* shuffled as the round opens and shown to the table; bets, a cut or another shuffle come after */
    G.deck=shuffled();setPhase('shuffle');G.at=Date.now()+SHUFFLE;change()}
  function openBets(){setPhase('bet');
    /* against the computer the bees wait a little when I deal, so I have time to ask for a cut or a shuffle */
    if(!net&&!G.seats[G.dealer].bot)for(const i of players()){const x=G.seats[i];if(x.bot)x.at=Date.now()+3500+Math.random()*1500}
    change()}
  function restart(){if(!net)return solo();G.ledger.clear();for(const i of taken())G.seats[i].coins=START;G.dealer=-1;startRound(0)}
  const effect=(k,by)=>{G.fx={k,by,n:++G.fxn}};
  function cutOrDeal(){const c=G.seats[G.cutter];if(!c||!c.in)return deal();setPhase('cut');G.turn=G.cutter;change()}
  const inOrder=()=>taken().filter(i=>G.seats[i].in).sort((a,b)=>((a-G.dealer+SEATS-1)%SEATS)-((b-G.dealer+SEATS-1)%SEATS));
  /* round 1: two cards each, time to look */
  function deal(){
    for(const x of G.seats)if(x)x.act='';
    for(let k=0;k<2;k++)for(const i of inOrder())G.seats[i].hand.push(G.deck.pop());
    setPhase('deal');G.at=Date.now()+DEAL;change()}
  /* round 2: each seat in turn asks for a card or stays, the dealer last */
  function drawRound(){
    if(isPok(G.seats[G.dealer]))return settle();
    for(const i of players())G.seats[i].done=isPok(G.seats[i]);
    G.seats[G.dealer].done=false;nextTurn()}
  function nextTurn(){
    const p=players();if(!p.length){setPhase('wait');return change()}
    let i=inOrder().find(i=>i!==G.dealer&&!G.seats[i].done);
    if(i===undefined){if(p.every(i=>isPok(G.seats[i])))return settle();i=G.dealer}
    setPhase(i===G.dealer?'dealer':'draw');G.turn=i;change()}
  /* losers pay the dealer first, then the dealer pays winners from the left; nobody pays more than they hold */
  function settle(){
    const d=G.seats[G.dealer],dr=rate(d.hand),res=inOrder().filter(i=>i!==G.dealer).map(i=>{const x=G.seats[i],r=rate(x.hand);return{x,c:cmp(r,dr),mult:r.mult}});
    d.delta=0;
    const move=(x,n)=>{x.delta=n;x.coins+=n;d.coins-=n;d.delta-=n};
    for(const{x,c}of res)if(c<=0)move(x,c?-Math.min(x.coins,x.bet*dr.mult):0);
    for(const{x,c,mult}of res)if(c>0)move(x,Math.min(d.coins,x.bet*mult));
    setPhase('show');if(over())G.end=0;change()}
  /* move on as soon as nobody is still deciding */
  function advance(){
    if(G.phase==='bet'){const p=players();if(!p.length){setPhase('wait');return change()}
      if(p.every(i=>G.seats[i].done))return cutOrDeal()}
    else if(G.phase==='shuffle'){if(!players().length){setPhase('wait');return change()}}
    else if(G.phase==='cut'){if(!players().length){setPhase('wait');return change()}
      if(!G.seats[G.turn])return deal()}
    else if(G.phase==='deal'||G.phase==='draw'||G.phase==='dealer'){
      if(!players().length){setPhase('wait');return change()}
      if(G.phase!=='deal'&&!G.seats[G.turn])return nextTurn()}
    change()}
  function act(i,a,v){
    const s=G.seats[i];if(!s||!s.in)return;
    /* anyone at the table may ask before the deal: one cut a round, one shuffle each */
    if(a==='cut'){if(G.phase!=='bet'||G.cutter>=0)return;G.cutter=i;return change()}
    if(a==='mix'){if(G.phase!=='bet'||s.mixed)return;s.mixed=true;G.deck=shuffled();effect('mix',i);return change()}
    if(a==='cutat'){if(G.phase!=='cut'||G.turn!==i||s.act||!Number.isInteger(v)||v<1||v>51)return;
      G.deck=[...G.deck.slice(v),...G.deck.slice(0,v)];s.act='cut';G.end=0;G.at=Date.now()+CUT;effect('cut',i);return change()}
    if(s.done)return;
    if(a==='bet'){if(G.phase!=='bet'||i===G.dealer||!BETS.includes(v)||v>s.coins)return;s.bet=v;s.done=true;return advance()}
    if(a!=='draw'&&a!=='stand'||G.phase!=='draw'&&G.phase!=='dealer'||G.turn!==i||s.act)return;
    /* say it first, so the table sees who is asking; the card follows in step() */
    s.act=a;G.end=0;G.at=Date.now()+SAY;change()}
  function answer(){
    const s=G.seats[G.turn];
    if(s.act==='draw'&&s.hand.length===2){s.hand.push(G.deck.pop());G.at=Date.now()+GOT;return change()}
    s.done=true;s.act='';if(G.turn===G.dealer)return settle();nextTurn()}
  const botDraws=s=>{const p=rate(s.hand).key;return p<=4||p===5&&Math.random()<.5};
  function step(){
    if(G&&(!net||net.host)){const now=Date.now(),late=G.end&&now>G.end;
      if(G.phase==='show'){if(late)startRound()}
      else if(G.phase==='shuffle'){if(now>G.at)openBets()}
      else if(G.phase==='deal'){if(now>G.at)drawRound()}
      else if(G.phase==='bet')for(const i of taken()){const s=G.seats[i];
        if(!s.in||s.done||i===G.dealer||!(late||s.bot&&now>s.at))continue;
        const can=BETS.filter(b=>b<=s.coins);act(i,'bet',s.bot?can[Math.floor(Math.random()*can.length)]:BETS[0]);if(G.phase!=='bet')break}
      else if(G.phase==='cut'){const s=G.seats[G.turn];
        if(s&&s.act){if(now>G.at)deal()}
        else if(s&&(late||s.bot))act(G.turn,'cutat',1+below(51))}
      else if(G.phase!=='wait'){const s=G.seats[G.turn];
        if(s&&s.act){if(now>G.at)answer()}
        else if(s&&(late||s.bot&&now>s.at))act(G.turn,s.bot&&botDraws(s)?'draw':'stand')}}
    const t=el&&el.querySelector('.pd-time');if(t&&view)t.textContent=view.end?' · เหลือ '+Math.max(0,Math.ceil((view.end-Date.now())/1000))+' วิ':''}
  /* what one seat may see: their own cards, and everything once the round is settled */
  function viewFor(k){return{phase:G.phase,dealer:G.dealer,round:G.round,turn:G.turn,cutter:G.cutter,fx:G.fx,left:G.end?Math.ceil((G.end-Date.now())/1000):0,
    seats:G.seats.map((s,i)=>s&&{bot:s.bot,coins:s.coins,bet:s.bet,act:s.act,done:s.done,in:s.in,delta:s.delta,mixed:s.mixed,cards:s.hand.map(c=>i===k||G.phase==='show'?c:-1)})}}
  function change(){
    if(net&&net.host)for(const[k,c]of net.conns)if(c.open)c.send({t:'view',v:viewFor(k)});
    show(viewFor(me))}

  /* ---- the 3D table ---- */
  let T=null;
  /* seats by number of other players, in degrees: 0 is where I sit, 180 is แม่หมอ */
  const SLOTS=[[],[-140],[-105,105],[-82,-137,90],[-78,-132,132,78],[-68,-108,-146,112,72]];
  const faces=new Map(),arts=[];
  function faceTex(c){
    if(faces.has(c))return faces.get(c);
    const s=Math.floor(c/13),r=c%13,cv=document.createElement('canvas');cv.width=160;cv.height=280;
    const g=cv.getContext('2d'),tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;faces.set(c,tex);
    const put=(x,y,w)=>{g.save();g.translate(x,y);g.scale(w/24,w/24);g.fillStyle=SUIT_COL[s];g.fill(new Path2D(SUIT_D[s]),'evenodd');g.restore()};
    const paint=()=>{g.fillStyle='#FFF4D6';g.fillRect(0,0,160,280);g.lineWidth=10;g.strokeStyle='#1A1033';g.strokeRect(5,5,150,270);
      g.fillStyle=SUIT_COL[s];g.textAlign='center';g.textBaseline='alphabetic';
      if(r>9){g.font='700 82px Mitr,sans-serif';g.fillText(RANK[r],48,86);put(90,22,56);const a=arts[r-10];if(a.complete&&a.naturalWidth)g.drawImage(a,36,40,168,226,18,102,124,162)}
      else{g.font=`700 ${r===9?106:128}px Mitr,sans-serif`;g.fillText(RANK[r],80,132);put(36,154,88)}
      tex.needsUpdate=true};
    if(r>9){let a=arts[r-10];if(!a){a=arts[r-10]=new Image();a.src=`cards/thumb/major-${ART[r-10]}.webp`}if(!a.complete)a.addEventListener('load',paint)}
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
    const back=new THREE.TextureLoader().load('cards/back.webp');back.colorSpace=THREE.SRGBColorSpace;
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
      if(v.fx&&v.fx.n!==sync.fx){sync.fx=v.fx.n;trick(v.fx.k)}
      if(v.phase==='shuffle'&&sync.shuf!==v.round){sync.shuf=v.round;riffle(2)}
      const others=[];for(let k=1;k<SEATS;k++){const i=(me+k)%SEATS;if(v.seats[i])others.push(i)}
      for(let i=0;i<SEATS;i++)if(!others.includes(i))unseat(i);
      const order=j=>((j-v.dealer+SEATS-1)%SEATS)*.14;
      others.forEach((i,n)=>{const e=seats[i]||seatUp(i),s=v.seats[i],deg=SLOTS[others.length][n],a=deg*Math.PI/180;
        e.deg=a;e.bee.root.position.set(Math.sin(a)*2.18*sx,0,Math.cos(a)*2.18);e.bee.root.rotation.y=a+Math.PI;
        while(e.cards.length>s.cards.length)drop(e.cards.pop());
        s.cards.forEach((c,k)=>{let d=e.cards[k];if(!d){d=e.cards[k]=card();d.wait=k<2?k*.6+order(i):0;if(RM)d.wait=0;q.hop()}
          if(c!==d.c){d.c=c;d.front.material.map=c<0?back:faceTex(c);d.front.material.needsUpdate=true}});
        const open=s.cards.length>0&&s.cards.every(c=>c>=0);if(open&&!e.open){e.bee.hop();e.bee.eyesSet(s.delta>=0?'happy':'wide')}
        if(!open&&e.open)e.bee.eyesSet('open');e.open=open;
        const t=info(i);if(t.say==='draw'&&!e.ask&&!RM)e.bee.hop();e.ask=t.say==='draw'&&s.cards.length===2;e.no=t.say==='stand';
        e.tag.classList.toggle('dealer',t.boss);e.tag.classList.toggle('act',t.act);
        if(e.html!==t.html){e.html=t.html;e.tag.innerHTML=t.html}});
      const mine=v.seats[me],n=mine?mine.cards.length:0;
      if(n>(sync.mine||0)&&!RM)for(let k=sync.mine||0;k<n;k++){const d=card();d.wait=k<2?k*.6+order(me):0;d.life=d.wait+.55;flying.push(d)}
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
        if(!e.open&&!RM&&now>e.blink){const end=now>e.blink+.13;e.bee.eyesSet(end?'open':'closed');if(end)e.blink=now+2.5+Math.random()*3}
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
          if(e.open){const back=Math.cos(e.deg)<-.25;e.bee.root.localToWorld(goal.set(0,back?1.34:1.02,back?.85:1.2));goal.addScaledVector(right,off*.43).addScaledVector(near,.1+k*.014);turn.copy(cm.quaternion);d.grp.scale.setScalar(1.22)}
          else{const lean=off*.46;goal.set(Math.sin(lean)*.31+off*.06,Math.cos(lean)*.31,k*.014).applyQuaternion(fan).add(P);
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
  /* peer data is untrusted: only numbers and flags are read, names come from the seat */
  function clean(v){if(!v||!PHASES.includes(v.phase)||!Array.isArray(v.seats))return null;
    return{phase:v.phase,dealer:num(v.dealer,-1),round:num(v.round),turn:num(v.turn,-1),cutter:num(v.cutter,-1),left:num(v.left),
      fx:v.fx&&(v.fx.k==='mix'||v.fx.k==='cut')?{k:v.fx.k,by:num(v.fx.by,-1),n:num(v.fx.n)}:null,
      seats:Array.from({length:SEATS},(_,i)=>{const s=v.seats[i];return s?{bot:!!s.bot,coins:num(s.coins),bet:num(s.bet),act:['draw','stand','cut'].includes(s.act)?s.act:'',done:!!s.done,in:!!s.in,delta:s.delta===null?null:num(s.delta),mixed:!!s.mixed,
        cards:Array.isArray(s.cards)?s.cards.slice(0,3).map(c=>Number.isInteger(c)&&c>=0&&c<52?c:-1):[]}:null})}}
  const sfx=(n,...a)=>{try{SFX[n](...a)}catch(e){}};
  const icon=(s,x,y,w)=>`<path transform="translate(${x} ${y}) scale(${w/24})" fill="${SUIT_COL[s]}" fill-rule="evenodd" d="${SUIT_D[s]}"/>`;
  const sym=s=>`<svg class="su" viewBox="0 0 24 24" role="img" aria-label="${SUIT_TH[s]}">${icon(s,0,0,24)}</svg>`;
  /* pip places: [column 0-2, height 0-1], the same pattern as a printed deck */
  const P4=[[0,0],[2,0],[0,1],[2,1]],P6=[...P4,[0,.5],[2,.5]],P8=[[0,0],[2,0],[0,1/3],[2,1/3],[0,2/3],[2,2/3],[0,1],[2,1]];
  const PIPS=[null,[[1,0],[1,1]],[[1,0],[1,.5],[1,1]],P4,[...P4,[1,.5]],P6,[...P6,[1,.25]],[...P6,[1,.25],[1,.75]],[...P8,[1,.5]],[...P8,[1,1/6],[1,5/6]]];
  const txt=(x,y,w,s,t)=>`<text x="${x}" y="${y}" font-size="${w}" fill="${SUIT_COL[s]}">${t}</text>`;
  const art=(k,x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="36 40 168 292" preserveAspectRatio="xMidYMin slice"><image href="cards/thumb/major-${ART[k]}.webp" width="240" height="420"/></svg><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#c9962f"/>`;
  function face(c){
    const s=Math.floor(c/13),r=c%13,t=RANK[r],idx=txt(r===9?6.8:6,11,r===9?8.5:11,s,t)+icon(s,2.5,13,7);
    /* big: my own cards, with the printed-deck pattern. mini: other players' small cards, just a large rank and suit.
       J Q K look the same at both sizes: a large letter over the picture */
    let big=idx+`<g transform="rotate(180 20 35)">${idx}</g>`,mini;
    if(r>9)big=mini=art(r-10,4,21,32,45)+txt(11,17,17,s,t)+icon(s,23,5,12);
    else{big+=r?PIPS[r].map(([col,h])=>icon(s,12+col*4.75,9.5+h*44,6.5)).join(''):icon(s,10,25,20);mini=txt(20,31,r===9?25:29,s,t)+icon(s,9,37,22)}
    return`<svg viewBox="0 0 40 70" role="img" aria-label="${t} ${SUIT_TH[s]}"><rect x="1.2" y="1.2" width="37.6" height="67.6" rx="3" fill="none" stroke="#c9962f" stroke-width=".8"/><g class="big">${big}</g><g class="mini">${mini}</g></svg>`}
  function table(){
    els=[];peeked=new Set();seenRound=-1;actsKey='';soundKey='';fxSeen=0;
    el.innerHTML=`<div class="pd-bar"><span class="pd-room"></span><button data-p="rules">กติกา</button><button data-p="menu">ออกจากโต๊ะ</button></div>
      <div class="pd-others"></div><div class="pd-mid" aria-live="polite"><span class="pd-msg"></span><span class="pd-time"></span></div><div class="pd-me"></div><div class="pd-acts"></div>`;
    const t=stage();el.classList.toggle('pd-3d',!!t);document.body.classList.toggle('pd-table',!!t);
    if(t){t.reset();el.querySelector('.pd-others').after(t.box)}fit()}
  const opened=(i,k,v)=>v.seats[i].cards[k]>=0&&(i!==me||v.phase==='show'||peeked.has(k));
  function result(i,v){
    const s=v.seats[i],boss=i===v.dealer&&v.phase!=='wait';
    const known=s.cards.length&&s.cards.every((c,k)=>opened(i,k,v)),r=known?rate(s.cards):null;
    let txt='';
    if(r)txt=`<b class="${r.cls>1?'sp':''}">${r.name}</b>${r.mult>1?`<em>${r.mult} เด้ง</em>`:''}`;
    else if((v.phase==='draw'||v.phase==='dealer')&&s.cards.length===3)txt='จั่วแล้ว';
    else if((v.phase==='draw'||v.phase==='dealer')&&s.done&&!boss&&s.in&&i!==me)txt='อยู่';
    if(s.in&&!boss&&s.bet&&!(v.phase==='show'&&i!==me))txt+=`<span class="bet">เดิมพัน ${s.bet}</span>`;
    if(v.phase==='show'&&s.delta!==null&&s.in)txt+=`<span class="${s.delta>0?'win':s.delta<0?'lose':'draw'}">${s.delta>0?'ได้ +'+s.delta:s.delta<0?'เสีย '+(-s.delta):'เสมอ'}</span>`;
    if(!s.in&&v.phase!=='wait')txt=alive(s)?'รอตาหน้า':'เหรียญหมด';
    return txt}
  const drawing=v=>v.phase==='draw'||v.phase==='dealer';
  const acting=(i,v)=>{const s=v.seats[i];return s.in&&(v.phase==='cut'&&v.turn===i||!s.done&&(v.phase==='bet'&&i!==v.dealer||drawing(v)&&v.turn===i))};
  const saying=(i,v)=>drawing(v)?v.turn===i?v.seats[i].act:'':v.phase==='cut'?v.turn===i?'cut':'':
    v.phase!=='bet'?'':v.cutter===i?'cut':v.fx&&v.fx.k==='mix'&&v.fx.by===i?'mix':'';
  const SAYS={draw:'✋ ขอจั่ว!',stand:'อยู่จ้า',cut:'✂️ ตัดไพ่',mix:'🔀 สับใหม่'};
  const tag=(i,v)=>{const s=v.seats[i],boss=i===v.dealer&&v.phase!=='wait';
    const say=saying(i,v);
    return{boss,act:acting(i,v),say,html:`${say?`<strong class="pd-say ${say}">${SAYS[say]}</strong>`:''}<b class="nm">${boss?'👑 ':''}${NAME[i]} · 🪙${s.coins}</b><div class="pd-res">${result(i,v)}</div>`}};
  function seat(i,v){
    const s=v.seats[i];let e=els[i];
    if(!s){if(e){e.box.remove();els[i]=null}return}
    const home=el.querySelector(i===me?'.pd-me':'.pd-others');
    if(!e){const box=document.createElement('div');box.className='pd-seat';box.style.order=i;box.style.setProperty('--c',COL[i]);
      box.innerHTML=`<div class="pd-who"></div><div class="pd-cards"></div><div class="pd-res"></div>`;e=els[i]={box,cards:[]};home.appendChild(box)}
    const boss=i===v.dealer&&v.phase!=='wait';e.box.classList.toggle('dealer',boss);
    e.box.classList.toggle('act',acting(i,v));
    e.box.querySelector('.pd-who').innerHTML=`<i></i><b>${i===me?'คุณ':NAME[i]}</b>${boss?'<em>👑 เจ้ามือ</em>':''}<span>🪙 ${s.coins}</span>`;
    const wrap=e.box.querySelector('.pd-cards');
    while(e.cards.length>s.cards.length)e.cards.pop().remove();
    s.cards.forEach((c,k)=>{let d=e.cards[k];
      if(!d){d=document.createElement('div');d.className='pc in';d.style.animationDelay=(k<2?k*.25+((i-v.dealer+SEATS-1)%SEATS)*.06:0)+'s';d.dataset.k=k;
        d.innerHTML='<div class="pcin"><div class="pcb"><img src="cards/back.webp" alt="ไพ่คว่ำ"></div><div class="pcf"></div></div>';wrap.appendChild(d);e.cards[k]=d;sfx('tick')}
      if(c>=0&&d.dataset.c!==String(c)){d.dataset.c=c;d.querySelector('.pcf').innerHTML=face(c)}
      d.classList.toggle('up',opened(i,k,v))});
    e.box.querySelector('.pd-res').innerHTML=result(i,v)}
  function show(v){
    if(!v||!el||!el.querySelector('.pd-acts'))return;
    v.end=v.left?Date.now()+v.left*1000:0;view=v;
    if(v.round!==seenRound){seenRound=v.round;peeked=new Set();for(const e of els)if(e){e.cards.forEach(d=>d.remove());e.cards=[]}}
    for(let i=0;i<SEATS;i++)if(!T||i===me)seat(i,v);
    const s=v.seats[me];if(!s)return;
    if(T)T.sync(v,i=>tag(i,v));
    const count=v.seats.filter(Boolean).length,boss=me===v.dealer,owner=!net||net.host;
    el.classList.toggle('pd-crowd',count>4);
    el.querySelector('.pd-room').innerHTML=net?`ห้อง <b>${net.code}</b> · ${count}/${SEATS} คน`:'เล่นกับคอม';
    const all=s.cards.every((c,k)=>opened(me,k,v)),mine=s.in&&!s.done&&!s.act&&drawing(v)&&v.turn===me;
    let msg='',acts='';
    const rich=v.seats.map((x,i)=>x&&alive(x)?i:-1).filter(i=>i>=0),done=v.phase==='show'&&count>1&&(rich.length<2||!net&&!rich.includes(me));
    const who=i=>i===me?'คุณ':NAME[i]||'',next='<button class="btn" data-p="next">ตาต่อไป</button>';
    if(v.fx&&v.fx.n!==fxSeen){fxSeen=v.fx.n;sfx('tick')}
    if(v.phase==='shuffle'&&soundKey!=='s'+v.round){soundKey='s'+v.round;for(let k=0;k<14;k++)setTimeout(()=>sfx('tick'),(k<7?700:1750)+k%7*80)}
    if(v.phase==='wait'){msg=owner?(count<2?'บอกรหัสห้องให้เพื่อน แล้วรอเข้ามา':'ครบแล้วกดเริ่มได้เลย'):'รอเจ้าของห้องกดเริ่ม';
      if(owner&&net)acts=`<button class="btn" data-p="start"${count<2?' disabled':''}>เริ่มเกม (${count} คน)</button>`}
    else if(done){msg=!net&&!rich.includes(me)?'เหรียญหมดแล้ว คุณแพ้ 💸':who(rich[0])+' ชนะทั้งโต๊ะ 🏆'+(owner?'':' · รอเจ้าของห้องเริ่มใหม่');
      if(owner)acts='<button class="btn" data-p="restart">เริ่มเกมใหม่</button>'}
    else if(!s.in){msg=alive(s)?'เข้าห้องแล้ว รอเริ่มตาหน้า':'เหรียญหมดแล้ว ตกรอบ นั่งดูได้จนจบเกม';if(owner&&v.phase==='show')acts=next}
    else if(v.phase==='shuffle')msg='แม่หมอกำลังสับไพ่ 🔀';
    else if(v.phase==='bet'){const note=v.cutter>=0?who(v.cutter)+' ขอตัดไพ่ ✂️':v.fx&&v.fx.k==='mix'?who(v.fx.by)+' สับใหม่แล้ว 🔀':'';
      acts=`<button class="btn ghost tool" data-p="cut" aria-label="ขอตัดไพ่"${v.cutter>=0?' disabled':''}>✂️ ตัด</button><button class="btn ghost tool" data-p="mix" aria-label="ขอสับไพ่ใหม่"${s.mixed?' disabled':''}>🔀 สับ</button>`;
      if(boss)msg='คุณเป็นเจ้ามือ รอทุกคนวางเดิมพัน';else if(s.done)msg='วางแล้ว รอคนอื่น';
      else{msg='วางเดิมพันเท่าไร';acts+=BETS.map(b=>`<button class="btn" data-p="bet" data-v="${b}"${b>s.coins?' disabled':''}>🪙 ${b}</button>`).join('')}
      if(note)msg=note+' · '+msg}
    else if(v.phase==='cut'){const t=v.seats[v.turn],cut=t&&t.act==='cut';
      if(v.turn===me&&!cut){msg='แตะกองไพ่ตรงจุดที่จะตัด';acts='<button class="pd-deck" data-p="cutat" aria-label="ตัดกองไพ่"></button>'}
      else msg=who(v.turn)+(cut?' ตัดไพ่แล้ว ✂️':' กำลังตัดไพ่ ✂️')}
    else if(v.phase==='deal'){msg='รอบแจกไพ่ · '+(all?'เดี๋ยวเริ่มรอบจั่ว':'แตะไพ่เพื่อเปิดดู');
      if(!all)acts='<button class="btn" data-p="open">เปิดไพ่</button>'}
    else if(drawing(v)){const t=v.seats[v.turn],say=t?saying(v.turn,v):'';
      msg='รอบจั่ว · '+(say?who(v.turn)+(say==='draw'?' ขอจั่ว ✋':' ไม่จั่ว ขออยู่'):mine?(all?'ตาคุณ จั่วเพิ่มไหม':'ตาคุณ แตะไพ่ดูก่อน'):'ตาของ'+who(v.turn));
      if(!all)acts='<button class="btn" data-p="open">เปิดไพ่</button>';
      else if(mine)acts='<button class="btn ghost" data-p="stand">อยู่</button><button class="btn" data-p="draw">ขอจั่ว</button>'}
    else{const d=s.delta;msg=d>0?`คุณได้ +${d} 🎉`:d<0?`คุณเสีย ${-d}`:'ตานี้เสมอตัว';acts=owner?next:'';if(!alive(s))msg+=' · เหรียญหมด ตกรอบ';
      const key=v.round+':'+d;if(key!==soundKey){soundKey=key;if(d>0)sfx('chord',523);else if(d<0)sfx('tone',220,.4,'triangle',.18,110)}}
    el.querySelector('.pd-msg').textContent=msg;
    if(acts!==actsKey){actsKey=acts;el.querySelector('.pd-acts').innerHTML=acts}
    step0()}
  const step0=()=>{const t=el.querySelector('.pd-time');if(t)t.textContent=view&&view.end?' · เหลือ '+Math.max(0,Math.ceil((view.end-Date.now())/1000))+' วิ':''};

  /* ---- menu, rules ---- */
  const RULES=`<p>แต้ม = เอาเลขรวมกันแล้วดูหลักหน่วย · A = 1 · 10, J, Q, K = 0 · รูป J = The Fool, Q = The Empress, K = The Emperor</p>
    <p><b>ลำดับมือ</b> ป๊อก 9 › ป๊อก 8 › ตอง › สเตรทฟลัช › เรียง › สามเหลือง (J Q K คละกัน) › แต้ม 9 ถึง 0</p>
    <p><b>เด้ง</b> (คูณเงิน) ดอกเดียวกันหรือคู่ 2 ใบ = 2 · สามใบดอกเดียวกัน = 3 · เรียง = 3 · สามเหลือง = 3 · สเตรทฟลัช = 5 · ตอง = 5</p>
    <p><b>2 รอบ</b> รอบแจกได้คนละ 2 ใบ · รอบจั่วถามทีละคน ขอได้อีก 1 ใบ เจ้ามือเป็นคนสุดท้าย</p>
    <p>ได้ป๊อกไม่ต้องจั่ว · ทุกคนหงายไพ่พร้อมกันตอนจบตา · เจ้ามือป๊อกคิดเงินทันที · แต้มเท่ากันเสมอ · เจ้ามือเปลี่ยนคนทุกตา</p>
    <p><b>ก่อนแจก</b> กด ✂️ ขอตัดไพ่ (ตาละ 1 คน) หรือ 🔀 ขอสับใหม่ (คนละครั้ง) · <b>เหรียญหมดคือตกรอบ</b> ไม่มีการเติม จ่ายได้ไม่เกินที่มี เหลือคนเดียวชนะ</p>
    <p>ดอกไพ่ ${[0,1,2,3].map(i=>sym(i)+' '+SUIT_TH[i]).join(' ')} · ใช้เหรียญในเกมเท่านั้น ไม่มีเงินจริง</p>`;
  function menu(msg){
    leave();G=null;view=null;document.body.classList.remove('pd-table');el.classList.remove('pd-3d','pd-crowd');fit();
    el.innerHTML=`<div class="pd-menu"><h3>ป๊อกเด้งไพ่ทาโรต์</h3><p>รอบแจกได้ 2 ใบ รอบจั่วขอเพิ่มได้ 1 ใบ แต้มใกล้ 9 กว่าเจ้ามือคือชนะ</p>${msg?`<p class="err">${msg}</p>`:''}
      <button class="btn" data-p="solo">เล่นกับคอม</button><button class="btn" data-p="host">สร้างห้องเล่นกับเพื่อน (2-6 คน)</button>
      <div class="pd-join"><input inputmode="numeric" maxlength="4" placeholder="รหัส" aria-label="รหัสห้อง"><button class="btn ghost" data-p="join">เข้าห้อง</button></div>
      <details><summary>กติกา</summary>${RULES}</details></div>`}
  function waiting(t){document.body.classList.remove('pd-table');el.classList.remove('pd-3d','pd-crowd');fit();el.innerHTML=`<div class="pd-menu"><h3>${t}</h3><button class="btn ghost" data-p="menu">ยกเลิก</button></div>`}
  function solo(){leave();G=newGame();me=0;G.seats[0]=newSeat();for(let i=1;i<4;i++)G.seats[i]=newSeat(true);table();startRound(1)}

  /* ---- rooms ---- */
  function leave(){const n=net;if(!n)return;net=null;clearInterval(n.hb);clearTimeout(n.to);
    for(const c of n.host?n.conns.values():[n.conn])if(c&&c.open)c.send({t:n.host?'end':'bye'});
    const off=()=>{try{n.peer&&n.peer.destroy()}catch(e){}};if(n.ready)setTimeout(off,250);else off()}/* the short wait lets the goodbye go out */
  function peerFor(n,id){const p=id?new Peer(id):new Peer();n.peer=p;p.on('disconnected',()=>{if(net===n&&!p.destroyed)try{p.reconnect()}catch(e){}});return p}
  function drop(n,k){const c=n.conns.get(k);if(net!==n||!c)return;n.conns.delete(k);try{c.close()}catch(e){}
    const wasDealer=k===G.dealer,gone=G.seats[k];if(gone&&gone.cid)G.ledger.set(gone.cid,gone.coins);G.seats[k]=null;toast(NAME[k]+' ออกจากห้อง');
    if(G.phase==='wait'||G.phase==='show')return change();
    /* no coins move before the round is settled, so a round without its dealer is simply dealt again */
    if(wasDealer)return startRound();
    advance()}
  function beat(n){n.hb=setInterval(()=>{if(net!==n)return;const now=Date.now();
    if(n.host){for(const[k,c]of n.conns){if(now-c.seen>20000)drop(n,k);else if(c.open)c.send({t:'ping'})}}
    else if(n.conn){if(now-n.conn.seen>20000)menu('หลุดจากห้อง สัญญาณหายไป');else if(n.conn.open)n.conn.send({t:'ping'})}},4000)}
  function host(tries=0){
    leave();const n=net={host:true,conns:new Map(),code:String(1000+Math.floor(Math.random()*9000))};waiting('กำลังสร้างห้อง…');
    loadPeer().then(()=>{if(net!==n)return;const p=peerFor(n,PID+n.code);
      p.on('open',()=>{if(net!==n||n.ready)return;n.ready=true;clearTimeout(n.to);beat(n);G=newGame();me=0;G.seats[0]=newSeat();table();change()});
      p.on('connection',c=>{let k=-1;
        c.on('data',m=>{if(net!==n||!m)return;c.seen=Date.now();
          if(m.t==='hello'){if(k>=0||!G)return;
            const bye=t=>{c.send({t});setTimeout(()=>c.close(),500)};
            if(m.b!==BUILD)return bye('old');
            k=G.seats.findIndex((s,i)=>i>0&&!s);if(k<0)return bye('full');
            /* leaving and coming back keeps the same coins, so a new join is not a top-up */
            const x=G.seats[k]=newSeat(),id=typeof m.id==='string'?m.id.slice(0,40):'';
            if(id&&!G.seats.some(o=>o&&o.cid===id)){x.cid=id;if(G.ledger.has(id))x.coins=G.ledger.get(id)}
            n.conns.set(k,c);c.send({t:'welcome',you:k});sfx('pop');return change()}
          if(k<0||n.conns.get(k)!==c)return;
          if(m.t==='bye')drop(n,k);else if(m.t==='bet')act(k,'bet',m.v);else if(['draw','stand','cut','mix'].includes(m.t))act(k,m.t);else if(m.t==='cutat')act(k,m.t,m.v)});
        c.on('close',()=>{if(net===n&&k>=0&&n.conns.get(k)===c)drop(n,k)})});
      p.on('error',e=>{if(net!==n||n.ready)return;if(e.type==='unavailable-id'&&tries<4)host(tries+1);else menu('สร้างห้องไม่สำเร็จ ลองใหม่อีกครั้ง')});
      n.to=setTimeout(()=>{if(net===n&&!n.ready)menu('ต่อเน็ตไม่สำเร็จ ลองใหม่อีกครั้ง')},15000)
    }).catch(()=>{if(net===n)menu('โหลดระบบห้องไม่สำเร็จ เช็กอินเทอร์เน็ต')})}
  function deviceId(){const make=()=>Array.from(crypto.getRandomValues(new Uint32Array(3)),x=>x.toString(36)).join('');
    try{let v=localStorage.getItem('buzz-pd-id');if(!v)localStorage.setItem('buzz-pd-id',v=make());return v}catch(e){return deviceId.v||(deviceId.v=make())}}
  function join(code){
    if(!/^\d{4}$/.test(code))return menu('ใส่รหัสให้ครบ 4 ตัว');
    leave();const n=net={host:false,code};waiting('กำลังเข้าห้อง '+code+'…');
    loadPeer().then(()=>{if(net!==n)return;const p=peerFor(n);
      p.on('open',()=>{if(net!==n||n.conn)return;const c=n.conn=p.connect(PID+code,{reliable:true,serialization:'json'});
        c.on('open',()=>{if(net!==n)return;c.seen=Date.now();c.send({t:'hello',b:BUILD,id:deviceId()});beat(n)});
        c.on('data',m=>{if(net!==n||!m)return;c.seen=Date.now();
          if(m.t==='welcome'){n.ready=true;clearTimeout(n.to);me=Number.isInteger(m.you)&&m.you>0&&m.you<SEATS?m.you:1;table()}
          else if(m.t==='view'){if(n.ready)show(clean(m.v))}
          else if(m.t==='full')menu('ห้องเต็มแล้ว (6 คน)');
          else if(m.t==='old')menu('เวอร์ชันไม่ตรงกับเจ้าของห้อง รีเฟรชหน้าทั้งสองเครื่องแล้วลองใหม่');
          else if(m.t==='end')menu('เจ้าของห้องปิดห้องแล้ว')});
        c.on('close',()=>{if(net===n)menu('หลุดจากห้อง')})});
      p.on('error',e=>{if(net!==n||n.ready)return;menu(e.type==='peer-unavailable'?'ไม่พบห้อง '+code:'เข้าห้องไม่สำเร็จ ลองใหม่อีกครั้ง')});
      n.to=setTimeout(()=>{if(net===n&&!n.ready)menu('เชื่อมกับห้องไม่ได้ ลองเปลี่ยนเน็ตแล้วเข้าใหม่')},15000)
    }).catch(()=>{if(net===n)menu('โหลดระบบห้องไม่สำเร็จ เช็กอินเทอร์เน็ต')})}

  /* ---- input ---- */
  function send(a,v){if(net&&!net.host){if(net.conn&&net.conn.open)net.conn.send({t:a,v})}else if(G)act(me,a,v)}
  function click(e){
    const card=e.target.closest('.pd-me .pc'),b=e.target.closest('button');
    if(card&&view){const k=+card.dataset.k;if(!peeked.has(k)){peeked.add(k);sfx('pop');show({...view,left:view.end?Math.max(1,Math.ceil((view.end-Date.now())/1000)):0})}return}
    if(!b||!b.dataset.p)return;e.stopPropagation();SFX.init();sfx('pop');const a=b.dataset.p;
    if(a==='solo')solo();else if(a==='host')host();else if(a==='join')join(el.querySelector('input').value.trim());else if(a==='menu')menu();
    else if(a==='rules'){const o=el.querySelector('.pd-rules');if(o)o.remove();else el.insertAdjacentHTML('beforeend',`<div class="pd-rules"><h3>กติกา</h3>${RULES}<button class="btn" data-p="rules">ปิด</button></div>`)}
    else if(a==='start'){if(G&&G.phase==='wait')startRound(0)}else if(a==='next'){if(G&&G.phase==='show')startRound()}else if(a==='restart'){if(G&&G.phase==='show'&&over())restart()}
    else if(a==='cut'||a==='mix')send(a);
    else if(a==='cutat'){const r=b.getBoundingClientRect();send(a,e.clientX?Math.max(1,Math.min(51,Math.round((e.clientX-r.left)/r.width*52))):1+below(51))}
    else if(a==='open'){if(view){view.seats[me].cards.forEach((_,k)=>peeked.add(k));show({...view,left:view.end?Math.max(1,Math.ceil((view.end-Date.now())/1000)):0})}}
    else if(a==='bet')send('bet',+b.dataset.v);else if(a==='draw'||a==='stand')send(a)}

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
  .pcf>svg{display:block;width:100%;height:100%}.pcf text{font-family:var(--ft);font-weight:700;text-anchor:middle;letter-spacing:-.5px}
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
  return{open,close,fit,key,rate,cmp}}
window.PD=pokDengGame();

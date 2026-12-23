/* Buzz Tarot · cardgames.js — the rules of the five games at the card table (cardtable.js draws them). No DOM here.
   One side is the authority: it keeps G, moves it on with step() and act(), and sends each seat its own view().
   A card is 0-51: suit = c/13, rank = c%13 (0 = A ... 12 = K). In-game coins only.
   t = {G, online, change()} — online turns the turn timers on. */
if(typeof BUILD==='undefined'||BUILD!=='0d324cfd55'){window.__stale=1;throw new Error('booth file is from a newer deploy; reloading')}
function cardGames(){
  const SEATS=6,START=1000,BETS=[10,50,100],SB=10,BB=20;
  const WAIT={bet:20,cut:12,draw:15,dealer:15,show:12,play:25,look:12};
  /* how long the deal is on show, a call stays up before the card comes, and the new card is looked at */
  const SHUFFLE=2900,DEAL=4500,SAY=1100,GOT=900,CUT=1300;

  /* ---- cards ---- */
  function below(n){const u=new Uint32Array(1),lim=4294967296-4294967296%n;do crypto.getRandomValues(u);while(u[0]>=lim);return u[0]%n}
  const mixUp=d=>{for(let i=d.length-1;i>0;i--){const j=below(i+1);[d[i],d[j]]=[d[j],d[i]]}return d};
  const shuffled=()=>mixUp([...Array(52).keys()]);
  const pip=c=>{const r=c%13;return r<9?r+1:0};
  const high=c=>c%13||13; /* 1..13 with A on top: 2 = 1 ... K = 12, A = 13 */
  const sameSuit=h=>h.every(c=>Math.floor(c/13)===Math.floor(h[0]/13));
  /* top card of a three-card run, 0 if it is not one; A-2-3 and Q-K-A both count */
  const run3=h=>{const v=h.map(c=>c%13+1).sort((a,b)=>a-b);return v[1]===v[0]+1&&v[2]===v[1]+1?v[2]:v[0]===1&&v[1]===12&&v[2]===13?14:0};
  const cmp=(a,b)=>Math.sign(a.cls-b.cls||a.key-b.key);

  /* ป๊อกเด้ง · cls: 6 ป๊อก · 5 ตอง · 4 สเตรทฟลัช · 3 เรียง · 2 สามเหลือง · 1 แต้ม. key breaks ties inside a class, mult is the เด้ง */
  function ratePok(h){
    const rk=h.map(c=>c%13),flush=sameSuit(h),pts=h.reduce((a,c)=>a+pip(c),0)%10,label=pts?pts+' แต้ม':'บอด';
    if(h.length===2){const mult=flush||rk[0]===rk[1]?2:1;return pts>=8?{cls:6,key:pts,mult,name:'ป๊อก '+pts}:{cls:1,key:pts,mult,name:label}}
    if(rk[0]===rk[1]&&rk[1]===rk[2])return{cls:5,key:rk[0]||13,mult:5,name:'ตอง'};
    const top=run3(h);
    if(top)return flush?{cls:4,key:top,mult:5,name:'สเตรทฟลัช'}:{cls:3,key:top,mult:3,name:'เรียง'};
    if(rk.every(r=>r>=10))return{cls:2,key:0,mult:3,name:'สามเหลือง'};
    return{cls:1,key:pts,mult:flush?3:1,name:label}}
  /* เก้าเก · cls: 6 ตอง · 5 สเตรทฟลัช · 4 เซียน · 3 เรียง · 2 สี · 1 แต้ม */
  function rateGao(h){
    const rk=h.map(c=>c%13),flush=sameSuit(h),top=run3(h),pts=h.reduce((a,c)=>a+pip(c),0)%10;
    if(rk[0]===rk[1]&&rk[1]===rk[2])return{cls:6,key:high(h[0]),mult:5,name:'ตอง'};
    if(top&&flush)return{cls:5,key:top,mult:5,name:'สเตรทฟลัช'};
    if(rk.every(r=>r>=10))return{cls:4,key:Math.max(...rk),mult:3,name:'เซียน'};
    if(top)return{cls:3,key:top,mult:3,name:'เรียง'};
    if(flush)return{cls:2,key:Math.max(...h.map(high)),mult:2,name:'สี'};
    return{cls:1,key:pts,mult:1,name:pts===9?'เก้า':pts?pts+' แต้ม':'บอด'}}
  /* แบล็กแจ็ก: A counts 11 while that does not go over 21 */
  function count21(h){let n=0,a=0;for(const c of h){const r=c%13;n+=r>9?10:r+1;if(!r)a++}const soft=a>0&&n+10<=21;return{total:soft?n+10:n,soft}}
  const natural=h=>h.length===2&&count21(h).total===21;
  /* โป๊กเกอร์: score of exactly five cards, bigger wins. Category is score / 15^5 */
  const POKER=['ไพ่สูง','หนึ่งคู่','สองคู่','ตอง','เรียง','สี','ฟูลเฮาส์','โฟร์การ์ด','เรียงสี'],STEP=759375;
  function five(h){
    const v=h.map(c=>c%13||13).map(x=>x+1),flush=sameSuit(h),n={};for(const x of v)n[x]=(n[x]||0)+1;
    const g=Object.keys(n).map(Number).sort((a,b)=>n[b]-n[a]||b-a),s=[...v].sort((a,b)=>b-a);
    let top=g.length===5&&s[0]-s[4]===4?s[0]:0;if(g.length===5&&s[0]===14&&s[1]===5)top=5;
    const cat=top&&flush?8:n[g[0]]===4?7:n[g[0]]===3&&n[g[1]]===2?6:flush?5:top?4:n[g[0]]===3?3:n[g[0]]===2&&n[g[1]]===2?2:n[g[0]]===2?1:0;
    const k=top?[top]:g;let score=cat;for(let i=0;i<5;i++)score=score*15+(k[i]||0);return score}
  /* best five out of five, six or seven */
  function best(h){
    let top=0;const pick=[];
    const go=from=>{if(pick.length===5){top=Math.max(top,five(pick));return}for(let i=from;i<=h.length-(5-pick.length);i++){pick.push(h[i]);go(i+1);pick.pop()}};
    go(0);return top}
  function pokerName(h){
    if(h.length<5)return h.length===2&&h[0]%13===h[1]%13?POKER[1]:'';
    const s=best(h),cat=Math.floor(s/STEP);return cat===8&&Math.floor(s/50625)%15===14?'รอยัลสเตรทฟลัช':POKER[cat]}

  /* ---- shared by every game ---- */
  const newSeat=bot=>({bot:!!bot,coins:START,hand:[],bet:0,act:'',done:false,in:false,delta:null,at:0,mixed:false,cid:'',fold:false,allin:false,acted:false,total:0,from:START,place:0});
  const newGame=id=>({game:id,phase:'wait',seats:Array(SEATS).fill(null),dealer:-1,round:0,turn:-1,at:0,deck:[],end:0,cutter:-1,fx:null,fxn:0,ledger:new Map(),board:[],cur:0,raise:0,street:0,dead:[],note:null,out:0,busy:false});
  const taken=G=>G.seats.map((s,i)=>s?i:-1).filter(i=>i>=0);
  /* seats in turn order, starting on the dealer's left */
  const inOrder=G=>taken(G).filter(i=>G.seats[i].in).sort((a,b)=>((a-G.dealer+SEATS-1)%SEATS)-((b-G.dealer+SEATS-1)%SEATS));
  const players=G=>taken(G).filter(i=>i!==G.dealer&&G.seats[i].in);
  const think=()=>Date.now()+500+Math.random()*1100;
  function setPhase(t,p,wait=p){const G=t.G;G.phase=p;G.turn=-1;G.busy=false;G.end=t.online&&WAIT[wait]?Date.now()+WAIT[wait]*1000:0;for(const s of G.seats)if(s)s.at=think()}
  const effect=(t,k,by)=>{t.G.fx={k,by,n:++t.G.fxn}};
  const enough=(game,t)=>{const G=t.G,all=taken(G),live=all.filter(i=>game.alive(G.seats[i]));
    if(!t.online&&all.length&&!game.alive(G.seats[0]))return false;return live.length>=game.need};
  const over=(game,t)=>taken(t.G).length>=game.need&&!enough(game,t);
  /* a new round: fresh hands, the deck shuffled where the table can see it */
  function start(game,t,first){
    const G=t.G,all=taken(G);if(all.length<game.need){setPhase(t,'wait');return t.change()}
    for(const i of all){const x=G.seats[i];Object.assign(x,{hand:[],bet:0,act:'',done:false,in:game.alive(x),mixed:false,delta:null,fold:false,allin:false,acted:false,total:0,from:x.coins,place:0})}
    Object.assign(G,{cutter:-1,fx:null,board:[],cur:0,raise:0,street:0,dead:[],note:null,out:0});
    if(over(game,t)){setPhase(t,'show');G.end=0;return t.change()}
    const live=all.filter(i=>G.seats[i].in);
    G.dealer=game.house?-1:first!==undefined&&live.includes(first)?first:live.find(i=>i>G.dealer)??live[0];G.round++;
    G.deck=game.deck();setPhase(t,'shuffle');G.at=Date.now()+SHUFFLE;t.change()}
  function restart(game,t){const G=t.G;G.ledger.clear();for(const i of taken(G))G.seats[i].coins=START;G.dealer=-1;start(game,t,0)}
  /* what one seat may see; each game says which cards are open to whom */
  function view(game,t,k){const G=t.G;return{game:G.game,phase:G.phase,dealer:G.dealer,round:G.round,turn:G.turn,cutter:G.cutter,fx:G.fx,cur:G.cur,raise:G.raise,street:G.street,
    pot:G.seats.reduce((a,s)=>a+(s?s.total:0),0)+G.dead.reduce((a,x)=>a+x,0),board:game.board?game.board(G):[],note:game.note?game.note(G,k):null,
    left:G.end?Math.ceil((G.end-Date.now())/1000):0,
    seats:G.seats.map((s,i)=>s&&{bot:s.bot,coins:s.coins,bet:s.bet,act:s.act,done:s.done,in:s.in,delta:s.delta,mixed:s.mixed,acted:s.acted,fold:s.fold,allin:s.allin,place:s.place,
      cards:s.hand.map(c=>i===k||game.open(G,i)?c:-1)})}}

  /* ---- games with a stake: shuffle, put coins down, maybe a cut, then the deal ---- */
  function openBets(t){const G=t.G;setPhase(t,'bet');if(G.dealer>=0)G.seats[G.dealer].done=true;
    /* against the computer the bees wait a little when I deal, so I have time to ask for a cut or a shuffle */
    if(!t.online&&G.dealer>=0&&!G.seats[G.dealer].bot)for(const i of players(G)){const x=G.seats[i];if(x.bot)x.at=Date.now()+3500+Math.random()*1500}
    t.change()}
  function cutOrDeal(game,t){const G=t.G,c=G.seats[G.cutter];if(!c||!c.in)return game.deal(t);setPhase(t,'cut');G.turn=G.cutter;t.change()}
  /* true when the move belonged to the betting part */
  function betAct(game,t,i,a,v){
    const G=t.G,s=G.seats[i];
    /* anyone at the table may ask before the deal: one cut a round, one shuffle each */
    if(a==='cut'){if(G.phase==='bet'&&G.cutter<0){G.cutter=i;t.change()}return true}
    if(a==='mix'){if(G.phase==='bet'&&!s.mixed){s.mixed=true;G.deck=game.deck();effect(t,'mix',i);t.change()}return true}
    if(a==='cutat'){if(G.phase==='cut'&&G.turn===i&&!s.act&&Number.isInteger(v)&&v>=1&&v<=51){
      G.deck=[...G.deck.slice(v),...G.deck.slice(0,v)];s.act='cut';G.end=0;G.at=Date.now()+CUT;effect(t,'cut',i);t.change()}return true}
    if(a==='bet'){if(G.phase==='bet'&&!s.done&&i!==G.dealer&&BETS.includes(v)&&v<=s.coins){s.bet=v;s.done=true;advanceBet(game,t)}return true}
    return false}
  function advanceBet(game,t){const G=t.G,p=players(G);if(!p.length){setPhase(t,'wait');return t.change()}
    if(p.every(i=>G.seats[i].done))return cutOrDeal(game,t);t.change()}
  /* true while the round is still before the deal */
  function betStep(game,t,now,late){
    const G=t.G;
    if(G.phase==='shuffle'){if(now>G.at)openBets(t);return true}
    if(G.phase==='bet'){for(const i of taken(G)){const s=G.seats[i];
      if(!s.in||s.done||i===G.dealer||!(late||s.bot&&now>s.at))continue;
      const can=BETS.filter(b=>b<=s.coins);betAct(game,t,i,'bet',s.bot?can[below(can.length)]:BETS[0]);if(G.phase!=='bet')break}return true}
    if(G.phase==='cut'){const s=G.seats[G.turn];
      if(s&&s.act){if(now>G.at)game.deal(t)}else if(s&&(late||s.bot&&now>s.at))betAct(game,t,G.turn,'cutat',1+below(51));return true}
    return false}
  const dealRound=(G,n)=>{for(let k=0;k<n;k++)for(const i of inOrder(G))G.seats[i].hand.push(G.deck.pop())};
  /* losers pay the dealer first, then the dealer pays winners from the left; nobody pays more than they hold */
  function payDealer(t,rate){
    const G=t.G,d=G.seats[G.dealer],dr=rate(d.hand),res=inOrder(G).filter(i=>i!==G.dealer).map(i=>{const x=G.seats[i],r=rate(x.hand);return{x,c:cmp(r,dr),mult:r.mult}});
    d.delta=0;
    const move=(x,n)=>{x.delta=n;x.coins+=n;d.coins-=n;d.delta-=n};
    for(const{x,c}of res)if(c<=0)move(x,c?-Math.min(x.coins,x.bet*dr.mult):0);
    for(const{x,c,mult}of res)if(c>0)move(x,Math.min(d.coins,x.bet*mult))}
  function show(game,t){setPhase(t,'show');if(over(game,t))t.G.end=0;t.change()}
  /* a leaver in a dealer game: no coins move before settling, so a round without its dealer is simply dealt again */
  const dealerGone=(game,t,wasDealer)=>{const G=t.G;if(G.phase==='wait'||G.phase==='show')return true;if(wasDealer){start(game,t);return true}
    if(!players(G).length){setPhase(t,'wait');t.change();return true}return false};

  /* ================= ป๊อกเด้ง ================= */
  const pok={id:'pok',name:'ป๊อกเด้ง',blurb:'แต้มใกล้ 9 กว่าเจ้ามือคือชนะ',need:2,bots:3,peek:true,deck:shuffled,rate:ratePok,
    alive:s=>s.coins>=BETS[0],
    open:G=>G.phase==='show',
    isPok:s=>s.hand.length===2&&ratePok(s.hand).cls===6,
    deal(t){const G=t.G;for(const x of G.seats)if(x)x.act='';dealRound(G,2);setPhase(t,'deal');G.at=Date.now()+DEAL;t.change()},
    /* round 2: each seat in turn asks for a card or stays, the dealer last */
    drawRound(t){const G=t.G;
      if(pok.isPok(G.seats[G.dealer]))return pok.settle(t);
      for(const i of players(G))G.seats[i].done=pok.isPok(G.seats[i]);
      G.seats[G.dealer].done=false;pok.next(t)},
    next(t){const G=t.G,p=players(G);if(!p.length){setPhase(t,'wait');return t.change()}
      let i=inOrder(G).find(i=>i!==G.dealer&&!G.seats[i].done);
      if(i===undefined){if(p.every(i=>pok.isPok(G.seats[i])))return pok.settle(t);i=G.dealer}
      setPhase(t,i===G.dealer?'dealer':'draw');G.turn=i;t.change()},
    settle(t){payDealer(t,ratePok);show(pok,t)},
    answer(t){const G=t.G,s=G.seats[G.turn];
      if(s.act==='draw'&&s.hand.length===2){s.hand.push(G.deck.pop());G.at=Date.now()+GOT;return t.change()}
      s.done=true;s.act='';if(G.turn===G.dealer)return pok.settle(t);pok.next(t)},
    botDraws(s){const p=ratePok(s.hand).key;return p<=4||p===5&&Math.random()<.5},
    act(t,i,a,v){const G=t.G,s=G.seats[i];if(!s||!s.in||betAct(pok,t,i,a,v))return;
      if(s.done||a!=='draw'&&a!=='stand'||G.phase!=='draw'&&G.phase!=='dealer'||G.turn!==i||s.act)return;
      /* say it first, so the table sees who is asking; the card follows in step() */
      s.act=a;G.end=0;G.at=Date.now()+SAY;t.change()},
    step(t,now,late){const G=t.G;if(betStep(pok,t,now,late))return;
      if(G.phase==='deal'){if(now>G.at)pok.drawRound(t)}
      else if(G.phase==='draw'||G.phase==='dealer'){const s=G.seats[G.turn];
        if(s&&s.act){if(now>G.at)pok.answer(t)}
        else if(s&&(late||s.bot&&now>s.at))pok.act(t,G.turn,s.bot&&pok.botDraws(s)?'draw':'stand')}},
    left(t,k,wasDealer){const G=t.G;if(dealerGone(pok,t,wasDealer))return t.change();
      if(G.phase==='bet')return advanceBet(pok,t);
      if(G.phase==='cut'&&!G.seats[G.turn])return pok.deal(t);
      if((G.phase==='draw'||G.phase==='dealer')&&!G.seats[G.turn])return pok.next(t);
      t.change()}};

  /* ================= ไพ่เก้าเก ================= */
  const gao={id:'gao',name:'ไพ่เก้าเก',blurb:'ถือ 3 ใบ เทียบว่าใครใหญ่กว่าเจ้ามือ',need:2,bots:3,peek:true,deck:shuffled,rate:rateGao,
    alive:s=>s.coins>=BETS[0],
    open:(G,i)=>G.phase==='show'||G.phase==='deal'&&G.seats[i].done,
    deal(t){const G=t.G;for(const x of G.seats)if(x){x.act='';x.done=false}dealRound(G,3);setPhase(t,'deal','look');
      for(const i of inOrder(G)){const x=G.seats[i];if(x.bot)x.at=Date.now()+2000+Math.random()*2500}t.change()},
    settle(t){payDealer(t,rateGao);show(gao,t)},
    check(t){const G=t.G;if(inOrder(G).every(i=>G.seats[i].done)){G.end=0;G.busy=true;G.at=Date.now()+SAY}t.change()},
    act(t,i,a,v){const G=t.G,s=G.seats[i];if(!s||!s.in||betAct(gao,t,i,a,v))return;
      if(a==='reveal'&&G.phase==='deal'&&!s.done){s.done=true;gao.check(t)}},
    step(t,now,late){const G=t.G;if(betStep(gao,t,now,late))return;
      if(G.phase!=='deal')return;
      if(G.busy){if(now>G.at)gao.settle(t);return}
      for(const i of inOrder(G)){const s=G.seats[i];if(!s.done&&(late||s.bot&&now>s.at))gao.act(t,i,'reveal');if(G.busy)break}},
    left(t,k,wasDealer){const G=t.G;if(dealerGone(gao,t,wasDealer))return t.change();
      if(G.phase==='bet')return advanceBet(gao,t);
      if(G.phase==='cut'&&!G.seats[G.turn])return gao.deal(t);
      if(G.phase==='deal')return gao.check(t);
      t.change()}};

  /* ================= แบล็กแจ็ก: everyone against แม่หมอ ================= */
  const bj={id:'bj',name:'แบล็กแจ็ก',blurb:'ดวลกับแม่หมอ ใกล้ 21 กว่าโดยไม่เกินคือชนะ',need:1,bots:3,house:true,deck:shuffled,
    alive:s=>s.coins>=BETS[0],
    open:()=>true,
    board:G=>G.board.map((c,k)=>k===1&&G.phase!=='house'&&G.phase!=='show'?-1:c),
    deal(t){const G=t.G;for(const x of G.seats)if(x){x.act='';x.done=false}
      dealRound(G,2);G.board=[G.deck.pop(),G.deck.pop()];setPhase(t,'deal');G.at=Date.now()+DEAL*.7;t.change()},
    next(t){const G=t.G,i=inOrder(G).find(i=>!G.seats[i].done);
      if(i===undefined){setPhase(t,'house');G.at=Date.now()+SAY;return t.change()}
      setPhase(t,'play');G.turn=i;t.change()},
    settle(t){const G=t.G,d=count21(G.board).total,dn=natural(G.board);
      for(const i of inOrder(G)){const x=G.seats[i],m=count21(x.hand).total,n=natural(x.hand);
        const win=m>21?-1:n||dn?Number(n)-Number(dn):d>21?1:Math.sign(m-d);
        x.delta=win>0?(n?x.bet*3/2:x.bet):win<0?-x.bet:0;x.coins+=x.delta}
      show(bj,t)},
    answer(t){const G=t.G,s=G.seats[G.turn],a=s.act;
      if((a==='hit'||a==='double')&&!s.busyCard){if(a==='double')s.bet*=2;s.hand.push(G.deck.pop());s.busyCard=true;G.at=Date.now()+GOT;return t.change()}
      s.busyCard=false;s.act='';
      if(a==='hit'&&count21(s.hand).total<21){s.at=think();G.end=t.online?Date.now()+WAIT.play*1000:0;return t.change()}
      s.done=true;bj.next(t)},
    botMove(G,s){const{total,soft}=count21(s.hand),up=G.board[0]%13,weak=up>=1&&up<=5;
      if(s.hand.length===2&&(total===10||total===11)&&s.coins>=s.bet*2)return'double';
      return total<(soft?18:weak?13:17)?'hit':'stand'},
    act(t,i,a,v){const G=t.G,s=G.seats[i];if(!s||!s.in||betAct(bj,t,i,a,v))return;
      if(G.phase!=='play'||G.turn!==i||s.act||s.done)return;
      if(a!=='hit'&&a!=='stand'&&!(a==='double'&&s.hand.length===2&&s.coins>=s.bet*2))return;
      s.act=a;G.end=0;G.at=Date.now()+SAY*.7;t.change()},
    step(t,now,late){const G=t.G;if(betStep(bj,t,now,late))return;
      if(G.phase==='deal'){if(now>G.at){
        if(natural(G.board))return bj.settle(t);
        for(const i of inOrder(G))G.seats[i].done=natural(G.seats[i].hand);bj.next(t)}}
      else if(G.phase==='play'){const s=G.seats[G.turn];
        if(s&&s.act){if(now>G.at)bj.answer(t)}
        else if(s&&(late||s.bot&&now>s.at))bj.act(t,G.turn,s.bot?bj.botMove(G,s):'stand')}
      else if(G.phase==='house'&&now>G.at){
        /* แม่หมอ draws to 17, and not at all if everyone is already over */
        const need=inOrder(G).some(i=>count21(G.seats[i].hand).total<=21);
        if(need&&count21(G.board).total<17){G.board.push(G.deck.pop());G.at=Date.now()+GOT;return t.change()}
        bj.settle(t)}},
    left(t){const G=t.G;if(G.phase==='wait'||G.phase==='show')return t.change();
      if(!inOrder(G).length){setPhase(t,'wait');return t.change()}
      if(G.phase==='bet')return advanceBet(bj,t);
      if(G.phase==='cut'&&!G.seats[G.turn])return bj.deal(t);
      if(G.phase==='play'&&!G.seats[G.turn])return bj.next(t);
      t.change()}};

  /* ================= โป๊กเกอร์ (Texas Hold'em, no limit) ================= */
  const live=G=>inOrder(G).filter(i=>!G.seats[i].fold);
  const put=(s,n)=>{n=Math.min(n,s.coins);s.coins-=n;s.bet+=n;s.total+=n;if(!s.coins)s.allin=true};
  /* first seat after `from`, going round the table, that still has a decision to make */
  const after=(G,from,ok)=>{for(let k=1;k<=SEATS;k++){const i=(from+k)%SEATS,s=G.seats[i];if(s&&s.in&&ok(s))return i}return-1};
  const waiting=(G,s)=>!s.fold&&!s.allin&&(!s.acted||s.bet<G.cur);
  const poker={id:'poker',name:'โป๊กเกอร์',blurb:'Texas Hold\'em ไพ่ในมือ 2 ใบ ผสมกองกลาง 5 ใบ',need:2,bots:3,deck:shuffled,
    alive:s=>s.coins>0,
    open:(G,i)=>(G.phase==='run'||G.phase==='show'&&G.street===4)&&!G.seats[i].fold,
    board:G=>G.board.slice(),
    deal(t){const G=t.G;dealRound(G,2);
      const order=inOrder(G),two=order.length===2,sb=two?G.dealer:order[0],bb=two?order[0]:order[1];
      put(G.seats[sb],SB);put(G.seats[bb],BB);G.cur=BB;G.raise=BB;G.blinds=[sb,bb];
      setPhase(t,'play');poker.turn(t,bb)},
    /* give the turn to the next seat that owes a decision, or close the betting round */
    turn(t,from){const G=t.G;
      if(live(G).length<2)return poker.fold(t);
      const can=live(G).filter(i=>!G.seats[i].allin),i=after(G,from,s=>waiting(G,s));
      if(i<0||can.length===1&&G.seats[can[0]].bet>=G.cur)return poker.street(t);
      setPhase(t,'play');G.turn=i;t.change()},
    street(t){const G=t.G;
      for(const s of G.seats)if(s){s.bet=0;s.acted=false;s.act=''}G.cur=0;G.raise=BB;
      if(G.street===3)return poker.showdown(t);
      G.street++;for(let k=G.street===1?3:1;k>0;k--)G.board.push(G.deck.pop());
      /* nobody left to bet: the hands go face up and the rest of the board is run out */
      if(live(G).filter(i=>!G.seats[i].allin).length<2){setPhase(t,'run');G.at=Date.now()+DEAL*.4;return t.change()}
      setPhase(t,'play');poker.turn(t,G.dealer)},
    /* everyone else gave up: the pot goes over and no hand is shown */
    fold(t){const G=t.G,w=live(G)[0],pot=view(poker,t,-1).pot;
      if(w!==undefined)G.seats[w].coins+=pot;G.street=0;poker.close(t)},
    showdown(t){const G=t.G,c=live(G),score=new Map(c.map(i=>[i,best([...G.seats[i].hand,...G.board])]));
      const paid=[...taken(G).filter(i=>G.seats[i].in).map(i=>G.seats[i].total),...G.dead];
      /* side pots: each all-in amount closes a pot that only those who paid that far can win */
      const levels=[...new Set(c.map(i=>G.seats[i].total))].sort((a,b)=>a-b);let prev=0;
      levels.forEach((top,n)=>{const cap=n===levels.length-1?Infinity:top,pot=paid.reduce((a,x)=>a+Math.min(x,cap)-Math.min(x,prev),0);prev=top;
        const can=c.filter(i=>G.seats[i].total>=top),max=Math.max(...can.map(i=>score.get(i))),win=can.filter(i=>score.get(i)===max);
        const share=Math.floor(pot/win.length);let odd=pot-share*win.length;
        for(const i of win){G.seats[i].coins+=share+(odd>0?1:0);odd--}});
      G.street=4;poker.close(t)},
    close(t){const G=t.G;for(const i of taken(G)){const s=G.seats[i];if(s.in){s.delta=s.coins-s.from;s.total=0;s.bet=0}s.act=''}G.dead=[];show(poker,t)},
    act(t,i,a,v){const G=t.G,s=G.seats[i];if(!s||!s.in||G.phase!=='play'||G.turn!==i)return;
      const owe=G.cur-s.bet;
      if(a==='fold'){s.fold=true;s.act='fold'}
      else if(a==='call'){put(s,owe);s.act=s.allin?'allin':owe?'call':'check'}
      else if(a==='raise'){
        /* v = what this seat's bet becomes. A short all-in does not reopen the raising */
        const max=s.bet+s.coins;if(!Number.isInteger(v)||s.acted||v<=G.cur||v>max||v<G.cur+G.raise&&v!==max)return;
        const up=v-G.cur,full=up>=G.raise;put(s,v-s.bet);G.cur=v;s.act=s.allin?'allin':'raise';
        if(full){G.raise=up;for(const o of G.seats)if(o&&o!==s)o.acted=false}}
      else return;
      s.acted=true;poker.turn(t,i)},
    /* rough strength 0-1, enough to make the bees believable */
    strength(G,s){const h=s.hand;
      if(!G.board.length){const a=high(h[0]),b=high(h[1]);if(a===b)return.5+a/26;return(a+b)/42+(sameSuit(h)?.08:0)+(Math.abs(a-b)<2?.06:0)}
      const cat=Math.floor(best([...h,...G.board])/STEP),alone=G.board.length===5?Math.floor(best(G.board)/STEP):0;
      return cat&&cat===alone?.3:[.15,.48,.68,.77,.84,.88,.94,.98,1][cat]},
    botMove(G,s){const owe=G.cur-s.bet,power=poker.strength(G,s)+Math.random()*.2-.1,pot=G.seats.reduce((a,x)=>a+(x?x.total:0),0),max=s.bet+s.coins;
      if(!s.acted&&max>G.cur&&(power>.78&&Math.random()<.6||!owe&&Math.random()<.08))return['raise',Math.min(max,G.cur+Math.max(G.raise,Math.round(pot/20)*10))];
      if(!owe)return['call'];
      return power<.22+.7*owe/(pot+owe)&&!(owe<=BB&&Math.random()<.6)?['fold']:['call']},
    step(t,now,late){const G=t.G;
      if(G.phase==='shuffle'){if(now>G.at)poker.deal(t)}
      else if(G.phase==='run'){if(now>G.at)poker.street(t)}
      else if(G.phase==='play'){const i=G.turn,s=G.seats[i];if(!s)return;
        if(late)poker.act(t,i,s.bet<G.cur?'fold':'call');
        else if(s.bot&&now>s.at)poker.act(t,i,...poker.botMove(G,s))}},
    /* a leaver's coins already in the pot stay there */
    left(t,k,wasDealer,gone){const G=t.G;if(G.phase==='wait'||G.phase==='show')return t.change();
      if(gone.total)G.dead.push(gone.total);
      if(G.phase==='shuffle'){if(inOrder(G).length<2){setPhase(t,'wait')}else if(wasDealer)G.dealer=inOrder(G)[0];return t.change()}
      if(live(G).length<2)return poker.fold(t);
      if(G.phase==='play'&&!G.seats[G.turn])return poker.turn(t,k);
      t.change()}};

  /* ================= อีแก่กินน้ำ ================= */
  const MAID=37; /* the one queen left in the deck: ♠ */
  const holders=G=>inOrder(G).filter(i=>G.seats[i].hand.length);
  /* who a seat draws from: the next seat round the table that still holds cards */
  const target=(G,i)=>{for(let k=1;k<SEATS;k++){const j=(i+k)%SEATS,s=G.seats[j];if(s&&s.in&&s.hand.length)return j}return-1};
  /* drop pairs of the same rank; returns the ranks that went */
  function pairs(s){const out=[],keep=[];for(const c of s.hand){const n=keep.findIndex(o=>o%13===c%13);if(n<0)keep.push(c);else{keep.splice(n,1);out.push(c%13)}}s.hand=keep;return out}
  const maid={id:'maid',name:'อีแก่กินน้ำ',blurb:'จับคู่ทิ้งให้หมด ใครเหลืออีแก่ใบสุดท้ายแพ้',need:2,bots:3,free:true,MAID,
    deck:()=>mixUp([...Array(52).keys()].filter(c=>c%13!==11||c===MAID)),
    alive:()=>true,
    open:G=>G.phase==='show',
    note:(G,k)=>G.note&&{by:G.note.by,from:G.note.from,pair:G.note.pair,card:k===G.note.by||k===G.note.from?G.note.card:-1},
    deal(t){const G=t.G,order=inOrder(G);let n=0;while(G.deck.length)G.seats[order[n++%order.length]].hand.push(G.deck.pop());
      for(const i of order){pairs(G.seats[i]);mixUp(G.seats[i].hand)}setPhase(t,'deal');G.at=Date.now()+DEAL;t.change()},
    /* mark who has emptied their hand, then pass the turn on or end the game */
    next(t,i){const G=t.G;
      for(const j of inOrder(G)){const s=G.seats[j];if(!s.hand.length&&!s.place)s.place=++G.out}
      const left=holders(G);
      if(left.length<2){for(const j of inOrder(G))G.seats[j].delta=j===left[0]?-1:G.seats[j].place===1?1:0;return show(maid,t)}
      setPhase(t,'play');G.turn=left.includes(i)?i:target(G,i);
      const s=G.seats[G.turn];if(s.bot)s.at=Date.now()+1200+Math.random()*1200;t.change()},
    act(t,i,a,v){const G=t.G,s=G.seats[i];if(!s||!s.in||G.phase!=='play'||G.busy)return;
      const from=target(G,G.turn),o=G.seats[from];
      /* the seat being drawn from may rearrange its cards, once a turn */
      if(a==='mix'){if(i===from&&!s.mixed){s.mixed=true;mixUp(s.hand);effect(t,'hand',i);t.change()}return}
      if(a!=='pick'||G.turn!==i||!o||!Number.isInteger(v)||v<0||v>=o.hand.length)return;
      const[c]=o.hand.splice(v,1);s.hand.splice(below(s.hand.length+1),0,c);
      const gone=pairs(s);G.note={by:i,from,card:c,pair:gone.length?gone[0]:-1};s.act='pick';for(const x of G.seats)if(x)x.mixed=false;
      G.busy=true;G.end=0;G.at=Date.now()+SAY*1.5;t.change()},
    step(t,now,late){const G=t.G;
      if(G.phase==='shuffle'){if(now>G.at)maid.deal(t)}
      else if(G.phase==='deal'){if(now>G.at)maid.next(t,inOrder(G)[0])}
      else if(G.phase==='play'){const i=G.turn,s=G.seats[i];if(!s)return;
        if(G.busy){if(now>G.at){s.act='';maid.next(t,G.note.from)}return}
        if(late||s.bot&&now>s.at){const o=G.seats[target(G,i)];if(o)maid.act(t,i,'pick',below(o.hand.length))}}},
    /* a leaver's cards are shared out, so every pair can still be made */
    left(t,k,wasDealer,gone){const G=t.G;if(G.phase==='wait'||G.phase==='show')return t.change();
      const order=inOrder(G);
      if(order.length<2){setPhase(t,'wait');return t.change()}
      if(G.phase==='shuffle')return t.change();
      const to=holders(G).length?holders(G):order;gone.hand.forEach((c,n)=>G.seats[to[n%to.length]].hand.push(c));
      for(const i of to){pairs(G.seats[i]);mixUp(G.seats[i].hand)}
      G.note=null;
      if(G.phase==='deal')return t.change();
      const at=G.seats[G.turn]?G.turn:k;maid.next(t,G.seats[at]?at:target(G,k))}};

  const GAMES={pok,gao,bj,poker,maid};
  return{GAMES,SEATS,BETS,BB,newSeat,newGame,taken,start,restart,view,over,cmp,ratePok,rateGao,count21,pokerName,best,five,target}}
window.CG=cardGames();

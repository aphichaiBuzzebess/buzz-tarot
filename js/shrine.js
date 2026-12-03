/* Buzz Tarot · shrine.js — booth, loaded on first entry by loadBooth() */
if(typeof BUILD==='undefined'||BUILD!=='90a1fee388'){window.__stale=1;throw new Error('booth file is from a newer deploy; reloading')}
/* ===== เซียมซี 28 ใบ (original verses). t = luck tier 0..4, fixed per slip; the draw itself is pure random ===== */
const SIAM=[
 [2,'น้ำผึ้งหยดแรก',['ดอกไม้เริ่มบานรับแสงเช้า','ผึ้งน้อยบินเข้ามาเยือนถึงรัง'],'งานใหม่เริ่มต้นได้ดี ค่อย ๆ สร้างผลงาน','มีรายรับเข้ามาเรื่อย ๆ อย่าเพิ่งใช้เกินตัว','มีคนเริ่มให้ความสนใจ เปิดใจคุยกันดู','สุขภาพแจ่มใส ออกกำลังเบา ๆ ยามเช้า'],
 [1,'ลมพัดกลางทุ่ง',['ลมพัดผ่านทุ่งไม่หยุดนิ่ง','ใจที่มั่นคงย่อมไม่ไหวเอน'],'งานมีเปลี่ยนแปลงเล็กน้อย ทำหน้าที่ให้ดีไว้','การเงินทรงตัว ใช้จ่ายตามจำเป็น','ความรักเรื่อย ๆ ให้เวลากันมากขึ้น','ระวังเป็นหวัดจากอากาศเปลี่ยน'],
 [4,'รวงผึ้งทองคำ',['รวงผึ้งเต็มรังน้ำหวานล้น','บุญเก่าหนุนส่งให้รุ่งเรือง'],'งานรุ่งโรจน์ ได้รับการยอมรับและเลื่อนขั้น','โชคลาภไหลมาเทมา มีลาภลอยเกินคาด','ความรักสมหวัง คนโสดพบคนถูกใจ','สุขภาพแข็งแรง กายใจเบิกบาน'],
 [0,'เมฆบังจันทร์',['เมฆครึ้มบังจันทร์เพียงชั่วคราว','รอลมพัดผ่านฟ้าย่อมสว่าง'],'งานติดขัดชั่วคราว อย่าเพิ่งตัดสินใจเรื่องใหญ่','ชะลอการลงทุน เก็บเงินสำรองไว้','มีเรื่องเข้าใจผิดกันได้ ใจเย็นแล้วค่อยคุย','พักผ่อนให้พอ อย่าหักโหม'],
 [3,'ดอกบัวพ้นน้ำ',['บัวพ้นน้ำบานรับตะวัน','ความเพียรที่ทำมาเห็นผลแล้ว'],'งานก้าวหน้าชัดเจน ผู้ใหญ่ให้การสนับสนุน','รายได้เพิ่มขึ้นจากความขยัน','ความรักราบรื่น มีความเข้าใจกันดี','สุขภาพดี จิตใจสงบ'],
 [2,'สะพานข้ามลำธาร',['ข้ามลำธารมีสะพานรองรับ','มีผู้ช่วยเหลือยามต้องการ'],'มีคนช่วยผลักดันงาน อย่าลืมขอบคุณ','มีโอกาสได้รับความช่วยเหลือเรื่องเงิน','เพื่อนอาจแนะนำคนดี ๆ ให้รู้จัก','สุขภาพปกติ ดื่มน้ำให้มาก'],
 [1,'เดินทางไกล',['ทางไกลต้องเดินทีละก้าว','ไม่รีบไม่ช้าก็ถึงปลายทาง'],'งานต้องใช้เวลา อดทนแล้วจะสำเร็จ','ค่อย ๆ เก็บออม ผลจะงอกเงย','ความรักต้องใช้เวลาเรียนรู้กัน','ระวังเหนื่อยล้าจากการเดินทาง'],
 [4,'มังกรเหิรฟ้า',['เมฆหลีกทางให้ฟ้ากว้างไกล','ถึงคราวทะยานสู่ความสำเร็จ'],'จังหวะทองของงาน ลงมือเรื่องใหญ่ได้เลย','ทรัพย์สินพอกพูน การลงทุนให้ผลดี','ความรักสดใส มีข่าวดีเรื่องคู่ครอง','พลังเต็มเปี่ยม ร่างกายแข็งแรง'],
 [0,'ฝนตกหนักกลางคืน',['ฝนหนักกลางคืนอย่าออกเดิน','หลบพักให้ดีรอเช้าใหม่'],'อย่าเพิ่งเสี่ยงเปลี่ยนงานช่วงนี้','ระวังเงินรั่วไหล ตรวจสอบเอกสารให้ดี','ถอยออกมาให้ใจได้พัก แล้วจะเห็นทาง','ดูแลสุขภาพ นอนหลับให้พอ'],
 [2,'เมล็ดพันธุ์ใหม่',['หว่านเมล็ดดีในดินชุ่มชื้น','ดูแลสม่ำเสมอย่อมงอกงาม'],'เหมาะเริ่มเรียนรู้ทักษะใหม่','เริ่มออมหรือลงทุนเล็ก ๆ ได้','ความสัมพันธ์ค่อย ๆ เติบโต','สุขภาพดีขึ้นถ้าดูแลตัวเองสม่ำเสมอ'],
 [3,'ระฆังดังกังวาน',['เสียงระฆังดังไกลทั่วทิศ','ข่าวดีมาถึงไม่ต้องรอนาน'],'มีข่าวดีเรื่องงาน หรือได้รับข้อเสนอ','มีโชคจากการติดต่อสื่อสาร','มีข่าวดีเรื่องหัวใจ','สุขภาพแข็งแรง อารมณ์แจ่มใส'],
 [1,'ใบไม้เปลี่ยนสี',['ใบไม้เปลี่ยนสีตามฤดู','ชีวิตก็หมุนเปลี่ยนไปเช่นกัน'],'ยอมรับการเปลี่ยนแปลงในที่ทำงาน','รายรับรายจ่ายพอดีกัน','ปรับตัวเข้าหากันบ้าง','ระวังภูมิแพ้และอากาศเปลี่ยน'],
 [2,'ผีเสื้อแรกแย้ม',['ผีเสื้อออกจากดักแด้ใหม่','ปีกสวยงามพร้อมโบยบิน'],'ได้แสดงความสามารถใหม่ ๆ','มีรายได้จากความคิดสร้างสรรค์','มีเสน่ห์ดึงดูด คนรอบข้างชื่นชม','สดชื่นมีพลัง'],
 [0,'ทางแยกสามสาย',['ยืนตรงทางแยกยังลังเล','ถามใจตัวเองให้ชัดก่อนเดิน'],'ยังไม่ควรตัดสินใจเรื่องสำคัญ หาข้อมูลเพิ่ม','อย่าให้ใครยืมเงินช่วงนี้','ใจยังไม่แน่นอน ให้เวลาตัวเองคิด','ความเครียดสะสม หาเวลาพักใจ'],
 [3,'ต้นไม้ใหญ่ร่มเย็น',['ต้นไม้ใหญ่แผ่กิ่งก้านร่มรื่น','ผู้คนมาพักพิงอาศัย'],'เป็นที่พึ่งของทีม มีบารมีในที่ทำงาน','การเงินมั่นคง มีเหลือแบ่งปัน','ความรักอบอุ่นมั่นคง','สุขภาพดี อายุยืน'],
 [1,'เรือน้อยกลางน้ำ',['เรือน้อยลอยกลางน้ำนิ่ง','พายสม่ำเสมอย่อมถึงฝั่ง'],'งานเดินหน้าช้าแต่มั่นคง','รักษาวินัยการเงินไว้','ความรักราบเรียบ ประคองกันไป','ระวังเรื่องกระเพาะอาหาร'],
 [4,'ดาวเหนือนำทาง',['ดาวเหนือสว่างกลางฟ้ามืด','ชี้ทางถูกให้ไม่หลงทิศ'],'เป้าหมายชัดเจน สำเร็จตามที่ตั้งใจ','โชคดีเรื่องเงินทอง ตัดสินใจถูกจังหวะ','พบคนที่ใช่ หรือความรักมั่นคงขึ้น','สุขภาพแข็งแรง ใจสว่าง'],
 [2,'ข้าวออกรวง',['นาข้าวออกรวงสีทองอร่าม','รอวันเก็บเกี่ยวอีกไม่นาน'],'ผลงานใกล้ได้รับผลตอบแทน','มีรายได้ตามที่ลงแรงไว้','ความสัมพันธ์ใกล้ถึงจุดที่ดี','สุขภาพดี ทานอาหารครบหมู่'],
 [0,'ลูกศรพลาดเป้า',['ลูกศรเบี่ยงเพราะลมแรง','เล็งใหม่ให้ดีแล้วค่อยปล่อย'],'งานอาจพลาดเพราะรีบ ตรวจทานให้ละเอียด','ระวังการซื้อของตามอารมณ์','คำพูดอาจทำร้ายใจกัน พูดอย่างระวัง','ระวังอุบัติเหตุเล็กน้อย'],
 [3,'นกกระเรียนคู่',['นกกระเรียนบินคู่ข้ามฟ้า','ใจเดียวกันไม่พรากจาก'],'งานที่ทำร่วมกับผู้อื่นสำเร็จดี','มีโชคจากหุ้นส่วนหรือคนใกล้ตัว','ความรักหวานชื่น คู่รักเข้าใจกัน','กายใจสมดุล'],
 [1,'ภูเขาสูง',['ภูเขาสูงต้องปีนทีละช่วง','พักเหนื่อยแล้วค่อยไปต่อ'],'งานหนักแต่ผ่านได้ แบ่งเป้าเป็นช่วง ๆ','ค่าใช้จ่ายมีมาก วางแผนให้ดี','ต้องพยายามมากขึ้นอีกนิด','ระวังปวดเมื่อย ยืดเส้นยืดสาย'],
 [2,'โคมไฟส่องทาง',['จุดโคมไฟในคืนเดือนมืด','ทางข้างหน้าค่อยสว่างขึ้น'],'ปัญหาที่ค้างเริ่มมีทางออก','การเงินค่อย ๆ ดีขึ้น','ความเข้าใจกลับมา','อาการที่เป็นอยู่ทุเลาลง'],
 [4,'ดอกไม้โปรยทาง',['กลีบดอกไม้โปรยทั่วทาง','ความสุขสมหวังมาเยือน'],'สมหวังทุกเรื่องงาน มีผู้อุปถัมภ์','โชคใหญ่ มีลาภจากที่ไม่คาดคิด','สมหวังในรัก มีงานมงคล','สุขภาพแข็งแรง จิตใจเบิกบาน'],
 [0,'คลื่นลมแรง',['คลื่นลมแรงอย่าเพิ่งออกเรือ','รอทะเลสงบจึงค่อยไป'],'ช่วงนี้รักษาสิ่งที่มีไว้ก่อน','งดการกู้ยืมและค้ำประกัน','อย่าเพิ่งตัดสินใจเรื่องหัวใจตอนอารมณ์ร้อน','ดูแลความดันและความเครียด'],
 [1,'น้ำซึมบ่อทราย',['น้ำซึมบ่อทรายทีละน้อย','นานวันย่อมเต็มบ่อ'],'ความขยันสม่ำเสมอจะได้ผล','ออมทีละน้อยแล้วจะเห็นผล','ความรักค่อยเป็นค่อยไป','สุขภาพปกติ'],
 [3,'ประตูทองเปิด',['ประตูทองค่อย ๆ เปิดออก','โอกาสดีรออยู่เบื้องหน้า'],'มีโอกาสใหม่เข้ามา รีบคว้าไว้','มีช่องทางรายได้ใหม่','มีคนใหม่เข้ามาในชีวิต','สุขภาพดีขึ้นอย่างชัดเจน'],
 [2,'ปลาว่ายทวนน้ำ',['ปลาว่ายทวนน้ำอย่างมุ่งมั่น','ถึงต้นน้ำได้ด้วยความเพียร'],'ความพยายามจะพาไปถึงเป้า','รายได้มาจากความขยัน','ความรักต้องฝ่าฟันแต่มีหวัง','แข็งแรงดี ระวังพักผ่อนน้อย'],
 [1,'จันทร์เสี้ยว',['จันทร์เสี้ยวค่อย ๆ เต็มดวง','สิ่งที่รอจะค่อย ๆ มา'],'งานยังไม่เต็มที่ แต่กำลังดีขึ้น','การเงินฟื้นตัวช้า ๆ','รอเวลาที่เหมาะสม','สุขภาพค่อย ๆ ดีขึ้น'],
].map((s,i)=>({n:i+1,tier:s[0],title:s[1],verse:s[2],topics:[['การงาน',s[3]],['การเงิน',s[4]],['ความรัก',s[5]],['สุขภาพ',s[6]]]}));
const SIAM_ADV=['ใจเย็นและรอบคอบ ทุกอย่างจะผ่านไปด้วยดี','ทำวันนี้ให้ดีที่สุด แล้วพรุ่งนี้จะดีเอง','มีแรงหนุนอยู่รอบตัว ลงมือได้','ดวงกำลังขึ้น รีบคว้าโอกาสไว้','ดวงดีที่สุด ทำบุญแบ่งปันความสุขต่อไป'];
const THN=n=>String(n).replace(/\d/g,d=>'๐๑๒๓๔๕๖๗๘๙'[d]);
/* fortune slip: cream paper, red print, tier ribbon */
function drawSlip(sl){
  const c=document.createElement('canvas');c.width=816;c.height=1360;g=c.getContext('2d');g.scale(2,2);const W=408,H=680,T=LUCK[sl.tier];
  g.fillStyle='#FFF4D6';rr(4,4,W-8,H-8,18);g.fill();g.save();rr(4,4,W-8,H-8,18);g.clip();g.globalAlpha=.08;g.fillStyle='#A8182E';for(let i=0;i<500;i++){g.fillRect(Math.random()*W,Math.random()*H,Math.random()*6+1,1)}g.restore();
  g.lineWidth=7;g.strokeStyle=INK;rr(4,4,W-8,H-8,18);g.stroke();g.lineWidth=4;g.strokeStyle='#C8102E';rr(20,20,W-40,H-40,10);g.stroke();g.lineWidth=2;rr(28,28,W-56,H-56,6);g.stroke();
  for(const[x,y]of[[20,20],[W-20,20],[20,H-20],[W-20,H-20]])toon(POLY([[x,y-12],[x+12,y],[x,y+12],[x-12,y]]),GOLDD,{lw:3,ox:-1,oy:-1});
  toon(R4(46,44,W-92,58,10),REDL,{lw:5,ox:-4,oy:-4});g.textAlign='center';g.textBaseline='middle';g.font='600 30px Mitr,sans-serif';g.fillStyle='#FFF4D6';g.fillText('เซียมซีรังผึ้ง',W/2,74);
  toon(C(W/2,186,66),REDL,{lw:6,ox:-6,oy:-7,hl:[W/2-22,160,14,8,-.5]});toon(C(W/2,186,52),['#FFF4D6','#F0D8A8','#fff'],{lw:3,ox:-2,oy:-2});
  g.fillStyle='#C8102E';g.font='600 48px Mitr,sans-serif';g.fillText(THN(sl.n),W/2,176);g.font='600 15px Mitr,sans-serif';g.fillText('ใบที่ '+sl.n,W/2,215);
  toon(()=>{g.beginPath();g.moveTo(56,276);g.lineTo(W-56,276);g.lineTo(W-40,304);g.lineTo(W-56,332);g.lineTo(56,332);g.lineTo(40,304);g.closePath()},[T.main,shade(T.main,-.3),shade(T.main,.5)],{lw:5,ox:-3,oy:-4});
  g.font='600 26px Mitr,sans-serif';g.fillStyle=INK;g.fillText(T.th,W/2,305);
  g.fillStyle='#8A0E20';g.font='600 30px Mitr,sans-serif';g.fillText(sl.title,W/2,382);
  line([[90,412],[W-90,412]],2,'#C8102E');
  g.font='500 22px Mitr,sans-serif';g.fillStyle='#5A0A14';g.fillText(sl.verse[0],W/2,462);g.fillText(sl.verse[1],W/2,506);
  line([[90,546],[W-90,546]],2,'#C8102E');
  g.save();g.translate(W-92,H-92);g.rotate(-.12);toon(R4(-36,-36,72,72,8),['#D7263D','#A8182E','#FF7A88'],{lw:4,ox:-2,oy:-2});g.strokeStyle='#FFF4D6';g.lineWidth=4;hexP(0,0,20)();g.stroke();g.fillStyle='#FFF4D6';g.beginPath();g.ellipse(0,2,8,11,0,0,TAU);g.fill();g.restore();
  g.font='500 15px Mitr,sans-serif';g.fillStyle='#8A0E20';g.textAlign='left';g.fillText('BUZZ TAROT · เพื่อความบันเทิง',44,H-58);
  return c;
}
/* ===== ไม้ปวย: result of two independent flips (pure random) ===== */
const POE={
 yes:{tier:3,en:'YES!',th:'เซ่งปวย · ใช่',msg:'ไม้หนึ่งหงาย อีกไม้คว่ำ คำตอบคือ "ใช่" ทางเปิดแล้ว ลงมือได้เลย',adv:'สิ่งที่ถามไว้มีแนวโน้มดี เดินหน้าอย่างมั่นใจ แต่ยังต้องลงมือทำเองนะ'},
 laugh:{tier:1,en:'NOT YET',th:'ฮิ้วปวย · ยังไม่ชัด',msg:'หงายทั้งคู่ คำตอบยังไม่ชัดเจน อาจเพราะคำถามยังกว้างไป',adv:'ลองตั้งคำถามให้ชัดและเจาะจงขึ้น แล้วเสี่ยงใหม่อีกครั้ง'},
 no:{tier:0,en:'NO',th:'อิ้มปวย · ยังไม่ใช่',msg:'คว่ำทั้งคู่ คำตอบคือ "ยังไม่ใช่" ตอนนี้ยังไม่ใช่จังหวะ',adv:'ไม่ได้แปลว่าไม่มีวันเป็นไปได้ ลองรอเวลา หรือปรับแผนแล้วค่อยถามใหม่'},
};
function drawPoeCard(key,flips){const R=POE[key],T=LUCK[R.tier],{c,W,H}=slipBase(T,'เสี่ยงไม้ปวย','#C8102E');
  crescent2d(W/2-78,170,62,flips[0],-.15);crescent2d(W/2+78,170,62,flips[1],.15);g.font='500 16px Mitr,sans-serif';g.fillStyle='#8A0E20';g.fillText(flips[0]?'หงาย':'คว่ำ',W/2-78,236);g.fillText(flips[1]?'หงาย':'คว่ำ',W/2+78,236);
  ribbon(262,T,W);g.font='600 40px Mitr,sans-serif';g.fillStyle='#8A0E20';g.fillText(R.th.split(' · ')[1],W/2,370);g.font='500 18px Mitr,sans-serif';g.fillText(R.th.split(' · ')[0],W/2,408);
  g.font='500 21px Mitr,sans-serif';g.fillStyle='#5A0A14';wrapText(R.msg,W-100).forEach((l,i)=>g.fillText(l,W/2,460+i*34));
  g.font='500 15px Mitr,sans-serif';g.fillStyle='#8A0E20';g.fillText('BUZZ TAROT · เพื่อความบันเทิง',W/2,H-50);return c}
const sroot=new THREE.Group();sroot.visible=false;scene.add(sroot);
{const top=chamferBox(3.0,1.6,.18,.08,.03);top.rotateX(-Math.PI/2);mk(top,SM.lac,[0,0,0],null,null,sroot);
 mk(chamferBox(2.7,.42,.1,.05,.02),SM.dark,[0,-.3,.74],null,null,sroot);mk(chamferBox(2.72,.06,.06,.02,.01),SM.gold,[0,-.1,.8],null,null,sroot);
 mk(chamferBox(1.1,.78,.04,.06,.01),SM.cloth,[0,-.46,.82],null,null,sroot);const hx=mk(hexPrism(.14,.03),SM.gold,[0,-.42,.85],null,[Math.PI/2,0,0],sroot);
 for(const x of[-1.32,1.32])for(const z of[-.62,.62])mk(chamferBox(.16,.95,.16,.04,.015),SM.lac,[x,-.55,z],null,null,sroot);
 const scr=mk(chamferBox(3.7,2.5,.1,.12,.03),SM.dark,[0,1.15,-.95],null,null,sroot);mk(chamferBox(3.9,.12,.14,.05,.02),SM.gold,[0,2.42,-.93],null,null,sroot);
 for(let i=0;i<5;i++)mk(hexPrism(.16,.05),SM.gold,[(i-2)*.68,1.7+(i%2)*.18,-.88],null,[Math.PI/2,0,0],sroot)}
const cylPivot=new THREE.Group();cylPivot.position.set(0,.09,.15);sroot.add(cylPivot);
mk(new THREE.CylinderGeometry(.42,.38,1.25,28),SM.lac,[0,.625,0],null,null,cylPivot);
for(const y of[.08,.66,1.22])mk(new THREE.TorusGeometry(y>1?.425:.415,.045,8,32),SM.gold,[0,y,0],null,[Math.PI/2,0,0],cylPivot);
mk(hexPrism(.12,.04),SM.gold,[0,.38,.42],null,[Math.PI/2,0,0],cylPivot);mk(hexPrism(.12,.04),SM.gold,[0,.94,.42],null,[Math.PI/2,0,0],cylPivot);
const stickGeo=new THREE.BoxGeometry(.05,1.5,.026),tipGeo=new THREE.BoxGeometry(.056,.14,.032);
const sticks=[];{let k=0;for(const[r,n]of[[.1,6],[.22,10],[.32,12]])for(let i=0;i<n;i++,k++){const a=i/n*TAU+r*3,g0=new THREE.Group();
  const tilt=r*.28;g0.position.set(Math.cos(a)*r,.1,Math.sin(a)*r);g0.rotation.set(Math.sin(a)*tilt,0,-Math.cos(a)*tilt);
  const by=rnd(-.08,.12);const inner=new THREE.Group();inner.position.y=by;g0.add(inner);
  mk(stickGeo,SM.stick,[0,.75,0],null,[0,a,0],inner);const tip=mk(tipGeo,SM.tip,[0,1.44,0],null,[0,a,0],inner);
  cylPivot.add(g0);sticks.push({g:g0,inner,by,tip})}}scene.add(tipGlow);
const lanterns=[];for(const s of[-1,1]){const lg=new THREE.Group();lg.position.set(s*1.62,2.35,-.3);sroot.add(lg);
  mk(new THREE.CylinderGeometry(.012,.012,.4,6),SM.dark,[0,-.2,0],null,null,lg);mk(new THREE.CylinderGeometry(.13,.13,.07,16),SM.gold,[0,-.42,0],null,null,lg);
  mk(sph(.3,24,18),SM.lan,[0,-.72,0],[1,1.15,1],null,lg);mk(new THREE.CylinderGeometry(.13,.13,.07,16),SM.gold,[0,-1.06,0],null,null,lg);
  mk(new THREE.CylinderGeometry(.03,.05,.3,8),SM.gold,[0,-1.25,0],null,null,lg);lg.userData.p=rnd(0,6);lanterns.push(lg)}
const sShadow=new THREE.Mesh(new THREE.PlaneGeometry(4.4,3),shadow.material);sShadow.rotation.x=-Math.PI/2;sShadow.position.set(0,-1.02,0);sShadow.layers.set(1);sroot.add(sShadow);
// the fortune slip (3D plane, same footprint as a card so the card effects reuse it)
// ---- shrine keeper: "ซินแสผึ้ง" - round skullcap, red jacket, round gold glasses; sits behind the altar ----
const keeper=new THREE.Group();keeper.position.set(.98,-.32,-.42);keeper.rotation.y=-.3;sroot.add(keeper);
const kBob=new THREE.Group();keeper.add(kBob);const kSq=new THREE.Group();kBob.add(kSq);const KRED=toonMat('#D7263D');
mk(sph(.4),M.yel,[0,.5,0],[1,1.1,.92],null,kSq);
mk(new THREE.CylinderGeometry(.34,.45,.56,20),KRED,[0,.48,0],null,null,kSq);
mk(new THREE.TorusGeometry(.3,.05,8,20),SM.gold,[0,.77,0],null,[Math.PI/2,0,0],kSq);
for(let i=0;i<3;i++)mk(sph(.035,10,8),SM.gold,[0,.66-i*.13,.37+i*.015],null,null,kSq);
const kHead=new THREE.Group();kHead.position.set(0,1.1,0);kSq.add(kHead);
mk(sph(.42,28,20),M.yel,null,null,null,kHead);
{const cap=new THREE.Group();cap.rotation.x=-.25;kHead.add(cap);mk(new THREE.SphereGeometry(.43,28,12,0,TAU,0,Math.PI*.42),M.ink,null,null,null,cap);
 mk(new THREE.TorusGeometry(.415,.035,8,30),SM.gold,[0,.105,0],null,[Math.PI/2,0,0],cap);mk(sph(.07,12,10),KRED,[0,.44,0],null,null,cap);
 for(const s of[-1,1]){const cv=new THREE.CatmullRomCurve3([new THREE.Vector3(s*.12,.36,-.05),new THREE.Vector3(s*.22,.6,-.05),new THREE.Vector3(s*.34,.7,.05)]);cap.add(new THREE.Mesh(new THREE.TubeGeometry(cv,10,.022,6),M.ink));mk(sph(.06,10,8),M.ink,[s*.34,.7,.05],null,null,cap)}}
const kEyes=[];for(const s of[-1,1]){const eg=new THREE.Group();eg.position.set(s*.15,0,.37);kHead.add(eg);const open=new THREE.Group();eg.add(open);
  mk(sph(.07),M.white,null,[1,1.3,.5],null,open);mk(sph(.052),M.ink,[0,-.008,.025],[1,1.25,.55],null,open);mk(sph(.018,8,6),M.white,[-.018,.03,.05],null,null,open);
  const ag=new THREE.TorusGeometry(.055,.016,6,12,Math.PI);const happy=mk(ag,M.ink,[0,-.02,.03],null,null,eg),closed=mk(ag,M.ink,[0,.015,.03],null,[0,0,Math.PI],eg);eg.userData={open,happy,closed};kEyes.push(eg);
  mk(new THREE.TorusGeometry(.1,.014,6,22),SM.gold,[s*.15,0,.405],null,null,kHead);mk(sph(.06),M.pink,[s*.25,-.13,.31],[1,.6,.45],null,kHead)}
mk(new THREE.CylinderGeometry(.012,.012,.1,6),SM.gold,[0,.02,.415],null,[0,0,Math.PI/2],kHead);
function kEyesSet(t){kEyes.forEach(e=>{const u=e.userData;u.open.visible=t==='open'||t==='wide';u.happy.visible=t==='happy';u.closed.visible=t==='closed';e.scale.set(t==='wide'?1.2:1,t==='wide'?1.2:1,1)})}
const kSmile=mk(new THREE.TorusGeometry(.06,.017,6,12,Math.PI),M.ink,[0,-.15,.39],null,[0,0,Math.PI],kHead),kO=mk(sph(.04),M.ink,[0,-.18,.385],[1,1.25,.5],null,kHead);
function kMouth(t){kSmile.visible=t!=='o';kO.visible=t==='o';kSmile.scale.setScalar(t==='grin'?1.45:1)}
const kArms=[];for(const s of[-1,1]){const sh=new THREE.Group();sh.position.set(s*.33,.72,0);kSq.add(sh);
  mk(new THREE.CylinderGeometry(.07,.1,.36,12),KRED,[0,-.18,0],null,null,sh);mk(new THREE.TorusGeometry(.09,.025,6,14),SM.gold,[0,-.36,0],null,[Math.PI/2,0,0],sh);mk(sph(.09),M.yel,[0,-.43,0],null,null,sh);sh.userData.s=s;kArms.push(sh)}
const kWings=[];for(const s of[-1,1]){const wg=new THREE.Group();wg.position.set(s*.25,.82,-.32);kSq.add(wg);mk(sph(1,16,12),M.wing,[s*.03,.26,-.06],[.04,.32,.46],[-.5,0,0],wg);wg.userData.s=s;kWings.push(wg)}
function kPose(n,d=.35){KPOSE[n].forEach((p,i)=>{const a=kArms[i];gsap.to(a.rotation,{x:p[0],z:a.userData.s*p[1],duration:d,ease:'back.out(1.8)',overwrite:true})})}
function kHop(){gsap.timeline().to(kSq.scale,{x:1.15,y:.85,z:1.15,duration:.07}).to(kBob.position,{y:.22,duration:.16,ease:'power2.out'}).to(kSq.scale,{x:.92,y:1.1,z:.92,duration:.12},'<')
  .to(kBob.position,{y:0,duration:.14,ease:'power2.in'}).to(kSq.scale,{x:1.12,y:.88,z:1.12,duration:.06}).to(kSq.scale,{x:1,y:1,z:1,duration:.4,ease:'elastic.out(1.2,.4)'})}
for(const l of lanterns)l.position.x=Math.sign(l.position.x)*1.76;

// ---- ไม้ปวย: two lacquer crescent blocks on the shrine altar (flat face with gold hex = หงาย) ----
const poeShape=(()=>{const s=new THREE.Shape();s.absarc(0,0,.34,Math.PI,TAU,false);s.absarc(0,.12,.3,0,Math.PI,true);return s})();
const poeGeo=new THREE.ExtrudeGeometry(poeShape,{depth:.1,bevelEnabled:true,bevelThickness:.03,bevelSize:.03,bevelSegments:2,curveSegments:16});poeGeo.translate(0,.05,-.05);
const blocks=[-1,1].map(s=>{const g0=new THREE.Group();sroot.add(g0);const inner=new THREE.Group();g0.add(inner);mk(poeGeo,SM.lac,null,null,null,inner);mk(hexPrism(.06,.02),SM.gold,[0,-.17,.09],null,[Math.PI/2,0,0],inner);
  g0.userData={s,home:new THREE.Vector3(s*.42,.12,.5)};g0.visible=false;return g0});
function blocksHome(){blocks.forEach((b,i)=>{b.position.copy(b.userData.home);b.rotation.set(-Math.PI/2,0,b.userData.s*.35);b.scale.setScalar(1)})}

/* ================= เซียมซี ================= */
const K_LINES=['สวัสดีจ้า ตั้งจิตแล้วเขย่าได้เลย','อธิษฐานในใจก่อนนะ','เขย่าแรง ๆ ไม้จะหล่นเอง','ไม้ที่หล่นออกมาคือคำตอบจ้า'];
const SHAKES=6,SIAM_TH={main:'#FF5A4E',light:'#FFD7A0',bg1:'#3A0610',bg2:'#A8182E'};
let sPick=null,sStick=null,sCount=0,sShown=-1,sBusy=false,sQ=0;
SFX.sticks=function(n){for(let i=0;i<n;i++){const d=i*rnd(.025,.06);this.tone(rnd(1500,2600),.035,'square',.045,0,d);this.noise(.03,.06,3200,'bandpass',d)}};
function tipScreen(){sStick.tip.getWorldPosition(_tp);return toScreen(_tp)}
function cylScreen(){const p=new THREE.Vector3(0,1.3,0);cylPivot.localToWorld(p);return toScreen(p)}
function setPips(){$('#spips').innerHTML=[...Array(SHAKES)].map((_,i)=>`<i class="${i<sCount?'on':''}"></i>`).join('')}
function sReset(){
  S='sIdle';cylPivot.visible=true;sroot.rotation.x=0;blocks.forEach(b=>b.visible=false);sCount=0;sShown=-1;sBusy=false;sQ=0;sPick=null;if(sStick){sStick.tip.material=SM.tip;sStick.inner.rotation.set(0,0,0)}sStick=null;
  setCSS(SIAM_TH);rimU.value.set(SIAM_TH.light);hemi.color.set('#FFE0C0');tipGlow.material.opacity=0;
  sticks.forEach(s=>{gsap.killTweensOf(s.inner.position);s.inner.position.y=s.by;s.g.visible=true});cylPivot.rotation.set(0,0,0);cylPivot.position.set(0,.09,.15);
  gsap.set('#titleWrap',{autoAlpha:1,y:0});smash('SIAM SI','ตั้งจิตอธิษฐาน แล้วแตะเพื่อเขย่า');$('#sprompt').textContent='ตั้งจิตอธิษฐาน แล้วแตะเพื่อเขย่า';setPips();
  $('#sctrl').style.visibility='visible';gsap.set('#sctrl',{autoAlpha:1,y:0});
  kEyesSet('open');kMouth('smile');kPose('rest',.4);gsap.delayedCall(.7,()=>{if(S==='sIdle')say(K_LINES[0])});
  const kBlink=()=>{loop(gsap.to(kEyes.map(x=>x.scale),{y:.1,duration:.06,yoyo:true,repeat:1}));loop(gsap.delayedCall(rnd(2.2,4),kBlink))};loop(gsap.delayedCall(1.1,kBlink));
  const kWave=()=>{kPose('wave',.35);loop(gsap.to(kArms[1].rotation,{z:'+=.35',duration:.14,yoyo:true,repeat:5,delay:.35,ease:'sine.inOut',onComplete(){kPose('rest',.4)}}));if(Math.random()<.65)say(K_LINES[irnd(0,K_LINES.length-1)]);loop(gsap.delayedCall(rnd(4.5,6.5),kWave))};loop(gsap.delayedCall(2.6,kWave));
  const rattle=()=>{const tl=gsap.timeline();tl.to(cylPivot.rotation,{z:.05,duration:.06,yoyo:true,repeat:5,ease:'sine.inOut'}).set(cylPivot.rotation,{z:0});loop(tl);SFX.sticks(3);loop(gsap.delayedCall(rnd(2.6,3.6),rattle))};
  loop(gsap.delayedCall(1.6,rattle));
}
function sTap(){
  if(S==='sIdle'||S==='sShake'){if(sBusy){sQ=Math.min(sQ+1,SHAKES-sCount);return}shakeOnce()}
}
/* stage 2: each tap = one shake; the chosen stick creeps up and its tip climbs the colour ladder */
function shakeOnce(){
  if(S==='sIdle'){stopLoops();S='sShake';sPick=SIAM[irnd(0,SIAM.length-1)];sStick=sticks[irnd(6,sticks.length-1)];sStick.tip.material=tipMat;tipMat.color.set('#D7263D');
    $('#sprompt').textContent='เขย่าต่ออีก!';kPose('point',.3)}
  kHop();kEyesSet('happy');kMouth('grin');if(sCount+1<SHAKES)say(`เขย่าอีก ${SHAKES-sCount-1} ครั้ง!`,false);gsap.delayedCall(.35,()=>{if(S==='sShake')kEyesSet('open')});
  sBusy=true;sCount++;setPips();SFX.sticks(8);
  const tl=gsap.timeline();/* taps are queued, never dropped: the next shake may start once the main jolt is done */
  tl.add(()=>{sBusy=false;if(sCount>=SHAKES){sQ=0;sCharge();return}if(sQ>0){sQ--;shakeOnce()}},.3);
  tl.to(cylPivot.rotation,{x:-.42,z:rnd(-.12,.12),duration:.1,ease:'power2.out'}).to(cylPivot.rotation,{x:-.12,z:0,duration:.12,ease:'power2.in'})
    .to(cylPivot.rotation,{x:-.28,duration:.08}).to(cylPivot.rotation,{x:0,duration:.4,ease:'elastic.out(1.2,.4)'});
  sticks.forEach(s=>{if(s!==sStick)tl.to(s.inner.position,{y:s.by+rnd(.02,.09),duration:.07,yoyo:true,repeat:1,ease:'power1.out'},0)});
  tl.to(sStick.inner.position,{y:sStick.by+.12+sCount/SHAKES*.3,duration:.3,ease:'back.out(2.2)'},.06);
  const seq=sPick.tier===0?[0]:[...Array(sPick.tier)].map((_,i)=>i+1),lv=seq[Math.min(seq.length-1,Math.floor((sCount-1)*seq.length/SHAKES))];
  if(lv!==sShown){sShown=lv;tl.add(()=>applySLevel(lv),.12)}
  const s=cylScreen();for(let j=0;j<6*PK;j++)add({t:'star',x:s.x+rnd(-50,50),y:s.y+rnd(-30,10),vx:rnd(-80,80),vy:rnd(-160,-60),drag:.93,max:rnd(.4,.7),size:rnd(4,8),col:'#FFE6A0'});
  gsap.fromTo('#sctrl',{scale:1.06},{scale:1,duration:.3,ease:'back.out(3)'});
}
function applySLevel(l){const t=LUCK[l];kPose('cheer',.3);gsap.delayedCall(.5,()=>{if(S==='sShake')kPose('point',.3)});setCSS(t);rimU.value.set(t.light);tipMat.color.set(t.main);tipGlow.material.color.set(t.light);gsap.fromTo(tipGlow.material,{opacity:.95},{opacity:.5,duration:.6});
  smash(t.en,'ระดับดวง: '+t.th);SFX.chord(t.note);const s=tipScreen();wave(s.x,s.y,t.light,0,l?420:280,.45,18);
  for(let j=0;j<(l?16:8)*PK;j++){const a=j/(l?16:8)*TAU;add({t:'spark',x:s.x+Math.cos(a)*22,y:s.y+Math.sin(a)*22,vx:Math.cos(a)*(l?220:130),vy:Math.sin(a)*(l?220:130),drag:.9,max:rnd(.4,.7),size:rnd(2.5,4),col:t.light})}}
/* stage 3: violent shaking, the stick slides out */
function sCharge(){
  S='sCharge';stopLoops();say('ตั้งจิตไว้นะ... มาแล้ว!',false);kEyesSet('closed');kMouth('smile');kPose('focus',.5);SFX.rise(CFG.chargeTime);inhaleOn=true;const ct=CFG.chargeTime;$('#sprompt').textContent='กำลังเสี่ยงทาย...';
  const tl=gsap.timeline({onComplete:sBurst});
  gsap.killTweensOf(cylPivot.rotation);tl.to(W,{shake:sPick.tier?1:.5,duration:ct,ease:'power2.in'},0).to(cylPivot.rotation,{x:-.3,duration:ct,ease:'sine.in'},0)
    .to(sStick.inner.position,{y:sStick.by+.9,duration:ct,ease:'power2.in'},0).to(tipGlow.material,{opacity:.7,duration:ct},0);
}
/* stage 4: the stick pops out, the number is called; stage 5: the slip unrolls (WebGL) */
function sBurst(){
  S='sBurst';hush();kEyesSet('wide');kMouth('o');kPose('cheer',.3);inhaleOn=false;W.shake=0;cylPivot.position.set(0,.09,.15);$('#sprompt').textContent='';const sl=sPick,l=sl.tier,T0=LUCK[l];
  burstFx(tipScreen(),l);gsap.to('#sctrl',{autoAlpha:0,duration:.25});
  const tl=gsap.timeline();
  tl.to(sStick.inner.position,{y:sStick.by+3.4,duration:.55,ease:'power2.out'},0).to(sStick.inner.rotation,{y:TAU*2,z:1.2,duration:.55,ease:'power1.out'},0).to(tipGlow.material,{opacity:0,duration:.3},.3)
    .to(cylPivot.rotation,{x:0,duration:.6,ease:'elastic.out(1.3,.35)'},0)
    .add(()=>{smash('NO. '+sl.n,'เซียมซีใบที่ '+THN(sl.n)+' · '+T0.th);SFX.pop()},.25)
    .add(()=>{gsap.set('#curtain',{visibility:'visible'});gsap.to('#curtain',{opacity:1,duration:.45});gsap.to(sroot.scale,{x:0,y:0,z:0,duration:.35,ease:'back.in(2)',onComplete(){sroot.visible=false}})},.55)
    .add(sSlip,.95);
}
function sSlip(){
  const sl=sPick,l=sl.tier,KT=LUCK[l],top=$('#titleWrap').getBoundingClientRect().bottom+8,en=slots(1,top,cssH-50,.62)[0];slipK.slot=en;slipK.tier=l;
  slipMat.map?.dispose();slipMat.map=texOf(drawSlip(sl));slipMat.needsUpdate=true;setCSS(KT);
  slipGrp.visible=true;slipGrp.position.set(en.x,en.y,en.z);slipGrp.scale.set(en.s,en.s*.04,en.s);slipGrp.rotation.set(-.5,Math.PI,0);
  slipGlow.visible=true;slipGlow.material.color.set(KT.light);slipGlow.material.opacity=0;
  const tl=gsap.timeline({onComplete(){gsap.delayedCall(.9,sReading)}});
  tl.add(()=>SFX.whoosh(),0).to(slipGrp.scale,{y:en.s,duration:.55,ease:'elastic.out(1.1,.45)'},0).to(slipGrp.rotation,{x:0,duration:.45,ease:'back.out(2)'},0)
    .to(slipGrp.rotation,{y:TAU,duration:.55,ease:'back.out(1.6)'},.45).to(slipGrp.scale,{x:en.s*.85,duration:.15,yoyo:true,repeat:1},.45)
    .to(slipGlow.material,{opacity:.4+l*.12,duration:.5},.6)
    .add(()=>{SFX.pop();if(l===4)SFX.horn();else SFX.chord(KT.note);smash(KT.en,`เซียมซีใบที่ ${THN(sl.n)} · ${sl.title}`);
      const r=cardRect(slipK),cx=(r.x0+r.x1)/2,cy=(r.y0+r.y1)/2,col=KT.light;for(let w=0;w<1+(l>>1);w++)wave(cx,cy,w%2?'#fff':col,w*.1,480,.6,(r.y1-r.y0)*.62);
      for(let j=0;j<(8+l*8)*PK;j++){const a=rnd(0,TAU);add({t:'star',x:cx+Math.cos(a)*(r.x1-r.x0)*.62,y:cy+Math.sin(a)*(r.y1-r.y0)*.6,vx:Math.cos(a)*rnd(60,180),vy:Math.sin(a)*rnd(60,180),drag:.93,max:rnd(.6,1.1),size:rnd(6,12),col:j%2?'#fff':col})}
      if(KT.beams){lightPillars(slipK,KT.beams);startOrbit(col)}},.75);
}
function sReading(){
  S='sReading';stopLoops();gsap.to('#pillars',{opacity:.6,duration:.4});gsap.to('#titleWrap',{opacity:0,y:-16,duration:.3});
  const sl=sPick,LV=LUCK[sl.tier];$('#panel').classList.toggle('major',sl.tier>=3);setCSS(LV);$('#luck').style.setProperty('--lc',LV.light);
  $('#luck').innerHTML=`<canvas class="ava" width="216" height="216"></canvas><div><b>ระดับดวงของใบนี้: ${LV.th}</b><span>${LV.msg}</span><div class="lk">${LUCK.map((t,j)=>`<i style="--c:${t.main}" class="${j<=sl.tier?'on':''}"></i>`).join('')}</div></div>`;drawAvatar($('#luck .ava'),sl.tier,'siam');
  $('#tabs').style.display='none';const pl=$('#plate');pl.className='plate '+(sl.tier>=3?'gold':'silver');pl.style.setProperty('--c',LV.main);$('#pEn').textContent='NO. '+sl.n;$('#pTh').textContent=sl.title;
  $('#chips').innerHTML=`<span class="chip">เซียมซีใบที่ ${THN(sl.n)}</span><span class="chip" style="background:${LV.main};color:#1A1033">${LV.th}</span>`;
  $('#kw').textContent=sl.verse.join(' / ');const m=$('#mean');m.textContent='';sl.topics.forEach(([h,t])=>{const d=document.createElement('div');const b=document.createElement('b');b.className='tp';b.textContent=h+' · ';d.append(b,t);m.append(d)});
  $('#mean').previousElementSibling.textContent='ความหมาย';$('#advH').textContent='คำแนะนำ';$('#adv').textContent=SIAM_ADV[sl.tier];$('.read').scrollTop=0;$('#toDeck').textContent='กลับหน้าซุ้ม';$('#again').textContent='เขย่าใหม่';
  gsap.set('#panel',{visibility:'visible'});const ph=$('#panel').offsetHeight,en=slots(1,58,cssH-ph-26,.5)[0];slipK.slot=en;
  gsap.to(slipGrp.position,{x:en.x,y:en.y,z:en.z,duration:.6,ease:'back.out(1.5)'});gsap.to(slipGrp.scale,{x:en.s,y:en.s,z:en.s,duration:.6,ease:'back.out(1.5)'});
  gsap.fromTo('#panel',{yPercent:130},{yPercent:0,duration:.55,ease:'back.out(1.5)',delay:.1});gsap.fromTo('#panel .plate',{scale:.4},{scale:1,duration:.5,ease:'elastic.out(1.2,.4)',delay:.35});
}
function sAgain(){
  S='resetting';stopLoops();orbitOn=false;pillarsOn=false;for(let i=P.length-1;i>=0;i--)if(P[i].t==='orbit'||P[i].t==='dust')P.splice(i,1);
  gsap.to('#panel',{yPercent:130,duration:.4,ease:'back.in(1.6)',onComplete(){gsap.set('#panel',{visibility:'hidden'})}});gsap.to('#pillars',{opacity:0,duration:.4});
  gsap.to(slipGlow.material,{opacity:0,duration:.3,onComplete(){slipGlow.visible=false}});gsap.to(slipGrp.scale,{x:0,y:0,z:0,duration:.35,ease:'back.in(2)',onComplete(){slipGrp.visible=false}});
  gsap.to('#curtain',{opacity:0,duration:.5,delay:.2,onComplete(){gsap.set('#curtain',{visibility:'hidden'})}});
  gsap.delayedCall(.45,()=>{sroot.visible=true;sroot.scale.set(0,0,0);gsap.to(sroot.scale,{x:1,y:1,z:1,duration:.8,ease:'elastic.out(1.1,.4)'});sReset()});
}

/* ================= เสี่ยงไม้ปวย ================= */
const PTAPS=3;let pCount=0,pBusy=false,pQ=0,pRes=null;
function pReset(){S='pIdle';tipGlow.userData.lv=undefined;pCount=0;pBusy=false;pQ=0;pRes=null;blocks.forEach(b=>{gsap.killTweensOf(b.position);gsap.killTweensOf(b.rotation);b.visible=true});blocksHome();
  cylPivot.visible=false;sroot.rotation.x=.3;setCSS({main:'#FF5A4E',light:'#FFD7A0',bg1:'#3A0610',bg2:'#A8182E'});rimU.value.set('#FFD7A0');hemi.color.set('#FFE0C0');
  gsap.set('#titleWrap',{autoAlpha:1,y:0});smash('MOON BLOCKS','เสี่ยงไม้ปวย ถามใช่หรือไม่ใช่');ctrlFor('ตั้งคำถามแบบใช่/ไม่ใช่ในใจ แล้วแตะ 3 ครั้ง',PTAPS,0);
  kEyesSet('open');kMouth('smile');kPose('rest',.4);gsap.delayedCall(.6,()=>{if(S==='pIdle')say('ถามแบบใช่หรือไม่ใช่นะจ๊ะ')});
  const kBlink=()=>{loop(gsap.to(kEyes.map(x=>x.scale),{y:.1,duration:.06,yoyo:true,repeat:1}));loop(gsap.delayedCall(rnd(2.2,4),kBlink))};loop(gsap.delayedCall(1.1,kBlink))}
function pTap(){if(S!=='pIdle'&&S!=='pLift')return;if(pBusy){pQ=Math.min(pQ+1,PTAPS-pCount);return}pLift()}
function pLift(){
  if(S==='pIdle'){stopLoops();S='pLift';const f=[Math.random()<.5,Math.random()<.5];pRes={flips:f,key:f[0]!==f[1]?'yes':f[0]?'laugh':'no'};pRes.tier=POE[pRes.key].tier;kPose('cheer',.4)}
  pBusy=true;pCount++;ctrlFor('อธิษฐานต่อ...',PTAPS,pCount);SFX.sticks(3);kHop();say(pCount<PTAPS?`อีก ${PTAPS-pCount} ครั้ง`:'พร้อมแล้ว!',false);
  blocks.forEach((b,i)=>{gsap.to(b.position,{y:.12+pCount*.32,z:.55,x:b.userData.s*.3,duration:.35,ease:'back.out(2)'});gsap.to(b.rotation,{x:0,z:b.userData.s*.2,duration:.35})});
  const s=toward(blocks[0],0,0,0),lv=climbAt(pRes.tier,pCount,PTAPS);if(lv!==tipGlow.userData.lv){tipGlow.userData.lv=lv;levelUp(lv,s.x+40,s.y)}
  gsap.delayedCall(.32,()=>{pBusy=false;if(pCount>=PTAPS){pQ=0;pCharge();return}if(pQ>0){pQ--;pLift()}});
}
function pCharge(){S='pCharge';stopLoops();SFX.rise(CFG.chargeTime);say('ขอคำตอบด้วยเถิด...',false);kEyesSet('closed');kPose('focus',.5);
  const tl=gsap.timeline({onComplete:pThrow});tl.to(W,{shake:.8,duration:CFG.chargeTime,ease:'power2.in'},0);blocks.forEach(b=>tl.to(b.rotation,{y:'+='+TAU*2,duration:CFG.chargeTime,ease:'power2.in'},0))}
function pThrow(){
  S='pThrow';W.shake=0;hush();kEyesSet('wide');kMouth('o');kPose('cheer',.3);SFX.whoosh();const tl=gsap.timeline({onComplete:pLand});
  blocks.forEach((b,i)=>{const up=pRes.flips[i],fx=b.userData.s*(.35+i*.12),fz=.45+i*.1,fr=(up?-Math.PI/2:Math.PI/2)+TAU*(2+i);
    tl.to(b.position,{y:2.4,duration:.45,ease:'power2.out'},0).to(b.position,{x:fx,z:fz,duration:1.0,ease:'none'},0).to(b.position,{y:.12,duration:.42,ease:'power2.in'},.45)
      .to(b.rotation,{x:fr,y:0,z:b.userData.s*rnd(.2,.6),duration:.87,ease:'power1.out'},0)
      .to(b.position,{y:.3,duration:.12,ease:'power2.out'},.87).to(b.position,{y:.12,duration:.12,ease:'power2.in'},.99).add(()=>SFX.sticks(2),.87)});
}
function pLand(){S='pBurst';const s=toward(sroot,0,.2,.5),R=POE[pRes.key];burstFx(s,pRes.tier);gsap.to('#sctrl',{autoAlpha:0,duration:.25});smash(R.en,R.th);
  if(pRes.key==='yes'){kEyesSet('happy');kMouth('grin')}else if(pRes.key==='no'){kEyesSet('closed');kMouth('smile')}else{kEyesSet('happy');kMouth('o')}
  gsap.delayedCall(1.1,()=>curtainOver(sroot));gsap.delayedCall(1.5,()=>genericSlip(drawPoeCard(pRes.key,pRes.flips),pRes.tier,R.en,R.th,pRead))}
function pRead(){const R=POE[pRes.key];genericPanel({state:'pRead',tier:pRes.tier,luckLabel:'คำตอบ',ava:'siam',en:'MOON BLOCKS',th:R.th,chips:[['ไม้ซ้าย: '+(pRes.flips[0]?'หงาย':'คว่ำ'),null],['ไม้ขวา: '+(pRes.flips[1]?'หงาย':'คว่ำ'),null]],
  kw:R.msg,meanH:'วิธีอ่านผล',lines:[['หงาย + คว่ำ','ใช่ (เซ่งปวย)'],['หงายทั้งคู่','ยังไม่ชัด ลองใหม่ (ฮิ้วปวย)'],['คว่ำทั้งคู่','ยังไม่ใช่ (อิ้มปวย)']],adv:R.adv,again:'เสี่ยงใหม่'})}
$('#app').addEventListener('pointerdown',e=>{if(e.target.closest('#hud,#panel,#deck,#ctrl button,#hub'))return;onTap(e)});

/* ================= booth hooks (เซียมซี and ไม้ปวย share the shrine) ================= */
const shrineHooks={head:kHead,headR:.42,layout(b){sroot.position.y=b+1.03-.72},hide(){sroot.visible=false},stop(){kEyes.forEach(e=>{gsap.killTweensOf(e.scale);e.scale.y=e.scale.x})}};
BOOTH.siam=Object.assign({},shrineHooks,{backStates:['sIdle','sReading'],readStates:['sReading'],
  start(){popIn(sroot);sReset()},tap(e){sTap(e)},again(){if(S==='sReading')sAgain()},inhale:()=>tipScreen(),
  frame(dt){lanterns.forEach(l=>{l.rotation.z=Math.sin(tm*1.6+l.userData.p)*.09;l.rotation.x=Math.sin(tm*1.1+l.userData.p)*.04});
    if(W.shake>0&&S==='sCharge'){cylPivot.rotation.z=rnd(-1,1)*.07*W.shake;cylPivot.position.set(rnd(-1,1)*.03*W.shake,.09,.15)}
    if(sStick&&tipGlow.material.opacity>0){sStick.tip.getWorldPosition(_tp);tipGlow.position.set(_tp.x,_tp.y,_tp.z+.25)}
    kBob.rotation.y=Math.sin(tm*.7)*.12*(S==='sIdle'?1:.3);kHead.rotation.z=Math.sin(tm*.9)*.07;kWings.forEach(w=>{w.rotation.z=-w.userData.s*(.3+(Math.sin(tm*(S==='sCharge'?40:9))*.5+.5)*.4)});
    if(slipGlow.visible){slipGlow.position.set(slipGrp.position.x,slipGrp.position.y,slipGrp.position.z-.4);slipGlow.scale.copy(slipGrp.scale)}}});
BOOTH.poe=Object.assign({},shrineHooks,{backStates:['pIdle','pRead'],readStates:['pRead'],
  start(){popIn(sroot);pReset()},tap(){pTap()},again(){if(S==='pRead')genericAgain(sroot,pReset)},inhale:()=>toward(sroot,0,.2,.6),
  frame(dt){kBob.rotation.y=Math.sin(tm*.7)*.12;kHead.rotation.z=Math.sin(tm*.9)*.07;lanterns.forEach(l=>{l.rotation.z=Math.sin(tm*1.6+l.userData.p)*.09});
    if(S==='pCharge'&&W.shake>0)blocks.forEach(b=>{b.position.x=b.userData.s*.3+rnd(-1,1)*.03*W.shake});if(slipGlow.visible){slipGlow.position.set(slipGrp.position.x,slipGrp.position.y,slipGrp.position.z-.4);slipGlow.scale.copy(slipGrp.scale)}}});
shrineHooks.layout(L.base);

/* Buzz Tarot · tarot.js — booth, loaded on first entry by loadBooth() */
if(typeof BUILD==='undefined'||BUILD!=='7037808d6a'){window.__stale=1;throw new Error('booth file is from a newer deploy; reloading')}
/* ===== Tarot data (78 cards) ===== */
const MAJ=[
 ['0','THE FOOL','คนเขลา','g','การเริ่มต้นใหม่ · อิสระ · ความกล้า|เปิดใจรับประสบการณ์ใหม่ ก้าวแรกแม้ยังไม่พร้อมก็พาไปได้ไกล','ประมาท · ลังเล · เสี่ยงเกินตัว|ระวังการตัดสินใจหุนหันพลันแล่น เช็กรายละเอียดก่อนกระโดด',['#C6F5A6','#3FAF5A'],'dots'],
 ['I','THE MAGICIAN','นักมายากล','g','ความสามารถ · ลงมือทำ · พลังสร้างสรรค์|คุณมีเครื่องมือครบแล้ว ถึงเวลาเปลี่ยนความคิดให้เป็นผลงาน','หลอกลวง · ศักยภาพที่ถูกทิ้งไว้ · ขาดโฟกัส|ระวังคำพูดที่ฟังดูดีเกินจริง และอย่าปล่อยฝีมือตัวเองให้สูญเปล่า',['#DEC2FF','#6B3BD1'],'swirl'],
 ['II','THE HIGH PRIESTESS','นักบวชหญิง','n','สัญชาตญาณ · ความลับ · ปัญญาภายใน|ฟังเสียงข้างในให้มาก คำตอบที่ต้องการอยู่ในความเงียบ','ละเลยความรู้สึก · ข้อมูลที่ซ่อนอยู่ · สับสน|มีบางอย่างยังไม่ถูกเปิดเผย อย่าเพิกเฉยต่อลางสังหรณ์',['#C9D6FF','#3A4BB0'],'crescents'],
 ['III','THE EMPRESS','จักรพรรดินี','g','ความอุดมสมบูรณ์ · ความรัก · การดูแล|ช่วงเวลาแห่งความงอกงาม ทั้งเรื่องใจ งาน และรายได้','พึ่งพามากไป · ลืมดูแลตัวเอง · ติดขัด|กลับมาดูแลตัวเองก่อน แล้วสิ่งรอบตัวจะงอกงามตาม',['#FFE0A8','#C8287A'],'diamonds'],
 ['IV','THE EMPEROR','จักรพรรดิ','n','ความมั่นคง · ภาวะผู้นำ · ระเบียบ|วางโครงสร้างให้ชัด ความหนักแน่นจะทำให้ทุกอย่างเดินหน้า','เผด็จการ · ดื้อรั้น · ขาดวินัย|ยืดหยุ่นขึ้นบ้าง การควบคุมทุกอย่างอาจทำให้เหนื่อยเปล่า',['#FFC9A8','#B8323A'],'diamonds'],
 ['V','THE HIEROPHANT','พระสังฆราช','n','ประเพณี · การเรียนรู้ · ที่ปรึกษา|ทำตามแบบแผนที่พิสูจน์แล้ว หรือขอคำแนะนำจากผู้มีประสบการณ์','แหกกรอบ · ตั้งคำถาม · ความเชื่อส่วนตัว|ถึงเวลาหาวิธีของตัวเอง ไม่จำเป็นต้องทำตามทุกคน',['#FFD6C2','#9E2A3A'],'dots'],
 ['VI','THE LOVERS','คู่รัก','g','ความรัก · ความสัมพันธ์ · การเลือก|ทางเลือกสำคัญที่ต้องฟังทั้งหัวใจและเหตุผล ความสัมพันธ์กลมเกลียว','ไม่ลงรอย · ลังเล · ค่านิยมไม่ตรงกัน|คุยกันตรง ๆ ว่าแต่ละฝ่ายต้องการอะไรจริง ๆ',['#FFD0DC','#E5537E'],'hearts'],
 ['VII','THE CHARIOT','รถศึก','g','ชัยชนะ · ความมุ่งมั่น · การเดินทาง|ควบคุมทิศทางให้มั่น แล้วคุณจะไปถึงเป้าหมาย','หลงทิศ · ขาดการควบคุม · ติดขัด|หยุดทบทวนเป้าหมายก่อน อย่าเร่งไปในทางที่ไม่ใช่',['#BFE3FF','#2F6FD0'],'stars'],
 ['VIII','STRENGTH','พลัง','g','ความกล้าหาญ · ความอ่อนโยน · อดทน|พลังที่แท้จริงคือความใจเย็น ความนุ่มนวลชนะความแข็งกร้าว','ไม่มั่นใจ · ใจร้อน · อ่อนล้า|ให้กำลังใจตัวเองบ้าง คุณแข็งแกร่งกว่าที่คิด',['#FFF0B0','#E08A2E'],'leaves'],
 ['IX','THE HERMIT','ฤาษี','n','ทบทวนตัวเอง · ความสงบ · แสงนำทาง|ปลีกตัวสักพักเพื่อหาคำตอบ ความเงียบจะช่วยให้เห็นทางชัด','โดดเดี่ยวเกินไป · ปิดกั้น · หลงทาง|อย่าแยกตัวนานเกิน ลองเปิดใจคุยกับคนที่ไว้ใจ',['#9AA6E0','#1E255E'],'stars'],
 ['X','WHEEL OF FORTUNE','กงล้อแห่งโชคชะตา','g','โชคชะตา · จังหวะดี · การเปลี่ยนแปลง|วงล้อหมุนมาทางคุณ คว้าโอกาสที่เข้ามาไว้ให้ทัน','โชคไม่เข้าข้าง · ต้านการเปลี่ยนแปลง · วนซ้ำ|ช่วงขาลงเป็นเรื่องชั่วคราว ปรับตัวแล้ววงล้อจะหมุนกลับ',['#FFE9A6','#F29A2E'],'hex'],
 ['XI','JUSTICE','ความยุติธรรม','n','ความยุติธรรม · ความจริง · เหตุและผล|ผลลัพธ์จะออกมาอย่างเป็นธรรม ทำสิ่งที่ถูกต้องไว้','ไม่ยุติธรรม · เลี่ยงความรับผิดชอบ · ลำเอียง|ตรวจสอบเอกสารและข้อตกลงให้ดี ยอมรับในส่วนที่ต้องรับผิดชอบ',['#E8D0FF','#6A2C8E'],'diamonds'],
 ['XII','THE HANGED MAN','คนแขวน','n','หยุดรอ · มุมมองใหม่ · การปล่อยวาง|ลองมองจากอีกมุม การรอคอยตอนนี้มีความหมาย','ยื้อไม่จบ · ต่อต้าน · เสียเวลา|ถึงเวลาตัดสินใจ อย่าค้างอยู่ที่เดิมนานเกินไป',['#BFF0E6','#1F8A7A'],'swirl'],
 ['XIII','DEATH','ความเปลี่ยนแปลง','n','การสิ้นสุด · เปลี่ยนผ่าน · เริ่มบทใหม่|บางสิ่งจบลงเพื่อเปิดทางให้สิ่งใหม่ที่ดีกว่า','กลัวการเปลี่ยนแปลง · ยึดติด · ค้างคา|ปล่อยสิ่งที่หมดเวลาไปแล้ว ชีวิตจะเบาขึ้น',['#F6C6A0','#4A2A6A'],'dots'],
 ['XIV','TEMPERANCE','ความพอดี','g','ความพอดี · สมดุล · ความอดทน|ผสมผสานทุกอย่างอย่างพอดี ค่อยเป็นค่อยไปแล้วจะลงตัว','สุดโต่ง · ขาดสมดุล · ใจร้อน|กลับมาหาจุดกึ่งกลาง อย่าทุ่มสุดตัวไปด้านเดียว',['#D7F2FF','#5AA0E0'],'drops'],
 ['XV','THE DEVIL','ปีศาจ','c','พันธนาการ · สิ่งล่อใจ · ความหลงใหล|ระวังนิสัยหรือความสัมพันธ์ที่ฉุดคุณไว้ คุณปลดโซ่ได้เสมอ','หลุดพ้น · ตื่นรู้ · ตัดสิ่งไม่ดี|คุณเริ่มมองเห็นและถอยออกจากสิ่งที่ฉุดรั้ง',['#FFB0A0','#7A1020'],'diamonds'],
 ['XVI','THE TOWER','หอคอย','c','เปลี่ยนแปลงกะทันหัน · ความจริงเปิดเผย · ตื่น|สิ่งที่ไม่มั่นคงพังลง เพื่อสร้างใหม่ให้แข็งแรงกว่าเดิม','เลี่ยงหายนะ · กลัวการเปลี่ยน · ยื้อ|การเปลี่ยนแปลงกำลังมา เตรียมตัวไว้ดีกว่าหลีกหนี',['#B8B4D8','#2A2350'],'drops'],
 ['XVII','THE STAR','ดวงดาว','g','ความหวัง · การเยียวยา · แรงบันดาลใจ|หลังพายุคือฟ้าใส สิ่งที่หวังกำลังค่อย ๆ เป็นจริง','หมดหวัง · ขาดศรัทธา · เหนื่อยใจ|พักใจสักนิด แล้วจุดประกายความหวังเล็ก ๆ ขึ้นใหม่',['#B4E6FF','#3B7BD8'],'stars'],
 ['XVIII','THE MOON','ดวงจันทร์','c','ความไม่แน่นอน · ภาพลวง · สัญชาตญาณ|ทุกอย่างยังคลุมเครือ เชื่อความรู้สึก แต่ตรวจสอบข้อเท็จจริงด้วย','ความจริงปรากฏ · คลายกังวล · ชัดเจนขึ้น|หมอกเริ่มจาง ความสับสนกำลังคลี่คลาย',['#AEB6FF','#2B2F8F'],'crescents'],
 ['XIX','THE SUN','ดวงอาทิตย์','g','ความสุข · ความสำเร็จ · พลังบวก|ช่วงเวลาสดใสที่สุด ทุกอย่างเป็นใจและเต็มไปด้วยรอยยิ้ม','สุขน้อยลง · มองโลกสวยเกินไป · ล่าช้า|ความสุขยังอยู่ แค่อาจมาช้ากว่าที่คิดเล็กน้อย',['#FFF6B0','#FF9A1F'],'rays'],
 ['XX','JUDGEMENT','การพิพากษา','g','การตื่นรู้ · การให้อภัย · โอกาสครั้งใหม่|ถึงเวลาประเมินตัวเองและตอบรับเสียงเรียกสู่ก้าวต่อไป','ตัดสินตัวเอง · ลังเล · ไม่กล้าก้าว|อย่าโทษตัวเองนัก บทเรียนในอดีตคือแรงส่ง',['#E0F0FF','#4A8BD8'],'dots'],
 ['XXI','THE WORLD','โลก','g','ความสมบูรณ์ · ความสำเร็จ · การบรรลุ|การเดินทางครบรอบอย่างงดงาม ฉลองความสำเร็จได้เลย','ยังไม่จบ · ขาดอีกนิด · ทางลัด|เหลืออีกนิดเดียว อย่าเพิ่งทิ้งกลางทาง',['#C8B8FF','#2E2A8F'],'stars'],
];
const SUITS={
 wands:{en:'WANDS',th:'ไม้เท้า',el:'ธาตุไฟ',main:'#FF7A3D',light:'#FFD0A8',bg:['#FFDDB0','#E0552A'],pat:'flames',bg1:'#3A1206',bg2:'#B8401A'},
 cups:{en:'CUPS',th:'ถ้วย',el:'ธาตุน้ำ',main:'#3FA7FF',light:'#A6E4FF',bg:['#C4ECFF','#2F7FD6'],pat:'drops',bg1:'#0A1F55',bg2:'#1F56B8'},
 swords:{en:'SWORDS',th:'ดาบ',el:'ธาตุลม',main:'#9B8CFF',light:'#DCD6FF',bg:['#E0DEFF','#5B4FC0'],pat:'swirl',bg1:'#1A1450',bg2:'#4A3FB0'},
 pentacles:{en:'PENTACLES',th:'เหรียญ',el:'ธาตุดิน',main:'#4FD35A',light:'#C8FF8E',bg:['#DAF6B0','#3E9F4E'],pat:'hex',bg1:'#0B3A2B',bg2:'#1C7346'},
};
const RK_EN=['ACE','TWO','THREE','FOUR','FIVE','SIX','SEVEN','EIGHT','NINE','TEN','PAGE','KNIGHT','QUEEN','KING'];
const RK_TH=['เอซ','สอง','สาม','สี่','ห้า','หก','เจ็ด','แปด','เก้า','สิบ','เพจ','อัศวิน','ราชินี','ราชา'];
const RK_B=['A','2','3','4','5','6','7','8','9','10','P','Kn','Q','K'];
const MIN={
 wands:[
  ['g','แรงบันดาลใจ · เริ่มโปรเจกต์ · พลังไฟ|ไอเดียใหม่ลุกโชน ลงมือตอนที่ไฟยังแรง','ล่าช้า · ขาดแรงจูงใจ · เริ่มไม่ติด|พักให้ไฟกลับมาก่อน แล้วค่อยเริ่มใหม่'],
  ['n','วางแผน · มองอนาคต · ตัดสินใจ|ถึงเวลาเลือกเส้นทางและวางแผนก้าวต่อไป','กลัวการเปลี่ยนแปลง · แผนไม่ชัด|อย่าวนอยู่ในพื้นที่ปลอดภัยนานเกินไป'],
  ['g','ขยายตัว · มองไกล · ความก้าวหน้า|สิ่งที่ลงแรงไว้เริ่มเห็นผล โอกาสใหม่มาจากที่ไกล','อุปสรรค · ผิดหวังเล็ก ๆ|ผลลัพธ์อาจช้ากว่าที่คาด ปรับแผนเล็กน้อย'],
  ['g','เฉลิมฉลอง · ความสุขในบ้าน · ความมั่นคง|ช่วงเวลาแห่งการเฉลิมฉลองกับคนที่รัก','ความไม่ลงรอยในบ้าน · ช่วงเปลี่ยนผ่าน|ปรับความเข้าใจกับคนใกล้ตัว'],
  ['c','การแข่งขัน · ความขัดแย้ง · ถกเถียง|ความเห็นต่างทำให้วุ่นวาย แต่ช่วยให้ไอเดียคมขึ้น','เลี่ยงปัญหา · ยุติความขัดแย้ง|หาทางประนีประนอมได้แล้ว'],
  ['g','ชัยชนะ · การยอมรับ · ความภูมิใจ|ผลงานได้รับคำชม ความสำเร็จเป็นที่ประจักษ์','หลงตัวเอง · ไม่ได้รับการยอมรับ|ทำงานต่อไป อย่ายึดติดกับคำชม'],
  ['n','ยืนหยัด · ปกป้อง · ท้าทาย|ยืนหยัดในจุดยืนของคุณ ตอนนี้คุณได้เปรียบอยู่','ถอดใจ · ถูกกดดัน|เลือกศึกที่คุ้มค่าจะสู้'],
  ['g','รวดเร็ว · ข่าวดี · ความเคลื่อนไหว|เรื่องต่าง ๆ เดินหน้าเร็ว มีข่าวที่รอคอย','ล่าช้า · ร้อนรน|อย่าเร่งเกินไป บางเรื่องต้องรอจังหวะ'],
  ['n','ความทรหด · อดทน · ใกล้เส้นชัย|เหนื่อยแต่ใกล้สำเร็จแล้ว อดทนอีกนิด','หมดแรง · ระแวง|พักบ้าง อย่าแบกทุกอย่างไว้คนเดียว'],
  ['c','ภาระหนัก · ความรับผิดชอบ · เหนื่อยล้า|แบกงานมากเกินไป แบ่งงานบ้างจะดีกว่า','ปล่อยภาระ · กระจายงาน|เริ่มวางสิ่งที่ไม่จำเป็นลงได้แล้ว'],
  ['g','ความกระตือรือร้น · ข่าวดี · สำรวจ|ข่าวสารหรือโอกาสใหม่ที่น่าตื่นเต้นกำลังมา','ขาดทิศทาง · ไอเดียไม่ไปต่อ|โฟกัสสิ่งเดียวให้สุดก่อน'],
  ['g','ลุย · ผจญภัย · ความหลงใหล|พุ่งชนเป้าหมายด้วยพลังเต็มเปี่ยม','ใจร้อน · หุนหัน|ช้าลงนิดเพื่อไม่พลาด'],
  ['g','ความมั่นใจ · มีเสน่ห์ · อบอุ่น|ความมั่นใจของคุณดึงดูดผู้คนและโอกาส','อิจฉา · ไม่มั่นใจ|กลับมาเชื่อในคุณค่าของตัวเอง'],
  ['g','ผู้นำ · วิสัยทัศน์ · ลงมือจริง|คุณพร้อมนำทีมไปสู่เป้าหมายใหญ่','เผด็จการ · คาดหวังสูงเกิน|ฟังคนอื่นบ้าง'],
 ],
 cups:[
  ['g','รักใหม่ · ความรู้สึกเอ่อล้น · เมตตา|หัวใจเปิดกว้าง ความรักและความสุขไหลเข้ามา','เก็บกด · ปิดใจ|ให้เวลาหัวใจได้รู้สึก'],
  ['g','คู่ใจ · ความผูกพัน · ความร่วมมือ|ความสัมพันธ์ที่ลงตัว ทั้งคนรักและหุ้นส่วน','ไม่สมดุล · ห่างเหิน|คุยเพื่อปรับความเข้าใจ'],
  ['g','มิตรภาพ · ฉลอง · ชุมชน|สนุกกับเพื่อนฝูง มีงานรื่นเริง','สังสรรค์มากไป · มือที่สาม|เลือกคบคนที่จริงใจ'],
  ['n','เบื่อหน่าย · มองข้ามโอกาส · ทบทวน|มีของดีอยู่ตรงหน้า แต่คุณยังมองไม่เห็น','ตื่นตัว · รับโอกาสใหม่|เริ่มเปิดรับสิ่งใหม่แล้ว'],
  ['c','ผิดหวัง · เสียดาย · โศกเศร้า|ยังมีถ้วยที่ตั้งอยู่ข้างหลัง อย่ามองแต่สิ่งที่เสียไป','ก้าวผ่าน · ให้อภัย|แผลเริ่มหาย ก้าวต่อได้'],
  ['n','ความทรงจำ · วัยเด็ก · ความอบอุ่น|เรื่องเก่าดี ๆ หรือคนเก่ากลับมา','ติดอยู่กับอดีต|อยู่กับปัจจุบันให้มากขึ้น'],
  ['c','ทางเลือกมากมาย · ฝันกลางวัน · ภาพลวง|ตัวเลือกเยอะจนสับสน เลือกสิ่งที่จับต้องได้','ชัดเจนขึ้น · ตัดสินใจได้|เห็นแล้วว่าอะไรคือของจริง'],
  ['n','เดินจากไป · ค้นหาความหมาย|ถึงเวลาทิ้งสิ่งที่ไม่เติมเต็มใจ','กลัวจะไป · วนเวียน|ลังเลระหว่างอยู่กับไป ฟังใจตัวเอง'],
  ['g','สมหวัง · ความพอใจ · ไพ่แห่งคำอธิษฐาน|สิ่งที่ปรารถนามีโอกาสเป็นจริง','โลภ · ไม่รู้จักพอ|ความสุขไม่ได้อยู่ที่ได้ครบทุกอย่าง'],
  ['g','ครอบครัวอบอุ่น · ความสุขสมบูรณ์|ความรักกลมเกลียว บ้านคือที่พักใจ','ครอบครัวไม่ลงรอย · ภาพไม่ตรงความจริง|เติมความเข้าใจให้กัน'],
  ['g','ข่าวดีทางใจ · ความอ่อนโยน · จินตนาการ|มีข้อความหวาน ๆ หรือเรื่องน่ารักเข้ามา','อ่อนไหวเกิน · ยังไม่โต|อย่าเก็บทุกเรื่องมาคิดมาก'],
  ['g','โรแมนติก · ข้อเสนอ · ทำตามหัวใจ|มีคนเข้ามาพร้อมความรู้สึกดี ๆ','อารมณ์แปรปรวน · สัญญาลม ๆ|ดูที่การกระทำมากกว่าคำพูด'],
  ['g','เข้าอกเข้าใจ · ใส่ใจ · สัญชาตญาณ|ความเมตตาของคุณเยียวยาคนรอบตัว','อ่อนไหวเกิน · พึ่งพาคนอื่น|ดูแลใจตัวเองก่อน'],
  ['g','สมดุลทางใจ · ใจกว้าง · สุขุม|รับมือกับอารมณ์ได้อย่างมีวุฒิภาวะ','เก็บกด · เอาแต่ใจ|ยอมรับความรู้สึกตัวเองตรง ๆ'],
 ],
 swords:[
  ['g','ความคิดแจ่มชัด · ความจริง · ชนะ|เห็นภาพชัด ตัดสินใจได้เด็ดขาด','สับสน · คิดลบ|ชะลอการตัดสินใจไว้จนกว่าจะชัด'],
  ['c','ทางตัน · ลังเล · ปิดตา|ต้องเลือก แต่ยังไม่อยากเผชิญความจริง','ข้อมูลล้น · เริ่มตัดสินใจได้|ถอดผ้าปิดตาแล้วมองตามจริง'],
  ['c','เจ็บปวด · เสียใจ · ความจริงที่เจ็บ|ให้เวลากับความเสียใจ แล้วมันจะผ่านไป','ฟื้นตัว · ให้อภัย|แผลใจกำลังสมาน'],
  ['n','พักผ่อน · ฟื้นฟู · สงบ|ร่างกายและใจต้องการพัก','หมดไฟ · ฝืนตัวเอง|อย่าฝืนจนพัง'],
  ['c','ชนะแต่เสีย · ขัดแย้ง · ทิฐิ|บางครั้งการชนะก็ไม่คุ้มกับสิ่งที่เสียไป','คืนดี · ปล่อยวาง|หยุดศึกแล้วคุยกันใหม่'],
  ['n','เดินหน้า · เปลี่ยนผ่าน · ออกจากปัญหา|กำลังเคลื่อนไปสู่สถานการณ์ที่ดีขึ้น','ติดค้าง · ไปไม่ได้|เคลียร์เรื่องเก่าให้จบก่อนเดินต่อ'],
  ['c','แผนลับ · ความไม่ซื่อ · หลบเลี่ยง|ระวังคนไม่จริงใจ หรือการทำอะไรลับหลัง','สารภาพ · ความจริงปรากฏ|ความจริงกำลังจะเปิดเผย'],
  ['c','ติดกับ · จำกัดตัวเอง · ความกลัว|กรงที่ขังคุณมาจากความคิดเป็นส่วนใหญ่','หลุดพ้น · มุมมองใหม่|คุณเริ่มเห็นทางออก'],
  ['c','กังวล · นอนไม่หลับ · คิดมาก|ความกลัวในหัวใหญ่กว่าความจริง','คลายกังวล · ขอความช่วยเหลือ|พูดออกมาแล้วจะเบาลง'],
  ['c','จุดจบ · เจ็บที่สุด · ถึงก้นบึ้ง|แย่ที่สุดผ่านไปแล้ว จากนี้มีแต่ดีขึ้น','ฟื้นตัว · เริ่มใหม่|ลุกขึ้นได้อีกครั้ง'],
  ['n','ใฝ่รู้ · ช่างสังเกต · ความคิดใหม่|ตั้งคำถามและเรียนรู้สิ่งใหม่','พูดไม่คิด · ซุบซิบ|ระวังคำพูด'],
  ['n','เด็ดขาด · รวดเร็ว · ตรงไปตรงมา|พุ่งเข้าหาเป้าหมายด้วยความคิดเฉียบคม','ใจร้อน · ปะทะ|คิดก่อนพูด'],
  ['n','ตรงไปตรงมา · เฉียบแหลม · อิสระ|ใช้เหตุผลและความชัดเจนนำทาง','เย็นชา · ปากร้าย|เติมความอ่อนโยนลงในคำพูด'],
  ['n','ปัญญา · ความยุติธรรม · หลักการ|ตัดสินใจด้วยตรรกะและหลักการ','ใช้อำนาจผิด · เข้มงวดเกิน|ใช้ใจร่วมกับเหตุผล'],
 ],
 pentacles:[
  ['g','โอกาสทางการเงิน · ความมั่งคั่ง · เริ่มต้นมั่นคง|มีช่องทางรายได้หรืองานใหม่ที่มั่นคง','พลาดโอกาส · ใช้เงินไม่วางแผน|วางแผนการเงินให้รอบคอบ'],
  ['n','ปรับสมดุล · จัดการหลายอย่าง · ยืดหยุ่น|บริหารเวลาและเงินได้อย่างคล่องตัว','จัดการไม่ไหว · รับงานมากเกิน|ลดภาระบางอย่างลง'],
  ['g','ทีมเวิร์ก · ฝีมือ · การเรียนรู้|ผลงานดีเพราะร่วมมือกัน ฝีมือคุณเป็นที่ยอมรับ','ทีมไม่ประสาน · งานหยาบ|สื่อสารในทีมให้ชัดเจน'],
  ['n','เก็บออม · มั่นคง · ควบคุม|รักษาสิ่งที่มีไว้ แต่อย่ายึดแน่นจนเกินไป','ตระหนี่ หรือ ฟุ่มเฟือย|หาจุดพอดีของการใช้จ่าย'],
  ['c','ขัดสน · ความยากลำบาก · โดดเดี่ยว|ช่วงตึงตัว แต่ความช่วยเหลืออยู่ใกล้กว่าที่คิด','ฟื้นตัว · ได้รับความช่วยเหลือ|สถานการณ์เริ่มดีขึ้น'],
  ['g','ให้และรับ · ความเอื้อเฟื้อ · แบ่งปัน|การแบ่งปันนำความสมดุลมาให้','หนี้สิน · ให้แบบมีเงื่อนไข|ระวังเรื่องการยืมคืน'],
  ['n','รอผล · ลงทุนระยะยาว · ความอดทน|สิ่งที่ปลูกไว้กำลังเติบโต รออีกนิด','อยากได้ผลเร็ว · ผลตอบแทนน้อย|ทบทวนว่าลงแรงถูกที่หรือยัง'],
  ['g','ฝึกฝน · ทุ่มเท · ความชำนาญ|ทำซ้ำอย่างตั้งใจ แล้วจะเชี่ยวชาญ','งานจำเจ · ขาดความตั้งใจ|หาแรงบันดาลใจใหม่ให้งาน'],
  ['g','พึ่งพาตัวเองได้ · ความสบาย · ผลแห่งความพยายาม|เพลิดเพลินกับสิ่งที่สร้างมาด้วยตัวเอง','ใช้จ่ายเกินตัว · พึ่งพาคนอื่น|ระวังความฟุ่มเฟือย'],
  ['g','มั่งคั่งยั่งยืน · มรดก · ครอบครัว|ความมั่นคงระยะยาวที่ส่งต่อได้','ปัญหาเงินในครอบครัว · สูญเสีย|เคลียร์เรื่องทรัพย์สินให้ชัดเจน'],
  ['g','เรียนรู้ · โอกาสใหม่ · ตั้งเป้า|เริ่มเรียนหรือเริ่มเก็บเงินเพื่อเป้าหมาย','ขาดความต่อเนื่อง · ผัดวัน|ลงมือทำให้สม่ำเสมอ'],
  ['n','ขยัน · มั่นคง · ทีละก้าว|ค่อย ๆ ไป แต่ถึงแน่นอน','เฉื่อย · ติดกรอบ|ขยับออกจากความเคยชิน'],
  ['g','ดูแลบ้าน · มั่นคงทางการเงิน · อบอุ่น|จัดการชีวิตได้ลงตัวทั้งงานและบ้าน','ทำงานจนลืมตัวเอง · กังวลเรื่องเงิน|แบ่งเวลาให้ตัวเองบ้าง'],
  ['g','ความมั่งคั่ง · ธุรกิจ · ความสำเร็จมั่นคง|ประสบความสำเร็จทั้งการเงินและการงาน','ยึดติดวัตถุ · ดื้อ|เงินสำคัญ แต่ไม่ใช่ทุกอย่าง'],
 ],
};
const ADV={
 general:{g:'ภาพรวมเป็นบวก จังหวะนี้เหมาะกับการลงมือ',n:'ภาพรวมกลาง ๆ ค่อย ๆ ไปอย่างมีสติ',c:'มีเรื่องให้ระวัง ใช้ความรอบคอบเป็นเกราะ'},
 love:{g:'ความรู้สึกดี ๆ กำลังเบ่งบาน กล้าแสดงออกได้เลย',n:'ให้เวลาและการพูดคุยเป็นตัวช่วย',c:'ระวังความเข้าใจผิด ฟังอีกฝ่ายให้มาก'},
 money:{g:'มีโอกาสรับทรัพย์ แบ่งส่วนหนึ่งเก็บไว้ด้วย',n:'การเงินทรงตัว ใช้จ่ายตามแผน',c:'ชะลอการลงทุนหรือการซื้อของชิ้นใหญ่ไว้ก่อน'},
 work:{g:'ผลงานเด่น เหมาะกับการนำเสนอและขอโอกาส',n:'ทำส่วนของตัวเองให้ดี รอจังหวะที่ใช่',c:'เช็กรายละเอียดและข้อตกลงให้รอบคอบ'},
};
const DECK=[];
MAJ.forEach((m,i)=>{const sp=s=>{const[a,b]=s.split('|');return{kw:a,tx:b}};DECK.push({id:'m'+i,major:true,n:i,num:m[0],en:m[1],th:m[2],tone:m[3],up:sp(m[4]),rev:sp(m[5]),bg:m[6],pat:m[7]})});
Object.keys(MIN).forEach(su=>MIN[su].forEach((m,r)=>{const sp=s=>{const[a,b]=s.split('|');return{kw:a,tx:b}};const S=SUITS[su];
  DECK.push({id:su[0]+r,major:false,suit:su,rank:r,num:RK_B[r],en:RK_EN[r]+' OF '+S.en,th:RK_TH[r]+S.th,tone:m[0],up:sp(m[1]),rev:sp(m[2]),bg:S.bg,pat:S.pat})}));

/* luck tier of a card: 0 take care, 1 balanced, 2 lucky, 3 super lucky, 4 jackpot. Fixed by meaning, never by odds. */
const BONUS=new Set(['m19','m21','m17','m10','m3','m20','c8','c9','p9','w5']);
function tierOf(cd,rev){const up=BONUS.has(cd.id)?4:cd.tone==='g'?(cd.major?3:2):cd.tone==='n'?1:0;return rev?{4:2,3:1,2:1,1:0,0:1}[up]:up}
const TIER_GEM=['#8FD8F0','#7CF06E','#5AD7FF','#D68BFF','#FF7AB8'];
/* suit symbols, centred at x,y, size s (half height) */
function sym(su,x,y,s,rot=0){
  g.save();g.translate(x,y);g.rotate(rot);const k=s/100;g.scale(k,k);
  if(su==='wands'){toon(R4(-13,-70,26,170,13),WOOD,{lw:7,ox:-4,oy:-4,hl:[-5,0,4,50]});for(const yy of[-20,30])line([[-13,yy],[13,yy-8]],5);
    toon(()=>{g.beginPath();g.moveTo(0,-150);g.bezierCurveTo(40,-110,36,-80,0,-70);g.bezierCurveTo(-36,-80,-40,-110,0,-150);g.closePath()},['#FF8A3D','#E0552A','#FFD38A'],{lw:6,ox:-4,oy:-6});
    toon(E(0,-88,13,16),['#FFE45C','#F5A623','#fff'],{lw:0,ox:-2,oy:-2});toon(E(22,-30,22,10,-.5),['#6BD46A','#2E8B3A','#C8FFB0'],{lw:5,ox:-3,oy:-3})}
  if(su==='cups'){toon(()=>{g.beginPath();g.moveTo(-70,-80);g.quadraticCurveTo(-70,20,0,26);g.quadraticCurveTo(70,20,70,-80);g.closePath()},GOLD,{lw:7,ox:-10,oy:-8,hl:[-40,-50,10,24,-.2]});
    toon(E(0,-80,70,16),['#FFB627','#E08A12','#FFE08A'],{lw:6,ox:-4,oy:-3});toon(R4(-10,24,20,46,6),GOLD,{lw:6,ox:-3,oy:-3});toon(E(0,80,46,14),GOLD,{lw:6,ox:-4,oy:-4});
    toon(E(-40,-46,7,12),['#FFB627','#E08A12','#FFE08A'],{lw:3,ox:-1,oy:-1});toon(C(30,-30,9),BLUEJ,{lw:3,ox:-1,oy:-1})}
  if(su==='swords'){toon(POLY([[0,-150],[18,-110],[16,40],[-16,40],[-18,-110]]),SILV,{lw:6,ox:-6,oy:-4,hl:[-6,-60,3,60]});line([[0,-130],[0,30]],3);
    toon(R4(-56,36,112,20,10),GOLD,{lw:6,ox:-3,oy:-3});toon(R4(-10,56,20,52,6),tri('#7A3BD1'),{lw:6,ox:-3,oy:-3});toon(C(0,118,15),GOLD,{lw:5,ox:-3,oy:-3})}
  if(su==='pentacles'){toon(C(0,0,92),GOLD,{lw:8,ox:-10,oy:-12,hl:[-40,-44,22,12,-.6]});toon(C(0,0,70),['#FFC93C','#E08A12','#FFF0A0'],{lw:5,ox:4,oy:6});
    toon(hexP(0,0,50),['#FFB627','#D98A0E','#FFE08A'],{lw:6,ox:-4,oy:-5});toon(()=>{g.beginPath();g.moveTo(0,-30);g.bezierCurveTo(26,0,22,26,0,28);g.bezierCurveTo(-22,26,-26,0,0,-30);g.closePath()},['#FFF2B0','#FFC93C','#fff'],{lw:5,ox:-3,oy:-4})}
  g.restore();
}
function pattern(type,w,h){
  g.save();g.fillStyle='rgba(255,255,255,.2)';g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=4;
  for(let y=-20,r=0;y<h+40;y+=56,r++)for(let x=(r%2)*30-30;x<w+40;x+=60){
    if(type==='dots'){g.beginPath();g.arc(x,y,9,0,TAU);g.fill()}
    if(type==='stars'){star(x,y,13,5,4,0)();g.fill()}
    if(type==='hearts'){heart(x,y,11)();g.fill()}
    if(type==='swirl'){g.beginPath();for(let a=0;a<TAU*1.6;a+=.2){const q=2+a*3.2;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.stroke()}
    if(type==='crescents'){g.beginPath();g.arc(x,y,12,Math.PI*.3,Math.PI*1.7);g.arc(x+6,y,9,Math.PI*1.6,Math.PI*.4,true);g.closePath();g.fill()}
    if(type==='diamonds'){g.beginPath();g.moveTo(x,y-14);g.lineTo(x+10,y);g.lineTo(x,y+14);g.lineTo(x-10,y);g.closePath();g.fill()}
    if(type==='drops'){g.beginPath();g.moveTo(x,y-14);g.quadraticCurveTo(x+11,y+2,x,y+9);g.quadraticCurveTo(x-11,y+2,x,y-14);g.fill()}
    if(type==='flames'){g.beginPath();g.moveTo(x,y-16);g.quadraticCurveTo(x+14,y,x+4,y+10);g.quadraticCurveTo(x,y+2,x-6,y+10);g.quadraticCurveTo(x-12,y-2,x,y-16);g.fill()}
    if(type==='leaves'){g.beginPath();g.ellipse(x,y,6,13,.7,0,TAU);g.fill()}
  }
  if(type==='hex'){for(let y=0,r=0;y<h+60;y+=48,r++)for(let x=(r%2)*28-28;x<w+60;x+=56){hexP(x,y,26)();g.stroke()}}
  if(type==='rays'){g.translate(w/2,h*.38);for(let i=0;i<18;i++){g.rotate(TAU/18);g.beginPath();g.moveTo(0,0);g.lineTo(-40,-900);g.lineTo(40,-900);g.closePath();g.fill()}}
  g.restore();
}
function cloud(x,y,s){toon(()=>{g.beginPath();g.arc(x-40*s,y,34*s,Math.PI*.5,Math.PI*1.5);g.arc(x-6*s,y-28*s,38*s,Math.PI,Math.PI*1.95);g.arc(x+38*s,y-6*s,30*s,Math.PI*1.3,Math.PI*.5);g.closePath()},['#FFFFFF','#CFDDF0','#fff'],{lw:6,ox:-5,oy:-6})}
function shadowE(x,y,rx){g.fillStyle='rgba(26,16,51,.32)';g.beginPath();g.ellipse(x,y,rx,22,0,0,TAU);g.fill()}
/* major arcana scenes (art window 34..542 x 34..774) */
const BX=288,BY=474;
const MAJOR_ART=[
 /*0 fool*/()=>{shadowE(288,706,140);bee(BX,BY,1.02,{eyes:'open',mouth:'grin',tilt:-.06,hands:[[-104,100],[110,92]]});rod([384,560],[452,330],7,'#B7743A');toon(C(452,318,44),RED,{lw:7,ox:-7,oy:-8,hl:[436,300,10,7]});
   g.save();C(452,318,44)();g.clip();g.fillStyle='#fff';for(const[a,b]of[[430,300],[470,330],[445,345],[475,295]]){g.beginPath();g.arc(a,b,6,0,TAU);g.fill()}g.restore();line([[420,286],[452,300],[484,286]],5);toon(E(140,690,40,12),['#FFFFFF','#D8E2F0','#fff'],{lw:4})},
 /*1 magician*/()=>{inf(288,206,70);shadowE(288,706,140);bee(BX,BY+16,1,{eyes:'wink',mouth:'smirk',tilt:.05,hands:[[-104,100],[118,80]],cape:'#7A3BD1'});rod([402,536],[470,346],8,'#3B2550');line([[465,361],[470,346]],8,'#fff');toon(star(476,328,40,18),GOLD,{lw:6,ox:-5,oy:-6});sparkle(410,296,14);sparkle(520,396,10);sparkle(110,300,10);
   toon(R4(70,640,436,40,10),tri('#8E5BE0'),{lw:6,ox:-5,oy:-5});sym('cups',130,620,22);sym('pentacles',446,622,22);sym('swords',200,600,30,-.4)},
 /*2 priestess*/()=>{toon(R4(58,110,62,660,10),DRK,{lw:6,ox:-5,oy:-5});toon(R4(456,110,62,660,10),WHT,{lw:6,ox:-5,oy:-5});g.fillStyle='#fff';g.font='36px "Lilita One"';g.textAlign='center';g.fillText('B',89,160);g.fillStyle=INK;g.fillText('J',487,160);
   shadowE(288,706,140);bee(BX,BY,1,{eyes:'sleepy',mouth:'smile',hat:'tiara',robe:'#4F6BD8',hands:[[-60,110],[60,110]]});toon(()=>{g.beginPath();g.moveTo(220,560);g.lineTo(356,560);g.lineTo(350,640);g.lineTo(226,640);g.closePath()},['#FFF4D6','#E0C890','#fff'],{lw:6,ox:-4,oy:-4});line([[288,560],[288,640]],4);line([[240,585],[275,585]],3);line([[300,585],[336,585]],3)},
 /*3 empress*/()=>{shadowE(288,706,150);for(let i=0;i<5;i++){const x=80+i*104;rod([x,770],[x,600],5,'#E0B040');toon(E(x,590,14,26),['#FFD86B','#D9A020','#FFF2B0'],{lw:4,ox:-2,oy:-3})}
   bee(BX,BY,1.02,{eyes:'sleepy',mouth:'smile',cape:'#C23A9E',hat:'crown',hands:[[-100,100],[116,80]]});rod([400,560],[440,300],8,'#E39A12');toon(hexP(442,290,24),GOLD,{lw:6,ox:-4,oy:-5});toon(C(442,290,9),PINK,{lw:4,ox:-2,oy:-2})},
 /*4 emperor*/()=>{toon(R4(108,170,360,540,40),tri('#B8323A'),{lw:8,ox:-12,oy:-10});for(const s of[-1,1]){g.save();g.lineWidth=12;g.strokeStyle=INK;g.beginPath();for(let a=0;a<TAU*1.3;a+=.2){const q=4+a*7;g.lineTo(288+s*150+Math.cos(a)*q*s,200+Math.sin(a)*q)}g.stroke();g.lineWidth=6;g.strokeStyle='#FFD84A';g.stroke();g.restore()}
   shadowE(288,706,150);bee(BX,BY+10,1.02,{eyes:'half',mouth:'flat',stache:1,hat:'kingcrown',cape:'#7A1F2E',hands:[[-100,100],[116,60]]});rod([404,520],[420,270],8,'#E39A12');toon(C(420,258,22),GOLD,{lw:6,ox:-3,oy:-4})},
 /*5 hierophant*/()=>{toon(()=>{g.beginPath();g.moveTo(90,770);g.lineTo(90,260);g.arc(288,260,198,Math.PI,0);g.lineTo(486,770);g.closePath()},tri('#E8C9A8'),{lw:7,ox:-8,oy:-8});
   shadowE(288,706,140);bee(BX,BY+20,1,{eyes:'sleepy',mouth:'smile',hat:'mitre',robe:'#C23A3A',sash:'#FFD84A',hands:[[-96,104],[124,-20]]});
   for(const[x,r]of[[230,-.5],[346,.5]]){g.save();g.translate(x,690);g.rotate(r);toon(R4(-6,-50,12,80,5),GOLD,{lw:5,ox:-2,oy:-2});toon(C(0,-58,16),GOLD,{lw:5,ox:-2,oy:-3});toon(R4(6,14,18,8,2),GOLD,{lw:4,ox:-1,oy:-1});g.restore()}},
 /*6 lovers*/()=>{toon(C(288,170,70),['#FFE14D','#FFAE1F','#FFF7C2'],{lw:7,ox:-8,oy:-9});shadowE(288,706,210);
   bee(178,470,.74,{eyes:'happy',mouth:'smile',blush:1,tilt:.12,hands:[[-96,90],[120,10]]});bee(398,470,.74,{eyes:'happy',mouth:'grin',blush:1,flip:1,tilt:.12,hands:[[-96,90],[120,10]]});toon(heart(288,470,62),PINK,{lw:8,ox:-8,oy:-10,hl:[262,450,12,8,-.6]})},
 /*7 chariot*/()=>{shadowE(288,740,200);bee(BX,410,.95,{eyes:'open',mouth:'grin',hat:'helmet',hands:[[-110,60],[110,60]]});line([[184,470],[110,560]],4);line([[392,470],[466,560]],4);
   toon(R4(140,480,296,200,26),tri('#2F6FD0'),{lw:8,ox:-12,oy:-12,hl:[190,520,40,12]});toon(star(288,580,46,20),GOLD,{lw:6,ox:-4,oy:-5});
   for(const x of[160,416]){toon(C(x,690,58),WOOD,{lw:8,ox:-6,oy:-8});for(let i=0;i<6;i++){const a=i*Math.PI/3;line([[x,690],[x+Math.cos(a)*46,690+Math.sin(a)*46]],5)}toon(C(x,690,12),GOLD,{lw:5,ox:-2,oy:-2})}},
 /*8 strength*/()=>{inf(220,190,58);shadowE(300,706,190);bee(212,480,.9,{eyes:'happy',mouth:'smile',blush:1,hands:[[-90,90],[150,90]]});
   toon(star(400,540,104,80,16,0),['#FF9A1F','#D9670A','#FFD38A'],{lw:7,ox:-8,oy:-9});toon(C(400,546,66),['#FFD08A','#E39A4A','#FFF0D0'],{lw:7,ox:-7,oy:-8,hl:[376,516,14,9,-.5]});
   for(const s of[-1,1]){toon(C(400+s*52,486,16),['#FFD08A','#E39A4A','#fff'],{lw:5,ox:-2,oy:-2});g.save();g.lineWidth=6;g.lineCap='round';g.strokeStyle=INK;g.beginPath();g.arc(400+s*22,540,10,Math.PI*1.15,Math.PI*1.85);g.stroke();g.restore()}
   toon(()=>{g.beginPath();g.moveTo(388,560);g.lineTo(412,560);g.lineTo(400,574);g.closePath()},['#6B3A2A','#4A2418','#9A6050'],{lw:4,ox:-1,oy:-1});g.save();g.lineWidth=4;g.strokeStyle=INK;g.beginPath();g.arc(392,580,8,.2,Math.PI-.2);g.stroke();g.beginPath();g.arc(408,580,8,.2,Math.PI-.2);g.stroke();g.restore();
   for(const[x,y]of[[120,660],[470,670],[530,620]])toon(heart(x,y,16),PINK,{lw:4,ox:-2,oy:-2})},
 /*9 hermit*/()=>{const rg=g.createRadialGradient(430,290,10,430,290,170);rg.addColorStop(0,'rgba(255,240,160,.8)');rg.addColorStop(1,'rgba(255,240,160,0)');g.fillStyle=rg;g.fillRect(200,100,400,400);
   shadowE(270,706,140);rod([150,640],[118,250],9,'#B7743A');bee(270,BY,1,{eyes:'sleepy',mouth:'smile',hat:'hood',robe:'#6B5B8A',hands:[[-118,200],[140,20]]});
   line([[418,248],[418,282]],5);toon(hexP(418,322,40,0),GOLD,{lw:7,ox:-5,oy:-6});toon(hexP(418,322,24,0),['#FFF6C4','#FFE08A','#fff'],{lw:4,ox:-2,oy:-2});toon(star(418,322,16,7,6,0),['#FFE45C','#F5A623','#fff'],{lw:3,ox:-1,oy:-1})},
 /*10 wheel*/()=>{const R0=200;toon(C(288,430,R0),['#FFC93C','#E08A12','#FFF0A0'],{lw:8,ox:-10,oy:-12,hl:[230,330,40,22,-.6]});toon(C(288,430,R0-34),['#FFE7A0','#F2B850','#fff'],{lw:6,ox:-6,oy:-8});
   for(let i=0;i<8;i++){const a=i*TAU/8;line([[288+Math.cos(a)*40,430+Math.sin(a)*40],[288+Math.cos(a)*(R0-34),430+Math.sin(a)*(R0-34)]],6);toon(C(288+Math.cos(a)*(R0-17),430+Math.sin(a)*(R0-17),9),PINK,{lw:4,ox:-2,oy:-2})}
   shadowE(288,706,140);bee(BX,BY,1.02,{eyes:'star',mouth:'o',hands:[[-120,20],[118,-10]]})},
 /*11 justice*/()=>{toon(R4(88,140,400,600,30),tri('#9A3A6A'),{lw:7,ox:-10,oy:-10});shadowE(288,706,140);
   bee(BX,BY+14,1,{eyes:'open',mouth:'flat',hat:'crown',robe:'#E05A5A',hands:[[-128,40],[128,30]]});sym('swords',416,300,96);
   line([[160,236],[160,330]],5);line([[90,250],[230,250]],7);for(const x of[100,220]){line([[x,250],[x-26,320]],3);line([[x,250],[x+26,320]],3);toon(()=>{g.beginPath();g.arc(x,320,30,0,Math.PI);g.closePath()},GOLD,{lw:5,ox:-3,oy:-3})}},
 /*12 hanged*/()=>{toon(R4(70,110,436,36,14),WOOD,{lw:7,ox:-5,oy:-6});for(const x of[90,486])toon(R4(x-16,110,32,680,10),WOOD,{lw:7,ox:-5,oy:-5});for(const x of[150,240,350,440])toon(E(x,104,22,12,.4),['#6BD46A','#2E8B3A','#C8FFB0'],{lw:4,ox:-2,oy:-2});
   line([[254,146],[254,300]],6,'#C98A4B');line([[254,146],[254,300]],2);bee(BX,456,.95,{upside:1,eyes:'happy',mouth:'smile',hands:[[-80,-40],[80,-40]]});
   g.save();g.lineWidth=12;g.strokeStyle='rgba(255,236,140,.9)';g.beginPath();g.arc(288,530,96,0,TAU);g.stroke();g.restore()},
 /*13 death*/()=>{toon(()=>{g.beginPath();g.arc(288,690,150,Math.PI,0);g.closePath()},['#FFB347','#E07020','#FFE0A0'],{lw:6,ox:-6,oy:-6});toon(R4(34,690,508,90,0),tri('#5A3A7A'),{lw:6,ox:-4,oy:-4});
   shadowE(260,706,140);bee(260,BY,1,{eyes:'sleepy',mouth:'smile',hat:'hood',robe:'#2A2140',hands:[[-100,110],[140,90]]});rod([400,600],[430,170],7,'#B7743A');
   toon(()=>{g.beginPath();g.moveTo(430,176);g.lineTo(532,196);g.lineTo(520,300);g.lineTo(424,286);g.closePath()},DRK,{lw:6,ox:-4,oy:-4});for(let i=0;i<5;i++){const a=i*TAU/5-Math.PI/2;toon(C(476+Math.cos(a)*16,238+Math.sin(a)*16,12),WHT,{lw:3,ox:-1,oy:-1})}toon(C(476,238,8),GOLD,{lw:3,ox:-1,oy:-1})},
 /*14 temperance*/()=>{shadowE(288,706,140);bee(BX,BY,1,{eyes:'happy',mouth:'smile',wingS:1.45,robe:'#F4F4FF',hat:'halo',hands:[[-118,70],[118,-20]]});
   sym('cups',170,410,40,.5);sym('cups',406,330,40,-.6);g.save();g.lineCap='round';g.lineWidth=16;g.strokeStyle=INK;g.beginPath();g.moveTo(386,362);g.quadraticCurveTo(300,380,200,390);g.stroke();g.lineWidth=9;g.strokeStyle='#5AC8FF';g.stroke();g.restore();
   toon(POLY([[288,520],[318,570],[258,570]]),GOLD,{lw:5,ox:-2,oy:-3})},
 /*15 devil*/()=>{shadowE(288,706,170);bee(BX,BY,1,{eyes:'wink',mouth:'smirk',hat:'horns',tilt:.05,cape:'#5A0A1A',hands:[[-100,100],[116,60]]});
   rod([404,540],[432,250],7,'#3B2550');toon(()=>{g.beginPath();g.moveTo(400,250);g.lineTo(404,190);g.lineTo(418,236);g.lineTo(432,170);g.lineTo(446,236);g.lineTo(460,190);g.lineTo(464,250);g.closePath()},['#E23A3A','#A01A2A','#FF9A8A'],{lw:5,ox:-3,oy:-3});
   for(let i=0;i<9;i++)toon(E(120+i*42,690+(i%2)*6,24,14,i%2?.3:-.3),SILV,{lw:5,ox:-3,oy:-3})},
 /*16 tower*/()=>{toon(R4(196,250,184,520,8),['#B8B0C8','#7E7494','#E0DAEA'],{lw:8,ox:-12,oy:-10});for(let y=290;y<760;y+=40)line([[200,y],[376,y]],3,'rgba(26,16,51,.5)');
   for(let i=0;i<4;i++)toon(R4(196+i*50,216,34,40,4),['#B8B0C8','#7E7494','#E0DAEA'],{lw:6,ox:-4,oy:-4});toon(R4(262,380,52,80,26),['#FFC93C','#FF8A1F','#FFF0A0'],{lw:6,ox:-3,oy:-3});
   toon(POLY([[480,40],[410,170],[450,170],[360,290],[420,160],[380,160],[440,40]]),['#FFE45C','#F5A623','#FFF8C4'],{lw:6,ox:-3,oy:-4});
   g.save();g.translate(380,180);g.rotate(.5);hat('crown');g.restore();cloud(110,130,1);cloud(470,90,.7);
   bee(118,480,.58,{eyes:'sad',mouth:'o',tilt:-.8,hands:[[-120,-60],[120,-60]]});for(const[x,y]of[[480,420],[500,560],[90,640]])sparkle(x,y,10,'#FFE45C')},
 /*17 star*/()=>{for(const[x,y,s]of[[110,140,22],[460,120,26],[90,300,14],[500,300,16],[160,220,10],[420,220,12],[330,120,12]])toon(star(x,y,s,s*.45),GOLD,{lw:4,ox:-2,oy:-2});
   shadowE(288,706,140);bee(BX,BY,1.02,{eyes:'happy',mouth:'smile',hands:[[-92,90],[92,90]]});toon(star(288,540,86,40),['#FFE45C','#F5A623','#FFF8C4'],{lw:8,ox:-8,oy:-10,hl:[262,500,14,9,-.5]})},
 /*18 moon*/()=>{const cx=360,cy=250,r=150,bx=420,by=210,br=130;g.save();g.beginPath();g.arc(cx,cy,r,0,TAU);g.clip();g.beginPath();g.rect(-3000,-3000,6000,6000);g.arc(bx,by,br,0,TAU);g.clip('evenodd');
   g.fillStyle='#E7B93A';g.fillRect(0,0,600,1000);g.fillStyle='#FFE27A';g.beginPath();g.arc(cx-12,cy-14,r,0,TAU);g.fill();g.fillStyle='#FFF6C4';g.beginPath();g.ellipse(250,200,14,40,.5,0,TAU);g.fill();
   g.lineWidth=14;g.strokeStyle=INK;g.beginPath();g.arc(cx,cy,r,0,TAU);g.stroke();g.beginPath();g.arc(bx,by,br,0,TAU);g.stroke();g.restore();sparkle(150,190,18);sparkle(470,420,12);sparkle(120,380,9);
   shadowE(288,706,140);bee(BX,BY,1.02,{eyes:'half',mouth:'cat',hands:[[-60,140],[60,140]]})},
 /*19 sun*/()=>{const cx=288,cy=300;for(let i=0;i<12;i++){const a=i*TAU/12;toon(POLY([[cx+Math.cos(a-.16)*150,cy+Math.sin(a-.16)*150],[cx+Math.cos(a)*215,cy+Math.sin(a)*215],[cx+Math.cos(a+.16)*150,cy+Math.sin(a+.16)*150]]),['#FF9F1C','#E0670A','#FFD38A'],{lw:6,ox:-4,oy:-5})}
   toon(C(cx,cy,165),['#FFE14D','#FFAE1F','#FFF7C2'],{lw:8,ox:-16,oy:-18,hl:[cx-70,cy-80,36,22,-.6]});shadowE(288,706,140);bee(BX,BY,.98,{eyes:'open',mouth:'grin',hands:[[-130,-10],[130,-10]]})},
 /*20 judgement*/()=>{cloud(130,170,1.2);cloud(450,140,1);cloud(300,90,.8);shadowE(288,706,140);bee(BX,BY+20,1,{eyes:'happy',mouth:'o',wingS:1.3,hat:'halo',hands:[[40,30],[130,-30]]});
   toon(()=>{g.beginPath();g.moveTo(300,440);g.lineTo(470,300);g.lineTo(500,340);g.lineTo(312,458);g.closePath()},GOLD,{lw:6,ox:-4,oy:-4});toon(E(488,318,30,46,-.9),GOLD,{lw:6,ox:-4,oy:-4});
   toon(R4(380,370,70,50,4),WHT,{lw:5,ox:-3,oy:-3});toon(hexP(415,395,14),PINK,{lw:3,ox:-1,oy:-1});for(const[x,y]of[[520,240],[540,420],[440,230]])sparkle(x,y,11)},
 /*21 world*/()=>{for(let i=0;i<34;i++){const a=i/34*TAU;toon(E(288+Math.cos(a)*200,440+Math.sin(a)*292,22,12,a+Math.PI/2),['#5FCB5A','#2E8B3A','#B5F0A0'],{lw:4,ox:-2,oy:-2})}
   for(const y of[148,732])toon(()=>{g.beginPath();g.moveTo(258,y-16);g.lineTo(318,y+16);g.lineTo(318,y-16);g.lineTo(258,y+16);g.closePath()},RED,{lw:5,ox:-2,oy:-2});
   shadowE(288,706,120);bee(BX,BY,.92,{eyes:'happy',mouth:'grin',tilt:.12,hands:[[-130,-40],[120,-60]]});for(const[a,b]of[[[160,320],[120,250]],[[390,280],[440,220]]])rod(a,b,6,'#FFD84A')},
];
const MOODS={g:{eyes:['happy','open','star','wink'],mouth:['grin','smile','smile']},n:{eyes:['open','sleepy','half'],mouth:['smile','o','flat','cat']},c:{eyes:['sad','half','sad'],mouth:['frown','wavy','o']}};
const POSES={g:[[[-130,-10],[130,-10]],[[-96,104],[130,-20]],[[-120,20],[120,20]]],n:[[[-96,104],[96,104]],[[-60,120],[60,120]],[[-96,104],[110,40]]],c:[[[-60,-130],[60,-130]],[[-50,110],[50,110]],[[-110,60],[110,60]]]};
const ROWS={1:[1],2:[1,1],3:[1,1,1],4:[2,2],5:[2,1,2],6:[2,2,2],7:[2,3,2],8:[3,2,3],9:[3,3,3],10:[3,4,3]};
function minorArt(cd){
  const rnd2=seeded(cd.id),pick=a=>a[Math.floor(rnd2()*a.length)];const mood=MOODS[cd.tone],pose=pick(POSES[cd.tone]);
  if(cd.rank<10){
    const n=cd.rank+1,rows=ROWS[n],tall=cd.suit==='swords'||cd.suit==='wands',sz=(n===1?140:n<=3?74:n<=6?64:52)*(tall&&n>1?.72:1),y0=n===1?320:(tall?150:110),y1=n===1?320:(tall?440:460);
    rows.forEach((cnt,ri)=>{const y=rows.length===1?y0:y0+(y1-y0)*ri/(rows.length-1);for(let k=0;k<cnt;k++){const x=cnt===1?288:120+(456-120)*k/(cnt-1);
      const rot=cd.suit==='swords'?(n===1?0:(k%2?.3:-.3)):cd.suit==='wands'?(n===1?0:(k%2?.15:-.15)):0;sym(cd.suit,x,y,sz,rot)}});
    shadowE(288,736,70);bee(288,652,.38,{eyes:pick(mood.eyes),mouth:pick(mood.mouth),hands:pose,blush:cd.tone==='g'&&rnd2()<.5,tilt:(rnd2()-.5)*.3});
  }else{
    const r=cd.rank,hats=['beret','helmet','crown','kingcrown'][r-10],capes=[null,null,SUITS[cd.suit].main,shade(SUITS[cd.suit].main,-.35)];
    shadowE(288,706,150);
    if(r===11){for(let i=0;i<4;i++)line([[60,380+i*50],[150,380+i*50]],6,'rgba(255,255,255,.7)')}
    bee(r===11?270:288,BY,1,{eyes:pick(mood.eyes),mouth:pick(mood.mouth),hat:hats,hatCol:SUITS[cd.suit].main,cape:capes[r-10],stache:r===13,tilt:r===11?-.12:r===10?.05:0,hands:[[-100,104],[118,40]]});
    sym(cd.suit,cd.suit==='swords'?420:418,cd.suit==='swords'?250:290,cd.suit==='wands'||cd.suit==='swords'?92:62,cd.suit==='swords'?.15:0);
  }
}
const METAL=[['#EEF6F8','#7FA3AE','#C9DDE3'],['#F0FFE8','#5FB850','#C4F0B0'],['#EAF6FF','#3F8AD8','#BCE0FF'],['#F8EEFF','#9058D8','#DCC0FA'],['#FFF6C2','#E2A01A','#FFE071']];
function metalFill(t,y0,y1){const m=METAL[t];const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,m[0]);gr.addColorStop(.55,m[1]);gr.addColorStop(1,m[2]);return gr}
function inlay(x,y,t,col){
  if(t===0){toon(C(x,y,12),['#D7DEE6','#7D8896','#fff'],{lw:4,ox:-3,oy:-3})}
  else if(t<4){toon(C(x,y,17),['#F2F5F8','#9AA6B4','#fff'],{lw:4,ox:-2,oy:-3});toon(C(x,y,10),[col,shade(col,-.4),'#fff'],{lw:3,ox:-3,oy:-3})}
  else{toon(POLY([[x,y-22],[x+22,y],[x,y+22],[x-22,y]]),GOLD,{lw:4,ox:-3,oy:-3});toon(POLY([[x,y-12],[x+12,y],[x,y+12],[x-12,y]]),['#BFF3FF','#4AB8E8','#fff'],{lw:3,ox:-2,oy:-2})}
}
function frameBase(t){
  g.fillStyle=metalFill(t,0,1024);rr(4,4,568,1016,40);g.fill();
  g.save();rr(4,4,568,1016,40);g.clip();g.globalAlpha=.07;g.fillStyle='#fff';for(let x=0;x<576;x+=3)g.fillRect(x,0,1,1024);g.restore();
  g.lineWidth=4;g.strokeStyle='rgba(255,255,255,.85)';rr(14,14,548,996,32);g.stroke();g.strokeStyle='rgba(0,0,0,.22)';rr(18,18,544,996,32);g.stroke();
  g.lineWidth=10;g.strokeStyle=INK;rr(5,5,566,1014,39);g.stroke();
}
function fitText(txt,font,max,size){let s=size;g.font=`${s}px ${font}`;while(g.measureText(txt).width>max&&s>14){s-=2;g.font=`${s}px ${font}`}return s}
function newCanvas(res){const c=document.createElement('canvas');c.width=Math.round(1152*res);c.height=Math.round(2048*res);g=c.getContext('2d');g.scale(2*res,2*res);return c}
/* card faces are painted images in cards/ (small versions in cards/thumb/). The canvas-drawn face below is only the
   fallback while an image is still loading or if it fails, so a card is never blank. */
const faceName=cd=>cd.major?`major-${String(cd.n).padStart(2,'0')}-${cd.en.toLowerCase().replace(/[^a-z0-9]+/g,'-')}`:`${cd.suit}-${String(cd.rank+1).padStart(2,'0')}-${RK_EN[cd.rank].toLowerCase()}`;
const faceP={},faceDone={};
function faceImg(cd,thumb){const key=(thumb?'t:':'')+cd.id;return faceP[key]||(faceP[key]=new Promise((ok,no)=>{const i=new Image();i.decoding='async';
  i.onload=()=>{faceDone[key]=i;ok(i)};i.onerror=()=>{delete faceP[key];no(new Error(key))};i.src=`cards/${thumb?'thumb/':''}${faceName(cd)}.webp`}))}
function setFace(k){const cd=k.cd,put=src=>{k.faceMat.map?.dispose();k.faceMat.map=texOf(src);k.faceMat.needsUpdate=true};
  if(faceDone[cd.id])return put(faceDone[cd.id]);put(drawFace(cd,LOWMEM?.5:1,k.tier));faceImg(cd).then(i=>{if(k.cd===cd)put(i)},()=>{})}
function drawFace(cd,res=1,tier){
  const t=tier??tierOf(cd,false),c=newCanvas(res),acc=TIER_GEM[t];frameBase(t);
  g.save();rr(34,34,508,740,26);g.clip();
  const gr=g.createLinearGradient(0,34,0,774);gr.addColorStop(0,cd.bg[0]);gr.addColorStop(1,cd.bg[1]);g.fillStyle=gr;g.fillRect(0,0,576,800);
  pattern(cd.pat,576,800);
  const rg=g.createRadialGradient(288,420,10,288,420,300);rg.addColorStop(0,'rgba(255,255,255,.55)');rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.fillRect(0,0,576,800);
  if(cd.major)MAJOR_ART[cd.n]();else minorArt(cd);
  g.restore();g.lineWidth=8;g.strokeStyle=INK;rr(34,34,508,740,26);g.stroke();
  toon(C(288,42,38),[METAL[t][0],METAL[t][1],'#fff'],{lw:6,ox:-4,oy:-5});g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';fitText(cd.num,'"Lilita One",sans-serif',58,32);g.fillText(cd.num,288,44);
  const pg=g.createLinearGradient(0,790,0,950);pg.addColorStop(0,'#4b3470');pg.addColorStop(1,'#221338');g.fillStyle=pg;rr(46,792,484,152,26);g.fill();g.lineWidth=7;g.strokeStyle=INK;g.stroke();
  g.lineWidth=3;g.strokeStyle='rgba(255,255,255,.35)';rr(56,800,464,136,20);g.stroke();
  fitText(cd.en,'"Lilita One",sans-serif',420,48);g.lineJoin='round';g.lineWidth=11;g.strokeStyle=INK;g.strokeText(cd.en,288,850);g.fillStyle='#fff';g.fillText(cd.en,288,850);
  fitText(cd.th,'600 Mitr,sans-serif',420,34);g.font=g.font.replace(/^(\d+px)/,'600 $1');g.fillStyle=['#BFE3EC','#C8FF8E','#A6E4FF','#E6BDFF','#FFE680'][t];g.fillText(cd.th,288,903);
  g.font='22px "Lilita One",sans-serif';g.fillStyle=INK;g.fillText(cd.major?'MAJOR ARCANA':SUITS[cd.suit].en,288,982);
  [[42,42],[534,42],[42,982],[534,982]].forEach(p=>inlay(p[0],p[1],t,acc));
  return c;
}
function drawBack(){
  const c=newCanvas(1);frameBase(4);
  g.save();rr(34,34,508,956,26);g.clip();const gr=g.createLinearGradient(0,34,0,990);gr.addColorStop(0,'#5A2C9E');gr.addColorStop(1,'#1E0E44');g.fillStyle=gr;g.fillRect(0,0,576,1024);
  g.strokeStyle='#FFE08A';g.globalAlpha=.22;g.lineWidth=4;for(let y=20,r=0;y<1040;y+=60,r++)for(let x=(r%2)*35-35;x<620;x+=70){hexP(x,y,33)();g.stroke()}
  g.globalAlpha=1;const rg=g.createRadialGradient(288,512,10,288,512,280);rg.addColorStop(0,'rgba(255,224,138,.6)');rg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg;g.fillRect(0,0,576,1024);
  for(let i=0;i<12;i++){const a=i*TAU/12;sparkle(288+Math.cos(a)*215,512+Math.sin(a)*215,i%2?8:13,'#FFE08A')}
  toon(hexP(288,512,170),['#FFC93C','#E08A12','#FFF0A0'],{lw:9,ox:-12,oy:-14,hl:[230,430,30,16,-.5]});
  bee(288,520,.62,{eyes:'happy',mouth:'smile',hands:[[-92,90],[92,90]]});
  g.restore();g.lineWidth=8;g.strokeStyle=INK;rr(34,34,508,956,26);g.stroke();
  g.textAlign='center';g.textBaseline='middle';g.font='44px "Lilita One",sans-serif';g.lineJoin='round';g.lineWidth=11;g.strokeStyle=INK;g.strokeText('BUZZ TAROT',288,800);g.fillStyle='#fff';g.fillText('BUZZ TAROT',288,800);
  [[42,42],[534,42],[42,982],[534,982]].forEach(p=>inlay(p[0],p[1],4,'#FF7AB8'));return c;
}
const FRAME3D=['#9EC9D4','#7ED36E','#6FB6FF','#C08CFF','#FFD34D'];
const MAJOR_TH={main:'#FFC21A',light:'#FFF2A8',bg1:'#3D1F00',bg2:'#C27200'};
const themeOf=cd=>cd.major?MAJOR_TH:SUITS[cd.suit];
const glowOf=cd=>cd.major?'#FFE680':SUITS[cd.suit].light;
const POS3=['อดีต','ปัจจุบัน','อนาคต'];
// crystal ball: smooth glass shader (no toon steps) - fresnel rim, slow inner swirl, soft specular, capped below pure white
const ballU={c1:{value:new THREE.Color('#4A2FB0')},c2:{value:new THREE.Color('#FFF2A8')},glow:{value:.1},time:{value:0}};
const ballMat=new THREE.ShaderMaterial({uniforms:ballU,
  vertexShader:`varying vec3 vN;varying vec3 vV;varying vec3 vP;void main(){vP=position;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`uniform vec3 c1,c2;uniform float glow,time;varying vec3 vN;varying vec3 vV;varying vec3 vP;
  void main(){vec3 n=normalize(vN),v=normalize(vV);float f=1.-max(dot(n,v),0.);vec2 p=vP.xy/.36;float r=min(length(p),1.);float a=atan(p.y,p.x);
   float sw=.5+.5*sin(a*2.+r*5.-time*(.8+glow*2.))*cos(a-time*.5+r*3.);float cloud=smoothstep(.1,1.,sw)*(1.-r*.5);
   vec3 lt=min(c1*1.9+vec3(.08),vec3(.9));vec3 col=mix(c1,lt,.25+.55*cloud);col=mix(col,c2,smoothstep(.4,1.,f)*.9);col+=c2*glow*.22*(1.-r*.6);
   col+=vec3(1.)*pow(max(dot(n,normalize(vec3(-.45,.55,.7))),0.),40.)*.85;col+=vec3(1.)*pow(max(dot(n,normalize(vec3(.35,-.45,.82))),0.),80.)*.3;
   gl_FragColor=vec4(min(col,vec3(.94)),1.);}`});
function setBall(deep,light){ballU.c1.value.set(deep);ballU.c2.value.set(light)}
// fortune-teller bee: root (static table) > floatG (idle sway) > anim > squash > shk (charge jitter) > model
const root=new THREE.Group(),floatG=new THREE.Group(),anim=new THREE.Group(),squash=new THREE.Group(),shk=new THREE.Group(),model=new THREE.Group();
scene.add(root);root.add(floatG);floatG.add(anim);anim.add(squash);squash.add(shk);shk.add(model);
mk(new THREE.CylinderGeometry(.46,.86,1.05,24),M.robe,[0,.52,-.25],null,null,model);
mk(sph(.5),M.robe,[0,1.02,-.25],[1,.5,.95],null,model);
mk(new THREE.TorusGeometry(.34,.075,8,24),M.gold,[0,1.12,-.22],null,[Math.PI/2,0,0],model);
const head=new THREE.Group();head.position.set(0,1.62,-.18);model.add(head);
mk(sph(.62,32,24),M.yel,null,null,null,head);
mk(new THREE.SphereGeometry(.665,32,14,0,TAU,0,Math.PI*.5),M.scarf,null,null,[-.6,0,0],head);
mk(new THREE.TorusGeometry(.645,.06,8,36),M.gold,null,null,[Math.PI/2-.6,0,0],head);
mk(new THREE.OctahedronGeometry(.11,0),M.gem,[0,.38,.6],[1,1.25,.6],null,head);
mk(sph(.11),M.scarf,[.52,.16,-.4],null,null,head);
mk(new THREE.CylinderGeometry(.06,.03,.42,10),M.scarf,[.6,-.1,-.46],null,[0,0,.35],head);
mk(new THREE.CylinderGeometry(.06,.03,.36,10),M.scarf,[.5,-.12,-.54],null,[0,0,.1],head);
for(const s of[-1,1]){const cv=new THREE.CatmullRomCurve3([new THREE.Vector3(s*.18,.55,-.15),new THREE.Vector3(s*.3,.85,-.15),new THREE.Vector3(s*.46,1.02,0)]);
  head.add(new THREE.Mesh(new THREE.TubeGeometry(cv,12,.03,6),M.ink));mk(sph(.085,12,10),M.ink,[s*.46,1.02,0],null,null,head);
  mk(sph(.085),M.pink,[s*.37,-.17,.47],[1,.6,.45],null,head);mk(new THREE.TorusGeometry(.065,.018,6,16),M.gold,[s*.6,-.26,.02],null,[0,Math.PI/2,0],head)}
const eyes=[],arcG=new THREE.TorusGeometry(.08,.022,6,14,Math.PI);
for(const s of[-1,1]){const eg=new THREE.Group();eg.position.set(s*.22,-.02,.555);head.add(eg);const open=new THREE.Group();eg.add(open);
  mk(sph(.1),M.white,null,[1,1.3,.5],null,open);mk(sph(.075),M.ink,[0,-.012,.035],[1,1.25,.55],null,open);mk(sph(.026,10,8),M.white,[-.025,.045,.07],null,null,open);
  const happy=mk(arcG,M.ink,[0,-.03,.04],null,null,eg),closed=mk(arcG,M.ink,[0,.02,.04],null,[0,0,Math.PI],eg);eg.userData={open,happy,closed};eyes.push(eg)}
function setEyes(t){eyes.forEach(e=>{const u=e.userData;u.open.visible=t==='open'||t==='wide';u.happy.visible=t==='happy';u.closed.visible=t==='closed';e.scale.set(t==='wide'?1.18:1,t==='wide'?1.18:1,1)})}
const mSmile=mk(new THREE.TorusGeometry(.085,.022,6,14,Math.PI),M.ink,[0,-.2,.585],null,[0,0,Math.PI],head),mO=mk(sph(.06),M.ink,[0,-.26,.575],[1,1.25,.5],null,head);
function setMouth(t){mSmile.visible=t!=='o';mO.visible=t==='o';mSmile.scale.setScalar(t==='grin'?1.45:1)}
const arms=[];for(const s of[-1,1]){const sh=new THREE.Group();sh.position.set(s*.44,1.0,-.2);model.add(sh);
  mk(new THREE.CylinderGeometry(.1,.14,.52,14),M.robe,[0,-.26,0],null,null,sh);mk(new THREE.TorusGeometry(.13,.04,6,16),M.gold,[0,-.5,0],null,[Math.PI/2,0,0],sh);mk(sph(.13),M.yel,[0,-.6,0],null,null,sh);
  sh.userData.s=s;arms.push(sh)}
const POSE={rest:[[-1.15,.12],[-1.15,.12]],magic:[[-2.7,.55],[-2.7,.55]],focus:[[-1.4,.0],[-1.4,.0]],wow:[[-2.95,.85],[-2.95,.85]],beckon:[[-1.15,.12],[-2.5,.15]]};
function pose(n,d=.35){POSE[n].forEach((p,i)=>{const a=arms[i];gsap.to(a.rotation,{x:p[0],z:a.userData.s*p[1],duration:d,ease:'back.out(1.8)',overwrite:true})})}
function setPose(n){POSE[n].forEach((p,i)=>{gsap.killTweensOf(arms[i].rotation);arms[i].rotation.set(p[0],0,arms[i].userData.s*p[1])})}
const wings=[];for(const s of[-1,1]){const wg=new THREE.Group();wg.position.set(s*.4,1.0,-.62);model.add(wg);
  mk(sph(1,20,14),M.wing,[s*.05,.42,-.1],[.05,.5,.72],[-.5,0,0],wg);mk(sph(1,16,12),M.wing,[s*.06,.1,-.3],[.04,.32,.48],[-1.0,0,0],wg);wg.userData.s=s;wings.push(wg)}
// table + crystal ball (static)
const table=new THREE.Group();root.add(table);
mk(flatGeo(new THREE.CylinderGeometry(1.3,1.55,.95,16)),M.cloth,[0,-.18,.45],null,null,table);
mk(flatGeo(new THREE.CylinderGeometry(1.36,1.36,.1,16)),M.wood,[0,.34,.45],null,null,table);
mk(flatGeo(new THREE.CylinderGeometry(1.58,1.58,.09,16)),M.gold,[0,-.62,.45],null,null,table);
for(let i=0;i<5;i++){const a=(i-2)*.38;mk(new THREE.OctahedronGeometry(.075,0),M.gold,[Math.sin(a)*1.47,-.25+(i%2)*.16,.45+Math.cos(a)*1.47],[1,1.3,.5],[0,a,0],table)}
mk(hexPrism(.2,.14,.14),M.gold,[0,.46,.75],null,null,table);
const ball=mk(sph(.36,48,32),ballMat,[0,.84,.75],null,null,table);
const ballLight=new THREE.PointLight(0xffffff,0,4);ballLight.position.set(0,.84,.95);table.add(ballLight);
shadow.rotation.x=-Math.PI/2;shadow.position.set(0,-.67,.45);shadow.layers.set(1);root.add(shadow);
const backMat=new THREE.MeshBasicMaterial({color:0xffffff});
const frameGeo=chamferBox(CW,CH,.09,.155,.02),faceGeo=(()=>{const w=CW-.02,h=CH-.02,g=new THREE.ShapeGeometry(rrShape(w,h,w*.094),6),p=g.attributes.position,uv=g.attributes.uv;
  for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);return g})();// full-bleed picture, corners rounded like the deck view (.cv: 9px on 96px); the frame only shows as the card's edge
const cards=[0,1,2].map(i=>{const grp=new THREE.Group();grp.visible=false;scene.add(grp);
  const fm=toonMat('#FFD34D');const frame=new THREE.Mesh(frameGeo,fm);grp.add(frame);
  const faceMat=new THREE.MeshBasicMaterial({color:0xffffff});const face=new THREE.Mesh(faceGeo,faceMat);face.position.z=.047;grp.add(face);
  const back=new THREE.Mesh(faceGeo,backMat);back.rotation.y=Math.PI;back.position.z=-.047;grp.add(back);
  const glow=new THREE.Mesh(new THREE.PlaneGeometry(CW*2.1,CH*1.7),new THREE.MeshBasicMaterial({map:glowTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));glow.layers.set(1);glow.visible=false;scene.add(glow);
  return{grp,fm,faceMat,glow,cd:null,rev:false,open:false,i}});
const fanMat=toonMat('#FFD34D');
const fan=[...Array(9)].map(()=>{const grp=new THREE.Group();grp.visible=false;scene.add(grp);grp.add(new THREE.Mesh(frameGeo,fanMat));const b=new THREE.Mesh(faceGeo,backMat);b.position.z=.047;grp.add(b);return{grp,picked:false}});
// fan of face-down cards along the bottom, in css space -> world
function fanLayout(n){const hw=L.tf*(L.dist-ZC),u=2*hw/cssH,ch=Math.min(cssH*.2,190),cw=ch*CW/CH,step=Math.min(cw*.72,(cssW*.86-cw)/(n-1)),cy=cssH-24-ch/2-14;
  return[...Array(n)].map((_,i)=>{const t=(i-(n-1)/2)/((n-1)/2),x=cssW/2+(i-(n-1)/2)*step,y=cy+t*t*ch*.12;return{x:(x-cssW/2)*u,y:CY+(cssH/2-y)*u,z:ZC+i*.004,s:ch*u/CH,rz:-t*.18}})}
function ballWorld(){const p=new THREE.Vector3();ball.getWorldPosition(p);return p}
function ballScreen(){return toScreen(ballWorld())}
let topic=0,spreadN=1;
$('#topics').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||S!=='idle')return;e.stopPropagation();const i=+b.dataset.i;if(i===topic)return;topic=i;
  $('#topics').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));SFX.init();applyTopic(i,true)});
$('#spread').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||S!=='idle')return;e.stopPropagation();spreadN=+b.dataset.n;$('#spread').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));SFX.init();SFX.pop();gsap.fromTo(b,{scale:.9},{scale:1,duration:.4,ease:'back.out(3)'})});
let seen={};try{seen=JSON.parse(localStorage.getItem('buzzTarotSeen')||'{}')}catch(e){}
function markSeen(cd){seen[cd.id]=(seen[cd.id]||0)+1;try{localStorage.setItem('buzzTarotSeen',JSON.stringify(seen))}catch(e){}}
const IDLE_LINES=['ตั้งคำถามในใจ แล้วแตะแม่หมอได้เลยจ้า','วันนี้อยากรู้เรื่องอะไรดีจ๊ะ','ไพ่รังผึ้งพร้อมแล้ว มาสิ~','หายใจลึก ๆ ตั้งสมาธิก่อนนะ'];
function startIdle(){setEyes('open');setMouth('smile');pose('rest',.5);
  const blink=()=>{loop(gsap.to(eyes.map(x=>x.scale),{y:.1,duration:.06,yoyo:true,repeat:1,ease:'power1.in'}));loop(gsap.delayedCall(rnd(2.2,4),blink))};
  const beckon=()=>{pose('beckon',.35);loop(gsap.to(arms[1].rotation,{z:'+=.35',duration:.14,yoyo:true,repeat:5,delay:.35,ease:'sine.inOut',onComplete(){pose('rest',.4)}}));
    if(Math.random()<.6)say(IDLE_LINES[irnd(0,IDLE_LINES.length-1)]);loop(gsap.delayedCall(rnd(4.5,6.5),beckon))};
  loop(gsap.delayedCall(1.2,blink));loop(gsap.delayedCall(2.4,beckon))}
function ballPulse(){gsap.fromTo(W,{glow:1.2},{glow:.1,duration:.7,ease:'power2.out'});gsap.fromTo(ball.scale,{x:1.15,y:1.15,z:1.15},{x:1,y:1,z:1,duration:.6,ease:'elastic.out(1.2,.4)'})}
function applyTopic(i,fx){const t=TOPICS[i];setCSS(t);setBall('#4A2FB0',t.light);M.gem.color.set(t.gem);rimU.value.set(t.light);hemi.color.set(t.light);
  if(!fx)return;SFX.chord(523);const s=ballScreen();flash(s.x,s.y,.35,.35);burstRing(s.x,s.y,22,t.light,300);wave(s.x,s.y,t.light,0,500,.5);ballPulse();
  setEyes('happy');gsap.delayedCall(.6,()=>{if(S==='idle')setEyes('open')});say(`ดูดวงเรื่อง${t.th}นะจ๊ะ`)}
/* tap on stage */
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();
function hitList(list,e){if(!e||e.clientX===undefined||!list.length)return null;ndc.set(e.clientX/cssW*2-1,-(e.clientY/cssH)*2+1);ray.setFromCamera(ndc,cam);const hits=ray.intersectObjects(list.map(x=>x.grp),true);
  if(!hits.length)return null;return list.find(x=>{let o=hits[0].object;while(o){if(o===x.grp)return true;o=o.parent}return false})||null}
/* 1 shuffle: cards spiral out of the crystal ball into a fan */
function begin(){
  S='shuffling';stopLoops();gsap.to('#ctrl',{opacity:0,y:30,duration:.3,onComplete(){$('#ctrl').style.visibility='hidden'}});
  dealt=[];picks=0;fanN=cssW<480?7:9;
  smash('SHUFFLE!','แม่หมอกำลังสับไพ่ ตั้งจิตให้มั่น');say('ขอพลังรังผึ้ง สับไพ่ให้นะจ๊ะ~');setEyes('happy');setMouth('grin');pose('magic',.4);ballPulse();SFX.shuffle();
  gsap.to(W,{flap:1,flapSp:26,duration:.2});
  const fl=fanLayout(fanN),b=ballWorld(),tl=gsap.timeline({onComplete:startChoosing});
  fan.forEach((f,i)=>{f.picked=false;const g=f.grp;gsap.killTweensOf(g.position);if(i>=fanN){g.visible=false;return}const t=fl[i];g.visible=true;g.position.copy(b);g.scale.setScalar(.02);g.rotation.set(0,0,0);
    const pr={u:0},a0=i/fanN*TAU;
    tl.to(pr,{u:1,duration:1.25,ease:'power1.inOut',onUpdate(){const u=pr.u,e=u*u*(3-2*u),ang=a0+u*TAU*1.1,rad=Math.sin(u*Math.PI)*1.9;
      g.position.set(b.x+(t.x-b.x)*e+Math.cos(ang)*rad,b.y+(t.y-b.y)*e+Math.sin(u*Math.PI)*.9,b.z+(t.z-b.z)*e+Math.sin(ang)*rad*.6);
      g.scale.setScalar(.02+(t.s-.02)*Math.min(1,u*1.6));g.rotation.set(0,(1-e)*TAU*2,t.rz*e)}},i*.05).add(()=>SFX.whoosh(),i*.05+.25)});
  tl.add(()=>SFX.shuffle(),.7);
}
/* 2 choose: the visitor taps cards in the fan */
function startChoosing(){S='choosing';setEyes('open');setMouth('smile');pose('rest',.5);gsap.to(W,{flap:.25,flapSp:9,duration:.5});
  smash(spreadN>1?'PICK 3 CARDS':'PICK A CARD','เลือกไพ่ที่ใจเรียก');say(spreadN>1?'เลือกมา 3 ใบ ตามใจเลยจ้า':'เลือกมา 1 ใบ ใบที่ใจเรียกเลยจ้า');
  fan.forEach((f,i)=>{if(f.grp.visible)loop(gsap.to(f.grp.position,{y:'+=.035',duration:rnd(.9,1.3),yoyo:true,repeat:-1,ease:'sine.inOut',delay:i*.07}))})}
function choose(f){
  f.picked=true;const i=picks++;gsap.killTweensOf(f.grp.position);
  const pool=DECK.filter(c=>!dealt.some(k=>k.cd===c)),cd=pool[irnd(0,pool.length-1)];
  const k=cards[i];k.cd=cd;k.rev=Math.random()<CFG.reversedChance;k.tier=tierOf(cd,k.rev);k.open=false;dealt.push(k);
  setFace(k);k.fm.color.copy(fanMat.color);// luck stays hidden until the flip
  const g=k.grp,s0=f.grp.scale.x;g.visible=true;g.position.copy(f.grp.position);g.scale.setScalar(s0);g.rotation.set(0,Math.PI,f.grp.rotation.z);f.grp.visible=false;
  SFX.pop();gsap.to(g.position,{y:'+='+(s0*CH*.42),z:'+=.25',duration:.35,ease:'back.out(2.5)'});gsap.to(g.rotation,{z:0,duration:.35});
  gsap.fromTo(g.scale,{x:s0*1.25,y:s0*.85},{x:s0*1.1,y:s0*1.1,z:s0*1.1,duration:.5,ease:'elastic.out(1.2,.4)'});
  const s=toScreen(g.position);for(let j=0;j<12*PK;j++){const a=rnd(0,TAU);add({t:'star',x:s.x+Math.cos(a)*30,y:s.y-40+Math.sin(a)*40,vx:Math.cos(a)*rnd(60,160),vy:Math.sin(a)*rnd(60,160),drag:.92,max:rnd(.4,.8),size:rnd(5,9),col:'#FFF2A8'})}
  setEyes('happy');gsap.delayedCall(.45,()=>{if(S==='choosing')setEyes('open')});
  if(spreadN>1){subEl.textContent=`เลือกแล้ว ${picks}/3`;say(['ใบแรกคืออดีตของเธอ','ใบที่สองคือปัจจุบัน','ใบสุดท้าย อนาคตจ้า'][i],false)}
  if(picks===spreadN){S='gathering';gsap.delayedCall(.45,gather)}
}
/* the rest of the fan returns to the ball, chosen cards hover in front of the table */
function gather(){
  stopLoops();const b=ballWorld();say('ดีมาก แม่หมอขอเพ่งดวงก่อนนะ...');setEyes('closed');pose('focus',.5);
  const tl=gsap.timeline({onComplete:climb});
  fan.forEach((f,i)=>{if(!f.grp.visible)return;tl.to(f.grp.position,{x:b.x,y:b.y,z:b.z,duration:.45,ease:'power2.in'},i*.03).to(f.grp.scale,{x:.02,y:.02,z:.02,duration:.45,ease:'power2.in',onComplete(){f.grp.visible=false}},i*.03)});
  const bs=ballScreen(),hs=slots(dealt.length,bs.y+30,cssH-26,.27);
  dealt.forEach((k,i)=>tl.to(k.grp.position,{x:hs[i].x,y:hs[i].y,z:hs[i].z,duration:.5,ease:'back.out(1.6)'},.1+i*.06).to(k.grp.scale,{x:hs[i].s,y:hs[i].s,z:hs[i].s,duration:.5,ease:'back.out(1.6)'},.1+i*.06));
  tl.add(()=>SFX.whoosh(),0).to({},{duration:.15});
}
/* 3 the crystal ball gathers power in the topic's colour; each card's luck is only shown when it is flipped */
function climb(){S='climbing';level=2;const tl=gsap.timeline({onComplete:charge});[0,1].forEach(l=>tl.add(()=>applyLevel(l),l*.55));tl.to({},{duration:.35})}
function applyLevel(l){const t=TOPICS[topic];if(!l)smash('FOCUS...','แม่หมอกำลังเพ่งดวง');SFX.chord(l?494:440);const s=ballScreen();flash(s.x,s.y,l?.25:.15,.35);for(let j=0;j<(l?24:10)*PK;j++){const a=j/(l?24:10)*TAU,v=l?260:150;add({t:'spark',x:s.x+Math.cos(a)*46,y:s.y+Math.sin(a)*46,vx:Math.cos(a)*v,vy:Math.sin(a)*v,drag:.9,max:rnd(.5,.8),size:rnd(3,4.5),col:t.light})}wave(s.x,s.y,t.light,0,l?500:320,.5);
  for(let k=0;k<l*4*PK;k++)add({t:'star',x:s.x+rnd(-80,80),y:s.y+rnd(-80,50),max:rnd(.4,.8),size:rnd(6,11),col:t.light});ballPulse();
  gsap.fromTo(squash.scale,{x:1.06,y:.92,z:1.06},{x:1,y:1,z:1,duration:.45,ease:'elastic.out(1.2,.4)'})}
function charge(){
  S='charging';stopLoops();gsap.to(W,{idle:0,duration:.3});SFX.rise(CFG.chargeTime);inhaleOn=true;const ct=CFG.chargeTime;say('เห็นแล้ว... ดวงของเธอคือ...',false);setEyes('closed');pose('magic',.6);
  const tl=gsap.timeline({onComplete:explode});
  tl.to(W,{shake:level?1:.45,duration:ct,ease:'power2.in'},0).to(W,{flap:1,flapSp:44,duration:.3},0).to(W,{glow:1.6,duration:ct,ease:'power2.in'},0).to(ballLight,{intensity:3,duration:ct,ease:'power2.in'},0)
    .to(ball.scale,{x:1.14,y:1.14,z:1.14,duration:ct-.12,ease:'sine.in'},0).to(ball.scale,{x:.78,y:.78,z:.78,duration:.12,ease:'power3.in'},ct-.12)
    .to(squash.scale,{x:1.05,y:.94,z:1.05,duration:ct,ease:'sine.in'},0);
}
/* 4 burst from the crystal ball, cards fly to the reveal row */
function explode(){
  S='exploding';inhaleOn=false;W.shake=0;ball.position.set(0,.84,.75);hush();const T0={...LUCK[level],light:TOPICS[topic].light},bs=T0.burst,q=.4+level*.3,s=ballScreen();SFX.boom();
  flash(s.x,s.y,T0.flash,.9);setEyes('wide');setMouth('o');pose('wow',.3);
  if(!RM&&T0.shake){const amp={v:T0.shake};gsap.to(amp,{v:0,duration:.7,ease:'power2.out',onUpdate(){$('#stage').style.transform=`translate(${rnd(-1,1)*amp.v}px,${rnd(-1,1)*amp.v}px)`},onComplete(){$('#stage').style.transform=''}})}
  gsap.fromTo(W,{push:0},{push:1,duration:.22,ease:'power2.out',yoyo:true,repeat:1,repeatDelay:.25});
  for(let i=0;i<1+Math.min(level,3);i++)wave(s.x,s.y,i%2?'#fff':T0.light,i*.09,900+i*200,.75);
  for(let i=0;i<50*q*PK;i++){const a=rnd(0,TAU),v=rnd(500,1100)*Math.sqrt(bs);add({t:'streak',x:s.x,y:s.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,drag:.9,g:120,max:rnd(.45,.85),size:rnd(2,3.5),col:T0.light})}
  burstRing(s.x,s.y,60*q,T0.light,520*Math.sqrt(bs));
  for(let i=0;i<26*q*PK;i++)add({t:'star',x:s.x+rnd(-40,40),y:s.y+rnd(-40,40),vx:rnd(-380,380),vy:rnd(-460,160),drag:.93,max:rnd(.7,1.3),size:rnd(7,14),col:i%3?'#fff':T0.light});
  for(let i=0;i<16*q*PK;i++)add({t:'hex',x:s.x,y:s.y,vx:rnd(-420,420),vy:rnd(-820,-380),g:1500,drag:.985,max:rnd(1.1,1.6),size:rnd(9,13),rot:rnd(0,6),vr:rnd(8,16)});
  const rc=['#FF5F6D','#FFC371','#6BFF95','#5BC8FF','#B78CFF','#FFF36B'];for(let i=0;i<T0.rib*PK;i++)add({t:'ribbon',x:s.x,y:s.y,vx:rnd(-520,520),vy:rnd(-900,-300),g:700,drag:.955,max:rnd(1.6,2.4),size:rnd(6,9),rot:rnd(0,6),vr:rnd(-8,8),fl:rnd(8,16),col:rc[i%6]});
  const tl=gsap.timeline();
  tl.to(ball.scale,{x:1,y:1,z:1,duration:.5,ease:'elastic.out(1.4,.3)'},0).to(W,{glow:.1,duration:.9},.1).to(ballLight,{intensity:0,duration:.8},.1).to(squash.scale,{x:1,y:1,z:1,duration:.4},0);
  const top=$('#titleWrap').getBoundingClientRect().bottom+8,sl=slots(dealt.length,top,cssH-70,dealt.length>1?.5:.6);
  dealt.forEach((k,i)=>{const en=sl[i],grp=k.grp;k.slot=en;const p0=grp.position.clone(),p1=new THREE.Vector3((p0.x+en.x)/2+(i-1)*.6+(dealt.length===1?1.4:0),Math.max(p0.y,en.y)+2.2,(p0.z+en.z)/2+.6),p2=new THREE.Vector3(en.x,en.y,en.z),pr={u:0},d=.12+i*.14;
    tl.add(()=>SFX.whoosh(),d)
      .to(pr,{u:1,duration:.75,ease:'power2.inOut',onUpdate(){const u=pr.u,v=1-u;grp.position.set(v*v*p0.x+2*v*u*p1.x+u*u*p2.x,v*v*p0.y+2*v*u*p1.y+u*u*p2.y,v*v*p0.z+2*v*u*p1.z+u*u*p2.z)}},d)
      .to(grp.rotation,{y:Math.PI*5,z:-.25,duration:.75,ease:'power2.out'},d).to(grp.scale,{x:en.s*.9,y:en.s*1.1,z:en.s,duration:.75,ease:'power2.in'},d)
      .add(()=>{SFX.land();grp.rotation.y=Math.PI},d+.75).to(grp.scale,{x:en.s,y:en.s,z:en.s,duration:.55,ease:'elastic.out(1.4,.35)'},d+.75)
      .fromTo(grp.rotation,{z:-.25},{z:0,duration:.7,ease:'elastic.out(1.5,.3)',immediateRender:false},d+.75)});
  tl.add(curtainIn,.5).add(()=>{S='picking';for(const p of P)if(p.max>0)p.max=Math.min(p.max,Math.max(0,p.life)+.3);
    $('#hintT').textContent=dealt.length>1?'แตะไพ่ทีละใบเพื่อเปิด':'แตะไพ่เพื่อเปิดคำทำนาย';gsap.to('#hint',{opacity:1,duration:.3});
    smash(dealt.length>1?'3 CARDS':'YOUR CARD',dealt.length>1?'อดีต · ปัจจุบัน · อนาคต':'หัวข้อ'+TOPICS[topic].th);if(queued!==null){const qq=queued;queued=null;flip(qq)}},.12+(dealt.length-1)*.14+1.05);
}
// the curtain takes over: the mascot and table step aside so the cards own the screen
function curtainIn(){gsap.set('#curtain',{visibility:'visible'});gsap.to('#curtain',{opacity:1,duration:.45,ease:'power2.out'});
  gsap.to(root.scale,{x:0,y:0,z:0,duration:.35,ease:'back.in(2)',onComplete(){root.visible=false}})}
/* flip a card (WebGL rotation) */
function flip(i){
  const k=cards[i];if(k.open)return;S='flipping';k.open=true;const cd=k.cd,sl=k.slot,grp=k.grp;gsap.to('#hint',{opacity:0,duration:.2});
  const kt=k.tier,KT=LUCK[kt];k.fm.color.set(FRAME3D[kt]);k.glow.visible=true;k.glow.material.color.set(KT.light);
  const tl=gsap.timeline({onComplete(){markSeen(cd);
    if(dealt.every(c=>c.open))gsap.delayedCall(.7,reading);else{S='picking';gsap.to('#hint',{opacity:1,duration:.3});if(queued!==null){const q=queued;queued=null;flip(q)}}}});
  tl.to(grp.position,{z:sl.z+.35,duration:.14,ease:'power2.out'}).to(grp.scale,{x:sl.s*.82,y:sl.s*1.08,duration:.14,ease:'power2.in'},0)
    .to(grp.rotation,{y:TAU,z:0,duration:.52,ease:'back.out(1.6)'})
    .to(grp.scale,{x:sl.s,y:sl.s,duration:.5,ease:'elastic.out(1.3,.35)'},'<+.12').to(grp.position,{z:sl.z,duration:.4,ease:'power2.out'},'<')
    .to(k.glow.material,{opacity:.4+kt*.12,duration:.5},'<')
    .add(()=>{SFX.pop();if(kt===4)SFX.horn();else SFX.chord(KT.note);setCSS(KT);
      smash(KT.en,`${dealt.length>1?POS3[i]+' · ':''}${cd.en} · ${cd.th}${k.rev?' (กลับหัว)':''}`);
      const r=cardRect(k),cx=(r.x0+r.x1)/2,cy=(r.y0+r.y1)/2,col=KT.light;for(let w=0;w<1+(kt>>1);w++)wave(cx,cy,w%2?'#fff':col,w*.1,480,.6,(r.y1-r.y0)*.62);
      if(kt>=2){const rc=['#FF5F6D','#FFC371','#6BFF95','#5BC8FF','#B78CFF','#FFF36B'];for(let j=0;j<KT.rib*.5*PK;j++)add({t:'ribbon',x:cx,y:r.y0,vx:rnd(-380,380),vy:rnd(-620,-200),g:700,drag:.955,max:rnd(1.4,2),size:rnd(6,9),rot:rnd(0,6),vr:rnd(-8,8),fl:rnd(8,16),col:rc[j%6]})}
      if(kt>=3&&!RM){const amp={v:KT.shake*.5};gsap.to(amp,{v:0,duration:.45,onUpdate(){$('#stage').style.transform=`translate(${rnd(-1,1)*amp.v}px,${rnd(-1,1)*amp.v}px)`},onComplete(){$('#stage').style.transform=''}})}
      for(let j=0;j<(8+kt*8)*PK;j++){const a=rnd(0,TAU);add({t:'star',x:cx+Math.cos(a)*(r.x1-r.x0)*.62,y:cy+Math.sin(a)*(r.y1-r.y0)*.6,vx:Math.cos(a)*rnd(60,180),vy:Math.sin(a)*rnd(60,180),drag:.93,max:rnd(.6,1.1),size:rnd(6,12),col:j%2?'#fff':col})}
      if(KT.beams){lightPillars(k,KT.beams);if(dealt.length===1)startOrbit(col)}},'<').to({},{duration:.25});
}
/* reading panel */
function reading(){
  S='reading';stopLoops();gsap.to('#pillars',{opacity:dealt.length>1?0:.6,duration:.4});gsap.to('#titleWrap',{opacity:0,y:-16,duration:.3});
  const tabs=$('#tabs');tabs.style.display=dealt.length>1?'flex':'none';tabs.innerHTML=dealt.length>1?dealt.map((k,i)=>`<button data-i="${i}"><b>${POS3[i]}</b>${k.cd.th}</button>`).join(''):'';
  fillPanel(0);gsap.set('#panel',{visibility:'visible'});
  const ph=$('#panel').offsetHeight,sl=slots(dealt.length,58,cssH-ph-26,dealt.length>1?.42:.5);
  dealt.forEach((k,i)=>{k.slot=sl[i];gsap.to(k.grp.position,{x:sl[i].x,y:sl[i].y,z:sl[i].z,duration:.6,ease:'back.out(1.5)'});gsap.to(k.grp.scale,{x:sl[i].s,y:sl[i].s,z:sl[i].s,duration:.6,ease:'back.out(1.5)'})});
  gsap.fromTo('#panel',{yPercent:130},{yPercent:0,duration:.55,ease:'back.out(1.5)',delay:.1});gsap.fromTo('#panel .plate',{scale:.4},{scale:1,duration:.5,ease:'elastic.out(1.2,.4)',delay:.35});
  if(dealt.length>1)select(0,true);
}
function fillPanel(i){
  $('#mean').previousElementSibling.textContent='ความหมาย';
  $('#toDeck').textContent='ดูไพ่ทั้งหมด';$('#again').textContent='เปิดไพ่ใหม่';
  const k=dealt[i],cd=k.cd,m=k.rev?cd.rev:cd.up,tone=['c','n','g','g','g'][k.tier],su=cd.major?null:SUITS[cd.suit];
  $('#panel').classList.toggle('major',k.tier>=3);const LV=LUCK[k.tier];setCSS(LV);$('#luck').style.setProperty('--lc',LV.light);
  $('#luck').innerHTML=`<canvas class="ava" width="216" height="216"></canvas><div><b>ระดับดวงของไพ่ใบนี้: ${LV.th}</b><span>${LV.msg}</span><div class="lk">${LUCK.map((t,j)=>`<i style="--c:${t.main}" class="${j<=k.tier?'on':''}"></i>`).join('')}</div></div>`;drawAvatar($('#luck .ava'),k.tier);const pl=$('#plate');pl.className='plate '+(cd.major?'gold':'silver');pl.style.setProperty('--c',su?su.main:'#FF7AB8');
  $('#pEn').textContent=cd.en;$('#pTh').textContent=cd.th;
  $('#chips').innerHTML=[dealt.length>1?`<span class="chip">${POS3[i]}</span>`:'',`<span class="chip ${k.rev?'rev':'up'}">${k.rev?'ไพ่กลับหัว':'ไพ่ตั้งตรง'}</span>`,`<span class="chip">${cd.major?'ไพ่ใหญ่ (Major Arcana)':'ชุด'+su.th+' · '+su.el}</span>`].join('');
  $('#kw').textContent=m.kw;$('#mean').textContent=m.tx;$('#advH').textContent='คำแนะนำ · '+TOPICS[topic].th;$('#adv').textContent=ADV[TOPICS[topic].id][tone];
  $('.read').scrollTop=0;
}
function select(i,silent){sel=i;$('#tabs').querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',j===i));if(!silent)SFX.pop();fillPanel(i);
  dealt.forEach((k,j)=>{const on=j===i||dealt.length===1;gsap.to(k.grp.position,{y:k.slot.y+(on&&dealt.length>1?.18:0),duration:.35,ease:'back.out(2)'});gsap.to(k.glow.material,{opacity:on?.4+k.tier*.12:.12,duration:.3})});
  gsap.fromTo('#panel .plate',{scale:.85},{scale:1,duration:.4,ease:'back.out(3)'})}
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&S==='reading')select(+b.dataset.i)});
function reset(){
  S='resetting';stopLoops();orbitOn=false;pillarsOn=false;for(let i=P.length-1;i>=0;i--)if(P[i].t==='orbit'||P[i].t==='dust')P.splice(i,1);
  gsap.to('#panel',{yPercent:130,duration:.4,ease:'back.in(1.6)',onComplete(){gsap.set('#panel',{visibility:'hidden'})}});gsap.to('#pillars',{opacity:0,duration:.4});
  dealt.forEach(k=>{gsap.to(k.glow.material,{opacity:0,duration:.3,onComplete(){k.glow.visible=false}});gsap.to(k.grp.scale,{x:0,y:0,z:0,duration:.35,ease:'back.in(2)',onComplete(){k.grp.visible=false}})});
  gsap.to('#curtain',{opacity:0,duration:.5,delay:.2,onComplete(){gsap.set('#curtain',{visibility:'hidden'})}});
  gsap.delayedCall(.45,()=>{applyTopic(topic,false);ball.scale.set(1,1,1);W.glow=.1;W.flap=.25;W.flapSp=9;setEyes('open');setMouth('smile');setPose('rest');fan.forEach(f=>f.grp.visible=false);
    root.visible=true;root.scale.set(0,0,0);gsap.to(root.scale,{x:1,y:1,z:1,duration:.8,ease:'elastic.out(1.1,.4)'});
    gsap.to('#titleWrap',{opacity:1,y:0,duration:.3});smash('BUZZ TAROT','ตั้งคำถามใหม่ แล้วแตะแม่หมอผึ้ง');say('อยากถามเรื่องอื่นอีกไหมจ๊ะ');
    $('#ctrl').style.visibility='visible';gsap.to('#ctrl',{opacity:1,y:0,duration:.4});
    gsap.to(W,{idle:1,duration:.6,onComplete(){S='idle';startIdle()}})});
}

/* ================= Deck browser ================= */
let deckOpen=false,dTab=0,dIdx=0;const thumbQ=[];
const DT=[{k:'major',th:'ไพ่ใหญ่',c:'#FFC21A'},...Object.keys(SUITS).map(k=>({k,th:SUITS[k].th,c:SUITS[k].main}))];
$('#dtabs').innerHTML=DT.map((t,i)=>`<button data-i="${i}" style="--tc:${t.c}" class="${i?'':'on'}">${t.th} <small>${t.k==='major'?22:14}</small></button>`).join('');
const listOf=i=>DECK.filter(c=>DT[i].k==='major'?c.major:c.suit===DT[i].k);
function renderGrid(){const list=listOf(dTab);thumbQ.length=0;
  $('#grid').innerHTML=list.map(c=>`<button class="slot" data-id="${c.id}"><div class="cv"><canvas width="288" height="512"></canvas>${seen[c.id]?'<i class="seen" title="เคยเปิดเจอ"></i>':''}</div><span>${c.th}</span></button>`).join('');
  $('#grid').querySelectorAll('.slot').forEach(b=>thumbQ.push([b.querySelector('canvas'),DECK.find(c=>c.id===b.dataset.id)]));
  $('#seenC').textContent=`เคยเปิดเจอแล้ว ${Object.keys(seen).length} / 78 ใบ`;$('#grid').scrollTop=0}
function pumpThumbs(){if(!deckOpen)return;for(let n=0;n<3&&thumbQ.length;n++){const[cv,cd]=thumbQ.shift(),x=cv.getContext('2d');faceImg(cd,true).then(i=>x.drawImage(i,0,0,cv.width,cv.height),()=>x.drawImage(drawFace(cd,.25),0,0))}}
function openDeck(){if(!(S==='idle'||S==='reading'))return;SFX.init();SFX.pop();deckOpen=true;$('#deck').style.display='block';renderGrid();gsap.fromTo('.dbox',{y:40,opacity:0,scale:.96},{y:0,opacity:1,scale:1,duration:.4,ease:'back.out(1.6)'})}
function closeDeck(){deckOpen=false;gsap.to('.dbox',{y:30,opacity:0,duration:.2,onComplete(){$('#deck').style.display='none';$('#dview').style.display='none'}})}
$('#openDeck').addEventListener('click',e=>{e.stopPropagation();openDeck()});
$('#dClose').addEventListener('click',closeDeck);
$('#dtabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;dTab=+b.dataset.i;$('#dtabs').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));renderGrid()});
$('#grid').addEventListener('click',e=>{const b=e.target.closest('.slot');if(!b)return;const list=listOf(dTab);dIdx=list.findIndex(c=>c.id===b.dataset.id);showCard()});
function showCard(){const list=listOf(dTab),cd=list[dIdx];$('#dview').style.display='block';const cv=$('#dvc'),x=cv.getContext('2d'),now=dIdx;x.clearRect(0,0,1152,2048);const sm=faceDone['t:'+cd.id];if(sm)x.drawImage(sm,0,0,1152,2048);
  faceImg(cd).then(i=>{if(dIdx===now&&listOf(dTab)[dIdx]===cd)x.drawImage(i,0,0,1152,2048)},()=>x.drawImage(drawFace(cd,1),0,0));
  const su=cd.major?null:SUITS[cd.suit];
  $('#dinfo').innerHTML=`<h3></h3><div class="th"></div><div class="chips" style="justify-content:flex-start"><span class="chip">${cd.major?'ไพ่ใหญ่ ลำดับที่ '+cd.num:'ชุด'+su.th+' · '+su.el}</span>${seen[cd.id]?`<span class="chip up">เคยเปิดเจอ ${seen[cd.id]} ครั้ง</span>`:''}</div>
   <div class="chips" style="justify-content:flex-start"><span class="chip" style="background:${LUCK[tierOf(cd,false)].main};color:#1A1033">ตั้งตรง: ${LUCK[tierOf(cd,false)].th}</span><span class="chip" style="background:${LUCK[tierOf(cd,true)].main};color:#1A1033">กลับหัว: ${LUCK[tierOf(cd,true)].th}</span></div>
   <p class="fort"><b>ตั้งตรง · <span class="k1"></span></b><span class="t1"></span></p><p class="fort"><b>กลับหัว · <span class="k2"></span></b><span class="t2"></span></p>`;
  const d=$('#dinfo');d.querySelector('h3').textContent=cd.en;d.querySelector('.th').textContent=cd.th;d.querySelector('.k1').textContent=cd.up.kw;d.querySelector('.t1').textContent=cd.up.tx;d.querySelector('.k2').textContent=cd.rev.kw;d.querySelector('.t2').textContent=cd.rev.tx;
  gsap.fromTo(cv,{scale:.7,opacity:0,rotation:-4},{scale:1,opacity:1,rotation:0,duration:.45,ease:'back.out(1.8)'});gsap.fromTo('#dinfo',{x:20,opacity:0},{x:0,opacity:1,duration:.35,delay:.1});SFX.pop()}
$('#dvBack').addEventListener('click',()=>{$('#dview').style.display='none'});
$('#dvPrev').addEventListener('click',()=>{const n=listOf(dTab).length;dIdx=(dIdx+n-1)%n;showCard()});
$('#dvNext').addEventListener('click',()=>{const n=listOf(dTab).length;dIdx=(dIdx+1)%n;showCard()});

/* ================= booth hooks ================= */
BOOTH.tarot={head,headR:.62,readStates:['reading'],
  layout(b){root.position.y=b},
  start(){$('#openDeck').style.display='flex';popIn(root);applyTopic(topic,false);
    $('#ctrl').style.visibility='visible';gsap.set('#ctrl',{autoAlpha:1,y:0});smash('BUZZ TAROT','แม่หมอผึ้งรอทายไพ่ให้อยู่จ้า');setPose('rest');W.idle=1;S='idle';startIdle();
    gsap.delayedCall(.6,()=>{if(mode==='tarot'&&S==='idle')say(IDLE_LINES[0])})},
  tap(e){
  if(S==='idle'){begin();return}
  if(S==='choosing'){const free=fan.filter(f=>f.grp.visible&&!f.picked);const f=e&&e.clientX!==undefined?hitList(free,e):free[irnd(0,free.length-1)];if(f)choose(f);return}
  if(S==='picking'||S==='flipping'){let k=hitList(dealt.filter(k=>!k.open),e)||dealt.find(k=>!k.open);if(!k)return;if(S==='flipping'){queued=k.i;return}flip(k.i);return}
  if(S==='reading'){const k=hitList(dealt,e);if(k)select(k.i)}
  },
  again(){if(S==='reading')reset()},
  toDeck(){openDeck()},
  hide(){root.visible=false},
  leave(){cards.forEach(k=>{k.grp.visible=false;k.glow.visible=false;k.glow.material.opacity=0});fan.forEach(f=>f.grp.visible=false);squash.scale.set(1,1,1);ball.scale.set(1,1,1);ballLight.intensity=0;
    deckOpen=false;$('#deck').style.display='none';$('#dview').style.display='none'},
  stop(){gsap.killTweensOf(shk.rotation);gsap.killTweensOf(shk.position);gsap.set(shk.rotation,{x:0,y:0,z:0});gsap.set(shk.position,{x:0,y:0,z:0});eyes.forEach(e=>{gsap.killTweensOf(e.scale);e.scale.y=e.scale.x});ball.position.set(0,.84,.75)},
  frame(dt){
  floatG.position.y=Math.sin(tm*1.7)*.05*W.idle;floatG.rotation.y=Math.sin(tm*.62)*.32*W.idle;
  head.rotation.z=Math.sin(tm*.9)*.08*W.idle;head.rotation.x=Math.sin(tm*1.3)*.04*W.idle;
  if(W.shake>0){const a=W.shake;shk.position.set(rnd(-1,1)*.05*a,rnd(-1,1)*.03*a,0);shk.rotation.z=rnd(-1,1)*.06*a;ball.position.set(rnd(-1,1)*.03*a,.84+rnd(-1,1)*.03*a,.75);dealt.forEach(k=>{k.grp.rotation.z=rnd(-1,1)*.07*a})}
  wings.forEach(w=>{const s=w.userData.s;w.rotation.z=-s*(.32+(Math.sin(tm*W.flapSp)*.5+.5)*.45*W.flap);w.rotation.y=s*.35});/* tilt outward only, never into the body */
  ballU.glow.value=W.glow+.1*Math.sin(tm*2.2)*W.idle;ballU.time.value=tm;shadow.material.opacity=root.visible?.9:0;
  cards.forEach(k=>{if(k.glow.visible){k.glow.position.set(k.grp.position.x,k.grp.position.y,k.grp.position.z-.4);k.glow.scale.copy(k.grp.scale)}});
    pumpThumbs()},
  inhale:()=>ballScreen(),
  shareArt:()=>S==='reading'&&dealt[sel]?faceDone[dealt[sel].cd.id]||drawFace(dealt[sel].cd,1,dealt[sel].tier):null,
  keydown(e){if(e.key==='Escape'&&deckOpen){closeDeck();return true}return deckOpen},
  resize(){if(S==='reading'){const ph=$('#panel').offsetHeight,sl=slots(dealt.length,58,cssH-ph-26,dealt.length>1?.42:.5);dealt.forEach((k,i)=>{k.slot=sl[i];k.grp.position.set(sl[i].x,sl[i].y,sl[i].z);k.grp.scale.setScalar(sl[i].s)})}},
};
applyTopic(0,false);setPose('rest');BOOTH.tarot.layout(L.base);
// card back: the painted cards/back.webp; the canvas-drawn back shows only until it loads (or if it fails)
let backImg=null;const setBack=src=>{backMat.map?.dispose();backMat.map=texOf(src);backMat.needsUpdate=true};setBack(drawBack());
{const i=new Image();i.onload=()=>{backImg=i;setBack(i)};i.src='cards/back.webp'}
document.fonts&&document.fonts.ready.then(()=>{if(!backImg)setBack(drawBack())});

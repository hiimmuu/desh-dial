// Original drawings of Bangladesh's landmarks. Each stands on y=0 and grows upward.
// Classes: a lit face, b middle tone, c shadow, o opening, r accent. Colours come from CSS so night can relight them.
{
const n=(k,f)=>[...Array(k)].map((_,i)=>f(i)).join(''),R=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${c}"/>`,P=(d,c)=>`<path d="${d}" class="${c}"/>`,
 A=(x,y,w,h,c='o')=>P(`M${x} ${y}v${-(h-w*.6)}q0 ${-w*.42} ${w/2} ${-w*.6}q${w/2} ${w*.18} ${w/2} ${w*.6}v${h-w*.6}z`,c),
 O=(x,y,w,h,c='o')=>P(`M${x} ${y}v${-(h-w/2)}a${w/2} ${w/2} 0 0 1 ${w} 0v${h-w/2}z`,c),
 dome=(x,y,w,h,a='a',b='b')=>P(`M${x-w/2} ${y}q${-w*.08} ${-h*.7} ${w/2} ${-h}q${w*.58} ${h*.3} ${w/2} ${h}z`,a)+P(`M${x} ${y-h}q${w*.58} ${h*.3} ${w/2} ${h}h${-w*.3}q${w*.12} ${-h*.6} ${-w*.2} ${-h}z`,b)+R(x-.8,y-h-w*.16,1.6,w*.17,b)+`<circle cx="${x}" cy="${y-h-w*.16}" r="${Math.max(1.2,w*.035)}" class="${b}"/>`;
const L={};
/* National Parliament House, Dhaka */
L.sangsad=[310,()=>{const bands=(x,w,h)=>n(Math.floor(h/13),i=>R(x,-h+8+i*13,w,1.1,'l'));
 const blk=(x,w,h)=>R(x,-h,w*.68,h,'a')+R(x+w*.68,-h,w*.32,h,'b')+bands(x,w,h);
 return blk(118,74,118)+R(112,-104,86,4,'l')+blk(58,50,92)+blk(202,50,92)+blk(6,48,72)+blk(256,48,72)+blk(92,34,104)+blk(184,34,104)
 +P('M30-62a14 14 0 1 0 .01 0z','o')+P('M280-62a14 14 0 1 0 .01 0z','o')+P('M83-80l17 30h-34z','o')+P('M227-80l17 30h-34z','o')
 +P('M155-104a20 20 0 1 0 .01 0z','o')+R(150,-60,10,60,'o')+R(100,-90,8,64,'o')+R(202,-90,8,64,'o')+R(70,-34,26,34,'o')+R(214,-34,26,34,'o')+R(20,-22,20,22,'o')+R(270,-22,20,22,'o')+R(-6,-5,322,5,'b')}];
/* National Martyrs' Memorial, Savar */
L.sriti=[190,()=>n(7,i=>{const k=6-i,w=95-k*12.500,h=52+k*24,q=h*.36;return P(`M${95-w} 0Q${95-w*.24} ${-q} 95 ${-h}V0z`,'a')+P(`M${95+w} 0Q${95+w*.24} ${-q} 95 ${-h}V0z`,'b')+P(`M95 ${-h}L${95+w*.1} 0H95z`,'c')})+P('M95-46L103 0h-16z','o')+R(-8,-4,206,4,'c')];
/* Central Shaheed Minar, Dhaka */
L.minar=[210,()=>{const fr=(x,w,h)=>R(x,-h,w,4,'a')+R(x,-h,4,h,'a')+R(x+w-4,-h,4,h,'b')+n(3,i=>R(x+w*(i+1)/4-.9,-h,1.8,h,'b'));
 return `<circle cx="105" cy="-66" r="31" class="r"/>`+fr(8,30,56)+fr(44,32,74)+fr(134,32,74)+fr(172,30,56)
 +P('M80 0V-82L74-116H136L130-82V0h-4V-81H84V0z','a')+P('M84-81L79-112H131L126-81z','f')+n(4,i=>P(`M${93+i*8} 0V-81l${(i-1.500)*1.500} -31h1.800l${-(i-1.500)*1.500} 31V0z`,'b'))+R(-2,-8,214,8,'a')+R(-10,-4,230,4,'b')}];
/* Ahsan Manzil, Dhaka */
L.ahsan=[260,()=>R(0,-62,260,62,'a')+R(0,-64,260,4,'l')+R(0,-34,260,2.500,'l')+n(4,i=>O(8+i*20,-38,12,19)+O(8+i*20,-4,12,24)+O(180+i*20,-38,12,19)+O(180+i*20,-4,12,24))
 +R(0,-70,88,6,'b')+R(172,-70,88,6,'b')+R(88,-80,84,80,'a')+R(156,-80,16,80,'b')+R(84,-84,92,5,'l')+n(3,i=>O(96+i*24,-42,18,32))+P('M108-84h44v-22h-44z','a')+P('M138-84h14v-22h-14z','b')+n(3,i=>O(113+i*13,-86,8,15))+R(105,-109,50,4,'l')+dome(130,-109,46,34,'d','e')
 +P('M104 0l-26 0 22-36h60l22 36z','l')+n(5,i=>R(97-i*4.200,-30+i*7,66+i*8.400,1.400,'c'))+O(120,-36,20,1,'c')];
/* Pari Bibi's tomb, Lalbagh Fort, Dhaka */
L.lalbagh=[160,()=>{const t=x=>R(x,-66,13,66,'a')+R(x+8,-66,5,66,'b')+R(x-2,-68,17,4,'l')+R(x-1,-34,15,2,'l')+dome(x+6.500,-68,14,14,'d','e');
 return dome(80,-60,54,36,'d','e')+R(52,-64,56,6,'b')+R(18,-58,124,58,'a')+R(118,-58,24,58,'b')+R(16,-60,128,4,'l')+A(66,-4,28,44)+n(2,i=>A(30+i*78,-4,18,28)+A(32+i*78,-38,14,14))+t(10)+t(137)+R(-2,-4,164,4,'b')}];
/* Kamalapur Railway Station, Dhaka */
L.kamalapur=[270,()=>R(14,-40,242,40,'o')+n(9,i=>R(28+i*27,-40,2,40,'b'))+R(14,-20,242,2,'b')+n(6,i=>P(`M${i*45} -52Q${i*45+22.500} -92 ${i*45+45} -52L${i*45+40} -47Q${i*45+22.500} -78 ${i*45+5} -47z`,'a')+P(`M${i*45+22.500} -72Q${i*45+36} -71 ${i*45+45} -52L${i*45+40} -47Q${i*45+32} -64 ${i*45+22.500} -65z`,'b'))+n(7,i=>P(`M${i*45-1.500} 0V-44l-4-8h11l-4 8V0z`,'a'))+R(-8,-4,286,4,'b')];
/* Sixty Dome Mosque, Bagerhat */
L.shat=[270,()=>{const t=x=>P(`M${x} 0l2-62h18l2 62z`,'a')+P(`M${x+14} 0l0-62h6l2 62z`,'b')+R(x,-66,22,4,'l')+R(x+1,-38,20,2,'l')+dome(x+11,-66,20,13,'a','b');
 return n(11,i=>dome(38+i*19.400,-46,18,11+(i==5?5:0),'a','b'))+P('M14-44Q135-54 256-44V0H14z','a')+P('M14-46Q135-56 256-46v3Q135-53 14-43z','l')+n(11,i=>i==5?A(125,0,20,36):A(31+i*19.400+(i>5?1.500:0),0,12,25))+t(0)+t(248)}];
/* Paharpur Buddhist Vihara, Naogaon */
L.paharpur=[250,()=>P('M0 0L8-16H242L250 0z','a')+P('M30-16l8-20H212l8 20z','a')+P('M62-36l8-18H180l8 18z','a')+P('M92-54l12-26q21-14 42 0l12 26z','b')+P('M104-80q21-14 42 0l-6-16q-14-9-30 0z','a')+P('M150 0V-54h38l-8-0 8 18 24 0 8 20h22l8 16z','s')+n(18,i=>R(14+i*12.600,-11,7,7,'o'))+n(12,i=>R(47+i*13.300,-31,6,7,'o'))+n(7,i=>R(79+i*13.600,-50,6,7,'o'))+P('M8-16H242v2H8zM38-36H212v2H38zM70-54H180v2H70z','l')+O(114,-56,22,17)];
/* Kantajew Temple, Dinajpur */
L.kanta=[150,()=>{const lv=(x,y,w,h,k)=>R(x,y-h,w,h,'a')+R(x+w*.78,y-h,w*.22,h,'b')+P(`M${x-3} ${y-h}Q${x+w/2} ${y-h-9} ${x+w+3} ${y-h}v3.500Q${x+w/2} ${y-h-5} ${x-3} ${y-h+3.500}z`,'l')+n(k,i=>A(x+w*(i+.18)/k,y,w*.64/k,h*.68))+R(x,y-h*.24,0,0,'l');
 return R(0,-7,150,7,'c')+lv(10,-7,130,42,7)+lv(33,-51,84,32,5)+lv(53,-85,44,27,3)+dome(75,-114,26,14,'a','b')}];
/* Padma Bridge / Hardinge Bridge */
const truss=(w,s)=>()=>{const k=w/s;return n(k+1,i=>P(`M${i*s-5} 0l2-34h6l2 34z`,'b')+R(i*s-9,-36,18,4,'c'))+R(-14,-44,w+28,5,'c')+R(-14,-66,w+28,5,'a')+n(k,i=>P(`M${i*s} -40l${s/6} -22 ${s/6} 22 ${s/6} -22 ${s/6} 22 ${s/6} -22 ${s/6} 22`,'t'))+n(k*2,i=>R(i*s/2+s/4,-76,1,10,'c'))};
L.padma=[560,truss(560,80)];
L.hardinge=[320,()=>n(5,i=>R(i*80-6,-30,12,30,'b'))+R(-10,-36,340,6,'c')+n(4,i=>P(`M${i*80+2}-36L${i*80+16}-72H${i*80+64}L${i*80+78}-36M${i*80+16}-72V-36M${i*80+32}-72V-36M${i*80+48}-72V-36M${i*80+64}-72V-36M${i*80+16}-72l16 36 16-36 16 36`,'t'))];
/* Keane Bridge and Ali Amjad's Clock, Sylhet */
L.keane=[300,()=>R(56,-34,244,6,'c')+n(4,i=>R(66+i*74,-28,7,28,'b'))+n(3,i=>P(`M${70+i*74}-34Q${107+i*74}-88 ${144+i*74}-34M${84+i*74}-34v-15M${98+i*74}-34v-24M${112+i*74}-34v-25M${128+i*74}-34v-17M${84+i*74}-49l14 15 14-25 16 25`,'t'))+R(8,-76,30,76,'a')+R(28,-76,10,76,'b')+P('M3-76L23-104 43-76z','d')+P('M23-104L43-76H30z','e')+'<circle cx="21" cy="-58" r="9" class="l"/>'+P('M21-64v6h4','k')+A(16,0,13,24)+R(4,-40,38,3,'l')];

const names={sangsad:['জাতীয় সংসদ ভবন','National Parliament House','dhaka'],sriti:['জাতীয় স্মৃতিসৌধ','National Martyrs’ Memorial','dhaka'],minar:['কেন্দ্রীয় শহীদ মিনার','Central Shaheed Minar','dhaka'],ahsan:['আহসান মঞ্জিল','Ahsan Manzil','dhaka'],lalbagh:['লালবাগ কেল্লা','Lalbagh Fort','dhaka'],kamalapur:['কমলাপুর রেলস্টেশন','Kamalapur Station','dhaka'],shat:['ষাট গম্বুজ মসজিদ','Sixty Dome Mosque','bagerhat'],paharpur:['পাহাড়পুর বৌদ্ধ বিহার','Paharpur Vihara','naogaon'],kanta:['কান্তজিউ মন্দির','Kantajew Temple','dinajpur'],padma:['পদ্মা সেতু','Padma Bridge','shariatpur'],hardinge:['হার্ডিঞ্জ ব্রিজ','Hardinge Bridge','pabna'],keane:['কীন ব্রিজ ও আলী আমজদের ঘড়ি','Keane Bridge and Ali Amjad’s Clock','sylhet']};
window.LANDMARKS=Object.fromEntries(Object.entries(L).map(([k,v])=>[k,{w:v[0],art:v[1](),bn:names[k][0],en:names[k][1],go:names[k][2]}]));
// district id: landmark shown in its header
window.LM_OF={47:'sangsad',28:'shat',19:'paharpur',54:'kanta',42:'padma',13:'hardinge',36:'keane'};

const tree=(x,s,c='g')=>`<g transform="translate(${x} 226) scale(${s})"><path d="M-2 0q3-16 0-30h5q-2 14 1 30z" class="tk"/><path d="M-24-30q-8-14 6-20 2-16 20-13 16-6 21 9 14 6 4 20-6 9-16 5-8 7-18 3-10 5-17-4z" class="${c}"/><path d="M4-26q12 2 19-6 6-10 0-20-4 14-19 26z" class="${c}2"/></g>`,
 palm=(x,s)=>`<g transform="translate(${x} 226) scale(${s})"><path d="M-2 0q6-30 0-62h4q6 30 3 62z" class="tk"/><path d="M1-62q-22-14-30 6 16-8 30-3zm0 0q22-14 30 6-16-8-30-3zm0 0q-14-22-26-14 16 2 25 14zm0 0q14-22 26-14-16 2-25 14zm0 0q-2 14-14 22 0-16 13-22zm0 0q4 14 16 20 0-14-14-20z" class="g"/></g>`;
const place=(k,x,s=1)=>`<a href="#${LANDMARKS[k].go}" class="lm ${k}" data-lm="${k}" transform="translate(${x} 226) scale(${s})">${LANDMARKS[k].art}</a>`;
let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
window.SKYLINE=`<g class="far"><path d="M1700 226q60-52 120-40 50-44 110-20 60-46 130 0 60-30 120 6 80-26 220 30v24z" class="hl"/><path d="M1840 226q70-34 140-16 80-34 160 4 90-20 260 12z" class="hl2"/>${n(64,i=>{const h=18+rnd()*62*(1-Math.abs(i-30)/46),w=14+rnd()*16;return `<rect x="${150+i*25}" y="${226-h}" width="${w}" height="${h}" class="ct"/>`})}</g>
<g transform="translate(-40 226) scale(.8)" class="lm padma pd">${LANDMARKS.padma.art}</g>
<g class="mid">${tree(612,1)}${tree(905,.9,'k')}${palm(884,1)}${tree(1128,.8)}${tree(1470,.9)}${tree(1690,1,'k')}${palm(1712,1.1)}${tree(1985,1)}${palm(2010,1.2)}${palm(2040,.9)}${tree(2370,1.1,'k')}${palm(430,1)}${tree(398,.8,'k')}
${place('shat',455,.72)}${place('paharpur',655,.86)}${place('sriti',925,1)}${place('sangsad',1138,1.02)}${place('minar',1484,.94)}${place('ahsan',1722,.98)}${place('lalbagh',2026,.98)}${place('kanta',2206,.95)}</g>
<path d="M0 224H2400V262H0z" class="wt"/><g class="rf" transform="matrix(1 0 0 -.16 0 262.500)">${place('sriti',925).replace(/<a href="[^"]*"/,'<g').replace('</a>','</g>')}${place('sangsad',1138,1.02).replace(/<a href="[^"]*"/,'<g').replace('</a>','</g>')}</g><path d="${n(46,i=>`M${rnd()*2400|0} ${230+rnd()*26|0}h${14+rnd()*44|0}`)}" class="wl"/>`;
}

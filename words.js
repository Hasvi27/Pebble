// What you write decides what is there. Each group of words builds one thing, and we can always say which word did it.
const GROUPS={
 sea:['sea seas ocean beach beaches wave waves swim swam swimming boat ship island coast shore tide surf sail river lake water fish whale shell sand',w=>`“${w}” made the sea`],
 high:['mountain mountains climb climbed climbing hill hills summit peak high higher strong stronger brave bravest proud courage hard trek everest win won',w=>`“${w}” raised the mountains`],
 love:['love loved loves loving lover heart hearts kiss kissed hug hugs hugged flower flowers rose roses pink sweet sweetest darling dear beautiful adore valentine',w=>`“${w}” turned the ground pink`],
 green:['tree trees forest garden grow grew growing grown leaf leaves green home house grass spring park seed kitchen village farm',w=>`“${w}” grew the grass`],
 sun:['sun sunny summer warm warmth happy happiest happiness laugh laughed laughing laughter smile smiled smiling birthday gold golden morning joy bright fun party cake yellow congratulations',w=>`“${w}” made it golden`],
 sad:['miss missed missing sad sorry rain rained raining cry cried crying tears lost alone lonely goodbye gone blue hurt afraid scared apologise apologize forgive',w=>`“${w}” brought the clouds and the blue`],
 night:['night nights star stars dream dreams dreamed dreaming sleep asleep late midnight dark evening moonlight space planet purple',w=>`“${w}” turned the ground violet`],
 cold:['winter snow snowed snowy cold ice icy freezing frost december january christmas',w=>`“${w}” left snow`],
 fire:['fire fires wild burn angry anger red adventure run ran running fast dance danced dancing music loud crazy spicy chilli',w=>`“${w}” turned the ground red`],
 ring:['always forever promise promised marry married wedding anniversary ring rings eternity',w=>`“${w}” put rings in the sky`],
 folk:['mum mom mother amma dad father nanna papa sister akka brother anna bro friend friends bestie grandma grandmother ammamma nani grandpa grandfather thatha nana aunt uncle cousin wife husband son daughter baby teacher coach roommate moon family',w=>w==='moon'?'“moon” made a moon':`“${w}” got a moon`]};
const LOOK={};for(const[g,[l]]of Object.entries(GROUPS))for(const w of l.split(' '))LOOK[w]=g;
// ground hue, saturation, light; sky strengths; sea hue
const KIND={green:[.30,.42,.32,[5,14,36],.56],night:[.76,.40,.36,[12,9,34],.58],fire:[.005,.56,.36,[26,13,20],.53],sun:[.115,.62,.45,[4,20,32],.50],sad:[.58,.36,.38,[6,13,30],.56],love:[.94,.46,.50,[6,20,27],.49],cold:[.56,.12,.66,[7,13,28],.57],plain:[.42,.20,.44,[5,16,32],.52]};
function rng(s){let a=0x9e3779b9,b=0x243f6a88,c=0xb7e15162,d=1;for(const ch of s){const k=ch.codePointAt(0);a=Math.imul(a^k,2654435761);b=Math.imul(b^k,1597334677)+a|0;c^=b<<7|b>>>25;d=d+Math.imul(k,c)|0}
 const n=()=>{const t=(a+b|0)+d|0;d=d+1|0;a=b^b>>>9;b=c+(c<<3)|0;c=(c<<21|c>>>11)+t|0;return(t>>>0)/4294967296};for(let i=0;i<20;i++)n();return n}
const hslS=(h,s,l)=>{h=(h%1+1)%1;const k=n=>{const x=(n+h*12)%12;return l-s*Math.min(l,1-l)*Math.max(-1,Math.min(x-3,9-x,1))};return[k(0),k(8),k(4)]},hsl=(h,s,l)=>hslS(h,s,l).map(c=>Math.pow(c,2.2));
function recipe(text){const seen={},why=[],folk=new Set;for(const raw of text.toLowerCase().match(/[a-z']+/g)||[]){const w=raw.replace(/'.*/,''),g=LOOK[w];if(!g)continue;if(g==='folk')folk.add(w);(seen[g]??=[]).push(w)}
 const r=rng(text.trim().toLowerCase()||'pebble'),R=(a,b)=>a+(b-a)*r(),n=g=>(seen[g]||[]).length,ground=['love','green','sun','sad','night','cold','fire'].sort((a,b)=>n(b)-n(a))[0],kind=n(ground)?ground:'plain',K=KIND[kind],w={kind};
 const say=(g,x)=>why.push(GROUPS[g][1](x||seen[g][0]));
 if(kind!=='plain')say(kind);if(n('sea'))say('sea');for(const f of[...folk].slice(0,2))say('folk',f);if(n('high'))say('high');if(n('ring'))say('ring');if(n('cold')&&kind!=='cold')say('cold');
 // a second feeling tints the sky
 const second=['love','sun','sad','night','fire','green'].filter(g=>g!==kind&&n(g)).sort((a,b)=>n(b)-n(a))[0];const sky=second?KIND[second][3]:K[3];if(second)why.push(`“${seen[second][0]}” tinted the sky`);
 w.off=[R(-60,60),R(-60,60),R(-60,60)];w.sea=n('sea')?R(.03,.08):R(-.12,-.05);w.rough=n('high')?R(1.35,1.6):R(.7,1.0);w.cover=n('sad')?R(.06,.11):R(-.10,.0);w.ring=n('ring')?1:0;w.glow=R(.9,1.3);w.cap=n('cold')?.62:R(.95,1.15);{const q=R(.21,.27);w.beta=sky.map(x=>x*q)}
 const h=K[0]+R(-.018,.018),wh=K[4]+R(-.03,.03);w.cLow=hsl(h,K[1],K[2]);w.cHigh=hsl(h+R(-.07,.07),K[1]*.9,Math.min(.8,K[2]*1.34));w.cWater=hsl(wh,.8,.20);w.cShal=hsl(wh-.05,.6,.46);w.cRock=hsl(R(.02,.10),R(.06,.2),R(.32,.42));w.cSand=hsl(h*.3+.08,.34,.66);w.cSnow=[.86,.9,.95];
 w.cGlow=hsl(['love','sun','fire'].includes(kind)?R(.03,.13):R(.42,.62),.95,.60);w.cLamp=[1.5,.80,.34];w.cRing=hsl(R(.04,.13),R(.15,.36),R(.6,.74));w.sunC=[1,.93,.84];w.ringN=[R(-.4,.4),1,R(-.16,.1)];{const l=Math.hypot(...w.ringN);w.ringN=w.ringN.map(x=>x/l)}
 w.moons=[...Array(Math.min(3,folk.size))].map((_,i)=>({a:0,slot:i,d:R(8,12),r:R(.75,1.25),c:hsl(R(.02,.16),R(.05,.3),R(.6,.78))}));
 w.cLeaf={love:hsl(.95,.55,.80),cold:hsl(.56,.22,.78),fire:hsl(.05,.72,.48),sun:hsl(.12,.78,.50),night:hsl(.78,.42,.52),sad:hsl(.47,.34,.40)}[kind]||hsl(R(.24,.34),.48,.38);w.cCloth=hsl({love:.02,green:.02,sun:.56,sad:.05,night:.10,cold:.01,fire:.53,plain:.04}[kind]+R(-.02,.02),.62,.50);w.tone=[h,K[1]];w.shape=[R(0,6.28),R(.08,.15),R(0,6.28),R(.02,.05)];w.scale=[[0,2,4,7,9],[0,3,5,7,10],[0,2,5,7,9],[0,4,5,7,11]][kind==='sad'||kind==='night'?1:r()*4|0];w.root=R(98,140);w.why=why;return w}
// What each line turns into. Words on the left build the thing on the right.
const THINGS=[
 {k:0,n:'a stack of stones',say:'',z:1.0,l:[0,.93,0],w:''},
 {k:1,n:'a tree',say:w=>`“${w}” grew this tree`,z:1.75,l:[.05,.5,.2],w:'tree trees forest garden gardens grow grew growing grown leaf leaves green grass spring park seed root roots flower flowers rose roses mango nature plant plants bloom'},
 {k:2,n:'a boat',say:w=>`“${w}” brought this boat in`,z:1.5,l:[.05,1.14,0],w:'sea seas ocean beach beaches wave waves swim swam swimming boat ship island coast shore tide surf sail sailing river lake water fish whale shell sand'},
 {k:3,n:'a house with the lights on',say:w=>`“${w}” built this house`,z:1.6,l:[0,.28,.55],w:'home house room kitchen family village door roof apartment dorm roommate mum mom mother dad father amma nanna grandma grandmother ammamma nani grandpa grandfather thatha nana parents'},
 {k:4,n:'a light left on',say:w=>`“${w}” left this light on`,z:1.35,l:[.22,.89,0],w:'light lights lamp night nights dark darkness late wait waited waiting miss missed missing evening shine shining guide lantern'},
 {k:5,n:'two chairs',say:w=>`“${w}” set out two chairs`,z:1.25,l:[0,.46,-.05],w:'friend friends friendship bestie together talk talked talking sit sat sitting tea coffee chai conversation listen listened listening chat company table dinner lunch breakfast'},
 {k:6,n:'a cake',say:w=>`“${w}” baked this`,z:1.15,l:[0,.95,0],w:'birthday cake party celebrate celebrated celebration congratulations congrats candles candle turning birthdays'},
 {k:7,n:'an open door',say:w=>`“${w}” opened this door`,z:1.3,l:[0,.35,.10],w:'sorry apologise apologize forgive forgiven goodbye leave left open back return begin beginning start started new change changed chance again welcome come came'},
 {k:8,n:'a flag at the top',say:w=>`“${w}” planted this flag`,z:1.35,l:[.02,1.22,0],w:'brave bravest courage strong stronger strength proud pride mountain mountains climb climbed climbing hill summit peak win won hard tough trek everest achieve achieved did try tried trying worked fight fought'},
 {k:9,n:'an umbrella',say:w=>`“${w}” put up this umbrella`,z:1.3,l:[-.02,.60,0],w:'rain rained raining rainy storm sad cry cried crying tears hurt hurts pain safe care cared cares caring protect protected help helped helping hold held worry worried afraid scared bad lonely alone lost'},
 {k:10,n:'two stones leaning together',say:w=>`“${w}” leaned these two together`,z:1.35,l:[0,.36,0],w:'love loved loves loving lover heart hearts kiss kissed hug hugs hugged marry married wedding anniversary forever us both beside darling dear partner husband wife'},
 {k:11,n:'a swing',say:w=>`“${w}” hung this swing`,z:1.35,l:[0,1.02,0],w:'laugh laughed laughing laughter play played playing fun funny silly kid kids child childhood young little smile smiled smiling happy happiest joy crazy joke jokes sister brother akka anna cousin'},
 {k:12,n:'a stack of books',say:w=>`“${w}” stacked these books`,z:1.1,l:[0,.74,0],w:'learn learned learnt teach teaches taught teacher read reading book books story stories school college class study studied write wrote written letter words lesson lessons know knew'},
 {k:13,n:'a fire',say:w=>`“${w}” lit this fire`,z:1.3,l:[0,.30,0],w:'cold winter snow snowed snowy ice icy freezing frost december january christmas warm warmth fire fires camp cook cooked cooking food hungry spicy burn'},
 {k:14,n:'a telescope',say:w=>`“${w}” pointed this at the sky`,z:1.3,l:[.34,1.0,0],w:'star stars sky moon space planet dream dreams dreamed dreaming hope hoped hoping wish wished wishes future someday tomorrow believe believed believing imagine universe'},
 {k:15,n:'bells',say:w=>`“${w}” hung these bells`,z:1.3,l:[0,.60,0],w:'music song songs sing sang singing dance danced dancing voice hear heard loud sound call called calling phone guitar piano play-list concert ring'},
 {k:16,n:'a signpost',say:w=>`“${w}” put up this signpost`,z:1.3,l:[.01,1.17,0],w:'far distance away travel travelled traveled trip airport plane flight train drive drove walk walked road journey city country moved move moving wherever anywhere everywhere find found adventure'},
 {k:17,n:'a stone arch',say:'',z:1.45,l:[0,.60,0],w:''}];
const MAKES={};for(const t of THINGS)for(const w of t.w.split(' '))if(w)(MAKES[w]??=[]).push(t);
// pick one thing per line: the rarest match wins, and nothing appears twice until it has to
function build(list){const used=new Set,out=[];list.forEach((line,i)=>{const c=[];for(const raw of line.toLowerCase().match(/[a-z']+/g)||[]){const w=raw.replace(/'.*/,'');for(const t of MAKES[w]||[])c.push({t,w})}
  const weak=new Set('us did back come came left know knew little happy happiest smile smiled smiling sat sit try tried fun words open walk walked found lost party hard did always night again company turning young grow'.split(' '));c.sort((a,b)=>weak.has(a.w)-weak.has(b.w));const p=c.find(x=>!used.has(x.t.k))||c[0];if(p){used.add(p.t.k);out.push({...p.t,why:p.t.say(p.w)})}else{const t=THINGS[[0,17][out.filter(x=>!x.why).length%2]];out.push({...t,why:''})}});return out}
// one thing for each line; a long paragraph is cut into sentences
function stones(t){let l=t.split(/\n+/).map(x=>x.trim()).filter(Boolean);if(l.length===1&&l[0].length>90)l=(t.match(/[^.!?…]+[.!?…]*["”')]*\s*/g)||[t]).map(x=>x.trim()).filter(Boolean);while(l.length>8){let k=0,b=1e9;for(let i=0;i<l.length-1;i++){const n=l[i].length+l[i+1].length;if(n<b){b=n;k=i}}l.splice(k,2,l[k]+' '+l[k+1])}return l}

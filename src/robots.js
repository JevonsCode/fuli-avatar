// 8 Character Forms (`form`): 0 = Human Companion, 1..7 = 7 Cinema & Game-Inspired Outlineless 2+4-A Robots!
// Inspired by iconic film & game character design:
// 1. 星航悬浮机 (EVE + Astro Bot): floating detached pod, scanline plasma eyes, dual-tone crown cap & hover-fins
// 2. 复古街机宝 (BMO + Stray Companion): 3/4 CRT console, crisp bezel rim, pixel emotes, D-pad & A/B buttons
// 3. 赛博仿生人 (Detroit + Cyberpunk + Zenyatta): ceramic-alloy split faceplate, dark cyber-sclera & temple halo ring
// 4. 机甲守卫号 (Gundam + Overwatch Bastion): high-contrast V-fin, twin combat visor, asymmetric shoulder cannon pod
// 5. 猫耳伴侣机 (Stray + Neko-Droid): floppy twitching ear, slit-pupil glowing capsules, bell collar, toe-bean paws & tail
// 6. 独眼探索机 (Portal 2 Wheatley): segmented hemisphere shell, gimbal handles, brushed metal aperture & 6-blade iris
// 7. 双筒侦察机 (WALL-E + Star Wars BD-1): skull-less twin canted binocular barrels that tilt & zoom with emotion!
import {mix,fill,stroke} from './util.js';

export const FORMS=[
 {name:'人类伙伴',robot:false},
 {name:'星航悬浮机',robot:true},
 {name:'复古街机宝',robot:true},
 {name:'赛博仿生人',robot:true},
 {name:'机甲守卫号',robot:true},
 {name:'猫耳伴侣机',robot:true},
 {name:'独眼探索机',robot:true},
 {name:'双筒侦察机',robot:true},
];

// Normal mode: ~96.5% human, ~3.5% delightful rare robot discovery!
export const FORM_WEIGHTS_NORMAL=[96.5,0.65,0.55,0.55,0.45,0.45,0.40,0.45];
// Cyberpunk mode: ~66% cyber-human, ~34% androids & robots!
export const FORM_WEIGHTS_CYBER=[66.0,5.5,4.8,7.5,5.2,3.8,3.4,3.8];

const MOODS_BY_EYES=['neutral','curious','shy','happy','wink','sleepy','excited','focused'];
export const ROBOT_MOODS=[...MOODS_BY_EYES,'surprised'];
export function robotMood(t){return t.mouth===4?'surprised':(MOODS_BY_EYES[t.eyes]||'neutral');}

// Expressive head body-language tilts per mood (Pixar / BD-1 / Wheatley principle: posture = emotion!)
const MOOD_TILT={
 neutral:[0,0],
 curious:[-6.2,-1],
 shy:[4.2,2.5],
 happy:[-2.8,-2],
 wink:[4.5,-1],
 sleepy:[-3.8,3],
 excited:[0,-3],
 focused:[1.8,1],
 surprised:[0,-2.5],
};
function postureWrap(mood,inner,scale=1){
 const [deg,dy]=MOOD_TILT[mood]||[0,0];
 const d=r1(deg*scale),y=r1(dy*scale);
 return (d||y)?`<g transform="translate(0 ${y}) rotate(${d} 128 136)">${inner}</g>`:inner;
}

const ROBOT_ACCESSORIES={1:[4,7],2:[4,7],4:[7],5:[4,7],6:[4,7],7:[7]};
export const robotAllowsAccessory=(form,a)=>(ROBOT_ACCESSORIES[form]||[]).includes(a);

const lum=h=>{const n=parseInt(h.slice(1),16);return ((n>>16)*.299+((n>>8)&255)*.587+(n&255)*.114)/255;};
export function robotPaint(hex,ch){return Math.abs(lum(hex)-lum(ch.shell))<.16?ch.led:hex;}
const rimFor=ch=>lum(ch.shell)<.35?mix(ch.shell,'#FFFFFF',.28):ch.dark;

const r1=n=>Math.round(n*10)/10;
const cls=c=>c?` class="${c}"`:'';
const wrap=(c,x,y,inner)=>c?`<g class="${c}" style="transform-origin:${x}px ${y}px">${inner}</g>`:inner;
const poly=pts=>'M'+pts.map(p=>p[0]+' '+p[1]).join('L')+'Z';
const mirror=pts=>pts.map(([x,y])=>[256-x,y]);
const sparkle=(cx,cy,r,color)=>fill(`M${cx} ${cy-r}Q${r1(cx+r*.2)} ${r1(cy-r*.2)} ${cx+r} ${cy}Q${r1(cx+r*.2)} ${r1(cy+r*.2)} ${cx} ${cy+r}Q${r1(cx-r*.2)} ${r1(cy+r*.2)} ${cx-r} ${cy}Q${r1(cx-r*.2)} ${r1(cy-r*.2)} ${cx} ${cy-r}Z`,color);
const BLUSH='#FF8FB8';

function pixelPath(rows,cx,cy,s){
 const w=Math.max(...rows.map(r=>r.length))*s,h=rows.length*s;
 const x0=cx-w/2,y0=cy-h/2;
 let d='';
 rows.forEach((row,j)=>{
  let i=0;
  while(i<row.length){
   if(row[i]!=='#'){i++;continue;}
   let k=i;while(k<row.length&&row[k]==='#')k++;
   d+=`M${x0+i*s} ${y0+j*s}h${(k-i)*s}v${s}h-${(k-i)*s}Z`;
   i=k;
  }
 });
 return d;
}

// ---------- 1. 星航悬浮机 (EVE + Astro Bot): floating aerodynamic pod, scanline plasma eyes, Astro crown ----------
function eveEyes(mood,led,lod){
 const L=104,R=152,Y=113;
 const core=mix(led,'#FFFFFF',.52);
 const oval=(cx,cy,rx,ry,rot)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${led}" transform="rotate(${rot} ${cx} ${cy})"/>`+
  (lod<2?`<ellipse cx="${cx}" cy="${cy}" rx="${r1(rx*.62)}" ry="${r1(ry*.58)}" fill="${core}" transform="rotate(${rot} ${cx} ${cy})"/>`:'');
 const arc=(cx,cy)=>fill(`M${cx-14} ${cy+5}C${cx-10} ${cy-10} ${cx+10} ${cy-10} ${cx+14} ${cy+5}C${cx+8} ${cy-2} ${cx-8} ${cy-2} ${cx-14} ${cy+5}Z`,led);
 const half=(cx,cy)=>fill(`M${cx-13} ${cy}H${cx+13}C${cx+13} ${cy+7} ${cx+7} ${cy+9} ${cx} ${cy+9}C${cx-7} ${cy+9} ${cx-13} ${cy+7} ${cx-13} ${cy}Z`,led);
 const heart=(cx,cy)=>fill(`M${cx} ${cy+10}C${cx-13} ${cy+1} ${cx-13} ${cy-10} ${cx-6} ${cy-10}C${cx-3} ${cy-10} ${cx} ${cy-8} ${cx} ${cy-5}C${cx} ${cy-8} ${cx+3} ${cy-10} ${cx+6} ${cy-10}C${cx+13} ${cy-10} ${cx+13} ${cy+1} ${cx} ${cy+10}Z`,led);
 const ring=(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="10.5" fill="none" stroke="${led}" stroke-width="4.8"/>`;
 switch(mood){
  case 'curious':return oval(L-1,Y-2,13.5,11,-4)+oval(R+1,Y+3,11.5,5.5,11);
  case 'shy':return oval(L+1,Y+4,11.5,7,-12)+oval(R-1,Y+4,11.5,7,12)+
   (lod<2?`<ellipse cx="89" cy="129" rx="7" ry="3" fill="${BLUSH}" opacity=".65"/><ellipse cx="167" cy="129" rx="7" ry="3" fill="${BLUSH}" opacity=".65"/>`:'');
  case 'happy':return arc(L,Y)+arc(R,Y);
  case 'wink':return oval(L,Y,12.5,9.5,-8)+arc(R,Y);
  case 'sleepy':return half(L,Y+1)+half(R,Y+1);
  case 'excited':return heart(L,Y)+heart(R,Y);
  case 'focused':return fill('M90 105L119 113C119 120 113 123 105 123C97 123 90 119 90 112Z',led)+fill('M166 105L137 113C137 120 143 123 151 123C159 123 166 119 166 112Z',led);
  case 'surprised':return ring(L,Y)+ring(R,Y);
  default:return oval(L,Y,12.5,9.5,-8)+oval(R,Y,12.5,9.5,8);
 }
}

function serviceHead(t,ch,paint,lod,mood,a){
 const bezel=lum(ch.shell)<.35?mix(ch.shell,'#FFFFFF',.22):ch.shade;
 let scan='';
 if(lod===0){for(let y=99;y<=129;y+=3.5)scan+=`M82 ${y}H174`;}
 let s=
  // Astro Bot dual-tone crown cap + tiny antenna nub
  fill('M62 108C62 66 92 50 128 50C164 50 194 66 194 108C194 142 166 164 128 164C90 164 62 142 62 108Z',ch.shell)+
  fill('M102 52C118 49 138 49 154 52L144 74C134 72 122 72 112 74Z',paint)+
  fill('M66 126C74 150 98 164 128 164C158 164 182 150 190 126C180 146 156 158 128 158C100 158 76 146 66 126Z',ch.shade);
 if(lod<2)s+=`<ellipse cx="94" cy="69" rx="18" ry="6" fill="#FFFFFF" opacity=".52" transform="rotate(-18 94 69)"/>`;
 // Ear thrusters with glowing rings
 s+=`<rect x="53" y="98" width="14" height="28" rx="7" fill="${bezel}"/><rect x="189" y="98" width="14" height="28" rx="7" fill="${bezel}"/>`+
  `<circle${cls(a.pulse)} cx="58" cy="112" r="4.2" fill="${ch.led}"/><circle${cls(a.pulse)} cx="198" cy="112" r="4.2" fill="${ch.led}"/>`;
 // Visor + inner rim + EVE scanline eyes
 s+=fill('M73 112C73 88 96 79 128 79C160 79 183 88 183 112C183 136 160 145 128 145C96 145 73 136 73 112Z',bezel)+
  fill('M76 112C76 90 98 82 128 82C158 82 180 90 180 112C180 134 158 142 128 142C98 142 76 134 76 112Z',ch.screen);
 if(lod<2)s+=`<ellipse cx="128" cy="113" rx="44" ry="18" fill="${ch.led}" opacity=".14"/>`;
 s+=wrap(a.look,128,113,wrap(a.eyes,128,113,eveEyes(mood,ch.led,lod)+(scan?stroke(scan,ch.screen,1.1,' opacity=".42"'):'')));
 if(lod<2)s+=stroke('M88 93C102 87 120 86 136 87','#FFFFFF',2.4,' opacity=".22"');
 return wrap(a.hover,128,110,postureWrap(mood,s));
}

// ---------- 2. 复古街机宝 (BMO + Stray Companion): 3/4 CRT console, crisp bezel, pixel emotes ----------
const PX={
 block:['##','##','##'],big:['###','###','###'],small:['##','##'],
 up:['.#.','#.#'],line:['###'],ring:['###','#.#','###'],wink:['..#','.#.','..#'],
 heart:['.#.#.','#####','#####','.###.','..#..'],
 ask:['.##.','#..#','..#.','.#..','....','.#..'],
 zz:['####','..#.','.#..','####'],
};
const PX_MOUTH=[['#...#','.###.'],['###'],['#..#','.##.'],['#####','.###.'],['.#.','#.#','.#.'],['...#','###.'],['#.#.#','.#.#.']];

function crtFace(t,mood,led,lod){
 const s=5,L=102,R=142,Y=95;
 let eyes,extra='',brow='';
 if(mood==='curious'){eyes=pixelPath(PX.big,L,Y,s)+pixelPath(PX.small,R,Y+2,s);extra=pixelPath(PX.ask,162,86,3);}
 else if(mood==='shy'){eyes=pixelPath(PX.block,L,Y+4,s)+pixelPath(PX.block,R,Y+4,s);}
 else if(mood==='happy')eyes=pixelPath(PX.up,L,Y,s)+pixelPath(PX.up,R,Y,s);
 else if(mood==='wink')eyes=pixelPath(PX.block,L,Y,s)+pixelPath(PX.wink,R,Y,s);
 else if(mood==='sleepy'){eyes=pixelPath(PX.line,L,Y+5,s)+pixelPath(PX.line,R,Y+5,s);extra=pixelPath(PX.zz,160,80,3);}
 else if(mood==='excited')eyes=pixelPath(PX.heart,L,Y,4)+pixelPath(PX.heart,R,Y,4);
 else if(mood==='focused'){eyes=pixelPath(PX.block,L,Y+2,s)+pixelPath(PX.block,R,Y+2,s);brow=pixelPath(['##..','..##'],L,Y-12,3)+pixelPath(['..##','##..'],R,Y-12,3);}
 else if(mood==='surprised')eyes=pixelPath(PX.ring,L,Y,s)+pixelPath(PX.ring,R,Y,s);
 else eyes=pixelPath(PX.block,L,Y,s)+pixelPath(PX.block,R,Y,s);
 const mIdx={happy:3,excited:3,surprised:4,sleepy:1,shy:2}[mood]??t.mouth;
 const mouth=pixelPath(PX_MOUTH[mIdx]||PX_MOUTH[0],122,121,4);
 const glow=d=>lod<2?`<path d="${d}" fill="${led}" stroke="${led}" stroke-width="3.5" stroke-linejoin="round" opacity=".24"/>`:'';
 const blush=mood==='shy'?`<path d="${pixelPath(['###'],88,112,4)+pixelPath(['###'],156,112,4)}" fill="${BLUSH}" opacity=".85"/>`:'';
 const rest=brow+mouth+extra;
 return {
  eyes:glow(eyes)+`<path d="${eyes}" fill="${led}"/>`,
  rest:glow(rest)+`<path d="${rest}" fill="${led}"/>`+blush,
 };
}

function crtHead(t,ch,paint,lod,mood,a){
 const face=crtFace(t,mood,ch.led,lod);
 const bezel=rimFor(ch);
 const sideCol=lum(ch.shell)<.35?mix(ch.shell,'#FFFFFF',.14):ch.shade;
 let s=stroke('M112 58L92 24',bezel,3.6)+`<circle${cls(a.pulse)} cx="92" cy="23" r="4.8" fill="${ch.led}"/>`;
 s+=wrap(a.wig,144,58,stroke('M144 58L154 38L178 30',bezel,3.6)+`<circle cx="179" cy="30" r="4.2" fill="${paint}"/>`);
 s+=fill('M172 60L198 72Q204 75 204 81V145Q204 151 198 153L172 162Z',sideCol);
 // Side cartridge slot + cooling vents (BMO vibe!)
 s+=`<rect x="184" y="76" width="12" height="30" rx="3" fill="${ch.dark}"/><rect x="186" y="79" width="6" height="24" rx="2" fill="${paint}"/>`;
 if(lod<2)s+=stroke('M186 118H197M186 125H197M186 132H197',ch.dark,2.2,' opacity=".5"');
 s+=`<rect x="62" y="56" width="120" height="106" rx="18" fill="${ch.shell}"/>`+
  `<rect x="69" y="62" width="106" height="80" rx="17" fill="${bezel}"/>`+
  `<rect x="74" y="67" width="96" height="70" rx="13" fill="${ch.screen}"/>`;
 if(lod===0){let d='';for(let y=71;y<136;y+=4)d+=`M77 ${y}H167`;s+=stroke(d,ch.led,1,' opacity=".08"');}
 if(lod<2)s+=`<rect x="80" y="74" width="84" height="56" rx="12" fill="${ch.led}" opacity=".08"/>`;
 s+=wrap(a.look,122,100,wrap(a.eyes,122,95,face.eyes)+face.rest);
 if(lod<2)s+=fill('M80 76C80 71 83 69 88 69H112L80 96Z','#FFFFFF',' opacity=".12"')+stroke('M78 148H104M78 154H96',bezel,2.6);
 s+=`<circle cx="150" cy="151" r="6" fill="#FF7A6B"/><circle cx="166" cy="151" r="6" fill="#FFD166"/>`;
 if(lod<2)s+=`<circle${cls(a.pulse)} cx="134" cy="151" r="2.8" fill="${ch.led}"/>`;
 return postureWrap(mood,s,.75);
}

// ---------- 3. 赛博仿生人 (Detroit + Cyberpunk 2077 + Zenyatta): ceramic face, dark cyber-sclera & LED array ----------
export const formUsesHumanHead=form=>form===0||form===3;

export function androidSkinFor(ch){
 // Warm synthetic ceramic-porcelain skin + dark obsidian cyber-sclera + luminous neon iris!
 return {
  base:'#F2ECE6',
  shade:'#D7CFC8',
  nose:'#B5ABA3',
  mouth:'#58525E',
  blush:ch.led,
  sclera:'#161F2E',
  cyberIris:mix(ch.led,'#1B2838',.32),
  cyberRing:ch.led,
 };
}

export function androidSeamsMarkup(ch,lod){
 if(lod===2)return '';
 const plate=mix(ch.shade,'#94A3B8',.35),seam='#8A96A8';
 return fill('M108 60H148L140 84H116Z',plate,' opacity=".55"')+
  stroke('M78 118L92 126L98 158M178 118L164 126L158 158M98 158H158',seam,1.6,' opacity=".75"')+
  `<circle cx="120" cy="74" r="2.2" fill="${ch.led}"/><circle cx="128" cy="71" r="2.6" fill="${ch.led}"/><circle cx="136" cy="74" r="2.2" fill="${ch.led}"/>`+
  `<rect x="83" y="135" width="7" height="2.4" rx="1.2" fill="${ch.led}" opacity=".9"/>`+
  `<rect x="166" y="135" width="7" height="2.4" rx="1.2" fill="${ch.led}" opacity=".9"/>`;
}

const androidRing=(t,ch)=>{const m=robotMood(t);return m==='surprised'||m==='focused'?'#FFC145':ch.led;};

export function androidEarsMarkup(t,ch,lod,rightOnly,pulseClass){
 const cap=x=>`<rect x="${x-10}" y="114" width="20" height="30" rx="8" fill="#CBD5E1"/><circle cx="${x}" cy="129" r="7" fill="${ch.dark}"/>`;
 return (rightOnly?'':cap(72))+cap(184)+
  `<circle${cls(pulseClass)} cx="185" cy="129" r="4.2" fill="none" stroke="${androidRing(t,ch)}" stroke-width="2.6"/>`;
}

export function androidOverMarkup(t,ch,lod,pulseClass){
 const ring=androidRing(t,ch);
 return `<circle cx="177" cy="108" r="7.6" fill="${ch.dark}"/>`+
  `<circle${cls(pulseClass)} cx="177" cy="108" r="4.6" fill="none" stroke="${ring}" stroke-width="2.6"/>`+
  (lod<2?`<circle cx="177" cy="108" r="10" fill="${ring}" opacity=".18"/>`:'');
}

// ---------- 4. 机甲守卫号 (Gundam + Overwatch Bastion): high-contrast V-fin, asymmetric shoulder cannon ----------
const MECHA_EYES={
 neutral:[[90,108],[118,114],[116,121],[93,119]],
 shy:[[92,113],[117,116],[116,121],[94,121]],
 focused:[[88,105],[119,115],[117,121],[92,118]],
 surprised:[[94,106],[116,109],[116,123],[94,122]],
 excited:[[88,106],[119,113],[117,122],[91,120]],
};

function mechaEyes(mood,led,lod){
 const one=p=>fill(poly(p),led);
 if(mood==='happy')return stroke('M93 121L105 110L117 121M139 121L151 110L163 121',led,4.4);
 if(mood==='wink')return one(MECHA_EYES.neutral)+stroke('M140 118H164',led,4);
 if(mood==='sleepy')return stroke('M95 120H115M141 120H161',led,3.2,' opacity=".75"');
 if(mood==='curious')return one(MECHA_EYES.neutral)+one(mirror([[88,103],[119,111],[117,117],[92,113]]));
 const p=MECHA_EYES[mood]||MECHA_EYES.neutral;
 let s=fill(poly(p)+poly(mirror(p)),led);
 if(mood==='excited'&&lod<2)s+=sparkle(90,105,6,'#FFFFFF')+sparkle(166,105,6,'#FFFFFF');
 if(mood==='focused')s+=stroke('M88 125H168',led,1.6,' opacity=".45"');
 return s;
}

function mechaHead(t,ch,paint,lod,mood,a){
 // Guaranteed high-contrast blazing gold V-fin + dark titanium backing so it NEVER blends into any background!
 const gold='#F5B82E',red='#E5484D',brow=mix(ch.shell,'#FFFFFF',.24),rim=rimFor(ch);
 const guard=[[62,104],[80,98],[88,146],[68,138]];
 // Comm blade antenna on left rear (Titanfall / Patlabor asymmetric flair!)
 let s=stroke('M82 62L74 18',rim,4.2)+`<circle${cls(a.pulse)} cx="74" cy="17" r="3.6" fill="${red}"/>`;
 s+=fill('M72 102L84 66L110 52H146L172 66L184 102L178 140L158 164H98L78 140Z',ch.shell)+
  fill('M84 72L110 58H146L172 72L177 98H79Z',brow)+
  fill(poly(guard)+poly(mirror(guard)),ch.shade);
 if(lod<2)s+=stroke('M70 112L81 110M71 120L83 118M72 128L84 126M186 112L175 110M185 120L173 118M184 128L172 126',rim,2,' opacity=".6"');
 s+=fill('M80 99H176L170 129H86Z',ch.screen);
 if(lod<2)s+=fill('M84 101H172L170 110H86Z',ch.led,' opacity=".14"');
 s+=wrap(a.eyes,128,115,mechaEyes(mood,ch.led,lod));
 s+=fill('M94 132H162L154 160H102Z',ch.shade);
 if(lod<2)s+=stroke('M116 138H140M118 144H138',rim,2.4,' opacity=".7"');
 // High-contrast V-fin with dark mount block + red chin guard + glowing forehead sensor!
 s+=fill('M128 70L68 27L76 19L128 52L180 19L188 27Z',ch.dark)+
  fill('M128 67L72 26L78 21L128 54L178 21L184 26Z',gold)+
  `<rect x="116" y="45" width="24" height="24" rx="5" fill="${ch.dark}"/>`+
  `<path${cls(a.pulse)} d="M128 49L136 58L128 67L120 58Z" fill="${ch.led}"/>`+
  `<rect x="118" y="152" width="20" height="9" rx="2" fill="${red}"/>`;
 return postureWrap(mood,s,.85);
}

// ---------- 5. 猫耳伴侣机: mochi head, floppy twitching ear, slit-pupil glowing capsules ----------
function nekoEyes(mood,led,screen,lod){
 const L=106,R=150,Y=116;
 const cap=(cx,cy,h=22,w=14)=>`<rect x="${cx-w/2}" y="${cy-h/2}" width="${w}" height="${h}" rx="${w/2}" fill="${led}"/>`+
  `<ellipse cx="${cx}" cy="${cy+1}" rx="2.2" ry="${r1(h*.3)}" fill="${screen}"/>`+
  (lod<2?`<circle cx="${cx-3}" cy="${cy-h/2+5}" r="2.4" fill="#FFFFFF"/>`:'');
 const up=cx=>stroke(`M${cx-10} ${Y+4}C${cx-7} ${Y-6} ${cx+7} ${Y-6} ${cx+10} ${Y+4}`,led,4.2);
 const down=cx=>stroke(`M${cx-10} ${Y-2}C${cx-7} ${Y+6} ${cx+7} ${Y+6} ${cx+10} ${Y-2}`,led,4.2);
 const hunt=(cx,rot)=>`<g transform="rotate(${rot} ${cx} ${Y})"><rect x="${cx-8}" y="${Y-11}" width="16" height="22" rx="8" fill="${led}"/>`+
  `<circle cx="${cx}" cy="${Y+2}" r="5" fill="${screen}"/><rect x="${cx-10}" y="${Y-14}" width="20" height="9" fill="${screen}"/></g>`;
 switch(mood){
  case 'curious':return cap(L,Y-1,25,15)+cap(R,Y+2,17,12);
  case 'shy':return cap(L,Y+3,16,13)+cap(R,Y+3,16,13);
  case 'happy':return up(L)+up(R);
  case 'wink':return cap(L,Y)+stroke(`M${R+7} ${Y-7}L${R-5} ${Y}L${R+7} ${Y+7}`,led,4.2);
  case 'sleepy':return down(L)+down(R);
  case 'excited':return sparkle(L,Y,13,led)+sparkle(R,Y,13,led);
  case 'focused':return hunt(L,12)+hunt(R,-12);
  case 'surprised':return `<circle cx="${L}" cy="${Y}" r="10" fill="${led}"/><circle cx="${L}" cy="${Y}" r="2.6" fill="${screen}"/>`+
   `<circle cx="${R}" cy="${Y}" r="10" fill="${led}"/><circle cx="${R}" cy="${Y}" r="2.6" fill="${screen}"/>`;
  default:return cap(L,Y)+cap(R,Y);
 }
}

function nekoMouth(mood,led){
 if(mood==='surprised')return `<ellipse cx="128" cy="136" rx="3.4" ry="4" fill="none" stroke="${led}" stroke-width="2.4"/>`;
 const w=mood==='happy'||mood==='excited'?9:mood==='shy'?5:7;
 return stroke(`M${128-w} 133C${128-w} 137.5 128 137.5 128 133C128 137.5 ${128+w} 137.5 ${128+w} 133`,led,2.6);
}

function nekoHead(t,ch,paint,lod,mood,a){
 const bezel=lum(ch.shell)<.35?mix(ch.shell,'#FFFFFF',.22):ch.shade;
 let s=fill('M70 104L62 46C62 40 68 37 73 41L114 76C100 82 84 92 70 104Z',ch.shell)+
  `<path${cls(a.pulse)} d="M74 90L70 55L101 74Z" fill="${ch.led}" opacity=".82"/>`;
 s+=wrap(a.wig,166,84,`<g transform="rotate(24 168 82)">`+
  fill('M188 104L194 46C194 40 188 37 183 41L150 80C162 86 176 94 188 104Z',ch.shell)+
  `<path${cls(a.pulse)} d="M182 90L186 55L158 78Z" fill="${ch.led}" opacity=".82"/>`+
  fill('M183 41C188 37 194 40 194 46L192 60L181 50Z',bezel)+'</g>');
 s+=fill('M60 122C60 84 90 64 128 64C166 64 196 84 196 122C196 152 168 168 128 168C88 168 60 152 60 122Z',ch.shell)+
  fill('M64 136C72 156 98 168 128 168C158 168 184 156 192 136C182 152 158 162 128 162C98 162 74 152 64 136Z',ch.shade);
 if(lod<2)s+=`<ellipse cx="96" cy="80" rx="18" ry="6" fill="#FFFFFF" opacity=".5" transform="rotate(-14 96 80)"/>`;
 s+=`<rect x="78" y="88" width="100" height="64" rx="30" fill="${bezel}"/>`+
  `<rect x="81" y="91" width="94" height="58" rx="27" fill="${ch.screen}"/>`;
 if(lod<2)s+=stroke('M76 122L60 118M76 130L59 131M180 122L196 118M180 130L197 131',ch.led,2,' opacity=".75"');
 if(lod<2&&(mood==='shy'||mood==='happy'))s+=`<ellipse cx="92" cy="136" rx="6.5" ry="3" fill="${BLUSH}" opacity=".75"/><ellipse cx="164" cy="136" rx="6.5" ry="3" fill="${BLUSH}" opacity=".75"/>`;
 if(lod<2&&mood==='sleepy')s+=stroke('M168 98H176L168 106H176',ch.led,2,' opacity=".8"');
 s+=wrap(a.look,128,118,wrap(a.eyes,128,116,nekoEyes(mood,ch.led,ch.screen,lod))+nekoMouth(mood,ch.led));
 return postureWrap(mood,s,1.1);
}

// ---------- 6. 独眼探索机 (Portal 2 Wheatley): segmented shell, gimbal handles & brushed-metal aperture ----------
const LENS={
 neutral:{u:.24,ua:0,l:.12,ir:15},
 curious:{u:.06,ua:-14,l:.06,ir:16.5,dx:-4,dy:-3},
 shy:{u:.42,ua:14,l:.1,ir:13,dx:-5,dy:5},
 happy:{u:.12,ua:0,l:.46,ir:15,dy:-2},
 wink:{u:.56,ua:-8,l:.36,ir:14},
 sleepy:{u:.58,ua:0,l:.16,ir:13,dy:4,dim:1},
 excited:{u:0,ua:0,l:.08,ir:18,spark:1},
 focused:{u:.38,ua:16,l:.2,ir:12},
 surprised:{u:0,ua:0,l:0,ir:10.5,small:1},
};

function roverLens(mood,ch,lod,a,uid){
 const cx=132,cy=111,R=26,m=LENS[mood]||LENS.neutral;
 const ix=cx+(m.dx||0),iy=cy+(m.dy||0),clip=`fuli-rl-${uid}`;
 const lidCol=lum(ch.shell)<.35?mix(ch.shell,'#FFFFFF',.22):ch.shade;
 const pr=m.small?3.6:r1(m.ir*.42);
 let iris=`<circle cx="${ix}" cy="${iy}" r="${m.ir+7}" fill="${ch.led}" opacity=".24"/>`+
  `<circle cx="${ix}" cy="${iy}" r="${m.ir}" fill="${ch.led}"${m.dim?' opacity=".7"':''}/>`;
 if(lod===0){
  let d='';
  for(let k=0;k<6;k++){const an=k*Math.PI/3+.4,c=Math.cos(an),s=Math.sin(an);d+=`M${r1(ix+c*(pr+1.5))} ${r1(iy+s*(pr+1.5))}L${r1(ix+c*(m.ir-2.5))} ${r1(iy+s*(m.ir-2.5))}`;}
  iris+=stroke(d,mix(ch.led,ch.screen,.42),1.5);
 }
 iris+=`<circle cx="${ix}" cy="${iy}" r="${pr}" fill="${ch.screen}"/>`;
 if(lod<2)iris+=`<circle cx="${r1(ix-pr-2.5)}" cy="${r1(iy-pr-2.5)}" r="3.4" fill="#FFFFFF" opacity=".92"/>`+
  (m.spark?sparkle(ix+8,iy+7,4.2,'#FFFFFF'):'');
 let lids='';
 if(m.u>0){
  const ey=r1(cy-R+2*R*m.u),top=cy-R-14;
  lids+=`<g transform="rotate(${m.ua} ${cx} ${cy})"><rect x="${cx-R-14}" y="${top}" width="${2*R+28}" height="${r1(ey-top)}" fill="${lidCol}"/>`+
   stroke(`M${cx-R-14} ${ey}H${cx+R+14}`,ch.dark,2.6)+'</g>';
 }
 if(m.l>0){
  const ey=cy+R-2*R*m.l;
  lids+=`<ellipse cx="${cx}" cy="${r1(ey+R*1.3)}" rx="${r1(R*1.7)}" ry="${r1(R*1.3)}" fill="${lidCol}"/>`;
 }
 return `<defs><clipPath id="${clip}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs>`+
  `<g clip-path="url(#${clip})"><circle cx="${cx}" cy="${cy}" r="${R}" fill="${ch.screen}"/>`+
  wrap(a.look,cx,cy,wrap(a.eyes,ix,iy,iris))+lids+'</g>';
}

function roverHead(t,ch,paint,lod,mood,a,uid){
 const rail=rimFor(ch),bezel=lum(ch.shell)<.35?'#94A3B8':mix(ch.shade,ch.dark,.35);
 let s=wrap(a.wig,86,70,stroke('M86 70L72 36',rail,3.6)+`<circle${cls(a.pulse)} cx="71" cy="35" r="4.5" fill="${ch.led}"/>`)+
  // Wheatley top & bottom gimbal rail handles!
  stroke('M96 62V46C96 41 100 38 106 38H150C156 38 160 41 160 46V62',rail,5.6)+
  `<circle cx="128" cy="110" r="56" fill="${ch.shell}"/>`+
  fill('M74 124C80 150 102 166 128 166C154 166 176 150 182 124C172 146 152 158 128 158C104 158 84 146 74 124Z',ch.shade);
 // Equatorial Wheatley hemisphere seam + paint badge
 s+=stroke('M72 110H98M166 110H184',rail,2.8,' opacity=".55"')+
  `<rect x="80" y="92" width="12" height="6" rx="3" fill="${paint}"/>`;
 if(lod<2)s+=`<ellipse cx="100" cy="73" rx="18" ry="6.5" fill="#FFFFFF" opacity=".48" transform="rotate(-24 100 73)"/>`;
 s+=`<circle cx="74" cy="110" r="10.5" fill="${bezel}"/><circle cx="74" cy="110" r="4.8" fill="${ch.dark}"/>`+
  `<circle cx="132" cy="111" r="33" fill="${bezel}"/><circle cx="132" cy="111" r="29" fill="${ch.dark}"/>`;
 return postureWrap(mood,s+roverLens(mood,ch,lod,a,uid));
}

// ---------- 7. 双筒侦察机 (WALL-E + Star Wars BD-1): skull-less twin canted binocular barrels! ----------
const BINO={
 // [leftAngle, leftScale, rightAngle, rightScale, shutterTop, shutterBot]
 neutral:[-5,1,5,1,.14,0],
 curious:[-2,1.12,13,.88,0,.12],
 shy:[-14,.96,14,.96,.32,0],
 happy:[-6,1,6,1,0,.48],
 wink:[-4,1.05,8,.94,0,0],
 sleepy:[-9,.98,9,.98,.54,.10],
 excited:[-3,1.08,3,1.08,0,0],
 focused:[11,1,-11,1,.34,.14],
 surprised:[-2,1.06,2,1.06,0,0],
};

function binoBarrel(cx,cy,side,ang,sc,uTop,uBot,mood,ch,bezel,lod,a,uid,closed=false){
 const id=`fuli-bn-${uid}-${side<0?'l':'r'}`;
 const lidCol=lum(ch.shell)<.35?mix(ch.shell,'#FFFFFF',.24):ch.shade;
 const small=mood==='surprised';
 const ir=small?7.5:11.5,pr=small?3.2:5.2;
 // Rounded-trapezoid binocular housing (wider outer lens rim, like WALL-E / BD-1!)
 let inner=
  `<rect x="-30" y="-25" width="60" height="50" rx="20" fill="${ch.shell}"/>`+
  `<rect x="-27" y="10" width="54" height="15" rx="7" fill="${ch.shade}"/>`+
  `<circle cx="${side*2}" cy="0" r="20.5" fill="${bezel}"/>`+
  `<circle cx="${side*2}" cy="0" r="17" fill="${ch.screen}"/>`;

 if(closed){
  inner+=`<circle cx="${side*2}" cy="0" r="17" fill="${lidCol}"/>`+
   stroke(`M${side*2-13} 2C${side*2-6} -5 ${side*2+6} -5 ${side*2+13} 2`,ch.dark,3.2);
 }else{
  let lens=`<circle cx="${side*2}" cy="0" r="${ir+3}" fill="${ch.led}" opacity=".25"/>`+
   `<circle cx="${side*2}" cy="0" r="${ir}" fill="${ch.led}"/>`+
   `<circle cx="${side*2}" cy="0" r="${pr}" fill="${ch.screen}"/>`+
   (lod<2?`<circle cx="${side*2-4.2}" cy="-4.5" r="3.0" fill="#FFFFFF"/>`+
    (mood==='excited'?sparkle(side*2+5,5,3.5,'#FFFFFF'):''):'');
  if(uTop>0){
   const h=r1(36*uTop);
   lens+=`<rect x="${side*2-20}" y="-19" width="40" height="${h}" fill="${lidCol}"/>`+
    stroke(`M${side*2-20} ${r1(-19+h)}H${side*2+20}`,ch.dark,2.2);
  }
  if(uBot>0){
   const h=r1(36*uBot);
   lens+=`<rect x="${side*2-20}" y="${r1(19-h)}" width="40" height="${h+4}" fill="${lidCol}"/>`;
  }
  inner+=`<defs><clipPath id="${id}"><circle cx="${side*2}" cy="0" r="17"/></clipPath></defs>`+
   `<g clip-path="url(#${id})">${wrap(a.look,side*2,0,lens)}</g>`;
 }
 if(lod<2)inner+=`<ellipse cx="-10" cy="-16" rx="10" ry="3" fill="#FFFFFF" opacity=".45"/>`;
 return `<g transform="translate(${cx} ${cy}) rotate(${ang}) scale(${sc})">${inner}</g>`;
}

function binoHead(t,ch,paint,lod,mood,a,uid){
 const [la,ls,ra,rs,ut,ub]=BINO[mood]||BINO.neutral;
 const bezel=lum(ch.shell)<.35?'#94A3B8':ch.dark;
 // BD-1 side holo-sensor ear antenna + central binocular pivot bridge!
 let s=wrap(a.wig,66,96,
  stroke('M68 96L56 54',bezel,4.2)+
  `<rect x="48" y="46" width="16" height="10" rx="4" fill="${paint}" transform="rotate(-14 56 51)"/>`+
  `<circle${cls(a.pulse)} cx="56" cy="44" r="3.6" fill="${ch.led}"/>`
 );
 // Central binocular hinge bar + top rangefinder laser module
 s+=`<rect x="114" y="80" width="28" height="14" rx="5" fill="${paint}"/>`+
  `<circle${cls(a.pulse)} cx="128" cy="87" r="3.6" fill="${ch.led}"/>`+
  `<rect x="112" y="98" width="32" height="28" rx="8" fill="${bezel}"/>`+
  fill('M118 126H138L142 156H114Z',ch.dark);
 const eyes=binoBarrel(95,112,-1,la,ls,ut,ub,mood,ch,bezel,lod,a,uid,false)+
  binoBarrel(161,112,1,ra,rs,ut,ub,mood,ch,bezel,lod,a,uid,mood==='wink');
 s+=wrap(a.eyes,128,112,eyes);
 if(mood==='shy'&&lod<2){
  s+=`<ellipse cx="86" cy="142" rx="7" ry="3" fill="${BLUSH}" opacity=".75"/><ellipse cx="170" cy="142" rx="7" ry="3" fill="${BLUSH}" opacity=".75"/>`;
 }
 return postureWrap(mood,s,1.15);
}

// ---------- Shared entry points ----------
export function robotNeckMarkup(ch,form=3,pulseClass=''){
 const rim=rimFor(ch);
 if(form===1)return `<ellipse${cls(pulseClass)} cx="128" cy="176" rx="22" ry="4.5" fill="${ch.led}" opacity=".45"/>`;
 if(form===2)return fill('M114 160H142L150 186H106Z',ch.dark)+fill('M110 176H146V180H110Z',ch.shade,' opacity=".45"');
 if(form===4)return fill('M106 158H150V196H106Z',ch.dark)+fill('M106 168H150V173H106ZM106 180H150V185H106Z',ch.shade,' opacity=".5"');
 if(form===5)return fill('M116 162H140V200H116Z',ch.dark)+fill('M116 176H140V181H116Z',ch.shade,' opacity=".45"');
 if(form===6)return stroke('M128 164V180',rim,9)+`<circle cx="128" cy="184" r="7.5" fill="${ch.shade}"/><circle cx="128" cy="184" r="3" fill="${ch.dark}"/>`+stroke('M128 190V202',rim,7);
 if(form===7){
  // Twin exposed WALL-E hydraulic neck pistons + central ball-joint!
  return stroke('M116 152L110 194M140 152L146 194',ch.shade,5.5)+
   stroke('M128 148V194',rim,8)+
   `<circle cx="128" cy="170" r="6.5" fill="${ch.shade}"/><circle cx="128" cy="170" r="2.8" fill="${ch.dark}"/>`;
 }
 // Form 3 Android carbon-fiber synthetic neck with twin silver tendon struts
 return fill('M112 164H144V198H112Z','#222B38')+
  stroke('M118 166L122 196M138 166L134 196','#94A3B8',2.4,' opacity=".75"');
}

export function robotBodyBadgeMarkup(form,ch,lod,pulseClass){
 return fill('M148 210H164L156 224Z',ch.dark)+
  `<path${cls(pulseClass)} d="M152 212.5H160L156 219.5Z" fill="${ch.led}"/>`;
}

export function robotBodyMarkup(form,ch,paint,lod,pulseClass){
 const pc=cls(pulseClass),rim=rimFor(ch);
 if(form===1){
  // EVE / Astro aerodynamic pod torso + detached floating wing-arms + Astro cape clasp!
  return fill('M64 202C50 216 48 244 56 266H72C68 242 70 220 79 208C75 201 69 199 64 202ZM192 202C206 216 208 244 200 266H184C188 242 186 220 177 208C181 201 187 199 192 202Z',mix(ch.shell,ch.shade,.5))+
   fill('M83 266C78 222 98 186 128 186C158 186 178 222 173 266Z',ch.shell)+
   fill('M98 188C114 202 142 202 158 188L152 206C138 214 118 214 104 206Z',paint)+
   fill('M150 192C166 204 176 232 173 266H158C162 234 158 210 150 192Z',ch.shade)+
   `<circle cx="128" cy="204" r="6" fill="${ch.dark}"/><circle${pc} cx="128" cy="204" r="3.4" fill="${ch.led}"/>`+
   (lod<2?`<rect x="112" y="226" width="32" height="5" rx="2.5" fill="${ch.shade}"/>`:'');
 }
 if(form===2){
  // BMO / GameBoy console torso: floppy slot + yellow D-pad + candy A/B buttons!
  const sideCol=lum(ch.shell)<.35?mix(ch.shell,'#FFFFFF',.14):ch.shade;
  return (lod<2?stroke('M66 146C54 158 76 166 64 178C54 190 70 198 80 200',rim,2.8):'')+
   fill('M168 188L188 198Q192 200 192 205V268H168Z',sideCol)+
   `<rect x="72" y="184" width="100" height="84" rx="14" fill="${ch.shell}"/>`+
   `<rect x="86" y="196" width="54" height="10" rx="3" fill="${ch.dark}"/>`+
   `<rect x="90" y="199" width="32" height="4" rx="1.5" fill="${paint}"/>`+
   `<circle${pc} cx="152" cy="201" r="3.5" fill="${ch.led}"/>`+
   // BMO yellow cross D-pad + magenta/cyan candy buttons!
   fill('M95 218H103V226H111V234H103V242H95V234H87V226H95Z','#F4C44E')+
   `<circle cx="136" cy="234" r="6" fill="#FF6B8B"/><circle cx="151" cy="224" r="6" fill="#38BDF8"/>`;
 }
 if(form===4){
  // Asymmetric Bastion / Gundam combat torso: left shield pauldron + right shoulder mini-turret pod!
  const plate=mix(ch.shell,'#FFFFFF',.22);
  const leftPad=[[38,266],[42,216],[52,198],[82,192],[96,208],[90,266]];
  const stripe=[[44,224],[88,214],[89,222],[44,232]];
  return fill('M100 186H156L162 202H94Z',ch.dark)+
   fill('M80 266L86 212L106 194H150L170 212L176 266Z',ch.shell)+
   fill('M100 204H156L164 224L150 238H106L92 224Z',plate)+
   fill('M128 212L139 218V231L128 237L117 231V218Z',ch.dark)+
   `<path${pc} d="M128 217L134 220.5V228.5L128 232L122 228.5V220.5Z" fill="${ch.led}"/>`+
   fill(poly(leftPad),ch.shade)+
   fill(poly(stripe),paint)+
   // Right shoulder: compact rounded Bastion sensor/turret pod!
   fill('M164 206L198 202L210 226L206 266H166Z',ch.shade)+
   `<rect x="174" y="182" width="28" height="22" rx="7" fill="${ch.dark}"/>`+
   `<circle cx="188" cy="193" r="6.5" fill="${ch.screen}"/><circle${pc} cx="188" cy="193" r="3.6" fill="${ch.led}"/>`;
 }
 if(form===5){
  const pawCol=mix(ch.shell,'#FFFFFF',.35),bean='#F4A7B9';
  const paw=x=>`<ellipse cx="${x}" cy="236" rx="13" ry="11" fill="${pawCol}"/>`+
   (lod<2?`<ellipse cx="${x}" cy="239" rx="5" ry="4" fill="${bean}"/><circle cx="${x-6}" cy="231" r="2.2" fill="${bean}"/><circle cx="${x}" cy="229" r="2.2" fill="${bean}"/><circle cx="${x+6}" cy="231" r="2.2" fill="${bean}"/>`:'');
  return stroke('M160 248C192 248 210 226 200 204C196 196 188 194 184 200',ch.shade,9)+
   `<circle${pc} cx="184" cy="201" r="5" fill="${ch.led}"/>`+
   fill('M83 266C80 222 100 192 128 192C156 192 176 222 173 266Z',ch.shell)+
   fill('M150 198C166 210 174 234 173 266H160C162 236 158 214 150 198Z',ch.shade,' opacity=".8"')+
   fill('M98 196C116 207 140 207 158 196L161 205C142 216 114 216 95 205Z',paint)+
   '<circle cx="128" cy="215" r="6.5" fill="#F2C65A"/>'+
   (lod<2?stroke('M128 217V221',ch.dark,1.6)+'<circle cx="126" cy="213" r="1.6" fill="#FFF6D6"/>':'')+
   paw(104)+paw(152);
 }
 if(form===6){
  return fill('M84 266L88 210C88 202 94 198 102 198H154C162 198 168 202 168 210L172 266Z',ch.shell)+
   fill('M150 198H154C162 198 168 202 168 210L172 266H152Z',ch.shade)+
   `<rect x="100" y="206" width="24" height="12" rx="3" fill="${ch.screen}"/>`+
   `<rect${pc} x="103" y="210" width="10" height="4" rx="1.5" fill="${ch.led}"/>`+
   `<circle cx="138" cy="212" r="6" fill="${rim}"/>`+
   `<rect x="92" y="226" width="58" height="10" rx="2" fill="${paint}"/>`+
   (lod<2?stroke('M100 236L106 226M112 236L118 226M124 236L130 226M136 236L142 226',ch.dark,2.4,' opacity=".4"'):'')+
   stroke('M90 222L68 212L60 190',rim,6)+
   `<circle cx="68" cy="212" r="5" fill="${ch.shade}"/>`+
   stroke('M60 190L52 180M60 190L67 178',rim,4);
 }
 // Form 7 · 双筒侦察机 (WALL-E + BD-1): industrial box chassis + tread shoulders + solar charge meter!
 const warn='#E8AE3C';
 return fill('M54 266L58 208C58 202 63 198 70 198H80V266ZM202 266L198 208C198 202 193 198 186 198H176V266Z',rim)+
  (lod<2?stroke('M58 214H76M57 226H76M56 238H76M180 214H198M180 226H199M180 238H200',ch.shade,2.4,' opacity=".5"'):'')+
  `<rect x="76" y="190" width="104" height="78" rx="10" fill="${warn}"/>`+
  `<rect x="82" y="196" width="92" height="32" rx="6" fill="${ch.shell}"/>`+
  `<rect x="90" y="203" width="34" height="18" rx="4" fill="${ch.screen}"/>`+
  // WALL-E solar charge bars!
  `<rect${pc} x="94" y="207" width="6" height="10" rx="1" fill="${ch.led}"/>`+
  `<rect x="103" y="207" width="6" height="10" rx="1" fill="${ch.led}" opacity=".8"/>`+
  `<rect x="112" y="207" width="6" height="10" rx="1" fill="${ch.led}" opacity=".45"/>`+
  `<rect x="132" y="204" width="34" height="16" rx="4" fill="${paint}"/>`+
  `<circle cx="141" cy="212" r="3.5" fill="#E5484D"/>`+
  (lod<2?stroke('M86 240H170',ch.dark,2.6,' opacity=".45"'):'');
}

export function robotHeadMarkup(t,ch,paint,lod,a,uid){
 const mood=robotMood(t);
 if(t.form===1)return serviceHead(t,ch,paint,lod,mood,a);
 if(t.form===2)return crtHead(t,ch,paint,lod,mood,a);
 if(t.form===4)return mechaHead(t,ch,paint,lod,mood,a);
 if(t.form===5)return nekoHead(t,ch,paint,lod,mood,a);
 if(t.form===6)return roverHead(t,ch,paint,lod,mood,a,uid);
 return binoHead(t,ch,paint,lod,mood,a,uid);
}

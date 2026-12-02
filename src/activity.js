// Runtime Agent Activities (`activity` config): live state overlay for humans and robots alike.
// Pure 2+4-A outlineless flat-chibi design: natural unbroken bust anatomy + expressive posture/face + crisp scene props.
// Motion timing is deterministically varied per seed so a wall of avatars never breathes or blinks in lockstep.
import {seededRng,mix,fill,stroke} from './util.js';
import {gestureStyle} from './gestures.js';

export const ACTIVITIES=[
 {id:'idle',name:'日常待机',short:'待机'},
 {id:'working',name:'专注工作',short:'工作'},
 {id:'thinking',name:'深度思考',short:'思考'},
 {id:'idea',name:'灵光一闪',short:'灵感'},
 {id:'celebrate',name:'庆祝完成',short:'庆祝'},
 {id:'help',name:'需要协助',short:'求助'},
 {id:'resting',name:'小憩充电',short:'小憩'},
];
const IDS=ACTIVITIES.map(a=>a.id);
export const resolveActivity=a=>IDS.includes(a)?a:'idle';

// How an avatar rests: humans sleep or enjoy a warm coffee (seed picks unless `rest` is given); robots & androids charge.
export const REST_STYLES=[{id:'sleep',name:'睡眠小憩'},{id:'coffee',name:'咖啡时光'},{id:'charge',name:'磁吸快充'}];
export function restStyleFor(seed,form,rest){
 if(form>0)return 'charge';
 if(rest==='sleep'||rest==='coffee')return rest;
 return seededRng('fuli-rest:',String(seed))()<.5?'sleep':'coffee';
}

// eyes / mouth / pose indices from face.js; robots read the same traits as moods.
export const ACTIVITY_FACE={
 working:{eyes:7,mouth:1},
 thinking:{eyes:1,mouth:5,pose:2},
 idea:{eyes:6,mouth:4},
 celebrate:{eyes:3,mouth:3},
 help:{eyes:2,mouth:2,pose:1},
 resting:{eyes:5,mouth:0,pose:1},
 coffee:{eyes:5,mouth:2,pose:0},
};

// Activities with a badge/cloud in the top-right corner (shifts the floating cyber drone to the left so they never collide).
export const activityUsesCorner=(a,rest)=>a==='thinking'||a==='idea'||a==='help'||a==='celebrate'||(a==='resting'&&rest!=='coffee');

const r2=n=>Math.round(n*100)/100;

export function motionProfile(seed){
 const r=seededRng('fuli-motion:',String(seed));
 const k=(a,b)=>r2(a+(b-a)*r());
 const m={
  float:k(3.0,4.8),floatAmp:k(2.4,4.2),
  sway:k(3.8,6.6),swayDeg:k(.6,1.6),
  blink:k(3.2,6.6),blinkAt:Math.round(k(56,82)),double:r()<.35,
  pulse:k(1.6,2.9),hover:k(2.1,3.4),look:k(5.4,8.8),wig:k(3.4,5.8),
 };
 for(const key of ['float','sway','blink','pulse','hover','look','wig'])m[key+'Delay']=r2(-r()*m[key]);
 return m;
}

// Per-activity body (float) and head keyframes; idle keeps the classic gentle breathing sway.
function bodyMotion(act,m){
 if(act==='working')return {
  float:['0%,100%{transform:translateY(0)}50%{transform:translateY(-1.2px)}',r2(m.float*.65)],
  head:['0%,100%{transform:translateY(0) rotate(0)}32%{transform:translateY(1.5px) rotate(-.7deg)}66%{transform:translateY(.5px) rotate(.6deg)}',r2(1.35+m.swayDeg*.25)],
 };
 if(act==='thinking')return {
  float:[`0%,100%{transform:translateY(0)}50%{transform:translateY(-${r2(m.floatAmp*.5)}px)}`,r2(m.float*1.3)],
  head:['0%,100%{transform:rotate(0)}42%,64%{transform:rotate(2.3deg)}',r2(m.sway*1.15)],
 };
 if(act==='idea')return {
  float:['0%,58%,100%{transform:translateY(0)}68%{transform:translateY(-3.8px)}80%{transform:translateY(0)}',r2(2.5+m.swayDeg*.35)],
  head:['0%,58%,100%{transform:translateY(0) rotate(0)}68%{transform:translateY(-3.6px) rotate(-1.2deg)}78%{transform:translateY(0) rotate(.5deg)}86%{transform:translateY(-1.2px) rotate(0)}',r2(2.5+m.swayDeg*.35)],
 };
 if(act==='celebrate')return {
  float:['0%,100%{transform:translateY(0) rotate(-1.2deg)}50%{transform:translateY(-3.6px) rotate(1.2deg)}',r2(1.6+m.swayDeg*.2)],
  head:['0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}',r2(1.6+m.swayDeg*.2)],
 };
 if(act==='help')return {
  float:[`0%,100%{transform:translateY(0)}50%{transform:translateY(-${r2(m.floatAmp*.55)}px)}`,m.float],
  head:['0%,100%{transform:rotate(0)}45%,65%{transform:rotate(-2.4deg)}',r2(3.0+m.swayDeg*.4)],
 };
 if(act==='resting')return {
  float:['0%,100%{transform:translateY(0)}50%{transform:translateY(-1.5px)}',r2(m.float*1.7)],
  head:['0%,100%{transform:rotate(0) translateY(0)}50%{transform:rotate(-2.2deg) translateY(1.6px)}',r2(m.sway*1.45)],
 };
 return {
  float:[`0%,100%{transform:translateY(0)}50%{transform:translateY(-${m.floatAmp}px)}`,m.float],
  head:[`0%,100%{transform:rotate(-${m.swayDeg}deg)}50%{transform:rotate(${m.swayDeg}deg)}`,m.sway],
 };
}

const PROP_KEYS={
 working:[
  ['0%{transform:translateY(5px);opacity:0}22%{opacity:.96}82%{opacity:.92}100%{transform:translateY(-16px);opacity:0}',2.6],
  ['0%,100%{opacity:.16}50%{opacity:.28}',1.8],
 ],
 thinking:[
  ['0%,100%{opacity:.26;transform:scale(.88)}40%{opacity:1;transform:scale(1.08)}',1.5],
  ['0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}',3.1],
 ],
 idea:[
  ['0%,100%{transform:scale(1)}12%{transform:scale(1.13)}24%{transform:scale(.97)}36%{transform:scale(1)}',2.7],
  ['0%,100%{opacity:.95}50%{opacity:.32}',1.5],
  ['0%,100%{transform:scale(.55) rotate(0);opacity:.35}50%{transform:scale(1.12) rotate(45deg);opacity:1}',2.0],
 ],
 celebrate:[
  ['0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-3.5px) scale(1.04)}',1.9],
  ['0%,100%{transform:scale(1)}20%{transform:scale(1.12)}40%{transform:scale(1)}',2.2],
  ['0%,100%{transform:scale(.6);opacity:.35}50%{transform:scale(1.15);opacity:1}',1.7],
 ],
 help:[
  ['0%,52%,100%{transform:rotate(0) translateY(0)}60%{transform:rotate(-6deg) translateY(-2px)}68%{transform:rotate(5deg) translateY(-2px)}76%{transform:rotate(-3deg)}84%{transform:rotate(0)}',2.4],
  ['0%{transform:translateY(-2px);opacity:0}22%{opacity:.95}78%{transform:translateY(5px);opacity:.9}100%{transform:translateY(7px);opacity:0}',2.3],
 ],
 'resting-sleep':[
  ['0%{transform:translate(0,4px) scale(.75);opacity:0}28%{opacity:.95}100%{transform:translate(6px,-11px) scale(1.05);opacity:0}',3.4],
  ['0%,100%{transform:scale(.55)}50%{transform:scale(1.08)}',3.4],
 ],
 'resting-coffee':[
  ['0%{transform:translateY(4px);opacity:0}30%{opacity:.85}100%{transform:translateY(-13px);opacity:0}',2.7],
 ],
 'resting-charge':[
  ['0%,14%{opacity:.22}34%,86%{opacity:1}100%{opacity:.22}',2.3],
  ['0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.28);opacity:.45}',1.4],
 ],
};

// Body counterweight and head accents follow the same beat as the hands.
const GESTURE_BODY={
 help:[
  '0%,100%{transform:rotate(0)}34%,69%{transform:rotate(1.1deg)}',
  '0%,100%{transform:rotate(0)}38%,64%{transform:rotate(1.8deg)}',
 ],
 idea:[
  '0%,21%,100%{transform:translateY(0)}31%{transform:translateY(1.4px)}46%{transform:translateY(-1.8px)}60%,74%{transform:translateY(-.8px)}',
  '0%,21%,100%{transform:rotate(0)}32%{transform:rotate(.9deg)}48%,72%{transform:rotate(-1.5deg)}',
 ],
 celebrate:[
  '0%,100%{transform:translateY(0) rotate(0)}17%{transform:translateY(2.2px) rotate(1deg)}39%{transform:translateY(-2.5px) rotate(-1.5deg)}60%{transform:translateY(-1px) rotate(-.8deg)}85%{transform:translateY(.4px) rotate(0)}',
  '0%,100%{transform:rotate(0)}21%{transform:rotate(1.4deg)}43%{transform:rotate(-1.8deg)}67%{transform:rotate(-.6deg)}',
 ],
 thinking:[
  '0%,100%{transform:translateY(0)}57%,74%{transform:translateY(-1.1px)}',
  '0%,29%,100%{transform:translate(.4px,.6px) rotate(1.3deg)}57%,75%{transform:translate(1.2px,1.8px) rotate(3deg)}',
 ],
 working:[
  '0%,100%{transform:translateY(0)}45%{transform:translateY(-.55px)}',
  '0%,100%{transform:rotate(0)}39%{transform:rotate(.6deg)}74%{transform:rotate(-.35deg)}',
 ],
 coffee:[
  '0%,22%,100%{transform:rotate(0)}47%,68%{transform:rotate(.8deg)}92%{transform:rotate(0)}',
  '0%,22%,100%{transform:translate(0,0) rotate(0)}47%,65%{transform:translate(2px,2.7px) rotate(2.1deg)}73%{transform:translate(2px,2.5px) rotate(1.5deg)}92%{transform:translate(0,0) rotate(0)}',
 ],
};

// Builds the scoped <style> block. `robot` adds look-around and ear / antenna twitches.
export function animationStyle(uid,robot,m,act,rest='',gesture){
 const kf=(n,body)=>`@keyframes fa-${n}-${uid}{${body}}`;
 const run=(n,dur,delay)=>`animation:fa-${n}-${uid} ${dur}s ease-in-out ${delay}s infinite`;
 const duration=gesture?r2(gesture.seconds*(.92+.05*(m.float-3))):0;
 const coordinated=gesture&&GESTURE_BODY[act==='resting'?rest:act];
 const bm=coordinated?{float:[coordinated[0],duration],head:[coordinated[1],duration]}:bodyMotion(act,m);
 const a=m.blinkAt;
 const blink=act==='resting'&&rest!=='coffee'?'0%,100%{transform:scaleY(1)}':
  `0%,${a}%,${a+6}%,${m.double?`${a+9}%,${a+15}%,`:''}100%{transform:scaleY(1)}${a+3}%{transform:scaleY(.08)}`+(m.double?`${a+12}%{transform:scaleY(.08)}`:'');
 const classes=['float','head','eyes','pulse','hover'];
 let s=kf('f',bm.float[0])+kf('h',bm.head[0])+kf('b',blink)+
  kf('p','0%,100%{opacity:1}50%{opacity:.38}')+kf('v','0%,100%{transform:translateY(0)}50%{transform:translateY(-4.4px)}')+
  `.fa-${uid}-float{transform-origin:128px 256px;${run('f',bm.float[1],m.floatDelay)}}`+
  `.fa-${uid}-head{transform-origin:128px 172px;${run('h',bm.head[1],gesture?m.floatDelay:m.swayDelay)}}`+
  `.fa-${uid}-eyes{transform-origin:128px 120px;${run('b',m.blink,m.blinkDelay)}}`+
  `.fa-${uid}-pulse{${run('p',m.pulse,m.pulseDelay)}}`+
  `.fa-${uid}-hover{${run('v',m.hover,m.hoverDelay)}}`;
 if(robot){
  s+=kf('l','0%,38%,100%{transform:translateX(0)}46%,60%{transform:translateX(-3px)}68%,84%{transform:translateX(3px)}')+
   kf('w','0%,78%,100%{transform:rotate(0)}84%{transform:rotate(-9deg)}90%{transform:rotate(6deg)}95%{transform:rotate(-2deg)}')+
   `.fa-${uid}-look{${run('l',m.look,m.lookDelay)}}.fa-${uid}-wig{${run('w',m.wig,m.wigDelay)}}`;
  classes.push('look','wig');
 }
 if(gesture){
  s+=gestureStyle(gesture,uid,duration,m.floatDelay);
  classes.push('joint');
  if(rest==='coffee'){
   s+=kf('steam','0%,23%,94%,100%{opacity:.65}42%,75%{opacity:0}')+`.fa-${uid}-steam{${run('steam',duration,m.floatDelay)}}`;
   s+=kf('sip-gaze','0%,38%,78%,100%{transform:translateY(0) scaleY(1)}44%,72%{transform:translateY(2px) scaleY(.1)}')+
    `.fa-${uid}-sip-gaze{transform-origin:128px 123px;${run('sip-gaze',duration,m.floatDelay)}}`;
   // Swap to the closed lid only once the open eye has narrowed to a line.
   const swap=(name,open,shut)=>kf(name,`0%,72%,100%{opacity:${open}}44%{opacity:${shut}}`)+
    `.fa-${uid}-${name}{animation:fa-${name}-${uid} ${duration}s steps(1,end) ${m.floatDelay}s infinite}`;
   s+=swap('sip-open',1,0)+swap('sip-closed',0,1);
   classes.push('steam','sip-gaze','sip-open','sip-closed');
  }
  if(act==='celebrate'){
   s+=kf('paper','0%,24%{opacity:0;transform:translateY(-8px) rotate(0)}39%{opacity:1}70%{opacity:1}92%,100%{opacity:0;transform:translate(var(--drift),18px) rotate(var(--turn))}')+
    `.fa-${uid}-paper{transform-box:fill-box;transform-origin:center;animation:fa-paper-${uid} ${duration}s linear calc(${m.floatDelay}s + var(--lag)) infinite}`;
   classes.push('paper');
  }
 }
 (PROP_KEYS[act==='resting'?'resting-'+rest:act]||[]).forEach(([body,dur],i)=>{
  const n='a'+(i+1);
  if(gesture&&act==='celebrate'&&i===0)return;
  const accent=gesture&&i===0&&act==='idea'?'0%,31%,100%{transform:scale(1)}46%{transform:scale(1.13)}57%{transform:scale(.98)}68%{transform:scale(1)}':'';
  s+=kf(n,accent||body)+`.fa-${uid}-${n}{transform-box:fill-box;transform-origin:center;${run(n,accent?duration:dur,accent?m.floatDelay:0)}}`;
  classes.push(n);
 });
 return `<style>${s}@media(prefers-reduced-motion:reduce){${classes.map(c=>`.fa-${uid}-${c}`).join(',')}{animation:none}}</style>`;
}

// Foreground props sit in front of the hands, including the near side of the laptop.
const SHADOW='#2C364C';
const CONFETTI=['#FF8FA3','#FFC857','#5EC4E8','#6FD6A6','#B59BF5'];

const zPath=(cx,cy,s)=>`M${cx-s} ${cy-s}H${cx+s}L${cx-s} ${cy+s}H${cx+s}`;
const star4=(x,y,r,col)=>fill(`M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z`,col);

// Returns {head, front}: `head` moves with head tilt/sway, `front` renders crisp foreground scene props.
export function activityMarkup(act,{uid,lod,animated,cyber,neon,neon2,rest,human}){
 const out={head:'',behindHands:'',front:''};
 if(act==='idle')return out;
 const c=n=>animated?` class="fa-${uid}-a${n}"`:'';
 const d=(n,delay)=>animated?` class="fa-${uid}-a${n}" style="animation-delay:${delay}s"`:'';
 const o=(n,origin)=>animated?` class="fa-${uid}-a${n}" style="transform-origin:${origin}"`:'';
 const detail=lod<2;
 const cardFill=cyber?'#1C2538':'#FFFFFF';
 const cardInk=cyber?neon:'#3B485E';
 const accent2=cyber?(neon2||neon):'#2F9E77';

 if(act==='working'){
  // Sleek unibody desk laptop + soft upward screen illumination + floating code/terminal pills!
  const lid=cyber?'#1F283B':'#444F62',rim=cyber?mix(neon,'#2D3A52',.55):'#627086',logo=cyber?neon:'#8CE0B8';
  const glowCol=cyber?neon:'#9BE7CC';
  const x=human?88:76,top=human?228:206;
  const glowId=`fa-light-${uid}`;
  out.behindHands=`<defs><linearGradient id="${glowId}" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="${glowCol}" stop-opacity="0"/><stop offset="1" stop-color="${glowCol}"/></linearGradient></defs>`+
   `<path${c(2)} d="M${x+5} ${top}L64 166H192L${251-x} ${top}Z" fill="url(#${glowId})" opacity=".18"/>`;
  if(human){
   out.behindHands+=fill('M82 224Q83 222 86 222H170Q173 222 174 224L182 239H74Z',rim)+
    (detail?stroke('M86 226H94M99 226H106M150 226H157M162 226H170M82 231H90M166 231H174',lid,2.2):'');
  }
  let s=`<rect x="${x}" y="${top}" width="${256-2*x}" height="62" rx="8" fill="${lid}"/>`+
   `<rect x="${x+2}" y="${top+1.5}" width="${252-2*x}" height="3" rx="1.5" fill="${rim}"/>`+
   `<circle cx="128" cy="${human?246:230}" r="7" fill="${logo}" opacity=".22"/>`+
   `<circle cx="128" cy="${human?246:230}" r="4.5" fill="${logo}"/>`;
  if(detail){
   // Left floating code chip `</>` + right floating terminal chip `>_`
   const chipL=`<rect x="34" y="182" width="32" height="21" rx="7" fill="${SHADOW}" opacity=".12" transform="translate(0 2)"/>`+
    `<rect x="34" y="182" width="32" height="21" rx="7" fill="${cardFill}"/>`+
    stroke('M45.5 189.5L42 192.5L45.5 195.5M54.5 189.5L58 192.5L54.5 195.5M51.2 188.5L48.8 196.5',cardInk,1.9);
   const chipR=`<rect x="190" y="174" width="32" height="21" rx="7" fill="${SHADOW}" opacity=".12" transform="translate(0 2)"/>`+
    `<rect x="190" y="174" width="32" height="21" rx="7" fill="${cardFill}"/>`+
    stroke('M198.5 181.5L202.5 184.5L198.5 187.5M205.5 187.5H212.5',accent2,2.0);
   s+=`<g${d(1,0)}>${chipL}</g><g${d(1,-1.3)}>${chipR}</g>`;
  }
  out.front=s;
  return out;
 }

 if(act==='thinking'){
  // Thought cloud with trailing puffs and sequential ellipsis.
  const cloudD='M181 55C170 55 168 42 177 37C176 24 190 18 200 25C208 16 225 20 225 33C234 36 233 52 222 53C217 60 191 60 181 55Z';
  const puff=(x,y,r)=>
   `<circle cx="${x}" cy="${y+2}" r="${r}" fill="${SHADOW}" opacity=".12"/>`+
   `<circle cx="${x}" cy="${y}" r="${r}" fill="${cardFill}"/>`;
  out.front=`<g${c(2)}>`+
   fill(cloudD,SHADOW,' opacity=".14" transform="translate(1.5 2.5)"')+
   fill(cloudD,cardFill)+
   (cyber?stroke(cloudD,neon,1.5,' opacity=".55"'):'')+
   [192,202.5,213].map((x,i)=>`<circle${d(1,r2(-1.5+i*.28))} cx="${x}" cy="40" r="3.2" fill="${cardInk}"/>`).join('')+
   '</g>'+
   `<g${d(2,-.35)}>${puff(172,66,5.2)}</g>`+
   (detail?`<g${d(2,-.7)}>${puff(162,76,3.4)}</g>`:'');
  return out;
 }

 if(act==='idea'){
  // Warm glowing 2+4-A filament lightbulb + golden rays + crisp 4-point sparkles!
  const cx=203,cy=46;
  const glowCol=cyber?neon2||'#FFE066':'#FFE066';
  out.front=`<g${c(2)}><circle cx="${cx}" cy="${cy}" r="22" fill="${glowCol}" opacity=".32"/>`+
   (detail?stroke(`M${cx} 21V15M${cx+16} 30L${cx+21} 25M${cx-16} 30L${cx-21} 25M${cx+21} ${cy}H${cx+27}`,'#FFC93C',3.0):'')+
   '</g>'+
   `<g${c(1)}>`+
   fill(`M${cx-13.5} ${cy}A13.5 13.5 0 1 1 ${cx+13.5} ${cy}C${cx+13.5} ${cy+6.5} ${cx+8.5} ${cy+9.5} ${cx+7.2} ${cy+15.5}H${cx-7.2}C${cx-8.5} ${cy+9.5} ${cx-13.5} ${cy+6.5} ${cx-13.5} ${cy}Z`,'#FFD84D')+
   (detail?stroke(`M${cx-5} ${cy+4}L${cx-2.5} ${cy-1.5}L${cx} ${cy+3.5}L${cx+2.5} ${cy-1.5}L${cx+5} ${cy+4}`,'#D97706',1.7)+
    stroke(`M${cx-7.5} ${cy-5.5}C${cx-5.5} ${cy-9} ${cx-2} ${cy-10.5} ${cx+.5} ${cy-10.5}`,'#FFFFFF',2.3,' opacity=".88"'):'')+
   `<rect x="${cx-7}" y="${cy+15.5}" width="14" height="4.5" rx="2" fill="#B8C2CE"/>`+
   `<rect x="${cx-5.8}" y="${cy+20}" width="11.6" height="3.8" rx="1.8" fill="#8C98A8"/>`+
   `<rect x="${cx-3.4}" y="${cy+23.8}" width="6.8" height="2.8" rx="1.4" fill="#687486"/>`+
   '</g>'+
   (detail?`<g${c(3)}>${star4(170,38,7.5,'#FFF3B0')}</g><g${d(3,-.9)}>${star4(52,66,6.5,'#FFD84D')}</g>`:'');
  return out;
 }

 if(act==='celebrate'){
  // Festive 2+4-A confetti ribbons, curling streamers, stars & top-right completion badge!
  const bit=(x,y,k,ci,rot=0)=>{
   const col=CONFETTI[ci];
   if(k==='c')return `<circle cx="${x}" cy="${y}" r="3.2" fill="${col}"/>`;
   if(k==='w')return stroke(`M${x-5.5} ${y}C${x-2.5} ${y-4.5} ${x+2.5} ${y+4.5} ${x+5.5} ${y}`,col,3.0);
   return `<rect x="${x-5}" y="${y-2.2}" width="10" height="4.4" rx="2.2" fill="${col}" transform="rotate(${rot} ${x} ${y})"/>`;
  };
  const leftBits=[[38,44,'w',0],[58,26,'r',1,-28],[32,74,'r',2,34],[54,60,'c',3],[42,98,'w',4]];
  const rightBits=[[174,26,'r',3,26],[222,74,'w',1],[214,98,'r',0,-32],[182,66,'c',2]];
  const badgeCol=cyber?neon:'#34B27B';
  const badge=`<g${c(2)}>`+
   `<circle cx="204" cy="44" r="15.5" fill="${SHADOW}" opacity=".14" transform="translate(1 2)"/>`+
   `<circle cx="204" cy="44" r="15.5" fill="${badgeCol}"/>`+
   stroke('M197.5 44.5L202 49L211 39.5',cyber?'#0F172A':'#FFFFFF',3.2)+
   '</g>';
  const pieces=[...leftBits,...rightBits].filter((_,i)=>detail||i%2===0);
  out.front=`<g${human?'':c(1)}>`+pieces.map(([x,y,k,ci,rot],i)=>{
   const piece=bit(x,y,k,ci,rot);
   if(!human||!animated)return piece;
   const dir=x<128?-1:1;
   return `<g class="fa-${uid}-paper" style="--drift:${dir*(3+i%4)}px;--turn:${dir*(24+i*5)}deg;--lag:${r2(i%3*.09)}s">${piece}</g>`;
  }).join('')+
   '</g>'+badge+
   (detail?`<g${c(3)}>${star4(70,42,6,'#FFD166')}</g><g${d(3,-.8)}>${star4(226,52,5.5,'#FFE066')}</g>`:'');
  return out;
 }

 if(act==='help'){
  // Crisp coral-orange callout speech bubble (`?`) at top-right + sky-blue earnest sweat-drop on left temple!
  const bubbleCol='#FF7849';
  out.front=`<g${c(1)}>`+
   `<rect x="181" y="29" width="44" height="36" rx="15" fill="${SHADOW}" opacity=".14" transform="translate(1.5 2.5)"/>`+
   `<rect x="181" y="29" width="44" height="36" rx="15" fill="${bubbleCol}"/>`+
   fill('M191 61L181 74L202 63Z',bubbleCol)+
   stroke('M197.5 41C197.5 35.5 209.5 35.5 209.5 41.2C209.5 45.5 203.2 45.5 203.2 50.5','#FFFFFF',3.5)+
   '<circle cx="203.2" cy="56.5" r="2.3" fill="#FFFFFF"/></g>';
  out.head=`<g${human?' transform="translate(256 0) scale(-1 1)"':''}><g${c(2)}>`+
   fill('M72 84C72 84 65 94 65 98.5A7 7 0 0 0 79 98.5C79 94 72 84 72 84Z','#7CC8FF')+
   (detail?stroke('M69.2 96.5C69.2 98.8 70.3 100.3 71.8 101','#FFFFFF',1.7,' opacity=".9"'):'')+
   '</g></g>';
  return out;
 }

 if(rest==='coffee')return out; // The cup and steam travel with the gripping hand.

 if(rest==='charge'){
  // Battery HUD pill filling cell by cell + sleek magnetic MagSafe-style charging coupler on torso!
  const cell=cyber?neon:'#34B27B',shell=cyber?'#1A2334':'#FFFFFF';
  const borderCol=cyber?mix(neon,'#475569',.45):'#3B485E';
  out.front=`<rect x="183" y="34" width="38" height="23" rx="6" fill="${SHADOW}" opacity=".14" transform="translate(1 2)"/>`+
   `<rect x="183" y="34" width="38" height="23" rx="6" fill="${shell}" stroke="${borderCol}" stroke-width="2.4"/>`+
   `<rect x="222" y="41" width="3.8" height="9" rx="1.6" fill="${borderCol}"/>`+
   [187.5,197.5,207.5].map((x,i)=>`<rect${d(1,r2(i*.35))} x="${x}" y="38.5" width="8" height="14" rx="1.8" fill="${cell}"/>`).join('')+
   fill('M204 36L195.5 46.5H202L199 54.5L208.5 43H202Z','#FFD84D',` stroke="${borderCol}" stroke-width="1.3" stroke-linejoin="round"`)+
   stroke('M14 256C30 230 56 228 75 239',borderCol,4.2)+
   `<rect x="70" y="234" width="14" height="10" rx="3.5" fill="#CBD5E1" transform="rotate(28 77 239)"/>`+
   `<circle${c(2)} cx="84" cy="243" r="4" fill="${cell}"/>`;
  return out;
 }

 // resting: sleep — peaceful floating Zzz glyphs + gentle manga sleep bubble!
 out.front=[[181,84,4.8],[198,62,6.8],[216,40,8.6]].map(([x,y,s],i)=>
  `<g${d(1,r2(-i*1.12))}>${stroke(zPath(x,y,s),cardInk,r2(1.7+s*.26))}</g>`).join('');
 if(human&&detail){
  out.head=`<g${o(2,'0% 100%')}><circle cx="140" cy="145" r="7.2" fill="#CFEFFF" opacity=".78"/>`+
   `<circle cx="137.5" cy="142.5" r="2.1" fill="#FFFFFF"/></g>`;
 }
 return out;
}

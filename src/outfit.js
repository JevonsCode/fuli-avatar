// 14 Outlineless 2+4-A Flat-Chibi Outfits (+ automatic Cyberpunk neon collar/LED accents when `cyberpunk: true`).
import {mix,fill,stroke} from './util.js';

// A resting sleeve is part of the bust. A posed sleeve owns the shoulder on its
// side, leaving only the chest beneath it. The clothing clip uses the same edge.
function torsoPath(left,right){
 return 'M113 187C121 195 135 195 143 187'+
  (right?'C157 189 166 193 173 201C178 208 174 218 175 230L178 268':'C168 191 188 206 197 228C201 238 203 250 205 268')+
  (left?'H78L81 230C82 218 78 208 83 201C90 193 99 189 113 187Z':'H51C53 250 55 238 59 228C68 206 88 191 113 187Z');
}
const WHITE='#FAF8F4';

export const OUTFITS=[
 // 0. 连帽卫衣
 {name:'连帽卫衣',
  inner:(p,seam,lod)=>lod<2?stroke('M118 214L116 254M138 214L140 254',WHITE,3.4):'',
  collar:p=>{
   const hood=mix(p.shirt,'#FFFFFF',.10),shade=mix(p.shirt,'#000000',.22);
   return fill('M86 198C82 184 95 174 112 180L128 204L144 180C161 174 174 184 170 198C161 215 145 222 128 222C111 222 95 215 86 198Z',hood)+
    fill('M104 185C113 198 143 198 152 185L128 209Z',shade)+
    stroke('M90 202C102 216 116 221 128 221C140 221 154 216 166 202',shade,2.2,' opacity=".65"');
  }},
 // 1. 休闲开衫
 {name:'休闲开衫',
  inner:(p,seam)=>
   fill('M109 187L147 187L139 268H117Z',WHITE)+
   fill('M109 187C118 204 138 204 147 187V208C136 213 120 213 109 208Z','#EAE6DF',' opacity=".45"')+
   stroke('M109 188L117 268M147 188L139 268',seam,2.4),
  collar:()=>''},
 // 2. 翻领衬衫
 {name:'翻领衬衫',
  inner:(p,seam)=>stroke('M128 206V268',seam,2.4),
  collar:p=>{
   const col=mix(p.shirt,'#FFFFFF',.18),inner=mix(p.shirt,'#000000',.22);
   return fill('M112 185L128 206L144 185Z',inner)+
    fill('M112 183L128 205L110 215L99 196Z',col)+
    fill('M144 183L128 205L146 215L157 196Z',col);
  }},
 // 3. 半高领毛衣
 {name:'半高领毛衣',
  inner:()=>'',
  collar:(p,seam,lod)=>{
   const col=mix(p.shirt,'#FFFFFF',.08);
   return fill('M107 183C107 178 149 178 149 183L152 197C138 203 118 203 104 197Z',col)+
    (lod<2?stroke('M117 182V197M128 182V198M139 182V197',seam,2.2,' opacity=".75"'):'');
  }},
 // 4. 叠穿圆领衫
 {name:'叠穿圆领衫',
  inner:()=>'',
  collar:p=>
   fill('M111 186C120 199 136 199 145 186L142 184C134 194 122 194 114 184Z',WHITE)+
   fill('M104 190C116 208 140 208 152 190L146 186C136 200 120 200 110 186Z',mix(p.shirt,'#000000',.12))},
 // 5. 学院 V 领衫
 {name:'学院 V 领衫',
  inner:p=>
   fill('M108 187L148 187L128 232Z',WHITE)+
   fill('M124.5 204H131.5L133.5 224L128 232L122.5 224Z',p.accent)+
   stroke('M105 190L128 237L151 190',p.accent,3.2),
  collar:()=>
   fill('M111 184L128 204L112 211L103 195Z',WHITE)+
   fill('M145 184L128 204L144 211L153 195Z',WHITE)},
 // 6. 都市风衣
 {name:'都市风衣',
  inner:p=>{
   const lap=mix(p.shirt,'#000000',.14);
   return fill('M110 186H146L140 268H116Z',p.accent)+
    fill('M110 186L92 204L104 214L98 224L116 268H104L88 220C87 204 96 192 110 186Z',lap)+
    fill('M146 186L164 204L152 214L158 224L140 268H152L168 220C169 204 160 192 146 186Z',lap);
  },
  collar:p=>fill('M111 179C111 175 145 175 145 179L147 195C136 201 120 201 109 195Z',p.accent)},
 // 7. 水手领衫
 {name:'水手领衫',
  inner:(p,seam,lod)=>
   fill('M110 187H146L128 220Z',WHITE)+
   fill('M82 198C94 218 111 226 128 229C145 226 162 218 174 198L156 189L145 187L128 216L111 187L100 189Z',p.accent)+
   (lod<2?stroke('M90 201C101 216 114 222 128 225C142 222 155 216 166 201',WHITE,2.0):''),
  collar:p=>{
   const bow=mix(p.shirt,'#000000',.18);
   return fill('M128 220L115 215L117 227L128 224L139 227L141 215Z',bow)+
    fill('M125 222L120 238L126 239L128 227L130 239L136 238L131 222Z',bow);
  }},
 // 8. 撞色拉链衫
 {name:'撞色拉链衫',
  inner:(p,seam)=>
   fill('M52 226C68 216 88 214 106 218V268H52ZM204 226C188 216 168 214 150 218V268H204Z',mix(p.shirt,'#000000',.10))+
   stroke('M128 202V268',seam,2.6),
  collar:p=>
   fill('M106 182H150L153 200C138 206 118 206 103 200Z',p.accent)+
   fill('M125 201H131V209H125Z',WHITE)},
 // 9. 海魂条纹衫
 {name:'海魂条纹衫',
  inner:(p,seam,lod)=>stroke('M56 218H200M52 236H204M52 254H204',p.accent,lod===2?6.5:5.6),
  collar:p=>fill('M103 189C115 203 141 203 153 189L147 186C137 197 119 197 109 186Z',p.accent)},
 // 10. 赛博机能服 — high-collar Edgerunners techwear jacket with glowing trim!
 {name:'赛博机能服',
  inner:(p,seam,lod)=>{
   const dark=mix(p.shirt,'#111622',.45);
   const glow=p.neon||p.accent;
   return fill('M102 188H154L146 268H110Z',dark)+
    stroke('M98 194L108 268M158 194L148 268',glow,2.8)+
    (lod<2?`<rect x="74" y="226" width="18" height="6" rx="3" fill="${glow}" opacity=".85"/>`:'');
  },
  collar:p=>{
   const dark=mix(p.shirt,'#111622',.35),glow=p.neon||p.accent;
   return fill('M92 178L108 174L114 196H142L148 174L164 178L168 204C148 212 108 212 88 204Z',dark)+
    stroke('M96 184L106 181M160 184L150 181',glow,3.0);
  }},
 // 11. 飞行员夹克 — classic bomber jacket with ribbed collar & contrast inner tee
 {name:'飞行员夹克',
  inner:(p,seam)=>
   fill('M110 187H146L138 268H118Z',WHITE)+
   stroke('M114 198L118 268M142 198L138 268',seam,2.8),
  collar:p=>{
   const rib=mix(p.shirt,'#000000',.25);
   return fill('M100 186C112 204 144 204 156 186L162 196C146 212 110 212 94 196Z',rib);
  }},
 // 12. 复古背带装 — cozy overall straps with brass buttons over contrast knit
 {name:'复古背带装',
  inner:p=>{
   const bib=p.accent===WHITE?'#6E8CA3':p.accent;
   return fill('M90 194H106V268H90ZM150 194H166V268H150ZM90 226H166V268H90Z',bib)+
    '<circle cx="98" cy="234" r="3.4" fill="#F2D078"/><circle cx="158" cy="234" r="3.4" fill="#F2D078"/>';
  },
  collar:p=>fill('M108 187C118 198 138 198 148 187L144 184C135 193 121 193 112 184Z',mix(p.shirt,'#000000',.14))},
 // 13. 极简高领衫 — sleek minimalist turtleneck with shoulder yoke
 {name:'极简高领衫',
  inner:p=>fill('M52 216C84 206 172 206 204 216V186H52Z',mix(p.shirt,'#FFFFFF',.08),' opacity=".5"'),
  collar:p=>fill('M110 176C110 171 146 171 146 176L148 196C136 202 120 202 108 196Z',mix(p.shirt,'#000000',.15))},
];

export function outfitMarkup(t,p,lod,uid,cyber,pulseClass,arms=[],onChest=''){
 const clipId=`fuli-bc-${uid}`;
 const item=OUTFITS[t.outfit];
 const seam=mix(p.shirt,'#000000',.20);
 const left=arms.some(arm=>arm.side==='left'),right=arms.some(arm=>arm.side==='right');
 const body=torsoPath(left,right);
 let s=`<defs><clipPath id="${clipId}"><path d="${body}"/></clipPath></defs>`;
 s+=fill(body,p.shirt);
 s+=`<g clip-path="url(#${clipId})">`;
 s+=item.inner(p,seam,lod);
 if(cyber&&lod<2){
  // Subtle neon shoulder piping & status LED pip in cyberpunk mode!
  const pCls=pulseClass?` class="${pulseClass}"`:'';
  s+=stroke('M64 224C76 206 94 196 112 192M192 224C180 206 162 196 144 192',p.neon,2.2,' opacity=".75"')+
   `<circle${pCls} cx="164" cy="222" r="2.8" fill="${p.neon2||p.neon}"/>`;
 }
 const seams=(left?'':'M81 264L85 237')+(right?'':'M175 264L171 237');
 if(lod<2&&seams)s+=stroke(seams,seam,2.6,' opacity=".75"');
 s+='</g>';
 s+=onChest;
 s+=item.collar(p,seam,lod);
 return s;
}

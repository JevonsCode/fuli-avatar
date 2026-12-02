// 2+4-A Outlineless Flat-Chibi Face, Ears, Neck, 8 Eyes, 4 Brows & 7 Mouths (+ Cyber-Iris ring support).
import {mix,fill,stroke} from './util.js';

export const POSES=[
 {name:'正视',tilt:0},
 {name:'微左倾',tilt:-2.8},
 {name:'微右倾',tilt:2.8},
];
export const POSE_WEIGHTS=[68,16,16];

export const FACE_PATH='M72 114C72 76 94 60 128 60C162 60 184 76 184 114C184 147 161 172 128 172C95 172 72 147 72 114Z';

export function earsMarkup(skin,lod){
 return `<ellipse cx="72" cy="129" rx="13" ry="13.5" fill="${skin.base}"/>`+
  `<ellipse cx="184" cy="129" rx="13" ry="13.5" fill="${skin.base}"/>`+
  (lod<2?`<ellipse cx="70.5" cy="129.5" rx="6.2" ry="7.2" fill="${skin.shade}"/>`+
   `<ellipse cx="185.5" cy="129.5" rx="6.2" ry="7.2" fill="${skin.shade}"/>`:'');
}

export function neckMarkup(skin,cyber){
 let s=fill('M113 163H143V198H113Z',skin.base)+
  fill('M113 163H143V176C135 182.5 121 182.5 113 176Z',skin.shade);
 if(cyber){
  s+=stroke('M120 176V194M136 176V194',mix(skin.shade,'#263242',.45),1.6,' opacity=".55"');
 }
 return s;
}

function flatChibiEye(cx,cy,side,irisHex,opts,lod,uid,key){
 const {rx=11.2,ry=12.8,irx=8.5,iry=11.3,lash=false,calm=false,star=false,cyberHex='',scleraHex='#FFFFFF'}=opts;
 const id=`fuli-ce-${uid}-${key}-${side<0?'l':'r'}`;
 const ix=+(cx-side*1.5).toFixed(1),iy=+(cy+.3).toFixed(1);
 const hlR=lod===2?3.0:2.7;
 const lashHex=mix(irisHex,'#141010',.35);

 const lashPath=lash
  ?fill(`M${cx} ${cy-ry+.6}C${cx+side*rx*.65} ${cy-ry+.4} ${cx+side*rx*.98} ${cy-ry*.48} ${cx+side*(rx+3.6)} ${cy-ry*.58}C${cx+side*(rx+1.6)} ${cy-ry*.14} ${cx+side*rx*.92} ${cy-ry*.05} ${cx+side*rx*.5} ${cy-ry+3.6}Z`,lashHex)
  :'';

 const lidSlice=calm
  ?`<rect x="${cx-rx-2}" y="${cy-ry-2}" width="${rx*2+4}" height="${(ry*.42).toFixed(1)}" fill="${opts.skinShade}"/>`
  :'';

 // Cyber glowing iris ring when cyberpunk mode or synthetic android is active!
 const cyberRing=(cyberHex&&lod<2)
  ?`<ellipse cx="${ix}" cy="${iy}" rx="${(irx-2.1).toFixed(1)}" ry="${(iry-2.6).toFixed(1)}" fill="none" stroke="${cyberHex}" stroke-width="1.9" opacity=".92"/>`
  :'';

 // Sparkle 4-point star catchlight or classic round dot
 const sx=+(ix-2.4).toFixed(1),sy=+(iy-3.4).toFixed(1);
 const catchlight=star&&lod<2
  ?fill(`M${sx} ${sy-4.2}L${sx+1.2} ${sy-1.2}L${sx+4.2} ${sy}L${sx+1.2} ${sy+1.2}L${sx} ${sy+4.2}L${sx-1.2} ${sy+1.2}L${sx-4.2} ${sy}L${sx-1.2} ${sy-1.2}Z`,'#FFFFFF')+
   `<circle cx="${(ix+2.6).toFixed(1)}" cy="${(iy+3.2).toFixed(1)}" r="1.4" fill="#FFFFFF" opacity=".88"/>`
  :`<circle cx="${sx}" cy="${sy}" r="${hlR}" fill="#FFFFFF"/>`;

 return '<g>'+
  `<defs><clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath></defs>`+
  lashPath+
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${scleraHex}"/>`+
  `<g clip-path="url(#${id})">`+
  `<ellipse cx="${ix}" cy="${iy}" rx="${irx}" ry="${iry}" fill="${irisHex}"/>`+
  cyberRing+catchlight+lidSlice+
  '</g></g>';
}

function happyArc(cx,cy,irisHex,lod){
 const c=mix(irisHex,'#181210',.25);
 return stroke(`M${cx-9.5} ${cy+2}C${cx-5} ${cy-6.5} ${cx+5} ${cy-6.5} ${cx+9.5} ${cy+2}`,c,lod===2?4.2:3.6);
}

export const EYES=[
 {name:'圆润亮眼',draw:(ec,skin,lod,uid,cyb)=>{
  const ih=skin.cyberIris||ec.hex,ch=skin.cyberRing||(cyb?ec.cyber:''),sh=skin.sclera||'#FFFFFF';
  return flatChibiEye(103,122,-1,ih,{rx:11.2,ry:12.8,irx:8.5,iry:11.3,cyberHex:ch,scleraHex:sh},lod,uid,0)+
   flatChibiEye(153,122,1,ih,{rx:11.2,ry:12.8,irx:8.5,iry:11.3,cyberHex:ch,scleraHex:sh},lod,uid,0);}},
 {name:'灵动睫毛',draw:(ec,skin,lod,uid,cyb)=>{
  const ih=skin.cyberIris||ec.hex,ch=skin.cyberRing||(cyb?ec.cyber:''),sh=skin.sclera||'#FFFFFF';
  return flatChibiEye(103,122,-1,ih,{rx:11.2,ry:12.6,irx:8.5,iry:11.1,lash:true,cyberHex:ch,scleraHex:sh},lod,uid,1)+
   flatChibiEye(153,122,1,ih,{rx:11.2,ry:12.6,irx:8.5,iry:11.1,lash:true,cyberHex:ch,scleraHex:sh},lod,uid,1);}},
 {name:'柔和杏眼',draw:(ec,skin,lod,uid,cyb)=>{
  const ih=skin.cyberIris||ec.hex,ch=skin.cyberRing||(cyb?ec.cyber:''),sh=skin.sclera||'#FFFFFF';
  return flatChibiEye(103,122.5,-1,ih,{rx:11.4,ry:10.8,irx:8.3,iry:9.8,cyberHex:ch,scleraHex:sh},lod,uid,2)+
   flatChibiEye(153,122.5,1,ih,{rx:11.4,ry:10.8,irx:8.3,iry:9.8,cyberHex:ch,scleraHex:sh},lod,uid,2);}},
 {name:'弯弯笑眼',draw:(ec,skin,lod)=>happyArc(103,123,skin.cyberRing||ec.hex,lod)+happyArc(153,123,skin.cyberRing||ec.hex,lod)},
 {name:'俏皮眨眼',draw:(ec,skin,lod,uid,cyb)=>{
  const ih=skin.cyberIris||ec.hex,ch=skin.cyberRing||(cyb?ec.cyber:''),sh=skin.sclera||'#FFFFFF';
  return flatChibiEye(103,122,-1,ih,{rx:11.2,ry:12.6,irx:8.5,iry:11.1,lash:true,cyberHex:ch,scleraHex:sh},lod,uid,4)+
   happyArc(153,123,skin.cyberRing||ec.hex,lod);}},
 {name:'淡定半眸',draw:(ec,skin,lod,uid,cyb)=>{
  const ih=skin.cyberIris||ec.hex,ch=skin.cyberRing||(cyb?ec.cyber:''),sh=skin.sclera||'#FFFFFF';
  return flatChibiEye(103,122.5,-1,ih,{rx:11.2,ry:11.4,irx:8.3,iry:10.2,calm:true,skinShade:skin.shade,cyberHex:ch,scleraHex:sh},lod,uid,5)+
   flatChibiEye(153,122.5,1,ih,{rx:11.2,ry:11.4,irx:8.3,iry:10.2,calm:true,skinShade:skin.shade,cyberHex:ch,scleraHex:sh},lod,uid,5);}},
 {name:'星芒亮眼',draw:(ec,skin,lod,uid,cyb)=>{
  const ih=skin.cyberIris||ec.hex,ch=skin.cyberRing||(cyb?ec.cyber:''),sh=skin.sclera||'#FFFFFF';
  return flatChibiEye(103,122,-1,ih,{rx:11.5,ry:13.0,irx:8.8,iry:11.5,star:true,lash:true,cyberHex:ch,scleraHex:sh},lod,uid,6)+
   flatChibiEye(153,122,1,ih,{rx:11.5,ry:13.0,irx:8.8,iry:11.5,star:true,lash:true,cyberHex:ch,scleraHex:sh},lod,uid,6);}},
 {name:'专注酷眸',draw:(ec,skin,lod,uid,cyb)=>{
  const ih=skin.cyberIris||ec.hex,ch=skin.cyberRing||(cyb?ec.cyber:''),sh=skin.sclera||'#FFFFFF';
  return flatChibiEye(103,123,-1,ih,{rx:11.6,ry:9.4,irx:8.0,iry:8.6,cyberHex:ch,scleraHex:sh},lod,uid,7)+
   flatChibiEye(153,123,1,ih,{rx:11.6,ry:9.4,irx:8.0,iry:8.6,cyberHex:ch,scleraHex:sh},lod,uid,7);}},
];
export const EYE_WEIGHTS=[32,24,14,8,6,5,5,6];

export const BROWS=[
 {name:'圆润平眉',w:4.8,d:'M92 100.5C98 99.2 106 99.2 112 100.5M144 100.5C150 99.2 158 99.2 164 100.5'},
 {name:'柔和弯眉',w:4.4,d:'M91 101.8C98 98.2 106 98.2 113 101.2M143 101.2C150 98.2 158 98.2 165 101.8'},
 {name:'清爽短眉',w:5.2,d:'M94 100.5C99 99.6 105 99.6 110 100.5M146 100.5C151 99.6 157 99.6 162 100.5'},
 {name:'自然微扬',w:4.5,d:'M91 100.2C98 98.5 106 99.2 113 101.0M143 101.0C150 99.2 158 98.5 165 100.2'},
];
export const BROW_WEIGHTS=[36,30,18,16];

export const MOUTHS=[
 {name:'温暖微笑',draw:(skin,lod)=>stroke('M118.5 148.5C123.5 153.2 132.5 153.2 137.5 148.5',skin.mouth,lod===2?3.8:3.2)},
 {name:'酷感微抿',draw:(skin,lod)=>stroke('M120.5 150.2C125 150.8 131 150.8 135.5 150.2',skin.mouth,lod===2?3.6:3.0)},
 {name:'柔和浅笑',draw:(skin,lod)=>stroke('M121.5 149.2C125.2 152.2 130.8 152.2 134.5 149.2',skin.mouth,lod===2?3.6:3.0)},
 {name:'元气露齿',draw:(skin,lod)=>
  fill('M118 147.5C124 148.5 132 148.5 138 147.5C137.2 155.5 133.2 158.8 128 158.8C122.8 158.8 118.8 155.5 118 147.5Z','#B85248')+
  (lod<2?fill('M119.8 148.2C124.5 149 131.5 149 136.2 148.2L135.5 150.8C131.2 151.4 124.8 151.4 120.5 150.8Z','#FFFFFF')+
   fill('M122.5 155.4C125 153.8 131 153.8 133.5 155.4C132 157.6 130 158.4 128 158.4C126 158.4 124 157.6 122.5 155.4Z','#E58278'):'')},
 {name:'惊讶小口',draw:skin=>`<ellipse cx="128" cy="150.5" rx="3.6" ry="4.3" fill="${skin.mouth}"/>`},
 {name:'自信微扬',draw:(skin,lod)=>stroke('M119.5 150.5C125 151.5 132 149.5 137.5 146.8',skin.mouth,lod===2?3.6:3.0)},
 {name:'轻快猫弧',draw:(skin,lod)=>stroke('M119 149.2C122 152.4 126 152.0 128 149.2C130 152.0 134 152.4 137 149.2',skin.mouth,lod===2?3.4:2.8)},
];
export const MOUTH_WEIGHTS=[34,20,16,11,5,8,6];

// Closed, relaxed eyes for the resting activity.
function sleepArc(cx,cy,irisHex,lod){
 const c=mix(irisHex,'#181210',.25);
 return stroke(`M${cx-9.5} ${cy-1.5}C${cx-5} ${cy+5} ${cx+5} ${cy+5} ${cx+9.5} ${cy-1.5}`,c,lod===2?4.2:3.6);
}

function coffeeEyes(skin,ec,lod,uid,animated,cyber){
 const ih=skin.cyberIris||ec.hex,ch=skin.cyberRing||(cyber?ec.cyber:''),sh=skin.sclera||'#FFFFFF';
 const lidCol=mix(skin.shade,'#2A2020',.35);
 const gaze=(cx,side)=>{
  const cy=123,id=`fuli-cf-${uid}-${side<0?'l':'r'}`;
  const ix=+(cx-side*1.4).toFixed(1),iy=122.6;
  const d=`M${cx-11.2} ${cy}C${cx-11.2} ${cy-5.8} ${cx-6.4} ${cy-9.8} ${cx} ${cy-9.8}C${cx+6.4} ${cy-9.8} ${cx+11.2} ${cy-5.8} ${cx+11.2} ${cy}C${cx+11.2} ${cy+5.2} ${cx+6.4} ${cy+8.2} ${cx} ${cy+8.2}C${cx-6.4} ${cy+8.2} ${cx-11.2} ${cy+5.2} ${cx-11.2} ${cy}Z`;
  const cyberRing=(ch&&lod<2)?`<ellipse cx="${ix}" cy="${iy}" rx="6.4" ry="7.1" fill="none" stroke="${ch}" stroke-width="1.9" opacity=".92"/>`:'';
  const catchlight=`<circle cx="${(ix-2.4).toFixed(1)}" cy="${(iy-2.6).toFixed(1)}" r="${lod===2?2.9:2.6}" fill="#FFFFFF"/>`+
   (lod<2?`<circle cx="${(ix+2.5).toFixed(1)}" cy="${(iy+2.2).toFixed(1)}" r="1.2" fill="#FFFFFF" opacity=".86"/>`:'');
  const lid=lod<2?stroke(`M${cx-9.8} ${cy-4.6}C${cx-5.6} ${cy-9.5} ${cx+5.6} ${cy-9.5} ${cx+9.8} ${cy-4.6}`,lidCol,1.8,' opacity=".38"'):'';
  return `<g><defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs>`+
   fill(d,sh)+`<g clip-path="url(#${id})"><ellipse cx="${ix}" cy="${iy}" rx="8.5" ry="9.6" fill="${ih}"/>${cyberRing}${catchlight}</g>${lid}</g>`;
 };
 const open=gaze(103,-1)+gaze(153,1);
 if(!animated)return open;
 const arcInk=skin.cyberRing||ec.hex;
 return `<g class="fa-${uid}-sip-open"><g class="fa-${uid}-sip-gaze">${open}</g></g><g opacity="0" class="fa-${uid}-sip-closed">`+
  sleepArc(103,123.5,arcInk,lod)+sleepArc(153,123.5,arcInk,lod)+'</g>';
}

export function faceMarkup(t,skin,ec,hair,style,hasHat,lod,uid,cyber,eyeAnimClass,cyberFaceExtra='',restEyes='',sipMouth=false){
 const clipId=`fuli-fc-${uid}`;
 const brow=BROWS[t.brows];
 const bangShadow=lod<2?(hasHat?style.hatShadow:style.shadow):'';
 let s=`<defs><clipPath id="${clipId}"><path d="${FACE_PATH}"/></clipPath></defs>`;
 s+=fill(FACE_PATH,skin.base);
 if(lod<2){
  s+=`<g clip-path="url(#${clipId})">`;
  s+=`<ellipse cx="89" cy="138" rx="8.8" ry="5.0" fill="${skin.blush}" opacity=".24"/>`+
   `<ellipse cx="167" cy="138" rx="8.8" ry="5.0" fill="${skin.blush}" opacity=".24"/>`;
  s+=fill('M74 142C82 165 103 175 128 175C153 175 174 165 182 142C173 160 153 169.5 128 169.5C103 169.5 83 160 74 142Z',skin.shade,' opacity=".32"');
  if(cyberFaceExtra)s+=cyberFaceExtra;
  if(bangShadow)s+=fill(bangShadow,skin.shade,' opacity=".28"');
  s+='</g>';
 }
 if(lod<2)s+=`<ellipse cx="128" cy="136.5" rx="2.7" ry="2.0" fill="${skin.nose}"/>`;
 const eyeOpen=eyeAnimClass?`<g class="${eyeAnimClass}">`:'<g>';
 if(restEyes==='coffee')s+=coffeeEyes(skin,ec,lod,uid,Boolean(eyeAnimClass),cyber);
 else s+=eyeOpen+(restEyes?sleepArc(103,124,ec.hex,lod)+sleepArc(153,124,ec.hex,lod):EYES[t.eyes].draw(ec,skin,lod,uid,cyber))+'</g>';
 const mouth=MOUTHS[t.mouth].draw(skin,lod);
 s+=sipMouth&&eyeAnimClass?`<g class="fa-${uid}-sip-open">${mouth}</g><g opacity="0" class="fa-${uid}-sip-closed">`+
  stroke('M126 151Q128 150 130.2 151',skin.mouth,2.4)+'</g>':mouth;
 const browSvg=stroke(brow.d,hair.brow,lod===2?brow.w+.6:brow.w);
 return {face:s,brows:browSvg};
}

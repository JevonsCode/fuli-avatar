// Wearable accessories keep their numeric IDs in saved looks.
import {mix,fill,stroke} from './util.js';

export const ACCESSORIES=Object.assign([
 '无','圆框眼镜','方框眼镜','复古墨镜','头戴耳机','简约发夹','小巧耳钉','温暖围巾',
 '画家贝雷帽',
],{10:'单边耳麦',11:'全息护目镜',12:'机械单片镜',13:'街头棒球帽'});
// Keep the original seed buckets. A draw in retired slot 9 resolves to no accessory.
export const ACCESSORY_WEIGHTS=[54,10,8.5,3.5,4.5,3.5,3.5,3.5,2.8,2.2,1.5,0.5,0.5,1.5];
export const CYBER_ACCESSORY_WEIGHTS=[24,6,6,6,14,3,3,3,2,4,9,11,6,3];

export const isHat=a=>a===8||a===13;

function glassesMarkup(kind,style,lod){
 const frame=kind===1?'#594236':'#353D47';
 const lEnd=style.ears?'71 122':'77 122',rEnd=(style.ears||style.rightEarOnly)?'185 122':'179 122';
 const glint=lod<2?stroke('M91 114L97 109M145 114L151 109','#FFFFFF',2.0,' opacity=".55"'):'';
 if(kind===1){
  return '<g data-part="glasses">'+
   `<circle cx="101" cy="122" r="18.5" fill="#FFFFFF" fill-opacity=".12" stroke="${frame}" stroke-width="2.8"/>`+
   `<circle cx="155" cy="122" r="18.5" fill="#FFFFFF" fill-opacity=".12" stroke="${frame}" stroke-width="2.8"/>`+
   glint+stroke(`M119.5 120.5C124.5 118 131.5 118 136.5 120.5M82.5 121L${lEnd}M173.5 121L${rEnd}`,frame,2.6)+'</g>';
 }
 return '<g data-part="glasses">'+
  `<rect x="82" y="108" width="38" height="28" rx="9" fill="#FFFFFF" fill-opacity=".12" stroke="${frame}" stroke-width="2.9"/>`+
  `<rect x="136" y="108" width="38" height="28" rx="9" fill="#FFFFFF" fill-opacity=".12" stroke="${frame}" stroke-width="2.9"/>`+
  glint+stroke(`M120 119.5C125 117.5 131 117.5 136 119.5M82 119.5L${lEnd}M174 119.5L${rEnd}`,frame,2.7)+'</g>';
}

function shadesMarkup(style,lod){
 const frame='#2D343E',lens='#3B4654';
 const lEnd=style.ears?'71 121':'77 121',rEnd=(style.ears||style.rightEarOnly)?'185 121':'179 121';
 return '<g data-part="sunglasses">'+
  `<rect x="81" y="108.5" width="39" height="27" rx="9" fill="${lens}" stroke="${frame}" stroke-width="3.0"/>`+
  `<rect x="136" y="108.5" width="39" height="27" rx="9" fill="${lens}" stroke="${frame}" stroke-width="3.0"/>`+
  stroke(`M120 119C125 117 131 117 136 119M81 119L${lEnd}M175 119L${rEnd}`,frame,3.0)+
  (lod<2?stroke('M90 118L97 112M145 118L152 112','#FFFFFF',2.2,' opacity=".45"'):'')+'</g>';
}

function headphonesMarkup(p,style,lod,cyber){
 const shell=cyber?(p.neon||p.accent):p.accent;
 const pad=mix(shell,'#1E242B',.55),hi=mix(shell,'#FFFFFF',.38);
 const band=style.bun
  ?'M64 124C58 84 86 50 128 50C170 50 198 84 192 124'
  :'M64 124C54 70 84 32 128 32C172 32 202 70 192 124';
 return '<g data-part="headphones">'+
  stroke(band,shell,6.2)+
  `<rect x="60" y="113" width="10" height="31" rx="5" fill="${pad}"/>`+
  `<rect x="186" y="113" width="10" height="31" rx="5" fill="${pad}"/>`+
  `<rect x="52" y="110" width="14" height="37" rx="7" fill="${shell}"/>`+
  `<rect x="190" y="110" width="14" height="37" rx="7" fill="${shell}"/>`+
  (lod<2?stroke('M57 120V137M199 120V137',hi,2.2):'')+'</g>';
}

function hairpinMarkup(p){
 const c=mix(p.accent,'#FFFFFF',.22);
 return '<g data-part="hair-clip" transform="translate(160 86) rotate(22)">'+
  `<rect x="-10" y="-3" width="20" height="4.4" rx="2.2" fill="${c}"/>`+
  '<rect x="-7" y="3.4" width="17" height="4.0" rx="2" fill="#FAF6EE"/></g>';
}

function earringsMarkup(p,style){
 const stud='#E8C067',drop=mix(p.accent,'#FFFFFF',.18);
 if(!style.ears&&!style.rightEarOnly){
  return '<g data-part="earrings"><circle cx="78" cy="146" r="3.4" fill="#FAF6EE"/><circle cx="178" cy="146" r="3.4" fill="#FAF6EE"/></g>';
 }
 if(style.rightEarOnly){
  return `<g data-part="earrings"><circle cx="188" cy="141" r="3.6" fill="${stud}"/><circle cx="188" cy="147.5" r="2.8" fill="${drop}"/></g>`;
 }
 return `<g data-part="earrings"><circle cx="68" cy="141" r="3.6" fill="${stud}"/><circle cx="188" cy="141" r="3.6" fill="${stud}"/><circle cx="68" cy="147.5" r="2.8" fill="${drop}"/><circle cx="188" cy="147.5" r="2.8" fill="${drop}"/></g>`;
}

function scarfMarkup(p,lod){
 const c=p.accent,d=mix(c,'#000000',.18),hi=mix(c,'#FFFFFF',.28);
 return '<g data-part="scarf">'+
  fill('M133 200L154 203L150 242C144 245 136 244 131 240Z',d)+
  fill('M96 181C112 194 144 194 160 181C167 187 169 196 165 204C147 219 109 219 91 204C87 196 89 187 96 181Z',c)+
  (lod<2?stroke('M103 195C118 204 138 204 153 195',hi,2.2,' opacity=".55"'):'')+'</g>';
}

function beretMarkup(p,lod){
 const main=p.accent==='#F4EFE7'?'#6E8CA3':p.accent;
 const band=mix(main,'#000000',.20),hi=mix(main,'#FFFFFF',.28);
 return '<g data-part="beret" transform="translate(0 3) rotate(-5 128 84)">'+
  stroke('M125 38C126 32 130 29 135 30',band,3.2)+
  fill('M64 85C60 56 84 35 126 35C168 35 196 50 193 77C191 86 180 91 168 89C141 83 105 83 78 89C69 91 65 89 64 85Z',main)+
  fill('M71 83C100 77 156 77 185 83L183 92C155 86 101 86 73 92Z',band)+
  (lod<2?stroke('M88 50C108 42 135 41 157 46',hi,2.8,' opacity=".45"'):'')+'</g>';
}

function headsetMarkup(p,pulseClass){
 const glow=p.neon||'#46F5A8',pCls=pulseClass?` class="${pulseClass}"`:'';
 return '<g data-part="headset">'+
  '<rect x="180" y="118" width="12" height="22" rx="6" fill="#2B3544"/>'+
  stroke('M184 134C178 150 162 154 146 153','#2B3544',3.0)+
  `<circle${pCls} cx="145" cy="153" r="3.4" fill="${glow}"/></g>`;
}

function holoVisorMarkup(p,lod){
 const glow=p.neon||'#38E8FF';
 return '<g data-part="holo-visor">'+
  `<path d="M74 108C104 102 152 102 182 108L178 134C158 138 140 134 128 126C116 134 98 138 78 134Z" fill="${glow}" fill-opacity=".48"/>`+
  '<path d="M70 106C104 100 152 100 186 106L185 112C152 106 104 106 71 112Z" fill="#263140"/>'+
  (lod<2?stroke('M86 116L102 114M154 114L170 116','#FFFFFF',2.4,' opacity=".75"'):'')+'</g>';
}

function monocleGearMarkup(p,pulseClass){
 const glow=p.neon||'#FFB84D',pCls=pulseClass?` class="${pulseClass}"`:'';
 return '<g data-part="monocle">'+
  '<circle cx="103" cy="122" r="18" fill="#1F2937" fill-opacity=".32" stroke="#475569" stroke-width="3.2"/>'+
  `<circle${pCls} cx="103" cy="122" r="13" fill="none" stroke="${glow}" stroke-width="1.8" stroke-dasharray="6 4"/>`+
  '<rect x="80" y="118" width="6" height="8" rx="2" fill="#475569"/></g>';
}

function capMarkup(p,lod){
 const main=p.accent==='#F4EFE7'?'#3A4B5E':p.accent;
 const visor=mix(main,'#000000',.22),hi=mix(main,'#FFFFFF',.28);
 return '<g data-part="cap">'+
  fill('M68 88C68 54 92 38 128 38C164 38 188 54 188 88Z',main)+
  fill('M62 84C96 74 166 74 202 88C198 95 184 96 168 93C138 87 98 87 66 93C62 91 61 87 62 84Z',visor)+
  `<circle cx="128" cy="38" r="4" fill="${visor}"/>`+
  (lod<2?stroke('M92 52C108 45 128 44 146 47',hi,2.6,' opacity=".42"'):'')+'</g>';
}

export function accessoryMarkup(t,p,style,lod,cyber,pulseClass,isRobotHead){
 const a=t.accessory,out={neck:'',front:''};
 if(!a)return out;
 if(a===7){out.neck=scarfMarkup(p,lod);return out;}
 // Non-human pod/mecha robot heads keep neck scarves, visors, caps & headphones cleanly; skip human nose/ear-only clips!
 if(isRobotHead&&(a===5||a===6||a===10))return out;
 if(a===1||a===2)out.front=glassesMarkup(a,style,lod);
 else if(a===3)out.front=shadesMarkup(style,lod);
 else if(a===4)out.front=headphonesMarkup(p,style,lod,cyber);
 else if(a===5)out.front=hairpinMarkup(p);
 else if(a===6)out.front=earringsMarkup(p,style);
 else if(a===8)out.front=beretMarkup(p,lod);
 else if(a===10)out.front=headsetMarkup(p,pulseClass);
 else if(a===11)out.front=holoVisorMarkup(p,lod);
 else if(a===12)out.front=monocleGearMarkup(p,pulseClass);
 else if(a===13)out.front=capMarkup(p,lod);
 return out;
}

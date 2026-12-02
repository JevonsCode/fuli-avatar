// Cyberpunk 2+4-A Modules (`cyber`) & Neon-Night Backdrop FX.
// Pure outlineless flat-vector Edgerunners-inspired cyberware, active automatically when `cyberpunk: true` or via `traits.cyber`.
import {stroke} from './util.js';

export const CYBER_MODS=Object.assign([
 {name:'无义体'},
 {name:'霓虹面纹'},
 {name:'神经接口'},
 {name:'光学扫描仪'},
],{5:{name:'全息光环'},6:{name:'浮游无人机'}});

export const CYBER_WEIGHTS_OFF=[100,0,0,0,0,0,0];
// Retired slot 4 keeps its seed bucket and resolves to no cyberware.
export const CYBER_WEIGHTS_ON=[8,26,20,16,12,10,8];

export function cyberBackdropMarkup(cp,lod,pulseClass,hoverClass){
 const pCls=pulseClass?` class="${pulseClass}"`:'';
 const hCls=hoverClass?` class="${hoverClass}"`:'';
 let s=`<circle cx="128" cy="126" r="96" fill="${cp.neon}" opacity=".11"/>`;
 if(lod<2){
  // Subtle HUD corner brackets & cyber horizon lines
  s+=stroke('M22 40V24H38M234 40V24H218M22 216V232H38M234 216V232H218',cp.neon,2.0,' opacity=".32"');
  s+=stroke('M24 198H64M192 198H232',cp.neon2,1.6,' opacity=".24"');
  // Glowing floating data motes
  s+=`<g${hCls}><rect${pCls} x="38" y="68" width="5" height="5" rx="1.5" fill="${cp.neon}" opacity=".75"/>`+
   `<circle${pCls} cx="214" cy="82" r="2.8" fill="${cp.neon2}" opacity=".75"/>`+
   `<rect x="206" y="152" width="4" height="10" rx="2" fill="${cp.neon}" opacity=".45"/></g>`;
 }
 return s;
}

// Clipped inside FACE_PATH for human / android faces
export function cyberFaceClipMarkup(mod,neon,neon2,lod,pulseClass){
 if(lod===2||!mod)return '';
 const pCls=pulseClass?` class="${pulseClass}"`:'';
 if(mod===1){
  // 霓虹面纹 — sleek glowing cheek cyber-circuit lines + under-eye ticks
  return stroke('M74 134H90L96 142H108M182 134H166L160 142H148',neon,2.2,' opacity=".9"')+
   `<circle${pCls} cx="103" cy="140" r="2" fill="${neon2}"/><circle${pCls} cx="153" cy="140" r="2" fill="${neon2}"/>`;
 }
 if(mod===2){
  // 神经接口 — dual temple neural sockets + metallic seam
  return stroke('M74 114H86L90 122M182 114H170L166 122','#334155',2.0,' opacity=".6"')+
   `<circle cx="82" cy="110" r="4" fill="#242E3D"/><circle${pCls} cx="82" cy="110" r="2" fill="${neon}"/>`+
   `<circle cx="174" cy="110" r="4" fill="#242E3D"/><circle${pCls} cx="174" cy="110" r="2" fill="${neon}"/>`;
 }
 return '';
}

// Drawn over head/front (works on BOTH humans and robots!)
export function cyberOverMarkup(mod,neon,neon2,lod,pulseClass,hoverClass,droneLeft=false){
 if(!mod)return '';
 const pCls=pulseClass?` class="${pulseClass}"`:'';
 const hCls=hoverClass?` class="${hoverClass}"`:'';
 if(mod===3){
  // 光学扫描仪 — translucent glowing neon HUD monocle over right eye
  return `<rect x="134" y="106" width="40" height="28" rx="9" fill="${neon}" fill-opacity=".28" stroke="${neon}" stroke-width="2.4"/>`+
   `<rect x="172" y="115" width="12" height="8" rx="3" fill="#263242"/>`+
   (lod<2?stroke('M148 120H160M154 114V126','#FFFFFF',1.6,' opacity=".85"'):'');
 }
 if(mod===5){
  // 全息光环 — floating glowing neon holo-ring above head
  return `<g${hCls}><ellipse cx="128" cy="28" rx="38" ry="8.5" fill="none" stroke="${neon}" stroke-width="3.4" opacity=".9"/>`+
   (lod<2?`<ellipse${pCls} cx="128" cy="28" rx="26" ry="4.5" fill="none" stroke="${neon2}" stroke-width="1.8" opacity=".75"/>`:'')+'</g>';
 }
 if(mod===6){
  // 浮游无人机 — crisp porcelain-alloy companion drone with dark visor & neon eye (high contrast on light & dark!)
  return `<g${hCls} transform="translate(${droneLeft?54:202} 66)">`+
   `<ellipse cx="0" cy="0" rx="15.5" ry="10.5" fill="#E6EEF6"/>`+
   `<rect x="-11" y="-4" width="22" height="9" rx="4.5" fill="#182232"/>`+
   `<circle${pCls} cx="-2" cy="0.5" r="3.6" fill="${neon}"/>`+
   (lod<2?'<circle cx="-3.2" cy="-0.7" r="1.2" fill="#FFFFFF"/>'+stroke('M-19 -8H-8M8 -8H19',neon2,2.4)+`<rect${pCls} x="-4" y="10" width="8" height="2.6" rx="1.3" fill="${neon}"/>`:'')+
   '</g>';
 }
 return '';
}

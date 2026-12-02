// 6 Rare Deterministic 2+4-A Easter Eggs (`egg: 0` = normal, `1..6` = rare special editions) + Named Showcase Seeds.
import {mix,fill,stroke} from './util.js';

export const EGGS=[
 {name:'日常伙伴',rare:false},
 {name:'柴犬玩偶装',rare:true},
 {name:'软萌猫耳帽',rare:true},
 {name:'星际宇航员',rare:true},
 {name:'森林小鹿角',rare:true},
 {name:'像素复古镜',rare:true},
 {name:'灵感小皇冠',rare:true},
];

export const EGG_WEIGHTS=[98.0,0.50,0.45,0.38,0.32,0.22,0.13];

// Memorable showcase seeds for Easter eggs, Robots & Cyberpunk archetypes!
export const NAMED_EGG_SEEDS=Object.freeze({
 'fuli-shiba':1,
 'fuli-cat':2,
 'fuli-astro':3,
 'fuli-deer':4,
 'fuli-pixel':5,
 'fuli-crown':6,
});

export const NAMED_FORM_SEEDS=Object.freeze({
 'fuli-bot':1,
 'fuli-tv':2,
 'fuli-android':3,
 'fuli-mecha':4,
 'fuli-neko':5,
 'fuli-rover':6,
 'fuli-walle':7,
 'fuli-bd1':7,
});

export const eggHidesHairHat=egg=>egg===1||egg===2||egg===3;

export function eggMarkup(egg,p,lod,hoverClass){
 const out={bgOverride:'',backdrop:'',headBack:'',headFront:'',bodyOverlay:''};
 if(!egg)return out;
 const hCls=hoverClass?` class="${hoverClass}"`:'';

 if(egg===1){
  const fur='#DDA059',dark='#BA7C38',cream='#FAF2E4';
  out.headBack=
   fill('M62 84L52 38C68 34 86 42 96 58ZM194 84L204 38C188 34 170 42 160 58Z',fur)+
   fill('M66 76L59 46C70 44 82 50 89 62ZM190 76L197 46C186 44 174 50 167 62Z',cream)+
   fill('M54 122C54 68 84 40 128 40C172 40 202 68 202 122C202 158 176 182 128 182C80 182 54 158 54 122Z',fur);
  out.headFront=
   fill('M56 122C56 68 84 42 128 42C172 42 200 68 200 122C200 156 176 180 128 180C80 180 56 156 56 122ZM75 118C75 148 97 169 128 169C159 169 181 148 181 118C181 88 159 74 128 74C97 74 75 88 75 118Z',fur)+
   `<ellipse cx="112" cy="59" rx="5.5" ry="4" fill="${cream}"/><ellipse cx="144" cy="59" rx="5.5" ry="4" fill="${cream}"/>`;
  out.bodyOverlay=
   fill('M98 186C114 198 142 198 158 186L150 258H106Z',cream)+
   '<circle cx="128" cy="202" r="6" fill="#E0B84C"/>'+
   (lod<2?stroke('M88 186C104 202 152 202 168 186',dark,4.5):'');
  return out;
 }

 if(egg===2){
  const main=(p.accent==='#F4EFE7'||p.accent==='#E2B979')?'#6E8CA3':p.accent;
  const dark=mix(main,'#000000',.18),pink='#F2A7A4';
  out.headFront=
   fill('M66 90L60 44C78 42 96 52 104 68ZM190 90L196 44C178 42 160 52 152 68Z',main)+
   fill('M72 82L68 53C79 52 90 58 96 68ZM184 82L188 53C177 52 166 58 160 68Z',pink)+
   fill('M64 95C64 60 90 44 128 44C166 44 192 60 192 95C166 88 90 88 64 95Z',main)+
   fill('M62 91C94 83 162 83 194 91L192 101C162 93 94 93 64 101Z',dark)+
   (lod<2?stroke('M78 136L68 134M78 141L68 142M178 136L188 134M178 141L188 142','#C98574',2.0,' opacity=".65"'):'');
  return out;
 }

 if(egg===3){
  out.bgOverride='#2B3A4F';
  out.backdrop=lod<2
   ?'<circle cx="44" cy="48" r="2.2" fill="#FAF6EE" opacity=".75"/><circle cx="212" cy="56" r="1.8" fill="#FAF6EE" opacity=".6"/><circle cx="52" cy="192" r="1.6" fill="#FAF6EE" opacity=".5"/><circle cx="204" cy="176" r="2.4" fill="#F2D6AD" opacity=".7"/>'
   :'';
  out.headBack='<circle cx="128" cy="115" r="76" fill="#DCE6F0"/><circle cx="128" cy="115" r="66" fill="#41556E"/>';
  out.headFront=
   '<path d="M52 115A76 76 0 1 0 204 115A76 76 0 1 0 52 115ZM63 115A65 65 0 1 1 193 115A65 65 0 1 1 63 115Z" fill="#EDF2F7"/>'+
   (lod<2?stroke('M76 80C88 64 106 56 124 56','#FFFFFF',3.6,' opacity=".55"'):'');
  out.bodyOverlay=
   fill('M86 184C106 198 150 198 170 184L176 198C152 212 104 212 80 198Z','#D5E0EB')+
   '<rect x="110" y="218" width="36" height="22" rx="6" fill="#DCE6F0"/>'+
   '<circle cx="121" cy="229" r="4" fill="#E37A68"/><circle cx="135" cy="229" r="4" fill="#6BA38B"/>';
  return out;
 }

 if(egg===4){
  const antler='#A8744C';
  out.headFront=
   stroke('M88 60C74 46 68 30 74 18M76 42L60 38M82 32L88 22M168 60C182 46 188 30 182 18M180 42L196 38M174 32L168 22',antler,6.2)+
   fill('M146 54C152 40 166 38 170 46C164 56 152 58 146 54Z','#6E9E75');
  return out;
 }

 if(egg===5){
  // 8-bit Pixel Deal-With-It Retro Shades!
  out.headFront=
   '<path d="M74 112H182V120H174V128H166V134H142V128H134V120H122V128H114V134H90V128H82V120H74Z" fill="#222730"/>'+
   '<path d="M84 116H96V122H84ZM98 122H104V128H98ZM140 116H152V122H140ZM154 122H160V128H154Z" fill="#FFFFFF"/>';
  return out;
 }

 if(egg===6){
  out.headFront=
   `<g${hCls}><g transform="translate(128 40)">`+
   fill('M-22 14L-26 -8L-10 4L0 -12L10 4L26 -8L22 14Z','#ECC154')+
   fill('M-22 11H22V17H-22Z','#D4A237')+
   '<circle cx="0" cy="-13" r="3.2" fill="#FAF4E4"/><circle cx="-26" cy="-9" r="2.8" fill="#FAF4E4"/><circle cx="26" cy="-9" r="2.8" fill="#FAF4E4"/>'+
   '<circle cx="0" cy="5" r="2.8" fill="#D96B5C"/></g></g>';
  return out;
 }
 return out;
}

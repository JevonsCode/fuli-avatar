// 2+4-A Outlineless Flat-Chibi SVG Renderer with Cyberpunk Switch, 7 Robot Forms, Region Demographics & SVG Animations!
import {seededRng,shortHash,weighted} from './util.js';
import {PALETTES,CYBER_PALETTES,SKINS,EYE_COLORS,HAIR_COLORS,CYBER_HAIR_WEIGHTS,CLOTH_COLORS,ROBOT_CHASSIS,OUTFIT_COMBOS,resolveRegion} from './palettes.js';
import {POSES,POSE_WEIGHTS,EYES,EYE_WEIGHTS,BROWS,BROW_WEIGHTS,MOUTHS,MOUTH_WEIGHTS,earsMarkup,neckMarkup,faceMarkup} from './face.js';
import {HAIRSTYLES,HAIR_WEIGHTS,hairBackMarkup,hairFrontMarkup} from './hair.js';
import {FORMS,FORM_WEIGHTS_NORMAL,FORM_WEIGHTS_CYBER,formUsesHumanHead,androidSkinFor,androidSeamsMarkup,androidEarsMarkup,androidOverMarkup,robotNeckMarkup,robotBodyBadgeMarkup,robotBodyMarkup,robotHeadMarkup,robotMood,robotAllowsAccessory,robotPaint} from './robots.js';
import {CYBER_MODS,CYBER_WEIGHTS_OFF,CYBER_WEIGHTS_ON,cyberBackdropMarkup,cyberFaceClipMarkup,cyberOverMarkup} from './cyber.js';
import {OUTFITS,outfitMarkup} from './outfit.js';
import {ACCESSORIES,ACCESSORY_WEIGHTS,CYBER_ACCESSORY_WEIGHTS,isHat,accessoryMarkup} from './accessory.js';
import {EGGS,EGG_WEIGHTS,NAMED_EGG_SEEDS,NAMED_FORM_SEEDS,eggHidesHairHat,eggMarkup} from './eggs.js';
import {ACTIVITY_FACE,resolveActivity,restStyleFor,activityUsesCorner,motionProfile,animationStyle,activityMarkup} from './activity.js';
import {gestureFor,gestureLayers} from './gestures.js';

export const RENDER_VERSION='1';

export const OPTIONS=Object.freeze({
 form:FORMS.length,
 palette:PALETTES.length,
 skin:SKINS.length,
 eyeColor:EYE_COLORS.length,
 hairColor:HAIR_COLORS.length,
 hair:HAIRSTYLES.length,
 pose:POSES.length,
 eyes:EYES.length,
 brows:BROWS.length,
 mouth:MOUTHS.length,
 outfit:OUTFITS.length,
 outfitColor:CLOTH_COLORS.length,
 outfitAccent:CLOTH_COLORS.length,
 accessory:ACCESSORIES.length,
 cyber:CYBER_MODS.length,
 egg:EGGS.length,
});

// OPTIONS bounds stable trait IDs. Only selectable entries count as combinations.
export const COMBINATIONS=Object.values({...OPTIONS,accessory:Object.keys(ACCESSORIES).length,cyber:Object.keys(CYBER_MODS).length}).reduce((a,n)=>a*n,1);

export function renderTraits(seed='fuli',overrides={},opts={}){
 const s=String(seed);
 const sLower=s.toLowerCase();
 const random=seededRng('fuli-24a:',s);
 const o=overrides&&typeof overrides==='object'?overrides:{};
 const cfg=opts&&typeof opts==='object'?opts:{};
 const reg=resolveRegion(cfg.region||o.region);
 const cyberMode=Boolean(cfg.cyberpunk)||(sLower==='fuli-cyber');
 const allowEggs=cfg.allowEggs!==false;
 const t={};
 const pick=(key,sample)=>{const v=o[key];return Number.isInteger(v)&&v>=0&&v<OPTIONS[key]?v:sample;};

 t.palette=pick('palette',Math.floor(random()*OPTIONS.palette));
 t.skin=pick('skin',weighted(reg.skin,random()));
 t.eyeColor=pick('eyeColor',weighted(reg.eyeColor,random()));
 t.hairColor=pick('hairColor',weighted(cyberMode?CYBER_HAIR_WEIGHTS:reg.hairColor,random()));
 t.hair=pick('hair',weighted(HAIR_WEIGHTS,random()));
 t.pose=pick('pose',weighted(POSE_WEIGHTS,random()));
 t.eyes=pick('eyes',weighted(EYE_WEIGHTS,random()));
 t.brows=pick('brows',weighted(BROW_WEIGHTS,random()));
 t.mouth=pick('mouth',weighted(MOUTH_WEIGHTS,random()));

 const rawOutfit=Math.floor(random()*OPTIONS.outfit);
 // In cyberpunk mode, nudge toward techwear/bomber/windbreaker more often when not overridden
 const cyberOutfit=rawOutfit<4&&random()<0.45?10:rawOutfit;
 t.outfit=pick('outfit',cyberMode?cyberOutfit:rawOutfit);

 const [main,accent]=OUTFIT_COMBOS[Math.floor(random()*OUTFIT_COMBOS.length)];
 t.outfitColor=pick('outfitColor',cyberMode&&random()<0.45?12:main);
 t.outfitAccent=pick('outfitAccent',accent);
 const accessory=pick('accessory',weighted(cyberMode?CYBER_ACCESSORY_WEIGHTS:ACCESSORY_WEIGHTS,random()));
 t.accessory=ACCESSORIES[accessory]?accessory:0;

 const formSample=NAMED_FORM_SEEDS[sLower]??weighted(cyberMode?FORM_WEIGHTS_CYBER:FORM_WEIGHTS_NORMAL,random());
 t.form=pick('form',formSample);

 const cyberSample=weighted(cyberMode?CYBER_WEIGHTS_ON:CYBER_WEIGHTS_OFF,random());
 const cyber=pick('cyber',cyberSample);
 t.cyber=CYBER_MODS[cyber]?cyber:0;

 const eggSample=NAMED_EGG_SEEDS[sLower]??((allowEggs&&t.form===0)?weighted(EGG_WEIGHTS,random()):0);
 t.egg=pick('egg',eggSample);

 // Activities set the expression after sampling, so every other trait stays the same.
 const activity=resolveActivity(cfg.activity);
 const coffee=activity==='resting'&&restStyleFor(seed,t.form,cfg.rest)==='coffee';
 const af=ACTIVITY_FACE[coffee?'coffee':activity];
 if(af)for(const k of ['eyes','mouth','pose'])if(af[k]!==undefined&&pick(k,-1)===-1)t[k]=af[k];
 return t;
}

export function renderAvatar(seed='fuli',config={}){
 const c=config&&typeof config==='object'?config:{};
 const cyberMode=Boolean(c.cyberpunk)||(String(seed).toLowerCase()==='fuli-cyber');
 const animated=Boolean(c.animated);
 const act=resolveActivity(c.activity);
 const t=renderTraits(seed,c.traits,{region:c.region,allowEggs:c.allowEggs,cyberpunk:cyberMode,activity:act,rest:c.rest});
 const activeCyber=cyberMode||t.cyber>0;

 const size=Number.isInteger(c.size)&&c.size>=16&&c.size<=4096?c.size:256;
 const lod=size<=48?2:size<=96?1:0;
 const rounded=c.rounded!==false,rx=rounded?36:0;
 const uid=shortHash(`${seed}:${t.form}:${t.hair}:${t.eyes}:${t.skin}:${t.palette}:${cyberMode?1:0}:${act}:${c.rest||''}`);

 const pal=cyberMode?CYBER_PALETTES[t.palette]:PALETTES[t.palette];
 const cp=CYBER_PALETTES[t.palette];
 const neon=cp.neon,neon2=cp.neon2;
 const chassis=ROBOT_CHASSIS[(t.palette+t.outfitColor)%ROBOT_CHASSIS.length];
 const effectiveChassis=cyberMode?{...chassis,led:neon}:chassis;

 const isHumanLike=formUsesHumanHead(t.form);
 const isPodRobot=t.form>0&&!isHumanLike;
 const effectiveEgg=isPodRobot?0:t.egg;

 const shirtHex=effectiveEgg===3?'#EDF2F7':(isPodRobot?effectiveChassis.shell:CLOTH_COLORS[t.outfitColor].hex);
 const accentHex=cyberMode?neon:CLOTH_COLORS[t.outfitAccent].hex;
 const p={bg:pal.bg,shirt:shirtHex,accent:accentHex,neon,neon2};

 const skin=t.form===3?androidSkinFor(effectiveChassis):SKINS[t.skin];
 const ec=EYE_COLORS[t.eyeColor],hair=HAIR_COLORS[t.hairColor],style=HAIRSTYLES[t.hair];
 const pose=POSES[t.pose];
 const rest=act==='resting'?restStyleFor(seed,t.form,c.rest):'';
 const gesture=isHumanLike?gestureFor(act,rest):undefined;
 const arms=gesture?gestureLayers(gesture,{uid,animated,lod,p,skin,outfit:t.outfit,cyber:cyberMode}):null;
 const props=activityMarkup(act,{uid,lod,animated,cyber:cyberMode,neon,neon2,rest,human:isHumanLike});
 // Corner props (bubble, bulb, Zzz) take the top-right, so the floating drone moves left.
 const droneLeft=activityUsesCorner(act,rest);
 const restEyes=c.traits?.eyes===t.eyes?'':rest;
 const sipMouth=rest==='coffee'&&c.traits?.mouth!==t.mouth;

 const floatCls=animated?`fa-${uid}-float`:'';
 const headAnimCls=animated?`fa-${uid}-head`:'';
 const eyeCls=animated?`fa-${uid}-eyes`:'';
 const pulseCls=animated?`fa-${uid}-pulse`:'';
 const hoverCls=animated?`fa-${uid}-hover`:'';

 const eggLayer=eggMarkup(effectiveEgg,p,lod,hoverCls);
 const hat=isHat(t.accessory)||eggHidesHairHat(effectiveEgg);
 const clipId=`fuli-av-${uid}-${rounded?'r':'s'}`;

 const bgFill=c.transparent?'none':(eggLayer.bgOverride||pal.bg);
 const headTransform=pose.tilt?` transform="rotate(${pose.tilt} 128 172)"`:'';
 const headOpen=`<g data-part="head"${headTransform}>`+(headAnimCls?`<g class="${headAnimCls}">`:'');
 const headClose=(headAnimCls?'</g>':'')+'</g>';

 const acc=((effectiveEgg&&eggHidesHairHat(effectiveEgg)&&isHat(t.accessory))||(isPodRobot&&!robotAllowsAccessory(t.form,t.accessory)))
  ?{neck:'',front:''}
  :accessoryMarkup(t,p,style,lod,activeCyber,pulseCls,isPodRobot);

 let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 256 256" role="img" aria-label="Generated FULI avatar">`;
 s+=`<defs><clipPath id="${clipId}"><rect width="256" height="256" rx="${rx}"/></clipPath></defs>`;
 if(animated)s+=animationStyle(uid,isPodRobot,motionProfile(seed),act,rest,gesture);
 s+=`<rect width="256" height="256" rx="${rx}" fill="${bgFill}"/>`;
 s+=`<g data-part="portrait" clip-path="url(#${clipId})">`;
 if(!c.transparent){
  if(cyberMode)s+=cyberBackdropMarkup(cp,lod,pulseCls,hoverCls);
  if(eggLayer.backdrop)s+=eggLayer.backdrop;
 }

 s+='<g transform="translate(128 256) scale(1.055) translate(-128 -256)">';
 if(floatCls)s+=`<g class="${floatCls}">`;

 if(isHumanLike){
  const cyberClip=(t.form===3?androidSeamsMarkup(effectiveChassis,lod):'')+cyberFaceClipMarkup(t.cyber,neon,neon2,lod,pulseCls);
  const {face,brows}=faceMarkup(t,skin,ec,hair,style,hat,lod,uid,activeCyber||t.form===3,eyeCls,cyberClip,restEyes,sipMouth);

  s+=headOpen;
  if(eggLayer.headBack)s+=eggLayer.headBack;
  if(effectiveEgg!==1)s+='<g data-part="hair-back">'+hairBackMarkup(style,hair,p.accent,hat,lod)+'</g>';
  s+=headClose;

  if(arms)s+=arms.back;
  s+='<g data-part="neck">'+(t.form===3?robotNeckMarkup(effectiveChassis):neckMarkup(skin,activeCyber))+'</g>';
  s+=`<g data-part="outfit" data-style="${t.outfit}">`+outfitMarkup(t,p,lod,uid,activeCyber,pulseCls,gesture?.arms,arms?.onChest)+(t.form===3?robotBodyBadgeMarkup(3,effectiveChassis,lod,pulseCls):'')+eggLayer.bodyOverlay+'</g>';
  s+=acc.neck;

  s+=headOpen;
  if(effectiveEgg!==1&&(style.ears||style.rightEarOnly)&&t.form===3){
   s+='<g data-part="ears">'+androidEarsMarkup(t,effectiveChassis,lod,style.rightEarOnly,pulseCls)+'</g>';
  }else if(effectiveEgg!==1&&(style.ears||style.rightEarOnly)){
   if(style.rightEarOnly){
    s+=`<g data-part="ears"><ellipse cx="184" cy="129" rx="13" ry="13.5" fill="${skin.base}"/>${lod<2?`<ellipse cx="185.5" cy="129.5" rx="6.2" ry="7.2" fill="${skin.shade}"/>`:''}</g>`;
   }else{
    s+='<g data-part="ears">'+earsMarkup(skin,lod)+'</g>';
   }
  }
  s+='<g data-part="face">'+face+'</g>';
  if(effectiveEgg!==1)s+='<g data-part="hair-front">'+hairFrontMarkup(t.hair,style,hair,p.accent,hat,lod,uid,cyberMode?neon:'')+'</g>';
  s+='<g data-part="brows">'+brows+'</g>';
  if(t.form===3&&(effectiveEgg===1||!(style.ears||style.rightEarOnly)))s+='<g data-part="android">'+androidOverMarkup(t,effectiveChassis,lod,pulseCls)+'</g>';
  if(t.cyber)s+=`<g data-part="cyber" data-cyber="${t.cyber}">${cyberOverMarkup(t.cyber,neon,neon2,lod,pulseCls,hoverCls,droneLeft)}</g>`;
  if(eggLayer.headFront)s+=`<g data-part="egg" data-egg="${effectiveEgg}">${eggLayer.headFront}</g>`;
  s+=acc.front+props.head+headClose;
 }else{
  // Dedicated chassis per robot: own silhouette, own body and own expression language.
  const paint=cyberMode?neon2:robotPaint(CLOTH_COLORS[t.outfitColor].hex,effectiveChassis);
  const anim={eyes:eyeCls,pulse:pulseCls,hover:hoverCls,look:animated?`fa-${uid}-look`:'',wig:animated?`fa-${uid}-wig`:''};
  s+='<g data-part="neck">'+robotNeckMarkup(effectiveChassis,t.form,pulseCls)+'</g>';
  s+=`<g data-part="outfit" data-style="${t.outfit}">`+robotBodyMarkup(t.form,effectiveChassis,paint,lod,pulseCls)+'</g>';
  s+=acc.neck;
  s+=headOpen;
  s+=`<g data-part="robot-head" data-form="${t.form}" data-mood="${robotMood(t)}">`+robotHeadMarkup(t,effectiveChassis,paint,lod,anim,uid)+'</g>';
  // The HUD monocle is sized for human eyes; robots already wear their own optics.
  if(t.cyber&&t.cyber!==3)s+=`<g data-part="cyber" data-cyber="${t.cyber}">${cyberOverMarkup(t.cyber,neon,neon2,lod,pulseCls,hoverCls,droneLeft)}</g>`;
  s+=acc.front+props.head+headClose;
 }

 if(arms||props.front)s+=`<g data-part="activity" data-activity="${act}"${rest?` data-rest="${rest}"`:''}>${props.behindHands}${arms?.front||''}${props.front}</g>`;
 if(floatCls)s+='</g>';
 s+='</g></g></svg>';
 return s;
}

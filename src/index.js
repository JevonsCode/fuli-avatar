/** fuli-avatar v1.0.0. Pure, dependency-free, deterministic 2+4-A flat-chibi SVG generator with Cyberpunk, Robots, Regions & Animations. */
import {PALETTES,CYBER_PALETTES,SKINS,EYE_COLORS,HAIR_COLORS,CLOTH_COLORS,ROBOT_CHASSIS,OUTFIT_COMBOS,REGION_PRESETS,mapCountryToRegion} from './palettes.js';
import {POSES,EYES,BROWS,MOUTHS} from './face.js';
import {HAIRSTYLES} from './hair.js';
import {FORMS} from './robots.js';
import {CYBER_MODS} from './cyber.js';
import {OUTFITS} from './outfit.js';
import {ACCESSORIES} from './accessory.js';
import {EGGS,NAMED_EGG_SEEDS,NAMED_FORM_SEEDS} from './eggs.js';
import {ACTIVITIES,REST_STYLES,restStyleFor} from './activity.js';
import {RENDER_VERSION,OPTIONS,COMBINATIONS,renderTraits,renderAvatar} from './render.js';
import {NAME_LOCALES,characterName} from './names.js';

export const VERSION=RENDER_VERSION;
export const palettes=Object.freeze(PALETTES.map(p=>Object.freeze({...p})));
export const cyberPalettes=Object.freeze(CYBER_PALETTES.map(p=>Object.freeze({...p})));
export const skins=Object.freeze(SKINS.map(s=>Object.freeze({...s})));
export const eyeColors=Object.freeze(EYE_COLORS.map(e=>Object.freeze({...e})));
export const hairColors=Object.freeze(HAIR_COLORS.map(h=>Object.freeze({...h})));
export const outfitColors=Object.freeze(CLOTH_COLORS.map(c=>Object.freeze({...c})));
export const robotChassis=Object.freeze(ROBOT_CHASSIS.map(c=>Object.freeze({...c})));
export const outfitCombos=Object.freeze(OUTFIT_COMBOS.map(pair=>Object.freeze(pair.slice())));
export const forms=Object.freeze(FORMS.map(f=>Object.freeze({...f})));
export const cyberMods=Object.freeze(CYBER_MODS.map(m=>Object.freeze({...m})));
export const eggs=Object.freeze(EGGS.map(e=>Object.freeze({...e})));
export const activities=Object.freeze(ACTIVITIES.map(a=>Object.freeze({...a})));
export const restStyles=Object.freeze(REST_STYLES.map(r=>Object.freeze({...r})));
/** How this seed rests: 'sleep' or 'coffee' for humans (or the given `rest`), 'charge' for robots and androids. */
export function restStyle(seed='fuli',config={}){const c=config&&typeof config==='object'?config:{};return restStyleFor(seed,getTraits(seed,c.traits||{},c).form,c.rest);}
export const namedEggSeeds=NAMED_EGG_SEEDS;
export const namedFormSeeds=NAMED_FORM_SEEDS;
export const regions=Object.freeze(Object.values(REGION_PRESETS).map(r=>Object.freeze({id:r.id,name:r.name})));
export function regionForCountry(code){return mapCountryToRegion(code);}
export const options=OPTIONS;
export const combinationCount=COMBINATIONS;

export const partNames=Object.freeze({
 form:FORMS.map(f=>f.name),
 palette:PALETTES.map(p=>p.name),
 skin:SKINS.map(s=>s.name),
 eyeColor:EYE_COLORS.map(e=>e.name),
 hairColor:HAIR_COLORS.map(h=>h.name),
 hair:HAIRSTYLES.map(h=>h.name),
 pose:POSES.map(p=>p.name),
 eyes:EYES.map(e=>e.name),
 brows:BROWS.map(b=>b.name),
 mouth:MOUTHS.map(m=>m.name),
 outfit:OUTFITS.map(o=>o.name),
 outfitColor:CLOTH_COLORS.map(c=>c.name),
 outfitAccent:CLOTH_COLORS.map(c=>c.name),
 accessory:ACCESSORIES.slice(),
 cyber:CYBER_MODS.map(m=>m.name),
 egg:EGGS.map(e=>e.name),
});

export function getTraits(seed='fuli',overrides={},config={}){return renderTraits(seed,overrides,config);}
export function createAvatar(seed='fuli',config={}){return renderAvatar(seed,config);}

export const nameLocales=NAME_LOCALES;
export function nameFor(seed='fuli',config={}){return characterName(seed,config).name;}
export function nameDetails(seed='fuli',config={}){return characterName(seed,config);}

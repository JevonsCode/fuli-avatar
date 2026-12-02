// Builds the single-file ESM (dist/avatar.js) and browser IIFE (dist/fuli-avatar.browser.js) from src/.
import {readFile,writeFile} from 'node:fs/promises';
const files=['util.js','palettes.js','face.js','hair.js','robots.js','cyber.js','outfit.js','accessory.js','eggs.js','hands.js','gestures.js','activity.js','render.js','names.js','index.js'];
const read=f=>readFile(new URL('../src/'+f,import.meta.url),'utf8').then(s=>s.replace(/\r\n/g,'\n').replace(/^import [^;]+;\n/gm,''));
const parts=await Promise.all(files.map(read));
const index=parts.pop(),banner=index.match(/^\/\*\*.*\*\/\n/)[0];
const internal=parts.map(s=>s.replace(/^export /gm,'')).join('\n');
const esm=`${banner}/* Generated from src/ by npm run build; do not edit. */\n${internal}\n${index.slice(banner.length)}`;
await writeFile(new URL('../dist/avatar.js',import.meta.url),esm);
const bundle=`/* Generated from src/ by npm run build; do not edit. */\n(function(root){'use strict';\n${esm.replace(/^export /gm,'')}\nroot.FuliAvatar=Object.freeze({VERSION,palettes,cyberPalettes,skins,eyeColors,hairColors,outfitColors,robotChassis,outfitCombos,forms,cyberMods,eggs,activities,restStyles,restStyle,namedEggSeeds,namedFormSeeds,regions,regionForCountry,options,combinationCount,partNames,getTraits,createAvatar,nameLocales,nameFor,nameDetails});\n})(typeof globalThis!=='undefined'?globalThis:window);\n`;
await writeFile(new URL('../dist/fuli-avatar.browser.js',import.meta.url),bundle);

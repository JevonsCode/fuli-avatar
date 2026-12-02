import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import {
 createAvatar,getTraits,options,combinationCount,partNames,
 palettes,cyberPalettes,skins,eyeColors,hairColors,outfitColors,robotChassis,outfitCombos,
 forms,cyberMods,eggs,activities,namedEggSeeds,namedFormSeeds,regions,regionForCountry,nameDetails,VERSION,
} from '../dist/avatar.js';

const baseline=Object.fromEntries(Object.keys(options).map(k=>[k,0]));

test('public metadata, trait counts and combination count are exact',()=>{
 assert.equal(VERSION,'1');
 assert.deepEqual({...options},{
  form:8,palette:8,skin:6,eyeColor:6,hairColor:12,hair:20,pose:3,eyes:8,brows:4,mouth:7,
  outfit:14,outfitColor:14,outfitAccent:14,accessory:14,cyber:7,egg:7,
 });
 assert.equal(combinationCount,556723737722880);
 assert.equal(palettes.length,8);
 assert.equal(cyberPalettes.length,8);
 assert.equal(skins.length,6);
 assert.equal(eyeColors.length,6);
 assert.equal(hairColors.length,12);
 assert.equal(outfitColors.length,14);
 assert.equal(robotChassis.length,8);
 assert.equal(forms.length,8);
 assert.equal(cyberMods.length,7);
 assert.equal(cyberMods.filter(Boolean).length,6);
 assert.equal(partNames.accessory.filter(Boolean).length,13);
 assert.equal(eggs.length,7);
 assert.equal(regions.length,6);
 assert.ok(outfitCombos.length>=30);
 for(const [k,list] of Object.entries(partNames))assert.equal(list.length,options[k],k);
});

test('deterministic across 1000 sequential seeds with Murmur3 avalanche and zero black outlines',()=>{
 const seen=new Set();
 for(let i=0;i<1000;i++){
  const s='agent-'+i,a=createAvatar(s),b=createAvatar(s);
  assert.equal(a,b);
  assert.deepEqual(getTraits(s),getTraits(s));
  assert.ok(!a.includes('#000000'));
  seen.add(a);
 }
 assert.ok(seen.size>988,String(seen.size));
});

test('tiered probability weights: everyday traits dominate, robots & Easter eggs are rare in normal mode',()=>{
 const n=30000;
 const hc=new Array(12).fill(0),hair=new Array(20).fill(0),acc=new Array(14).fill(0),egg=new Array(7).fill(0),form=new Array(options.form).fill(0),skin=new Array(6).fill(0);
 for(let i=0;i<n;i++){
  const t=getTraits('tier-'+i);
  hc[t.hairColor]++;hair[t.hair]++;acc[t.accessory]++;egg[t.egg]++;form[t.form]++;skin[t.skin]++;
 }
 for(let i=0;i<20;i++)assert.ok(hair[i]>120,'reachable hair '+i);
 const avg=(arr,a,b)=>arr.slice(a,b).reduce((s,v)=>s+v,0)/(b-a);
 const t1=avg(hair,0,8),t2=avg(hair,8,14),t3=avg(hair,14,20);
 assert.ok(t1>t2&&t2>t3,`monotonic hair tiers: ${t1.toFixed(1)} > ${t2.toFixed(1)} > ${t3.toFixed(1)}`);

 const naturalHair=hc.slice(0,6).reduce((a,b)=>a+b,0)/n;
 assert.ok(naturalHair>0.93,`natural hair dominant: ${naturalHair}`);
 assert.ok((skin[0]+skin[1]+skin[2])/n>0.68,'fair/warm-ivory majority in global preset');
 assert.ok(acc[0]/n>0.50,'clean face most common');
 assert.ok(form[0]/n>0.95,'human form >95% in normal mode');
 const botRate=(n-form[0])/n;
 assert.ok(botRate>0.018&&botRate<0.045,`rare robot rate: ${botRate}`);
 const eggRate=(n-egg[0])/n;
 assert.ok(eggRate>0.012&&eggRate<0.032,`rare egg rate: ${eggRate}`);
});

test('cyberpunk switch activates neon backdrops, cyberware modules and higher robot/android frequency',()=>{
 const normalSvg=createAvatar('cyber-check');
 const cyberSvg=createAvatar('cyber-check',{cyberpunk:true});
 assert.notEqual(normalSvg,cyberSvg);

 let cyberCount=0,botCount=0;
 const n=2000;
 for(let i=0;i<n;i++){
  const t=getTraits('cy-'+i,{},{cyberpunk:true});
  if(t.cyber>0)cyberCount++;
  if(t.form>0)botCount++;
 }
 assert.ok(cyberCount/n>.76&&cyberCount/n<.84,`cyberware active on about four in five cyberpunk avatars: ${cyberCount/n}`);
 assert.ok(botCount/n>0.24,`higher robot/android share in cyberpunk mode: ${botCount/n}`);
});

test('animated switch toggles pure self-contained SVG CSS keyframes cleanly',()=>{
 const staticSvg=createAvatar('anim-seed',{animated:false});
 const animSvg=createAvatar('anim-seed',{animated:true});
 assert.ok(!staticSvg.includes('<style>'));
 assert.ok(animSvg.includes('<style>'));
 assert.match(animSvg,/@keyframes fa-b-/);
 assert.match(animSvg,/prefers-reduced-motion:reduce/);
});

test('country/IP region presets shift skin, hair, eye and name demographics deterministically',()=>{
 assert.equal(regionForCountry('CN'),'east-asia');
 assert.equal(regionForCountry('US'),'europe-na');
 assert.equal(regionForCountry('ES'),'latam-med');
 assert.equal(regionForCountry('IN'),'south-asia-mena');
 assert.equal(regionForCountry('NG'),'africa');

 const sample=code=>{
  const n=3000,sk=new Array(6).fill(0),hc=new Array(12).fill(0),ec=new Array(6).fill(0),loc={zh:0,en:0,es:0};
  for(let i=0;i<n;i++){
   const s='g-'+i,t=getTraits(s,{},{region:code});
   sk[t.skin]++;hc[t.hairColor]++;ec[t.eyeColor]++;
   loc[nameDetails(s,{region:code}).locale]++;
  }
  return {n,sk,hc,ec,loc};
 };
 const cn=sample('CN'),us=sample('US'),ng=sample('NG'),es=sample('ES');
 assert.ok((cn.sk[0]+cn.sk[2])/cn.n>0.72);
 assert.ok(cn.loc.zh/cn.n>0.70);
 assert.ok((us.ec[3]+us.ec[4])>(cn.ec[3]+cn.ec[4])*5);
 assert.ok((ng.sk[4]+ng.sk[5])/ng.n>0.65);
 assert.ok(es.loc.es/es.n>0.70);
});

test('named Robot & Easter egg seeds and every trait dimension produce distinct valid SVGs',()=>{
 for(const [seed,formId] of Object.entries(namedFormSeeds)){
  assert.equal(getTraits(seed).form,formId,seed);
 }
 for(const [seed,eggId] of Object.entries(namedEggSeeds)){
  assert.equal(getTraits(seed).egg,eggId,seed);
 }
 for(const [key,names] of Object.entries(partNames)){
  const ids=Object.keys(names).map(Number);
  const set=new Set(ids.map(i=>createAvatar('x',{traits:{...baseline,outfit:5,accessory:key==='outfitAccent'?7:0,[key]:i}})));
  assert.equal(set.size,ids.length,key);
 }
});

test('retired gear becomes empty for saved overrides and old seeds, with later IDs preserved',()=>{
 const bare={...baseline,form:0,accessory:0,cyber:0};
 assert.equal(createAvatar('saved',{traits:{...bare,accessory:9,cyber:4}}),createAvatar('saved',{traits:bare}));
 assert.equal(getTraits('gear-60').accessory,0);
 assert.equal(getTraits('gear-27',{},{cyberpunk:true}).accessory,0);
 assert.equal(getTraits('gear-18',{},{cyberpunk:true}).cyber,0);
 assert.equal(getTraits('gear-101').accessory,10);
 assert.equal(getTraits('gear-53').accessory,13);
 assert.equal(getTraits('gear-8',{},{cyberpunk:true}).cyber,5);
 assert.equal(getTraits('gear-0',{},{cyberpunk:true}).cyber,6);
 assert.equal(partNames.accessory[9],undefined);
 assert.equal(partNames.cyber[4],undefined);
 assert.match(createAvatar('later',{traits:{...bare,accessory:10,cyber:5}}),/data-part="headset"/);
 assert.match(createAvatar('later',{traits:{...bare,accessory:13,cyber:6}}),/data-part="cap"/);
});

test('all forms x poses x accessories & cyber combinations produce balanced SVGs',()=>{
 for(let form=0;form<options.form;form++){
  for(let cyber=0;cyber<options.cyber;cyber++){
   const svg=createAvatar('mat',{cyberpunk:cyber>0,animated:form%2===1,traits:{...baseline,form,cyber,accessory:(form+cyber)%options.accessory}});
   assert.ok(!/undefined|NaN|null/.test(svg));
   assert.equal((svg.match(/<g[ >]/g)||[]).length,(svg.match(/<\/g>/g)||[]).length);
  }
 }
});

test('robots have their own silhouettes, mood-driven faces and robot-only motion',()=>{
 const head=svg=>svg.match(/<g data-part="robot-head"[\s\S]*$/)[0];
 const pods=[1,2,4,5,6,7];
 const neutral=pods.map(form=>createAvatar('bot',{traits:{...baseline,form}}));
 assert.equal(new Set(neutral.map(head)).size,pods.length);
 for(const [i,svg] of neutral.entries()){
  assert.match(svg,new RegExp(`data-form="${pods[i]}" data-mood="neutral"`));
  assert.ok(!svg.includes('data-part="face"'),'pod robots draw no human face');
 }
 // Every eye mood plus the surprised mouth changes each pod robot's expression.
 for(const form of pods){
  const faces=new Set([...Array.from({length:8},(_,eyes)=>({eyes,mouth:0})),{eyes:0,mouth:4}]
   .map(m=>head(createAvatar('bot',{traits:{...baseline,form,...m}}))));
  assert.equal(faces.size,9,'form '+form);
 }
 // Glasses are skipped on visors; scarves stay.
 assert.ok(!createAvatar('bot',{traits:{...baseline,form:1,accessory:1}}).includes('data-part="glasses"'));
 assert.ok(createAvatar('bot',{traits:{...baseline,form:1,accessory:7}}).includes('data-part="scarf"'));
 // Android keeps the human head and gains a mood-coloured status ring.
 assert.match(createAvatar('bot',{traits:{...baseline,form:3}}),/data-part="face"/);
 const anim=createAvatar('bot',{animated:true,traits:{...baseline,form:5}});
 assert.match(anim,/@keyframes fa-l-/);
 assert.match(anim,/@keyframes fa-w-/);
 assert.ok(!createAvatar('bot',{animated:true,traits:{...baseline,form:0}}).includes('fa-l-'));
});

test('motion timing varies per seed and activities add props, faces and their own motion',()=>{
 // Compare only the durations and delays, since class names embed a per-avatar id.
 const style=svg=>svg.match(/<style>[\s\S]*?<\/style>/)[0].match(/ -?\d+(\.\d+)?s/g).join('');
 const styles=new Set(Array.from({length:12},(_,i)=>style(createAvatar('m-'+i,{animated:true,traits:{...baseline}}))));
 assert.ok(styles.size>=11,'per-seed timings: '+styles.size);
 assert.equal(createAvatar('m-1',{animated:true}),createAvatar('m-1',{animated:true}));

 assert.deepEqual(activities.map(a=>a.id),['idle','working','thinking','idea','celebrate','help','resting']);
 const idle=createAvatar('act',{traits:{...baseline}});
 assert.equal(createAvatar('act',{activity:'nope',traits:{...baseline}}),idle);
 assert.ok(!idle.includes('data-part="activity"'));
 for(let form=0;form<options.form;form++){
  const seen=new Set();
  for(const {id} of activities.slice(1)){
   const svg=createAvatar('act',{activity:id,animated:true,traits:{form}});
   assert.match(svg,new RegExp(`data-activity="${id}"`));
   assert.ok(!/undefined|NaN|null/.test(svg));
   assert.equal((svg.match(/<g[ >]/g)||[]).length,(svg.match(/<\/g>/g)||[]).length);
   seen.add(svg);
  }
  assert.equal(seen.size,6,'form '+form);
 }
 // The face follows the activity unless the trait is overridden; other traits are untouched.
 const base=getTraits('act'),cele=getTraits('act',{},{activity:'celebrate'});
 assert.equal(cele.eyes,3);
 assert.deepEqual({...cele,eyes:0,mouth:0,pose:0},{...base,eyes:0,mouth:0,pose:0});
 assert.equal(getTraits('act',{eyes:6},{activity:'celebrate'}).eyes,6);
 assert.match(createAvatar('act',{activity:'resting',traits:{form:1}}),/data-mood="sleepy"/);
});

test('browser IIFE bundle exposes the identical dependency-free API',async()=>{
 const ctx={};
 runInNewContext(await readFile(new URL('../dist/fuli-avatar.browser.js',import.meta.url),'utf8'),ctx);
 assert.equal(ctx.FuliAvatar.VERSION,'1');
 assert.ok(Object.isFrozen(ctx.FuliAvatar));
 assert.equal(ctx.FuliAvatar.forms.length,8);
 for(let i=0;i<40;i++)assert.equal(ctx.FuliAvatar.createAvatar('bundle-'+i,{cyberpunk:i%2===0,animated:i%3===0}),createAvatar('bundle-'+i,{cyberpunk:i%2===0,animated:i%3===0}));
});

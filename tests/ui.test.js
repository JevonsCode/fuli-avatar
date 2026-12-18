import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import {webcrypto} from 'node:crypto';
import {
 createAvatar,getTraits,palettes,cyberPalettes,skins,eyeColors,hairColors,outfitColors,
 forms,cyberMods,eggs,activities,restStyle,regions,regionForCountry,options,partNames,nameDetails,nameFor,nameLocales,combinationCount,
} from '../dist/avatar.js';

async function setup(search='',ipCountry='CN'){
 const ids=new Map(),created=[];
 class Element{
  constructor(tag='div'){
   this.tag=tag;this.children=[];this.listeners={};this.style={};this.attrs={};
   this.checked=false;this.value='';this.innerHTML='';this.textContent='';this.hidden=false;
   this.classes=new Set();this.offsetWidth=0;created.push(this);
   this.classList={
    add:c=>this.classes.add(c),
    remove:c=>this.classes.delete(c),
    toggle:(c,on)=>on?this.classes.add(c):this.classes.delete(c),
   };
  }
  set id(v){this._id=v;ids.set(v,this);}
  get id(){return this._id;}
  append(...nodes){this.children.push(...nodes);}
  replaceChildren(...nodes){this.children=nodes;}
  setAttribute(k,v){this.attrs[k]=v;}
  getAttribute(k){return this.attrs[k]??null;}
  addEventListener(k,v){this.listeners[k]=v;}
  querySelector(){return new Element('button');}
  scrollIntoView(){}
  remove(){}
  click(){this.onclick?.({stopPropagation(){}});}
 }
 for(const id of [
  'logo','favicon','nav-toggle','sample-names','stage-card','stage-preview-wrap','avatar','rest-switch',
  'form-badge','cyber-badge','egg-badge','mini-64','mini-40','mini-24',
  'toggle-cyber','toggle-anim','activity-row','history-row','history-count','history-prev','history-next','avatar-name','name-locale','trait-summary',
  'seed','apply-seed','shuffle','copy-svg','download-svg','download-png','transparent','rounded','reset','status',
  'region-dropdown','region-trigger','region-label','region-menu',
  'panel-style','panel-face','panel-outfit','panel-cyber',
  'combination-count','gallery-region-note','filter-dropdown','filter-trigger','filter-label','filter-menu',
  'refresh-gallery','gallery','chat-preview','refresh-chat','dist-region-tag','dist-bars',
  'playground','copy-code','snippet'
 ]){
  const el=new Element();el.id=id;
 }
 ids.get('region-menu').hidden=true;
 ids.get('filter-menu').hidden=true;
 ids.get('snippet').textContent='import { createAvatar } from "./avatar.js";';
 const tabs=['style','face','outfit','cyber'].map(name=>{
  const b=new Element('button');b.className='tab';b.attrs['data-tab']=name;return b;
 });
 const miniSeeds=[
  ['fuli-bot',''],['fuli-tv',''],['fuli-mecha',''],['fuli-neko',''],['fuli-cyber','1'],['fuli-astro',''],['fuli-crown','']
 ].map(([s,cy])=>{
  const b=new Element('button');b.className='mini-seed';b.attrs['data-seed']=s;if(cy)b.attrs['data-cyber']=cy;return b;
 });
 const codeTabs=['basic','cyber','rust'].map(k=>{
  const b=new Element('button');b.className='code-tab';b.attrs['data-code']=k;return b;
 });
 const blobs=[],docListeners={};
 const document={
  addEventListener:(k,v)=>{docListeners[k]=v;},
  getElementById:id=>ids.get(id),
  createElement:tag=>new Element(tag),
  querySelectorAll:sel=>sel==='.tab'?tabs:sel==='.mini-seed'?miniSeeds:sel==='.code-tab'?codeTabs:[],
  body:new Element('body'),
 };
 const ui=await readFile(new URL('../dist/app.js',import.meta.url),'utf8');
 runInNewContext(ui.replace(/^import [\s\S]*?;\n/gm,''),{
  document,createAvatar,getTraits,palettes,cyberPalettes,skins,eyeColors,hairColors,outfitColors,
  forms,cyberMods,eggs,activities,restStyle,regions,regionForCountry,partNames,nameDetails,nameFor,nameLocales,combinationCount,
  Intl,AbortController,clearTimeout,
  fetch:async()=>({ok:true,json:async()=>({country:ipCountry})}),
  URLSearchParams,location:{search},crypto:webcrypto,Blob,
  URL:{createObjectURL:b=>{blobs.push(b);return 'blob:test';},revokeObjectURL(){}},
  navigator:{clipboard:{writeText:async()=>{}}},
  setTimeout:fn=>{fn();return 1;},
 });
 await new Promise(r=>setImmediate(r));
 return {ids,tabs,miniSeeds,codeTabs,created,blobs,docListeners};
}

test('Studio builds all 16 trait groups across 4 tabs, 18-card gallery, live chat & fresh random entry seed',async()=>{
 const {ids,created}=await setup('','JP');
 const second=await setup('','JP');
 assert.match(ids.get('seed').value,/^fuli-\d+-\d+$/);
 assert.notEqual(ids.get('seed').value,second.ids.get('seed').value);
 const groups=created.filter(e=>e.attrs.role==='group');
 assert.equal(groups.length,Object.keys(options).length);
 assert.equal(ids.get('gallery').children.length,18);
 assert.equal(ids.get('chat-preview').children.length,3);
 assert.equal(ids.get('region-label').textContent,'东亚地区');
 // Animated enabled by default -> stage avatar SVG includes keyframes
 assert.ok(ids.get('avatar').innerHTML.includes('<style>'));
});

test('gear pickers omit retired items and highlight later stable IDs correctly',async()=>{
 const {created,ids}=await setup('?seed=hello-fuli','CN');
 const group=prefix=>created.find(e=>e.attrs.role==='group'&&e.attrs['aria-label']?.startsWith(prefix)).children;
 const accessories=group('随身配饰'),mods=group('赛博义体');
 assert.equal(accessories.length,13);
 assert.equal(mods.length,6);
 assert.ok(!accessories.some(b=>b.textContent.includes('鼻梁创可贴')));
 assert.ok(!mods.some(b=>b.textContent.includes('合金下颌')));
 for(const [buttons,label,svg] of [[accessories,'街头棒球帽',/data-part="cap"/],[mods,'⚡ 浮游无人机',/data-cyber="6"/]]){
  const button=buttons.find(b=>b.textContent===label);
  button.click();
  assert.equal(button.getAttribute('aria-pressed'),'true');
  assert.equal(buttons.filter(b=>b.getAttribute('aria-pressed')==='true').length,1);
  assert.match(ids.get('avatar').innerHTML,svg);
 }
});

test('mobile navigation closes on selection and the rest switch follows the selected avatar',async()=>{
 const {ids,miniSeeds}=await setup('?seed=hello-fuli&region=east-asia&act=resting&rest=coffee');
 const nav=ids.get('nav-toggle'),swap=ids.get('rest-switch');
 nav.click();
 assert.equal(nav.getAttribute('aria-expanded'),'true');
 ids.get('region-trigger').click();
 assert.equal(nav.getAttribute('aria-expanded'),'false');
 assert.equal(swap.hidden,false);
 assert.equal(swap.textContent,'切换为睡觉');
 swap.click();
 assert.match(ids.get('avatar').innerHTML,/data-rest="sleep"/);
 assert.equal(swap.textContent,'切换为喝咖啡');
 swap.click();
 assert.match(ids.get('avatar').innerHTML,/data-rest="coffee"/);
 miniSeeds[2].click();
 assert.equal(swap.hidden,true);
 assert.match(ids.get('avatar').innerHTML,/data-rest="charge"/);
});

test('Cyberpunk switch, Motion switch, Robot presets and Custom Popover Dropdowns work smoothly',async()=>{
 const {ids,miniSeeds,codeTabs}=await setup('?seed=studio-test','CN');

 // Toggle motion OFF -> removes <style> keyframes
 ids.get('toggle-anim').click();
 assert.equal(ids.get('toggle-anim').getAttribute('aria-checked'),'false');
 assert.ok(!ids.get('avatar').innerHTML.includes('<style>'));

 // Toggle Cyberpunk ON -> activates cyber badge & stage dark frame
 ids.get('toggle-cyber').click();
 assert.equal(ids.get('toggle-cyber').getAttribute('aria-checked'),'true');
 assert.equal(ids.get('cyber-badge').hidden,false);

 // Click Robot preset `fuli-mecha` -> shows robot form badge
 miniSeeds[2].click();
 assert.equal(ids.get('form-badge').hidden,false);
 assert.match(ids.get('form-badge').textContent,/机甲守卫号/);

 // Open custom Region Popover Dropdown and select `africa`
 ids.get('region-trigger').click();
 assert.equal(ids.get('region-menu').hidden,false);
 ids.get('region-menu').children[6].click();
 assert.equal(ids.get('region-menu').hidden,true);
 assert.match(ids.get('gallery-region-note').textContent,/非洲地区/);

 // Open custom Gallery Filter Popover Dropdown and select `robot`
 ids.get('filter-trigger').click();
 assert.equal(ids.get('filter-menu').hidden,false);
 ids.get('filter-menu').children[3].click();
 assert.equal(ids.get('filter-label').textContent,'🤖 机器人小队');

 // Activity chips: one per activity; picking one adds its prop and shows it in the summary
 const chips=ids.get('activity-row').children;
 assert.equal(chips.length,activities.length);
 chips[3].click();
 assert.equal(chips[3].getAttribute('aria-pressed'),'true');
 assert.match(ids.get('avatar').innerHTML,/data-activity="idea"/);
 assert.ok(ids.get('trait-summary').textContent.includes(activities.find(a=>a.id==='idea').name));

 // Gallery cards carry different activities, so they do not move in lockstep
 const acts=new Set(ids.get('gallery').children.map(c=>(c.innerHTML.match(/data-activity="(\w+)"/)||[,'idle'])[1]));
 assert.ok(acts.size>=6,String([...acts]));

 // Resting: humans toggle sleep / coffee on a second click, robots charge
 ids.get('toggle-cyber').click();
 ids.get('seed').value='hello-fuli';
 ids.get('apply-seed').onclick();
 chips[6].click();
 const r1=ids.get('avatar').innerHTML.match(/data-rest="(\w+)"/)[1];
 chips[6].click();
 const r2=ids.get('avatar').innerHTML.match(/data-rest="(\w+)"/)[1];
 assert.ok(['sleep','coffee'].includes(r1)&&['sleep','coffee'].includes(r2)&&r1!==r2,r1+r2);

 // Recent history keeps up to 10 looks; clicking an older one restores it
 for(let i=0;i<12;i++)ids.get('shuffle').click();
 const hist=ids.get('history-row').children;
 assert.equal(hist.length,10);
 assert.equal(ids.get('history-count').textContent,'10/10');
 const before=ids.get('seed').value;
 hist[3].click();
 assert.notEqual(ids.get('seed').value,before);
 assert.equal(ids.get('history-row').children.length,10);

 // Clicking the header avatar loads that seed into the studio
 ids.get('logo').listeners.click({preventDefault(){}});
 assert.match(ids.get('seed').value,/^fuli-\d+-\d+$/);

 // Switch code tab to Rust/GPUI
 codeTabs[2].click();
 assert.match(ids.get('snippet').textContent,/GPUI/);
});

test('HTML uses ZERO native <select> elements, preserves hero spinning coloured sticks, and includes exact combination count',async()=>{
 const html=await readFile(new URL('../dist/index.html',import.meta.url),'utf8');
 assert.ok(!/<select[\s>]/i.test(html),'zero native <select> elements');
 assert.ok(!html.includes('小表情'));
 assert.ok(html.includes('专属面孔。'));
 assert.ok(html.includes('fuli-avatar.spin'));
 for(const col of ['#DCE2C9','#EBD3C6','#F0E3BC','#D2DEE6'])assert.ok(html.includes(col),col);
 assert.ok(html.includes(`<span id="combination-count">${combinationCount.toLocaleString('en-US')}</span>`));
});

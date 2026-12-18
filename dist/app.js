import {
 createAvatar,getTraits,palettes,cyberPalettes,skins,eyeColors,hairColors,outfitColors,
 forms,cyberMods,eggs,activities,restStyle,regions,regionForCountry,partNames,nameDetails,nameFor,nameLocales,combinationCount,
} from './avatar.js?v=20261205a';

const $=id=>document.getElementById(id);
function randomSeed(){return 'fuli-'+crypto.getRandomValues(new Uint32Array(2)).join('-');}

// Keep the hero ✳ spin continuous across reloads in this tab.
const SPIN_KEY='fuli-avatar.spin';
const heroSpinner=document.querySelector?.('.hero h1 i');
globalThis.addEventListener?.('pagehide',()=>{
 const effect=heroSpinner?.getAnimations?.()[0]?.effect;
 const progress=Number(effect?.getComputedTiming().progress),length=Number(effect?.getTiming().duration);
 if(!(progress>=0)||!(length>0))return;
 try{sessionStorage.setItem(SPIN_KEY,String(Math.round(progress*length)));}catch{}
});

const localeLabel={es:'ES · 西语名',zh:'ZH · 中文名',en:'EN · 英文名'};
const regionNames=Object.fromEntries(regions.map(r=>[r.id,r.name]));
const CHECK_SVG='<svg class="c-dd-check" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 8.5 3 3 6-6.5"/></svg>';

const params=new URLSearchParams(location.search);
let seed=params.get('seed')?.trim().slice(0,160)||randomSeed();
let cyberpunk=params.get('cyber')==='1';
let animated=params.get('anim')!=='0'; // Live motion enabled by default on Studio!
const ACTIVITY_ICON={idle:'🙂',working:'💻',thinking:'💭',idea:'💡',celebrate:'🎉',help:'🆘',resting:'💤'};
const ACTIVITY_IDS=activities.map(a=>a.id);
let activity=ACTIVITY_IDS.includes(params.get('act'))?params.get('act'):'idle';
const activityName=id=>activities.find(a=>a.id===id)?.name||'';
const REST_LABEL={sleep:'💤 睡觉',coffee:'☕ 喝咖啡',charge:'🔋 充电'};
const actionPaths={
 idle:'M14 8a6 6 0 1 1-12 0 6 6 0 0 1 12 0ZM5.5 6h.01M10.5 6h.01M5.5 9.2q2.5 3 5 0',
 working:'M3 3.5h10v7H3zM1 12.5h14',
 thinking:'M3.2 11 2.5 14l3.7-2H10a5 5 0 0 0 0-10H6a5 5 0 0 0-2.8 9ZM5 7h.01M8 7h.01M11 7h.01',
 idea:'M6 11c0-1.8-2.3-2.3-2.3-5a4.3 4.3 0 1 1 8.6 0C12.3 8.7 10 9.2 10 11ZM6.6 13.5h2.8',
 celebrate:'m2 14 2.7-8.3 5.6 5.6ZM9 5l1-3M12 7l2-1M6 1.5l.4 1M13 11l1.3.3',
 help:'M14 8a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM10.6 8a2.6 2.6 0 1 1-5.2 0 2.6 2.6 0 1 1 5.2 0ZM3.8 3.8l2.3 2.3M9.9 9.9l2.3 2.3M12.2 3.8 9.9 6.1M6.1 9.9l-2.3 2.3',
 sleep:'M12.8 9.7A5.8 5.8 0 0 1 6.3 2a5.9 5.9 0 1 0 6.5 7.7Z',
 coffee:'M2.5 5.5h8.2v5.1a2.6 2.6 0 0 1-2.6 2.6h-3a2.6 2.6 0 0 1-2.6-2.6ZM10.7 6h1.4a2.2 2.2 0 0 1 0 4.4h-1.4M5 1.4v1.8M8 1v2',
 charge:'M1.5 4.5h12v7h-12zM14 7h.8v2M8.3 5.7 6.6 8h2L7 10.3',
};
function actionLabel(icon,label){
 return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${actionPaths[icon]}"/></svg><span>${label}</span>`;
}
let rest=params.get('rest')==='coffee'||params.get('rest')==='sleep'?params.get('rest'):'';
const HISTORY_KEY='fuli-avatar:recent';
const HISTORY_MAX=10;
let logoSeed='';
let isTransparent=false;
let isRounded=true;
let overrides={};
let galleryFilter='all';
let galleryRound=0;
let chatRound=0;
const galleryBase=randomSeed();

// 1. Instant local timezone country inference + async IP lookup
function inferLocalCountry(){
 try{
  const tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';
  if(/^Asia\/(Shanghai|Chongqing|Harbin|Urumqi|Hong_Kong|Macau|Taipei)$/.test(tz))return 'CN';
  if(tz==='Asia/Tokyo')return 'JP';
  if(tz==='Asia/Seoul')return 'KR';
  if(tz==='Asia/Singapore')return 'SG';
  if(/^Asia\/(Kolkata|Calcutta|Karachi|Dhaka|Dubai|Riyadh)$/.test(tz))return 'IN';
  if(/^Europe\/(Madrid|Lisbon|Rome)$/.test(tz))return 'ES';
  if(/^America\/(Mexico_City|Sao_Paulo|Buenos_Aires|Bogota|Santiago|Lima)$/.test(tz))return 'MX';
  if(/^Africa\//.test(tz))return 'NG';
  if(/^(America|Europe|Australia)\//.test(tz))return 'US';
 }catch{}
 return '';
}

let detectedCountry=inferLocalCountry();
let detectedRegion=detectedCountry?regionForCountry(detectedCountry):'global';
let selectedRegionMode=params.get('region')||'auto';

function activeRegion(){
 return selectedRegionMode==='auto'?detectedRegion:selectedRegionMode;
}

// 2. Reusable Bespoke Custom Popover Dropdown (zero native <select>!)
const openDropdowns=new Set();
function closeAllDropdowns(){
 for(const close of openDropdowns)close();
 openDropdowns.clear();
}
document.addEventListener('click',()=>closeAllDropdowns());
const navToggle=$('nav-toggle');
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(navToggle.getAttribute('aria-expanded')==='true')navToggle.focus();
  closeAllDropdowns();
 }
});
navToggle.onclick=e=>{
 e.stopPropagation();
 const opening=navToggle.getAttribute('aria-expanded')!=='true';
 closeAllDropdowns();
 if(opening){
  navToggle.setAttribute('aria-expanded','true');
  openDropdowns.add(()=>navToggle.setAttribute('aria-expanded','false'));
 }
};

function createCustomDropdown({triggerId,menuId,labelId,getItems,getValue,onSelect}){
 const trigger=$(triggerId),menu=$(menuId),label=$(labelId);
 if(!trigger||!menu||!label)return {refresh(){}};

 const close=()=>{
  menu.hidden=true;
  trigger.setAttribute('aria-expanded','false');
 };
 const refresh=()=>{
  const cur=getValue();
  const items=getItems();
  const activeItem=items.find(i=>i.value===cur)||items[0];
  label.textContent=activeItem.shortLabel||activeItem.title;
  menu.replaceChildren();
  for(const item of items){
   const opt=document.createElement('button');
   opt.type='button';
   opt.className='c-dd-opt'+(item.value===cur?' is-selected':'');
   opt.setAttribute('role','option');
   opt.setAttribute('aria-selected',String(item.value===cur));
   opt.innerHTML=`<span class="c-dd-opt-main"><span class="c-dd-opt-title">${item.title}</span>${item.desc?`<span class="c-dd-opt-desc">${item.desc}</span>`:''}</span>${CHECK_SVG}`;
   opt.onclick=e=>{
    e.stopPropagation();
    closeAllDropdowns();
    onSelect(item.value);
   };
   menu.append(opt);
  }
 };

 trigger.onclick=e=>{
  e.stopPropagation();
  const isOpen=!menu.hidden;
  closeAllDropdowns();
  if(!isOpen){
   refresh();
   menu.hidden=false;
   trigger.setAttribute('aria-expanded','true');
   openDropdowns.add(close);
  }
 };

 refresh();
 return {refresh};
}

const REGION_DESC={
 global:'黄种人/白种人日常比例为主，兼顾多元肤色',
 'east-asia':'CN / JP / KR · 白皙与自然暖杏肌、柔黑摩卡发为主',
 'europe-na':'US / EU · 粉白肌与栗棕/亚麻金发、蓝绿瞳占比更高',
 'latam-med':'ES / BR / MX · 暖杏与阳光小麦肌、深棕黑发为主',
 'south-asia-mena':'IN / AE · 小麦与暖棕蜜糖肌、浓密黑棕发为主',
 africa:'NG / ZA / KE · 暖棕蜜糖与醇厚可可肌、柔黑卷发为主',
};

const regionDropdown=createCustomDropdown({
 triggerId:'region-trigger',
 menuId:'region-menu',
 labelId:'region-label',
 getValue:()=>selectedRegionMode,
 getItems:()=>{
  const rName=regionNames[detectedRegion]||'全球综合';
  return [
   {value:'auto',shortLabel:rName,title:`🌍 自动识别（${rName}）`,desc:'根据访问 IP 与本地时区自动贴合当地人群'},
   {value:'global',shortLabel:'全球综合',title:'🌐 全球综合（默认）',desc:REGION_DESC.global},
   {value:'east-asia',shortLabel:'东亚地区',title:'🏮 东亚地区',desc:REGION_DESC['east-asia']},
   {value:'europe-na',shortLabel:'欧美地区',title:'🗽 欧美地区',desc:REGION_DESC['europe-na']},
   {value:'latam-med',shortLabel:'拉美与南欧',title:'🌴 拉美与南欧',desc:REGION_DESC['latam-med']},
   {value:'south-asia-mena',shortLabel:'南亚与中东',title:'🕌 南亚与中东',desc:REGION_DESC['south-asia-mena']},
   {value:'africa',shortLabel:'非洲地区',title:'🌍 非洲地区',desc:REGION_DESC.africa},
  ];
 },
 onSelect:val=>{
  selectedRegionMode=val;
  syncRegionNotes();
  render(true);
  buildGallery();
  renderChatPreview();
  renderDistBars();
  announce(`已切换人群比例至：${regionNames[activeRegion()]||'全球综合'}。`);
 },
});

const FILTER_ITEMS=[
 {value:'all',shortLabel:'🎲 全部混合抽样',title:'🎲 全部混合抽样',desc:'按真实梯度概率自然抽取（含低概率机器人与彩蛋）'},
 {value:'human',shortLabel:'🙂 日常人类伙伴',title:'🙂 日常人类伙伴',desc:'100% 人类伙伴，适合常规团队与通讯录场景'},
 {value:'cyber',shortLabel:'⚡ 赛博朋克专题',title:'⚡ 赛博朋克专题',desc:'开启霓虹夜景、发光虹膜、赛博义体与仿生机体'},
 {value:'robot',shortLabel:'🤖 机器人小队',title:'🤖 机器人小队',desc:'集结服务机、复古显示器、仿生人、机甲与猫耳机'},
 {value:'egg',shortLabel:'✨ 稀有彩蛋图鉴',title:'✨ 稀有彩蛋图鉴',desc:'集中展示约 2% 概率的自然彩蛋装扮'},
];

const filterDropdown=createCustomDropdown({
 triggerId:'filter-trigger',
 menuId:'filter-menu',
 labelId:'filter-label',
 getValue:()=>galleryFilter,
 getItems:()=>FILTER_ITEMS,
 onSelect:val=>{
  galleryFilter=val;
  filterDropdown.refresh();
  buildGallery();
 },
});

function syncRegionNotes(){
 regionDropdown.refresh();
 const cur=activeRegion();
 const rName=regionNames[cur]||'全球综合';
 const note=$('gallery-region-note');
 if(note){
  note.textContent=`当前按 ${rName} 人群比例抽样`;
 }
 const distTag=$('dist-region-tag');
 if(distTag)distTag.textContent=rName;
}

async function detectIpRegion(){
 if(typeof fetch!=='function')return;
 const endpoints=[
  {url:'https://api.country.is/',parse:d=>d&&d.country},
  {url:'https://get.geojs.io/v1/ip/country.json',parse:d=>d&&d.country},
 ];
 for(const ep of endpoints){
  const ctrl=typeof AbortController!=='undefined'?new AbortController():null;
  const timer=ctrl?setTimeout(()=>ctrl.abort(),2500):null;
  try{
   const res=await fetch(ep.url,{signal:ctrl?.signal,cache:'no-store'});
   if(!res.ok)continue;
   const data=await res.json();
   const cc=String(ep.parse(data)||'').trim().toUpperCase();
   if(/^[A-Z]{2}$/.test(cc)){
    const prev=activeRegion();
    detectedCountry=cc;
    detectedRegion=regionForCountry(cc);
    syncRegionNotes();
    renderDistBars();
    if(selectedRegionMode==='auto'&&activeRegion()!==prev){
     render(false);
     buildGallery();
     renderChatPreview();
    }
    return;
   }
  }catch{
  }finally{
   if(timer)clearTimeout(timer);
  }
 }
}

$('seed').value=seed;
function announce(text){$('status').textContent=text;}

function paintLogo(){
 const s=randomSeed();
 logoSeed=s;
 const url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(createAvatar(s,{size:64,region:activeRegion()}));
 $('logo').src=url;
 $('logo').title=`今日门面：${nameDetails(s,{region:activeRegion()}).name}（点击放进工坊）`;
 $('favicon').href=url;
}

// 3. 4-Tab Customizer Schema covering all 15 trait dimensions!
const GROUPS={
 style:[
  {key:'form',title:'角色机体',type:'chips',items:partNames.form},
  {key:'hair',title:'发型',type:'chips',items:partNames.hair},
  {key:'hairColor',title:'发色',type:'swatches',items:hairColors.map(c=>({name:c.name,hex:c.base}))},
  {key:'pose',title:'头部姿态',type:'chips',items:partNames.pose},
  {key:'palette',title:'背景底色',type:'swatches',items:palettes.map((c,i)=>({name:`${c.name} / ${cyberPalettes[i].name}`,hex:c.bg,cyberHex:cyberPalettes[i].bg}))},
 ],
 face:[
  {key:'skin',title:'肤色',type:'swatches',items:skins.map(c=>({name:c.name,hex:c.base}))},
  {key:'eyeColor',title:'瞳色',type:'swatches',items:eyeColors.map(c=>({name:c.name,hex:c.hex}))},
  {key:'eyes',title:'眼型与电子眼情绪',type:'chips',items:partNames.eyes},
  {key:'brows',title:'眉型',type:'chips',items:partNames.brows},
  {key:'mouth',title:'嘴型表情',type:'chips',items:partNames.mouth},
 ],
 outfit:[
  {key:'outfit',title:'服装',type:'chips',items:partNames.outfit},
  {key:'outfitColor',title:'服装主色',type:'swatches',items:outfitColors.map(c=>({name:c.name,hex:c.hex}))},
  {key:'outfitAccent',title:'领口 / 配饰点缀色',type:'swatches',items:outfitColors.map(c=>({name:c.name,hex:c.hex}))},
  {key:'accessory',title:'随身配饰',type:'chips',items:partNames.accessory},
 ],
 cyber:[
  {key:'cyber',title:'赛博义体',type:'chips',items:partNames.cyber},
  {key:'egg',title:'稀有彩蛋',type:'chips',items:partNames.egg},
 ],
};

const controls=new Map();
let paletteButtons=[];

function buildPanels(){
 // Top banner inside Cyber tab for quick 1-click cyber mode switch
 const cyberPanel=$('panel-cyber');
 if(cyberPanel){
  const banner=document.createElement('div');
  banner.className='cyber-banner';
  banner.innerHTML='<div><strong>⚡ 赛博朋克义体实验室</strong><span>一键切换霓虹暗夜底色、双环发光虹膜、机能服灯带与义体组件</span></div><button type="button" id="cyber-banner-btn">切换赛博模式</button>';
  cyberPanel.append(banner);
  banner.querySelector('button')?.addEventListener('click',()=>setCyberpunk(!cyberpunk));
 }

 for(const [tabName,groups] of Object.entries(GROUPS)){
  const container=$('panel-'+tabName);
  for(const g of groups){
   const wrap=document.createElement('div');
   wrap.className='control-group';
   const head=document.createElement('div');
   head.className='group-head';
   const title=document.createElement('span');
   title.className='group-title';title.textContent=g.title;
   const val=document.createElement('span');
   val.className='group-val';
   head.append(title,val);
   wrap.append(head);

   const grid=document.createElement('div');
   grid.className=g.type==='swatches'?'swatch-grid':'chip-grid';
   grid.setAttribute('role','group');
   grid.setAttribute('aria-label',g.title);

   const buttons=[];
   g.items.forEach((item,idx)=>{
    const btn=document.createElement('button');
    btn.type='button';
    if(g.type==='swatches'){
     btn.className='swatch';
     btn.style.background=item.hex;
     btn.title=item.name;
     btn.setAttribute('aria-label',item.name);
    }else{
     btn.className='chip';
     const prefix=g.key==='egg'&&idx>0?'✨ ':g.key==='form'&&idx>0?'🤖 ':g.key==='cyber'&&idx>0?'⚡ ':'';
     btn.textContent=prefix+item;
    }
    btn.onclick=()=>{
     overrides[g.key]=idx;
     if(g.key==='form'&&idx>0)overrides.egg=0;
     if(g.key==='egg'&&idx>0&&overrides.form>0)overrides.form=0;
     render(false);
    };
    buttons[idx]=btn;
    grid.append(btn);
   });
   if(g.key==='palette')paletteButtons=buttons.map((b,i)=>({btn:b,light:palettes[i].bg,dark:cyberPalettes[i].bg}));
   wrap.append(grid);
   container.append(wrap);
   controls.set(g.key,{val,buttons,names:g.type==='swatches'?g.items.map(i=>i.name):g.items});
  }
 }
}

document.querySelectorAll('.tab').forEach(btn=>{
 btn.onclick=()=>{
  const target=btn.getAttribute('data-tab');
  document.querySelectorAll('.tab').forEach(b=>{
   const on=b===btn;
   b.classList.toggle('is-active',on);
   b.setAttribute('aria-selected',String(on));
  });
  for(const name of Object.keys(GROUPS)){
   const el=$('panel-'+name);
   const on=name===target;
   el.hidden=!on;
   el.classList.toggle('is-active',on);
  }
 };
});

function currentConfig(size=256,animOverride=animated){
 return {
  size,
  region:activeRegion(),
  cyberpunk,
  animated:animOverride,
  activity,
  rest,
  traits:overrides,
  transparent:isTransparent,
  rounded:isRounded,
 };
}

function syncSwitchButtons(){
 const cyBtn=$('toggle-cyber'),anBtn=$('toggle-anim'),trBtn=$('transparent'),rdBtn=$('rounded'),stCard=$('stage-card');
 if(cyBtn)cyBtn.setAttribute('aria-checked',String(cyberpunk));
 if(anBtn)anBtn.setAttribute('aria-checked',String(animated));
 if(trBtn){trBtn.setAttribute('aria-checked',String(isTransparent));trBtn.classList.toggle('is-on',isTransparent);}
 if(rdBtn){rdBtn.setAttribute('aria-checked',String(isRounded));rdBtn.classList.toggle('is-on',isRounded);}
 if(stCard)stCard.classList.toggle('is-cyber',cyberpunk);
 for(const p of paletteButtons)p.btn.style.background=cyberpunk?p.dark:p.light;
}

function render(animate=false){
 syncSwitchButtons();
 const reg=activeRegion();
 const t=getTraits(seed,overrides,{region:reg,cyberpunk,activity,rest});
 const who=nameDetails(seed,{region:reg});
 const frame=$('avatar');
 syncActivityChips();
 frame.classList.toggle('is-transparent',isTransparent);
 frame.classList.toggle('is-square',!isRounded);
 frame.innerHTML=createAvatar(seed,currentConfig(256));
 frame.classList.remove('pop');
 if(animate&&animated){
  void frame.offsetWidth;
  frame.classList.add('pop');
 }

 // Update multi-size live clarity strip (64px, 40px, 24px)
 const m64=$('mini-64'),m40=$('mini-40'),m24=$('mini-24');
 if(m64)m64.innerHTML=createAvatar(seed,currentConfig(64));
 if(m40)m40.innerHTML=createAvatar(seed,currentConfig(40,false));
 if(m24)m24.innerHTML=createAvatar(seed,currentConfig(24,false));

 // Badges
 const formBadge=$('form-badge'),cyberBadge=$('cyber-badge'),eggBadge=$('egg-badge');
 if(formBadge){
  if(t.form>0){formBadge.textContent='🤖 '+partNames.form[t.form];formBadge.hidden=false;}
  else formBadge.hidden=true;
 }
 if(cyberBadge)cyberBadge.hidden=!(cyberpunk||t.cyber>0);
 if(eggBadge){
  const showEgg=t.egg>0&&(t.form===0||t.form===3);
  if(showEgg){eggBadge.textContent='✨ 彩蛋 · '+partNames.egg[t.egg];eggBadge.hidden=false;}
  else eggBadge.hidden=true;
 }

 const lead=t.form>0&&t.form!==3?partNames.form[t.form]:partNames.hair[t.hair];
 // Pod robots wear their own chassis and only show the halo / drone cyber mods, so list just what is drawn.
 const pod=t.form>0&&t.form!==3;
 const restNow=activity==='resting'?restStyle(seed,currentConfig()):'';
 const doing=activity==='idle'?'':' · '+(restNow?REST_LABEL[restNow]:ACTIVITY_ICON[activity]+activityName(activity));
 const meta=(pod
  ?`${lead} · ${partNames.eyes[t.eyes]}${t.cyber===5||t.cyber===6?' · ⚡'+partNames.cyber[t.cyber]:''}`
  :`${lead} · ${partNames.eyes[t.eyes]} · ${partNames.outfit[t.outfit]}${t.cyber?' · ⚡'+partNames.cyber[t.cyber]:''}${t.accessory?' · '+partNames.accessory[t.accessory]:''}`)+doing;
 frame.setAttribute('aria-label',`${who.name} 的头像：${meta}`);
 $('avatar-name').textContent=who.name;
 $('avatar-name').title=who.name;
 $('name-locale').textContent=localeLabel[who.locale];
 $('trait-summary').textContent=meta;
 $('trait-summary').title=meta;

 pushHistory();
 renderHistory();

 for(const [key,ctrl] of controls.entries()){
  const active=t[key];
  ctrl.val.textContent=ctrl.names[active]||'';
  ctrl.buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
 }
}

function setCyberpunk(on){
 cyberpunk=Boolean(on);
 render(true);
 if(galleryFilter==='all')buildGallery();
 renderChatPreview();
 announce(cyberpunk?'⚡ 已开启赛博朋克模式：霓虹夜景、发光虹膜与义体已激活。':'已切回柔和日常模式。');
}

function setAnimated(on){
 animated=Boolean(on);
 render(false);
 buildGallery(false);
 renderChatPreview();
 announce(animated?'✨ 已开启 SVG 微动效（导出 SVG 同样保留动效）。':'已关闭动效，输出纯静态矢量图。');
}

// Activity chips (works for humans and robots alike).
const activityButtons=[];
function buildActivityRow(){
 const row=$('activity-row');
 if(!row)return;
 for(const a of activities){
  const btn=document.createElement('button');
  btn.type='button';
  btn.className='chip';
  btn.setAttribute('aria-label',a.name);
  btn.title=a.name;
  btn.innerHTML=actionLabel(a.id==='resting'?'sleep':a.id,a.short);
  btn.onclick=()=>setActivity(a.id);
  activityButtons.push({btn,id:a.id});
  row.append(btn);
 }
}
function syncActivityChips(){
 const style=restStyle(seed,{...currentConfig(),activity:'resting'});
 const resting=activity==='resting';
 const swap=$('rest-switch');
 swap.hidden=!resting||style==='charge';
 swap.textContent=style==='coffee'?'切换为睡觉':'切换为喝咖啡';
 for(const {btn,id} of activityButtons){
  btn.setAttribute('aria-pressed',String(id===activity));
  // The rest chip names how this avatar rests: humans sleep or drink coffee, robots charge.
  if(id==='resting'){
   const label=style==='charge'?'充电':resting?(style==='coffee'?'喝咖啡':'睡觉'):'休息';
   btn.innerHTML=actionLabel(resting||style==='charge'?style:'sleep',label);
   btn.setAttribute('aria-label',label);
   btn.title=resting&&style!=='charge'?'再点一次可在睡觉与喝咖啡之间切换':label;
  }
 }
}
$('rest-switch').onclick=()=>setActivity('resting');
function setActivity(id){
 const next=ACTIVITY_IDS.includes(id)?id:'idle';
 const current=restStyle(seed,{...currentConfig(),activity:'resting'});
 // Clicking the active rest chip again swaps sleep and coffee (robots keep charging).
 if(next==='resting'&&activity==='resting'&&current!=='charge')rest=current==='sleep'?'coffee':'sleep';
 activity=next;
 render();
 const label=activity==='resting'?REST_LABEL[restStyle(seed,currentConfig())]:ACTIVITY_ICON[activity]+' '+activityName(activity);
 announce(activity==='idle'?'已回到日常待机。':`正在「${label}」${animated?'':'（开启呼吸动效可看到动作）'}。`);
}

// Recent avatars: the last 10 looks shown on the stage, kept in localStorage so they survive reloads.
function loadHistory(){
 try{
  const list=JSON.parse(globalThis.localStorage?.getItem(HISTORY_KEY)||'[]');
  return Array.isArray(list)?list.filter(h=>h&&typeof h.seed==='string').slice(0,HISTORY_MAX):[];
 }catch{return [];}
}
let history=loadHistory();
const snapshot=()=>({seed,cyberpunk,activity,rest,overrides:{...overrides}});
const sameLook=(a,b)=>a.seed===b.seed&&a.cyberpunk===b.cyberpunk&&a.activity===b.activity&&(a.rest||'')===(b.rest||'')&&JSON.stringify(a.overrides||{})===JSON.stringify(b.overrides||{});
function pushHistory(){
 const cur=snapshot();
 if(history[0]&&sameLook(history[0],cur))return;
 // Fine-tuning the same seed updates its entry instead of filling the list.
 history=[cur,...history.filter(h=>h.seed!==cur.seed)].slice(0,HISTORY_MAX);
 try{globalThis.localStorage?.setItem(HISTORY_KEY,JSON.stringify(history));}catch{}
}
function restoreLook(h){
 seed=h.seed;
 cyberpunk=Boolean(h.cyberpunk);
 activity=ACTIVITY_IDS.includes(h.activity)?h.activity:'idle';
 rest=h.rest||'';
 overrides=h.overrides&&typeof h.overrides==='object'?{...h.overrides}:{};
 $('seed').value=seed;
 render(true);
 announce(`已切回 ${nameDetails(seed,{region:activeRegion()}).name}。`);
}
function renderHistory(){
 const box=$('history-row');
 if(!box)return;
 box.replaceChildren();
 const reg=activeRegion();
 history.forEach((h,i)=>{
  const btn=document.createElement('button');
  btn.type='button';
  btn.className='history-item'+(i===0?' is-current':'');
  const who=nameDetails(h.seed,{region:reg}).name;
  btn.title=i===0?`${who}（当前）`:`切回 ${who}`;
  btn.setAttribute('aria-label',btn.title);
  btn.innerHTML=createAvatar(h.seed,{size:32,region:reg,cyberpunk:Boolean(h.cyberpunk),activity:h.activity,rest:h.rest,traits:h.overrides||{}});
  btn.onclick=()=>{if(i>0)restoreLook(h);};
  box.append(btn);
 });
 const label=$('history-count');
 if(label)label.textContent=`${history.length}/${HISTORY_MAX}`;
 if(box.scrollTo)box.scrollTo({left:0});
 syncHistoryNav();
}
// Arrow buttons appear only when the strip overflows, and hide at either end.
function syncHistoryNav(){
 const box=$('history-row'),prev=$('history-prev'),next=$('history-next');
 if(!box||!prev||!next)return;
 const max=(box.scrollWidth||0)-(box.clientWidth||0);
 prev.hidden=!(max>1&&box.scrollLeft>1);
 next.hidden=!(max>1&&box.scrollLeft<max-1);
}
function scrollHistory(dir){
 const box=$('history-row');
 box?.scrollBy?.({left:dir*Math.max(80,(box.clientWidth||0)*.7),behavior:'smooth'});
}
if($('history-prev'))$('history-prev').onclick=()=>scrollHistory(-1);
if($('history-next'))$('history-next').onclick=()=>scrollHistory(1);
$('history-row')?.addEventListener('scroll',syncHistoryNav);
globalThis.addEventListener?.('resize',syncHistoryNav);

$('toggle-cyber').onclick=()=>setCyberpunk(!cyberpunk);
$('toggle-anim').onclick=()=>setAnimated(!animated);
$('transparent').onclick=()=>{isTransparent=!isTransparent;render(false);};
$('rounded').onclick=()=>{isRounded=!isRounded;render(false);};

function changeSeed(next,forceCyber=null){
 seed=(next||'').trim()||randomSeed();
 overrides={};
 rest='';
 if(forceCyber!==null)cyberpunk=forceCyber;
 $('seed').value=seed;
 render(true);
 const t=getTraits(seed,{},{region:activeRegion(),cyberpunk,activity});
 if(t.form>0)announce(`🤖 已载入机体「${partNames.form[t.form]}」· ${nameDetails(seed,{region:activeRegion()}).name}`);
 else if(t.egg>0)announce(`🎉 触发稀有彩蛋「${partNames.egg[t.egg]}」！相同 seed 可永久复现。`);
 else announce(`已切换至 ${nameDetails(seed,{region:activeRegion()}).name}（相同 seed 永久一致）。`);
}

$('apply-seed').onclick=()=>changeSeed($('seed').value);
$('seed').addEventListener('keydown',e=>{if(e.key==='Enter')changeSeed($('seed').value);});
$('seed').addEventListener('change',()=>changeSeed($('seed').value));
document.querySelectorAll('.mini-seed').forEach(btn=>{
 btn.onclick=()=>{
  const s=btn.getAttribute('data-seed');
  const cy=btn.getAttribute('data-cyber');
  changeSeed(s,cy==='1'?true:null);
 };
});

const shuffle=()=>changeSeed(randomSeed());

// The header avatar is a real seed too: clicking it loads that look into the studio.
$('logo').addEventListener('click',e=>{
 e.preventDefault?.();
 if(!logoSeed)return;
 changeSeed(logoSeed);
 $('playground').scrollIntoView?.({behavior:'smooth',block:'start'});
});
$('shuffle').onclick=shuffle;

document.addEventListener('keydown',e=>{
 if(e.key!=='r'&&e.key!=='R')return;
 if(e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(e.target?.tagName||''))return;
 shuffle();
});

$('reset').onclick=()=>{
 overrides={};
 activity='idle';
 rest='';
 isTransparent=false;
 isRounded=true;
 render(true);
 announce('已恢复当前 seed 的原始搭配。');
};

// 4. Expanded 18-Card Gallery Wall with Custom Filter Modes!
function buildGallery(advanceRound=true){
 const grid=$('gallery');
 const reg=activeRegion();
 const round=advanceRound?galleryRound++:Math.max(0,galleryRound-1);
 grid.replaceChildren();
 for(let i=0;i<18;i++){
  const s=`${galleryBase}-${round}-${i}`;
  const isCyberCard=galleryFilter==='cyber'||(galleryFilter==='all'&&cyberpunk);
  let cardOverrides={};
  if(galleryFilter==='human')cardOverrides={form:0,egg:0};
  else if(galleryFilter==='robot')cardOverrides={form:(i%6)+1,egg:0};
  else if(galleryFilter==='egg')cardOverrides={form:0,egg:(i%6)+1};

  // Spread every activity across the wall so the cards never move in lockstep.
  const cardAct=ACTIVITY_IDS[(i*5+round*3)%ACTIVITY_IDS.length];
  const t=getTraits(s,cardOverrides,{region:reg,cyberpunk:isCyberCard,activity:cardAct});
  const who=nameDetails(s,{region:reg});
  const card=document.createElement('button');
  card.type='button';
  card.className='g-card'+(t.egg>0&&t.form===0?' is-egg':isCyberCard?' is-cyber':'');
  card.setAttribute('aria-label',`选择 ${who.name}`);
  card.innerHTML=createAvatar(s,{size:190,region:reg,cyberpunk:isCyberCard,animated,activity:cardAct,traits:cardOverrides});

  if(t.form>0){
   const tag=document.createElement('span');
   tag.className='g-card-tag '+(isCyberCard?'cyber':'bot');
   tag.textContent='🤖 '+partNames.form[t.form];
   card.append(tag);
  }else if(t.egg>0){
   const tag=document.createElement('span');
   tag.className='g-card-tag egg';
   tag.textContent='✨ '+partNames.egg[t.egg];
   card.append(tag);
  }else if(isCyberCard&&t.cyber>0){
   const tag=document.createElement('span');
   tag.className='g-card-tag cyber';
   tag.textContent='⚡ '+partNames.cyber[t.cyber];
   card.append(tag);
  }

  const name=document.createElement('span');
  name.className='g-name';name.textContent=who.name;
  const meta=document.createElement('span');
  const lead=t.form>0&&t.form!==3?partNames.form[t.form]:partNames.hair[t.hair];
  meta.className='g-meta';meta.textContent=`${lead} · ${t.form>0&&t.form!==3?partNames.eyes[t.eyes]:partNames.outfit[t.outfit]}${cardAct==='idle'?'':' · '+ACTIVITY_ICON[cardAct]}`;
  card.append(name,meta);
  card.onclick=()=>{
   seed=s;
   cyberpunk=isCyberCard;
   activity=cardAct;
   rest='';
   overrides={...cardOverrides};
   $('seed').value=seed;
   render(true);
   $('playground').scrollIntoView?.({behavior:'smooth',block:'start'});
  };
  grid.append(card);
 }
}
$('refresh-gallery').onclick=()=>buildGallery(true);

// 5. Live Product Chat Preview & Demographic Probability Breakdown!
const CHAT_LINES=[
 {role:'架构 Agent',activity:'working',msg:'已把 SQLite WAL 索引压缩到 14 MiB，冷启动耗时 8.4ms，随时可以合入主干。'},
 {role:'巡检机器人',form:1,activity:'celebrate',msg:'已完成全量 17 项视觉与确定性回归检查，零异常波动，夜间守护就绪。'},
 {role:'设计伙伴',activity:'idea',msg:'新一批头像的色彩对比度与 24px 侧边栏缩略图都核对过了，点击我们任意一位就能微调。'},
];

function renderChatPreview(){
 const box=$('chat-preview');
 if(!box)return;
 const reg=activeRegion();
 box.replaceChildren();
 CHAT_LINES.forEach((item,idx)=>{
  const s=`fuli-chat-${chatRound}-${idx}`;
  const tr=item.form?{form:item.form}:{};
  const who=nameDetails(s,{region:reg});
  const row=document.createElement('div');
  row.className='chat-row';
  row.innerHTML=`<div class="chat-av">${createAvatar(s,{size:84,region:reg,cyberpunk,animated,activity:item.activity,traits:tr})}</div>`+
   `<div class="chat-body"><div class="chat-top"><strong>${who.name}</strong><span class="chat-role">${item.role}</span></div>`+
   `<p class="chat-msg">${item.msg}</p></div>`;
  row.onclick=()=>{
   seed=s;overrides={...tr};activity=item.activity||'idle';rest='';$('seed').value=seed;render(true);
   $('playground').scrollIntoView?.({behavior:'smooth',block:'start'});
  };
  box.append(row);
 });
}
const refreshChatBtn=$('refresh-chat');
if(refreshChatBtn)refreshChatBtn.onclick=()=>{chatRound++;renderChatPreview();};

const SKIN_WEIGHTS_VIEW={
 global:[30,18,26,13,8,5],
 'east-asia':[42,8,37,10,2,1],
 'europe-na':[22,35,16,11,9,7],
 'latam-med':[14,12,28,26,13,7],
 'south-asia-mena':[8,5,22,32,24,9],
 africa:[4,4,7,13,34,38],
};

function renderDistBars(){
 const box=$('dist-bars');
 if(!box)return;
 const reg=activeRegion();
 const sw=SKIN_WEIGHTS_VIEW[reg]||SKIN_WEIGHTS_VIEW.global;
 const skinSegs=skins.map((s,i)=>`<div class="sb-seg" style="width:${sw[i]}%;background:${s.base}" title="${s.name} ${sw[i]}%"></div>`).join('');
 const skinLeg=skins.map((s,i)=>`<span class="dl-item"><i class="dl-dot" style="background:${s.base}"></i>${s.name} ${sw[i]}%</span>`).join('');

 box.innerHTML=`
  <div>
   <div class="dist-group-title"><strong>当前地区肤色抽样分布</strong><span>自动响应 IP / 地区切换</span></div>
   <div class="stacked-bar">${skinSegs}</div>
   <div class="dist-legend">${skinLeg}</div>
  </div>
  <div>
   <div class="dist-group-title"><strong>稀有度金字塔（普通高频 → 彩蛋稀有）</strong><span>确定性哈希</span></div>
   <div class="stacked-bar">
    <div class="sb-seg" style="width:64%;background:#2F5D46" title="日常百搭发型与自然发色 64%"></div>
    <div class="sb-seg" style="width:26%;background:#6E8CA3" title="人气风格款式 26%"></div>
    <div class="sb-seg" style="width:5%;background:#D4999B" title="个性低频发型与潮色 5%"></div>
    <div class="sb-seg" style="width:3%;background:#38BDF8" title="6 类机器人机体 3%"></div>
    <div class="sb-seg" style="width:2%;background:#ECC154" title="稀有彩蛋款 2%"></div>
   </div>
   <div class="dist-legend">
    <span class="dl-item"><i class="dl-dot" style="background:#2F5D46"></i>日常自然 64%</span>
    <span class="dl-item"><i class="dl-dot" style="background:#6E8CA3"></i>常见人气 26%</span>
    <span class="dl-item"><i class="dl-dot" style="background:#D4999B"></i>个性潮款 5%</span>
    <span class="dl-item"><i class="dl-dot" style="background:#38BDF8"></i>机器人 3%</span>
    <span class="dl-item"><i class="dl-dot" style="background:#ECC154"></i>稀有彩蛋 2%</span>
   </div>
  </div>`;
}

// 6. Code Tabs & Exports
const CODE_SNIPPETS={
 basic:`import { createAvatar, nameFor } from './avatar.js';

// 同一颗 seed 永远生成同一张面孔，传入国家码自动贴合当地人群比例
const svg = createAvatar('agent-001', {
  size: 256,
  region: 'CN',      // 'CN' | 'US' | 'JP' | 'ES' | 'NG' | 'global'
  cyberpunk: false,  // 一键切换赛博朋克义体与霓虹夜景
  animated: true,    // 呼吸、眨眼节奏按 seed 错开，不会整齐划一
  activity: 'working', // 'idle' | 'working' | 'thinking' | 'idea' | 'celebrate' | 'help' | 'resting'
});
const name = nameFor('agent-001', { region: 'CN' });`,
 cyber:`import { createAvatar } from './avatar.js';

// 开启赛博朋克模式 + 呼吸眨眼动效，或指定特定机器人机体 (form: 1..6)
const cyberBotSvg = createAvatar('fuli-mecha', {
  size: 256,
  cyberpunk: true,
  animated: true,
  traits: { form: 4, cyber: 5 }, // 4=机甲守卫号, 5=全息光环
});`,
 rust:`// Rust / GPUI 桌面端：直接内嵌静态预设或通过无依赖 SVG 渲染管线加载
// fuli-avatar 输出纯标准无外链 SVG（静态约 1.8 KB），可直接交给 resvg / GPUI svg() 渲染：
let avatar_svg = generate_or_load_avatar_svg(bot_session_id);
div().size(px(40.)).rounded(px(12.)).child(svg().path(avatar_svg))`,
};

document.querySelectorAll('.code-tab').forEach(tab=>{
 tab.onclick=()=>{
  document.querySelectorAll('.code-tab').forEach(t=>t.classList.toggle('is-active',t===tab));
  const k=tab.getAttribute('data-code');
  if(CODE_SNIPPETS[k])$('snippet').textContent=CODE_SNIPPETS[k];
 };
});

function download(blob,ext){
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;
 a.download='fuli-avatar-'+seed.replace(/[^a-zA-Z0-9_-]/g,'-').slice(0,48)+'.'+ext;
 document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}

$('copy-svg').onclick=async()=>{
 const svg=createAvatar(seed,currentConfig(1024));
 try{
  await navigator.clipboard.writeText(svg);
  announce(animated?'带呼吸动效的 SVG 代码已复制到剪贴板。':'SVG 代码已复制到剪贴板。');
 }catch{
  announce('复制失败，请直接使用“下载 SVG”。');
 }
};

$('download-svg').onclick=()=>{
 const svg=createAvatar(seed,currentConfig(1024));
 download(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}),'svg');
 announce('已下载 1024px SVG（可无损缩放）。');
};

$('download-png').onclick=async()=>{
 const btn=$('download-png');btn.disabled=true;
 try{
  const svg=createAvatar(seed,currentConfig(1024,false));
  const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
  try{
   const img=new Image();
   await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src=url;});
   const canvas=document.createElement('canvas');canvas.width=canvas.height=1024;
   canvas.getContext('2d').drawImage(img,0,0,1024,1024);
   const blob=await new Promise(res=>canvas.toBlob(res,'image/png'));
   if(!blob)throw Error('PNG export failed');
   download(blob,'png');
   announce('已下载 1024 × 1024 PNG。');
  }finally{URL.revokeObjectURL(url);}
 }catch{
  announce('PNG 导出失败，请重试或下载 SVG。');
 }finally{btn.disabled=false;}
};

$('copy-code').onclick=async()=>{
 try{
  await navigator.clipboard.writeText($('snippet').textContent);
  $('copy-code').textContent='已复制 ✓';
  setTimeout(()=>{$('copy-code').textContent='复制代码';},1600);
 }catch{}
};

$('combination-count').textContent=combinationCount.toLocaleString('en-US');
function sampleNames(){
 const order=[...nameLocales].map(l=>[crypto.getRandomValues(new Uint32Array(1))[0],l]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 $('sample-names').textContent=order.map(l=>nameFor(randomSeed(),{locales:[l]})).join('、')+'……';
}

syncRegionNotes();
buildPanels();
buildActivityRow();
sampleNames();
paintLogo();
render(false);
buildGallery();
renderChatPreview();
renderDistBars();
detectIpRegion();

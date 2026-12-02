// 2+4-A Outlineless Flat-Chibi colour system, Cyberpunk neon-night palettes, Robot chassis & Region presets.

export const PALETTES=[
 {name:'鼠尾草绿',bg:'#C6D5BF'},
 {name:'暖陶珊瑚',bg:'#E3A387'},
 {name:'雾霭灰蓝',bg:'#9EB5C8'},
 {name:'杏仁暖沙',bg:'#F1D6AD'},
 {name:'燕麦柔白',bg:'#E8E1D5'},
 {name:'灰粉玫瑰',bg:'#E5C2C2'},
 {name:'丁香雾紫',bg:'#CCC6DC'},
 {name:'海盐薄荷',bg:'#BFDAD4'},
];

// 8 Cyberpunk night backdrops paired with dual neon accents (used when `cyberpunk: true`).
export const CYBER_PALETTES=[
 {name:'霓虹深靛',bg:'#151B2E',neon:'#36F3E2',neon2:'#FF4D9D'},
 {name:'赛博暮紫',bg:'#211634',neon:'#FF54B0',neon2:'#47E8FF'},
 {name:'矩阵暗青',bg:'#12242B',neon:'#46F5A8',neon2:'#3CE2FF'},
 {name:'夜城碳蓝',bg:'#1A2036',neon:'#5EEAD4',neon2:'#FBBF24'},
 {name:'合成波紫',bg:'#291836',neon:'#FF7A45',neon2:'#38BDF8'},
 {name:'黑曜钛灰',bg:'#1B222C',neon:'#38E8FF',neon2:'#A78BFA'},
 {name:'深潜荧光',bg:'#132630',neon:'#2DD4BF',neon2:'#F472B6'},
 {name:'星骸暗紫',bg:'#1E1938',neon:'#C084FC',neon2:'#34D399'},
];

// 6 warm, natural human skin tones.
export const SKINS=[
 {name:'白皙瓷肌',base:'#FADEC4',shade:'#E6BE9C',nose:'#D6A480',mouth:'#864E3D',blush:'#F29B89'},
 {name:'柔和粉白',base:'#F7D4BF',shade:'#E1B399',nose:'#D19A7F',mouth:'#854C40',blush:'#EE9388'},
 {name:'自然暖杏',base:'#EEC29E',shade:'#D6A27A',nose:'#C28A62',mouth:'#784334',blush:'#E48876'},
 {name:'阳光小麦',base:'#DFAA7E',shade:'#C48A5E',nose:'#B0754B',mouth:'#69392B',blush:'#D77A68'},
 {name:'暖棕蜜糖',base:'#BE8963',shade:'#A06C48',nose:'#8C5938',mouth:'#552C20',blush:'#B66453'},
 {name:'醇厚可可',base:'#8D5C40',shade:'#6F432B',nose:'#5C3520',mouth:'#3E1F16',blush:'#954A3D'},
];

// 6 rich iris colours (with cyber glow counterparts when cyberpunk=true).
export const EYE_COLORS=[
 {name:'浓醇深棕',hex:'#3C2822',cyber:'#36F3E2'},
 {name:'曜石炭黑',hex:'#262830',cyber:'#FF54B0'},
 {name:'琥珀榛果',hex:'#5E3E29',cyber:'#FFB838'},
 {name:'雾海深蓝',hex:'#334E68',cyber:'#47C8FF'},
 {name:'苔原灰绿',hex:'#38574A',cyber:'#46F5A8'},
 {name:'暖金蜜茶',hex:'#7A542E',cyber:'#C084FC'},
];

// 12 hair palettes (0-5 natural everyday ~96% in normal mode; 6-11 stylish/neon shades boosted in cyberpunk mode!).
export const HAIR_COLORS=[
 {name:'自然柔黑',base:'#2D343C',shade:'#1E242B',hi:'#4B5663',brow:'#252B32'},
 {name:'浓醇摩卡',base:'#4A3126',shade:'#342018',hi:'#6B4A3C',brow:'#3C261D'},
 {name:'暖栗棕',base:'#644332',shade:'#4B3022',hi:'#875F4A',brow:'#523627'},
 {name:'焦糖浅棕',base:'#8C6245',shade:'#6D4931',hi:'#AE805F',brow:'#704C34'},
 {name:'亚麻暖金',base:'#CAA56C',shade:'#A7824B',hi:'#E3C490',brow:'#967442'},
 {name:'复古铜红',base:'#9E523C',shade:'#7C3B28',hi:'#BE6F57',brow:'#7D3E2B'},
 {name:'银霜灰白',base:'#C4CBD4',shade:'#9AA3AE',hi:'#E6EBF0',brow:'#7A838E'},
 {name:'雾霾灰蓝',base:'#4C647A',shade:'#364A5D',hi:'#6D89A2',brow:'#3B4F61'},
 {name:'豆沙灰粉',base:'#C78A8E',shade:'#A26A6E',hi:'#E1A9AD',brow:'#945F63'},
 {name:'鼠尾草青',base:'#587D73',shade:'#3E5D55',hi:'#799F95',brow:'#426159'},
 {name:'电光青蓝',base:'#2FA8B8',shade:'#1E7B88',hi:'#6BE0EE',brow:'#1F6E7A'},
 {name:'霓虹莓紫',base:'#9E4784',shade:'#742E5F',hi:'#D474B8',brow:'#6E2D5A'},
];

export const CYBER_HAIR_WEIGHTS=[18,10,8,6,6,4,12,8,7,5,8,8];

// 14 clothing colours.
export const CLOTH_COLORS=[
 {name:'鼠尾草绿',hex:'#8CA488'},
 {name:'暖陶橘棕',hex:'#C97353'},
 {name:'雾霭灰蓝',hex:'#6E8CA3'},
 {name:'杏仁暖黄',hex:'#E2B979'},
 {name:'深海炭蓝',hex:'#3A4B5E'},
 {name:'燕麦奶白',hex:'#F4EFE7'},
 {name:'森苔深绿',hex:'#4A6B58'},
 {name:'复古酒红',hex:'#984B52'},
 {name:'灰粉豆沙',hex:'#D4999B'},
 {name:'卡其暖沙',hex:'#C4AE92'},
 {name:'炭墨深灰',hex:'#363B44'},
 {name:'丁香灰紫',hex:'#8B7FA6'},
 {name:'机能暗黑',hex:'#242934'},
 {name:'钛银灰白',hex:'#DCE3EA'},
];

// 8 sleek Robot / Mecha chassis colourways (indexed by `palette % 8` or `outfitColor % 8`).
export const ROBOT_CHASSIS=[
 {name:'星白青芯',shell:'#EDF2F7',shade:'#CBD6E2',dark:'#263242',screen:'#1A2332',led:'#38F2E0'},
 {name:'复古米黄',shell:'#EDE4D3',shade:'#CFC2AC',dark:'#3A3530',screen:'#1E2D2B',led:'#56F0A5'},
 {name:'暗夜赤核',shell:'#343C4A',shade:'#232934',dark:'#181D26',screen:'#12161F',led:'#FF5C8A'},
 {name:'薄荷机甲',shell:'#CEE6DF',shade:'#A8C9C0',dark:'#29423E',screen:'#192B29',led:'#FFE066'},
 {name:'钴蓝守卫',shell:'#6B8FB2',shade:'#4E7091',dark:'#24384D',screen:'#162333',led:'#5CE6FF'},
 {name:'樱粉伴侣',shell:'#F0D6DA',shade:'#D4B2B8',dark:'#423038',screen:'#241A22',led:'#FF75B5'},
 {name:'钛金探索',shell:'#D8D4CC',shade:'#B5B0A6',dark:'#363532',screen:'#1F2124',led:'#FFB84D'},
 {name:'星紫脉冲',shell:'#D5CEEB',shade:'#B1A7CE',dark:'#302947',screen:'#1B172E',led:'#70F3FF'},
];

export const OUTFIT_COMBOS=[
 [0,5],[1,5],[2,5],[3,5],[4,5],[6,5],[7,5],[8,5],[9,4],[10,5],[11,5],[12,13],[13,12],
 [0,3],[1,3],[2,9],[3,4],[4,3],[4,8],[5,4],[5,1],[5,6],[5,7],[6,3],[12,3],[10,13],
 [6,9],[7,9],[8,4],[9,6],[9,7],[10,3],[10,8],[11,3],[2,3],[0,9],
];

// Regional demographic presets (natural hair indices 0..5 = ~96%; dyed indices 6..11 = ~4% rare!).
export const REGION_PRESETS={
 global:{
  id:'global',name:'全球综合',
  skin:[30,18,26,13,8,5],
  hairColor:[36,25,16,10,7,2,1.1,0.9,0.8,0.5,0.4,0.3],
  eyeColor:[42,30,13,7,5,3],
  locales:[42,36,22],
 },
 'east-asia':{
  id:'east-asia',name:'东亚地区',
  skin:[42,8,37,10,2,1],
  hairColor:[50,27,12,5,1.5,0.5,1.0,0.9,0.8,0.5,0.4,0.4],
  eyeColor:[50,39,8,1,1,1],
  locales:[78,18,4],
 },
 'europe-na':{
  id:'europe-na',name:'欧美地区',
  skin:[22,35,16,11,9,7],
  hairColor:[16,22,22,17,14,5,1.1,0.8,0.8,0.5,0.4,0.4],
  eyeColor:[26,12,21,22,14,5],
  locales:[8,74,18],
 },
 'latam-med':{
  id:'latam-med',name:'拉美与南欧',
  skin:[14,12,28,26,13,7],
  hairColor:[35,30,19,8,3,1.5,0.9,0.7,0.6,0.5,0.4,0.4],
  eyeColor:[44,25,18,6,4,3],
  locales:[4,18,78],
 },
 'south-asia-mena':{
  id:'south-asia-mena',name:'南亚与中东',
  skin:[8,5,22,32,24,9],
  hairColor:[48,31,12,4,1,0.8,0.9,0.7,0.5,0.4,0.4,0.3],
  eyeColor:[48,35,11,2.5,2,1.5],
  locales:[12,74,14],
 },
 africa:{
  id:'africa',name:'非洲地区',
  skin:[4,4,7,13,34,38],
  hairColor:[56,30,8,2,0.5,0.5,0.8,0.6,0.5,0.4,0.4,0.3],
  eyeColor:[52,38,7,1,1,1],
  locales:[4,80,16],
 },
};

const CC_MAP={
 CN:'east-asia',TW:'east-asia',HK:'east-asia',MO:'east-asia',JP:'east-asia',KR:'east-asia',KP:'east-asia',MN:'east-asia',SG:'east-asia',
 VN:'east-asia',TH:'south-asia-mena',MY:'south-asia-mena',ID:'south-asia-mena',PH:'south-asia-mena',
 IN:'south-asia-mena',PK:'south-asia-mena',BD:'south-asia-mena',LK:'south-asia-mena',NP:'south-asia-mena',
 AE:'south-asia-mena',SA:'south-asia-mena',TR:'south-asia-mena',IL:'south-asia-mena',EG:'south-asia-mena',QA:'south-asia-mena',KW:'south-asia-mena',IR:'south-asia-mena',IQ:'south-asia-mena',JO:'south-asia-mena',LB:'south-asia-mena',
 ES:'latam-med',PT:'latam-med',IT:'latam-med',GR:'latam-med',MX:'latam-med',BR:'latam-med',AR:'latam-med',CL:'latam-med',CO:'latam-med',PE:'latam-med',VE:'latam-med',EC:'latam-med',UY:'latam-med',PY:'latam-med',BO:'latam-med',CR:'latam-med',PA:'latam-med',DO:'latam-med',GT:'latam-med',CU:'latam-med',PR:'latam-med',
 NG:'africa',ZA:'africa',KE:'africa',GH:'africa',ET:'africa',TZ:'africa',UG:'africa',SN:'africa',CI:'africa',CM:'africa',DZ:'africa',MA:'africa',TN:'africa',ZW:'africa',RW:'africa',
 US:'europe-na',CA:'europe-na',GB:'europe-na',IE:'europe-na',DE:'europe-na',FR:'europe-na',NL:'europe-na',BE:'europe-na',LU:'europe-na',CH:'europe-na',AT:'europe-na',SE:'europe-na',NO:'europe-na',DK:'europe-na',FI:'europe-na',IS:'europe-na',PL:'europe-na',CZ:'europe-na',SK:'europe-na',HU:'europe-na',RO:'europe-na',BG:'europe-na',HR:'europe-na',SI:'europe-na',EE:'europe-na',LV:'europe-na',LT:'europe-na',UA:'europe-na',RU:'europe-na',AU:'europe-na',NZ:'europe-na',
};

export function mapCountryToRegion(code){
 if(!code||typeof code!=='string')return 'global';
 const c=code.trim().toUpperCase();
 if(REGION_PRESETS[code.trim().toLowerCase()])return code.trim().toLowerCase();
 return CC_MAP[c]||'global';
}

export function resolveRegion(regionOrCountry){
 if(!regionOrCountry||typeof regionOrCountry!=='string')return REGION_PRESETS.global;
 const k=regionOrCountry.trim().toLowerCase();
 if(REGION_PRESETS[k])return REGION_PRESETS[k];
 return REGION_PRESETS[mapCountryToRegion(regionOrCountry)]||REGION_PRESETS.global;
}

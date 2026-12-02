// Deterministic PRNG, weighted sampler, colour helper, short hash & pure outlineless 2+4-A SVG primitives.

export function seededRng(ns,seed){
 let h=2166136261;
 const s=String(ns)+String(seed);
 for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}
 // Full Murmur3 finalizer avalanche so sequential seeds never cluster.
 h^=h>>>16;h=Math.imul(h,0x85ebca6b);h^=h>>>13;h=Math.imul(h,0xc2b2ae35);h^=h>>>16;
 return ()=>{
  h+=0x6D2B79F5;
  let t=Math.imul(h^(h>>>15),1|h);
  t^=t+Math.imul(t^(t>>>7),61|t);
  return ((t^(t>>>14))>>>0)/4294967296;
 };
}

export function shortHash(str){
 let h=2166136261;
 const s=String(str);
 for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}
 h^=h>>>15;
 return (h>>>0).toString(36).slice(0,6);
}

export function weighted(weights,u){
 let total=0;
 for(let i=0;i<weights.length;i++)total+=weights[i];
 let acc=0;
 const target=u*total;
 for(let i=0;i<weights.length;i++){acc+=weights[i];if(target<acc)return i;}
 return weights.length-1;
}

export function mix(a,b,k){
 const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
 const [ar,ag,ab]=p(a),[br,bg,bb]=p(b);
 const ch=(x,y)=>Math.round(x+(y-x)*k).toString(16).padStart(2,'0');
 return '#'+ch(ar,br)+ch(ag,bg)+ch(ab,bb);
}

export const fill=(d,color,extra='')=>`<path d="${d}" fill="${color}"${extra}/>`;
export const stroke=(d,color,w=2.4,extra='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;

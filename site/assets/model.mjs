export const VARIANTS=Object.freeze([{id:'wide',title:'Horizontal register',height:100},{id:'compact',title:'Compact register',height:225},{id:'mono',title:'Square monogram',height:300}].map(Object.freeze));
export const FRAME=Object.freeze({width:800,height:600,safe:40});
const known=id=>VARIANTS.some(v=>v.id===id),bound=(v,min,max,step,fallback)=>Number.isFinite(v)?Math.max(min,Math.min(max,Math.round(v/step)*step)):fallback;
export function initial(){return {variant:'wide',width:300,x:400,y:300,clearance:40}}
export function edit(s,key,v){if(key==='variant')return known(v)?{...s,variant:v}:s;
 const settings={width:[80,680,20,300],x:[0,800,5,400],y:[0,600,5,300],clearance:[0,100,5,40]};if(!Object.hasOwn(settings,key))return s;return {...s,[key]:bound(v,...settings[key])}}
export function measure(s){const v=VARIANTS.find(o=>o.id===s.variant),w=s.width,h=w*v.height/300,left=s.x-w/2,right=s.x+w/2,top=s.y-h/2,bottom=s.y+h/2,gaps={left:left-FRAME.safe,right:FRAME.width-FRAME.safe-right,top:top-FRAME.safe,bottom:FRAME.height-FRAME.safe-bottom},available=Math.min(...Object.values(gaps)),pass=available>=s.clearance;
 return {w,h,left,right,top,bottom,gaps,available,pass,scale:w/300,envelope:{x:left-s.clearance,y:top-s.clearance,width:w+2*s.clearance,height:h+2*s.clearance}}}
export const format=v=>String(Math.round((v+Number.EPSILON)*100)/100);

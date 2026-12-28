import {VARIANTS,initial,edit,measure,format} from './model.mjs?v=058d58067e70aafaa1a32c3213664f57c8db8f3892592256d4374772b9723aa5';
const $=s=>document.querySelector(s),menu=$('[data-menu]'),nav=$('[data-nav]');menu.hidden=false;menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.dataset.open=String(open)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.dataset.open==='true'){menu.setAttribute('aria-expanded','false');nav.dataset.open='false';menu.focus()}});
const bench=$('[data-bench]');
if(bench){
 let state=initial();const query=new URLSearchParams(location.search);if(query.has('variant'))state=edit(state,'variant',query.get('variant'));
 const fields=['variant','width','x','y','clearance'],inputs=fields.map(key=>$('#'+key)),status=$('[data-status]'),groups=[...document.querySelectorAll('[data-variant]')],mark=$('[data-mark-transform]'),envelope=$('[data-envelope]'),bounds=$('[data-mark-bounds]');
 function render(){
  const m=measure(state);
  for(const [i,key] of fields.entries()){inputs[i].value=String(state[key]);if(key!=='variant')$('[data-'+key+'-value]').textContent=state[key]+' u'}
  for(const g of groups)g.dataset.active=String(g.dataset.variant===state.variant);
  mark.setAttribute('transform','translate('+m.left+' '+m.top+') scale('+m.scale+')');
  for(const [key,value] of Object.entries(m.envelope))envelope.setAttribute(key,String(value));
  for(const [key,value] of Object.entries({x:m.left,y:m.top,width:m.w,height:m.h}))bounds.setAttribute(key,String(value));
  envelope.dataset.pass=String(m.pass);
  for(const [key,value] of Object.entries({width:m.w,height:m.h,left:m.gaps.left,right:m.gaps.right,top:m.gaps.top,bottom:m.gaps.bottom,available:m.available,required:state.clearance}))$('.receipts strong[data-metric-'+key+']').textContent=format(value)+' u';
  $('.receipts strong[data-metric-result]').textContent=m.pass?'PASS':'FAIL';
  $('[data-summary]').textContent=VARIANTS.find(v=>v.id===state.variant).title+' · '+(m.pass?'Fictional clearance rule satisfied.':m.available<0?'Mark crosses the fixed safe area.':'Mark is inside the safe area but requested clearance does not fit.');
 }
 function update(next,message){state=next;render();status.textContent=message}
 for(const [i,key] of fields.entries())inputs[i].addEventListener('input',()=>update(edit(state,key,key==='variant'?inputs[i].value:Number(inputs[i].value)),'Proof setting changed.'));
 $('[data-reset]').addEventListener('click',()=>update(initial(),'Original usage proof restored.'));
 render();bench.hidden=false;
}

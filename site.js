'use strict';
const form=document.getElementById('enquiry');
if(form){
 const draft=document.getElementById('draft'),status=document.getElementById('status');
 form.addEventListener('submit',e=>{e.preventDefault();const business=document.getElementById('business').value.trim(),area=document.getElementById('area').value.trim(),type=document.getElementById('type').value;
 if(!business||!area||!type){status.textContent='Please enter a business name, area and service.';return;}
 draft.value='Hello S.T.R, I’d like to see a website demo.\nBusiness: '+business+'\nArea: '+area+'\nService: '+type;
 document.getElementById('result').hidden=false;status.textContent='Draft ready. Nothing has been sent.';draft.focus();});
 document.getElementById('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(draft.value);status.textContent='Draft copied.';}catch{draft.focus();draft.select();status.textContent='Select and copy the draft from the field.';}});
}
const filters=[...document.querySelectorAll('[data-filter]')];
const tiles=[...document.querySelectorAll('[data-kind]')];
for(const button of filters)button.addEventListener('click',()=>{const filter=button.dataset.filter;
 for(const b of filters)b.setAttribute('aria-pressed',String(b===button));
 for(const t of tiles)t.hidden=filter!=='all'&&t.dataset.kind!==filter;
 const count=tiles.filter(t=>!t.hidden).length;document.getElementById('gallery-status').textContent=count+' concept'+(count===1?'':'s')+' shown.';
});
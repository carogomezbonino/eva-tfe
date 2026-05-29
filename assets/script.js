
(function(){
 const btn=document.querySelector('[data-menu]'); const nav=document.getElementById('navlinks');
 if(btn&&nav){btn.addEventListener('click',()=>{const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',open?'true':'false')})}
 const d=document.getElementById('daysLeft'); if(d){const end=new Date('2026-11-10T23:59:59-03:00'); const now=new Date(); const diff=Math.ceil((end-now)/(1000*60*60*24)); d.textContent= diff>0? diff+' días':'fecha alcanzada';}
 document.querySelectorAll('[data-checklist]').forEach((box,idx)=>{const key='tfe-check-'+(box.getAttribute('data-checklist')||idx); box.querySelectorAll('input[type=checkbox]').forEach((c,i)=>{c.checked=localStorage.getItem(key+'-'+i)==='1'; c.addEventListener('change',()=>localStorage.setItem(key+'-'+i,c.checked?'1':'0'));});});
})();

const nav=document.querySelector('nav'),btn=document.querySelector('button'),lang=document.querySelector('#lang');
function toggle(open){
 nav.classList.toggle('open',open);
 btn.setAttribute('aria-expanded',String(open));
 btn.textContent=document.documentElement.lang==='fa'?(open?'بستن':'منو'):(open?'Close':'Menu');
}
btn.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);btn.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('button'))toggle(false)});
function route(){
 const id=location.hash.slice(1);
 const pages={research:'research',publications:'research',skills:'research',journey:'research',achievements:'about',about:'about','tr-bookclub':'about',stories:'science',science:'science',filyc:'science',beyond:'science',teaching:'education','teaching-approach':'education','teaching-consultation':'education','vellum-house':'education','vh-roadmap':'education','vh-services':'education','vh-consultation':'education',contact:'contact'};
 if(document.body.classList.contains('home')&&Object.hasOwn(pages,id)){
 const anchor=({'teaching-consultation':'vh-consultation','vh-roadmap':'vh-services','vellum-house':'vh-services',beyond:'filyc'})[id]||id;
 location.replace((document.documentElement.lang==='fa'?'/fa/':'/')+pages[id]+'/#'+anchor);
 }
 if(location.hash)lang.hash=location.hash;else lang.setAttribute('href',lang.getAttribute('href').split('#')[0]);
}
route();window.addEventListener('hashchange',route);

const isPersian=document.documentElement.lang==='fa';
const menuLabel=isPersian?'منو':'Menu';
const closeLabel=isPersian?'بستن':'Close';
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent=menuLabel;}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?closeLabel:menuLabel;});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){closeMenu();toggle.focus();}});
function route(){
 const id=location.hash.slice(1);
 const pages={research:'research',publications:'research',skills:'research',journey:'research',achievements:'about',about:'about','tr-bookclub':'about',stories:'science',science:'science',filyc:'science',beyond:'science',teaching:'education','teaching-approach':'education','teaching-consultation':'education','vellum-house':'education','vh-roadmap':'education','vh-services':'education','vh-consultation':'education',contact:'contact'};
 if(document.body.classList.contains('home-view')&&Object.hasOwn(pages,id)){
 const anchor=({'teaching-consultation':'vh-consultation','vh-roadmap':'vh-services','vellum-house':'vh-services',beyond:'filyc'})[id]||id;
 location.replace((document.documentElement.lang==='fa'?'/fa/':'/')+pages[id]+'/#'+anchor);
 }
 document.querySelectorAll('[data-language]').forEach(a=>a.hash=location.hash);
}
route();window.addEventListener('hashchange',route);
// Quick, accessible return to the top without changing the current category.
(() => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'back-to-top';
  button.hidden = true;
  const label = isPersian ? 'بازگشت به بالای صفحه' : 'Back to top';
  button.setAttribute('aria-label', label);
  button.title = label;
  button.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 4h14M6 12l6-6 6 6M12 6v14"/></svg>';
  document.body.append(button);
  let frame = 0;
  let running = false;
  const update = () => { button.hidden = window.scrollY < 320 && !running; };
  const cancel = () => {
    cancelAnimationFrame(frame);
    running = false;
    update();
  };
  const finish = () => {
    running = false;
    // Move focus before hiding the activated button, including for keyboard users.
    const destination = document.querySelector('.site-header a');
    if (document.activeElement === button && destination) destination.focus({preventScroll:true});
    update();
  };
  button.addEventListener('click', () => {
    cancelAnimationFrame(frame);
    const startY = window.scrollY;
    const startTime = performance.now();
    running = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo({top:0, behavior:'instant'});
      finish();
      return;
    }
    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / 280);
      window.scrollTo({top:startY * Math.pow(1 - progress, 3), behavior:'instant'});
      if (progress < 1) frame = requestAnimationFrame(tick);
      else finish();
    };
    frame = requestAnimationFrame(tick);
  });
  window.addEventListener('scroll', update, {passive:true});
  window.addEventListener('wheel', cancel, {passive:true});
  window.addEventListener('touchstart', cancel, {passive:true});
  window.addEventListener('hashchange', cancel);
  window.addEventListener('keydown', event => {
    if (['Escape','ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key)) cancel();
  });
  update();
})();

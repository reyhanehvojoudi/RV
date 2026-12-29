(() => {
  'use strict';
  const fa = document.documentElement.lang === 'fa';
  const t = fa ? {
    title:'شروع یک گفت‌وگو',intro:'چند خط دربارهٔ موضوعی که در ذهن دارید بنویسید.',
    name:'نام و نام خانوادگی',email:'آدرس ایمیل',phone:'شمارهٔ تماس با کد کشور',topic:'موضوع درخواست',
    message:'توضیحات شما',zone:'شهر یا منطقهٔ زمانی (اختیاری)',close:'بستن',send:'ارسال درخواست',sending:'در حال ارسال…',
    success:'سپاسگزارم، درخواست شما ثبت شد. برای هماهنگی با شما تماس می‌گیرم.',
    error:'دریافت درخواست شما تأیید نشد. لطفاً دوباره روی «ارسال درخواست» بزنید یا از طریق تلگرام تماس بگیرید.',
    setup:'فرم در حال حاضر در دسترس نیست. لطفاً از طریق تلگرام تماس بگیرید.',telegram:'تماس در تلگرام',
    invalid:'لطفاً شمارهٔ تماس را همراه با کد کشور وارد کنید.',
    types:{"research": "فرصت‌ها و همکاری‌های پژوهشی", "media": "رسانه، پادکست و مصاحبه", "brand": "همکاری با برندها و اسپانسرینگ", "events": "سخنرانی، رویدادها و مشاورهٔ علمی", "education": "آموزش، مشاوره تحصیلی و دریافت پذیرش", "general": "سایر درخواست‌ها"},
    fields:{"research": "دانشگاه یا گروه پژوهشی", "media": "نام برنامه یا رسانه", "brand": "نام برند یا آژانس", "events": "نام رویداد یا پروژه", "education": "پایه یا مقطع تحصیلی", "general": "موضوع"},
    hints:{"research": "روی چه مسئله‌ای کار می‌کنید و چه نوع همکاری‌ای در نظر دارید؟", "media": "دوست دارید دربارهٔ چه موضوعی صحبت کنیم؟ اگر زمان ضبط و مخاطبان برنامه مشخص‌اند، برایم بنویسید.", "brand": "از هدف کمپین، مخاطبان، محتوای موردنظرتان و زمان‌بندی آن بگویید.", "events": "چه نقشی برای من در نظر دارید؟ دربارهٔ موضوع، شیوهٔ برگزاری و زمان پیشنهادی بنویسید.", "education": "هدفتان چیست و در کدام مرحله به راهنمایی نیاز دارید؟ اگر مهلت مشخصی دارید، تاریخش را هم بنویسید.", "general": "دوست دارید دربارهٔ چه چیزی با من صحبت کنید؟"}
  } : {
    title:'Let’s start a conversation',intro:'Share a few details about how I can help.',
    name:'Full name',email:'Email address',phone:'Phone number (with country code)',topic:'Enquiry type',
    message:'Your message',zone:'City / time zone (optional)',close:'Close',send:'Send enquiry',sending:'Sending…',
    success:'Thank you—your enquiry has been received. I’ll be in touch to discuss the next steps.',
    error:'We couldn’t confirm your submission. Please click “Send enquiry” again or contact me on Telegram.',
    setup:'The form is currently unavailable. Please contact me on Telegram.',telegram:'Contact on Telegram',
    invalid:'Please enter a phone number including your country code.',
    types:{"research": "Research Opportunities & Collaboration", "media": "Media, Podcasts & Interviews", "brand": "Brand Partnerships & Sponsorships", "events": "Speaking, Events & Scientific Consulting", "education": "Education & Academic Guidance", "general": "Other Enquiries"},
    fields:{"research": "Institution or research group", "media": "Programme or channel", "brand": "Brand or agency", "events": "Event or project", "education": "Current educational stage", "general": "Subject"},
    hints:{"research": "What question are you investigating, and how could I contribute?", "media": "What would you like to discuss? Include the audience and recording date if known.", "brand": "Tell me about the campaign, your audience, the content you need and the timeline.", "events": "What role do you have in mind? Include the subject, format and proposed dates.", "education": "Tell me about your goals, current studies and any deadlines.", "general": "What would you like to ask or share?"}
  };
  const dialog = document.createElement('dialog');
  dialog.className = 'enquiry-dialog';
  dialog.setAttribute('aria-labelledby','enquiry-title');
  dialog.innerHTML = `<button type="button" class="enquiry-close" aria-label="${t.close}">×</button>
    <h2 id="enquiry-title">${t.title}</h2><p>${t.intro}</p>
    <form class="enquiry-form">
      <div class="enquiry-grid">
        <label>${t.name}<input name="name" autocomplete="name" required maxlength="100"></label>
        <label>${t.email}<input name="email" type="email" autocomplete="email" dir="ltr" required maxlength="180"></label>
        <label>${t.phone}<input name="phone" type="tel" autocomplete="tel" dir="ltr" required maxlength="40" placeholder="+98 …"></label>
        <label>${t.zone}<input name="zone" autocomplete="address-level2" maxlength="100"></label>
      </div>
      <label>${t.topic}<select name="topic">${Object.entries(t.types).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>
      <label><span id="extra-label"></span><input name="extra" maxlength="120" dir="auto"></label>
      <label>${t.message}<textarea name="message" rows="3" required maxlength="2200" aria-describedby="enquiry-hint"></textarea></label>
      <p id="enquiry-hint" class="small"></p>
      <div class="enquiry-trap" aria-hidden="true"><label>Leave empty<input name="website" tabindex="-1" autocomplete="off"></label></div>
      <button class="button primary" type="submit">${t.send}</button>
    </form><p class="enquiry-status" role="status" aria-live="polite" tabindex="-1"></p>
    <a class="enquiry-fallback text-link" href="https://t.me/Reysics" target="_blank" rel="noopener noreferrer" hidden>${t.telegram}</a>`;
  document.body.append(dialog);
  const form = dialog.querySelector('form');
  const status = dialog.querySelector('.enquiry-status');
  const fallback = dialog.querySelector('.enquiry-fallback');
  const submit = form.querySelector('[type=submit]');
  let trigger, busy=false, submitted=false, requestId='', pendingPayload=null;
  const freshId = () => crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
  const extraValues=new Map();
  let selected;
  const hint = () => {
    if(selected)extraValues.set(selected,form.elements.extra.value);
    selected=form.elements.topic.value;
    form.elements.extra.value=extraValues.get(selected)||'';
    dialog.querySelector('#extra-label').textContent=t.fields[selected]+(fa?' (اختیاری)':' (optional)');
    dialog.querySelector('#enquiry-hint').textContent=t.hints[selected];
    dialog.querySelector('#enquiry-title').textContent=t.types[selected];
  };
  const validEndpoint = () => /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(window.REY_FORM_ENDPOINT || '');
  form.elements.topic.addEventListener('change',hint);
  form.elements.phone.addEventListener('input',()=>form.elements.phone.setCustomValidity(''));
  document.querySelectorAll('[data-enquiry]').forEach(link=>link.addEventListener('click',event=>{
    event.preventDefault(); trigger=link;
    if(submitted){form.reset();extraValues.clear();selected=null;submitted=false;requestId='';pendingPayload=null;}
    form.hidden=false;
    if(!pendingPayload){form.elements.topic.value=link.dataset.enquiry; hint();}
    status.textContent=validEndpoint()?'':t.setup;
    fallback.hidden=validEndpoint();submit.disabled=!validEndpoint() || busy;
    dialog.showModal();document.body.classList.add('enquiry-open');
    form.elements.name.focus();
  }));
  dialog.querySelector('.enquiry-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>{document.body.classList.remove('enquiry-open');trigger?.focus({preventScroll:true});});
  form.addEventListener('submit',async event=>{
    event.preventDefault();if(busy || !validEndpoint())return;
    const phone=form.elements.phone.value.replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632));
    if(!/^\+?[\d\s().-]{7,40}$/.test(phone) || phone.replace(/\D/g,'').length<7){form.elements.phone.setCustomValidity(t.invalid);form.elements.phone.reportValidity();return;}
    if(!form.reportValidity())return;
    const current={...Object.fromEntries(new FormData(form)),phone,language:fa?'fa':'en',source:location.origin+location.pathname+location.hash};
    if(!pendingPayload){
      if(!current.message.trim()){form.elements.message.focus();return;}
      const key=current.topic;
      const label=t.types[key];
      const extra=current.extra.trim();
      current.topic=({research:'collaboration',media:'collaboration',brand:'collaboration',events:'collaboration',education:location.pathname.includes('vellum-house')?'vellum':'teaching',general:'general'})[key];
      current.message=['['+label+']',extra?t.fields[key]+': '+extra:'',current.message.trim()].filter(Boolean).join('\n');
      delete current.extra;
    }
    // Freeze an uncertain request for retries; one ID always represents the same enquiry.
    if(!pendingPayload){requestId=freshId();pendingPayload={...current,id:requestId};}
    busy=true; submit.disabled=true;submit.textContent=t.sending;status.textContent='';fallback.hidden=true;
    [...form.elements].forEach(el=>{el.disabled=true;});
    const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),30000);
    try {
      const response=await fetch(window.REY_FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(pendingPayload),redirect:'follow',credentials:'omit',signal:controller.signal});
      if(!response.ok)throw new Error('HTTP');
      const result=await response.json();
      if(!result.ok){
        if(['validation','rate','busy'].includes(result.code))pendingPayload=null;
        throw new Error('Unconfirmed');
      }
      if(result.id!==requestId)throw new Error('Unconfirmed');
      submitted=true;pendingPayload=null;form.hidden=true;status.textContent=t.success;status.focus();
    } catch(error) {
      status.textContent=t.error;fallback.hidden=false;
    } finally {
      clearTimeout(timer);busy=false;[...form.elements].forEach(el=>{el.disabled=false;});submit.textContent=t.send;
      // Keep uncertain payload fields fixed so retry cannot silently discard edits.
      if(pendingPayload){[...form.elements].forEach(el=>{if(el!==submit)el.disabled=true;});}
    }
  });
})();

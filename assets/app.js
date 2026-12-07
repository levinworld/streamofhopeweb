/* Stream of Hope — front-end interactivity */
(function(){
  "use strict";

  /* ============================================================
     ORGANIZATION SETTINGS — EDIT THESE (used across the site)
     ============================================================ */
  window.SOH = {
    email: "info@streamofhopeministries.org",   // <-- your real email
    whatsapp: "256700000000",                    // <-- your WhatsApp number, intl format, no + or spaces
    momo: "MTN MoMo: 07XX XXX XXX (Stream of Hope)",
    airtel: "Airtel Money: 07XX XXX XXX (Stream of Hope)",
    bankName: "DFCU Bank",
    bankAcct: "USD A/C 02410011842477 · Swift DFCUUGKA"
  };

  /* Mobile nav */
  const toggle=document.querySelector('.nav-toggle');
  const links=document.querySelector('.nav-links');
  if(toggle&&links){
    toggle.addEventListener('click',()=>{links.classList.toggle('open');toggle.classList.toggle('active');});
    links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));
  }

  /* Hero slider */
  const slides=document.querySelectorAll('.hero .slide');
  const dots=document.querySelectorAll('.slider-dots .dot');
  if(slides.length){
    let i=0,timer;
    const go=n=>{
      slides[i].classList.remove('active');dots[i]&&dots[i].classList.remove('active');
      i=(n+slides.length)%slides.length;
      slides[i].classList.add('active');dots[i]&&dots[i].classList.add('active');
    };
    const start=()=>timer=setInterval(()=>go(i+1),6000);
    dots.forEach((d,n)=>d.addEventListener('click',()=>{clearInterval(timer);go(n);start();}));
    start();
  }

  /* Scroll reveal */
  const io=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.14});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  /* Counters */
  const counters=document.querySelectorAll('[data-count]');
  if(counters.length){
    const cio=new IntersectionObserver((es)=>{es.forEach(e=>{
      if(!e.isIntersecting)return;
      const el=e.target,t=+el.dataset.count,suf=el.dataset.suffix||'';let c=0,s=t/60;
      const tick=()=>{c+=s;if(c<t){el.textContent=Math.floor(c)+suf;requestAnimationFrame(tick);}else el.textContent=t+suf;};
      tick();cio.unobserve(el);
    });},{threshold:.5});
    counters.forEach(c=>cio.observe(c));
  }

  /* Program / sponsor filter */
  const chips=document.querySelectorAll('.chip');
  if(chips.length){
    chips.forEach(chip=>chip.addEventListener('click',()=>{
      chips.forEach(c=>c.classList.remove('active'));chip.classList.add('active');
      const f=chip.dataset.filter;
      document.querySelectorAll('[data-cat]').forEach(item=>{
        const show=f==='all'||item.dataset.cat===f;
        item.style.display=show?'':'none';
      });
    }));
  }

  /* Donation amount + frequency */
  const amts=document.querySelectorAll('.amt');
  const customAmt=document.getElementById('customAmount');
  amts.forEach(a=>a.addEventListener('click',()=>{amts.forEach(x=>x.classList.remove('active'));a.classList.add('active');if(customAmt)customAmt.value=a.dataset.val;}));
  const freqBtns=document.querySelectorAll('.freq-toggle button');
  freqBtns.forEach(b=>b.addEventListener('click',()=>{freqBtns.forEach(x=>x.classList.remove('active'));b.classList.add('active');}));

  /* Donate proceed — routes to email + WhatsApp until a gateway is connected */
  const donateBtn=document.getElementById('donateProceed');
  if(donateBtn){
    donateBtn.addEventListener('click',()=>{
      const amount=customAmt?customAmt.value:'';
      const freq=document.querySelector('.freq-toggle button.active');
      const desig=document.getElementById('ddesig');
      const name=(document.getElementById('dname')||{}).value||'';
      const msg=document.getElementById('donateMsg');
      if(!amount||+amount<=0){alert('Please choose or enter an amount.');return;}
      const freqTxt=freq?freq.textContent:'One-time';
      const desigTxt=desig?desig.value:'Where needed most';
      /* ============ PAYMENT GATEWAY HOOK ============
         When your Flutterwave / Pesapal account (registered via the
         SACCO) is approved, replace this block with the checkout call.
         Everything needed is ready: amount, freqTxt, desigTxt, name.
      ================================================ */
      const text=encodeURIComponent(
        `Hello Stream of Hope! I would like to make a ${freqTxt.toLowerCase()} gift of ${amount} towards "${desigTxt}".`+
        (name?` My name is ${name}.`:'')+` Please share payment details.`);
      const wa=`https://wa.me/${window.SOH.whatsapp}?text=${text}`;
      const mail=`mailto:${window.SOH.email}?subject=${encodeURIComponent('Donation pledge — '+desigTxt)}&body=${text}`;
      if(msg){
        msg.className='form-msg ok';
        msg.innerHTML=`Thank you${name?', '+name.split(' ')[0]:''}! Choose how to complete your ${freqTxt.toLowerCase()} gift of ${amount}: `+
          `<a href="${wa}" target="_blank" style="color:#1eb457;font-weight:700">WhatsApp us</a> or `+
          `<a href="${mail}" style="color:#2b4a8b;font-weight:700">email us</a>. `+
          `You can also use the mobile-money or bank details shown here.`;
      }
    });
  }

  /* Generic pledge / contact forms -> email + WhatsApp */
  document.querySelectorAll('form[data-route]').forEach(form=>{
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const get=id=>{const el=form.querySelector('#'+id);return el?el.value:'';};
      const name=get('cname'),email=get('cemail'),reason=get('creason'),body=get('cmsg');
      const summary=`Name: ${name}\nEmail: ${email}\nInterest: ${reason}\n\n${body}`;
      const msg=form.querySelector('.form-msg');
      const wa=`https://wa.me/${window.SOH.whatsapp}?text=${encodeURIComponent(summary)}`;
      const mail=`mailto:${window.SOH.email}?subject=${encodeURIComponent('Website enquiry — '+reason)}&body=${encodeURIComponent(summary)}`;
      if(msg){
        msg.className='form-msg ok';
        msg.innerHTML=`Thanks${name?', '+name.split(' ')[0]:''}! Send your message via `+
          `<a href="${wa}" target="_blank" style="color:#1eb457;font-weight:700">WhatsApp</a> or `+
          `<a href="${mail}" style="color:#2b4a8b;font-weight:700">email</a>.`;
      }
    });
  });

  /* Sponsor detail modal */
  const modal=document.getElementById('sponsorModal');
  if(modal){
    const mImg=modal.querySelector('[data-m="img"]');
    const mTitle=modal.querySelector('[data-m="title"]');
    const mMeta=modal.querySelector('[data-m="meta"]');
    const mDesc=modal.querySelector('[data-m="desc"]');
    const mHow=modal.querySelector('[data-m="how"]');
    const mWa=modal.querySelector('[data-m="wa"]');
    const mMail=modal.querySelector('[data-m="mail"]');
    const open=card=>{
      const d=card.dataset;
      mImg.src=d.img;mImg.alt=d.title;
      mTitle.textContent=d.title;mMeta.textContent=d.meta;mDesc.textContent=d.desc;
      const steps=(d.how||'').split('|').filter(Boolean);
      mHow.innerHTML=steps.map((s,i)=>`<li><span class="n">${i+1}</span><span>${s}</span></li>`).join('');
      const text=encodeURIComponent(`Hello Stream of Hope! I would like to sponsor: ${d.title}. Please tell me how to proceed.`);
      mWa.href=`https://wa.me/${window.SOH.whatsapp}?text=${text}`;
      mMail.href=`mailto:${window.SOH.email}?subject=${encodeURIComponent('Sponsorship — '+d.title)}&body=${text}`;
      modal.classList.add('open');document.body.style.overflow='hidden';
    };
    const close=()=>{modal.classList.remove('open');document.body.style.overflow='';};
    document.querySelectorAll('.sponsor-card').forEach(c=>c.addEventListener('click',()=>open(c)));
    modal.querySelector('.modal-close').addEventListener('click',close);
    modal.querySelector('.modal-back').addEventListener('click',close);
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  }

  /* Inject org contact details where placeholders exist */
  document.querySelectorAll('[data-soh]').forEach(el=>{
    const k=el.dataset.soh;if(window.SOH[k])el.textContent=window.SOH[k];
  });
  document.querySelectorAll('a[data-soh-wa]').forEach(a=>{
    a.href=`https://wa.me/${window.SOH.whatsapp}`;
  });
  document.querySelectorAll('a[data-soh-mail]').forEach(a=>{
    a.href=`mailto:${window.SOH.email}`;
  });

  const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
})();

/* Stream of Hope — v3 interactivity */
(function(){
  "use strict";

  /* ============================================================
     ORGANIZATION SETTINGS — EDIT THESE (used across the site)
     ============================================================ */
  window.SOH = {
    email: "info@streamofhopeministries.org",   // <-- your real email
    whatsapp: "256700000000",                    // <-- WhatsApp, intl format, digits only
    momo: "MTN MoMo: 07XX XXX XXX (Stream of Hope)",
    airtel: "Airtel Money: 07XX XXX XXX (Stream of Hope)",
    bankName: "DFCU Bank",
    bankAcct: "USD A/C 02410011842477 · Swift DFCUUGKA",
    // Location for the rolling map (Kamuli, Busoga, Uganda)
    lat: 0.9470, lng: 33.1200, place: "Kamuli, Busoga — Uganda"
  };

  /* Mobile nav */
  var toggle=document.querySelector('.nav-toggle'), links=document.querySelector('.nav-links');
  if(toggle&&links){
    toggle.addEventListener('click',function(){links.classList.toggle('open');toggle.classList.toggle('active');});
    links.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){links.classList.remove('open');});});
  }

  /* Hero slider */
  var slides=document.querySelectorAll('.hero .slide'), dots=document.querySelectorAll('.slider-dots .dot');
  if(slides.length){
    var i=0,timer;
    function go(n){
      slides[i].classList.remove('active'); if(dots[i])dots[i].classList.remove('active');
      i=(n+slides.length)%slides.length;
      slides[i].classList.add('active'); if(dots[i])dots[i].classList.add('active');
    }
    function start(){timer=setInterval(function(){go(i+1);},6000);}
    dots.forEach(function(d,n){d.addEventListener('click',function(){clearInterval(timer);go(n);start();});});
    start();
  }

  /* Scroll reveal */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.14});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});

  /* Counters */
  var counters=document.querySelectorAll('[data-count]');
  if(counters.length){
    var cio=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting)return;
      var el=e.target,t=+el.dataset.count,suf=el.dataset.suffix||'',c=0,s=t/55;
      (function tick(){c+=s;if(c<t){el.textContent=Math.floor(c)+suf;requestAnimationFrame(tick);}else el.textContent=t+suf;})();
      cio.unobserve(el);
    });},{threshold:.5});
    counters.forEach(function(c){cio.observe(c);});
  }

  /* Filters */
  var chips=document.querySelectorAll('.chip');
  if(chips.length){
    chips.forEach(function(chip){chip.addEventListener('click',function(){
      chips.forEach(function(c){c.classList.remove('active');});chip.classList.add('active');
      var f=chip.dataset.filter;
      document.querySelectorAll('[data-cat]').forEach(function(item){
        item.style.display=(f==='all'||item.dataset.cat===f)?'':'none';
      });
    });});
  }

  /* Donation amount + frequency */
  var amts=document.querySelectorAll('.amt'), customAmt=document.getElementById('customAmount');
  amts.forEach(function(a){a.addEventListener('click',function(){amts.forEach(function(x){x.classList.remove('active');});a.classList.add('active');if(customAmt)customAmt.value=a.dataset.val;});});
  var freqBtns=document.querySelectorAll('.freq-toggle button');
  freqBtns.forEach(function(b){b.addEventListener('click',function(){freqBtns.forEach(function(x){x.classList.remove('active');});b.classList.add('active');});});

  /* Donate proceed -> email + WhatsApp (until gateway live) */
  var donateBtn=document.getElementById('donateProceed');
  if(donateBtn){
    donateBtn.addEventListener('click',function(){
      var amount=customAmt?customAmt.value:'';
      var freq=document.querySelector('.freq-toggle button.active');
      var desig=document.getElementById('ddesig');
      var name=(document.getElementById('dname')||{}).value||'';
      var msg=document.getElementById('donateMsg');
      if(!amount||+amount<=0){alert('Please choose or enter an amount.');return;}
      var freqTxt=freq?freq.textContent:'One-time', desigTxt=desig?desig.value:'Where needed most';
      /* ============ PAYMENT GATEWAY HOOK ============
         When your Flutterwave / Pesapal account (registered via the
         SACCO) is approved, replace this block with the checkout call.
         amount, freqTxt, desigTxt, name are all ready to pass.
      ================================================ */
      var text=encodeURIComponent('Hello Stream of Hope! I would like to make a '+freqTxt.toLowerCase()+' gift of '+amount+' towards "'+desigTxt+'".'+(name?' My name is '+name+'.':'')+' Please share payment details.');
      var wa='https://wa.me/'+window.SOH.whatsapp+'?text='+text;
      var mail='mailto:'+window.SOH.email+'?subject='+encodeURIComponent('Donation pledge — '+desigTxt)+'&body='+text;
      if(msg){msg.className='form-msg ok';
        msg.innerHTML='Thank you'+(name?', '+name.split(' ')[0]:'')+'! Complete your '+freqTxt.toLowerCase()+' gift of '+amount+': <a href="'+wa+'" target="_blank" style="color:#1eb457;font-weight:700">WhatsApp us</a> or <a href="'+mail+'" style="color:#2b4a8b;font-weight:700">email us</a>. You can also use the mobile-money or bank details shown here.';}
    });
  }

  /* Generic forms -> email + WhatsApp */
  document.querySelectorAll('form[data-route]').forEach(function(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      function g(id){var el=form.querySelector('#'+id);return el?el.value:'';}
      var name=g('cname'),email=g('cemail'),reason=g('creason'),body=g('cmsg');
      var summary='Name: '+name+'\nEmail: '+email+'\nInterest: '+reason+'\n\n'+body;
      var msg=form.querySelector('.form-msg');
      var wa='https://wa.me/'+window.SOH.whatsapp+'?text='+encodeURIComponent(summary);
      var mail='mailto:'+window.SOH.email+'?subject='+encodeURIComponent('Website enquiry — '+reason)+'&body='+encodeURIComponent(summary);
      if(msg){msg.className='form-msg ok';
        msg.innerHTML='Thanks'+(name?', '+name.split(' ')[0]:'')+'! Send your message via <a href="'+wa+'" target="_blank" style="color:#1eb457;font-weight:700">WhatsApp</a> or <a href="'+mail+'" style="color:#2b4a8b;font-weight:700">email</a>.';}
    });
  });

  /* Sponsor modal */
  var modal=document.getElementById('sponsorModal');
  if(modal){
    var mImg=modal.querySelector('[data-m="img"]'), mTitle=modal.querySelector('[data-m="title"]'),
        mMeta=modal.querySelector('[data-m="meta"]'), mDesc=modal.querySelector('[data-m="desc"]'),
        mHow=modal.querySelector('[data-m="how"]'), mWa=modal.querySelector('[data-m="wa"]'), mMail=modal.querySelector('[data-m="mail"]');
    function openM(card){
      var d=card.dataset;
      mImg.src=d.img;mImg.alt=d.title;mTitle.textContent=d.title;mMeta.textContent=d.meta;mDesc.textContent=d.desc;
      var steps=(d.how||'').split('|').filter(Boolean);
      mHow.innerHTML=steps.map(function(s,i){return '<li><span class="n">'+(i+1)+'</span><span>'+s+'</span></li>';}).join('');
      var text=encodeURIComponent('Hello Stream of Hope! I would like to sponsor: '+d.title+'. Please tell me how to proceed.');
      mWa.href='https://wa.me/'+window.SOH.whatsapp+'?text='+text;
      mMail.href='mailto:'+window.SOH.email+'?subject='+encodeURIComponent('Sponsorship — '+d.title)+'&body='+text;
      modal.classList.add('open');document.body.style.overflow='hidden';
    }
    function closeM(){modal.classList.remove('open');document.body.style.overflow='';}
    document.querySelectorAll('.sponsor-card').forEach(function(c){c.addEventListener('click',function(){openM(c);});});
    modal.querySelector('.modal-close').addEventListener('click',closeM);
    modal.querySelector('.modal-back').addEventListener('click',closeM);
    document.addEventListener('keydown',function(e){if(e.key==='Escape')closeM();});
  }

  /* Inject org details */
  document.querySelectorAll('[data-soh]').forEach(function(el){var k=el.dataset.soh;if(window.SOH[k])el.textContent=window.SOH[k];});
  document.querySelectorAll('a[data-soh-wa]').forEach(function(a){a.href='https://wa.me/'+window.SOH.whatsapp;});
  document.querySelectorAll('a[data-soh-mail]').forEach(function(a){a.href='mailto:'+window.SOH.email;});
  var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();

  /* ============ ROLLING ZOOM-TO-LOCATION MAP ============ */
  var mapEl=document.getElementById('soh-map');
  if(mapEl&&window.L){
    var map=L.map('soh-map',{zoomControl:false,scrollWheelZoom:false,dragging:true,attributionControl:true})
      .setView([3.5,22],3); // start zoomed out on Africa
    var primary=L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',{
      attribution:'&copy; OpenStreetMap &copy; CARTO',maxZoom:18
    });
    var tileErrors=0;
    primary.on('tileerror',function(){
      tileErrors++;
      if(tileErrors===4){ // primary failing — swap to OSM standard
        map.removeLayer(primary);
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
          attribution:'&copy; OpenStreetMap contributors',maxZoom:18
        }).addTo(map);
      }
    });
    primary.addTo(map);
    L.control.zoom({position:'topright'}).addTo(map);
    var pin=L.circleMarker([window.SOH.lat,window.SOH.lng],{radius:9,color:'#fff',weight:3,fillColor:'#f2a63b',fillOpacity:1}).addTo(map);
    pin.bindTooltip('Stream of Hope · '+window.SOH.place,{permanent:true,direction:'top',offset:[0,-8],className:'map-pin-label'});
    var flown=false;
    var mio=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting&&!flown){
        flown=true;
        setTimeout(function(){
          map.flyTo([window.SOH.lat,window.SOH.lng],9,{duration:4.2,easeLinearity:.18});
          setTimeout(function(){
            // gentle pulse on the pin
            var r=9,dir=1;setInterval(function(){r+=dir*0.4;if(r>13||r<9)dir*=-1;pin.setRadius(r);},70);
          },4300);
        },500);
      }
    });},{threshold:.4});
    mio.observe(mapEl);
    setTimeout(function(){map.invalidateSize();},300);
  }
})();

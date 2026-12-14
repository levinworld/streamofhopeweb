/* Stream of Hope v4 interactivity */
(function(){
  "use strict";

  /* ============================================================
     ORGANIZATION SETTINGS
     These defaults are overridden by content/settings.json, which
     you edit in the admin dashboard (yoursite.com/admin). Editing
     there updates the whole site. You can also edit them here.
     ============================================================ */
  window.SOH = {
    email: "info@streamofhopeug.org",
    phone: "+256 200 930 599",
    whatsapp: "256751997922",
    momo: "MTN MoMo: +256 775 230 868",
    airtel: "Airtel Money: +256 740 738 213",
    bankName: "DFCU Bank",
    bankAcct: "USD A/C 02410011842477 · Swift DFCUUGKA",
    lat: 0.9470, lng: 33.1200, place: "Kamuli, Busoga, Uganda",
    social: {
      facebook: "https://www.facebook.com/streamofhopeug/",
      x: "https://x.com/streamofhopeug"
    }
  };

  // Try to load live settings from the CMS-managed JSON (works on the live site).
  function loadJSON(url){return fetch(url).then(function(r){return r.ok?r.json():null;}).catch(function(){return null;});}
  Promise.all([loadJSON('content/settings.json'),loadJSON('content/social.json')]).then(function(res){
    if(res[0]){Object.assign(window.SOH,res[0]); if(res[0].formspree_id) window.SOH_FORMSPREE=res[0].formspree_id;}
    if(res[1]) window.SOH.social=Object.assign(window.SOH.social||{},res[1]);
    applySettings();
  });
  function applySettings(){
    document.querySelectorAll('[data-soh]').forEach(function(el){var k=el.dataset.soh;if(window.SOH[k])el.textContent=window.SOH[k];});
    document.querySelectorAll('a[data-soh-wa]').forEach(function(a){a.href='https://wa.me/'+window.SOH.whatsapp;});
    document.querySelectorAll('a[data-soh-mail]').forEach(function(a){a.href='mailto:'+window.SOH.email;if(a.children.length===0&&a.textContent.indexOf('@')>-1)a.textContent=window.SOH.email;});
    document.querySelectorAll('a[data-soh-tel]').forEach(function(a){a.href='tel:'+(window.SOH.phone||'').replace(/\s/g,'');});
  }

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
      var mail='mailto:'+window.SOH.email+'?subject='+encodeURIComponent('Donation pledge, '+desigTxt)+'&body='+text;
      if(msg){msg.className='form-msg ok';
        msg.innerHTML='Thank you'+(name?', '+name.split(' ')[0]:'')+'! Complete your '+freqTxt.toLowerCase()+' gift of '+amount+': <a href="'+wa+'" target="_blank" style="color:#1eb457;font-weight:700">WhatsApp us</a> or <a href="'+mail+'" style="color:#2b4a8b;font-weight:700">email us</a>. You can also use the mobile-money or bank details shown here.';}
    });
  }

  /* Generic forms -> Formspree (if configured) + WhatsApp/email fallback.
     Set your Formspree form ID below (create a free form at formspree.io).
     Example: window.SOH_FORMSPREE = "xbljkqrd"; */
  window.SOH_FORMSPREE = window.SOH_FORMSPREE || "YOUR_FORMSPREE_ID";
  document.querySelectorAll('form[data-route]').forEach(function(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      function g(id){var el=form.querySelector('#'+id);return el?el.value:'';}
      var name=g('cname'),email=g('cemail'),reason=g('creason'),body=g('cmsg');
      var summary='Name: '+name+'\nEmail: '+email+'\nInterest: '+reason+'\n\n'+body;
      var msg=form.querySelector('.form-msg');
      var wa='https://wa.me/'+window.SOH.whatsapp+'?text='+encodeURIComponent(summary);
      var mail='mailto:'+window.SOH.email+'?subject='+encodeURIComponent('Website enquiry, '+reason)+'&body='+encodeURIComponent(summary);
      var useFormspree = form.hasAttribute('data-formspree') && window.SOH_FORMSPREE && window.SOH_FORMSPREE!=="YOUR_FORMSPREE_ID";
      if(useFormspree){
        var btn=form.querySelector('button[type="submit"]'); if(btn){btn.disabled=true;btn.textContent='Sending...';}
        fetch('https://formspree.io/f/'+window.SOH_FORMSPREE,{
          method:'POST',headers:{'Accept':'application/json'},body:new FormData(form)
        }).then(function(r){
          if(btn){btn.disabled=false;btn.textContent='Send message';}
          if(r.ok){form.reset();if(msg){msg.className='form-msg ok';msg.innerHTML='Thank you'+(name?', '+name.split(' ')[0]:'')+'! Your message has been sent. We will reply soon.';}}
          else{showFallback();}
        }).catch(showFallback);
      } else { showFallback(); }
      function showFallback(){
        var btn=form.querySelector('button[type="submit"]'); if(btn){btn.disabled=false;btn.textContent='Send message';}
        if(msg){msg.className='form-msg ok';
          msg.innerHTML='Thanks'+(name?', '+name.split(' ')[0]:'')+'! Send your message via <a href="'+wa+'" target="_blank" style="color:#1eb457;font-weight:700">WhatsApp</a> or <a href="'+mail+'" style="color:#2b4a8b;font-weight:700">email</a>.';}
      }
    });
  });

  /* Sponsor modal */
  var modal=document.getElementById('sponsorModal');
  function bindSponsorCards(){
    if(!modal) return;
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
      mMail.href='mailto:'+window.SOH.email+'?subject='+encodeURIComponent('Sponsorship, '+d.title)+'&body='+text;
      modal.classList.add('open');document.body.style.overflow='hidden';
    }
    function closeM(){modal.classList.remove('open');document.body.style.overflow='';}
    document.querySelectorAll('.sponsor-card').forEach(function(c){
      if(c._bound) return; c._bound=true;
      c.addEventListener('click',function(){openM(c);});
    });
    if(!modal._bound){modal._bound=true;
      modal.querySelector('.modal-close').addEventListener('click',closeM);
      modal.querySelector('.modal-back').addEventListener('click',closeM);
      document.addEventListener('keydown',function(e){if(e.key==='Escape')closeM();});
    }
  }
  bindSponsorCards();

  /* Inject org details */
  document.querySelectorAll('[data-soh]').forEach(function(el){var k=el.dataset.soh;if(window.SOH[k])el.textContent=window.SOH[k];});
  document.querySelectorAll('a[data-soh-wa]').forEach(function(a){a.href='https://wa.me/'+window.SOH.whatsapp;});
  document.querySelectorAll('a[data-soh-mail]').forEach(function(a){a.href='mailto:'+window.SOH.email;});
  var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();

  /* ============ ROTATING GLOBE (canvas, no network) ============ */
  var globe=document.getElementById('soh-globe');
  if(globe&&globe.getContext){
    var ctx=globe.getContext('2d'), W=globe.width, H=globe.height, R=W*0.42, cx=W/2, cy=H/2;
    // Simplified landmass points (lat,lng) sampled so continents read; Uganda emphasised.
    var land=[];
    // generate pseudo-continents via a coarse grid with a mask function
    function isLand(lat,lng){
      // crude continental masks (good enough for a stylised globe)
      function box(la1,la2,lo1,lo2){return lat>=la1&&lat<=la2&&lng>=lo1&&lng<=lo2;}
      return (
        box(-35,37,-18,52)||            // Africa + Arabia
        box(8,72,-12,45)||              // Europe
        box(5,75,45,180)||              // Asia
        box(-45,-10,112,155)||          // Australia
        box(7,72,-168,-52)||            // N America
        box(-56,12,-82,-34)             // S America
      );
    }
    for(var la=-80;la<=80;la+=4){
      for(var lo=-180;lo<=180;lo+=4){
        if(isLand(la,lo)) land.push([la,lo]);
      }
    }
    var UG=[1.0,33.0]; // Uganda approx
    var rot=0;
    function project(lat,lng,rot){
      var la=lat*Math.PI/180, lo=(lng+rot)*Math.PI/180;
      var x=Math.cos(la)*Math.sin(lo), y=Math.sin(la), z=Math.cos(la)*Math.cos(lo);
      return {x:cx+x*R, y:cy-y*R, z:z};
    }
    function draw(){
      ctx.clearRect(0,0,W,H);
      // ocean sphere
      var grd=ctx.createRadialGradient(cx-R*0.3,cy-R*0.3,R*0.2,cx,cy,R);
      grd.addColorStop(0,'#3a5fb0'); grd.addColorStop(1,'#1b2f5e');
      ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fillStyle=grd;ctx.fill();
      // land dots
      for(var i=0;i<land.length;i++){
        var p=project(land[i][0],land[i][1],rot);
        if(p.z>0){
          var a=0.35+p.z*0.55;
          ctx.beginPath();ctx.arc(p.x,p.y,1.7+p.z*1.2,0,7);
          ctx.fillStyle='rgba(150,195,255,'+a+')';ctx.fill();
        }
      }
      // atmosphere rim
      ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.strokeStyle='rgba(140,185,255,.5)';ctx.lineWidth=2;ctx.stroke();
      rot-=0.18;
      requestAnimationFrame(draw);
    }
    // Start immediately so the globe is never blank, even before scroll.
    draw();
  }

  /* ============ (legacy) Leaflet map, if present ============ */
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
      if(tileErrors===4){ // primary failing, swap to OSM standard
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


  /* ============ CMS-DRIVEN DYNAMIC SECTIONS ============
     These render from the JSON files you edit in /admin.
     If the JSON can't be loaded (e.g. local file preview),
     the HTML already on the page is kept as a fallback. */
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

  // Board/leadership grid
  var boardGrid=document.querySelector('[data-cms="board"]');
  if(boardGrid){
    loadJSON('content/board.json').then(function(d){
      if(!d||!d.members||!d.members.length) return;
      boardGrid.innerHTML=d.members.map(function(m,i){
        return '<div class="member reveal'+(i%4?' d'+(i%4):'')+'">'+
          '<div class="pic"><img src="'+esc(m.photo)+'" alt="'+esc(m.name)+'"></div>'+
          '<b>'+esc(m.name)+'</b><span>'+esc(m.role)+'</span></div>';
      }).join('');
      revealNew(boardGrid);
    });
  }

  // Sponsor children grid
  var childGrid=document.querySelector('[data-cms="children"]');
  if(childGrid){
    loadJSON('content/children.json').then(function(d){
      if(!d||!d.children||!d.children.length) return;
      childGrid.innerHTML=d.children.map(function(c,i){
        var how="Choose monthly or one-off sponsorship|We share "+c.name+"'s school and progress details|Send your gift via mobile money, bank, or WhatsApp|Receive termly updates on their progress";
        return '<button class="sponsor-card reveal'+(i%3?' d'+(i%3):'')+'" data-cat="child"'+
          ' data-img="'+esc(c.photo)+'" data-title="'+esc(c.name+', '+c.age+' · '+c.location)+'"'+
          ' data-meta="Education Sponsorship · $'+esc(c.monthly)+'/month"'+
          ' data-desc="'+esc(c.story)+'" data-how="'+esc(how)+'">'+
          '<div class="sc-media"><img src="'+esc(c.photo)+'" alt="'+esc(c.name)+'"><span class="badge">Education</span></div>'+
          '<div class="sc-body"><h3>'+esc(c.name)+', '+esc(c.age)+'</h3><div class="meta">'+esc(c.location)+' · Education</div>'+
          '<p>'+esc(c.short)+'</p><div class="progress"><span style="width:'+esc(c.progress)+'%"></span></div>'+
          '<div class="progress-lbl">'+esc(c.progress)+'% of yearly support pledged</div></div></button>';
      }).join('');
      revealNew(childGrid);
      bindSponsorCards();
    });
  }

  // Gallery
  var galleryEl=document.querySelector('[data-cms="gallery"]');
  if(galleryEl){
    loadJSON('content/gallery.json').then(function(d){
      if(!d||!d.photos||!d.photos.length) return;
      galleryEl.innerHTML=d.photos.map(function(p){
        return '<figure'+(p.tall?' class="tall"':'')+'><img src="'+esc(p.image)+'" alt="'+esc(p.caption||'')+'"></figure>';
      }).join('');
    });
  }

  function revealNew(root){
    root.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
  }

  /* ===== Homepage hero text + accordion from home.json ===== */
  var hasHomeHooks=document.querySelector('[data-cms-home]')||document.querySelector('[data-cms="areas"]');
  if(hasHomeHooks){
    loadJSON('content/home.json').then(function(d){
      if(!d) return;
      // hero text
      document.querySelectorAll('[data-cms-home]').forEach(function(el){
        var k=el.getAttribute('data-cms-home'); if(d[k]) el.textContent=d[k];
      });
      // accordion panels
      var acc=document.querySelector('.accordion[data-cms="areas"]');
      if(acc&&d.areas&&d.areas.length){
        acc.innerHTML=d.areas.map(function(a,i){
          return '<div class="acc-panel'+(i===0?' active':'')+'" data-i="'+i+'">'+
            '<img src="'+esc(a.image)+'" alt="'+esc(a.title)+'">'+
            '<span class="acc-num">'+(i+1)+'</span>'+
            '<span class="acc-label">'+esc(a.title)+'</span>'+
            '<div class="acc-body"><h3>'+esc(a.title)+'</h3><p>'+esc(a.text)+'</p>'+
            '<a href="programs.html" class="btn btn-ochre">Learn more</a></div></div>';
        }).join('');
        initAccordion(acc);
      }
    });
  }
  function initAccordion(acc){
    var panels=[].slice.call(acc.querySelectorAll('.acc-panel'));
    if(!panels.length) return;
    var cur=0, timer, paused=false;
    function go(n){
      panels[cur].classList.remove('active');
      cur=(n+panels.length)%panels.length;
      panels[cur].classList.add('active');
    }
    function start(){timer=setInterval(function(){if(!paused)go(cur+1);},3800);}
    panels.forEach(function(p,i){
      p.addEventListener('mouseenter',function(){go(i);paused=true;});
      p.addEventListener('mouseleave',function(){paused=false;});
      p.addEventListener('click',function(){go(i);});
    });
    start();
  }

  /* ===== Welcome pop-up ===== */
  (function(){
    // show once per browser session
    try{ if(sessionStorage.getItem('soh_popup_seen')) return; }catch(e){}
    loadJSON('content/popup.json').then(function(p){
      if(!p||p.enabled===false) return;
      var ov=document.createElement('div');
      ov.className='soh-popup';
      var pts=(p.points||[]).map(function(x){return '<li>'+esc(x)+'</li>';}).join('');
      var img=p.image?'<div class="pp-media" style="background-image:url(\''+esc(p.image)+'\')"></div>':'';
      var btn2=p.secondaryLabel?'<a href="'+esc(p.secondaryLink||'#')+'" class="btn btn-outline-white">'+esc(p.secondaryLabel)+'</a>':'';
      ov.innerHTML=
        '<div class="pp-back"></div>'+
        '<div class="pp-card" role="dialog" aria-modal="true">'+
          '<button class="pp-close" aria-label="Close">×</button>'+
          '<div class="pp-left">'+
            '<span class="eyebrow">'+esc(p.eyebrow||'')+'</span>'+
            '<h2>'+esc(p.heading||'')+'</h2>'+
            '<p>'+esc(p.text||'')+'</p>'+
            (pts?'<ul class="pp-points">'+pts+'</ul>':'')+
            '<div class="pp-actions"><a href="'+esc(p.primaryLink||'#')+'" class="btn btn-ochre btn-lg">'+esc(p.primaryLabel||'Donate')+'</a>'+btn2+'</div>'+
          '</div>'+img+
        '</div>';
      document.body.appendChild(ov);
      requestAnimationFrame(function(){ov.classList.add('open');});
      function close(){ov.classList.remove('open');try{sessionStorage.setItem('soh_popup_seen','1');}catch(e){}setTimeout(function(){ov.remove();},400);}
      ov.querySelector('.pp-close').addEventListener('click',close);
      ov.querySelector('.pp-back').addEventListener('click',close);
      ov.querySelectorAll('.pp-actions a').forEach(function(a){a.addEventListener('click',close);});
      document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
    });
  })();


  /* ===== Stream Women from JSON ===== */
  if(document.querySelector('[data-cms^="sw-"]')){
    loadJSON('content/stream-women.json').then(function(d){
      if(!d) return;
      var grid=document.querySelector('[data-cms="sw-products"]');
      if(grid&&d.products&&d.products.length){
        grid.innerHTML=d.products.map(function(p,i){
          return '<article class="card reveal'+(i%3?' d'+(i%3):'')+'">'+
            '<div class="card-media"><img src="'+esc(p.image)+'" alt="'+esc(p.title)+'"><span class="tag">'+esc(p.tag)+'</span></div>'+
            '<div class="card-body"><h3>'+esc(p.title)+'</h3><p>'+esc(p.description)+'</p>'+
            '<p style="font-size:.95rem"><strong>Input:</strong> '+esc(p.input)+'. <strong>Output:</strong> '+esc(p.output)+'.</p></div></article>';
        }).join('');
        revealNew(grid);
      }
      var have=document.querySelector('[data-cms="sw-have"]');
      if(have&&d.have) have.innerHTML=d.have.map(function(x){return '<li>'+esc(x)+'</li>';}).join('');
      var need=document.querySelector('[data-cms="sw-need"]');
      if(need&&d.need) need.innerHTML=d.need.map(function(x){return '<li>'+esc(x)+'</li>';}).join('');
    });
  }


  /* ===== Page hero headings from pages.json ===== */
  if(document.querySelector('[data-cms-page]')){
    loadJSON('content/pages.json').then(function(d){
      if(!d) return;
      document.querySelectorAll('[data-cms-page]').forEach(function(el){
        var ref=el.getAttribute('data-cms-page').split('.');
        var page=d[ref[0]]; if(page&&page[ref[1]]) el.textContent=page[ref[1]];
      });
    });
  }

})();

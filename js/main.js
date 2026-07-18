/* ============================================================
   IMPACTO 3-6-9 — main.js
   Loader, parallax, partículas de red, typewriter, reveal,
   menú móvil, navbar on scroll, marquee y formulario WhatsApp.
   ============================================================ */
(function(){
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function wait(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }
  function debounce(fn, wait_){ var t; return function(){ clearTimeout(t); var a=arguments; t=setTimeout(function(){ fn.apply(null,a); }, wait_); }; }

  /* ---------------------------------------------------------
     LOADER
  --------------------------------------------------------- */
  var loaderStart = Date.now();
  var LOADER_MIN = reduceMotion ? 400 : 2100;

  function initLoaderProgress(){
    var fill = document.querySelector('.loader-bar-fill');
    if(!fill) return null;
    var pct = 0;
    var interval = setInterval(function(){
      pct += Math.random()*9;
      if(pct>88) pct = 88;
      fill.style.width = pct + '%';
    }, 180);
    return interval;
  }

  function finishLoading(progressInterval){
    var fill = document.querySelector('.loader-bar-fill');
    if(progressInterval) clearInterval(progressInterval);
    if(fill) fill.style.width = '100%';

    setTimeout(function(){
      var loader = document.getElementById('loader');
      document.body.classList.remove('no-scroll');
      if(loader){
        loader.classList.add('exiting');
        setTimeout(function(){ loader.parentNode && loader.parentNode.removeChild(loader); }, 1250);
      }
      startHeroSequence();
    }, 260);
  }

  function initLoader(){
    document.body.classList.add('no-scroll');
    var progressInterval = initLoaderProgress();
    window.addEventListener('load', function(){
      var elapsed = Date.now() - loaderStart;
      var remaining = Math.max(0, LOADER_MIN - elapsed);
      setTimeout(function(){ finishLoading(progressInterval); }, remaining);
    });
    /* Fallback por si 'load' tarda demasiado o no dispara */
    setTimeout(function(){ finishLoading(progressInterval); }, LOADER_MIN + 5000);
  }

  /* ---------------------------------------------------------
     HERO — secuencia de entrada + typewriter con color animado
  --------------------------------------------------------- */
  var heroSequenceStarted = false;

  function startHeroSequence(){
    if(heroSequenceStarted) return;
    heroSequenceStarted = true;
    var badge = document.getElementById('hero-badge');
    if(badge) badge.classList.add('show');
    setTimeout(runTypewriter, reduceMotion ? 0 : 480);
  }

  async function runTypewriter(){
    var heading = document.getElementById('hero-heading');
    if(!heading){ revealHeroExtras(); return; }
    var lines = Array.prototype.slice.call(heading.querySelectorAll('.line'));

    if(reduceMotion){
      lines.forEach(function(line){
        var target = line.querySelector('.type-target');
        if(target) target.textContent = line.getAttribute('data-text') || '';
      });
      revealHeroExtras();
      return;
    }

    for(var i=0;i<lines.length;i++){
      var line = lines[i];
      var target = line.querySelector('.type-target');
      var text = line.getAttribute('data-text') || '';
      var cursor = document.createElement('span');
      cursor.className = 'cursor';
      line.appendChild(cursor);
      for(var c=1;c<=text.length;c++){
        target.textContent = text.slice(0,c);
        await wait(34);
      }
      cursor.remove();
      await wait(160);
    }

    var lastLine = lines[lines.length-1];
    if(lastLine){
      var finalCursor = document.createElement('span');
      finalCursor.className = 'cursor';
      lastLine.appendChild(finalCursor);
    }
    revealHeroExtras();
  }

  function revealHeroExtras(){
    var sub = document.getElementById('hero-sub');
    var ctas = document.getElementById('hero-ctas');
    var trust = document.getElementById('hero-trust');
    if(sub) sub.classList.add('show');
    setTimeout(function(){ ctas && ctas.classList.add('show'); }, 200);
    setTimeout(function(){ trust && trust.classList.add('show'); }, 380);
  }

  /* ---------------------------------------------------------
     NAVBAR on scroll
  --------------------------------------------------------- */
  function initNavbar(){
    var nav = document.getElementById('navbar');
    if(!nav) return;
    function onScroll(){ nav.classList.toggle('scrolled', window.scrollY > 40); }
    window.addEventListener('scroll', onScroll, { passive:true });
    onScroll();
  }

  /* ---------------------------------------------------------
     MENÚ MÓVIL
  --------------------------------------------------------- */
  function initMobileMenu(){
    var btn = document.getElementById('hamburger');
    var menu = document.getElementById('mob-menu');
    if(!btn || !menu) return;

    function close(){
      btn.classList.remove('is-open');
      menu.classList.remove('is-open');
      btn.setAttribute('aria-expanded','false');
      document.body.classList.remove('no-scroll');
    }
    function open(){
      btn.classList.add('is-open');
      menu.classList.add('is-open');
      btn.setAttribute('aria-expanded','true');
      document.body.classList.add('no-scroll');
    }
    btn.addEventListener('click', function(){
      menu.classList.contains('is-open') ? close() : open();
    });
    menu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', close); });
  }

  /* ---------------------------------------------------------
     SCROLL REVEAL
  --------------------------------------------------------- */
  function initReveal(){
    var els = document.querySelectorAll('.reveal');
    if(!els.length) return;
    if(!('IntersectionObserver' in window)){
      els.forEach(function(el){ el.classList.add('in-view'); });
      return;
    }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold:0.15, rootMargin:'0px 0px -60px 0px' });
    els.forEach(function(el){ io.observe(el); });
  }

  /* ---------------------------------------------------------
     MARQUEE
  --------------------------------------------------------- */
  function initMarquee(){
    var el = document.getElementById('marquee');
    if(!el) return;
    var phrases = ['Cooperación','Comunidad','Red de Beneficios','Consumo Inteligente','Impacto 3-6-9','Crecimiento Colectivo','Cooperativa de Consumo'];
    function build(){
      return phrases.map(function(p){ return '<span>'+p+'<i class="fa-solid fa-circle" aria-hidden="true"></i></span>'; }).join('');
    }
    el.innerHTML = build() + build();
  }

  /* ---------------------------------------------------------
     PARALLAX de fondos (movimiento en scroll, sin
     background-attachment:fixed para compatibilidad total
     con iOS / Android)
  --------------------------------------------------------- */
  function initParallax(){
    if(reduceMotion) return;
    var els = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
    if(!els.length) return;
    var ticking = false;

    function update(){
      els.forEach(function(el){
        var speed = parseFloat(el.getAttribute('data-parallax')) || 0.15;
        var host = el.parentElement;
        var rect = host.getBoundingClientRect();
        var offset = Math.max(-80, Math.min(80, rect.top * speed));
        el.style.transform = 'translate3d(0,' + offset + 'px,0)';
      });
      ticking = false;
    }
    window.addEventListener('scroll', function(){
      if(!ticking){ requestAnimationFrame(update); ticking = true; }
    }, { passive:true });
    window.addEventListener('resize', debounce(update, 150));
    update();
  }

  /* ---------------------------------------------------------
     PARTÍCULAS CSS — capas decorativas en secciones secundarias
  --------------------------------------------------------- */
  function initParticleLayers(){
    var layers = document.querySelectorAll('.particles-layer');
    layers.forEach(function(layer){
      var count = window.innerWidth < 640 ? 8 : 16;
      for(var i=0;i<count;i++){
        var dot = document.createElement('span');
        dot.className = 'particle';
        var size = (Math.random()*3+1.5).toFixed(1);
        dot.style.width = size + 'px';
        dot.style.height = size + 'px';
        dot.style.left = (Math.random()*100).toFixed(1) + '%';
        dot.style.bottom = (Math.random()*30 - 5).toFixed(1) + '%';
        dot.style.animationDuration = (Math.random()*8+9).toFixed(1) + 's';
        dot.style.animationDelay = (Math.random()*9).toFixed(1) + 's';
        layer.appendChild(dot);
      }
    });
  }

  /* ---------------------------------------------------------
     CANVAS DE RED — partículas conectadas en el Hero
     (representa visualmente la idea de "red de personas")
  --------------------------------------------------------- */
  function initHeroCanvas(){
    var canvas = document.getElementById('hero-canvas');
    if(!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    var w, h, dpr, particles = [];
    var count = window.innerWidth < 640 ? 24 : 54;
    var linkDist = window.innerWidth < 640 ? 100 : 140;
    var running = true;

    function resize(){
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth; h = canvas.offsetHeight;
      canvas.width = Math.max(1, w*dpr);
      canvas.height = Math.max(1, h*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    function seed(){
      particles = [];
      for(var i=0;i<count;i++){
        particles.push({
          x: Math.random()*w, y: Math.random()*h,
          vx: (Math.random()-0.5)*0.28, vy:(Math.random()-0.5)*0.28,
          r: Math.random()*1.6+0.7
        });
      }
    }
    function frame(){
      if(!running) return;
      ctx.clearRect(0,0,w,h);
      for(var i=0;i<particles.length;i++){
        var p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if(p.x < 0 || p.x > w) p.vx *= -1;
        if(p.y < 0 || p.y > h) p.vy *= -1;
      }
      for(var a=0;a<particles.length;a++){
        for(var b=a+1;b<particles.length;b++){
          var pa = particles[a], pb = particles[b];
          var dx = pa.x-pb.x, dy = pa.y-pb.y;
          var dist = Math.sqrt(dx*dx+dy*dy);
          if(dist < linkDist){
            ctx.strokeStyle = 'rgba(49,255,251,' + ((1-dist/linkDist)*0.22).toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(pa.x,pa.y); ctx.lineTo(pb.x,pb.y); ctx.stroke();
          }
        }
      }
      for(var k=0;k<particles.length;k++){
        var pt = particles[k];
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI*2);
        ctx.fillStyle = 'rgba(210,250,255,0.9)';
        ctx.shadowColor = 'rgba(49,255,251,0.85)';
        ctx.shadowBlur = 6;
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }

    resize(); seed();
    if(reduceMotion){
      frame(); running = false; /* dibuja una sola vez, sin animación continua */
    } else {
      requestAnimationFrame(frame);
    }
    window.addEventListener('resize', debounce(function(){ resize(); seed(); }, 200));
    document.addEventListener('visibilitychange', function(){
      if(document.hidden){ running = false; }
      else if(!reduceMotion){ running = true; requestAnimationFrame(frame); }
    });
  }

  /* ---------------------------------------------------------
     FORMULARIO DE CONTACTO → WhatsApp
  --------------------------------------------------------- */
  function initContactForm(){
    var form = document.getElementById('wa-form');
    if(!form) return;
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var name = (document.getElementById('f-name')||{}).value || '';
      var interest = (document.getElementById('f-interest')||{}).value || 'Cotización general';
      var msg = (document.getElementById('f-msg')||{}).value || '';

      var text = 'Hola, mi nombre es ' + (name.trim() || 'un visitante del sitio') +
        '. Vi la página de Impacto 3-6-9 y me interesa: ' + interest + '.';
      if(msg.trim()) text += ' Detalle: ' + msg.trim();

      var url = 'https://wa.me/525564819302?text=' + encodeURIComponent(text);
      window.open(url, '_blank', 'noopener');
    });
  }

  /* ---------------------------------------------------------
     AÑO EN FOOTER
  --------------------------------------------------------- */
  function initYear(){
    var y = document.getElementById('year');
    if(y) y.textContent = new Date().getFullYear();
  }

  /* ---------------------------------------------------------
     INIT
  --------------------------------------------------------- */
  function init(){
    initLoader();
    initNavbar();
    initMobileMenu();
    initReveal();
    initMarquee();
    initParallax();
    initParticleLayers();
    initHeroCanvas();
    initContactForm();
    initYear();
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

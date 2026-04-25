/* global.js — Inox Toptech */

// ── CURSOR ────────────────────────────────────────────────
(function(){
  const dot=document.getElementById('cx'),ring=document.getElementById('cr');
  if(!dot||!ring)return;
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove',e=>{
    mx=e.clientX;my=e.clientY;
    dot.style.left=mx+'px';dot.style.top=my+'px';
  });
  (function loop(){
    rx+=(mx-rx)*.09;ry+=(my-ry)*.09;
    ring.style.left=rx+'px';ring.style.top=ry+'px';
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll('a,button,[data-h]').forEach(el=>{
    el.addEventListener('mouseenter',()=>document.body.classList.add('hov'));
    el.addEventListener('mouseleave',()=>document.body.classList.remove('hov'));
  });
})();

// ── SCROLL REVEAL ─────────────────────────────────────────
(function(){
  const els=document.querySelectorAll('[rv]');
  if(!els.length)return;
  const io=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(!e.isIntersecting)return;
      const d=+e.target.dataset.d||0;
      setTimeout(()=>e.target.classList.add('vis'),d);
      io.unobserve(e.target);
    });
  },{threshold:.1});
  els.forEach(el=>io.observe(el));
})();

// ── NAV SCROLL ────────────────────────────────────────────
(function(){
  const nav=document.querySelector('.gnav');
  if(!nav)return;
  window.addEventListener('scroll',()=>nav.classList.toggle('stuck',scrollY>60),{passive:true});
})();

// ── ACTIVE NAV LINK ───────────────────────────────────────
(function(){
  const cur=(location.pathname.split('/').pop()||'index.html');
  document.querySelectorAll('.gnav-links a').forEach(a=>{
    if((a.getAttribute('href')||'').split('/').pop()===cur)a.classList.add('on');
  });
})();

// ── COUNTER ANIM ──────────────────────────────────────────
(function(){
  const els=document.querySelectorAll('[data-count]');
  if(!els.length)return;
  const io=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(!e.isIntersecting)return;
      const el=e.target;
      const target=parseFloat(el.dataset.count);
      const suf=el.dataset.suf||'';
      const dur=1900;
      const t0=performance.now();
      (function tick(now){
        const p=Math.min((now-t0)/dur,1);
        const ease=1-Math.pow(1-p,4);
        el.textContent=(Number.isInteger(target)?Math.round:v=>v.toFixed(1))(target*ease)+suf;
        if(p<1)requestAnimationFrame(tick);
      })(t0);
      io.unobserve(el);
    });
  },{threshold:.5});
  els.forEach(el=>io.observe(el));
})();

// ── PAGE TRANSITION ───────────────────────────────────────
(function(){
  const veil=document.getElementById('veil');
  if(!veil)return;
  veil.classList.add('out');
  veil.addEventListener('animationend',()=>veil.classList.remove('in','out'),{once:false});
  document.querySelectorAll('a[href]').forEach(a=>{
    const h=a.getAttribute('href')||'';
    if(h.startsWith('#')||h.startsWith('mailto')||h.startsWith('tel')||a.target==='_blank')return;
    a.addEventListener('click',e=>{
      e.preventDefault();
      veil.classList.remove('out');
      veil.classList.add('in');
      veil.addEventListener('animationend',()=>{location.href=h;},{once:true});
    });
  });
})();

// ── HASH SCROLL ───────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const t=document.querySelector(a.getAttribute('href'));
    if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'});}
  });
});

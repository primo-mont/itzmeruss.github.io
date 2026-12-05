'use strict';
// EDIT THIS: enter the public professional email you want visitors to see.
const CONTACT_EMAIL = 'russmonton@gmail.com';
const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
const filters=document.querySelectorAll('[data-filter]'),projects=document.querySelectorAll('[data-category]');
filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let count=0;projects.forEach(p=>{const show=button.dataset.filter==='all'||p.dataset.category===button.dataset.filter;p.hidden=!show;if(show)count++;});document.querySelector('#filter-status').textContent=`Showing ${count} work sample${count===1?'':'s'}.`;}));
document.querySelector('#year').textContent=new Date().getFullYear();
const email=CONTACT_EMAIL.trim();
if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){const link=document.querySelector('#email-link'),copy=document.querySelector('#copy-email'),note=document.querySelector('#contact-note');link.href='mailto:'+email;link.hidden=false;note.textContent=email;if(navigator.clipboard&&window.isSecureContext){copy.hidden=false;copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(email);note.textContent='Email copied: '+email;}catch{note.textContent='Please copy this email manually: '+email;}});}}

// Accessible original artwork lightbox; left/right keys navigate the selected category.
const lightbox=document.querySelector('#lightbox'), lbImg=document.querySelector('#lightbox-image'), lbTitle=document.querySelector('#lightbox-title'), lbPrev=document.querySelector('#lightbox-prev'), lbNext=document.querySelector('#lightbox-next');
let activeSamples=[], activeIndex=0, opener=null;
function renderSample(){const s=activeSamples[activeIndex], img=s.querySelector('img');lbImg.src=img.src;lbImg.alt=img.alt;lbTitle.textContent=s.dataset.title;document.querySelector('#lightbox-count').textContent=`${activeIndex+1} / ${activeSamples.length}`;lbPrev.disabled=activeIndex===0;lbNext.disabled=activeIndex===activeSamples.length-1;}
document.querySelectorAll('.sample').forEach(s=>s.addEventListener('click',()=>{opener=s;activeSamples=[...document.querySelectorAll('.sample')].filter(x=>x.dataset.gallery===s.dataset.gallery);activeIndex=activeSamples.indexOf(s);renderSample();lightbox.showModal();document.querySelector('#lightbox-close').focus();}));
function stepSample(n){const next=activeIndex+n;if(next>=0&&next<activeSamples.length){activeIndex=next;renderSample();}}
lbPrev.addEventListener('click',()=>stepSample(-1));lbNext.addEventListener('click',()=>stepSample(1));document.querySelector('#lightbox-close').addEventListener('click',()=>lightbox.close());lightbox.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();stepSample(-1);}if(e.key==='ArrowRight'){e.preventDefault();stepSample(1);}});lightbox.addEventListener('close',()=>{if(opener)opener.focus();});lightbox.addEventListener('click',e=>{if(e.target===lightbox){const r=lightbox.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)lightbox.close();}});

// V4.1: scroll effects. No content is hidden while waiting for the observer.
(function initEditorialMotion(){
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const progress=document.createElement('div');
  progress.className='scroll-progress';
  progress.setAttribute('aria-hidden','true');
  document.body.append(progress);
  let scheduled=false;
  function updateProgress(){
    const max=document.documentElement.scrollHeight-window.innerHeight;
    const fraction=max>0?Math.max(0,Math.min(1,window.scrollY/max)):0;
    progress.style.transform=`scaleX(${fraction})`;
    scheduled=false;
  }
  function queueProgress(){if(!scheduled){scheduled=true;requestAnimationFrame(updateProgress);}}
  window.addEventListener('scroll',queueProgress,{passive:true});
  window.addEventListener('resize',queueProgress,{passive:true});
  window.addEventListener('load',queueProgress,{once:true});
  document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',queueProgress));
  queueProgress();
  if(!('IntersectionObserver' in window))return;
  const targets=[...document.querySelectorAll('.hero-copy,.hero-art,.metrics,.section-head,.gallery-heading,.sample,.service-title,.service-grid article,.about > div,.experience-grid article,.tool-grid article,.certificate,.steps article,.contact-banner,.contact-info')];
  const seen=new WeakSet();
  let observer;
  function stopMotion(){
    if(observer)observer.disconnect();
    targets.forEach(el=>{el.classList.remove('ir-enter','ir-side');el.style.removeProperty('--ir-delay');});
  }
  function startMotion(){
    stopMotion();
    if(reduced.matches)return;
    observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        const el=entry.target;
        if(!entry.isIntersecting||seen.has(el))return;
        seen.add(el);observer.unobserve(el);
        if(el.matches(':focus-within')||el.matches(':focus-visible'))return;
        const siblings=[...el.parentElement.children].filter(s=>targets.includes(s));
        const order=Math.max(0,siblings.indexOf(el));
        el.style.setProperty('--ir-delay',`${Math.min(order,3)*65}ms`);
        if(el.matches('.hero-art,.about-art,.contact-info'))el.classList.add('ir-side');
        el.classList.add('ir-enter');
        el.addEventListener('animationend',()=>{el.classList.remove('ir-enter','ir-side');el.style.removeProperty('--ir-delay');},{once:true});
      });
    },{threshold:0.08});
    targets.forEach(el=>{if(!seen.has(el))observer.observe(el);});
  }
  startMotion();
  if(reduced.addEventListener)reduced.addEventListener('change',startMotion);
  else if(reduced.addListener)reduced.addListener(startMotion);
})();

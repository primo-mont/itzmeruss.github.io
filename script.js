'use strict';
// EDIT THIS: enter the public professional email you want visitors to see.
const CONTACT_EMAIL = '';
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

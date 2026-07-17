/* VEST.LAW shared behavior */
function vestMobNav(open){
  var m=document.getElementById('mnav');if(!m)return;
  m.classList.toggle('open',open);
  document.body.style.overflow=open?'hidden':'';
  var b=document.getElementById('burger');if(b)b.setAttribute('aria-expanded',open);
  m.setAttribute('aria-hidden',!open);
}
/* Contact form — front-end validation + placeholder handler.
   TO CONNECT A REAL BACKEND: replace the handler below with a POST to
   Formspree (https://formspree.io) or a Vercel serverless function.
   Example:  fetch('https://formspree.io/f/YOUR_ID',{method:'POST',body:new FormData(form)})  */
function vestSubmit(e){
  e.preventDefault();
  var f=e.target;
  if(!f.reportValidity())return false;
  var ok=document.getElementById('form-ok');
  var box=document.getElementById('form-box');
  if(box)box.style.display='none';
  if(ok)ok.style.display='block';
  window.scrollTo({top:ok?ok.getBoundingClientRect().top+window.scrollY-120:0,behavior:'smooth'});
  return false;
}

let currentLang=localStorage.getItem('jlp-lang')||'en';
function qs(s,c){return(c||document).querySelector(s)}
function qsa(s,c){return[...(c||document).querySelectorAll(s)]}
function applyLanguage(){
  document.documentElement.lang=currentLang;
  document.documentElement.dir=currentLang==='ar'?'rtl':'ltr';
  var t=qs('#langText');if(t)t.textContent=currentLang==='en'?'EN':'العربية';
  qsa('[data-en]').forEach(function(el){
    var v=el.getAttribute('data-'+currentLang);
    if(v)el.textContent=v
  });
  document.body.style.fontFamily=currentLang==='ar'?"'Noto Kufi Arabic',Inter,sans-serif":"Inter,'Noto Kufi Arabic',sans-serif"
}
document.addEventListener('DOMContentLoaded',function(){
  applyLanguage();
  var h=qs('#header'),menu=qs('#nav'),btn=qs('#menuBtn');
  window.addEventListener('scroll',function(){if(h)h.classList.toggle('scrolled',window.scrollY>20)});
  if(btn)btn.addEventListener('click',function(){if(menu)menu.classList.toggle('open')});
  var lt=qs('#langToggle');
  if(lt)lt.addEventListener('click',function(){
    currentLang=currentLang==='en'?'ar':'en';
    localStorage.setItem('jlp-lang',currentLang);
    applyLanguage()
  });
  var obs=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');obs.unobserve(e.target)}})},{threshold:.12});
  qsa('.reveal').forEach(function(el){obs.observe(el)});
  var cf=qs('#contactForm');
  if(cf)cf.addEventListener('submit',function(e){e.preventDefault();alert(currentLang==='ar'?'Thank you! Our team will contact you.':'Thank you! Our team will contact you.');cf.reset()})
});
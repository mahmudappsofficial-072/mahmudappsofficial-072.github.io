(function(){
  const root=document.documentElement;
  const saved=(()=>{try{return localStorage.getItem('tatisaki-language')}catch(e){return null}})();
  function setLanguage(lang){
    const normalized=lang==='bn'?'bn':'en';
    root.lang=normalized;
    try{localStorage.setItem('tatisaki-language',normalized)}catch(e){}
    const toggle=document.querySelector('.lang-toggle');
    if(toggle){toggle.setAttribute('aria-label',normalized==='bn'?'Switch to English':'বাংলায় পরিবর্তন করুন');}
  }
  setLanguage(saved||'en');
  document.addEventListener('DOMContentLoaded',function(){
    const langToggle=document.querySelector('.lang-toggle');
    if(langToggle)langToggle.addEventListener('click',()=>setLanguage(root.lang==='bn'?'en':'bn'));
    const menu=document.querySelector('.menu-toggle');
    const nav=document.querySelector('.main-nav');
    if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}})}
    const year=document.getElementById('year');if(year)year.textContent=String(new Date().getFullYear());
  });
})();

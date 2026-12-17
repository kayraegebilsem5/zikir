(function(){
'use strict';
var ZN = window.ZN = window.ZN || {};
var $ = ZN.$ = function(id){return document.getElementById(id);};
ZN.esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
ZN.norm=function(s){return String(s||'').toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');};
ZN.haptic=function(p){try{if(navigator.vibrate)navigator.vibrate(p);}catch(e){}};
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);return v;}catch(e){return null;}}
ZN.ls=ls;
ZN.getName=function(){var i=parseInt(ls('zm_name'),10);return Number.isFinite(i)&&i>=0&&i<99?i:0;};
ZN.setName=function(i){ls('zm_name',String(i));};
ZN.getCount=function(){var n=parseInt(ls('zm_count'),10);return Number.isFinite(n)&&n>0?n:0;};
ZN.setCount=function(n){ls('zm_count',String(Math.max(0,Math.floor(n)||0)));};
ZN.getTarget=function(){var n=parseInt(ls('zm_target'),10);return [33,99,100].indexOf(n)>=0?n:33;};
ZN.setTarget=function(n){if([33,99,100].indexOf(+n)>=0)ls('zm_target',String(+n));};
ZN.getCity=function(){var i=parseInt(ls('zm_city'),10);return Number.isFinite(i)&&i>=0&&ZN.CITIES&&i<ZN.CITIES.length?i:0;};
ZN.setCity=function(i){ls('zm_city',String(i));};
var toastT;
ZN.toast=function(t){var el=$('toast');if(!el)return;el.textContent=String(t||'');el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){el.classList.remove('on');},2400);};
ZN.openSheet=function(){var b=$('backdrop'),s=$('sheet');if(!b||!s)return;b.classList.add('on');s.classList.add('on');s.setAttribute('aria-hidden','false');};
ZN.closeSheet=function(){var b=$('backdrop'),s=$('sheet');if(b)b.classList.remove('on');if(s){s.classList.remove('on');s.setAttribute('aria-hidden','true');}var nb=$('nameBox');if(nb)nb.classList.remove('open');};
document.addEventListener('click',function(e){if(e.target&&e.target.id==='backdrop')ZN.closeSheet();if(e.target&&e.target.closest&&e.target.closest('#sheetClose'))ZN.closeSheet();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')ZN.closeSheet();});
var ROUTES=['zikir','esma','sureler','kible'],TITLES={zikir:'ZİKİR MATİK',esma:'ESMÂ-ÜL HÜSNÂ',sureler:"KUR'AN · 114 SÛRE",kible:'KIBLE PUSULASI'};
ZN.initShell=function(){var page=document.body.dataset.page||'zikir',rt=$('routeTitle');if(rt)rt.textContent=TITLES[page]||'';document.querySelectorAll('.tab').forEach(function(a){a.classList.toggle('on',a.dataset.route===page);if(a.dataset.route===page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});var pill=$('pill');if(pill){pill.classList.add('no-anim');pill.style.setProperty('--tab',Math.max(0,ROUTES.indexOf(page)));requestAnimationFrame(function(){requestAnimationFrame(function(){pill.classList.remove('no-anim');});});}var sw=$('sweep');if(sw){sw.classList.remove('run');void sw.offsetWidth;sw.classList.add('run');}var p=document.querySelector('.page');if(p)requestAnimationFrame(function(){p.classList.add('entering');});};
ZN.initShell();
if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost')){window.addEventListener('load',function(){navigator.serviceWorker.register('./sw.js').catch(function(err){console.warn('Çevrimdışı destek etkinleştirilemedi:',err);});});}
})();
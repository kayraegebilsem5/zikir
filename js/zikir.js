(function(){
'use strict';
var $=ZN.$,idx=ZN.getName(),count=ZN.getCount(),armed=false,target=ZN.getTarget(),names=ZN.esmalar;
function renderName(){var n=$('esmaName');if(n){n.textContent=names[idx]||'ALLAH';n.classList.remove('flash');void n.offsetWidth;n.classList.add('flash');}var i=$('nameIndex');if(i)i.textContent=(idx+1)+' / 99';}
function render(){var c=$('count');if(c)c.textContent=count;var s=$('subInfo');if(s){var remainder=count%target;s.textContent=count>0&&remainder===0?'Maşallah · '+(count/target)+' tur tamamlandı':(target-remainder)+' zikir kaldı';}var f=$('ringFill');if(f){var circumference=2*Math.PI*136;f.style.strokeDasharray=circumference;f.style.strokeDashoffset=circumference*(1-(count%target)/target);}}
function completeTurn(){var r=$('ringContainer');if(r){r.classList.remove('celebrate');void r.offsetWidth;r.classList.add('celebrate');setTimeout(function(){r.classList.remove('celebrate');},850);}ZN.toast('Bir tur tamamlandı.');}
var bead=$('bead'),targetSelect=$('targetSelect'),nameBox=$('nameBox');
if(bead)bead.addEventListener('click',function(event){event.preventDefault();count++;ZN.setCount(count);render();ZN.haptic(18);bead.classList.remove('pulse');void bead.offsetWidth;bead.classList.add('pulse');if(count%target===0)completeTurn();});
function showNames(){var list=$('pickerList');if(!list)return;list.innerHTML=names.map(function(n,i){return '<button type="button" class="pick '+(i===idx?'sel':'')+'" data-i="'+i+'"><span class="pb">'+(i+1)+'</span><span class="pt"><span class="pn">'+ZN.esc(n)+'</span><span class="pm">ESMÂ-ÜL HÜSNÂ</span></span><span class="tick" aria-hidden="true">✓</span></button>';}).join('');list.querySelectorAll('[data-i]').forEach(function(b){b.onclick=function(){idx=+b.dataset.i;ZN.setName(idx);renderName();ZN.closeSheet();};});}
if(nameBox)nameBox.addEventListener('click',function(){ZN.openSheet();this.classList.add('open');showNames();});
var reset=$('reset'),resetTimer;
if(reset)reset.onclick=function(){if(!armed){armed=true;this.classList.add('armed');this.textContent='SIFIRLAMAYI ONAYLA';clearTimeout(resetTimer);resetTimer=setTimeout(function(){armed=false;reset.classList.remove('armed');reset.textContent='SIFIRLA';},3000);return;}clearTimeout(resetTimer);count=0;ZN.setCount(0);armed=false;this.classList.remove('armed');this.textContent='SIFIRLA';render();ZN.toast('Sayaç sıfırlandı.');};
if(targetSelect){targetSelect.value=String(target);targetSelect.addEventListener('change',function(){target=+this.value;ZN.setTarget(target);render();});}
renderName();render();
})();
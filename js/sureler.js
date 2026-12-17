(function(){
'use strict';
var $=ZN.$,list=$('sureList'),search=$('sureSearch'),filter='Tümü',creditMeta=null;
var ARABIC=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
function totalAyah(){return ZN.sureler.reduce(function(total,s){return total+s.ayet;},0);}
function sayStatus(text){var el=$('datasetStatus');if(el)el.textContent=text;}
function draw(){
  var q=ZN.norm(search.value);
  var rows=ZN.sureler.filter(function(s){return(!q||ZN.norm([s.no,s.ok,s.anlam,s.konu].join(' ')).includes(q))&&(filter==='Tümü'||s.inis===filter);});
  list.innerHTML=rows.map(function(s){
    var has=Array.isArray(ZN.TAM[String(s.no)])&&ZN.TAM[String(s.no)].length===s.ayet;
    return '<article class="card" data-no="'+s.no+'" tabindex="0" role="button" aria-label="'+ZN.esc(s.ok)+' sûresini aç" style="--i:'+s.no+'"><div class="card-top"><span class="num-badge">'+s.no+'</span><div style="flex:1"><h3>'+ZN.esc(s.ok)+'</h3><div class="meta">'+ZN.esc(s.anlam)+' · '+s.ayet+' ÂYET · '+ZN.esc(s.inis)+'</div></div><div class="ar" lang="ar">'+ZN.esc(s.ar)+'</div></div><div class="konu">'+ZN.esc(s.konu)+'</div><span class="tag">'+(has?'SÛREYİ OKU':'METİN BEKLENİYOR')+'</span></article>';
  }).join('')||'<div class="empty">Aramanızla eşleşen sûre bulunamadı.</div>';
  list.querySelectorAll('[data-no]').forEach(function(el){
    el.addEventListener('click',function(){openSurah(+el.dataset.no);});
    el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openSurah(+el.dataset.no);}});
  });
}
function showCredit(meta){
  var box=$('creditBox');if(!box)return;
  var m=meta||{};creditMeta=m;box.hidden=false;
  $('creditText').innerHTML=
    '<b>Arapça metin:</b> '+ZN.esc(m.arapca||'Kaynak belirtilmedi')+'<br>'+
    '<b>Türkçe meâl:</b> '+ZN.esc(m.meal||'Kaynak belirtilmedi')+
    (m.mealVersion?'<br><b>Meâl sürümü:</b> '+ZN.esc(m.mealVersion):'')+
    (m.mealYayinci?'<br><b>Yayıncı:</b> '+ZN.esc(m.mealYayinci):'')+
    (m.okunus?'<br><b>Okunuş:</b> '+ZN.esc(m.okunus):'')+
    (m.okunusNotu?'<br><span>'+ZN.esc(m.okunusNotu)+'</span>':'')+
    (m.mealLisans?'<br><b>Lisans:</b> '+ZN.esc(m.mealLisans):'')+
    (m.retrievedAt?'<br><b>Veri tarihi:</b> '+ZN.esc(m.retrievedAt):'');
  $('creditCheck').textContent='✓ '+(m.surahCount||114)+' sûre · '+Number(m.ayahCount||totalAyah()).toLocaleString('tr-TR')+' âyet · doğrulama bilgisi attribution.json dosyasında.';
}
function applyDataset(obj,meta,silent){
  if(!obj||typeof obj!=='object'||Array.isArray(obj)){if(!silent)ZN.toast('Geçersiz JSON dosyası.');return false;}
  var bad=[],numericKeys=Object.keys(obj).filter(function(key){return /^\d+$/.test(key);});
  if(numericKeys.length!==114)bad.push('114 sûre anahtarı bulunamadı ('+numericKeys.length+'/114).');
  for(var no=1;no<=114;no++){
    var verses=obj[String(no)],expected=ZN.sureler[no-1]&&ZN.sureler[no-1].ayet;
    if(!Array.isArray(verses)){bad.push(no+': sûre yok');continue;}
    if(verses.length!==expected){bad.push(no+': '+verses.length+'/'+expected+' âyet');continue;}
    for(var i=0;i<verses.length;i++){
      var v=verses[i],key=no+':'+(i+1);
      if(!Array.isArray(v)||v.length<3){bad.push(key+': Arapça / okunuş / meâl alanı eksik');break;}
      if(typeof v[0]!=='string'||!v[0]||!ARABIC.test(v[0])){bad.push(key+': Arapça metin doğrulanamadı');break;}
      if(typeof v[1]!=='string'){bad.push(key+': okunuş alanı metin değil');break;}
      if(typeof v[2]!=='string'||(!v[2].trim()&&!(meta&&meta.mealExternal))||/IMPORT|undefined|\bnull\b/i.test(v[2])){bad.push(key+': meâl boş veya yer tutucu');break;}
    }
  }
  if(bad.length){if(!silent)ZN.toast('Doğrulama başarısız: '+bad[0]);else console.warn('quran.json doğrulanamadı:',bad.slice(0,8));sayStatus('Kısmi metin: '+numericKeys.length+'/114 sûre. Tam veri için node tools/build-quran.mjs komutunu çalıştırıp quran.json ve attribution.json dosyalarını yükleyin.');return false;}
  for(var no=1;no<=114;no++)ZN.TAM[String(no)]=obj[String(no)];
  try{localStorage.setItem('zm_quran',JSON.stringify(obj));if(meta)localStorage.setItem('zm_quran_meta',JSON.stringify(meta));}catch(e){console.warn('Tarayıcı depolaması dolu; metin quran.json üzerinden yüklendi.');}
  showCredit(meta||{});draw();
  sayStatus('✓ 114 sûre · 6.236 âyet doğrulandı');
  if(!silent){ZN.toast('✓ 114 sûre · 6.236 âyet doğrulandı');ZN.haptic([12,40,12]);}
  return true;
}
function openSurah(no){
  var surah=ZN.sureler[no-1];if(!surah)return;
  var verses=ZN.TAM[String(no)]||[];
  $('sheetTitle').textContent=surah.ok;
  $('sheetRef').textContent=surah.no+'. SÛRE · '+surah.ayet+' ÂYET';
  $('pickerView').classList.remove('on');$('quranView').classList.add('on');
  $('sheetBody').innerHTML=verses.length?verses.map(function(v,i){
    return '<article class="ayah"><div class="ayah-no">ÂYET '+(i+1)+'</div><div class="ayah-ar" lang="ar" dir="rtl">'+ZN.esc(v[0])+'</div>'+
      (v[1]?'<div class="ayah-ok">'+ZN.esc(v[1])+'</div>':'<div class="okunus-yok">Türkçe okunuş verisi eklenmedi.</div>')+
      (v[2]?'<div class="ayah-tr">'+ZN.esc(v[2])+'</div>':(creditMeta&&creditMeta.mealExternal?'<div class="ayah-tr"><a href="https://webdosya.diyanet.gov.tr/kuran/kuranikerim/dosyalar/document/kuran_meal.pdf" target="_blank" rel="noopener noreferrer">Türkçe meali Kuran.com\'da aç</a></div>':''))+'</article>';
  }).join(''):'<div class="empty">Bu sûre için tam âyet metni henüz yüklenmedi. 114 sûre / 6.236 âyetlik doğrulanmış quran.json dosyasını üretip depoya ekleyin veya JSON içe aktar düğmesini kullanın.</div>';
  if(creditMeta)showCredit(creditMeta);
  ZN.openSheet();
}
search.addEventListener('input',draw);
document.querySelectorAll('[data-filter]').forEach(function(button){button.addEventListener('click',function(){filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(function(item){item.classList.toggle('on',item===button);});draw();});});
var input=$('fileInput'),button=$('importBtn');
if(button&&input){button.addEventListener('click',function(){input.click();});input.addEventListener('change',function(event){var file=event.target.files&&event.target.files[0];if(!file)return;var reader=new FileReader();reader.onload=function(){try{var parsed=JSON.parse(reader.result);if(file.name==='attribution.json'){localStorage.setItem('zm_quran_meta',JSON.stringify(parsed));creditMeta=parsed;ZN.toast('Kaynak bilgileri kaydedildi.');return;}var meta=null;try{meta=JSON.parse(localStorage.getItem('zm_quran_meta')||'null');}catch(e){}if(applyDataset(parsed,meta,false))ZN.toast('Kur’an verisi yüklendi.');}catch(e){ZN.toast('JSON okunamadı; dosya biçimini kontrol edin.');}};reader.onerror=function(){ZN.toast('Dosya okunamadı.');};reader.readAsText(file,'utf-8');input.value='';});}
draw();

/* Önce tarayıcı belleği, sonra depo dosyası; kısmi veri hiçbir zaman 114 sûre diye gösterilmez. */
try{var cached=JSON.parse(localStorage.getItem('zm_quran')||'null');var cachedMeta=JSON.parse(localStorage.getItem('zm_quran_meta')||'null');if(cached)applyDataset(cached,cachedMeta,true);}catch(e){}
if(location.protocol!=='file:'&&window.fetch){
  fetch('./quran.json',{cache:'no-cache'}).then(function(response){if(!response.ok)throw new Error('quran.json bulunamadı');return response.json();})
    .then(function(data){return fetch('./attribution.json',{cache:'no-cache'}).then(function(response){return response.ok?response.json():{};}).catch(function(){return {};}).then(function(meta){if(!applyDataset(data,meta,true))throw new Error('quran.json tam değil');});})
    .catch(function(error){console.info('Tam Kur’an verisi henüz yüklenmedi:',error);if(!localStorage.getItem('zm_quran'))sayStatus('Tam metin henüz yüklenmedi · veri dosyası bekleniyor.');});
}
})();
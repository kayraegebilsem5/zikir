# Zikir & Nur

Dört sayfalı, mobil uyumlu bir web uygulaması:
- Zikir sayacı ve Esmâ seçimi
- 99 Esmâ-ül Hüsnâ ve anlamları
- 114 sûrenin listesi, temel bilgileri ve mevcut âyet metinleri
- Şehir seçimine göre kıble açısı ve cihaz sensörü desteği

## Çalıştırma
`index.html` dosyasını tarayıcıda açabilirsiniz. Konum ve pusula sensörü gibi tarayıcı izinleri bazı cihazlarda HTTPS üzerinden yayın gerektirir.

## İçerik notu
`js/data.js` içindeki kaynak veride 99 Esmâ ve 114 sûre bilgisi bulunur. Tam Arapça/okunuş/meâl metni yalnızca kaynak dosyada mevcut olan sûreler için `quran.json` içine aktarılmıştır; diğer sûrelerde uygulama sûre bilgilerini gösterir ve tam âyet metninin bu pakette bulunmadığını belirtir. Kaynak metindeki 95. sûreye ait bozuk Arapça karakter dizisi, aynı dosyanın devamındaki düzeltme satırına uygun biçimde düzeltilmiştir.

`assets/kapak.png` proje için oluşturulmuş özgün kapak görselidir.

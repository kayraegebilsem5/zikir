# Zikir & Nur

Mobil ve masaüstü uyumlu, dört sayfalı bir web uygulaması:

- **Zikir sayacı:** Sayaç, seçilen Esmâ ve 33/99/100 zikir hedefi tarayıcıda saklanır.
- **Esmâ-ül Hüsnâ:** 99 isim, anlamları ve arama.
- **Kur'an sûreleri:** 114 sûrenin listesi, Mekkî/Medenî filtresi ve pakette bulunan âyet metinleri.
- **Kıble pusulası:** Şehir koordinatına göre kıble açısı; izin verilirse cihazın mevcut GPS konumuna göre daha hassas hesaplama ve cihaz sensörü desteği.
- **PWA:** HTTPS üzerinden açıldığında uygulama dosyaları önbelleğe alınır ve sonraki açılışlarda çevrimdışı kullanım desteklenir.

## Çalıştırma

GitHub Pages gibi HTTPS destekli statik barındırmada açılması önerilir. index.html doğrudan tarayıcıda da açılabilir; ancak tarayıcı güvenlik kuralları nedeniyle GPS, pusula sensörü ve çevrimdışı uygulama kurulumu gibi özellikler HTTPS gerektirebilir.

## Veri kapsamı

js/data.js içinde 99 Esmâ ve 114 sûreye ait temel bilgiler bulunur. quran.json dosyasında bu sürümde 14 sûre için Arapça metin, okunuş ve meâl verisi vardır. Diğer sûrelerin tam âyet metni pakette olmadığı için uygulama bunu açıkça belirtir; eksik metin uydurulmaz.

## Güncelleme

Uygulama dosyaları değiştirildiğinde Service Worker önbelleği sürümü sw.js içindeki CACHE_NAME değeri artırılarak yenilenebilir.

# Zikir & Nur

Dört sayfalı, mobil uyumlu bir web uygulaması:

- Zikir sayacı ve Esmâ seçimi (33 / 99 / 100 hedefleri)
- 99 Esmâ-ül Hüsnâ ve anlamları
- 114 sûrenin temel bilgileri, arama ve Mekkî/Medenî filtresi
- Kıble pusulası, şehir veya GPS konumu ve cihaz yön sensörü
- PWA / çevrimdışı önbellekleme

## Kur'an metnini 114 sûreye tamamlama

Sitedeki `quran.json` dosyası, bu commit itibarıyla henüz 6.236 âyetin tamamını içermiyor. Tam veri üretmek için:

1. Tanzil indirme sayfasından Uthmani, âyet numaralı TXT dosyasını indir: https://tanzil.net/download/
2. Dosyayı bilgisayarında `tools/kaynak/quran-uthmani.txt` konumuna koy.
3. Node.js 18 veya üzeri ile `node tools/build-quran.mjs` komutunu çalıştır.
4. Betik, varsayılan olarak QuranEnc'in yeniden yayımlama koşulları bulunan Türkçe `turkish_rwwad` meâlini API üzerinden alır; isteğe bağlı okunuş dosyası varsa onu da ekler.
5. Üretilen `quran.json` ve `attribution.json` dosyalarını GitHub deposunun köküne yükle.

`tools/` klasörü ve ham kaynak dosyaları web sitesine yüklenmek zorunda değildir.

### Diyanet meâli

Diyanet meâlinin tam metnini herkese açık GitHub deposuna / web sitesine yeniden yayımlamak için hak sahibinin izin koşulları ayrıca doğrulanmalıdır. Kişisel kullanım dosyasını otomatik olarak public depoya yüklemeyin. Üretim betiği özel meâl dosyası kullanımını ancak yeniden yayımlama izni açıkça onaylandığında açar.

Ayrıntılı kaynak ve lisans bilgisi: [SOURCES.md](SOURCES.md)

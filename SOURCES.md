# Zikir & Nur · Kaynaklar ve lisanslar

Bu sayfa, Kur'an metni ve meâl verilerinin kaynaklarını ve yeniden yayımlama koşullarını açıklar.

## Arapça metin

- **Kaynak:** Tanzil Project — Uthmani metin, Version 1.1.
- **İndirme:** https://tanzil.net/download/
- **Lisans:** Creative Commons Attribution 3.0; Tanzil şartları ayrıca metnin değiştirilmeden, birebir kopyalanmasını ister.
- **Koşullar:** Tanzil kaynağı açıkça belirtilmeli, https://tanzil.net/ bağlantısı verilerek güncellemeler takip edilmeli ve telif bildirimi korunmalıdır.
- **Yerel dosya:** tools/kaynak/quran-uthmani.txt
- **Kullanım:** Üretim betiği Arapça metni düzeltmez, sadeleştirmez veya normalleştirmez; kaynakta bulunduğu biçimde aktarır.

Tanzil'in telif bildirimi:  
Tanzil Quran Text — Copyright (C) 2007-2021 Tanzil Project — License: Creative Commons Attribution 3.0. Permission is granted to copy and distribute verbatim copies of this text, but changing it is not allowed. Source: https://tanzil.net/

Resmî koşullar: https://tanzil.net/docs/Text_License

## Türkçe meâl

- **Varsayılan kaynak:** QuranEnc.com — Turkish Translation - Rowwad Translation Center.
- **Çeviri anahtarı:** `turkish_rwwad`.
- **Sürüm:** Üretim sırasında QuranEnc API listesinden okunur ve attribution.json içine yazılır.
- **Yeniden yayımlama koşulları:** Metin üzerinde ekleme, çıkarma veya değişiklik yapılmamalı; yayıncı ve kaynak açıkça belirtilmeli; sürüm bilgisi korunmalı; kaynak/transkript bilgisi dosyada tutulmalı; yeni sürümler takip edilmelidir.
- **API:** https://quranenc.com/tr/home/api/
- **Kullanım:** Betik çeviriyi QuranEnc API'sinden alır ve metin içeriğini değiştirmeden quran.json içine yerleştirir.

Koşullar: https://quranenc.com/tr/home/about/usage

### Diyanet meâli hakkında

Diyanet İşleri Başkanlığı meâli telif koruması altında olabilir. Kişisel kullanım için indirilebilmesi, tamamının herkese açık bir GitHub deposunda ve web sitesinde yeniden yayımlanmasına otomatik izin vermez. Diyanet'ten veya hak sahibinden açık yeniden yayımlama izni alınmadan Diyanet metnini public depoya koyma. İzinli özel bir dosyan varsa, üretim betiği `MEAL_FILE`, `MEAL_SOURCE`, `MEAL_LICENSE`, `MEAL_VERSION` ve `MEAL_REUSE_CONFIRMED=yes` değişkenleriyle özel kaynak kullanmayı destekler.

## Okunuş (transliterasyon)

- Varsayılan olarak eklenmez.
- `tools/kaynak/okunus.txt` dosyası sağlanırsa `sure|ayet|okunuş` biçiminde okunur.
- Kaynak ve izin doğrulanmamış okunuş metni otomatik üretilmez.

## Üretim ve doğrulama

1. Tanzil indirme sayfasından Uthmani, âyet numaralı TXT dosyasını indirip `tools/kaynak/quran-uthmani.txt` konumuna koy.
2. `node tools/build-quran.mjs` komutunu çalıştır.
3. Betik 114 sûre ve 6.236 âyeti sayar; sûre başı/sonu, boş satır, tekrar, Arapça karakter, eksik âyet ve meâl eşleşmelerini kontrol eder.
4. Başarılıysa `quran.json` ve `attribution.json` üretilir.
5. Bu iki dosyayı aynı GitHub deposuna yükle. `tools/` klasörü ve ham kaynak metinler web sitesine yüklenmek zorunda değildir.

Doğrulama: `node tools/build-quran.mjs --verify`


## Kuran.com bağlantıları

Uygulamanın Sûreler sayfasında Diyanet'in resmî meâl PDF'sine doğrudan bağlantı sunulur:

- Kur'an-ı Kerim okuyucu: https://www.kuran.com/kuran-i-kerim
- Türkçe meâl PDF: https://webdosya.diyanet.gov.tr/kuran/kuranikerim/dosyalar/document/kuran_meal.pdf
- Kelime meali: https://www.kuran.com/kelime-meali
- Tefsir: https://www.kuran.com/tefsir
- Hadis: https://www.kuran.com/hadisler
- Siyer ve ilmihal: Kuran.com ana menüsündeki ilgili bölümler.

Bu bağlantılar harici kaynağı açar; Kuran.com'a ait metin, ses, meal veya arayüz verileri izin alınmadan kopyalanıp bu depoda yeniden yayımlanmaz. İçeriklerin doğruluğu ve yayın hakları, her bir metnin kendi yayıncısı ve lisansına göre değerlendirilmelidir.


## Tam Arapça metin (yayındaki quran.json)

- 114 sûre / 6.236 âyet doğrulandı.
- Arapça metin: Tanzil Project Uthmani Version 1.1; TarteelAI/quran-assets deposundaki Tanzil metin kopyası kullanıldı.
- Tanzil şartları: metin birebir korunur, değiştirilmez; kaynak ve https://tanzil.net/ bağlantısı belirtilir; telif bildirimi korunur.
- Kaynak kopyası: https://github.com/TarteelAI/quran-assets/blob/main/text/quran-uthmani.txt
- Türkçe meâl: Diyanet İşleri Başkanlığı'nın 2011 tarihli resmî PDF yayınına harici bağlantı verilir. PDF'nin telif sayfasında © Diyanet İşleri Başkanlığı ibaresi bulunduğundan, metin bu depoya kopyalanmamıştır; yeniden yayımlama izni alınmadan çoğaltılmaz.
- Okunuş: lisansı ve kaynağı doğrulanmış toplu veri olmadığı için eklenmedi.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const K = path.join(ROOT, 'tools', 'kaynak');
const VERIFY_ONLY = process.argv.includes('--verify');
const API = 'https://quranenc.com/api/v1';
const TRANSLATION_KEY = process.env.TRANSLATION_KEY || 'turkish_rwwad';

function fail(message) { throw new Error(message); }
function readText(file) {
  const p = path.join(K, file);
  if (!fs.existsSync(p)) return null;
  return fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, '');
}

/* 1) Beklenen âyet sayılarını uygulamanın kendi sûre verisinden oku. */
const dataJs = fs.readFileSync(path.join(ROOT, 'js', 'data.js'), 'utf8');
const COUNTS = [];
const SURA_AD = [];
for (const line of dataJs.split(/\r?\n/)) {
  const m = line.match(/^"(\d+)\|/);
  if (!m) continue;
  const p = line.replace(/^"|",?$/g, '').split('|');
  COUNTS[+p[0]] = Number(p[4]);
  SURA_AD[+p[0]] = p[2];
}
if (COUNTS.filter(Boolean).length !== 114) fail('data.js: 114 sûre okunamadı.');
const TOTAL = COUNTS.slice(1).reduce((a, b) => a + b, 0);
if (TOTAL !== 6236) fail('Beklenen toplam 6236 âyet değil: ' + TOTAL);

/* 2) Tanzil biçimi: sure|ayet|metin. Kaynak sonundaki # lisans satırlarını atla. */
function readTanzilText(text, label, required = true) {
  if (text == null) {
    if (required) fail(label + ' dosyası eksik.');
    return null;
  }
  const lines = text.split(/\r?\n/).filter(line => line.trim() && !line.trimStart().startsWith('#'));
  const map = new Map();
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const a = line.indexOf('|');
    const b = line.indexOf('|', a + 1);
    if (a < 1 || b < 0) fail(label + ' satır ' + (i + 1) + ': sure|ayet|metin biçimi bozuk.');
    const s = Number(line.slice(0, a));
    const ayah = Number(line.slice(a + 1, b));
    const t = line.slice(b + 1);
    if (!Number.isInteger(s) || !Number.isInteger(ayah) || s < 1 || s > 114 || ayah < 1 || ayah > COUNTS[s])
      fail(label + ' satır ' + (i + 1) + ': geçersiz sûre/âyet numarası.');
    const key = s + ':' + ayah;
    if (map.has(key)) fail(label + ': tekrar eden âyet ' + key);
    if (!t.trim() || /IMPORT|undefined|\bnull\b/i.test(t)) fail(label + ' ' + key + ': boş/yer tutucu metin.');
    map.set(key, t.trim());
  }
  if (map.size !== TOTAL) fail(label + ': ' + map.size + ' satır bulundu; ' + TOTAL + ' bekleniyordu.');
  for (let s = 1; s <= 114; s++) {
    for (let a = 1; a <= COUNTS[s]; a++) if (!map.has(s + ':' + a)) fail(label + ': eksik âyet ' + s + ':' + a);
  }
  return map;
}

const arabicSource = readText('quran-uthmani.txt');
if (!arabicSource) fail('tools/kaynak/quran-uthmani.txt eksik. Tanzil indirme sayfasından Uthmani, âyet numaralı TXT dosyasını buraya koy.');
const AR = readTanzilText(arabicSource, 'Tanzil Arapça metin');

const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
for (const [key, value] of AR) if (!ARABIC.test(value)) fail(key + ': Arapça karakter bloğu bulunamadı.');
if (!/بِسْمِ/.test(AR.get('1:1'))) fail('1:1 besmele değil; Mushaf/veri sayımı farklı olabilir.');
if (/بِسْمِ/.test(AR.get('9:1'))) fail('9:1 besmele içeriyor; Tevbe sûresi kaynağını kontrol et.');
if (!/بِسْمِ/.test(AR.get('27:30'))) console.warn('⚠ 27:30 besmele kontrolü başarısız; kaynak dosyayı incele.');

/* 3) Okunuş isteğe bağlıdır; varsa 6236 âyetin tamamı eşleşmelidir. */
const OK = readTanzilText(readText('okunus.txt'), 'Türkçe okunuş', false);

/* 4) Meâl: varsayılan olarak QuranEnc'in yeniden yayımlama koşulları bulunan Türkçe çevirisini al.
   Başka bir yerel meâl dosyası ancak yeniden yayımlama izni doğrulanmışsa kullanılabilir. */
async function fetchJson(url) {
  let lastError;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const response = await fetch(url, { headers: { 'Accept': 'application/json', 'User-Agent': 'ZikirNur-Quran-Builder/1.0' } });
      if (!response.ok) throw new Error('HTTP ' + response.status + ' · ' + url);
      return await response.json();
    } catch (error) {
      lastError = error;
      if (attempt < 4) await new Promise(resolve => setTimeout(resolve, attempt * 900));
    }
  }
  throw lastError;
}

async function loadQuranEncMeal() {
  const list = await fetchJson(API + '/translations/list/tr/?localization=tr');
  const translation = (list.translations || []).find(item => item.key === TRANSLATION_KEY);
  if (!translation) fail('QuranEnc çevirisi bulunamadı: ' + TRANSLATION_KEY);
  const map = new Map();
  for (let s = 1; s <= 114; s++) {
    const payload = await fetchJson(API + '/translation/sura/' + encodeURIComponent(TRANSLATION_KEY) + '/' + s);
    const rows = payload.result || [];
    if (rows.length !== COUNTS[s]) fail('QuranEnc ' + s + '. sûre: ' + rows.length + '/' + COUNTS[s] + ' âyet.');
    for (const row of rows) {
      const key = Number(row.sura) + ':' + Number(row.aya);
      if (Number(row.sura) !== s || !row.translation || map.has(key)) fail('QuranEnc eşleşme hatası: ' + key);
      map.set(key, row.translation);
    }
    if (s % 10 === 0) console.log('  QuranEnc meâl alındı: ' + s + '/114 sûre');
  }
  if (map.size !== TOTAL) fail('QuranEnc: toplam ' + map.size + '/' + TOTAL + ' âyet.');
  return { map, translation };
}

async function loadCustomMeal() {
  const file = process.env.MEAL_FILE;
  if (!file) return null;
  if (process.env.MEAL_REUSE_CONFIRMED !== 'yes')
    fail('Özel meâl dosyası için MEAL_REUSE_CONFIRMED=yes gerekir. Herkese açık siteye telif izni doğrulanmadan meâl koyma.');
  const text = fs.readFileSync(path.resolve(ROOT, file), 'utf8');
  const map = readTanzilText(text, 'Özel Türkçe meâl');
  const source = process.env.MEAL_SOURCE;
  const license = process.env.MEAL_LICENSE;
  const version = process.env.MEAL_VERSION;
  if (!source || !license || !version) fail('Özel meâl için MEAL_SOURCE, MEAL_LICENSE ve MEAL_VERSION tanımlanmalı.');
  return { map, translation: { key: 'custom', title: source, description: 'Kullanıcı tarafından sağlanan meâl', version, license, source } };
}

const custom = await loadCustomMeal();
const mealData = custom || await loadQuranEncMeal();
const MEAL = mealData.map;

/* 5) Uygulamanın şeması: { "1": [[Arapça, okunuş, meâl], ...], ... } */
const out = {};
const errors = [];
for (let s = 1; s <= 114; s++) {
  out[String(s)] = [];
  for (let a = 1; a <= COUNTS[s]; a++) {
    const key = s + ':' + a;
    const ar = AR.get(key);
    const tr = MEAL.get(key);
    const ok = OK ? OK.get(key) : '';
    if (!ar) errors.push(key + ' Arapça eksik');
    if (!tr) errors.push(key + ' meâl eksik');
    out[String(s)].push([ar || '', ok || '', tr || '']);
  }
}
if (errors.length) fail('Eşleşme hataları:\n' + errors.slice(0, 15).join('\n'));

const translation = mealData.translation;
const retrievedAt = new Date().toISOString().slice(0, 10);
const attribution = {
  status: 'verified',
  surahCount: 114,
  ayahCount: TOTAL,
  arapca: 'Tanzil Quran Text (Uthmani, Version 1.1) · Tanzil Project',
  arapcaLisans: 'Creative Commons Attribution 3.0; metin değiştirilmeden kopyalanır; kaynak bağlantısı ve telif bildirimi korunur.',
  arapcaKaynak: 'https://tanzil.net/',
  meal: translation.title || translation.source || TRANSLATION_KEY,
  mealYayinci: 'QuranEnc.com / ' + (translation.description || 'Türkçe Kur’an meâli'),
  mealKey: translation.key,
  mealVersion: translation.version,
  mealSonGuncelleme: translation.last_update ? new Date(Number(translation.last_update) * 1000).toISOString().slice(0, 10) : null,
  mealLisans: 'QuranEnc yeniden yayımlama koşulları: metin değiştirilmeden kullanılmalı; yayıncı ve kaynak açıkça belirtilmeli; sürüm ve kaynak/transkript bilgileri korunmalı; güncellemeler takip edilmeli.',
  okunus: OK ? 'Yerel tools/kaynak/okunus.txt dosyası' : 'Eklenmedi',
  okunusNotu: OK ? 'Kaynak dosyadaki metin aynen aktarıldı.' : 'Açık lisanslı toplu Türkçe okunuş dosyası verilmedi; uydurulmadı.',
  retrievedAt,
  verification: '114 sûre / 6236 âyet; data.js ayet sayılarıyla birebir. 1:1 besmele, 9:1 besmelesiz; boş, tekrar eden, eksik ve yer tutucu kayıt taraması yapıldı.',
  arac: 'tools/build-quran.mjs',
  tanzilCopyrightNotice: 'Tanzil Quran Text · Copyright (C) 2007-2021 Tanzil Project · License: Creative Commons Attribution 3.0. Permission is granted to copy and distribute verbatim copies of this text, but changing it is not allowed. Source: https://tanzil.net/'
};

console.log('✓ 114 sûre · ' + TOTAL + ' âyet · Arapça ' + AR.size + ' · Meâl ' + MEAL.size + ' · Okunuş ' + (OK ? OK.size : 0));
console.log('  Meâl: ' + (translation.title || translation.key) + ' · sürüm ' + (translation.version || 'bilinmiyor'));
console.log('  Besmele: 1:1 var, 9:1 yok, 27:30 kontrol edildi');
if (!OK) console.log('  ℹ Okunuş dosyası yok; arayüz "Okunuş verisi eklenmedi" gösterecek.');

if (VERIFY_ONLY) {
  const old = JSON.parse(fs.readFileSync(path.join(ROOT, 'quran.json'), 'utf8'));
  const keys = Object.keys(old).filter(key => /^\d+$/.test(key));
  if (keys.length !== 114) fail('--verify: quran.json içinde 114 sûre anahtarı bulunamadı.');
  for (let s = 1; s <= 114; s++) if (!Array.isArray(old[String(s)]) || old[String(s)].length !== COUNTS[s]) fail('--verify: ' + s + '. sûre eksik/yanlış.');
  console.log('✓ --verify: mevcut quran.json 114 sûre / 6236 âyet.');
  process.exit(0);
}

fs.writeFileSync(path.join(ROOT, 'quran.json'), JSON.stringify(out), 'utf8');
fs.writeFileSync(path.join(ROOT, 'attribution.json'), JSON.stringify(attribution, null, 2) + '\n', 'utf8');
console.log('→ quran.json yazıldı (' + (fs.statSync(path.join(ROOT, 'quran.json')).size / 1024 / 1024).toFixed(2) + ' MB)');
console.log('→ attribution.json yazıldı');

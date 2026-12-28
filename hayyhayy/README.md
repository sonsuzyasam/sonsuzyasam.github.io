# HayyHayy Bilgi Ligi — Zaman Kazısı uyarlaması

Kaynak: mevcut /yarisma/ kodu, main ea368999a9936cad0d48424943efdd4dacc6d090.
Öğrenci ve admin ekranları, CSS, quiz motoru, lider tablosu, ödül formu, Firebase kimlik ve Sheets istemci modülleri doğrudan kopyalandı. Önceki 40 örnek soru ve puan/kupon test mantığı kullanıldı.

## Deneme
ZIP'i açın; hayyhayy/index.html dosyasını Chrome veya Edge'de açın. Sınıf seçin, günlük turu ya da pratiği başlatın. Örnek yönetim paneli bağlantısından talep onayını ve kısmi kupon kullanımını deneyin. Yerel dosyalarda tarayıcı depolaması sayfalar arasında ayrılabilir; aynı localhost sunucusunda test edin (aşağıdaki komut). Gerçek e-posta/parola veya öğrenci verisi girmeyin. Gerçek ödül yok.
Python kuruluysa proje kökünde: python -m http.server 8765, ardından http://localhost:8765/hayyhayy/.

## Ayrı canlı altyapı geçidi
- Mevcut Zaman Kazısı Firebase ve Google Sheet/Apps Script adresleri kullanılmıyor; config boş, eski network adaptorları yüklenmiyor.
- Kod.disabled.gs gerçek Zaman Kazısı sunucu kodunun arşivlenmiş, canlı bağlantıları kaldırılmış, fail-closed kopyasıdır. Deploy etmeyin. Gerçek sunucuya geçerken ayrı Firebase/Sheet, izinler, veri minimizasyonu, veli onayı, sınıfa uygun doğrulanmış soru bankası, sunucu tarafında sorular/cevaplar, sunucu tarafından tekil günlük oturum, süre/puan/revizyon kontrolü, LockService ile işlem ve kupon atomikliği, haftalık/aylık sınıf ve okul sıralaması, bütçe ve geri alma testleri gereklidir.
- Pilotun puan ve kupon işlemleri yerel sentetik veridir. Ödül bütçesi değiştirilmiyor, ödeme yok.
- /yarisma/ ve mevcut web yayını değiştirilmedi.

## Test
node hayyhayy/test.cjs
npm install --no-save jsdom (test ortamında); node hayyhayy/ui-test.cjs
DOM testi gerçek tarayıcı görsel testi değildir. Yerel Chromium çalışmadı; bulut tarayıcısı localhost bağlantısını reddetti.

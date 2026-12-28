# HayyHayy Bilgi Ligi — Seferihisar pilot v0.1

**Durum:** Tamamen örnek verili yerel işlevsel prototip; gerçek yarışma, gerçek ödül veya öğrenci üyelik sistemi değildir. Mevcut `/yarisma/` projesinin hiçbir dosyası veya Firebase/Apps Script/Sheets yapılandırması değiştirilmez. Gerçek üyelik, kayıt, ödül ve QR işlemleri sunucu tarafı tamamlanmadan açılmayacaktır.

## Nasıl denenir?

`index.html` dosyasını modern bir tarayıcıda açın. 5–8 sınıf, 40 özgün örnek soru, günlük 10 soru, soru başına 30 saniye, açıklamalı çözümler, ücretsiz antrenman ve gelişim ekranı var. Demo ilk açılışta 950 sahte HayyPuanla başlar. Günlük testte 5 doğru ile 1.000 puan eşiğine ulaşılır. Cüzdan ekranından 25 TL **örnek** çek oluşturup kodu kopyalayın. Yönetim demosunda doğrulayın, 10 TL, sonra 15 TL kullanarak bakiyeyi sıfırlayın; kalan 0 TL'ye yeni harcama reddedilir. Veriler yalnızca cihazın localStorage alanında. Bu depolama kullanıcı tarafından değiştirilebilir, bu yüzden canlıda ödül verilmez. Geliştirme testleri: depo kopyasında `node hayyhayy/test.cjs`; arayüz için Playwright Chromium kuruluysa `node hayyhayy/ui-test.cjs`.

## Önceki proje incelemesi

`yarisma/index.html`, `yarisma/admin.html`, `js/auth.js`, `js/sheets-api.js`, `js/quiz.js`, `js/rewards.js`, `js/admin.js` ve soru bankası okunmuştur. Firebase Auth giriş akışı, Apps Script API çağrıları, soru/sonuç ekranı, ödül talebi ve yönetici ekranı mimari referans olabilir. Tarayıcıda soru bankası ve bazı localStorage işlemleri mevcut. Eski puan/baraj modeli günlük 5 hakkı olan farklı bir yarışmadır; direkt kopyalanmaz. Apps Script sunucu kodunun yetki ve atomik işlem güvenliği henüz doğrulanmadığından yeni yarışmanın gerçek sonuçları oraya gönderilmez; eski erişim kimlikleri paylaşılmaz veya kopyalanmaz.

## Ödül ekonomisi: üzerinde tartışılan pilot

* Başlangıç: 5.000 TL **perakende hediye değeri**, 3.000 derece/gelişim/düzenlilik, 2.000 puan tahakkuku. Tahmini 2.500 gerçek ürün maliyeti ancak stoktaki gerçek maliyetler doğrulanınca geçerlidir.
* Pilot varsayımı: 40 öğrenci; öğrenci başına aylık en fazla 2.000 yeni harcanabilir HayyPuan = 50 TL. 40 × 50 TL = 2.000 TL yeni yükümlülük. Örnek puan 10/doğru, 20 tam doğru bonusu, 50/yedi gün, 150/otuz gün. Harcanabilir puan sınırından sonra çalışma ve sıralama puanı sürer; ücretsiz antrenman limiti yok.
* 1.000 HayyPuan = 25 TL; önceki aylardan devreden puan ve kupon bakiyeleri ayrı yükümlülüktür. Yeni ayda eski borç sıfırlanmaz; aylık tahakkuk ve gerçek kullanım ayrı defterlerdir.
* Derece ödüllerinin pilot için dağılımı henüz kesinleşmedi. Bilgi, kendi başlangıcına göre gelişim ve düzenli çalışma için ayrı ödül hedefi ilan edilecek; rastlantısal çekiliş değil. Alışveriş şartı yok. İlk ay ölçü: aktif öğrenci, günlük tekrar katılımı, puan kazanımı, gerçek kupon kullanımı, aile/mağaza ziyareti ve gerçek ürün maliyetleri.
* 10.000 TL'ye geçiş yalnız açık bütçe kararı. Pilot tavanı ve kişi sınırı harcanmış/tahakkuk etmiş hakları geriye dönük azaltmamalı.

## Canlı mimari ve yayın kapısı

GitHub Pages statik arayüzü sağlar; arayüz ve public repo gerçek cevap anahtarlarını, yönetici yetkisini veya sırları barındırmaz. **Ayrı** Auth ve ayrı veri alanı; mevcut yarışma ile Firestore/Sheets kayıtlarına yazma yok. Uygulanabilir ücretsiz seçeneklerin geçerli kota ve şartları kurulumdan önce doğrulanacak. Firebase Auth + Firestore için güvenli işlevler gerektiğinde mevcut ücretsiz imkanlar değerlendirilecek; Cloud Functions ücretli plan gerektirirse kullanıcının onayı olmadan etkinleştirilmeyecek. Ücretsiz sunucu katmanı seçimi ve testler tamamlanmadıkça puan/ödül devreye alınmaz.

Sunucu tarafı modelleri: öğrenci anonim ID/takma ad/seviye/veli izni (gereken asgari veri); aktif yarışma ve yalnız sunucuda cevaplar; Europe/Istanbul günlük tek katılım benzersiz anahtarı (studentId+day); soru ve yanıt oturumu, süre sunucu saatiyle; append-only puan hareketleri, harcanabilir bakiye ve aylık tahakkuk; aylık sıralama ilk 20 doğru; bütçe rezervasyonları, ürün ve hediye stoku; kupon, satış/teslim ve audit.

İşlem güvenliği: oturumun sunucuda doğrulanması, öğrenci/kasa/admin rollerinin ayrı kontrolü, günlük test/kupon/harcamada idempotency key, ayrı benzersiz kayıt, işlemlerin atomik transaction ile yapılması, negatif/tükenen bakiye reddi, çifte kullanım yarışı, bütçeden fazla hak tahakkuku engeli, yetkisiz yönetici reddi. Gerçek cevap bankası ile ücretsiz antrenman havuzu ayrı; soru üretilse bile uzman doğrulaması ve müfredata eşleme yapılacak. QR payload sunucu üretilmiş rastgele opak ID, kişisel bilgi içermez. Yetkili kasa sunucudan bakiye sorgular ve her kullanımı unique işlem anahtarıyla uygular. QR üretme/okutma, üyelik ve sunucu bağlantıları v0.1'de **yoktur**, bunların çalıştığı iddia edilmez.

Gizlilik: gerçek veri toplanmadan önce yaş/veli onayı, KVKK aydınlatma, minimum veri, silme ve saklama, çocuklara uygun açık yarışma/ödül şartları ve hukuki değerlendirme. Kamuya okul adıyla küçük öğrenci gruplarının kimliğini açmayı önle; okul karşılaştırması anonim toplu ve yeterli örnek büyüklüğünde. Reklam profilleme yok; zorunlu alışveriş yok.

Canlıya geçiş kontrolü: ayrı ortam, güvenli giriş; sunucu cevapları; paralel tek-katılım testi; bir kuponu iki eşzamanlı kasadan kullanma testi; aylık tahakkuk/önceki ay yükümlülüğü; öğrenci veri erişim kuralı; kasa rolü reddi; soru bankası eğitimci kontrolü; mobil QR doğrulama; kullanıcı gerçek ödül bütçesi ve pilot şartlarını onayladıktan sonra açılış.

## Geliştirme dosyaları

`index.html` tek dosyalı çalışan demo, tüm görsel tasarım, 40 özgün soru ve simülasyon mantığı. `test.cjs` ve `ui-test.cjs` yerel kod/test paketi içindedir. Mevcut sistemin canlı dosyalarına dokunulmadı.

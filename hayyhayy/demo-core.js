
const RULES={monthlyReward:2000,rankReward:3000,valuePerPoint:.025,monthlyPointMax:2000,pointsPerCorrect:10,perfectBonus:20,weekBonus:50,monthBonus:150,threshold:1000,gradeMin:5,gradeMax:8,pilotSeats:40};
const BANK={
5:[
["Matematik","Kesirler","3/4 ile eşit olan kesir hangisidir?",["6/8","3/8","4/3","2/4"],0,"Pay ve paydayı 2 ile çarparsak 6/8 olur."],
["Matematik","Doğal sayılar","15 × 8 kaçtır?",["110","120","130","105"],1,"15 × (4+4) = 60 + 60 = 120."],
["Türkçe","Sözcük anlamı","‘Hızlı’ sözcüğünün zıt anlamlısı hangisidir?",["Süratli","Çabuk","Yavaş","Kolay"],2,"Hızlı ve yavaş zıt anlamlıdır."],
["Fen Bilimleri","Madde","Suyun donarak buza dönüşmesi hangi hal değişimidir?",["Buharlaşma","Yoğuşma","Erime","Donma"],3,"Sıvının katıya dönüşmesi donmadır."],
["Sosyal Bilgiler","Haritalar","Haritadaki renk ve sembollerin anlamlarını gösteren bölüm nedir?",["Lejant","Ölçek","Başlık","Yön oku"],0,"Lejant, harita sembollerinin ve renklerin ne anlama geldiğini açıklar."],
["Matematik","Ölçme","2 metre kaç santimetredir?",["20","200","2000","2"],1,"1 metre 100 cm, 2 metre 200 cm'dir."],
["Türkçe","Noktalama","Bir soru cümlesinin sonuna hangi işaret gelir?",["Virgül","Nokta","Soru işareti","İki nokta"],2,"Soru işareti soru cümlesini tamamlar."],
["Fen Bilimleri","Canlılar","Bitkiler fotosentez için hangi enerjiden yararlanır?",["Ses","Hareket","Isı","Işık"],3,"Bitkiler ışık enerjisini kullanarak besin üretir."],
["İngilizce","Vocabulary","‘Pencil’ ne demektir?",["Kalem","Masa","Kitap","Kapı"],0,"Pencil, kurşun kalem anlamına gelir."],
["Matematik","Geometri","Karenin kaç köşesi vardır?",["3","4","5","6"],1,"Karenin dört köşesi vardır."]],
6:[
["Matematik","Kesirler","1/3 + 1/6 kaçtır?",["1/9","1/2","2/9","2/6"],1,"1/3 = 2/6, 2/6 + 1/6 = 3/6 = 1/2."],
["Matematik","Oran","Bir kutuda 6 kırmızı, 9 mavi kalem var. Kırmızının maviye oranı nedir?",["3/2","1/3","2/3","6/15"],2,"6/9 oranı 3 ile sadeleşerek 2/3 olur."],
["Fen Bilimleri","Kuvvet","Bir cismin üzerine aynı yönde 4 N ve 3 N etkiyor. Bileşke kaç N?",["1","4","12","7"],3,"Aynı yönlü kuvvetlerin büyüklükleri toplanır."],
["Türkçe","Sözcük türleri","‘Kırmızı elma’ sözünde kırmızı sözcüğü hangi görevde?",["Sıfat","Fiil","Zamir","Bağlaç"],0,"Kırmızı, elmanın niteliğini belirtir."],
["Sosyal Bilgiler","Yönler","Güneş genel olarak hangi yönden doğar?",["Batı","Doğu","Kuzey","Güney"],1,"Dünya'nın dönmesi nedeniyle Güneş doğudan yükselir."],
["Matematik","Tam sayılar","−3 + 8 kaçtır?",["−11","−5","5","11"],2,"−3'ten 8 birim sağa gidildiğinde 5'e ulaşılır."],
["Fen Bilimleri","Vücut","Kanı vücuda pompalayan organ hangisidir?",["Mide","Akciğer","Böbrek","Kalp"],3,"Kalp dolaşım sisteminde kanı pompalar."],
["İngilizce","Vocabulary","‘Weather’ sözcüğü ne anlama gelir?",["Hava durumu","Sınıf","Kitap","Bahçe"],0,"Weather, hava durumu demektir."],
["Matematik","Ondalık gösterim","0,25 hangi kesre eşittir?",["1/2","1/4","2/5","3/4"],1,"0,25 = 25/100 = 1/4."],
["Türkçe","Anlam","‘Özenli’ sözcüğüne en yakın olan hangisidir?",["Savruk","Aceleci","Dikkatli","Sessiz"],2,"Özenli olmak dikkat göstererek iş yapmaktır."]],
7:[
["Matematik","Rasyonel sayılar","(−2/3) × (9/4) kaçtır?",["−3/2","3/2","−2/3","−18/7"],0,"−18/12 = −3/2."],
["Matematik","Yüzdeler","200 TL'nin %15'i kaç TL'dir?",["15","30","35","40"],1,"200 × 15/100 = 30."],
["Fen Bilimleri","Hücre","Hücrede kalıtsal bilginin büyük kısmını hangi yapı taşır?",["Ribozom","Hücre zarı","Çekirdek","Sitoplazma"],2,"Ökaryot hücrelerde DNA'nın büyük kısmı çekirdektedir."],
["Türkçe","Fiiller","‘Koştu’ fiili hangi zamanla çekimlenmiştir?",["Şimdiki","Geniş","Gelecek","Görülen geçmiş"],3,"-tu eki görülen geçmiş zamanı belirtir."],
["Matematik","Denklemler","3x + 5 = 20 ise x kaçtır?",["5","8","15","3"],0,"3x = 15, x = 5."],
["Fen Bilimleri","Karışımlar","Tuzlu suyu hangi yöntemle tuzuna ayırabiliriz?",["Mıknatıs","Buharlaştırma","Eleme","Süzme"],1,"Suyu buharlaştırınca çözünmüş tuz kalır."],
["Sosyal Bilgiler","İletişim","Bir tartışmada karşı tarafın görüşünü anlayabilmek için ne yapmalıyız?",["Sözünü kesmek","Ses yükseltmek","Etkin dinlemek","Konuyu değiştirmek"],2,"Etkin dinleme karşılıklı anlayışı artırır."],
["İngilizce","Grammar","‘She ___ a book every week.’ Boşluğa hangisi gelir?",["readed","reading","read","reads"],3,"Geniş zamanda üçüncü tekil şahısta fiile -s eklenir."],
["Matematik","Geometri","Bir üçgende iki açı 50° ve 60° ise üçüncü açı?",["70°","80°","90°","60°"],0,"İç açılar toplamı 180°; 180−110 = 70."],
["Fen Bilimleri","Enerji","Sürtünme nedeniyle mekanik enerjinin bir bölümü genellikle hangi enerjiye dönüşür?",["Işık","Isı","Kimyasal","Nükleer"],1,"Sürtünme yüzeylerin sıcaklığını artırabilir."]],
8:[
["Matematik","Üslü ifadeler","2³ × 2⁴ kaçtır?",["32","64","128","256"],2,"Tabanlar aynıysa üsler toplanır: 2⁷ =128."],
["Matematik","Karekök","√144 kaçtır?",["10","11","14","12"],3,"12 × 12 = 144."],
["Fen Bilimleri","DNA","DNA'nın yapı birimine ne ad verilir?",["Nükleotit","Protein","Hücre","Doku"],0,"DNA nükleotitlerden oluşur."],
["Fen Bilimleri","Basınç","Aynı kuvvet daha küçük yüzeye uygulanırsa katı basıncı nasıl değişir?",["Azalır","Artar","Değişmez","Sıfır olur"],1,"Basınç = kuvvet / alan; alan küçülünce basınç artar."],
["Türkçe","Cümle anlamı","‘Yağmur yağdığı için pikniği erteledik.’ cümlesinde hangi anlam vardır?",["Amaç","Koşul","Neden-sonuç","Karşılaştırma"],2,"Yağmur neden, pikniğin ertelenmesi sonuçtur."],
["Matematik","Olasılık","Adil altı yüzlü bir zarın çift sayı gelme olasılığı nedir?",["1/6","1/3","2/3","1/2"],3,"2, 4, 6 olmak üzere 3 uygun sonuç / 6 = 1/2."],
["Fen Bilimleri","Mevsimler","Dünya'da mevsimlerin oluşmasının temel nedeni nedir?",["Eksen eğikliği ve dolanma","Ay'ın hareketi","Dünya'nın şeklinden ibaret","Güneş'in rengi"],0,"Eksen eğikliği ve Güneş çevresinde dolanma ışınların açısını değiştirir."],
["İngilizce","Vocabulary","‘Environment’ ne demektir?",["Yemek","Çevre","Zaman","Oyuncak"],1,"Environment, çevre anlamına gelir."],
["Matematik","Denklemler","2(x−3)=10 ise x kaçtır?",["2","5","8","13"],2,"x−3=5, x=8."],
["Türkçe","Sözcük anlamı","‘Önyargı’ sözcüğünün anlamı hangisidir?",["Ayrıntılı araştırma","Tarafsız açıklama","Sonradan öğrenme","Yeterli bilgi olmadan oluşturulan yargı"],3,"Önyargı, kanıt veya deneyim yeterli olmadan varılan yargıdır."]]};
function dateKey(d=new Date()){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).format(d);}
function previousDay(k){let d=new Date(k+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-1);return d.toISOString().slice(0,10)}
function seed(){let day=dateKey(),month=day.slice(0,7);return {grade:6,nickname:'Mandarin',daily:{},history:[],wallet:950,accrued:{[month]:950},streak:0,lastDay:null,practice:0,wrong:[],coupons:[],redeemed:0,events:[],budget:{monthlyReward:2000,rankReward:3000},simBudget:{[month]:0},seedNote:'950 örnek başlangıç puanı'};}
function gradeQuestions(grade,subject='Tümü',topic='Tümü'){return (BANK[grade]||[]).filter(q=>(subject==='Tümü'||q[0]===subject)&&(topic==='Tümü'||q[1]===topic))}
function finishDaily(s,grade,answers,day=dateKey()){
 if(s.daily[day])return {ok:false,reason:'Bugünün ödüllü yarışması tamamlandı.'};
 let qs=gradeQuestions(grade);if(qs.length!==10||answers.length!==10||answers.some(a=>!Number.isInteger(a)||a < -1||a>3))return {ok:false,reason:'Cevaplar eksik.'};
 let correct=answers.reduce((n,a,i)=>n+(a===qs[i][4]),0);
 let streak=s.lastDay===previousDay(day)?s.streak+1:1;let raw=correct*10+(correct===10?20:0)+(streak%7===0?50:0)+(streak%30===0?150:0);
 let month=day.slice(0,7),earned=Math.max(0,Math.min(raw,RULES.monthlyPointMax-(s.accrued[month]||0)));
 // Monetary liability is reserved on earning; actual multi-user budget checked server-side before issuance.
 let capPoints=Math.floor((s.budget.monthlyReward-(s.simBudget[month]||0))/RULES.valuePerPoint);earned=Math.max(0,Math.min(earned,capPoints));
 s.simBudget[month]=(s.simBudget[month]||0)+Math.round(earned*RULES.valuePerPoint*100)/100;s.accrued[month]=(s.accrued[month]||0)+earned;
 s.wallet+=earned;s.streak=streak;s.lastDay=day;
 let attempt={day,grade,correct,total:10,earned,raw};s.daily[day]=attempt;s.history.push(attempt);answers.forEach((a,i)=>{if(a!==qs[i][4])s.wrong.push({grade,question:qs[i][2],explanation:qs[i][5]})});
 s.events.unshift(day+' • günlük test: '+correct+'/10; '+earned+' puan');return {ok:true,...attempt}
}
function monthScore(s,month=dateKey().slice(0,7)){return s.history.filter(x=>x.day.startsWith(month)).map(x=>x.correct).sort((a,b)=>b-a).slice(0,20).reduce((a,b)=>a+b,0)}
function claim(s,points,token,day=dateKey()){
 if(!Number.isInteger(points)||points<RULES.threshold||points%1000!==0||s.wallet<points)return {ok:false,reason:'En az 1.000 puan ve yeterli bakiye gerekir.'};
 if(typeof token!=='string'||!/^HH-[A-Z0-9]{12}$/.test(token)||s.coupons.some(c=>c.code===token))return {ok:false,reason:'Kod geçersiz veya kullanılmış.'};
 let v=points*RULES.valuePerPoint;s.wallet-=points;let c={code:token,value:v,left:v,date:day};s.coupons.push(c);s.events.unshift(day+' • '+v+' TL örnek kupon ayrıldı');return {ok:true,coupon:c}
}
function redeem(s,token,cents,day=dateKey()){
 let c=s.coupons.find(c=>c.code===token);if(!c)return {ok:false,reason:'Kupon bulunamadı.'};if(!Number.isSafeInteger(cents)||cents<=0||cents>Math.round(c.left*100))return {ok:false,reason:'Tutar geçersiz veya bakiye yetersiz.'};
 c.left=(Math.round(c.left*100)-cents)/100;s.redeemed+=cents/100;s.events.unshift(day+' • '+(cents/100).toFixed(2)+' TL örnek kullanım');return {ok:true,left:c.left}
}
function liabilities(s){return s.wallet*RULES.valuePerPoint+s.coupons.reduce((a,b)=>a+b.left,0)}

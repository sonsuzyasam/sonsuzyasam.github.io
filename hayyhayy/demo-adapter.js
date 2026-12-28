/* Local synthetic test adapter. Never calls Firebase, Sheets, or a payment service. */
const DEMO_KEY='hayyhayy_reuse_demo_state_v2';
function stateRead(){try{return JSON.parse(localStorage.getItem(DEMO_KEY))||seed()}catch{return seed()}}
function stateWrite(s){localStorage.setItem(DEMO_KEY,JSON.stringify(s))}
const DEMO_USER={name:'Örnek öğrenci',email:'demo-student@invalid.example',verified:true};
const DEMO_ADMIN={name:'Örnek yönetici',email:'demo-admin@invalid.example',verified:true};
const adminPage=location.pathname.endsWith('/admin.html');
const currentDemoUser=()=>adminPage?DEMO_ADMIN:DEMO_USER;
window.authManager={
 auth:{currentUser:currentDemoUser()},
 async getAuthContext(){return {idToken:'LOCAL_DEMO_NOT_A_TOKEN'}},
 attachApp(app){if(!app.currentUser||app.currentUser.email!==currentDemoUser().email)app.onAuthUser(currentDemoUser())},
 demoLogin(){app.onAuthUser(currentDemoUser())},
 logout(){app.onAuthUser(null)}
};
function quota(s=stateRead()){let used=s.daily[dateKey()]?1:0;return {used,remaining:1-used,limit:1}}
window.sheetsAPI={
 async appendUser(){},
 async getMonthlyPoints(){return stateRead().wallet},
 async getExamQuota(){return quota()},
 async getLeaderboard(){const s=stateRead();return [{rank:1,name:'Örnek öğrenci (yerel)',points:monthScore(s)}]},
 async submitExamResult(examId,answers){
   const s=stateRead(),g=Number(examId.split('-').pop()),qs=window.QUESTION_BANKS[examId];
   if(!qs||answers.length!==10||new Set(answers.map(a=>a.questionId)).size!==10)throw new Error('Geçersiz örnek tur');
   const map=new Map(answers.map(a=>[a.questionId,a.selectedIndex]));
   if(!qs.every(q=>map.has(q.id)))throw new Error('Soru kimlikleri eşleşmiyor');
   const result=finishDaily(s,g,qs.map(q=>map.get(q.id)??-1));
   if(!result.ok)throw new Error(result.reason);
   stateWrite(s);return {awardedPoints:result.earned,correctStreak:result.correct,dailyAttemptsUsed:1,dailyAttemptsRemaining:0,dailyAttemptLimit:1}
 },
 async saveRewardRequest(email,type,details,points,meta){
   const s=stateRead(),n=Math.floor(s.wallet/1000)*1000;
   if(n<1000)throw new Error('Yetersiz örnek bakiye');
   s.requests??=[];if(s.requests.some(x=>x.requestId===meta.requestId))throw new Error('Mükerrer kupon');
   const code='HH-'+Array.from(crypto.getRandomValues(new Uint8Array(6)),x=>x.toString(16).padStart(2,'0')).join('').toUpperCase();
   let res=claim(s,n,code);if(!res.ok)throw new Error(res.reason);
   s.requests.push({rowIndex:s.requests.length+1,requestId:meta.requestId,email:DEMO_USER.email,rewardType:'HayyHayy örnek kupon',details:code,points:n,status:'Bekleme',dateISO:new Date().toISOString(),month:dateKey().slice(0,7)});
   stateWrite(s);return {acceptedPoints:n};
 },
 async getRewardRequestsByEmail(){return stateRead().requests||[]},
 async getAllRewardRequests(){return stateRead().requests||[]},
 async updateRewardStatus(rowIndex,status){
   const s=stateRead(),r=(s.requests||[]).find(x=>x.rowIndex===rowIndex);
   if(!r||r.status!=='Bekleme')throw new Error('Talep zaten işlendi');
   if(!['Onaylı','Reddedildi'].includes(status))throw new Error('Geçersiz işlem');
   r.status=status;if(status==='Reddedildi'){const c=s.coupons.find(x=>x.code===r.details);if(c&&c.left===c.value){s.wallet+=r.points;s.coupons=s.coupons.filter(x=>x!==c)}}
   stateWrite(s);return {ok:true}
 }
};
document.addEventListener('DOMContentLoaded',()=>{
 if(adminPage){
  const section=document.createElement('div');section.className='card';section.innerHTML='<h3>Örnek kasa kullanımı</h3><p>Onaylı kupon kodu ve tutarı girin. Gerçek satış kaydı oluşturulmaz.</p><input id="demoCoupon" placeholder="HH-..."><input id="demoAmount" type="number" min="0.01" step="0.01" placeholder="TL"><button id="demoRedeem" class="btn-primary">Örnek kupon kullan</button><p id="demoRedeemResult" role="status"></p>';
  document.querySelector('main').appendChild(section);
  section.querySelector('#demoRedeem').onclick=()=>{const s=stateRead(),token=section.querySelector('#demoCoupon').value.trim().toUpperCase(),r=(s.requests||[]).find(x=>x.details===token&&x.status==='Onaylı');let out=r?redeem(s,token,Math.round(Number(section.querySelector('#demoAmount').value)*100)):{ok:false,reason:'Onaylı kupon yok.'};if(out.ok)stateWrite(s);section.querySelector('#demoRedeemResult').textContent=out.ok?'Kalan örnek bakiye: '+out.left.toFixed(2)+' TL':out.reason};
 }
});

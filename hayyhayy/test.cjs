const fs=require('fs');const vm=require('vm');const assert=require('node:assert/strict');
const h=fs.readFileSync('hayyhayy/index.html','utf8');const logic=h.match(/<script id="logic">([\s\S]*?)<\/script>/)[1];const ctx=vm.createContext({console});vm.runInContext(logic+';globalThis.exports={RULES,BANK,seed,finishDaily,claim,redeem,monthScore,liabilities,dateKey,previousDay,gradeQuestions}',ctx);
const {BANK,seed,finishDaily,claim,redeem,monthScore,liabilities,gradeQuestions}=ctx.exports;
for(let g of [5,6,7,8]){assert.equal(BANK[g].length,10);for(const q of BANK[g]){assert.equal(q[3].length,4);assert.ok(q[3][q[4]]&&q[5])}}
let s=seed();let correct=BANK[6].map(x=>x[4]);let d='2026-12-27';
let r=finishDaily(s,6,correct,d);assert.equal(r.ok,true);assert.equal(r.correct,10);assert.equal(r.earned,120);assert.equal(s.wallet,1070);assert.equal(finishDaily(s,6,correct,d).ok,false);assert.equal(monthScore(s,'2026-12'),10);
assert.equal(claim(s,1000,'HH-ABCDEF123456',d).ok,true);assert.equal(s.wallet,70);assert.equal(claim(s,1000,'HH-ABCDEF123456',d).ok,false);assert.equal(redeem(s,'HH-ABCDEF123456',1000,d).left,15);assert.equal(redeem(s,'HH-ABCDEF123456',1500,d).left,0);assert.equal(redeem(s,'HH-ABCDEF123456',1,d).ok,false);assert.equal(redeem(s,'fake',100,d).ok,false);assert.equal(redeem(s,'HH-ABCDEF123456',-50,d).ok,false);assert.equal(s.redeemed,25);assert.equal(liabilities(s),1.75);
let cap=seed();cap.accrued['2026-12']=1990;assert.equal(finishDaily(cap,6,correct,'2026-12-28').earned,10);
let zero=seed();zero.budget.monthlyReward=0;assert.equal(finishDaily(zero,6,correct,'2026-12-28').earned,0);
let streak=seed();streak.streak=6;streak.lastDay='2026-12-26';assert.equal(finishDaily(streak,6,correct,d).earned,170);
let roll=seed();roll.accrued['2026-12']=2000;roll.wallet=2000;assert.equal(finishDaily(roll,6,correct,'2027-01-01').earned,120);assert.equal(roll.wallet,2120);
let a=seed();a.history=Array.from({length:25},(_,i)=>({day:'2026-12-'+String(i+1).padStart(2,'0'),correct:i<5?2:10}));assert.equal(monthScore(a,'2026-12'),200);
assert.ok(gradeQuestions(6,'Matematik').length>0);
console.log('PASS: 40 question structures, correct scoring, daily repeat rejection, best 20, threshold, coupon spend, insufficient balance, unknown/negative amount, monthly cap, zero budget, streak, rollover, subject filter.');

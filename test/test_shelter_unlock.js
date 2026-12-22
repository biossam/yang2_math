// (새 친구 10마리 조건과 별개로) 도감을 다 채워도 보호소가 열리고, 한 번 열리면 계속 열려 있는지
const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();const err=[];p.on('pageerror',x=>err.push(x.message));await p.route(/fonts\.|wikimedia|jsdelivr/,r=>r.abort());
await p.goto('http://localhost:8765/app.html');await p.waitForTimeout(1000);
const tab=()=>p.evaluate(()=>{document.getElementById('modal').classList.remove('on');RM_TAB='room';go('room');return !!document.querySelector('[data-rmtab="shel"]')});
for(const sp of ['cat','dog','both']){
 await p.evaluate(sp=>{S.sp=sp;S.shOpen=null;S.met={math:0,soc:0};S.room&&S.room.shelter&&(S.room.shelter={});const L=BREEDS.filter(spOK);S.dex={};L.slice(0,L.length-1).forEach(b=>S.dex[b.i]=1);save()},sp);
 const a=await tab();
 await p.evaluate(()=>{const L=BREEDS.filter(spOK);L.forEach(b=>S.dex[b.i]=1);save()});
 const t=await tab();await p.waitForTimeout(900);
 const intro=await p.evaluate(()=>document.getElementById('modal').classList.contains('on')&&document.getElementById('modal').innerText.includes('끝까지 함께하는 가족'));
 await p.evaluate(()=>{delete S.dex[Object.keys(S.dex)[0]];save()});const after=await tab();
 console.log(sp,'한 마리 모자람:',a,'| 다 모음:',t,'안내:',intro,'| 한 마리 떠난 뒤:',after,'| 친구들:',await p.evaluate(()=>shList().map(b=>b.n).join(',')))}
console.log('평일만 세기',await p.evaluate(()=>shDaysN({days:{'2026-12-05':1,'2026-12-06':1,'2026-12-07':1,'2026-12-08':1}})));
console.log('err',err);await b.close()})();

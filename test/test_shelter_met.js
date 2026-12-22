// 보호소: 수학으로 새 친구 10마리(6학년은 사회 10마리도) 만나면 열리는지 + 실제로 세트를 풀고 찾으면 과목별로 세는지
const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();const err=[];p.on('pageerror',x=>err.push(x.message));await p.route(/fonts\.|wikimedia|jsdelivr/,r=>r.abort());
await p.goto('http://localhost:8765/app.html');await p.waitForTimeout(1000);
await p.click('[data-obg="6"]');await p.click('[data-obs="cat"]');await p.click('[data-obgo]');await p.waitForTimeout(400);
const tab=()=>p.evaluate(()=>{document.getElementById('modal').classList.remove('on');RM_TAB='room';go('room');return !!document.querySelector('[data-rmtab="shel"]')});
const set=(r,m,s)=>p.evaluate(([r,m,s])=>{S.range=r;S.shOpen=null;S.room&&(S.room.shelter={});S.dex={};S.met={math:m,soc:s,old:0};save()},[r,m,s]);
await set('5a',9,0);console.log('5학년 수학 9:',await tab());
await set('5a',10,0);console.log('5학년 수학 10:',await tab(),'안내:',await p.evaluate(()=>new Promise(r=>setTimeout(()=>r(document.getElementById('modal').innerText.slice(0,40)),900))));
await set('6a',10,9);console.log('6학년 수학10 사회9:',await tab());
await set('s6a',9,10);console.log('6학년 수학9 사회10:',await tab());
await set('s6a',10,10);console.log('6학년 10·10:',await tab());
await p.evaluate(()=>{S.met={math:3,soc:9,old:0};save()});console.log('한 번 열린 뒤 계속:',await tab());
// 도감 안내 문구
await p.evaluate(()=>{S.shOpen=null;S.room.shelter={};S.met={math:4,soc:2,old:0};save();openDex()});console.log('도감 안내:',await p.evaluate(()=>(document.getElementById('modal').innerText.match(/보호소까지[^\n]*/)||[''])[0]));
// 실제 흐름: 사회 세트 끝 → 홈에서 숨은 친구 찾기 → soc +1
await p.evaluate(()=>{closeModal();S.range='s6a';S.met={math:0,soc:0,old:0};S.dex={};S.setDay=null;save()});
for(const sj of ['s6a','6a']){
 await p.waitForTimeout(1000);await p.evaluate(()=>{if(document.getElementById('modal').classList.contains('on'))closeModal()});
 await p.evaluate(r=>{S.range=r;startProbs(practiceList(shuffle(rangeIds()),12).filter(q=>q.t==='mc'||q.t==='ox').slice(0,3),'t')},sj);
 for(let i=0;i<6;i++){const k=await p.evaluate(()=>RUN.steps[RUN.i].k);if(k!=='probs')break;
  await p.evaluate(()=>{const st=RUN.steps[RUN.i];const q=st.list[st.j];if(q.t==='mc')document.querySelector('[data-pick="0"]').click();else document.querySelector(`[data-ox="${q.x}"]`).click()});await p.waitForTimeout(120);
  await p.evaluate(()=>{const b=document.querySelector('[data-act="pnext"]');b&&b.click()});await p.waitForTimeout(120)}
 console.log(' 끝:',await p.evaluate(()=>JSON.stringify([RUN&&RUN.steps.map(s=>s.k+(s.res?s.res.join(''):'')),S.setN,VIEW,document.getElementById('modal').classList.contains('on')&&document.getElementById('modal').innerText.slice(0,40)])));
 await p.evaluate(()=>{if(document.getElementById('modal').classList.contains('on'))closeModal();go('home')});await p.waitForTimeout(500);
 const r=await p.evaluate(()=>{const ids=catOrd().slice(0,catSync());const id=ids[ids.length-1];const el=document.querySelector(`[data-cat="${id}"]`);if(!el)return 'no cat '+catSync()+' '+JSON.stringify([S.setN,S.setDay,today(),RUN&&RUN.mode,RUN&&RUN.steps.map(s=>s.k+(s.res?s.res.join(''):'')),VIEW]);findCat(id,el);return [S.slotSj,S.met]});
 console.log(sj,'세트 후 찾기:',JSON.stringify(r));await p.evaluate(()=>{if(document.getElementById('modal').classList.contains('on'))closeModal()})}
console.log('err',err);await b.close()})();

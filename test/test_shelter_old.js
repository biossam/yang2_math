// 규칙을 바꾸기 전에 이미 친구 10마리 이상 모은 6학년 학생: 사회 친구가 없어도 보호소가 열리고, 홈 화면에서 안내가 뜨는지
const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();const err=[];p.on('pageerror',x=>err.push(x.message));await p.route(/fonts\.|wikimedia|jsdelivr/,r=>r.abort());
await p.goto('http://localhost:8765/app.html');await p.waitForTimeout(1000);
await p.click('[data-obg="6"]');await p.click('[data-obs="cat"]');await p.click('[data-obgo]');await p.waitForTimeout(400);
const home=async()=>{await p.evaluate(()=>{if(document.getElementById('modal').classList.contains('on'))closeModal();go('home')});await p.waitForTimeout(1100);return p.evaluate(()=>[!!S.shOpen,document.getElementById('modal').classList.contains('on')?document.getElementById('modal').innerText.split('\n').slice(0,3).join(' '):''])};
const cases=[['예전 친구 15마리(met 없음)',()=>{S.met=undefined}, 15],['예전 친구 12마리(오늘 이미 met 생김)',()=>{S.met={math:12,soc:0}},12],['예전 친구 7마리',()=>{S.met=undefined},7],['새 학생 0마리',()=>{S.met=undefined},0]];
for(const [name,_,n] of cases){await p.evaluate(([n,k])=>{S.shOpen=null;S.room&&(S.room.shelter={});S.dex={};BREEDS.filter(spOK).slice(0,n).forEach(b=>S.dex[b.i]=1);S.met=k===1?{math:n,soc:0}:undefined;S.range='6a';save()},[n,cases.findIndex(c=>c[0]===name)]);
 console.log(name,'→',JSON.stringify(await home()),JSON.stringify(await p.evaluate(()=>S.met)))}
console.log('err',err);await b.close()})();

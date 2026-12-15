// 다락방·마당에 들어가기: 집 그림에서 눌러 들어가고, 꾸미고, 친구가 이사하고, 강아지는 다락방 불가
const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({...devices['iPhone 13']})).newPage();const err=[];p.on('pageerror',x=>err.push(x.message));await p.route(/fonts\.|wikimedia|jsdelivr|onrender/,r=>r.abort());
await p.goto('http://localhost:8765/app.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{document.getElementById('modal').classList.remove('on');S.sp='both';S.dex={};[0,1,3,5,100,101].forEach(i=>S.dex[i]=1);const R=rmS();['living','study'].forEach(t=>rmMkRoom(t));R.home[3]=-1;R.home[100]=-2;R.hsView=true;save();RM_TAB='room';go('room')});
await p.waitForTimeout(900);await (await p.$('#hsscene')).screenshot({path:'/tmp/sp0.png'});
console.log('start cells',await p.evaluate(()=>[...document.querySelectorAll('#hsscene .hsc')].map(c=>c.dataset.rmc+':'+c.dataset.hscell).join(',')));
// 마당 누르기
{const z2=await p.$('#hsscene .hszone[data-hsroom="-2"]');const b2=await z2.boundingBox();await p.mouse.click(b2.x+b2.width*.25,b2.y+b2.height*.5)}await p.waitForTimeout(700);
console.log('yard view',await p.evaluate(()=>[rmS().cur,document.querySelector('.mhtitle').textContent,[...document.querySelectorAll('#rmscene .rmc')].map(e=>e.dataset.rmc).join(','),!!document.querySelector('[data-rmdelroom]')]));
await (await p.$('#rmscene')).screenshot({path:'/tmp/sp1.png'});
// 마당 꾸미기: 화분 하나 옮기기
await p.evaluate(()=>{const R=rmS();R.items[0].x=30;save();rmRender()});
// 다락방
await p.evaluate(()=>{const R=rmS();R.hsView=true;save();render()});await p.waitForTimeout(600);
const z=await p.$('#hsscene .hszone[data-hsroom="-1"]');const bb=await z.boundingBox();await p.mouse.click(bb.x+bb.width*.2,bb.y+bb.height*.85);await p.waitForTimeout(700);
console.log('attic view',await p.evaluate(()=>[rmS().cur,document.querySelector('.mhtitle').textContent,[...document.querySelectorAll('#rmscene .rmc')].map(e=>e.dataset.rmc).join(',')]));
await (await p.$('#rmscene')).screenshot({path:'/tmp/sp2.png'});
// 강아지를 다락방으로 이사 시도 → 막힘, 고양이는 됨
await p.evaluate(()=>{RM_TAB='cats';rmRender()});await p.click('[data-rmhome="101"]');await p.waitForTimeout(300);
await p.click('[data-rmhome="1"]');await p.waitForTimeout(300);
console.log('homes',await p.evaluate(()=>JSON.stringify(rmS().home)),'toast',await p.evaluate(()=>(document.querySelector('.toast')||{}).textContent));
// 방 개수·방 만들기 비용에 안 섞이는지
console.log('rooms',await p.evaluate(()=>rmS().rooms.map(r=>r.name).join(',')),'types',await p.evaluate(()=>{RM_NEW=true;RM_TAB='room';rmRender();return [...document.querySelectorAll('[data-rmmk]')].map(e=>e.dataset.rmmk).join(',')}));
await p.evaluate(()=>{RM_NEW=false;const R=rmS();R.hsView=true;save();RM_TAB='room';render()});
// 18초 동안 마당·다락방 오가는지, 강아지 다락방 0
let seen=new Set(),dogAttic=0;for(let k=0;k<20;k++){await p.waitForTimeout(1000);(await p.evaluate(()=>[...document.querySelectorAll('#hsscene .hsc')].map(e=>[e.dataset.rmc,e.dataset.hscell,rmIsDog(e)]))).forEach(([i,c,d])=>{seen.add(i+':'+c);if(d&&c==='attic')dogAttic++})}
console.log('moves',[...seen].join(' '),'dogAttic',dogAttic);
await (await p.$('#hsscene')).screenshot({path:'/tmp/sp3.png'});
await p.click('[data-hsseek]');await p.waitForTimeout(3800);
const n=await p.evaluate(()=>document.querySelectorAll('#hsscene .hsc.rmhid').length);
for(let k=0;k<n;k++){const el=await p.$('#hsscene .hsc.rmhid');if(!el)break;const r=await el.boundingBox();await p.mouse.click(r.x+r.width/2,r.y+r.height/2);await p.waitForTimeout(250)}
await p.waitForTimeout(500);console.log('seek done',await p.evaluate(()=>HS.seek===null));
console.log('err',err);await b.close()})();

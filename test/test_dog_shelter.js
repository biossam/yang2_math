const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();const err=[];p.on('pageerror',x=>err.push(x.message));await p.route(/fonts\.|wikimedia|jsdelivr/,r=>r.abort());
await p.goto('http://localhost:8765/app.html');await p.waitForTimeout(1000);
// 보이는 친구 목록
for(const sp of ['cat','dog','both']){const r=await p.evaluate(sp=>{S.range=RANGES.find(r=>gradeOfRange(r[0])===6)[0];S.sp=sp;save();return shList().map(b=>b.n).join(',')},sp);console.log(sp,r)}
await p.evaluate(()=>{document.getElementById('modal').classList.remove('on');S.sp='dog';save();RM_TAB='shel';go('room')});await p.waitForTimeout(400);
await p.click('[data-shfoster="157"]');await p.waitForTimeout(400);await p.click('[data-mb="x"]').catch(()=>{});
await p.evaluate(()=>{RM_TAB='room';rmRender()});await p.waitForTimeout(1500);
const hid=await p.evaluate(()=>{const el=document.querySelector('#rmscene .rmc[data-rmc="157"]');return el&&[el.className,el.style.left,el.style.top]});console.log('shy',hid);
await (await p.$('#rmscene')).screenshot({path:'/tmp/d0.png'});
// 마음 열기 + 오늘 공부함
await p.evaluate(()=>{const c=S.room.shelter.cur;for(let k=0;k<3;k++)c.days[dayStr(today()-k)]=1;c.hearts=12;S.days=S.days||{};S.days[dayStr(today())]=Object.assign(S.days[dayStr(today())]||{},{probs:3});save();RM_TAB='room';go('room')});await p.waitForTimeout(1500);
console.log('ev',await p.evaluate(()=>JSON.stringify(S.room.shelter.ev)));
await p.evaluate(()=>{const el=document.querySelector('#rmscene .rmc[data-rmc="157"]');shMenu(el)});await p.waitForTimeout(300);
console.log('menu',await p.evaluate(()=>[...document.querySelectorAll('#modal button')].map(b=>b.textContent).join(' / ')));
await p.click('[data-mb="x"]');
for(const pl of ['vet','walk','salon']){await p.evaluate(pl=>shTripOpen(pl,157,pl==='vet'),pl);await p.waitForTimeout(400);
 let n=0;while(await p.$('[data-shtstep]')){await p.click('[data-shtstep]');await p.waitForTimeout(1500);n++;if(n===2)await (await p.$('.shtbox')).screenshot({path:`/tmp/d_${pl}.png`})}
 await (await p.$('.shtbox')).screenshot({path:`/tmp/d_${pl}_end.png`});console.log(pl,n,await p.evaluate(()=>document.getElementById('shtmsg').innerText.replace(/\n/g,' ').slice(0,160)));await p.click('.shtbtns [data-shtx]');await p.waitForTimeout(400)}
await p.evaluate(()=>{RM_TAB='shel';go('room')});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/d_tab.png',fullPage:true});
console.log(JSON.stringify(await p.evaluate(()=>S.room.shelter.log)));console.log('err',err);await b.close()})();

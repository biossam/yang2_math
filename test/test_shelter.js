const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));await p.route(/fonts\.|wikimedia|jsdelivr/,r=>r.abort());
await p.goto('http://localhost:8765/app.html');await p.evaluate(()=>{S.sp='cat';S.shOpen=today();rmS().hsView=false;save()});await p.waitForTimeout(1200);await p.click('[data-mb="x"]').catch(()=>{});
await p.evaluate(()=>{S.dex={};[0,1,3].forEach((i,n)=>S.dex[i]=today()-n);const R=rmS();R.name='민지';R.own.push('sofa');R.items.push({id:11,k:'sofa',x:30,y:82,f:0});R.nid=20;save();RM_TAB='shel';go('room')});await p.waitForTimeout(400);
await p.screenshot({path:'/tmp/sht/sh0.png'});
await p.click('[data-shfoster="150"]');await p.waitForTimeout(300);await p.click('[data-mb="0"]');await p.waitForTimeout(1500);
await (await p.$('#rmscene')).screenshot({path:'/tmp/sht/sh1.png'});
const el=await p.$('#rmscene .rmc[data-rmc="150"]');await el.click({force:true});await p.waitForTimeout(300);console.log('modal open after shy tap?',await p.evaluate(()=>document.getElementById('modal').classList.contains('on')));
// study via real set
await p.evaluate(()=>{const ids=Object.keys(C);const L=[];for(const cid of ids){const q=pool(cid).find(x=>x.t==='mc');if(q&&!L.some(y=>y.cid===cid))L.push(prepare(Object.assign({},q)));if(L.length>=3)break}startProbs(L,'테스트')});
for(let k=0;k<3;k++){await p.waitForTimeout(3200);await p.click('[data-pick="0"]');await p.waitForTimeout(200);await p.click('[data-act="pnext"]');await p.waitForTimeout(300)}
console.log('after set',await p.evaluate(()=>JSON.stringify(S.room.shelter.cur)));
// fake 4 more days + hearts
console.log('ready4',await p.evaluate(()=>{const wd=n=>{let d=today(),r=[];while(r.length<n){d--;if(!shWk(d))r.push(d)}return r};const c=S.room.shelter.cur;wd(3).forEach(d=>c.days[dayStr(d)]=1);c.hearts=11;return shDaysN(c)+':'+shReady(c)}));await p.evaluate(()=>{const wd=n=>{let d=today(),r=[];while(r.length<n){d--;if(!shWk(d))r.push(d)}return r};const c=S.room.shelter.cur;wd(5).forEach(d=>c.days[dayStr(d)]=1);c.hearts=11;save();RM_TAB='room';go('room')});await p.waitForTimeout(1500);await (await p.$('#rmscene')).screenshot({path:'/tmp/sht/sh2.png'});
await p.evaluate(()=>{RM_TAB='shel';render()});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/sht/sh3.png'});
await p.click('[data-shadopt]');await p.waitForTimeout(300);await p.click('[data-shdo]');await p.waitForTimeout(200);console.log('blocked',await p.evaluate(()=>!!S.room.shelter.cur));
for(const cb of await p.$$('[data-shpl]'))await cb.check();await p.fill('[data-shname]','몽실이');await p.screenshot({path:'/tmp/sht/sh4.png'});await p.click('[data-shdo]');await p.waitForTimeout(300);
console.log('adopted',await p.evaluate(()=>JSON.stringify(S.room.shelter)),await p.evaluate(()=>BRX[150].n),await p.evaluate(()=>rmAll().join(',')));
await p.click('[data-mb="x"]');await p.evaluate(()=>{RM_TAB='shel';render()});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/sht/sh5.png'});
console.log(e);await b.close()})();

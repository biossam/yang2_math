const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')e.push('C:'+m.text())});await p.route(/fonts\.|wikimedia|jsdelivr|onrender/,r=>r.abort());
await p.goto('http://localhost:8765/app.html');await p.waitForTimeout(1200);await p.click('[data-mb="x"]').catch(()=>{});
await p.evaluate(()=>{S.sp='both';S.dex={};[0,1,3,5,7,100,101,102].forEach((i,n)=>S.dex[i]=today()-n);const R=rmS();R.coins=20;['living','study','bath'].forEach(t=>rmMkRoom(t));
 const ids=Object.keys(S.dex).map(Number);ids.forEach((i,n)=>R.home[i]=R.rooms[n%R.rooms.length].id);R.shelter={cur:null,adopted:{150:{n:'구름이',d:'x'},151:{n:'치즈',d:'x'}}};
 S.days=S.days||{};S.days[dayStr(today())]=Object.assign(S.days[dayStr(today())]||{},{probs:3});save();RM_TAB='room';go('room')});
await p.waitForTimeout(800);await p.screenshot({path:'/tmp/h_0.png',fullPage:true});
await p.waitForTimeout(9000);await (await p.$('#hsscene')).screenshot({path:'/tmp/h_1.png'});
await p.waitForTimeout(9000);await (await p.$('#hsscene')).screenshot({path:'/tmp/h_2.png'});
console.log('cells',await p.evaluate(()=>[...document.querySelectorAll('#hsscene .hsc')].map(c=>c.dataset.rmc+':'+c.dataset.hscell).join(',')));
await p.click('[data-hsseek]');await p.waitForTimeout(3800);console.log('dog in attic during seek',await p.evaluate(()=>[...document.querySelectorAll('#hsscene .hsc.hsatt')].filter(el=>rmIsDog(el)).length));await (await p.$('#hsscene')).screenshot({path:'/tmp/h_3.png'});
const n=await p.evaluate(()=>document.querySelectorAll('#hsscene .hsc.rmhid').length);
for(let k=0;k<n;k++){const bb=await p.evaluate(()=>{const c=document.querySelector('#hsscene .hsc.rmhid');if(!c)return null;const r=c.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.25]});if(!bb)break;await p.mouse.click(bb[0],bb[1]);await p.waitForTimeout(300)}
await p.waitForTimeout(500);console.log('seek left',await p.evaluate(()=>HS.seek),await p.evaluate(()=>S.room.coins));
await p.waitForTimeout(2000);
// room cell tap -> room view
const cell=await (await p.$('#hsscene .hscell[data-hsroom]')).boundingBox();await p.mouse.click(cell.x+cell.width*.85,cell.y+cell.height*.3);await p.waitForTimeout(600);
console.log('after tap',await p.evaluate(()=>[!!document.getElementById('rmscene'),S.room.hsView,!!document.querySelector('.hstog')]));await p.screenshot({path:'/tmp/h_4.png'});
await p.click('[data-hsv="1"]');await p.waitForTimeout(400);console.log('back',await p.evaluate(()=>!!document.getElementById('hsscene')));
// desktop size
await p.setViewportSize({width:390,height:844});
console.log(e.slice(0,10));await b.close()})();

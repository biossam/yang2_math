// 품종에 따른 행동: 높은 곳/낮은 곳, 잠, 말풍선, 사람 곁, 정보 창 칩
const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({...devices['iPhone 13']})).newPage();const err=[];p.on('pageerror',x=>err.push(x.message));await p.route(/fonts\.|wikimedia|jsdelivr|onrender/,r=>r.abort());
await p.goto('http://localhost:8765/app.html');await p.waitForTimeout(1000);
const ids=[3,1,7,0,107,119,124,112];
await p.evaluate(ids=>{document.getElementById('modal').classList.remove('on');S.sp='both';S.dex={};ids.forEach(i=>S.dex[i]=1);const R=rmS();R.hsView=false;
 R.items=[{id:80,k:'tower',x:12,y:92,f:0},{id:81,k:'fridge',x:88,y:92,f:0},{id:82,k:'sofa',x:50,y:94,f:0},{id:83,k:'bathtub',x:30,y:96,f:0},{id:84,k:'cushion',x:70,y:97,f:0},{id:85,k:'wardrobe',x:66,y:88,f:0},{id:86,k:'beanbag',x:40,y:80,f:0}];R.nid=90;save();RM_TAB='room';go('room')},ids);
await p.waitForTimeout(800);
const st={};ids.forEach(i=>st[i]={high:0,floor:0,sleep:0,moves:0,say:[]});
for(let k=0;k<75;k++){await p.waitForTimeout(1000);const r=await p.evaluate(()=>[...document.querySelectorAll('#rmscene .rmc')].map(e=>[e.dataset.rmc,parseFloat(e.style.top),e._pose,e._spot||'',(e.querySelector('.jsbub')||{}).textContent||'']));
 r.forEach(([i,y,pose,spot,say])=>{const s=st[i];if(!s)return;if(y<70)s.high++;else s.floor++;if(pose==='sleep')s.sleep++;if(say&&!s.say.includes(say))s.say.push(say)})}
const N=await p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('#rmscene .rmc')].map(e=>[e.dataset.rmc,BRX[e.dataset.rmc].n])));
ids.forEach(i=>console.log(N[i],JSON.stringify(st[i])));
await p.evaluate(()=>{clearInterval(RM_T)});await p.click('#rmscene .rmc[data-rmc="3"]',{force:true});await p.waitForTimeout(3500);
await p.screenshot({path:'/tmp/br1.png'});console.log('chips',await p.evaluate(()=>[...document.querySelectorAll('#modal .brchips span')].map(s=>s.textContent).join(' ')));
console.log('err',err);await b.close()})();

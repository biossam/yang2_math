// 새 가구·가전, 옷장 숨기(문 열림), 가구 빼기·버리기·벽지 되돌리기
const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({...devices['iPhone 13']})).newPage();const err=[];p.on('pageerror',x=>err.push(x.message));await p.route(/fonts\.|wikimedia|jsdelivr|onrender/,r=>r.abort());
await p.goto('http://localhost:8765/app.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{document.getElementById('modal').classList.remove('on');S.sp='cat';S.dex={};[0,1,3].forEach(i=>S.dex[i]=1);const R=rmS();R.coins=99;R.hsView=false;
 R.items=[{id:50,k:'wardrobe',x:24,y:90,f:0},{id:51,k:'tv',x:70,y:88,f:0},{id:52,k:'aircon',x:70,y:22,f:0},{id:53,k:'fridge',x:90,y:92,f:0},{id:54,k:'beanbag',x:48,y:96,f:0},{id:55,k:'hammock',x:44,y:70,f:0}];R.nid=60;['wardrobe','tv','aircon','fridge','beanbag','hammock'].forEach(k=>R.own.push(k));save();RM_TAB='room';go('room')});
await p.waitForTimeout(900);await (await p.$('#rmscene')).screenshot({path:'/tmp/f0.png'});
// 방 숨바꼭질: 옷장 열림 확인 (고양이 3마리, 숨는 곳 여러 개라 여러 번 시도)
let opened=false;for(let k=0;k<6&&!opened;k++){await p.evaluate(()=>{RM_SEEK=null;rmRender()});await p.waitForTimeout(300);await p.click('[data-rmseek]');await p.waitForTimeout(2600);
 opened=await p.evaluate(()=>!!document.querySelector('#rmscene .rmi.wdopen'))}
console.log('wardrobe opened in seek',opened);await p.waitForTimeout(1800);await (await p.$('#rmscene')).screenshot({path:'/tmp/f1.png'});
// 상점: 가전 칸
await p.evaluate(()=>{RM_SEEK=null;RM_TAB='shop';rmRender()});await p.waitForTimeout(300);
console.log('shop 가전',await p.evaluate(()=>{const h=[...document.querySelectorAll('h4.rmh')].find(x=>x.textContent==='가전');return h?h.nextElementSibling.querySelectorAll('[data-rmbuy]').length:0}));
const hh=await p.$$('h4.rmh');await hh[hh.length-4].scrollIntoViewIfNeeded();await p.screenshot({path:'/tmp/f2.png'});
// 꾸미기: 하나 빼기 → 모두 빼기 → 버리기 → 벽지 되돌리기
await p.evaluate(()=>{RM_TAB='room';RM_EDIT=true;RM_SEL=51;rmS().cur=rmS().rooms[0].id;rmS().wall='night';save();rmRender()});await p.click('[data-rm="del"]');await p.waitForTimeout(200);
console.log('after del',await p.evaluate(()=>rmS().items.map(i=>i.k).join(',')));
await p.click('[data-rm="clear"]');await p.waitForTimeout(300);await p.click('#modal [data-mb="0"]');await p.waitForTimeout(300);
console.log('after clear',await p.evaluate(()=>rmS().items.length),'own still',await p.evaluate(()=>rmS().own.includes('wardrobe')));
await p.click('[data-rmtrash="tv"]');await p.waitForTimeout(300);await p.click('#modal [data-mb="0"]');await p.waitForTimeout(300);
console.log('tv trashed',await p.evaluate(()=>!rmS().own.includes('tv')));
await p.click('[data-rm="reset"]');await p.waitForTimeout(200);console.log('wall reset',await p.evaluate(()=>rmS().wall));
await p.screenshot({path:'/tmp/f3.png'});
// 하우스: 옷장 뒤 숨기 → 문 열림
await p.evaluate(()=>{RM_EDIT=false;const R=rmS();R.items=[{id:70,k:'wardrobe',x:30,y:90,f:0}];R.hsView=true;save();render()});await p.waitForTimeout(500);
await p.evaluate(()=>{clearInterval(HS.T);const el=document.querySelector('#hsscene .hsc');const c=HS.g.cells[0];const h=hsHides(c).find(q=>q.wd);hsGo(el,[h],()=>{el.classList.add('hshide');if(h.wd){wdOpen(h.wd,true);el._wd=h.wd;el.classList.add('hswd')}})});await p.waitForTimeout(2500);
console.log('house wardrobe open',await p.evaluate(()=>!!document.querySelector('#hsscene .hsi.wdopen')));
await (await p.$('#hsscene')).screenshot({path:'/tmp/f4.png'});
console.log('err',err);await b.close()})();

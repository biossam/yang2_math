const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));await p.route(/fonts\.|wikimedia|jsdelivr/,r=>r.abort());
await p.goto('http://localhost:8765/app.html');await p.evaluate(()=>{S.sp='cat';S.shOpen=today();rmS().hsView=false;save()});await p.waitForTimeout(1200);await p.click('[data-mb="x"]').catch(()=>{});
await p.evaluate(()=>{S.dex={};[0,1,3].forEach((i,n)=>S.dex[i]=today()-n);const R=rmS();R.name='민지';R.own.push('sofa');R.items.push({id:11,k:'sofa',x:30,y:82,f:0});R.nid=20;
  S.days=S.days||{};S.days[dayStr(today())]=Object.assign(S.days[dayStr(today())]||{},{probs:3});save();RM_TAB='shel';go('room')});await p.waitForTimeout(400);
await p.click('[data-shfoster="151"]');await p.waitForTimeout(300);await p.click('[data-mb="x"]');await p.waitForTimeout(300);
console.log('ev after foster',await p.evaluate(()=>JSON.stringify(S.room.shelter.ev)));await p.screenshot({path:'/tmp/sht/c0.png'});
// trust up so stage 2
await p.evaluate(()=>{const c=S.room.shelter.cur;let d=today(),n=0;while(n<2){d--;if(!shWk(d)){c.days[dayStr(d)]=1;n++}}c.hearts=10;save();RM_TAB='room';go('room')});await p.waitForTimeout(1200);
await p.screenshot({path:'/tmp/sht/c1.png'});
await p.evaluate(()=>{clearInterval(RM_T);document.querySelectorAll('#rmscene .rmc').forEach(e=>{e.style.transition='none';e.classList.remove('rmwalk')})});await p.waitForTimeout(200);await p.click('#rmscene .rmc[data-rmc="151"]',{force:true});await p.waitForTimeout(400);await p.screenshot({path:'/tmp/sht/c2.png'});
await p.click('[data-mb="0"]');await p.waitForTimeout(3600);await (await p.$('#rmscene')).screenshot({path:'/tmp/sht/c3.png'});await p.waitForTimeout(4000);
console.log('dbg',await p.evaluate(()=>{const c=document.querySelector('#rmscene .rmc[data-rmc="151"]');const r=c.getBoundingClientRect();const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return [c._hug,c.style.opacity,c.style.left,c.style.top,c.className,t&&t.className&&(t.className.baseVal??t.className),t&&t.closest('.rmc,.rmjs')&&t.closest('.rmc,.rmjs').className, document.getElementById('modal').className]}));console.log('hearts',await p.evaluate(()=>S.room.shelter.cur.hearts));
await p.evaluate(()=>{clearInterval(RM_T);document.querySelectorAll('#rmscene .rmc').forEach(e=>{e.style.transition='none';e.classList.remove('rmwalk')})});await p.waitForTimeout(200);await p.click('#rmscene .rmc[data-rmc="151"]',{force:true});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/sht/c4.png'});console.log('m2',await p.evaluate(()=>document.getElementById('modal').className+'|'+[...document.querySelectorAll('#modal button')].map(b=>(b.dataset.mb||'?')+':'+b.textContent).join(' / ')));await p.click('[data-mb="1"]');await p.waitForTimeout(500);
// walk jibsa via floor tap
const sc=await (await p.$('#rmscene')).boundingBox();await p.mouse.click(sc.x+sc.width*.8,sc.y+sc.height*.9);await p.waitForTimeout(3200);
console.log('pos js/cat',await p.evaluate(()=>{const j=document.querySelector('#rmscene .rmjs'),c=document.querySelector('#rmscene .rmc[data-rmc="151"]');return [j.style.left,j.style.top,c.style.left,c.style.top,c.className]}));
await (await p.$('#rmscene')).screenshot({path:'/tmp/sht/c4.png'});
// event trip
await p.click('[data-shtrip]');await p.waitForTimeout(500);await p.screenshot({path:'/tmp/sht/c5.png'});
let n=0;while(await p.$('[data-shtstep]')){await p.click('[data-shtstep]');await p.waitForTimeout(700);if(n===1||n===3)await p.screenshot({path:`c6_${n}.png`});await p.waitForTimeout(800);n++}
await p.screenshot({path:'/tmp/sht/c7.png'});console.log('steps',n,await p.evaluate(()=>JSON.stringify({ev:S.room.shelter.ev,h:S.room.shelter.cur.hearts,log:S.room.shelter.log})));
await p.click('[data-shtx]');await p.waitForTimeout(500);
for(const pl of ['salon','cafe']){await p.evaluate(pl=>shTripOpen(pl,151,false),pl);await p.waitForTimeout(400);let k=0;while(await p.$('[data-shtstep]')){await p.click('[data-shtstep]');await p.waitForTimeout(800);if(k===2)await p.screenshot({path:`c8_${pl}.png`});await p.waitForTimeout(700);k++}await p.screenshot({path:`c9_${pl}.png`});await p.click('[data-shtx]');await p.waitForTimeout(400)}
await (await p.$('#rmscene')).screenshot({path:'/tmp/sht/c10.png'});
await p.evaluate(()=>{RM_TAB='shel';render()});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/sht/c11.png',fullPage:true});
console.log(e);await b.close()})();

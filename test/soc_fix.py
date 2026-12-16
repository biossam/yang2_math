import asyncio,subprocess,time,sys
from playwright.async_api import async_playwright
# 사회 문제를 일부러 틀리고 → 틀린 문제 고치기 → 오답노트 다시 풀기까지 오류가 없는지
WRONG=r'''()=>{const st=RUN.steps[RUN.i];if(st.k!=='probs')return st.k;const p=st.list[st.j];
 if(p.t==='mc'){const i=p.order.findIndex(k=>k!==0);document.querySelector(`[data-pick="${i}"]`).click();return 'mc'}
 if(p.t==='ox'){document.querySelector(`[data-ox="${p.x?0:1}"]`)?.click()||[...document.querySelectorAll('[data-ox]')].find(b=>b.dataset.ox!==String(p.x))?.click();return 'ox'}
 const s=document.querySelector('[data-self]');if(s){[...document.querySelectorAll('[data-self]')].pop().click();return 'self'}return 'other:'+p.t}'''
async def run(pg,label):
    for i in range(40):
        k=await pg.evaluate("()=>RUN&&RUN.steps[RUN.i]?RUN.steps[RUN.i].k:null")
        if k=='done' or k is None:break
        if k=='learn':
            await pg.evaluate("()=>{const b=document.querySelector('[data-act=\"pnext\"],[data-act=\"next\"],.big');b&&b.click()}");await pg.wait_for_timeout(200);continue
        r=await pg.evaluate(WRONG);await pg.wait_for_timeout(150)
        if await pg.locator('[data-act="pnext"]').count():
            await pg.evaluate("()=>document.querySelector('[data-act=\"pnext\"]').click()");await pg.wait_for_timeout(150)
        await pg.evaluate("()=>{if(document.getElementById('modal').classList.contains('on'))closeModal()}")
    if await pg.evaluate("()=>RUN.steps[RUN.i].k")=='probs':print('  멈춤:',await pg.evaluate("()=>{const st=RUN.steps[RUN.i];const p=st.list[st.j];return [st.j,p.t,p.cid,!!st.ans,!!st.help,document.getElementById('modal').className,document.querySelector('#app,main,body').innerText.slice(0,300)]}"))
    print(label,'끝 단계:',await pg.evaluate("()=>RUN&&RUN.steps[RUN.i]&&RUN.steps[RUN.i].k"))
async def main():
    srv=subprocess.Popen(['python3','-m','http.server','8765','--bind','127.0.0.1'],cwd='/home/claude/nm',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(**p.devices['iPhone 13']);pg=await ctx.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://localhost:8765/app.html');await pg.wait_for_timeout(1200)
        await pg.click('[data-obg="6"]');await pg.click('[data-obs="cat"]');await pg.click('[data-obgo]');await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{if(document.getElementById('modal').classList.contains('on'))closeModal();S.range='s6a';save()}")
        for rnd in range(int(sys.argv[1]) if len(sys.argv)>1 else 5):
            await pg.evaluate("()=>startProbs(practiceList(shuffle(rangeIds()),12).filter(p=>p.t!=='self').slice(0,8),'사회 연습')");await pg.wait_for_timeout(300)
            await run(pg,'연습')
            n=await pg.evaluate("()=>RUN.reward?RUN.reward.wrong.length:-1");print('틀린 수',n,'오답노트',await pg.evaluate("()=>S.wrong.length"))
            if await pg.locator('[data-act="fixgo"]').count():
                await pg.click('[data-act="fixgo"]');await pg.wait_for_timeout(300)
                print(' 고치기 문제:',await pg.evaluate("()=>RUN.steps.filter(s=>s.k==='probs').map(s=>s.list.map(p=>p.cid+(p.gen?'g':'')+':'+p.t).join(' '))"))
                await run(pg,' 고치기')
            await pg.evaluate("()=>{go('record')}");await pg.wait_for_timeout(300)
            await pg.evaluate("()=>{const b=document.querySelector('[data-act=\"wrongrun\"]');b&&b.click()}");await pg.wait_for_timeout(300)
            print(' 오답노트 다시 풀기:',await pg.evaluate("()=>RUN&&RUN.mode"),await pg.evaluate("()=>RUN.steps[0].list?RUN.steps[0].list.length:0"))
            await pg.screenshot(path='test/shots/soc_wrong.png',full_page=True)
            await run(pg,' 오답노트')
        # 오늘의 3문제 (어제 오답 먼저)
        await pg.evaluate("()=>{S.wrong.forEach(w=>w.day-=1);save()}")
        await pg.evaluate("()=>{const b=document.querySelector('[data-lp=\"daily\"]');go('home')}");await pg.wait_for_timeout(300)
        print('daily',await pg.evaluate("()=>{try{const l=pickDaily0();return l.map(p=>p.cid+':'+p.t).join(' ')}catch(e){return 'ERR '+e.message}}"))
        print('errs',errs)
        await b.close()
    srv.terminate()
asyncio.run(main())

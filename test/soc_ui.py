import asyncio,subprocess,time
from playwright.async_api import async_playwright
async def main():
    srv=subprocess.Popen(['python3','-m','http.server','8765','--bind','127.0.0.1'],cwd='/home/claude/nm',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    time.sleep(1)
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(**p.devices['iPhone 13']);pg=await ctx.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://localhost:8765/app.html');await pg.wait_for_timeout(1200)
        await pg.click('[data-obg="6"]');await pg.click('[data-obs="cat"]');await pg.click('[data-obgo]');await pg.wait_for_timeout(600)
        await pg.evaluate("()=>{if(document.getElementById('modal').classList.contains('on'))closeModal();go('learn')}")
        await pg.wait_for_timeout(500)
        n=await pg.locator('[data-subj="soc"]').count();print('subj chips',n)
        await pg.locator('[data-subj="soc"]').first.click();await pg.wait_for_timeout(500)
        print(await pg.evaluate("()=>[S.range,rangeName(),rangeIds().length,rangeIds().every(id=>C[id].sj)]"))
        await pg.screenshot(path='test/shots/soc_learn.png',full_page=False)
        await pg.locator('[data-range="s6-2"]').first.click();await pg.wait_for_timeout(300)
        print(await pg.evaluate("()=>[S.range,rangeIds().join(',')]"))
        await pg.locator('[data-subj="math"]').first.click();await pg.wait_for_timeout(300)
        print('back',await pg.evaluate("()=>[S.range,rangeIds().length,rangeIds().some(id=>C[id].sj)]"))
        await pg.evaluate("()=>{go('home')}");await pg.wait_for_timeout(300);await pg.locator('[data-grade="5"]').first.click();await pg.wait_for_timeout(300)
        print('g5',await pg.evaluate("()=>[S.range,document.querySelectorAll('[data-subj]').length]"))
        await pg.locator('[data-grade="6"]').first.click();await pg.evaluate("()=>go('learn')");await pg.wait_for_timeout(300);await pg.locator('[data-subj="soc"]').first.click();await pg.wait_for_timeout(300)
        # 개념 화면
        await pg.locator('[data-concept="so102"]').first.click();await pg.wait_for_timeout(500)
        await pg.screenshot(path='test/shots/soc_concept.png',full_page=True)
        # 문제 풀기
        await pg.evaluate("()=>startProbs(practiceList(['so91','so121'],6),'사회 시험')");await pg.wait_for_timeout(500)
        await pg.screenshot(path='test/shots/soc_prob.png',full_page=True)
        for i in range(8):
            o=pg.locator('.opt').first
            if await o.count():
                await o.click();await pg.wait_for_timeout(200)
            nx=pg.locator('button:has-text("다음"),button:has-text("확인")').first
            if await nx.count():
                try: await nx.click(timeout=1500)
                except Exception: pass
            await pg.wait_for_timeout(250)
        await pg.screenshot(path='test/shots/soc_after.png',full_page=True)
        print('errs',errs)
        await b.close()
    srv.terminate()
asyncio.run(main())

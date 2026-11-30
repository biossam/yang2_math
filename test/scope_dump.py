import asyncio,subprocess,time,sys,json
from playwright.async_api import async_playwright
async def main():
    srv=subprocess.Popen(['python3','-m','http.server','8765','--bind','127.0.0.1'],cwd='/home/claude/nm',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        await pg.goto('http://localhost:8765/app.html');await pg.wait_for_timeout(1200)
        out=await pg.evaluate(r'''(n)=>{const o=[];for(const k in GEN){for(let i=0;i<n;i++){const p=GEN[k]();o.push({g:k,t:p.t,q:String(p.q),x:p.x,s:String(p.s||'')})}}
          const st=[];CONCEPTS.forEach(c=>{c.pr.forEach(p=>st.push({g:c.id+'_pr',t:p.t,q:String(p.q),x:p.x,s:String(p.s||'')}));c.fl.forEach(f=>st.push({g:c.id+'_fl',t:'fl',q:f[0],x:f[1],s:''}))});return {gen:o,st}}''',int(sys.argv[1]))
        json.dump(out,open('test/scope.json','w'),ensure_ascii=False);await b.close()
    srv.terminate()
asyncio.run(main())

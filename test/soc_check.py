import asyncio,subprocess,time,json
from playwright.async_api import async_playwright
async def main():
    srv=subprocess.Popen(['python3','-m','http.server','8765','--bind','127.0.0.1'],cwd='/home/claude/nm',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    time.sleep(1)
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://localhost:8765/app.html');await pg.wait_for_timeout(1500)
        r=await pg.evaluate(r'''()=>{const bad=[];const B=(k,m,p)=>bad.push(k+': '+m+' | '+JSON.stringify(p).slice(0,250));
          // 은행 겹침 검사
          const banks={SO_DEM,SO_EL,SO_POW,SO_CLIM};for(const [n,bk] of Object.entries(banks)){const seen={};for(const k in bk)for(const t of bk[k]){if(seen[t])bad.push(n+' dup '+t);seen[t]=k}}
          const cs={};for(const k in SO_CONT)for(const c of SO_CONT[k]){if(cs[c])bad.push('cont dup '+c);cs[c]=k}
          const quote=q=>(q.match(/"(.+)"/)||[])[1];
          const run=(k,f)=>{for(let i=0;i<600;i++){const p=GEN[k]();if(p.t==='mc'){if(new Set(p.x).size!==p.x.length)B(k,'dup opt',p);if(p.x.length<3)B(k,'few',p)}f(p)}};
          run('soOrd',p=>{const yr=t=>SO_EV.find(e=>e[1]===t)[0];const ys=p.x.map(yr);const want=/먼저/.test(p.q)?Math.min(...ys):Math.max(...ys);if(yr(p.x[0])!==want||new Set(ys).size!==4)B('soOrd','wrong',p)});
          const one=(k,bk)=>run(k,p=>{const t=quote(p.q);if(!t)return;if(!bk[p.x[0]]||!bk[p.x[0]].includes(t))B(k,'wrong',p);p.x.slice(1).forEach(o=>{if(bk[o]&&bk[o].includes(t))B(k,'2nd correct',p)})});
          one('soDem',SO_DEM);one('soEl',SO_EL);one('soPow',SO_POW);
          run('soClim',p=>{const t=quote(p.q);if(t){if(!SO_CLIM[p.x[0]].includes(t))B('soClim','wrong',p)}else{const k=p.q.split('에 대한')[0];p.x.forEach((o,i)=>{const own=Object.keys(SO_CLIM).find(c=>SO_CLIM[c].includes(o));if((own===k)!==(i===0))B('soClim','own',p)})}});
          run('soCont',p=>{if(/어느 대륙/.test(p.q)){const c=Object.keys(cs).find(c=>p.q.startsWith(c));if(cs[c]!==p.x[0])B('soCont','wrong',p)}else{const k=p.q.split(' 대륙')[0];p.x.forEach((o,i)=>{if((cs[o]===k)!==(i===0))B('soCont','own',p)})}});
          run('soOrg',p=>{const t=quote(p.q);if(SO_ORG[p.x[0]]!==t)B('soOrg','wrong',p);p.x.slice(1).forEach(o=>{if(SO_ORG[o]===t)B('soOrg','2nd',p)})});
          run('soHH',p=>{const t=quote(p.q);const e=SO_HH.find(h=>h[0]===t);const ask=p.q.includes('가계의')?'가계':'기업';if((e[1]===ask)!==p.x)B('soHH','wrong',p)});
          run('soTrade',p=>{const m=p.q.match(/가 나라는 (.+?)[을를] 많이 생산하지만 (.+?)[은는] 거의/);const A=m[1],Bb=m[2];const q=p.q.split('한다면, ')[1];const want={'가 나라가 나 나라에 수출할 물건은?':A,'가 나라가 나 나라에서 수입할 물건은?':Bb,'나 나라가 가 나라에 수출할 물건은?':Bb,'나 나라가 가 나라에서 수입할 물건은?':A}[q];if(p.x[0]!==want||p.x.filter(o=>o===A||o===Bb).length!==2)B('soTrade','wrong',p)});
          run('soCoord',p=>{const m=p.s.match(/(북위|남위).*(동경|서경)/);if(!p.x[0].startsWith(m[1])||!p.x[0].includes(m[2]))B('soCoord','wrong',p);if(!/cx/.test(p.fig))B('soCoord','fig',p)});
          run('soDens',p=>{const rows=[...p.fig.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m=>m[1]).slice(3);const R=[];for(let i=0;i<rows.length;i+=3)R.push({n:rows[i],d:+rows[i+1].replace(/,/g,'')/+rows[i+2].replace(/,/g,'')});
            if(/가장/.test(p.q)){const s=R.slice().sort((a,b)=>b.d-a.d);const w=/높은/.test(p.q)?s[0]:s[3];if(p.x[0]!==w.n+' 지역'||new Set(R.map(r=>r.d)).size<4)B('soDens','wrong',p)}else{const n=p.q.match(/표에서 (.) 지역/)[1];const r=R.find(r=>r.n===n);if(p.x[0]!==cm(r.d)+'명'||!Number.isInteger(r.d))B('soDens','val',p)}});
          // 플래시카드 정답 겹침
          const fl=CONCEPTS.filter(c=>c.sj).flatMap(c=>c.fl.map(f=>f[1]));const dup=fl.filter((a,i)=>fl.indexOf(a)!==i);
          const sm={};for(const k of ['soOrd','soCoord','soDens','soTrade','soClim','soCont'])sm[k]=[0,1].map(()=>{const p=GEN[k]();return [p.q.slice(0,140),p.x,p.s]});
          return {bad,dup,sm}}''')
        print('errs',errs);print('BAD',len(r['bad']));[print(x) for x in r['bad'][:20]];print('fl dup',r['dup'])
        for k,v in r['sm'].items():print(k,json.dumps(v,ensure_ascii=False)[:600])
        await b.close()
    srv.terminate()
asyncio.run(main())

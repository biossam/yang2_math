// ===== HOUSE: 양이하우스 — 우리 집 전체 보기 (여러 층 방 + 가운데 계단 + 다락방) =====
// 강아지는 높은 곳(캣타워·책장 위)과 다락방 사다리에 오르지 않고, 낮은 가구 뒤에만 숨어요
// 방들을 2개씩 한 층에 놓고, 가운데 계단으로 이어요. 고양이는 계단을 오르내리며 방을 옮겨 다니고 가구 뒤에 숨어요.
const HG={L:4,CW:38,SW:16,CH:28.5,SL:2.2,ROOF:27,GR:13};
const HS_HIDE=['box','plant','sofa','shelf','tower','bed','desk','bathtub','washer','basket'];
const HS_HIDE_D=['box','plant','sofa','bed','desk','basket'];
const hsDog=el=>{try{return rmIsDog(el)}catch(e){return false}};
const HS_ATTIC=[['box',31,0],['basket',69,1]]; // 다락방 상자·바구니 (숨는 곳)
let HS={T:null,seek:null,g:null};
function hsOn(){const R=rmS();if(R.hsView==null)R.hsView=true;return !!R.hsView&&RM_TAB==='room'&&!RM_NEW}
function hsGeo(){const R=rmS();const n=R.rooms.length;const N=Math.max(1,Math.ceil(n/2));const P=HG.CH+HG.SL;const T=HG.ROOF+N*P+HG.GR;
  const cells=[];for(let k=0;k<N*2;k++){const f=Math.floor(k/2),side=k%2;const x0=side?HG.L+HG.CW+HG.SW:HG.L;const y0=HG.ROOF+(N-1-f)*P+HG.SL;cells.push({k,f,side,x0,y0,w:HG.CW,h:HG.CH,r:R.rooms[k]||null})}
  return HS.g={N,P,T,cells,yb:f=>HG.ROOF+(N-1-f)*P+HG.SL+HG.CH}}
const hsPct=(g,y)=>(y/g.T*100);
// 계단: f층 바닥에서 f+1층 바닥으로. 짝수 층은 왼쪽→오른쪽으로 올라가요
function hsStairStart(g,f){return {x:f%2?HG.L+HG.CW+HG.SW-1.6:HG.L+HG.CW+1.6,y:g.yb(f)}}
function hsStairEnd(g,f){return {x:f%2?HG.L+HG.CW+1.6:HG.L+HG.CW+HG.SW-1.6,y:g.yb(f+1)}}
function hsItemGeo(c,it){const I=RM_ITEMS[it.k];if(!I)return null;const x=c.x0+it.x/100*c.w,y=c.y0+it.y/100*c.h,w=I.w/100*c.w;
  const z=I.z===-1?Math.round(c.y0*4)+2:I.p==='wall'?Math.round(c.y0*4)+1:Math.round(y*4);return {I,x,y,w,z}}
function hsSvg(g){const {N,T}=g;const W=100,R0=HG.ROOF,OL='#4A3B34';const top=HG.ROOF,bot=g.yb(0);
  let s=`<svg class="hssvg" viewBox="0 0 100 ${T}" preserveAspectRatio="none" aria-hidden="true">`;
  // 잔디와 길
  s+=`<rect x="-2" y="${bot+HG.SL}" width="104" height="${HG.GR+2}" fill="#A9DE8E"/><path d="M-2 ${bot+HG.SL} H102" stroke="${OL}" stroke-width=".5"/>`;
  s+=`<path d="M44 ${bot+HG.SL} L41 ${T} H59 L56 ${bot+HG.SL}Z" fill="#F3DDB8" stroke="${OL}" stroke-width=".35"/>`;
  [[8,3],[16,7],[84,4],[92,8],[24,9],[76,10]].forEach(([x,dy])=>{s+=`<g transform="translate(${x} ${bot+HG.SL+dy})"><circle r="1.1" fill="${['#FF9AB3','#FFD166','#B8A2F0'][x%3]}"/><circle r=".45" fill="#fff"/></g>`});
  // 지붕(다락방 단면)
  s+=`<path d="M1 ${R0} L50 2 L99 ${R0}Z" fill="#FFF0DE" stroke="${OL}" stroke-width=".7" stroke-linejoin="round"/>`;
  s+=`<path d="M-1.5 ${R0+.8} L50 .2 L101.5 ${R0+.8}" fill="none" stroke="#F39A86" stroke-width="3.2" stroke-linejoin="round"/><path d="M-1.5 ${R0+.8} L50 .2 L101.5 ${R0+.8}" fill="none" stroke="${OL}" stroke-width=".5" stroke-linejoin="round" transform="translate(0 1.7)"/>`;
  s+=`<path d="M20 ${R0-1} L50 7 L80 ${R0-1}" fill="none" stroke="#E9D2B8" stroke-width=".6" stroke-dasharray="1.4 1.4"/>`;
  s+=`<circle cx="50" cy="${R0*0.5}" r="4.6" fill="#BDE7FF" stroke="${OL}" stroke-width=".6"/><path d="M45.4 ${R0*0.5} H54.6 M50 ${R0*0.5-4.6} V${R0*0.5+4.6}" stroke="#fff" stroke-width=".8"/><path d="M51.6 ${R0*0.5-2.2} l.5 1 1.1.1 -.8.7 .3 1.1 -1.1-.6 -1 .6 .2-1.1 -.8-.7 1.1-.1Z" fill="#FFE07A"/>`;
  s+=`<rect x="72" y="3" width="7" height="${R0*0.42}" fill="#E7A27E" stroke="${OL}" stroke-width=".6"/><rect x="71" y="2" width="9" height="2.4" rx=".6" fill="#C98463" stroke="${OL}" stroke-width=".5"/>`;
  s+=`<path d="M50 .6 V-4" stroke="${OL}" stroke-width=".5"/>`;
  // 벽 틀과 층 바닥
  s+=`<rect x="${HG.L-1.4}" y="${top}" width="${W-2*HG.L+2.8}" height="${bot-top+HG.SL}" fill="none" stroke="${OL}" stroke-width=".7"/>`;
  for(let f=0;f<=N;f++){const y=f===N?top:g.yb(f);s+=`<rect x="${HG.L-1.4}" y="${y}" width="${W-2*HG.L+2.8}" height="${HG.SL}" fill="#D69A62" stroke="${OL}" stroke-width=".4"/>`}
  // 계단 칸 벽(연한 줄무늬)
  s+=`<rect x="${HG.L+HG.CW}" y="${top+HG.SL}" width="${HG.SW}" height="${bot-top-HG.SL}" fill="#FFE9D2"/>`;
  for(let f=0;f<N;f++){const y=g.yb(f)-HG.CH;s+=`<path d="M${HG.L+HG.CW} ${y} V${g.yb(f)} M${HG.L+HG.CW+HG.SW} ${y} V${g.yb(f)}" stroke="${OL}" stroke-width=".5"/>`}
  // 계단(지그재그)
  for(let f=0;f<N-1;f++){const a=hsStairStart(g,f),b=hsStairEnd(g,f);const n=7;let p=`M${a.x} ${a.y}`;for(let k=1;k<=n;k++){const x=a.x+(b.x-a.x)*k/n,y=a.y+(b.y-a.y)*k/n;const yp=a.y+(b.y-a.y)*(k-1)/n;p+=` V${y} H${x}`}
    s+=`<path d="${p} V${a.y}Z" fill="#E9B98B" stroke="${OL}" stroke-width=".45" stroke-linejoin="round"/>`;
    s+=`<path d="M${a.x} ${a.y-7} L${b.x} ${b.y-7}" stroke="#B9774A" stroke-width=".7" stroke-linecap="round"/>`}
  // 꼭대기 층에서 다락방으로 가는 사다리
  {const x=HG.L+HG.CW+HG.SW/2,y1=g.yb(N-1),y0=top;s+=`<path d="M${x-2.4} ${y1} V${y0-1} M${x+2.4} ${y1} V${y0-1}" stroke="#B9774A" stroke-width=".7"/>`;for(let y=y1-3;y>y0;y-=3.2)s+=`<path d="M${x-2.4} ${y} H${x+2.4}" stroke="#B9774A" stroke-width=".6"/>`;
    s+=`<rect x="${x-3.6}" y="${y0}" width="7.2" height="${HG.SL}" fill="#FFE9D2" stroke="${OL}" stroke-width=".3"/>`}
  // 1층 현관(계단 칸 아래)
  return s+'</svg>'}
function hsCellHTML(g,c){const R=rmS();const r=c.r;const st=`left:${c.x0}%;top:${hsPct(g,c.y0)}%;width:${c.w}%;height:${hsPct(g,c.h)}%`;
  if(!r)return R.rooms.length<RM_MAXROOM?`<button class="hscell hsadd" style="${st}" data-rmnew><b>＋</b><span>방 만들기</span></button>`:`<div class="hscell hsempty" style="${st}"></div>`;
  const all=rmAll();const n=all.filter(i=>rmHomeOf(i)===r.id).length;
  return `<div class="hscell" style="${st}" data-hsroom="${r.id}"><div class="hswall" style="background:${RM_WALL[r.wall].css}"></div><div class="hsfloor" style="background:${RM_FLOOR[r.floor].css}"></div></div><span class="hslab" style="left:${c.x0+1.2}%;top:${hsPct(g,c.y0+1.2)}%">${RM_RT[r.t].e} ${esc(r.name)}${n?` · ${n}`:''}</span>`}
// 다락방·마당: 방처럼 꾸민 가구를 집 그림의 지붕 밑과 잔디 위에 옮겨 그려요 (벽에 거는 물건은 빼요)
const hsYardTop=g=>g.yb(0)+HG.SL;
function hsSpecItems(t){const R=rmS();const r=rmSpec(R)[t];const g=HS.g||hsGeo();return r.items.map(it=>{const I=RM_ITEMS[it.k];if(!I||I.p==='wall')return null;const w=I.w*.38;
  if(t==='attic'){const x=24+it.x*.52,y=HG.ROOF-Math.max(0,96-it.y)*.12;return {k:it.k,I,x,y,w,f:it.f,z:Math.round(y*4)}}
  const y0=hsYardTop(g),x=4+it.x*.92,y=Math.min(g.T-.6,y0+2.5+Math.max(0,it.y-70)/30*(HG.GR-3.5));return {k:it.k,I,x,y,w,f:it.f,z:Math.round(y*4)}}).filter(Boolean)}
function hsAtticItems(){return hsSpecItems('attic')}
function hsYardPt(g){const y0=hsYardTop(g);let x=6+Math.random()*88;if(x>40&&x<60)x+=x<50?-20:20;return {x,y:y0+4+Math.random()*(HG.GR-5.5)}}
function hsAtticPt(){return {x:34+Math.random()*32,y:HG.ROOF,z:5}}
function hsYardHides(g){return hsSpecItems('yard').filter(q=>HS_HIDE.includes(q.k)).map(q=>({x:q.x+(Math.random()-.5)*q.w*.3,y:q.y-q.w*(q.k==='box'?.18:.12),z:q.z-1}))}
function hsItemsHTML(g){let s=hsSpecItems('attic').concat(hsSpecItems('yard').map(q=>Object.assign(q,{yd:1}))).map(q=>`<div class="hsi" data-hsroom="${q.yd?-2:-1}" style="left:${q.x}%;top:${hsPct(g,q.y)}%;width:${q.w}%;z-index:${q.z};transform:translate(-50%,-100%) scaleX(${q.f?-1:1})"><svg viewBox="0 0 60 60" width="100%">${q.I.s}</svg></div>`).join('');g.cells.forEach(c=>{if(!c.r)return;c.r.items.forEach(it=>{const q=hsItemGeo(c,it);if(!q)return;
  s+=`<div class="hsi" data-hsroom="${c.r.id}" data-hsit="${c.k}:${it.id}" style="left:${q.x}%;top:${hsPct(g,q.y)}%;width:${q.w}%;z-index:${q.z};transform:translate(-50%,-100%) scaleX(${it.f?-1:1})"><svg viewBox="0 0 60 60" width="100%">${q.I.s}</svg></div>`})});return s}
function hsZonesHTML(g){const R=rmS();const all=rmAll();const n=id=>all.filter(i=>rmHomeOf(i)===id).length;const y0=hsYardTop(g);
  return `<div class="hszone" data-hsroom="-1" style="left:16%;top:${hsPct(g,10)}%;width:68%;height:${hsPct(g,HG.ROOF-10)}%"></div>`+
   `<div class="hszone" data-hsroom="-2" style="left:0;top:${hsPct(g,y0)}%;width:100%;height:${hsPct(g,g.T-y0)}%"></div>`+
   `<span class="hslab hslabsp" data-hsroom="-1" style="left:69%;top:${hsPct(g,HG.ROOF-6.2)}%">🪜 다락방${n(-1)?` · ${n(-1)}`:''}</span>`+
   `<span class="hslab hslabsp" data-hsroom="-2" style="left:41.5%;top:${hsPct(g,y0+1)}%">🌳 마당${n(-2)?` · ${n(-2)}`:''}</span>`}
function hsSceneHTML(){const g=hsGeo();const R=rmS();const cats=rmAll().slice(0,30);
  const catH=cats.map((i,n)=>{const b=BRX[i];if(!b)return '';const h=rmHomeOf(i);let ci,x,y;
    if(h===-1){ci='attic';x=34+((i*37+n*23)%32);y=HG.ROOF}else if(h===-2){ci='yard';x=8+((i*37+n*23)%30)+(n%2?52:0);y=hsYardTop(g)+4+((i*13+n*7)%7)}
    else{ci=Math.max(0,R.rooms.findIndex(r=>r.id===h));const c=g.cells[ci];x=c.x0+c.w*(.15+((i*37+n*23)%70)/100);y=c.y0+c.h*(.88+((i*13+n*7)%9)/100)}
    return `<div class="hsc rmc" data-rmc="${i}" data-hscell="${ci}" style="left:${x}%;top:${hsPct(g,y)}%;z-index:${Math.round(y*4)+1}">${rmCat(b)}</div>`}).join('');
  return `<div class="hshouse" id="hsscene" style="aspect-ratio:100/${g.T.toFixed(2)}"><div class="hssky"></div><i class="hssmoke"></i><i class="hssmoke s2"></i>${g.cells.map(c=>hsCellHTML(g,c)).join('')}${hsSvg(g)}${hsZonesHTML(g)}${hsItemsHTML(g)}${catH}${!cats.length?'<div class="rmempty">아직 함께 사는 고양이가 없어요.<br>문제 세트를 풀고 숨은 고양이를 찾아 보세요!</div>':''}</div>`}
function hsToggleHTML(on){return `<div class="hstog"><button class="${on?'on':''}" data-hsv="1">🏠 우리 집 전체</button><button class="${on?'':'on'}" data-hsv="0">🚪 방 하나씩</button></div>`}
function hsBodyHTML(){const R=rmS();const n=rmAll().length;let ev='';try{ev=shEvHTML()}catch(e){}let lt='';try{lt=aoLetterHTML()}catch(e){}
  return `${hsToggleHTML(true)}${lt}${ev}${hsSceneHTML()}
  <div class="rmbar">${n?`<button class="rmbtn" data-hsseek>🔍 집 전체 숨바꼭질</button>`:''}${R.rooms.length<RM_MAXROOM?`<button class="rmbtn" data-rmnew>＋ 방 만들기</button>`:''}</div>
  <p class="rmhint">🐾 친구들이 가운데 계단을 오르내리며 방을 옮겨 다니고, 가구 뒤에 숨기도 해요.${S.sp==='dog'?'':' 고양이는 다락방까지 올라가요.'} 방이나 다락방, 마당을 누르면 들어가서 꾸미고, 안아 주고, 셀카를 찍을 수 있어요.</p>`}
// ---------- 움직임 ----------
function hsCellOf(el){return HS.g&&HS.g.cells[+el.dataset.hscell]}
function hsSpots(c,dog){if(!c||!c.r)return [];const o=[];const ar=4/3;c.r.items.forEach(it=>{const I=RM_ITEMS[it.k];if(!I)return;(RM_SPOTS[it.k]||[]).forEach(sp=>{const fx=it.f?(60-sp[0])/60:sp[0]/60;const cx=it.x+(fx-.5)*I.w,cy=it.y-(1-sp[1]/60)*I.w*ar;const q=hsItemGeo(c,it);
  if(dog&&(I.p==='wall'||sp[1]<30))return;o.push({x:c.x0+cx/100*c.w,y:c.y0+cy/100*c.h,z:q.z+sp[3],pose:sp[2]})})});return o}
function hsHides(c,dog){if(!c||!c.r)return [];const ar=4/3;return c.r.items.filter(it=>{const I=RM_ITEMS[it.k];return I&&I.p!=='wall'&&(dog?HS_HIDE_D:HS_HIDE).includes(it.k)}).map(it=>{const I=RM_ITEMS[it.k];const q=hsItemGeo(c,it);
  if(it.k==='wardrobe')return {x:q.x+(it.f?1:-1)*q.w*.24,y:c.y0+(it.y-I.w*ar*.21)/100*c.h,z:q.z-1,wd:`#hsscene .hsi[data-hsit="${c.k}:${it.id}"]`};
  const peek=it.k==='box'?.18:.12;return {x:q.x+(Math.random()-.5)*q.w*.35,y:c.y0+(it.y-I.w*ar*peek)/100*c.h,z:q.z-1}})}
function hsPlace(el,p,dur){const g=HS.g;el.style.transition=dur?`left ${dur}s linear, top ${dur}s linear`:'none';el.style.left=p.x+'%';el.style.top=hsPct(g,p.y)+'%';if(p.z!=null)el.style.zIndex=p.z}
function hsGo(el,pts,then){const g=HS.g;let k=0;el.classList.add('rmwalk');rmSetPose(el,'sit');clearTimeout(el._t);
  const step=()=>{if(!el.isConnected)return;if(k>=pts.length){el.classList.remove('rmwalk');then&&then();return}const p=pts[k++];const x0=parseFloat(el.style.left),y0=parseFloat(el.style.top)/100*g.T;
    const d=Math.hypot(p.x-x0,p.y-y0);const dur=Math.max(.35,d*.11);el.classList.toggle('rmflip',p.x<x0);hsPlace(el,{x:p.x,y:p.y,z:p.z!=null?p.z:Math.round(p.y*4)+1},dur);el._t=setTimeout(step,dur*1000+40)};step()}
function hsFloorPt(c){return {x:c.x0+c.w*(.1+Math.random()*.8),y:c.y0+c.h*(.86+Math.random()*.11)}}
function hsRoute(el,to){const g=HS.g;const fr=hsCellOf(el);const pts=[];const fa=fr?fr.f:0,fb=to.f;
  if(fa<fb){for(let f=fa;f<fb;f++){pts.push(hsStairStart(g,f));pts.push(hsStairEnd(g,f))}}
  else if(fa>fb){for(let f=fa-1;f>=fb;f--){pts.push(hsStairEnd(g,f));pts.push(hsStairStart(g,f))}}
  else if(fr&&fr.side!==to.side){pts.push({x:HG.L+HG.CW+HG.SW/2,y:g.yb(fa)-.6})}
  return pts}
function hsAttic(el){const g=HS.g;const top=g.cells.reduce((m,c)=>c.f>m.f?c:m,g.cells[0]);const pts=hsRoute(el,top);const x=HG.L+HG.CW+HG.SW/2;
  pts.push({x,y:g.yb(top.f)-.4});pts.push({x,y:HG.ROOF});const ax=34+Math.random()*32;pts.push({x:ax,y:HG.ROOF,z:5});
  hsGo(el,pts,()=>{el.dataset.hscell='attic';rmSetPose(el,Math.random()<.6?'sleep':'lie')})}
function hsShy(el){const i=+el.dataset.rmc;if(i<150)return false;let st=2;try{st=shStage(i)}catch(e){}if(st>=2)return false;const c=hsCellOf(el)||HS.g.cells[0];
  if(!el._shy){el._shy=1;const sp=el.dataset.hscell;const h=sp==='yard'?hsYardHides(HS.g):sp==='attic'?hsAtticItems().map(q=>({x:q.x,y:HG.ROOF-q.w*.15,z:q.z-1})):hsHides(c,hsDog(el));const p=h[0]||{x:c.x0+2.5,y:c.y0+c.h*.98,z:Math.round(c.y0*4)+3};if(st===1&&!h.length){p.x=c.x0+c.w*.08}hsPlace(el,p,0);rmSetPose(el,'sit');el.classList.add('shshy')}return true}
function hsStart(){clearInterval(HS.T);const sc=document.getElementById('hsscene');if(!sc)return;hsGeo();sc.querySelectorAll('.hsc').forEach(hsShy);
  HS.T=setInterval(()=>{const sc=document.getElementById('hsscene');if(!sc||VIEW!=='room'||!hsOn()){clearInterval(HS.T);return}if(HS.seek)return;const g=HS.g;
    sc.querySelectorAll('.hsc').forEach(el=>{if(hsShy(el)||el.classList.contains('rmwalk'))return;const T=brT(el.dataset.rmc);/* 품종 성격 */if(Math.random()<(el._pose==='sleep'?(T.sleep?.88:T.act===3?.55:.75):(T.act===3?.25:T.act===1?.65:.45)))return;el.classList.remove('hshide');if(el._wd){wdOpen(el._wd,false);el._wd=null;el.classList.remove('hswd')}
      const r=Math.random();const real=g.cells.filter(c=>c.r);const cur=hsCellOf(el);if(T.talk&&r<.06){brSay(el,T.talk);return}
      if(el.dataset.hscell==='yard'){const dog=hsDog(el);
        if(r<(T.yard?.93:.75)){const p=hsYardPt(g);if(T.sniff&&Math.random()<.4)setTimeout(()=>brSay(el,'킁킁 👃'),1600);hsGo(el,[p],()=>rmSetPose(el,Math.random()<.35?(dog?'lie':'stretch'):Math.random()<.5?'sleep':'sit'));return}
        const to=real[Math.floor(Math.random()*real.length)];const c0=g.cells.find(c=>c.f===0&&c.r)||real[0];const tmp={dataset:{hscell:String(c0.k)}};
        const pts=[{x:50,y:hsYardTop(g)+1.2},{x:50,y:g.yb(0)-.6},...hsRoute(tmp,to),hsFloorPt(to)];hsGo(el,pts,()=>{el.dataset.hscell=to.k;rmSetPose(el,'sit')});return}
      if(cur==null||el.dataset.hscell==='attic'){if(r<.5)return;const to=real[Math.floor(Math.random()*real.length)];const x=HG.L+HG.CW+HG.SW/2;const topF=Math.max(...real.map(c=>c.f));
        const pts=[{x:x,y:HG.ROOF},{x,y:g.yb(topF)-.4}];const tmp={dataset:{hscell:String(g.cells.findIndex(c=>c.f===topF))}};pts.push(...hsRoute(tmp,to));const p=hsFloorPt(to);pts.push(p);
        hsGo(el,pts,()=>{el.dataset.hscell=to.k;rmSetPose(el,'sit')});return}
      if(r<.16&&real.length>1){const others=real.filter(c=>c!==cur);const to=others[Math.floor(Math.random()*others.length)];const pts=hsRoute(el,to);pts.push(hsFloorPt(to));hsGo(el,pts,()=>{el.dataset.hscell=to.k;rmSetPose(el,'sit')});return}
      if(T.yard&&r>.86){const c0=g.cells.find(c=>c.f===0&&c.r)||cur;const pts=hsRoute(el,c0);pts.push({x:50,y:g.yb(0)-.6},{x:50,y:hsYardTop(g)+1.2},hsYardPt(g));hsGo(el,pts,()=>{el.dataset.hscell='yard';rmSetPose(el,'sit')});return}
      if(r<.21||(T.climb&&r<.3)){if(!hsDog(el)){hsAttic(el);return}}
      if(r<.27){const c0=g.cells.find(c=>c.f===0&&c.r)||cur;const pts=hsRoute(el,c0);pts.push({x:50,y:g.yb(0)-.6},{x:50,y:hsYardTop(g)+1.2},hsYardPt(g));hsGo(el,pts,()=>{el.dataset.hscell='yard';rmSetPose(el,'sit')});return}
      if(r<.45){const s=hsSpots(cur,hsDog(el));if(s.length){const p=s[Math.floor(Math.random()*s.length)];hsGo(el,[p],()=>rmSetPose(el,p.pose));return}}
      if(r<.58){const h=hsHides(cur,hsDog(el));if(h.length){const p=h[Math.floor(Math.random()*h.length)];hsGo(el,[p],()=>{el.classList.add('hshide');rmSetPose(el,'sit');if(p.wd){wdOpen(p.wd,true);el._wd=p.wd;el.classList.add('hswd')}});return}}
      if(r<(T.sleep?.8:T.act===3?.62:.68)){rmSetPose(el,'sleep');return}if(r<(T.sleep?.86:.75)){rmSetPose(el,'lie');return}
      if(T.sniff&&r<.85)setTimeout(()=>brSay(el,'킁킁 👃'),1600);
      hsGo(el,[hsFloorPt(cur)],()=>rmSetPose(el,Math.random()<.3?'stretch':'sit'))})},2600)}
// ---------- 집 전체 숨바꼭질 ----------
function hsSeek(){const sc=document.getElementById('hsscene');if(!sc)return;const cats=[...sc.querySelectorAll('.hsc')];if(!cats.length)return;const g=HS.g;
  let pool=[];g.cells.forEach(c=>pool.push(...hsHides(c)));let poolD=[];g.cells.forEach(c=>poolD.push(...hsHides(c,true)));hsYardHides(g).forEach(p=>{pool.push(p);poolD.push(Object.assign({},p))});hsAtticItems().forEach(q=>pool.push({x:q.x+(Math.random()-.5)*q.w*.3,y:HG.ROOF-q.w*(q.k==='box'?.18:.12),z:q.z-1,attic:1}));
  for(let f=0;f<g.N-1;f++){const a=hsStairStart(g,f),b=hsStairEnd(g,f);const st={x:a.x+(b.x-a.x)*.15,y:a.y,z:0};pool.push(st);poolD.push(st)}pool=pool.sort(()=>Math.random()-.5);poolD=poolD.sort(()=>Math.random()-.5);if(!poolD.length)poolD=pool.filter(p=>!p.attic);
  HS.seek={n:cats.length,f:0};sc.classList.add('rmseeking');const cover=document.createElement('div');cover.className='rmcover';cover.innerHTML='<b>🙈 눈 감아요!</b><span>하나, 둘, 셋…</span>';sc.appendChild(cover);
  cats.forEach(el=>{clearTimeout(el._t);el.classList.remove('rmwalk','hshide','shshy')});
  setTimeout(()=>{let nc=0,nd=0;cats.forEach((el)=>{const dog=hsDog(el);const P=dog?poolD:pool;const i=dog?nd++:nc++;const p=P[i%P.length];const q=i<P.length?p:{x:p.x+((i/P.length)|0)*3,y:p.y,z:p.z};hsPlace(el,q,0);rmSetPose(el,'sit');el.classList.add('rmhid');if(p.wd&&i<P.length){wdOpen(p.wd,true);el.classList.add('hswd')}if(p.attic)el.classList.add('hsatt')});
    cover.innerHTML=`<b>🔍 집 안에 숨은 친구 ${cats.length}마리를 찾아 보세요!</b><span>가구 뒤, 계단 밑, 다락방과 마당까지 살펴봐요</span>`;hsBadge();setTimeout(()=>cover.classList.add('rmfade'),1700);setTimeout(()=>cover.remove(),2400)},1500)}
function hsBadge(){const sc=document.getElementById('hsscene');if(!sc||!HS.seek)return;let b=sc.querySelector('.rmsbadge');if(!b){b=document.createElement('div');b.className='rmsbadge';sc.appendChild(b)}b.textContent=`🔍 ${HS.seek.f} / ${HS.seek.n}`}
function hsFound(el){if(!el.classList.contains('rmhid'))return;el.classList.remove('rmhid');HS.seek.f++;const h=document.createElement('i');h.className='rmheart';h.textContent='💗';el.appendChild(h);
  el.classList.add('rmfoundpop');setTimeout(()=>el.classList.add('gone'),700);
  if(HS.seek.f>=HS.seek.n){const R=rmS(),d=today();let msg=`🎉 ${HS.seek.n}마리를 모두 찾았어요!`;if(R.seekDay!==d){R.seekDay=d;if(rmEarn(1))msg+=' 오늘의 숨바꼭질 보너스 ⭐1'}
    HS.seek=null;toast(msg);setTimeout(()=>{if(VIEW==='room')render()},1800)}else hsBadge()}
// ---------- 이벤트 ----------
window.addEventListener('click',e=>{const sc=e.target.closest('#hsscene');if(!sc||!HS.seek)return;e.preventDefault();e.stopImmediatePropagation();
  const hit=[...sc.querySelectorAll('.hsc.rmhid')].find(c=>{const r=c.getBoundingClientRect();return e.clientX>=r.left-8&&e.clientX<=r.right+8&&e.clientY>=r.top-8&&e.clientY<=r.bottom+8});if(hit)hsFound(hit)},true);
window.addEventListener('click',e=>{const t=e.target.closest('[data-hsv],[data-hsseek],#hsscene .hscell[data-hsroom],#hsscene .hsi[data-hsroom],#hsscene .hszone[data-hsroom],#hsscene .hslabsp[data-hsroom],#hsscene .hsc.shshy');if(!t)return;
  if(t.dataset.hsv!=null){e.preventDefault();e.stopImmediatePropagation();const R=rmS();R.hsView=t.dataset.hsv==='1';save();RM_NEW=false;render();return}
  if(t.dataset.hsseek!=null){e.preventDefault();e.stopImmediatePropagation();hsSeek();return}
  if(t.classList.contains('hsc')){e.preventDefault();e.stopImmediatePropagation();const i=+t.dataset.rmc;const b=BRX[i];const H=(()=>{try{return shS()}catch(x){return {adopted:{}}}})();
    const bub=document.createElement('i');bub.className='jsbub shbub';bub.textContent=H.adopted[i]?'요즘 조금 서먹해…':'…(아직 무서워요)';t.appendChild(bub);setTimeout(()=>bub.remove(),2000);toast(`${rmJ(b.n,'은','는')} 아직 낯설어해요. 공부하면 마음이 열려요`);return}
  e.preventDefault();e.stopImmediatePropagation();const R=rmS();R.cur=+t.dataset.hsroom;R.hsView=false;save();render()},true);
// ---------- 기존 화면에 붙이기 ----------
const _hsRoomHTML0=roomHTML;
roomHTML=function(){let s=_hsRoomHTML0.apply(this,arguments);try{if(RM_TAB!=='room'||RM_NEW)return s;const i=s.indexOf('<div class="rmrooms">');if(i<0)return s;
  if(hsOn()){const j=s.lastIndexOf('</section>');s=s.slice(0,i)+hsBodyHTML()+s.slice(j);return s.replace(/<h2 class="mhtitle">([^<]*?)의 [^<]*<\/h2>/,'<h2 class="mhtitle">$1의 양이하우스</h2>')}
  let lt='';try{lt=aoLetterHTML()}catch(e){}return s.slice(0,i)+hsToggleHTML(false)+lt+s.slice(i)}catch(e){console.warn('house',e);return s}};
const _hsWander0=rmWander;
rmWander=function(){if(hsOn()&&document.getElementById('hsscene')){clearInterval(RM_T);hsStart();return}clearInterval(HS.T);return _hsWander0.apply(this,arguments)};

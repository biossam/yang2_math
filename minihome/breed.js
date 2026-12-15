// ===== BREED: 품종에 따른 행동 =====
// 품종마다 "~하는 편"인 성격을 몇 가지 정해 두고, 방·우리 집에서 움직이는 방식에 조금씩 반영해요.
// (같은 품종이어도 성격은 아이마다 달라요 — 정보 창에도 그렇게 적어요)
// act 1 느긋 / 2 보통 / 3 활발, climb 높은 곳, low 낮은 곳, sleep 잠꾸러기, people 사람 따라다님,
// water 물 좋아함, talk 수다쟁이(말), sniff 냄새 탐험, herd 친구 모으기, yard 바깥 좋아함, lap 무릎·소파 좋아함, indep 혼자도 잘 지냄
const BR_SET=(ids,o)=>ids.forEach(i=>{BR_T[i]=Object.assign(BR_T[i]||{},o)});
const BR_T={};
// 고양이
BR_SET([6,7,39,30,32,24,37,68,15,20,31,47,74,75,73,71,72,77,78,99,3,25,44,35,60,18,28,49,62],{act:3});
BR_SET([1,10,0,65,22,4,27,12,34,8,26,89,93,94,95,96,90,67,66,84],{act:1});
BR_SET([1,10,0,65,22,89,93,94,96,90,12,67],{sleep:1});
BR_SET([6,7,39,32,30,3,14,16,18,73,15,20,24,99,77,78,2,97,98],{climb:1});
BR_SET([1,10,22,89,93,94,96,29,82,85,84,12,67,0,65,90],{low:1});
BR_SET([4,27,8,3,13,35,15,5,2,17,21,25,23,40,95,97,98,92],{people:1});
BR_SET([28,7,39,2,77,78,97,98],{water:1});
BR_SET([3,25,44,37,68,35],{talk:['야옹! 야옹~ 놀아 줘!','냐아앙~ 내 말 들어 봐!']});
BR_SET([2,97,98],{talk:['찌르르~ 🎵']});
BR_SET([11,26,48],{indep:1});
// 강아지
BR_SET([124,131,122,135,128,108,109,107,119,110,134,100,101,103,104,125,126,145,129,130,123,146,144,113,116],{act:3});
BR_SET([133,141,121,115,120,137,136,138,139,140,143],{act:1,sleep:1});
BR_SET([119,141,118,142,100,101,148],{sniff:1});
BR_SET([124,134,135,110,125],{herd:1});
BR_SET([100,101,103,102,104,122,123,107,108,109,124,135,136,137,138,128,148,149],{yard:1});
BR_SET([112,115,111,117,143,114,113,116,144,121,120,132,146],{lap:1,people:1});
BR_SET([107,108,109],{water:1,people:1});
BR_SET([105,100,101,106,139],{indep:1});
BR_SET([122],{talk:['아우우~ 🎵']});BR_SET([119,141],{talk:['아우~ 킁킁!']});BR_SET([111,117],{talk:['왈왈!']});BR_SET([105],{talk:['…(새침)']});
function brT(i){i=+i;let t=BR_T[i];if(!t&&i>=150){try{const b=shBase(i);if(b&&b.sp==='d')t={act:2}}catch(e){}}return Object.assign({act:2},t||{})}
// 정보 창에 보여 줄 성격 칩
const BR_CHIP=[['act3','🏃 활발해요'],['act1','🌙 느긋해요'],['sleep','😴 잠꾸러기'],['climb','🧗 높은 곳 좋아요'],['low','🛋 낮은 곳 좋아요'],['people','🤝 사람 곁이 좋아요'],['lap','🧸 무릎·소파 좋아요'],['water','💧 물을 겁내지 않아요'],['talk','💬 수다쟁이'],['sniff','👃 냄새 탐험가'],['herd','🐑 친구 모으기'],['yard','🌳 바깥 놀이 좋아요'],['indep','🧊 혼자도 잘 지내요']];
function brChips(i){const t=brT(i);const on=BR_CHIP.filter(([k])=>k==='act3'?t.act===3:k==='act1'?t.act===1:t[k]);if(!on.length)return '';
  return `<div class="brchips">${on.map(([k,l])=>`<span>${l}</span>`).join('')}</div><small class="brnote">품종마다 흔히 알려진 성격이에요. 같은 품종이어도 아이마다 달라요.</small>`}
function brSay(el,t){try{jsSay(el,Array.isArray(t)?t[Math.floor(Math.random()*t.length)]:t)}catch(e){}}
// 방에서 움직이기 (room.js의 rmWander를 품종 성격을 따르도록 바꿔요)
rmWander=function(){clearInterval(RM_T);const used={};try{shPlaceAll()}catch(e){}
  RM_T=setInterval(()=>{if(VIEW!=='room'||RM_TAB!=='room'){clearInterval(RM_T);return}if(RM_SEEK||RM_EDIT)return;try{jsWalk()}catch(e){}
    const spots=rmAllSpots();const pets=[...document.querySelectorAll('#rmscene .rmc')];
    pets.forEach(el=>{if(typeof shCtl==='function'&&shCtl(el))return;if(el.classList.contains('rmwalk'))return;const T=brT(el.dataset.rmc);
      const rest=el._pose==='sleep'?(T.sleep?.9:T.act===3?.55:T.act===1?.85:.75):(T.act===3?.28:T.act===1?.68:.5);if(Math.random()<rest)return;
      if(el._spot){delete used[el._spot];el._spot=null}
      const r=Math.random();const dog=rmIsDog(el);const free=spots.filter(s=>!used[s.key]&&!(dog&&rmHighSpot(s)));
      const goSpot=s=>{const p=rmSpotPos(s.it,s.sp);used[s.key]=1;el._spot=s.key;rmMove(el,p.x,p.y,p.z,s.sp[2])};
      if(T.talk&&r<.08){brSay(el,T.talk);return}
      if(T.water&&r<.22){const b=free.find(s=>s.it.k==='bathtub');if(b){goSpot(b);setTimeout(()=>brSay(el,'💧 첨벙!'),1500);return}}
      if(T.people&&r<.3){const j=document.querySelector('#rmscene .rmjs');if(j){const jx=parseFloat(j.style.left),jy=parseFloat(j.style.top);if(!isNaN(jx)){const x=Math.max(5,Math.min(95,jx+(Math.random()<.5?-7:7))),y=Math.max(64,Math.min(96,jy));rmMove(el,x,y,Math.round(y)+1,'sit');return}}}
      if(T.lap&&r<.4){const s=free.find(s=>['sofa','bed','beanbag','cushion','rug'].includes(s.it.k));if(s){goSpot(s);return}}
      if(T.herd&&r<.3&&pets.length>1){const o=pets.filter(x=>x!==el)[Math.floor(Math.random()*(pets.length-1))];const ox=parseFloat(o.style.left),oy=parseFloat(o.style.top);if(!isNaN(ox)){const y=Math.max(64,Math.min(96,oy));rmMove(el,Math.max(5,Math.min(95,ox+(ox>50?-8:8))),y,Math.round(y)+1,'sit');setTimeout(()=>brSay(el,'다 모였니? 🐑'),1500);return}}
      if(T.sniff&&r<.3){const x=6+Math.random()*86,y=66+Math.random()*28;rmMove(el,x,y,Math.round(y)+1,'sit');setTimeout(()=>brSay(el,'킁킁 👃'),1500);return}
      if(T.act===3&&r>.93){const x=6+Math.random()*86,y=64+Math.random()*31;el.classList.add('brrun');rmMove(el,x,y,Math.round(y)+1,'sit');setTimeout(()=>el.classList.remove('brrun'),1200);return}
      const pSpot=T.act===3?.5:T.act===1?.32:.4;
      if(r<pSpot&&free.length){let L=free;if(T.climb&&Math.random()<.7){const h=free.filter(rmHighSpot);if(h.length)L=h}else if(T.low){const l=free.filter(s=>!rmHighSpot(s));if(l.length)L=l}goSpot(L[Math.floor(Math.random()*L.length)]);return}
      const pSleep=T.sleep?.3:T.act===3?.08:.15;
      if(r<pSpot+pSleep){rmSetPose(el,'sleep')}else if(r<pSpot+pSleep+.1){rmSetPose(el,'stretch');setTimeout(()=>rmSetPose(el,'sit'),1800)}else if(r<pSpot+pSleep+.17){rmSetPose(el,'lie')}
      else{const x=6+Math.random()*86,y=64+Math.random()*31;rmMove(el,x,y,Math.round(y)+1,'sit')}})},3000)};
// ===== 품종에 따른 몸 모양 (방·우리 집·셀카·친구랑 놀기에서 같은 그림을 써요) =====
// 얼굴(bFace)은 이미 품종마다 다르고, 여기서는 몸·다리·꼬리·무늬·크기를 품종에 맞춰요
const BR_BODY={short:new Set([29,82,84,85]),tuft:new Set([2,97,98,14,16]),notail:new Set([17,46]),big:new Set([2,97,98,14,16,4,95,27,39,73,74]),small:new Set([31])};
rmCat=function(b){if(!b)return '';if(b.sp==='d'||!b.b)return rmCatBase(b);const i=b.i,f=b.f||'',has=k=>f.includes(k),O=RM_OL;
  const short=BR_BODY.short.has(i),long=has('L'),bald=has('H'),curly=has('C');
  const cy=short?42.6:40,ry=short?7.4:9,rx=long?13:12;const legY=short?1.3:3;
  // 꼬리
  const tailCol=(b.p==='p'||b.p==='v')?b.d:b.b;let tail='';
  if(BR_BODY.notail.has(i))tail=`<circle cx="31.4" cy="${cy-1}" r="2.2" fill="${b.b}" stroke="${O}" stroke-width="1.2"/>`;
  else if(has('S'))tail=`<path d="M30.5 ${cy+1}c3 0 4.6-2 4-4.4" stroke="${O}" stroke-width="5.6" fill="none" stroke-linecap="round"/><path d="M30.5 ${cy+1}c3 0 4.6-2 4-4.4" stroke="${tailCol}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
  else{const tw=long?6.4:bald?3.6:5.4;const d=`M30 ${cy+2}c9 0 10-10 5-13`;tail=`<path d="${d}" stroke="${O}" stroke-width="${tw}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${tailCol}" stroke-width="${tw-2}" fill="none" stroke-linecap="round"/>`+
    (b.p==='t'?`<path d="M37.6 ${cy-4.6}l2.4-.6M36.4 ${cy-8.6}l2.4.4" stroke="${b.d}" stroke-width="1.6" stroke-linecap="round"/>`:'')+(long?`<path d="M33.6 ${cy-10.6}l1.4-2.2 1 2 1.6-1.6" stroke="${O}" stroke-width="1" fill="none" stroke-linejoin="round"/>`:'')}
  // 몸통 (장모는 털이 삐죽, 곱슬은 물결)
  let body;
  if(long){const pts=[];for(let k=0;k<=16;k++){const a=Math.PI*(1+k/16);const rr=k%2?1:1.13;pts.push(`${(20+Math.cos(a)*rx*rr).toFixed(1)} ${(cy+Math.sin(a)*ry*rr).toFixed(1)}`)}
    body=`<path d="M${pts.join(' L')} A${rx} ${ry*.9} 0 0 1 ${20-rx} ${cy}Z" fill="${b.b}" stroke="${O}" stroke-width="1.5" stroke-linejoin="round"/>`}
  else body=`<ellipse cx="20" cy="${cy}" rx="${rx}" ry="${ry}" fill="${b.b}" stroke="${O}" stroke-width="1.6"/>`;
  if(curly)body+=`<path d="M12 ${cy-3}q1.6-1.8 3.2 0t3.2 0t3.2 0t3.2 0M11 ${cy+1}q1.6-1.8 3.2 0t3.2 0t3.2 0t3.2 0t3.2 0" stroke="${b.d}" stroke-width="1" fill="none" opacity=".8"/>`;
  if(bald)body+=`<path d="M14 ${cy-4}q6 2 12 0M13 ${cy-1}q7 2 14 0" stroke="${O}" stroke-width=".8" fill="none" opacity=".4"/>`;
  // 몸 무늬
  let pat='';const P=b.p;
  if(P==='t')pat=`<path d="M15 ${cy-ry+1.6}q-1 3 0 5M20 ${cy-ry+1}q-1 3 0 5.4M25 ${cy-ry+1.6}q-1 3 0 5" stroke="${b.d}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  if(P==='d')pat=`<g fill="${b.d}"><circle cx="14" cy="${cy-2}" r="1.5"/><circle cx="20.5" cy="${cy-4}" r="1.6"/><circle cx="26" cy="${cy-1.4}" r="1.4"/><circle cx="17" cy="${cy+2.6}" r="1.3"/><circle cx="24" cy="${cy+3}" r="1.2"/></g>`;
  if(P==='w')pat=`<path d="M22 ${cy-ry+1}c5-.4 8.6 2.6 8.4 6-3.6.6-7.4-1.8-8.4-6z" fill="${b.d}"/><ellipse cx="13.6" cy="${cy+2}" rx="2.6" ry="1.8" fill="${b.d}"/>`;
  if(P==='k')pat=`<path d="M10 ${cy-1}c1-4 5-6 8-5.6-.4 3.6-4 6-8 5.6z" fill="${b.d}"/><path d="M23 ${cy-ry+1.4}c4 0 7.4 2.6 7.4 6-3.6.4-6.4-2.4-7.4-6z" fill="#E9944E"/>`;
  if(P==='z')pat=`<path d="M11 ${cy}c1-4 4-5.6 7-5-.6 3.4-3.6 5.4-7 5z" fill="${b.d}"/><path d="M24 ${cy+3}c2-3 5-3.4 6-1-1.4 2.2-4 2.6-6 1z" fill="${b.d}"/>`;
  if(P==='m'||P==='b'||P==='v'&&false)pat=`<path d="M15.4 ${cy-ry+1.6}c1.6 3 1.4 8.4 4.6 9.4 3.2-1 3-6.4 4.6-9.4" fill="#fff"/>`;
  if(P==='x')pat=`<path d="M13 ${cy-3}q7-3 14 0" stroke="${b.d}" stroke-width="1.2" fill="none" opacity=".6"/>`;
  // 다리 (포인트는 진한 발, W·턱시도는 흰 발)
  const pawC=has('W')||P==='m'?'#fff':P==='p'?b.d:b.b;
  const legs=`<path d="M13 ${cy+ry-1}v${legY}M27 ${cy+ry-1}v${legY}" stroke="${O}" stroke-width="3.2" stroke-linecap="round"/><path d="M13 ${cy+ry-.6}v${legY-.4}M27 ${cy+ry-.6}v${legY-.4}" stroke="${pawC}" stroke-width="1.6" stroke-linecap="round"/>`;
  // 귀 끝 털(메인쿤·노르웨이 숲·시베리안)
  const tuft=BR_BODY.tuft.has(i)?`<path d="M10.2 3.4l-1-3 1.8 2.2M29.8 3.4l1-3-1.8 2.2" stroke="${O}" stroke-width="1" fill="none" stroke-linecap="round"/>`:'';
  const sc=BR_BODY.big.has(i)?1.12:BR_BODY.small.has(i)?.9:1;
  return `<svg viewBox="-2 -2 44 54"${sc!==1?` style="transform:scale(${sc});transform-origin:50% 100%"`:''}>${tail}${body}${pat}${legs}<g transform="translate(1,${short?.8:-1}) scale(.95)">${bFace(b)}${tuft}</g></svg>`};
// 누워 있거나 자는 몸에도 품종 무늬를 얹어요
function brMarks(b,cx,cy,rx){const P=b.p,d=b.d;
  if(P==='t')return `<path d="M${cx-rx*.5} ${cy-4.6}q-1 2.6 0 4.4M${cx} ${cy-5.2}q-1 2.8 0 4.8M${cx+rx*.5} ${cy-4.6}q-1 2.6 0 4.4" stroke="${d}" stroke-width="1.7" fill="none" stroke-linecap="round"/>`;
  if(P==='d')return `<g fill="${d}"><circle cx="${cx-rx*.55}" cy="${cy-1}" r="1.4"/><circle cx="${cx}" cy="${cy-3}" r="1.5"/><circle cx="${cx+rx*.5}" cy="${cy-.6}" r="1.3"/><circle cx="${cx-rx*.15}" cy="${cy+2}" r="1.2"/></g>`;
  if(P==='w'||P==='z')return `<path d="M${cx} ${cy-5.6}c4 0 6.6 2 6.4 4.6-3 .4-5.6-1.6-6.4-4.6z" fill="${d}"/>`;
  if(P==='k')return `<path d="M${cx-rx*.6} ${cy}c1-3.6 4-5 6.6-4.6-.4 3-3.4 5-6.6 4.6z" fill="${d}"/><path d="M${cx+1} ${cy-5.6}c3.6 0 6.4 2 6.4 4.8-3.2.4-5.6-1.8-6.4-4.8z" fill="#E9944E"/>`;
  if(P==='m')return `<path d="M${cx-rx*.85} ${cy+1}q4 3 8 1" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  return ''}


// ===== CARE: 보호소 친구 안아주기 · 따라다니기 · 돌봄 이벤트 · 병원/미용실/고양이 카페(고양이)/산책길(강아지) 나들이 =====
JS_POSE.hug={L:[24,58],R:[36,58],face:'happy',noHold:1};
const SH_PLACE={
  vet:{e:'🏥',n:'튼튼 동물병원',v:'병원에'},
  salon:{e:'✂️',n:'보송보송 미용실',v:'미용실에'},
  cafe:{e:'☕',n:'고양이 카페 냥이네',v:'고양이 카페에',sp:'c'},
  walk:{e:'🌳',n:'초록 공원 산책길',v:'산책하러',sp:'d'}};
const shPlaces=i=>Object.keys(SH_PLACE).filter(p=>!SH_PLACE[p].sp||SH_PLACE[p].sp===(shIsDog(i)?'d':'c'));
const SH_EV={
  checkup:{p:'vet',e:'🩺',t:'보호소에서 왔으니 건강검진부터 받아요'},
  vaccine:{p:'vet',e:'💉',t:'오늘은 예방접종 날이에요'},
  sneeze:{p:'vet',e:'🤧',t:'재채기를 자꾸 해요. 병원에 가 볼까요?'},
  chip:{p:'vet',e:'🏷️',t:'잃어버리지 않게 동물등록을 하러 가요'},
  tangle:{p:'salon',e:'🧶',t:'털이 엉켜서 불편해해요'},
  nail:{p:'salon',e:'🐾',t:'발톱이 길어서 바닥에서 딸깍딸깍 소리가 나요'},
  hairball:{p:'salon',e:'💦',t:'털 뭉치를 토했어요. 빗질을 해 줘야겠어요',sp:'c'},
  muddy:{p:'salon',e:'🟤',t:'산책하다 흙탕물에 뛰어들어 온몸이 지저분해요',sp:'d'},
  bored:{p:'cafe',e:'🪟',t:'창밖만 바라보며 심심해해요',sp:'c'},
  energy:{p:'walk',e:'🎾',t:'기운이 넘쳐서 집 안을 뱅글뱅글 돌아요',sp:'d'}};
// 나들이 단계: [버튼, 말풍선, 효과, 알아 두기]
const SH_STEP={
  carrier:['🧺 이동장에서 꺼내기','짠! 진료대에 올라왔어요','out','병원에 갈 때는 이동장에 넣어 가야 안전해요.'],
  weigh:['⚖️ 몸무게 재기','','weigh','몸무게가 갑자기 늘거나 줄면 아프다는 신호일 수 있어요.'],
  steth:['🩺 청진기로 진찰','콩닥콩닥… 건강한 소리예요','steth','수의사 선생님은 청진기로 심장 소리와 숨소리를 들어요.'],
  look:['👀 눈·귀·이빨 보기','눈도 맑고 귀도 깨끗해요','look','눈, 귀, 이빨도 꼼꼼히 살펴봐요. 입 냄새가 심하면 이빨이 아플 수 있어요.'],
  shot:['💉 예방주사 맞기','따끔! 잘 참았어요','shot','예방접종은 무서운 전염병을 막아 줘요. 아기 고양이는 몇 번에 나눠 맞아요.'],
  med:['💊 약 받아 오기','하루 두 번, 밥 먹고 먹여요','med','사람 약은 고양이에게 위험할 수 있어요. 꼭 수의사 선생님이 주신 약만 먹여요.'],
  chip:['🏷️ 동물등록 하기','등록 번호가 생겼어요','shot','고양이도 동물등록을 할 수 있어요. 잃어버렸을 때 집을 찾는 데 도움이 돼요.'],
  treat:['🍗 칭찬 간식 주기','냠냠! 오늘 정말 용감했어요','treat','무서운 일을 잘 참으면 칭찬과 간식으로 마음을 달래 줘요.'],
  brush:['🪮 빗질하기','슥슥, 기분 좋아서 눈을 감아요','brush','빗질을 자주 해 주면 털 뭉치(헤어볼)를 덜 토해요. 그래도 자주 토하면 병원에 가요.'],
  untangle:['✂️ 엉킨 털 다듬기','살살… 하나도 안 아파요','trim','엉킨 털은 억지로 당기지 말고 살살 풀거나 조심해서 다듬어요.'],
  nail:['✂️ 발톱 끝만 깎기','딸깍! 이제 조용히 걸어요','trim','발톱 안쪽 분홍색 부분에는 혈관이 있어요. 하얀 끝만 살짝 잘라요.'],
  bath:['🛁 거품 목욕','보글보글~ 조금 놀랐지만 잘 참아요','bath','고양이는 혀로 스스로 털을 골라요. 목욕은 아주 가끔만 해도 돼요.'],
  dry:['🌬️ 드라이로 말리기','따뜻한 바람으로 보송보송','dry','젖은 털은 몸을 차갑게 해서 다 마를 때까지 잘 말려 줘요.'],
  bow:['🎀 리본 달기','오늘 하루 리본을 달고 지내요','bow',''],
  hello:['👃 친구들과 인사','코를 맞대고 킁킁 냄새로 인사해요','hello','고양이끼리는 코를 맞대고 냄새를 맡으며 인사해요.'],
  play:['🪶 낚싯대 놀이','폴짝! 사냥 놀이에 신났어요','play','낚싯대 장난감으로 사냥 놀이를 하면 스트레스가 풀려요.'],
  snack:['🍰 간식 시간','나는 고양이 간식, 집사는 딸기 우유','treat','초콜릿, 양파, 마늘 같은 사람 음식은 고양이에게 위험해요.'],
  photo:['📸 기념사진','찰칵! 오늘의 추억','photo',''],
  leash:['🦮 목줄 매기','꼬리를 붕붕! 산책 간다고 신났어요','leash','산책할 때는 목줄을 하고, 이름과 연락처가 적힌 인식표를 달아요.'],
  sniff:['👃 냄새 맡기','킁킁, 풀숲에서 친구들 냄새가 나요','sniff','강아지는 냄새를 맡으며 세상을 알아가요. 천천히 기다려 줘요.'],
  poop:['🛍️ 배변 봉투로 치우기','깨끗하게 치웠어요','poop','강아지 똥은 꼭 봉투에 담아 가져가요. 모두가 함께 쓰는 길이니까요.'],
  ball:['🎾 공 던지기','휙! 신나게 물어 왔어요','play','충분히 뛰어놀면 스트레스가 풀리고 집에서도 편안히 쉬어요.'],
  water:['💧 물 마시기','꿀꺽꿀꺽, 시원해요','water','산책할 때는 물을 챙겨요. 더운 날에는 뜨거운 바닥에 발바닥이 데지 않게 조심해요.']};
// 강아지일 때 바꿔 쓰는 단계 (사실 확인한 문구)
const SH_STEP_D={
  carrier:['🧺 이동장에서 꺼내기','짠! 진료대에 올라왔어요','out','병원에 갈 때는 이동장에 넣거나 목줄을 꼭 매요.'],
  shot:['💉 예방주사 맞기','따끔! 잘 참았어요','shot','예방접종은 무서운 전염병을 막아 줘요. 아기 강아지는 몇 번에 나눠 맞아요.'],
  med:['💊 약 받아 오기','하루 두 번, 밥 먹고 먹여요','med','사람 약은 강아지에게 위험할 수 있어요. 꼭 수의사 선생님이 주신 약만 먹여요.'],
  chip:['🏷️ 동물등록 하기','등록 번호가 생겼어요','shot','집에서 기르는 2개월 이상 된 강아지는 동물등록을 꼭 해야 해요. 잃어버렸을 때 집을 찾는 데 도움이 돼요.'],
  brush:['🪮 빗질하기','슥슥, 기분 좋아서 눈을 감아요','brush','빗질을 자주 해 주면 빠진 털과 엉킨 털이 줄어요.'],
  bath:['🛁 거품 목욕','보글보글~ 조금 놀랐지만 잘 참아요','bath','강아지 전용 샴푸로 씻겨요. 너무 자주 씻기면 피부가 건조해질 수 있어요.'],
  snack:['🍖 간식 시간','냠냠! 꼬리가 멈추지 않아요','treat','초콜릿, 포도, 양파는 강아지에게 위험해요.']};
const shStep=(k,i)=>shIsDog(i)&&SH_STEP_D[k]||SH_STEP[k];
const SH_PLAN={vet:{base:['carrier','weigh','steth'],checkup:['look'],vaccine:['shot'],sneeze:['med'],chip:['chip'],end:['treat']},
  salon:{base:['brush'],tangle:['untangle'],nail:['nail'],hairball:[],free:['bath'],end:['dry','bow']},
  cafe:{base:['hello','play','snack'],bored:[],end:['photo']},
  walk:{base:['leash','sniff','poop'],energy:['ball'],free:['ball'],end:['water','photo']}};
let SH_TRIP=null;
function shH(){const H=shS();H.log=H.log||[];H.out=H.out||{};H.bow=H.bow||{};H.hug=H.hug||{};H.chip=H.chip||{};return H}
function shStudied(){const d=S.days&&S.days[dayStr(today())];return !!(d&&d.probs>0)}
function shLog(t){const H=shH();H.log.unshift({d:new Date().toLocaleDateString('ko-KR',{month:'numeric',day:'numeric'}),t});H.log=H.log.slice(0,12)}
// 공부한 날 하루 한 번: 미니홈피에 오면 돌봄 이벤트가 생겨요
function shEvRoll(){const H=shH();const ds=dayStr(today());if(!H.ev&&H.cur&&!H.cur.chk){H.cur.chk=1;H.ev={k:'checkup',i:H.cur.i,d:ds};save();return}if(H.ev||H.evDay===ds||!shStudied())return;
  const ids=shIds().filter(i=>H.cur&&H.cur.i===i||shStage(i)>=2);if(!ids.length)return;H.evDay=ds;if(Math.random()<.25){save();return}
  const i=H.cur&&ids.includes(H.cur.i)&&Math.random()<.7?H.cur.i:ids[Math.floor(Math.random()*ids.length)];
  const ks=Object.keys(SH_EV).filter(k=>k!=='checkup'&&k!==H.lastEv&&!(k==='chip'&&H.chip[i])&&(!SH_EV[k].sp||SH_EV[k].sp===(shIsDog(i)?'d':'c')));const k=ks[Math.floor(Math.random()*ks.length)];
  H.ev={k,i,d:ds};H.lastEv=k;save()}
function shEvHTML(){const H=shH();const v=H.ev;if(!v)return'';const b=BRX[v.i];if(!b||!shIds().includes(v.i)){H.ev=null;return''}const E=SH_EV[v.k],P=SH_PLACE[E.p];
  return `<div class="shev"><span class="shevi">${E.e}</span><span><b>${esc(b.n)}</b> ${E.t}</span><button class="cambig" data-shtrip="${E.p}:${v.i}:ev">${P.e} ${P.v} 데려가기</button></div>`}
// 마음 💗 주기 (임시보호 중이면 마음, 가족이면 친밀도)
function shGive(i,n,why){const H=shH();const R=rmS();if(H.cur&&H.cur.i===i){H.cur.hearts=(H.cur.hearts||0)+n;return `💗 마음 +${n}`}R.love=R.love||{};R.love[i]=(R.love[i]||0)+n;return `💗 친밀도 +${n}`}
// ---------- 안아주기 ----------
function shHugSvg(b){const sl=JS_TC[jsClean(rmLook()).tc],sk=JS_SKIN[jsClean(rmLook()).skin],OL=RM_OL;const st=`stroke="${OL}" stroke-width="1.6"`;
  const arm=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1}Q${(x1+x2)/2+(x1<30?-4:4)} ${y2-2} ${x2} ${y2}" stroke="${OL}" stroke-width="6.4" fill="none" stroke-linecap="round"/><path d="M${x1} ${y1}Q${(x1+x2)/2+(x1<30?-4:4)} ${y2-2} ${x2} ${y2}" stroke="${sl}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="2.8" fill="${sk}" ${st}/>`;
  const cat=rmCat(b).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
  return `<g transform="translate(15.5 39) scale(.66)">${cat}</g>${arm(20,50,33,64)}${arm(40,50,27,63)}`}
function shHug(cat){const sc=document.getElementById('rmscene');const js=sc&&sc.querySelector('.rmjs');const i=+cat.dataset.rmc;const b=BRX[i];if(!js){toast('집사가 있어야 안아 줄 수 있어요');return}
  const H=shH();const cx=parseFloat(cat.style.left),cy=Math.max(70,parseFloat(cat.style.top));const side=cx>50?-6:6;
  js._manual=Date.now()+12000;cat._hug=1;
  jsGo(js,Math.min(92,Math.max(8,cx+side)),Math.min(96,cy+1),()=>{cat.style.transition='opacity .25s';cat.style.opacity='0';
    jsPose(js,'hug',3600,'');const sv=js.querySelector('svg');if(sv)sv.insertAdjacentHTML('beforeend',shHugSvg(b));js.classList.add('shhugging');
    jsSay(js,pick(['따뜻하다~ 💗','사랑해 '+b.n+'!','꼬옥~',shIsDog(i)?'꼬리가 붕붕~ 🐾':'골골골… 🎵']));
    [0,500,1000,1600].forEach(t=>setTimeout(()=>{const h=document.createElement('i');h.className='jshrt';h.textContent=pick(['💗','💕','🧡']);h.style.left=(30+Math.random()*40)+'%';js.appendChild(h);setTimeout(()=>h.remove(),1700)},t));
    const ds=dayStr(today());let msg='';if(H.hug[i]!==ds&&shStudied()){H.hug[i]=ds;msg=' · '+shGive(i,1);save()}
    setTimeout(()=>toast(`🤗 ${rmJ(b.n,'을','를')} 꼬옥 안아 줬어요${msg}${!shStudied()&&H.hug[i]!==ds?' · 오늘 공부하면 💗도 받아요':''}`),600);
    setTimeout(()=>{js.classList.remove('shhugging');const jx=parseFloat(js.style.left),jy=parseFloat(js.style.top);cat.style.transition='none';cat.style.left=(jx-side)+'%';cat.style.top=jy+'%';cat.style.zIndex=Math.round(jy)+2;void cat.offsetWidth;cat.style.transition='';cat.style.opacity='';rmSetPose(cat,'sit');cat._hug=0},3600)},1)}
// ---------- 따라다니기 ----------
function shFolEl(){const H=shH();return H.follow?document.querySelector(`#rmscene .rmc[data-rmc="${H.follow}"]`):null}
function shFollowTo(x,y,flipLeft,instant){const el=shFolEl();if(!el||el._hug)return;const tx=Math.min(95,Math.max(5,x+(flipLeft?7:-7))),ty=Math.min(97,y+.5);
  if(instant){el.style.transition='none';el.style.left=tx+'%';el.style.top=ty+'%';el.style.zIndex=Math.round(ty);void el.offsetWidth;el.style.transition='';rmSetPose(el,'sit');return}
  setTimeout(()=>{if(el._hug)return;rmMove(el,tx,ty,Math.round(ty),Math.random()<.3?'lie':'sit')},350)}
const _shCtl0=shCtl;
shCtl=function(el){const i=+el.dataset.rmc;if(i<150)return false;const H=shH();el.classList.toggle('shbow',H.bow[i]===dayStr(today()));
  if(el._hug)return true;
  if(H.follow===i&&shStage(i)>=2){el.classList.add('shfol');const js=document.querySelector('#rmscene .rmjs');if(js&&!el.classList.contains('rmwalk')&&!el._placed){el._placed=1;shFollowTo(parseFloat(js.style.left),parseFloat(js.style.top),js.classList.contains('rmflip'),true)}return true}
  el.classList.remove('shfol');return _shCtl0(el)};
const _jsGo0=jsGo;
jsGo=function(el,x,y,then,keep){_jsGo0(el,x,y,then,keep);try{if(el&&el.classList&&el.classList.contains('rmjs')&&el.closest('#rmscene'))shFollowTo(x,y,el.classList.contains('rmflip'))}catch(e){}};
// ---------- 보호소 친구를 누르면 돌봄 메뉴 ----------
function shMenu(cat){const i=+cat.dataset.rmc;const b=BRX[i];const H=shH();const ds=dayStr(today());const cur=H.cur&&H.cur.i===i;
  const info=cur?`임시보호 중 · 마음 ${shTrust(H.cur)}%`:`🏡 우리 가족 · 💗 친밀도 ${(rmS().love||{})[i]||0}`;
  const left=shPlaces(i).filter(p=>H.out[p+':'+i]!==ds);
  const btn=[{t:'🤗 안아 주기',cls:'go',fn:()=>shHug(cat)},
    {t:H.follow===i?'🛑 그만 따라오기':'🐾 나를 따라와!',fn:()=>{const was=H.follow===i;H.follow=was?null:i;save();const el=shFolEl();
      document.querySelectorAll('#rmscene .rmc.shfol').forEach(c=>{c.classList.remove('shfol');c._placed=0});
      if(was){toast(`${rmJ(b.n,'이','가')} 이제 자유롭게 놀아요`)}else{toast(`🐾 ${rmJ(b.n,'이','가')} 집사를 졸졸 따라다녀요. 바닥을 눌러 산책해 보세요`);const js=document.querySelector('#rmscene .rmjs');if(js&&el){el._placed=1;shFollowTo(parseFloat(js.style.left),parseFloat(js.style.top),js.classList.contains('rmflip'))}}}}];
  if(H.ev&&H.ev.i===i){const E=SH_EV[H.ev.k];btn.push({t:`${SH_PLACE[E.p].e} ${E.e} ${SH_PLACE[E.p].v} 가기 (할 일)`,cls:'go',fn:()=>shTripOpen(E.p,i,true)})}
  left.filter(p=>!(H.ev&&H.ev.i===i&&SH_EV[H.ev.k].p===p)).forEach(p=>btn.push({t:`${SH_PLACE[p].e} ${SH_PLACE[p].n} 나들이`,fn:()=>shTripOpen(p,i,false)}));
  ask(catBig(b),esc(b.n),`${info}<br><small>${esc(b.t)}</small>${left.length<shPlaces(i).length?'<br><small>나들이는 장소마다 하루 한 번씩 갈 수 있어요.</small>':''}`,btn,'닫기')}
window.addEventListener('click',e=>{if(typeof VIEW==='undefined'||VIEW!=='room'||RM_TAB!=='room'||RM_SEEK||RM_EDIT)return;const el=e.target.closest('#rmscene .rmc');if(!el||el.classList.contains('rmhid'))return;
  const i=+el.dataset.rmc;if(i<150||el.classList.contains('shshy')||shStage(i)<2||el._hug)return;e.preventDefault();e.stopImmediatePropagation();shMenu(el)},true);
// ---------- 나들이 장면 ----------
function shStaff(p){if(p==='walk'){let L={};try{L=jsClean(rmLook())}catch(e){}return jsSvg(L,0,'stand')}const L={vet:{skin:1,hair:'side',hc:0,top:'tee',tc:6,pc:0,acc:'glasses',face:'smile',hold:'none'},salon:{skin:0,hair:'pony',hc:5,top:'apron',tc:5,pc:4,acc:'ribbon',face:'smile',hold:'none'},cafe:{skin:2,hair:'bun',hc:1,top:'apron',tc:7,pc:2,acc:'none',face:'happy',hold:'none'}}[p];
  let s=jsSvg(L,0,'stand');if(p==='vet')s=s.replace('</svg>',`<path d="M24 46c0 8 3 13 6 13s6-5 6-13" stroke="#6B7280" stroke-width="1.6" fill="none"/><circle cx="30" cy="60" r="2.6" fill="#B8C2CC" stroke="#4A3B33" stroke-width="1"/><path d="M38 52h4v2h-4z" fill="#FF7563"/><path d="M39 51h2v4h-2z" fill="#FF7563"/></svg>`);return s}
function shBg(p){const W=`<svg viewBox="0 0 400 300" preserveAspectRatio="none" class="shtbg">`;
  if(p==='vet')return W+`<rect width="400" height="300" fill="#E4F5EF"/><path d="M0 60h400" stroke="#CFEDE3" stroke-width="2"/><rect y="205" width="400" height="95" fill="#F3ECE1"/><g stroke="#E4D8C6" stroke-width="1.2">${[0,1,2,3,4,5,6,7,8].map(k=>`<path d="M${k*50} 205v95"/>`).join('')}<path d="M0 240h400M0 272h400"/></g>
   <rect x="128" y="18" width="144" height="34" rx="12" fill="#fff" stroke="#4A3B33" stroke-width="2.4"/><rect x="141" y="27" width="16" height="16" rx="3" fill="#4CC38A"/><path d="M149 30v10M144 35h10" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><text x="214" y="41" text-anchor="middle" font-family="Jua,sans-serif" font-size="15" fill="#4A3B33">튼튼 동물병원</text>
   <rect x="300" y="64" width="78" height="62" rx="6" fill="#CFEFFF" stroke="#4A3B33" stroke-width="2.4"/><path d="M300 82h78M300 100h78M300 118h78" stroke="#fff" stroke-width="3"/>
   <rect x="22" y="70" width="56" height="70" rx="6" fill="#fff" stroke="#4A3B33" stroke-width="2"/><text x="50" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#4A3B33">예방접종</text><g fill="#7CD7C2">${[0,1,2,3,4,5].map(k=>`<circle cx="${34+(k%3)*16}" cy="${100+Math.floor(k/3)*18}" r="5"/>`).join('')}</g>
   <rect x="8" y="160" width="96" height="62" rx="8" fill="#FFD9A8" stroke="#4A3B33" stroke-width="2.4"/><rect x="8" y="152" width="100" height="12" rx="5" fill="#fff" stroke="#4A3B33" stroke-width="2.4"/><rect x="62" y="124" width="34" height="26" rx="4" fill="#5B6B8C" stroke="#4A3B33" stroke-width="2"/><path d="M79 150v4" stroke="#4A3B33" stroke-width="3"/><text x="40" y="195" text-anchor="middle" font-size="11" font-weight="700" fill="#4A3B33">접수</text>
   <rect x="140" y="196" width="150" height="12" rx="4" fill="#DDE5EC" stroke="#4A3B33" stroke-width="2.4"/><path d="M154 208v60M276 208v60" stroke="#4A3B33" stroke-width="4"/><path d="M154 268h-10M276 268h10" stroke="#4A3B33" stroke-width="4" stroke-linecap="round"/></svg>`;
  if(p==='salon')return W+`<rect width="400" height="300" fill="#FFE9F0"/><g fill="#FFD3E1">${Array.from({length:24},(_,k)=>`<circle cx="${20+(k%8)*52}" cy="${24+Math.floor(k/8)*46}" r="4"/>`).join('')}</g><rect y="210" width="400" height="90" fill="#F7E6D6"/><path d="M0 210h400" stroke="#E9CDB5" stroke-width="3"/>
   <rect x="128" y="14" width="144" height="34" rx="12" fill="#fff" stroke="#4A3B33" stroke-width="2.4"/><text x="200" y="37" text-anchor="middle" font-family="Jua,sans-serif" font-size="15" fill="#4A3B33">✂️ 보송보송 미용실</text>
   <ellipse cx="215" cy="112" rx="44" ry="50" fill="#D7F1FF" stroke="#E8B04A" stroke-width="6"/><path d="M195 90l18-16M200 110l30-26" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
   <rect x="296" y="70" width="84" height="8" rx="3" fill="#C99A74" stroke="#4A3B33" stroke-width="2"/><rect x="304" y="48" width="12" height="22" rx="3" fill="#8FB0F5" stroke="#4A3B33" stroke-width="1.6"/><rect x="324" y="40" width="12" height="30" rx="3" fill="#FFB8C6" stroke="#4A3B33" stroke-width="1.6"/><rect x="344" y="52" width="12" height="18" rx="3" fill="#7CD7C2" stroke="#4A3B33" stroke-width="1.6"/><rect x="362" y="46" width="12" height="24" rx="3" fill="#FFD66B" stroke="#4A3B33" stroke-width="1.6"/>
   <path d="M18 178h96v34c0 18-14 26-30 26H48c-16 0-30-8-30-26z" fill="#fff" stroke="#4A3B33" stroke-width="2.6"/><path d="M14 176h104" stroke="#4A3B33" stroke-width="5" stroke-linecap="round"/><path d="M36 238v12M96 238v12" stroke="#4A3B33" stroke-width="4" stroke-linecap="round"/><path d="M104 176v-26h-14" stroke="#9AA3AD" stroke-width="4" fill="none" stroke-linecap="round"/>
   <rect x="150" y="196" width="130" height="12" rx="4" fill="#FFB8C6" stroke="#4A3B33" stroke-width="2.4"/><path d="M215 208v54M190 262h50" stroke="#4A3B33" stroke-width="5" stroke-linecap="round"/></svg>`;
  if(p==='walk')return W+`<rect width="400" height="300" fill="#DDF2FF"/><circle cx="345" cy="48" r="22" fill="#FFD66B"/><g fill="#fff"><ellipse cx="80" cy="50" rx="30" ry="12"/><ellipse cx="105" cy="44" rx="20" ry="11"/><ellipse cx="230" cy="70" rx="26" ry="10"/></g>
   <path d="M0 150Q100 128 200 146T400 138V300H0z" fill="#A8DE8C"/><path d="M0 190Q120 172 230 186T400 180V300H0z" fill="#8CCF72"/>
   <path d="M130 300Q170 230 260 205T400 196V214Q300 222 250 245T190 300z" fill="#F3E3C3" stroke="#E2CDA4" stroke-width="2"/>
   <g><rect x="34" y="96" width="12" height="70" fill="#B07A4A" stroke="#4A3B33" stroke-width="2"/><circle cx="40" cy="86" r="30" fill="#6CC36A" stroke="#4A3B33" stroke-width="2.4"/><circle cx="24" cy="98" r="16" fill="#7CD07A"/></g>
   <g><rect x="352" y="110" width="10" height="58" fill="#B07A4A" stroke="#4A3B33" stroke-width="2"/><circle cx="357" cy="100" r="24" fill="#6CC36A" stroke="#4A3B33" stroke-width="2.4"/></g>
   <rect x="128" y="14" width="144" height="34" rx="12" fill="#fff" stroke="#4A3B33" stroke-width="2.4"/><text x="200" y="37" text-anchor="middle" font-family="Jua,sans-serif" font-size="15" fill="#4A3B33">🌳 초록 공원 산책길</text>
   <rect x="66" y="176" width="70" height="8" rx="3" fill="#C99A74" stroke="#4A3B33" stroke-width="2"/><rect x="66" y="164" width="70" height="7" rx="3" fill="#C99A74" stroke="#4A3B33" stroke-width="2"/><path d="M74 184v18M128 184v18" stroke="#4A3B33" stroke-width="3"/>
   <rect x="300" y="170" width="26" height="34" rx="4" fill="#7CA7E0" stroke="#4A3B33" stroke-width="2"/><text x="313" y="192" text-anchor="middle" font-size="12">🗑️</text>
   <g fill="#FFB8C6">${[0,1,2,3,4,5].map(k=>`<circle cx="${20+k*62}" cy="${230+(k%2)*30}" r="4"/>`).join('')}</g><g fill="#FFD66B">${[0,1,2,3,4].map(k=>`<circle cx="${50+k*70}" cy="${250+(k%2)*24}" r="3.5"/>`).join('')}</g></svg>`;
  return W+`<rect width="400" height="300" fill="#FFF1DC"/><g stroke="#F6DDBA" stroke-width="2">${[0,1,2,3,4].map(k=>`<path d="M0 ${20+k*36}h400"/>`).join('')}</g><rect y="210" width="400" height="90" fill="#D9A97A"/><g stroke="#C38E5E" stroke-width="2">${[0,1,2,3,4,5,6,7].map(k=>`<path d="M${k*56} 210v90"/>`).join('')}</g>
   <rect x="128" y="14" width="144" height="34" rx="12" fill="#fff" stroke="#4A3B33" stroke-width="2.4"/><text x="200" y="37" text-anchor="middle" font-family="Jua,sans-serif" font-size="15" fill="#4A3B33">☕ 고양이 카페 냥이네</text>
   <rect x="16" y="62" width="70" height="54" rx="6" fill="#3B3F4F" stroke="#4A3B33" stroke-width="2.4"/><text x="51" y="80" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">오늘의 메뉴</text><text x="51" y="95" text-anchor="middle" font-size="8" fill="#FFD66B">딸기 우유</text><text x="51" y="107" text-anchor="middle" font-size="8" fill="#7CD7C2">고양이 간식</text>
   <rect x="6" y="150" width="120" height="66" rx="8" fill="#B07A4A" stroke="#4A3B33" stroke-width="2.4"/><rect x="2" y="142" width="128" height="12" rx="5" fill="#E8C9A0" stroke="#4A3B33" stroke-width="2.4"/><path d="M30 142v-12h14v12M66 142v-16h12v16" fill="#fff" stroke="#4A3B33" stroke-width="1.8"/><circle cx="100" cy="134" r="8" fill="#FFB8C6" stroke="#4A3B33" stroke-width="1.8"/>
   <rect x="320" y="70" width="12" height="160" fill="#C99A74" stroke="#4A3B33" stroke-width="2"/><rect x="300" y="66" width="70" height="12" rx="5" fill="#E8C9A0" stroke="#4A3B33" stroke-width="2.4"/><rect x="306" y="144" width="62" height="12" rx="5" fill="#E8C9A0" stroke="#4A3B33" stroke-width="2.4"/><rect x="296" y="226" width="80" height="12" rx="5" fill="#E8C9A0" stroke="#4A3B33" stroke-width="2.4"/>
   <ellipse cx="200" cy="250" rx="60" ry="14" fill="#FFB8C6" stroke="#4A3B33" stroke-width="2.4"/><ellipse cx="200" cy="247" rx="46" ry="8" fill="#FFD3E1"/></svg>`}
function shTripOpen(p,i,isEv){const H=shH();const ds=dayStr(today());if(!isEv&&H.out[p+':'+i]===ds){toast('오늘은 이미 다녀왔어요. 내일 또 가요!');return}
  const ev=isEv&&H.ev&&H.ev.i===i?H.ev.k:null;const P=SH_PLAN[p];const steps=[...P.base,...((ev&&P[ev])||P.free||[]),...P.end];
  SH_TRIP={p,i,ev,steps,n:0,tips:[]};const b=BRX[i];const box=document.createElement('div');box.id='shtrip';box.className='shtrip';
  const others=p==='cafe'?BREEDS.filter(x=>x&&x.i<150&&(!x.sp||x.sp!=='d')).sort(()=>Math.random()-.5).slice(0,3):[];
  box.innerHTML=`<div class="shtbox"><div class="shthead"><b>${SH_PLACE[p].e} ${SH_PLACE[p].n}</b><span>${esc(b.n)}${ev?' · '+SH_EV[ev].e+' '+esc(SH_EV[ev].t):''}</span><button class="shtx" data-shtx aria-label="닫기">✕</button></div>
   <div class="shtscene shp-${p}">${shBg(p)}
    ${others.map((o,k)=>`<div class="shtoc shtoc${k}">${rmCat(o)}</div>`).join('')}
    <div class="shtstaff">${shStaff(p)}</div>
    <div class="shtcat ${p==='vet'?'incarrier':''}" id="shtcat">${rmCat(b)}${p==='vet'?'<div class="shtcarrier"><svg viewBox="0 0 60 50"><rect x="3" y="10" width="54" height="38" rx="8" fill="#8FB0F5" stroke="#4A3B33" stroke-width="2.4"/><path d="M20 10c0-10 20-10 20 0" stroke="#4A3B33" stroke-width="3" fill="none"/><rect x="14" y="20" width="32" height="22" rx="4" fill="#DDEBFF" stroke="#4A3B33" stroke-width="2"/><path d="M22 20v22M30 20v22M38 20v22" stroke="#4A3B33" stroke-width="1.6"/></svg></div>':''}</div>
    <div class="shtfx" id="shtfx"></div></div>
   <div class="shtmsg" id="shtmsg">${p==='vet'?'이동장 안에서 조금 긴장했어요. 천천히 꺼내 볼까요?':p==='salon'?'미용 테이블에 올라왔어요. 무엇부터 해 볼까요?':p==='walk'?'공원에 도착했어요! 꼬리가 벌써 신났어요.':'카페 친구들이 궁금한지 쳐다봐요!'}</div>
   <div class="shtsteps">${steps.map((k,n)=>`<i class="${n?'':'now'}">${shStep(k,i)[0].split(' ')[0]}</i>`).join('')}</div>
   <div class="shtbtns"><button class="cambig" data-shtstep>${shStep(steps[0],i)[0]}</button></div></div>`;
  document.body.appendChild(box);requestAnimationFrame(()=>box.classList.add('on'))}
function shFx(t,cls,ms){const fx=document.getElementById('shtfx');if(!fx)return;const s=document.createElement('i');s.className='shfx '+(cls||'');s.innerHTML=t;s.style.setProperty('--dx',(Math.random()*60-30)+'px');fx.appendChild(s);setTimeout(()=>s.remove(),ms||1800)}
function shTripStep(){const T=SH_TRIP;if(!T||T._busy)return;const k=T.steps[T.n];const st=shStep(k,T.i);const cat=document.getElementById('shtcat');const msg=document.getElementById('shtmsg');T._busy=1;
  const b=BRX[T.i];let say=st[1];cat.classList.remove('fx-shake','fx-hop','fx-wet','fx-glow');void cat.offsetWidth;
  const fx=st[2];
  if(fx==='out'){cat.classList.remove('incarrier')}
  if(fx==='weigh'){const B0=shBase(T.i);const kg=(B0&&B0.w?B0.w+((T.i*7+new Date().getDate())%10)/10:3.2+((T.i*7+new Date().getDate())%18)/10).toFixed(1);say=`몸무게는 ${kg}kg! 수첩에 적어 둘게요`;shFx(`<b class="shkg">⚖️ ${kg}kg</b>`,'up',2200)}
  if(fx==='steth'){shFx('💓','beat',1800);shFx('🎵','note',1800)}
  if(fx==='look'){shFx('🔦','look',1800);cat.classList.add('fx-glow')}
  if(fx==='shot'){shFx(k==='chip'?'🏷️':'💉','poke',1400);setTimeout(()=>cat.classList.add('fx-shake'),300);if(k==='chip')shH().chip[T.i]=1}
  if(fx==='med'){shFx('💊','up',1800)}
  if(fx==='treat'){shFx('🍗','drop',1600);setTimeout(()=>{cat.classList.add('fx-hop');shFx('💗','up',1600)},500)}
  if(fx==='brush'){shFx('🪮','brush',1800);shFx('✨','spark',1800)}
  if(fx==='trim'){shFx('✂️','snip',1600)}
  if(fx==='bath'){cat.classList.add('fx-wet');for(let n=0;n<8;n++)setTimeout(()=>shFx('🫧','bub',1800),n*140)}
  if(fx==='dry'){cat.classList.remove('fx-wet');shFx('🌬️','wind',1800);shFx('✨','spark',1800)}
  if(fx==='bow'){cat.classList.add('bowon');shFx('🎀','pop',1500);shH().bow[T.i]=dayStr(today())}
  if(fx==='hello'){document.querySelectorAll('.shtoc').forEach((o,n)=>setTimeout(()=>o.classList.add('near'),n*250));shFx('👃 💗','up',1800)}
  if(fx==='play'&&T.p!=='walk'){shFx('🪶','wand',1800);setTimeout(()=>cat.classList.add('fx-hop'),300);document.querySelectorAll('.shtoc').forEach(o=>{o.classList.remove('fx-hop');void o.offsetWidth;o.classList.add('fx-hop')})}
  if(fx==='leash'){shFx('🦮','pop',1500);setTimeout(()=>cat.classList.add('fx-hop'),300)}
  if(fx==='sniff'){shFx('👃','look',1800);shFx('🌼','spark',1800)}
  if(fx==='poop'){shFx('🛍️','up',1800);shFx('✨','spark',1600)}
  if(fx==='water'){shFx('💧','drop',1600);setTimeout(()=>shFx('💦','bub',1400),400)}
  if(fx==='play'&&T.p==='walk'){shFx('🎾','wand',1800);setTimeout(()=>cat.classList.add('fx-hop'),400)}
  if(fx==='photo'){const sc=document.querySelector('.shtscene');sc.classList.remove('flash');void sc.offsetWidth;sc.classList.add('flash');shFx('📸','pop',1200)}
  msg.innerHTML=`<b>${st[0].replace(/^\S+\s/,'')}</b> · ${esc(say)}${st[3]?`<small>💡 ${st[3]}</small>`:''}`;if(st[3])T.tips.push(st[3]);
  T.n++;document.querySelectorAll('.shtsteps i').forEach((x,n)=>{x.className=n<T.n?'done':n===T.n?'now':''});
  const bt=document.querySelector('.shtbtns');bt.innerHTML='';
  setTimeout(()=>{T._busy=0;if(T.n<T.steps.length){bt.innerHTML=`<button class="cambig" data-shtstep>${shStep(T.steps[T.n],T.i)[0]}</button>`}else shTripDone()},1300)}
function shTripDone(){const T=SH_TRIP;const H=shH();const ds=dayStr(today());const b=BRX[T.i];let gain='';
  if(T.ev&&H.ev&&H.ev.i===T.i){H.ev=null;gain=shGive(T.i,3);shLog(`${SH_PLACE[T.p].e} ${b.n} · ${SH_EV[T.ev].t.replace(/[.?!]$/,'')} → 다녀왔어요`)}
  else{H.out[T.p+':'+T.i]=ds;if(shStudied())gain=shGive(T.i,1);shLog(`${SH_PLACE[T.p].e} ${rmJ(b.n,'이랑','랑')} ${SH_PLACE[T.p].n} 나들이`)}
  Object.keys(H.out).forEach(k=>{if(H.out[k]!==ds)delete H.out[k]});save();
  const bt=document.querySelector('.shtbtns');bt.innerHTML=`<div class="shtdone">🏡 잘 다녀왔어요!${gain?' <b>'+gain+'</b>':!shStudied()?' <small>오늘 공부하면 💗도 받아요</small>':''}</div><button class="cambig" data-shtx>집으로 돌아가기</button>`;
  if(T.p==='cafe'){const m=document.getElementById('shtmsg');m.innerHTML+=`<small class="shreal">🐾 진짜 고양이는 낯선 곳을 무서워할 수 있어요. 고양이 카페는 보통 사람이 고양이를 만나러 가는 곳이고, 우리 고양이는 집에서 놀아 주는 게 가장 좋아요.</small>`}}
function shTripClose(){const b=document.getElementById('shtrip');if(b){b.classList.remove('on');setTimeout(()=>b.remove(),200)}SH_TRIP=null;if(typeof VIEW!=='undefined'&&VIEW==='room')rmRender()}
document.addEventListener('click',e=>{const t=e.target.closest('[data-shtrip],[data-shtstep],[data-shtx]');if(!t)return;e.preventDefault();e.stopPropagation();
  if(t.dataset.shtrip){const [p,i,ev]=t.dataset.shtrip.split(':');shTripOpen(p,+i,ev==='ev');return}
  if(t.dataset.shtstep!=null){shTripStep();return}
  if(t.dataset.shtx!=null){if(SH_TRIP&&SH_TRIP.n>0&&SH_TRIP.n<SH_TRIP.steps.length){ask('🐾','나들이를 그만할까요?','지금 돌아가면 오늘 나들이는 끝나지 않아요. 나중에 다시 갈 수 있어요.',[{t:'돌아가기',cls:'go',fn:shTripClose}],'계속하기');return}shTripClose();return}},true);
// ---------- 미니룸·보호소 화면에 붙이기 ----------
const _roomHTML0=roomHTML;
roomHTML=function(){try{shEvRoll()}catch(e){}let s=_roomHTML0.apply(this,arguments);try{if(RM_TAB==='room'){const h=shEvHTML();if(h)s=s.replace('<div class="rmscene" id="rmscene"',h+'<div class="rmscene" id="rmscene"')}}catch(e){console.warn(e)}return s};
const _shTab0=shTabHTML;
shTabHTML=function(){const H=shH();let s=_shTab0();if(SH_ADOPT)return s;const ev=shEvHTML();
  const log=H.log.length?`<h3 class="shh">📔 돌봄 일기</h3><div class="shlog">${H.log.map(l=>`<p><i>${l.d}</i>${esc(l.t)}</p>`).join('')}</div>`:'';
  const how=shIds().length?`<p class="rmhint">🏠 미니룸에서 보호소 친구를 누르면 <b>안아 주기</b>, <b>따라오게 하기</b>, <b>${shIds().some(shIsDog)&&!shIds().every(shIsDog)?'병원·미용실·고양이 카페·산책길':shIds().some(shIsDog)?'병원·미용실·산책길':'병원·미용실·고양이 카페'} 나들이</b>를 할 수 있어요. 공부한 날에는 돌봄 이벤트가 생기기도 해요.</p>`:'';
  return ev+s.replace('<h3 class="shh">',how+'<h3 class="shh">')+log};

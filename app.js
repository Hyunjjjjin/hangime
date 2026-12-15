// 한김에 화면 움직임(동작) 파일
// 버튼을 누르면 화면이 바뀌고, 고른 내용이 다음 화면에 이어지게 해요.
// 아직 서버가 없어서 사람·가게·금액은 모두 예시 데이터예요.
{
const $=s=>document.querySelector(s);
const won=n=>n.toLocaleString('ko-KR')+'원';

// ── 예시 데이터 ──────────────────────────────
const MODES=[['사는 김에','장보기·공동구매','사'],['가는 김에','택배·물건 전달','가'],['오는 김에','픽업·찾아오기','오'],['시간 난 김에','짐 옮기기·분리수거','시']];
// 시범 지역: 광주광역시. 위치를 못 찾으면 광주시청을 기준으로 해요.
const HOME={lat:35.1601,lng:126.8514,name:'광주광역시청'};
// lat=위도, lng=경도 (지도 위 좌표, 대략적인 예시 위치)
const NEAR=[
 {n:'○○약국 소화제 사다 주기',r:'충장로 → 동명동',f:3000,d:'+4분',lat:35.1484,lng:126.9172},
 {n:'세탁소 정장 찾아오기',r:'수완지구 → 첨단지구',f:2500,d:'+2분',lat:35.1903,lng:126.8237},
 {n:'천 원 공동구매 귤 1봉 받아오기',r:'양동시장 → 상무지구',f:1500,d:'+1분',lat:35.1544,lng:126.9016},
 {n:'반찬가게 김치 받아다 주기',r:'남광주시장 → 봉선동',f:2000,d:'+3분',lat:35.1388,lng:126.9230},
 {n:'택배 상자 편의점에 맡기기',r:'상무지구 → 치평동',f:2000,d:'+1분',lat:35.1520,lng:126.8490},
 {n:'전남대 앞 복사물 찾아오기',r:'전남대 정문 → 운암동',f:2500,d:'+3분',lat:35.1760,lng:126.9120}];
const PERF=[
 {n:'김민수',c:'#3b5bdb',r:'퇴근길 · 상무역 → 양동시장',det:'+3분',eta:'18분 뒤 도착',star:4.9,cnt:132,lv:'단골 들르미'},
 {n:'박지영',c:'#2f9e5b',r:'장보러 가는 길 · 양동시장 경유',det:'+1분',eta:'25분 뒤 도착',star:4.8,cnt:57,lv:'믿음 들르미'},
 {n:'이도윤',c:'#c2255c',r:'자전거 산책 · 광주천 → 상무지구',det:'+6분',eta:'32분 뒤 도착',star:5.0,cnt:21,lv:'새싹 들르미'}];
const RECV=[['문 앞으로 받기','수행자가 문 앞에 두고 사진을 보내 드려요.'],['냉장고 픽업 거점에서 찾기','동네 무인점포 냉장고에 넣어 두면 QR로 열고 아무 때나 찾아가요.']];
const GROUP=[{n:'대파 한 단 소분',p:1000,j:7,g:10,at:'토요일 오전, 양동시장'},{n:'제철 귤 1kg',p:3000,j:4,g:8,at:'일요일 오후, 상무지구 거점'}];
const FUT=[
 ['done','2027년 1~3월','오픈채팅으로 먼저 해보기','앱 없이 오픈채팅과 신청서로 사는 김에 공동구매를 돌려 보며 정말 필요한지 확인해요.'],
 ['now','2027년 3~6월','첫 앱 출시, 한 동네 시범','지금 보시는 화면이 바로 이 단계예요. 한 동네에서 부탁, 매칭, 결제, 후기를 실제로 돌려요.'],
 ['','그다음','들르미 신뢰 등급','새싹, 믿음, 단골 들르미처럼 후기와 횟수로 등급이 올라가요. 신원 확인과 보험을 붙여 처음 만나는 이웃도 믿고 맡길 수 있게 해요.'],
 ['','그다음','출퇴근길 자동 연결','출퇴근길을 한 번 등록해 두면 그 길 위에 생긴 부탁만 골라 알려 줘요. 돌아가는 시간이 몇 분인지도 함께 보여 줘요.'],
 ['','그다음','정기 부탁 구독','매주 화요일 우유, 한 달에 한 번 약 받아 오기처럼 반복되는 부탁을 한 번에 맡겨요.'],
 ['','그다음','동네 가게 제휴와 픽업 거점','무인점포 냉장고, 동네 마트, 세탁소와 손잡고 물건을 맡기고 찾는 거점을 늘려요.'],
 ['','그다음','작은 가게 배송 대행','동네 반찬가게, 꽃집, 빵집의 근거리 배달을 지나가는 들르미가 맡아요. 가게는 배달비를 아끼고 들르미는 일감이 늘어요.'],
 ['','그다음','탄소를 줄이는 동네','따로 차를 띄우지 않아 줄어든 탄소를 기록해서, 동네별 순위와 지자체 협력으로 넓혀요.'],
 ['','그다음','한김에 포인트와 지역화폐','부탁을 들어주고 번 돈을 포인트로 받아 동네 가게에서 쓰면 5% 더 얹어 줘요. 지역화폐와 연결해 돈이 동네 안에서 돌게 해요.'],
 ['','그다음','동선 데이터로 동네 돕기','언제 어디로 사람이 많이 오가는지 이름 없이 모은 통계로, 가게 자리 고르기와 배송 길 짜기를 도와요. 개인정보는 절대 그대로 쓰지 않아요.'],
 ['','멀리','다른 동네, 다른 도시로','한 동네에서 검증한 방식을 그대로 옆 동네와 다른 도시로 옮겨요. 시즌마다 김장 담그는 김에 같은 특별 기획도 열어요.']];
const IDEAS=[
 ['돌','돌봄 김에','장 보는 김에 어르신 안부까지','혼자 사시는 어르신이나 1인가구 댁에 장본 물건을 전해 드리면서 안부를 확인하고, 가족에게 사진과 메모를 보내요. 지자체 돌봄 사업과 손잡을 수 있어요.'],
 ['멍','반려동물 김에','산책 가는 김에 옆집 강아지도','내 강아지 산책 길에 바쁜 이웃의 강아지도 함께 걸어 주고 산책비를 받아요. 등급 높은 들르미만 맡을 수 있게 해요.'],
 ['학','학원 가는 김에','같은 학원 등하원 같이 맡기','같은 학원에 아이를 보내는 부모끼리 요일을 나눠 데려다주고, 맡은 만큼 수고비를 주고받아요. 신원 확인한 부모만 참여해요.'],
 ['여','여행·출장 가는 김에','가는 지역 특산품 대신 사 오기','지방이나 해외에 가는 사람이 그 지역 특산품을 대신 사다 줘요. 먼 길이라 건당 수고비가 커요.'],
 ['포','한김에 포인트','번 돈을 동네 가게에서','수고비를 포인트로 받으면 동네 제휴 가게에서 더 많이 쓸 수 있어요. 지역화폐와 연결할 수도 있어요.'],
 ['길','동선 데이터','이름 없는 통계로 동네 돕기','사람들이 오가는 시간과 길을 익명 통계로 모아 가게 자리, 배송 경로 짜기에 써요.']];
const WHEN=['1시간 안에','오늘 저녁까지','내일까지'];
const STEPS=[['요청 접수','수행자가 부탁을 확인했어요'],['물건 사는 중','양동시장 입구에 도착했어요'],['전달하러 가는 중','가는 길에 들르는 중이에요'],['전달 완료','문 앞에 두고 사진을 보냈어요']];
const TAGS=['친절해요','빨라요','꼼꼼해요','또 부탁할래요'];
const TITLES={future:'한김에의 내일',req:'심부름 부탁하기',match:'같은 길 가는 이웃',pay:'결제 확인',track:'진행 상황',review:'후기 남기기',list:'내역',me:'내 정보',find:'부탁 찾기',chat:'대화하기',noti:'알림',spadmin:'명물 관리',safe:'안심 규칙',terms:'이용약관',privacy:'개인정보처리방침'};

// ── 지금 고른 것들을 기억하는 곳 ──────────────
const st={reviewFor:null,reviewed:new Set(),ratings:{},pickFrom:null,pickTo:null,pickMode:'from',photo:null,me:{...HOME},located:false,user:null,remote:[],mine:[],helping:[],fMode:-1,fDist:0,authTab:'up',recv:0,joined:new Set(),mode:0,when:0,fee:3000,pick:-1,step:0,stars:0,tags:new Set(),hist:[]};
const hist=[];
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ── 화면 바꾸기 ──────────────────────────────
function go(id){
  if(id!=='chat'&&typeof leaveChat==='function')leaveChat();
  document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id==='s-'+id));
  const root=['home','list','me','future','find'].includes(id);
  $('#logo').hidden=id!=='home';$('#ttl').hidden=id==='home';$('#ttl').textContent=TITLES[id]||'';
  $('#back').hidden=root;
  hist.push(id);
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.dataset.go===id||(t.dataset.go==='home'&&!root&&id!=='req')));
  window.scrollTo(0,0);
  if(id==='home'&&map)setTimeout(()=>map.invalidateSize(),50);
  if(id==='match')drawMatch();if(id==='pay')drawPay();if(id==='track')drawTrack();if(id==='review')drawReview();if(id==='list')drawHist();if(id==='req')setTimeout(initReqMap,60);if(id==='noti'&&typeof drawNoti==='function')drawNoti();if(id==='spadmin')loadSpAll();if(id==='find'){drawFind();if(typeof sb!=='undefined'&&sb)loadErrands()}
}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),1800)}

// ── 처음 열 때 그리기 ─────────────────────────
$('#homeModes').innerHTML=MODES.map((m,i)=>`<button class="mode" data-m="${i}"><i>${m[2]}</i>${m[0]}<small>${m[1]}</small></button>`).join('');
// ── 위치 기능 ─────────────────────────────────
// 두 지점 사이 거리(km)를 지구 둘레로 계산해요
function km(a,b){const R=6371,r=Math.PI/180,dLa=(b.lat-a.lat)*r,dLo=(b.lng-a.lng)*r;
  const h=Math.sin(dLa/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dLo/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
const kmTxt=d=>d<0.05?'바로 근처':d<1?Math.round(d*1000/10)*10+'m':d.toFixed(1)+'km';
// 내 위치에서 가까운 순으로 3개 보여 줘요
// 저장 공간에서 가져온 진짜 부탁을 화면용 모양으로 바꿔요 (글자는 안전하게 바꿔서 넣어요)
const fromDb=e=>({real:true,n:(e.mode?`[${esc(e.mode)}] `:'')+esc(e.title),r:esc(`${e.from_place||''} → ${e.to_place||''}`)+(e.nickname?` · ${esc(e.nickname)} 님`:''),f:e.fee||0,d:esc(e.due||''),lat:e.lat??HOME.lat,lng:e.lng??HOME.lng});
// 진짜 부탁은 모두, 예시 부탁은 가까운 3개까지 가까운 순으로 보여 줘요
function nearList(){
  const real=st.remote.map(fromDb).map(x=>({...x,k:km(st.me,x)}));
  // 진짜 부탁은 거리와 상관없이 전부 보여 줘요 (가까운 순). 예시는 3개가 안 될 때만 채워요.
  real.sort((a,b)=>a.k-b.k);
  const sample=NEAR.map(x=>({...x,k:km(st.me,x)})).sort((a,b)=>a.k-b.k).slice(0,Math.max(0,3-real.length));
  return [...real,...sample];
}
function drawNearby(){
  const list=nearList();
  $('#nearby').innerHTML=list.map(x=>`<div class="card"><div class="row"><div class="grow"><div class="t">${x.real?'<span class="new">새 부탁</span>':'<span class="pill n" style="font-size:11px;padding:1px 6px;margin-right:4px">예시</span>'}${x.n}</div><div class="s">${x.r}${x.d?' · '+(x.real?x.d:'내 길에서 '+x.d):''}</div></div><div style="text-align:right"><div class="money" style="color:var(--or)">${won(x.f)}</div><span class="dist">${kmTxt(x.k)}</span></div></div></div>`).join('');
  $('#nearCnt').textContent=list.length+'건';
  drawPins();
}
// 지도 (인터넷이 안 되거나 지도 도구가 없으면 조용히 숨겨요)
let map=null,meDot=null,pins=null;
function drawPins(){
  if(!map)return;pins.clearLayers();
  nearList().forEach(x=>L.circleMarker([x.lat,x.lng],{radius:9,color:'#fff',weight:3,fillColor:x.real?'#B5E655':'#16A34A',fillOpacity:1}).addTo(pins).bindPopup(`<b>${x.n}</b><br>${x.r}<br>수고비 ${won(x.f)}`));
}
function initMap(){
  if(!window.L){$('#map').hidden=true;return}
  map=L.map('map',{zoomControl:false,attributionControl:true}).setView([st.me.lat,st.me.lng],12);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap'}).addTo(map);
  pins=L.layerGroup().addTo(map);drawPins();
  meDot=L.circleMarker([st.me.lat,st.me.lng],{radius:10,color:'#fff',weight:4,fillColor:'#1E2F5E',fillOpacity:1}).addTo(map).bindPopup('여기가 기준 위치예요');
}
// 부탁하기 화면 지도: 받는 곳(파랑)과 전달할 곳(초록)을 눌러서 골라요
let reqMap=null,fromMk=null,toMk=null;
function initReqMap(){
  if(!window.L){$('#reqMap').hidden=true;$('#pickNote').hidden=true;document.querySelector('[data-pick]').parentElement.hidden=true;return}
  const f=st.pickFrom||st.me;
  if(reqMap){reqMap.invalidateSize();return}
  reqMap=L.map('reqMap',{zoomControl:true}).setView([f.lat,f.lng],14);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap'}).addTo(reqMap);
  fromMk=L.circleMarker([f.lat,f.lng],{radius:11,color:'#fff',weight:4,fillColor:'#1E2F5E',fillOpacity:1}).addTo(reqMap).bindTooltip('받는 곳');
  reqMap.on('click',ev=>{
    const p={lat:ev.latlng.lat,lng:ev.latlng.lng};
    if(st.pickMode==='from'){st.pickFrom=p;fromMk.setLatLng(ev.latlng)}
    else{st.pickTo=p;if(!toMk)toMk=L.circleMarker(ev.latlng,{radius:11,color:'#fff',weight:4,fillColor:'#16A34A',fillOpacity:1}).addTo(reqMap).bindTooltip('전달할 곳');else toMk.setLatLng(ev.latlng)}
  });
}
async function pickedPlaces(){
  const f=st.pickFrom||st.me,t=st.pickTo;
  const o={lat:f.lat,lng:f.lng,to_lat:t?.lat??null,to_lng:t?.lng??null};
  if(st.photo){const url=await uploadPhoto(st.photo);if(url)o.photo_url=url}
  return o;
}
// 사진: 폰 사진을 작게 줄여서(최대 1280px) 올려요
$('#photo').onchange=e=>{
  const f=e.target.files[0];if(!f)return;
  if(!/^image\//.test(f.type)){toast('사진 파일만 올릴 수 있어요');return}
  st.photo=f;const u=URL.createObjectURL(f);
  $('#photoPrev').innerHTML=`<img src="${u}" alt="올릴 사진 미리보기"><span class="s">다른 사진으로 바꾸려면 다시 누르세요</span>`;
};
function shrink(file){return new Promise((res,rej)=>{const img=new Image();img.onload=()=>{const k=Math.min(1,1280/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);c.toBlob(b=>b?res(b):rej(new Error('사진 변환 실패')),'image/jpeg',0.82)};img.onerror=()=>rej(new Error('사진을 읽지 못했어요'));img.src=URL.createObjectURL(file)})}
async function uploadPhoto(file){
  try{
    const blob=await shrink(file);const path=`${st.user.id}/${Date.now()}.jpg`;
    const {error}=await sb.storage.from('errand-photos').upload(path,blob,{contentType:'image/jpeg'});
    if(error){toast(/bucket/i.test(error.message)?'관리자: 05_map_photo.sql 을 먼저 실행해 주세요 (사진 없이 올려요)':'사진을 올리지 못했어요: '+error.message);return null}
    return sb.storage.from('errand-photos').getPublicUrl(path).data.publicUrl;
  }catch(e){toast(e.message);return null}
}
// 저장 공간 주소로 시작하는 사진만 보여 줘요
const photoOk=u=>typeof u==='string'&&!!C.supabaseUrl&&u.startsWith(C.supabaseUrl+'/storage/v1/object/public/errand-photos/');
function moveMe(){
  if(!map)return;meDot.setLatLng([st.me.lat,st.me.lng]);
  const near=nearList().slice(0,3);
  map.fitBounds(L.latLngBounds([[st.me.lat,st.me.lng],...near.map(x=>[x.lat,x.lng])]).pad(0.2));
}
// 휴대폰에 내 위치를 물어봐요 (처음엔 "허용할까요?" 창이 떠요)
function locate(){
  if(!navigator.geolocation){toast('이 기기에서는 위치를 찾을 수 없어요');return}
  $('#locBtn').textContent='찾는 중…';
  navigator.geolocation.getCurrentPosition(pos=>{
    st.me={lat:pos.coords.latitude,lng:pos.coords.longitude,name:'내 위치'};st.located=true;
    const far=km(st.me,HOME)>40;
    $('#locName').textContent='📍 지금 내 위치';
    $('#locNote').textContent=far?'지금은 광주광역시에서만 시범 운영 중이라 광주의 예시 부탁을 보여 드려요.':'내 위치에서 가까운 부탁부터 보여 드려요.';
    $('#locBtn').textContent='다시 찾기';drawNearby();moveMe();toast('내 위치를 찾았어요');
  },()=>{$('#locBtn').textContent='내 위치 찾기';toast('위치 사용이 꺼져 있어요. 광주시청 기준으로 보여 드려요')},{enableHighAccuracy:true,timeout:10000,maximumAge:60000});
}
initMap();drawNearby();
$('#locBtn').onclick=locate;
$('#toHere').onclick=()=>{if(!st.located){locate();toast('위치를 찾은 뒤 한 번 더 눌러 주세요');return}$('#to').value='지금 내 위치 근처';toast('받을 곳을 내 위치로 정했어요')};
const drawModeChips=()=>$('#reqMode').innerHTML=MODES.map((m,i)=>`<button class="chip${i===st.mode?' sel':''}" data-rm="${i}">${m[0]}</button>`).join('');
const drawWhen=()=>$('#when').innerHTML=WHEN.map((w,i)=>`<button class="chip${i===st.when?' sel':''}" data-w="${i}">${w}</button>`).join('');
drawModeChips();drawWhen();

const TABS=[['home','홈','M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z'],['req','부탁하기','M12 5v14M5 12h14'],['list','내역','M5 6h14M5 12h14M5 18h9'],['find','부탁 찾기','M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5'],['me','내 정보','M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-8 9a8 8 0 0 1 16 0']];
$('#tabs').innerHTML=TABS.map(t=>`<button class="tab${t[0]==='home'?' on':''}" data-go="${t[0]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${t[2]}"/></svg>${t[1]}</button>`).join('');

// ── 화면별로 그리기 ───────────────────────────
function drawMatch(){
  const what=$('#what').value.trim()||'사과 1봉지 사다 주기';
  $('#mSum').textContent=`[${MODES[st.mode][0]}] ${what}`;
  $('#mRoute').textContent=`${$('#from').value} → ${$('#to').value} · ${WHEN[st.when]} · 수고비 ${won(st.fee)}`;
  $('#perfs').innerHTML=PERF.map((p,i)=>`<button class="card perf${i===st.pick?' sel':''}" data-p="${i}" style="display:block;width:100%;text-align:left">
    <div class="row"><div class="av" style="background:${p.c}">${p.n[0]}</div><div class="grow"><div class="t">${p.n} <span class="lv">${p.lv}</span> <span class="s">★ ${p.star} · ${p.cnt}회</span></div><div class="s">${p.r}</div></div><span class="pill">${p.eta.split(' ')[0]}</span></div>
    <div class="mini"><span>출발</span><span>──</span><em>● 내 부탁 (${p.det})</em><span>──</span><span>도착</span><span style="margin-left:auto">${p.eta}</span></div></button>`).join('');
  $('#pick').disabled=st.pick<0;
}
function cost(){const item=5000,fee=st.fee,svc=Math.round(fee*0.1/10)*10;return{item,fee,svc,tot:item+fee+svc}}
function who(sel,extra){const p=PERF[st.pick]||PERF[0];$(sel).innerHTML=`<div class="av" style="background:${p.c}">${p.n[0]}</div><div class="grow"><div class="t">${p.n} 님</div><div class="s">${p.r}</div></div>${extra||''}`}
function drawPay(){
  $('#recv').innerHTML=RECV.map((r,i)=>`<button class="card opt${i===st.recv?' sel':''}" data-rc="${i}"><div class="t">${r[0]}</div><div class="s">${r[1]}</div></button>`).join('');
  who('#payWho','<span class="pill n">'+(PERF[st.pick]||PERF[0]).eta+'</span>');
  const c=cost();
  $('#bill').innerHTML=`<div><span>물건값 (예상)</span><span class="money">${won(c.item)}</span></div><div><span>수고비</span><span class="money">${won(c.fee)}</span></div><div><span class="s">서비스 이용료 (10%)</span><span class="money s">${won(c.svc)}</span></div><div class="tot"><span>합계</span><span class="money">${won(c.tot)}</span></div><div class="s" style="display:block">물건값이 다르면 영수증 사진대로 정산돼요.</div>`;
}
function drawTrack(){
  who('#trWho','<span class="pill">진행 중</span>');
  $('#steps').innerHTML=STEPS.map((s,i)=>`<li class="${i<st.step?'done':i===st.step?'now':''}"><span class="k">${i<st.step?'✓':''}</span><div><div class="t">${s[0]}</div><div class="s">${i<=st.step?s[1]:'대기 중'}</div></div></li>`).join('');
  $('#next').textContent=st.step>=STEPS.length-1?'받았어요! 후기 남기기':'다음 단계 보기';
}
function drawReview(){
  if(st.reviewFor){const nm=otherName(st.reviewFor);$('#rvAv').textContent=nm[0];$('#rvAv').style.background='var(--or)';$('#rvName').textContent=nm+' 님';}
  else{const p=PERF[st.pick]||PERF[0];$('#rvAv').textContent=p.n[0];$('#rvAv').style.background=p.c;$('#rvName').textContent=p.n+' 님';}
  $('#stars').innerHTML=[1,2,3,4,5].map(n=>`<button class="star${n<=st.stars?' on':''}" data-s="${n}" aria-label="별 ${n}개">★</button>`).join('');
  $('#tags').innerHTML=TAGS.map(t=>`<button class="chip${st.tags.has(t)?' sel':''}" data-t="${t}">${t}</button>`).join('');
}
function drawGroup(){$('#group').innerHTML=GROUP.map((g,i)=>{const j=g.j+(st.joined.has(i)?1:0);return `<div class="card"><div class="row"><div class="grow"><div class="t">${g.n}</div><div class="s">${g.at} · 냉장고 거점 픽업</div></div><span class="money" style="color:var(--or)">${won(g.p)}</span></div><div class="gb"><i style="width:${Math.min(100,j/g.g*100)}%"></i></div><div class="row"><div class="grow s">${j}/${g.g}명 모였어요</div><button class="chip${st.joined.has(i)?' sel':''}" data-gj="${i}">${st.joined.has(i)?'참여 중':'나도 참여'}</button></div></div>`}).join('')}
drawGroup();
$('#metro').innerHTML=FUT.map((f,i)=>`<li class="${f[0]}"><span class="st">${f[0]==='done'?'✓':i+1}</span><button data-fx="${i}"><div class="when">${f[1]}${f[0]==='now'?' · 지금 여기':''}</div><div class="t">${f[2]}</div><div class="more">${f[3]}</div></button></li>`).join('');
$('#ideas').innerHTML=IDEAS.map((x,i)=>`<button class="idea" data-id="${i}"><i>${x[0]}</i><div class="t">${x[1]}</div><div class="s">${x[2]}</div></button>`).join('');
function drawHist(){
  drawMine();if(typeof sb!=='undefined'&&sb)loadMine();
  $('#hist').innerHTML=st.hist.length?st.hist.map(h=>`<div class="card"><div class="row"><div class="grow"><div class="t">${h.w}</div><div class="s">${h.p} 님 · ${'★'.repeat(h.s)}</div></div><span class="money">${won(h.t)}</span></div></div>`).join(''):'<div class="card s" style="text-align:center">아직 후기를 남긴 부탁이 없어요.</div>';
}

// ── 버튼 눌렀을 때 ────────────────────────────
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.oauth){sb.auth.signInWithOAuth({provider:d.oauth,options:{redirectTo:here()}}).then(({error})=>{if(error)toast(/not enabled|provider/i.test(error.message)?'관리자: Supabase에서 '+(d.oauth==='kakao'?'카카오':'구글')+' 로그인을 먼저 켜 주세요':error.message)});return}
  if(d.spreq!==undefined){askSpecialty(d.spreq);return}
  if(d.spclear!==undefined){st.spPick=null;drawSpBan();return}
  if(d.spedit){editSp(+d.spedit);return}
  if(d.sptoggle){toggleSp(+d.sptoggle);return}
  if(d.spdel){delSp(+d.spdel);return}
  if(d.chat){openChat(+d.chat);return}
  if(d.rv){const e=[...st.mine,...st.helping].find(x=>x.id===+d.rv);if(e){st.reviewFor=e;st.stars=0;st.tags.clear();go('review')}return}
  if(d.pick){st.pickMode=d.pick;document.querySelectorAll('[data-pick]').forEach(x=>x.classList.toggle('sel',x===b));$('#pickNote').textContent=`지도를 누르면 ${d.pick==='from'?'받는 곳':'전달할 곳'}이 그 자리로 바뀌어요.`;return}
  if(d.note!==undefined){openNote(+d.note);return}
  if(d.cancel){cancelErrand(+d.cancel);return}
  if(d.accept){acceptErrand(+d.accept);return}
  if(d.giveup){errandAct('give_up_errand',+d.giveup,'이 부탁을 내려놓을까요? 다시 모집 중이 돼요','부탁을 내려놓았어요');return}
  if(d.finish){errandAct('finish_errand',+d.finish,'전달이 끝났나요? 완료로 바꿀게요','완료! 수고하셨어요');return}
  if(d.fm!==undefined){st.fMode=+d.fm;drawFind();return}
  if(d.fd!==undefined){st.fDist=+d.fd;drawFind();return}
  if(d.auth){st.authTab=d.auth;drawAcct();return}
  if(d.go){if(d.go==='req'){st.spPick=null;drawSpBan();st.pick=-1;st.step=0;st.stars=0;st.tags.clear()}go(d.go);return}
  if(d.m){st.mode=+d.m;drawModeChips();go('req');return}
  if(d.rm){st.mode=+d.rm;drawModeChips();return}
  if(d.w){st.when=+d.w;drawWhen();return}
  if(d.p){st.pick=+d.p;drawMatch();return}
  if(d.rc){st.recv=+d.rc;drawPay();return}
  if(d.gj){const k=+d.gj;st.joined.has(k)?st.joined.delete(k):st.joined.add(k);drawGroup();toast(st.joined.has(k)?'공동구매에 참여했어요':'참여를 취소했어요');return}
  if(d.id){const i=+d.id,m=$('#ideaMore');const same=!m.hidden&&m.dataset.i===d.id;document.querySelectorAll('.idea').forEach(x=>x.classList.toggle('sel',!same&&x===b));m.hidden=same;m.dataset.i=d.id;m.innerHTML=`<div class="t">${IDEAS[i][1]}</div><div class="s">${IDEAS[i][3]}</div>`;return}
  if(d.fx){b.closest('li').classList.toggle('open');return}
  if(d.s){st.stars=+d.s;drawReview();return}
  if(d.t){st.tags.has(d.t)?st.tags.delete(d.t):st.tags.add(d.t);drawReview();return}
});
$('#back').onclick=()=>{hist.pop();const p=hist.pop()||'home';go(p)};
$('#bell').onclick=()=>go('noti');
$('#fee').oninput=e=>{st.fee=+e.target.value;$('#feeV').textContent=won(st.fee)};
$('#reqGo').onclick=async()=>{
  if(!$('#from').value.trim()||!$('#to').value.trim()){toast('어디서 어디로 갈지 적어 주세요');return}
  if(sb){
    if(!st.user){toast('부탁을 올리려면 먼저 로그인해 주세요');go('me');return}
    const btn=$('#reqGo');btn.disabled=true;
    const {error}=await sb.from('errands').insert({
      nickname:myNick().slice(0,20)||null,
      mode:MODES[st.mode][0],title:($('#what').value.trim()||'사과 1봉지 사다 주기').slice(0,200),
      from_place:$('#from').value.trim().slice(0,100),to_place:$('#to').value.trim().slice(0,100),
      due:WHEN[st.when],fee:st.fee,...(st.spPick?.real?{specialty_id:st.spPick.id}:{}),...await pickedPlaces()});
    btn.disabled=false;
    if(error){toast('저장하지 못했어요: '+error.message);return}
    toast('부탁이 올라갔어요! 이웃에게 보여요');st.spPick=null;drawSpBan();st.photo=null;$('#photo').value='';$('#photoPrev').textContent='📷 사진 추가하기';loadErrands();loadMine();
  }else toast('들르미가 같은 길 가는 이웃 3명을 찾았어요');
  go('match')};
$('#pick').onclick=()=>go('pay');
$('#payGo').onclick=()=>{STEPS[3][1]=st.recv?'냉장고 거점에 넣었어요. QR로 열어 찾아가세요':'문 앞에 두고 사진을 보냈어요';toast('결제 완료 (연습용)');st.step=0;go('track')};
$('#next').onclick=()=>{if(st.step>=STEPS.length-1){go('review');return}st.step++;drawTrack()};
$('#rvGo').onclick=async()=>{if(!st.stars){toast('별점을 눌러 주세요');return}
  if(st.reviewFor){const e=st.reviewFor;
    const {error}=await sb.from('reviews').insert({errand_id:e.id,reviewee_id:e.user_id===st.user.id?e.helper_id:e.user_id,stars:st.stars,tags:[...st.tags],body:$('#rvText').value.trim().slice(0,300)||null});
    if(error){toast(/relation|schema cache/i.test(error.message)?'관리자: 06_reviews.sql 을 먼저 실행해 주세요':/duplicate|unique/i.test(error.message)?'이미 후기를 남겼어요':'후기를 남기지 못했어요: '+error.message);return}
    st.reviewFor=null;$('#rvText').value='';toast('고마운 마음이 전달됐어요');loadMine();go('list');return}
  st.hist.unshift({w:esc($('#what').value.trim()||'사과 1봉지 사다 주기'),p:(PERF[st.pick]||PERF[0]).n,s:st.stars,t:cost().tot});
  $('#rvText').value='';toast('고마운 마음이 전달됐어요');go('list')};
$('#usePt').onclick=()=>toast('제휴 가게에서 쓰면 5% 더 얹어 드려요 (예시)');
$('#kimjang').onclick=()=>toast('김장철이 오면 들르미가 알려 드릴게요');
$('#beP').onclick=()=>go('find');
hist.push('home');

// ── 저장 공간(Supabase): 회원가입·로그인·부탁 저장 ──────────
const C=window.HANGIME_CONFIG||{};
const sb=(window.supabase&&C.supabaseUrl&&C.supabaseKey)?window.supabase.createClient(C.supabaseUrl,C.supabaseKey):null;
const here=()=>location.origin+location.pathname;
// 이메일·카카오·구글 어떤 방법으로 가입해도 이름을 찾아 써요
function myNick(){const md=st.user?.user_metadata||{};return String(md.nickname||md.name||md.full_name||md.user_name||md.preferred_username||(st.user?.email||'').split('@')[0]||'')}

// 모두가 볼 수 있는 '모집 중' 부탁을 최근 50개까지 가져와요
async function loadErrands(){
  if(!sb)return;
  const {data,error}=await sb.from('errands').select('*').eq('status','open').order('created_at',{ascending:false}).limit(50);
  if(error){console.warn('부탁 불러오기 실패',error.message);return}
  st.remote=data||[];drawNearby();drawFind();drawSp();
  loadRatings(st.remote.map(e=>e.user_id)).then(drawFind);
}
// 내가 올린 부탁 (내역 화면)
async function loadMine(){
  if(!sb||!st.user){st.mine=[];drawMine();return}
  const [a,b]=await Promise.all([
    sb.from('errands').select('*').eq('user_id',st.user.id).order('created_at',{ascending:false}).limit(50),
    sb.from('errands').select('*').eq('helper_id',st.user.id).order('created_at',{ascending:false}).limit(50)]);
  st.mine=a.data||[];st.helping=b.data||[];
  const r=await sb.from('reviews').select('errand_id').eq('reviewer_id',st.user.id).limit(200);
  st.reviewed=new Set((r.data||[]).map(x=>x.errand_id));
  await loadRatings([st.user.id,...st.mine.map(e=>e.helper_id),...st.helping.map(e=>e.user_id)]);
  drawMine();drawAcct();
}
const STATUS={open:'모집 중',matched:'맡은 이웃 있음',done:'완료',canceled:'내림'};
function drawMine(){
  drawHelping();
  const box=$('#myErr');if(!box)return;
  if(!sb){box.innerHTML='<div class="card s">저장 공간에 연결되지 않았어요.</div>';return}
  if(!st.user){box.innerHTML='<div class="card s" style="text-align:center">로그인하면 내가 올린 부탁이 여기에 모여요.<button class="ghost" data-go="me">로그인하러 가기</button></div>';return}
  box.innerHTML=st.mine.length?st.mine.map(e=>`<div class="card"><div class="row"><div class="grow"><div class="t">${esc(e.title)}</div><div class="s">${esc(e.from_place||'')} → ${esc(e.to_place||'')} · ${new Date(e.created_at).toLocaleDateString('ko-KR')}</div></div><div style="text-align:right"><div class="money">${won(e.fee||0)}</div><span class="pill${e.status==='open'?'':' n'}">${STATUS[e.status]||e.status}</span></div></div>${e.status==='matched'?`<div class="safe" style="margin:10px 0 0"><b>연결</b><span>${esc(e.helper_nickname||'이웃')} 님${rateTxt(e.helper_id)}이 맡았어요.</span></div><div class="row" style="margin-top:8px;gap:8px"><button class="chip small-btn" data-chat="${e.id}">💬 대화하기</button><button class="chip small-btn" data-finish="${e.id}">받았어요 (완료)</button></div>`:''}${e.status==='done'&&e.helper_id?`<div class="row" style="margin-top:8px;gap:8px"><button class="chip small-btn" data-chat="${e.id}">💬 대화 보기</button>${reviewBtn(e)}</div>`:''}${e.status==='open'?`<button class="chip small-btn" data-cancel="${e.id}" style="margin-top:8px">부탁 내리기</button>`:''}</div>`).join(''):'<div class="card s" style="text-align:center"><div style="width:96px;height:96px;margin:6px auto"><svg class="dl"><use href="#dlm"/></svg></div>들르미가 기다리고 있어요.<br>첫 부탁을 올려 보세요!</div>';
}
// 내가 맡은 부탁
function drawHelping(){
  const box=$('#myHelp');if(!box)return;
  if(!sb||!st.user){box.innerHTML='<div class="card s" style="text-align:center">로그인하면 내가 맡은 부탁이 여기에 모여요.</div>';return}
  box.innerHTML=st.helping.length?st.helping.map(e=>`<div class="card"><div class="row"><div class="grow"><div class="t">${e.mode?`[${esc(e.mode)}] `:''}${esc(e.title)}</div><div class="s">${esc(e.from_place||'')} → ${esc(e.to_place||'')} · ${esc(e.due||'')} · ${esc(e.nickname||'이웃')} 님 부탁</div></div><div style="text-align:right"><div class="money" style="color:var(--or)">${won(e.fee||0)}</div><span class="pill${e.status==='matched'?'':' n'}">${e.status==='matched'?'진행 중':STATUS[e.status]||e.status}</span></div></div>${e.status==='matched'?`<div class="row" style="margin-top:8px;gap:8px;flex-wrap:wrap"><button class="chip small-btn" data-chat="${e.id}">💬 대화하기</button><button class="chip small-btn" data-finish="${e.id}">전달 완료</button><button class="chip small-btn" data-giveup="${e.id}">못 하게 됐어요</button></div>`:''}${e.status==='done'?`<div class="row" style="margin-top:8px;gap:8px"><button class="chip small-btn" data-chat="${e.id}">💬 대화 보기</button>${reviewBtn(e)}</div>`:''}</div>`).join(''):'<div class="card s" style="text-align:center">아직 맡은 부탁이 없어요.<button class="ghost" data-go="find">부탁 찾으러 가기</button></div>';
}

// ── 부탁 찾기 (수행자) ─────────────────────────
const DISTS=[[0,'거리 전체'],[3,'3km 안'],[10,'10km 안']];
function drawFind(){
  const box=$('#findList');if(!box)return;
  $('#fMode').innerHTML=[[-1,'전체'],...MODES.map((m,i)=>[i,m[0]])].map(([i,n])=>`<button class="chip${st.fMode===i?' sel':''}" data-fm="${i}">${n}</button>`).join('');
  $('#fDist').innerHTML=DISTS.map(([d,n])=>`<button class="chip${st.fDist===d?' sel':''}" data-fd="${d}">${n}</button>`).join('');
  $('#fBase').textContent=st.located?'· 내 위치에서 가까운 순':'· 광주시청에서 가까운 순 (홈에서 내 위치 찾기)';
  if(!sb){box.innerHTML='<div class="card s">저장 공간에 연결되지 않았어요.</div>';$('#fCnt').textContent=0;return}
  const list=st.remote.map(e=>({e,k:km(st.me,{lat:e.lat??HOME.lat,lng:e.lng??HOME.lng})}))
    .filter(x=>st.fMode<0||x.e.mode===MODES[st.fMode][0])
    .filter(x=>!st.fDist||x.k<=st.fDist)
    .sort((a,b)=>a.k-b.k);
  $('#fCnt').textContent=list.length;
  box.innerHTML=list.length?list.map(({e,k})=>{const mine=st.user&&e.user_id===st.user.id;return `<div class="card"><div class="row"><div class="grow"><div class="t">${e.mode?`[${esc(e.mode)}] `:''}${esc(e.title)}</div><div class="s">${esc(e.from_place||'')} → ${esc(e.to_place||'')}</div><div class="s">${esc(e.due||'')} · ${esc(e.nickname||'이웃')} 님${rateTxt(e.user_id)}${e.to_lat!=null?` · 전달까지 ${kmTxt(km({lat:e.lat,lng:e.lng},{lat:e.to_lat,lng:e.to_lng}))}`:''}</div></div><div style="text-align:right"><div class="money" style="color:var(--or)">${won(e.fee||0)}</div><span class="dist">${kmTxt(k)}</span></div></div>${photoOk(e.photo_url)?`<img class="ph" src="${esc(e.photo_url)}" alt="부탁 사진" loading="lazy">`:''}${mine?'<div class="s" style="margin-top:8px">내가 올린 부탁이에요</div>':`<button class="cta" data-accept="${e.id}" style="margin-top:10px;min-height:48px;padding:10px;font-size:16px">제가 할게요</button>`}</div>`}).join(''):'<div class="card s" style="text-align:center"><div style="width:96px;height:96px;margin:6px auto"><svg class="dl"><use href="#dlm"/></svg></div>조건에 맞는 부탁이 아직 없어요.<br>종류나 거리를 바꿔 보세요.</div>';
}
async function acceptErrand(id){
  if(!st.user){toast('부탁을 맡으려면 먼저 로그인해 주세요');go('me');return}
  if(!confirm('이 부탁을 맡을까요? 맡으면 다른 이웃에게는 안 보여요'))return;
  const {error}=await sb.rpc('accept_errand',{p_id:id,p_nickname:myNick().slice(0,20)||null});
  if(error){toast(/function|schema cache/i.test(error.message)?'관리자: 02_accept.sql 을 먼저 실행해 주세요':error.message);loadErrands();return}
  toast('부탁을 맡았어요! 내역에서 확인하세요');loadErrands();loadMine();
}
async function errandAct(fn,id,ask,done){
  if(!confirm(ask))return;
  const {error}=await sb.rpc(fn,{p_id:id});
  if(error){toast(error.message);return}
  toast(done);loadErrands();loadMine();
}
// ── 채팅 ──────────────────────────────────────
let chatCh=null,chatErrand=null,chatMsgs=[];
function leaveChat(){if(chatCh&&sb){sb.removeChannel(chatCh)}chatCh=null;chatErrand=null}
async function openChat(id){
  if(!sb||!st.user){toast('로그인이 필요해요');go('me');return}
  const e=[...st.mine,...st.helping].find(x=>x.id===id);if(!e)return;
  go('chat');chatErrand=e;chatMsgs=[];
  const other=e.user_id===st.user.id?(e.helper_nickname||'맡은 이웃'):(e.nickname||'부탁한 이웃');
  $('#chatHead').innerHTML=`<div class="t">${e.mode?`[${esc(e.mode)}] `:''}${esc(e.title)}</div><div class="s">${esc(other)} 님과의 대화 · ${esc(e.from_place||'')} → ${esc(e.to_place||'')}</div>`;
  $('#ttl').textContent=other+' 님';
  $('#chatList').innerHTML='<div class="s" style="text-align:center">불러오는 중…</div>';
  const {data,error}=await sb.from('messages').select('*').eq('errand_id',id).order('created_at',{ascending:true}).limit(200);
  if(chatErrand!==e)return;
  if(error){$('#chatList').innerHTML=`<div class="card s">${/relation|schema cache/i.test(error.message)?'관리자: 03_chat.sql 을 먼저 실행해 주세요':esc(error.message)}</div>`;return}
  chatMsgs=data||[];drawChat();
  chatCh=sb.channel('chat-'+id).on('postgres_changes',{event:'INSERT',schema:'public',table:'messages',filter:'errand_id=eq.'+id},p=>{
    if(!chatMsgs.some(m=>m.id===p.new.id)){chatMsgs.push(p.new);drawChat()}
  }).subscribe();
}
function drawChat(){
  const me=st.user?.id;
  $('#chatList').innerHTML=chatMsgs.length?chatMsgs.map(m=>`<div class="msg${m.sender_id===me?' me':''}">${esc(m.body)}<small>${m.sender_id===me?'나':esc(m.sender_nickname||'이웃')} · ${new Date(m.created_at).toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'})}</small></div>`).join(''):'<div class="s" style="text-align:center">첫 메시지를 보내 보세요. 만날 장소와 시간을 정하면 좋아요.<br>⚠️ 계좌번호·주민번호는 보내지 마세요.</div>';
  window.scrollTo(0,document.body.scrollHeight);
}
$('#chatForm').onsubmit=async ev=>{
  ev.preventDefault();const t=$('#chatIn').value.trim();if(!t||!chatErrand)return;
  $('#chatIn').value='';
  const {data,error}=await sb.from('messages').insert({errand_id:chatErrand.id,body:t.slice(0,500),sender_nickname:myNick().slice(0,20)||null}).select().single();
  if(error){toast('보내지 못했어요: '+error.message);$('#chatIn').value=t;return}
  if(data&&!chatMsgs.some(m=>m.id===data.id)){chatMsgs.push(data);drawChat()}
};
// ── 후기·별점 ─────────────────────────────────
const otherName=e=>st.user&&e.user_id===st.user.id?(e.helper_nickname||'맡은 이웃'):(e.nickname||'부탁한 이웃');
const reviewBtn=e=>st.reviewed.has(e.id)?'<span class="s">후기 남김 ✓</span>':`<button class="chip small-btn" data-rv="${e.id}">⭐ 후기 남기기</button>`;
function rateTxt(uid){const r=st.ratings[uid];return r?` <span class="s">★${r.avg_stars} (${r.review_count})</span>`:''}
async function loadRatings(ids){
  if(!sb)return;ids=[...new Set(ids.filter(Boolean))].filter(i=>!(i in st.ratings));if(!ids.length)return;
  const {data,error}=await sb.from('user_ratings').select('*').in('user_id',ids);
  if(error)return;ids.forEach(i=>st.ratings[i]=null);(data||[]).forEach(r=>st.ratings[r.user_id]=r);
}
async function cancelErrand(id){
  if(!confirm('이 부탁을 내릴까요?'))return;
  const {error}=await sb.from('errands').update({status:'canceled'}).eq('id',id);
  if(error){toast('내리지 못했어요: '+error.message);return}
  toast('부탁을 내렸어요');loadMine();loadErrands();
}

// 내 정보 화면 맨 위: 로그인 상태에 따라 다르게 보여 줘요
function drawAcct(){
  const box=$('#acct');
  if(!sb){box.innerHTML='<div class="s">저장 공간에 연결되지 않아 연습 모드로 보여 드려요.</div>';return}
  if(st.user){
    const nick=myNick()||'이웃';
    box.innerHTML=`<div class="row"><div class="av" style="background:var(--or)">${esc(nick[0])}</div><div class="grow"><div class="t">${esc(nick)} 님${rateTxt(st.user.id)}</div><div class="s">${esc(st.user.email||'')}</div></div><button class="chip small-btn" id="logout">로그아웃</button></div>`;
    $('#logout').onclick=async()=>{await sb.auth.signOut();toast('로그아웃했어요')};
    return;
  }
  const up=st.authTab==='up';
  box.innerHTML=`<div class="seg"><button data-auth="up" class="${up?'sel':''}">회원가입</button><button data-auth="in" class="${up?'':'sel'}">로그인</button></div>
  <form id="authForm">
    ${up?'<label class="f" for="nick">닉네임</label><input class="in" id="nick" maxlength="20" placeholder="예: 상무동 들르미" required>':''}
    <label class="f" for="email">이메일</label><input class="in" id="email" type="email" autocomplete="email" required>
    <label class="f" for="pw">비밀번호 (6자 이상)</label><input class="in" id="pw" type="password" minlength="6" autocomplete="${up?'new-password':'current-password'}" required>
    ${up?'<p class="s agree">가입하면 <button type="button" class="txt-link" data-go="terms">이용약관</button>과 <button type="button" class="txt-link" data-go="privacy">개인정보처리방침</button>, <button type="button" class="txt-link" data-go="safe">안심 규칙</button>에 동의하는 것으로 봐요. 만 14세 이상만 가입할 수 있어요.</p>':'<div style="height:14px"></div>'}<button class="cta" type="submit">${up?'가입하기':'로그인'}</button>
  </form>
  <div class="or"><span>또는</span></div>
  <button class="sns kakao" type="button" data-oauth="kakao">카카오로 시작하기</button>
  <button class="sns google" type="button" data-oauth="google">구글로 시작하기</button>`;
  $('#authForm').onsubmit=async e=>{
    e.preventDefault();const btn=e.target.querySelector('button[type=submit]');btn.disabled=true;
    const email=$('#email').value.trim(),password=$('#pw').value;
    let res;
    if(up)res=await sb.auth.signUp({email,password,options:{data:{nickname:$('#nick').value.trim().slice(0,20)},emailRedirectTo:here()}});
    else res=await sb.auth.signInWithPassword({email,password});
    btn.disabled=false;
    if(res.error){console.warn('가입/로그인 오류:',res.error.code,res.error.message);toast(authMsg(res.error.message));return}
    if(up&&!res.data.session){toast('메일함에서 확인 링크를 눌러 주세요');st.authTab='in';drawAcct();return}
    toast(up?'가입을 환영해요!':'어서 오세요!');
  };
}
// 자주 나오는 영어 오류를 쉬운 말로
function authMsg(m){
  if(/Invalid login/i.test(m))return '이메일이나 비밀번호가 맞지 않아요';
  if(/not confirmed/i.test(m))return '메일함에서 확인 링크를 먼저 눌러 주세요';
  if(/already registered/i.test(m))return '이미 가입한 이메일이에요. 로그인해 주세요';
  if(/not authorized/i.test(m))return '지금은 확인 메일을 보낼 수 없는 이메일이에요 (시험 기간 설정 확인 필요)';
  if(/email rate limit/i.test(m))return '확인 메일 보내기 한도(1시간 2통)를 넘었어요. 관리자: Supabase에서 Confirm email을 끄면 바로 가입돼요';
  if(/rate limit|security purposes/i.test(m))return '잠시 뒤에 다시 시도해 주세요 (요청이 너무 많아요)';
  if(/Password/i.test(m))return '비밀번호는 6자 이상으로 해 주세요';
  return m;
}
function onUser(user){
  const changed=(st.user?.id||null)!==(user?.id||null);
  st.user=user||null;drawAcct();loadMine();checkAdmin();if(changed||!liveCh)startLive();
  $('#reqNote').textContent=!sb?'연습 모드예요. 부탁이 저장되지 않아요.':st.user?'올린 부탁은 저장되고, 이웃 모두에게 보여요.':'부탁을 올리려면 내 정보 탭에서 로그인해 주세요.';
}
// ── 알림 ──────────────────────────────────────
// 앱이 열려 있는 동안 실시간으로 받아요. 받은 알림은 이 폰에만 저장돼요.
const NEAR_KM=5;
const NKEY='hangime_notes';
let notes=[];try{notes=JSON.parse(localStorage.getItem(NKEY)||'[]')}catch{notes=[]}
function saveNotes(){notes=notes.slice(0,50);try{localStorage.setItem(NKEY,JSON.stringify(notes))}catch{}drawBadge()}
function drawBadge(){const n=notes.filter(x=>!x.read).length;$('#badge').hidden=!n;$('#badge').textContent=n>9?'9+':n}
function notify(kind,title,body,errand){
  notes.unshift({id:Date.now()+Math.random(),kind,title,body,errand,at:new Date().toISOString(),read:false});saveNotes();
  toast(title);
  if(document.hidden&&'Notification' in window&&Notification.permission==='granted'&&navigator.serviceWorker){
    navigator.serviceWorker.ready.then(r=>r.showNotification('한김에 · '+title,{body,tag:kind+(errand||''),icon:undefined})).catch(()=>{});
  }
  if($('#s-noti').classList.contains('on'))drawNoti();
}
function drawNoti(){
  const perm='Notification' in window?Notification.permission:'unsupported';
  $('#pushCard').innerHTML=perm==='granted'?'<div class="t">🔔 폰 알림이 켜져 있어요</div><div class="s">앱을 열어 둔 동안(다른 앱을 보고 있어도) 폰 알림창에 알려 드려요. 앱을 완전히 닫으면 알림이 오지 않아요.</div>'
    :perm==='unsupported'?'<div class="t">이 브라우저는 폰 알림을 지원하지 않아요</div><div class="s">앱 안의 빨간 숫자로 알려 드릴게요. 아이폰은 사파리에서 공유 → 홈 화면에 추가 후 열면 켤 수 있어요.</div>'
    :perm==='denied'?'<div class="t">폰 알림이 막혀 있어요</div><div class="s">브라우저 주소창 옆 자물쇠 → 알림 → 허용으로 바꿔 주세요.</div>'
    :'<div class="t">폰 알림 켜기</div><div class="s">새 부탁, 내 부탁을 누가 맡았을 때, 새 메시지를 폰 알림창으로 알려 드려요.</div><button class="cta" id="pushOn" style="margin-top:10px;min-height:48px;font-size:16px">알림 허용하기</button>';
  const b=$('#pushOn');if(b)b.onclick=async()=>{try{await navigator.serviceWorker?.register('sw.js')}catch{}await Notification.requestPermission();drawNoti()};
  $('#notiList').innerHTML=notes.length?notes.map((n,i)=>`<button class="card noti${n.read?'':' unread'}" data-note="${i}"><div class="t">${esc(n.title)}</div><div class="s">${esc(n.body||'')}</div><div class="s" style="font-size:12px">${new Date(n.at).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}</div></button>`).join('')+'<button class="ghost" id="notiClear">알림 모두 지우기</button>':'<div class="card s" style="text-align:center">아직 받은 알림이 없어요.</div>';
  const c=$('#notiClear');if(c)c.onclick=()=>{notes=[];saveNotes();drawNoti()};
}
function openNote(i){
  const n=notes[i];if(!n)return;n.read=true;saveNotes();
  if(n.kind==='msg'&&n.errand){openChat(n.errand);return}
  if(n.kind==='new'){go('find');return}
  go('list');
}
// 실시간 연결
let liveCh=null;
function startLive(){
  if(!sb)return;if(liveCh){sb.removeChannel(liveCh);liveCh=null}
  liveCh=sb.channel('live-'+(st.user?.id||'guest'))
    .on('postgres_changes',{event:'INSERT',schema:'public',table:'errands'},p=>{
      const e=p.new;if(!e||e.status!=='open')return;
      if(st.user&&e.user_id===st.user.id)return;
      const k=km(st.me,{lat:e.lat??HOME.lat,lng:e.lng??HOME.lng});
      if(k<=NEAR_KM)notify('new','근처에 새 부탁이 올라왔어요',`[${e.mode||''}] ${e.title} · ${kmTxt(k)} · ${won(e.fee||0)}`,e.id);
      loadErrands();
    });
  if(st.user){
    const me=st.user.id;
    liveCh.on('postgres_changes',{event:'UPDATE',schema:'public',table:'errands',filter:'user_id=eq.'+me},p=>{
      const e=p.new;if(e.status==='matched'&&e.helper_id)notify('match',`${e.helper_nickname||'이웃'} 님이 내 부탁을 맡았어요`,e.title,e.id);
      if(e.status==='done')notify('done','부탁이 완료됐어요',e.title,e.id);
      loadMine();
    }).on('postgres_changes',{event:'INSERT',schema:'public',table:'messages'},p=>{
      const m=p.new;if(!m||m.sender_id===me)return;
      if(chatErrand&&chatErrand.id===m.errand_id&&$('#s-chat').classList.contains('on'))return;
      notify('msg',`${m.sender_nickname||'이웃'} 님의 새 메시지`,m.body.slice(0,60),m.errand_id);
    });
  }
  liveCh.subscribe();
}
// ── 오늘의 명물 부탁 ───────────────────────────
// 운영자(관리자)가 고른 다른 동네 명물을 첫 화면 맨 위에 보여 주고,
// "나도 부탁하기"를 누르면 부탁 쓰기 화면에 가게·메뉴·가격을 미리 채워 줘요.
// 저장 공간에 명물이 하나도 없으면 아래 예시를 보여 줘요 (가게·가격은 진짜가 아니에요).
const SP_SAMPLE=[
 {id:'s0',region:'장성',shop:'○○떡집',menu:'찹쌀떡 1상자',price:10000,note:'상온 보관 돼서 부탁하기 좋아요'},
 {id:'s1',region:'광주 동구',shop:'○○제과',menu:'대표 빵 1봉지',price:8000,note:'아침에 나와서 오후면 떨어져요'},
 {id:'s2',region:'담양',shop:'○○한과',menu:'약과 1팩',price:12000,note:'선물용으로 좋아요'}];
st.sp=[];st.spAll=[];st.spPick=null;st.admin=false;st.spEdit=null;st.spPhoto=null;
const spList=()=>st.sp.length?st.sp.map(x=>({...x,real:true})):SP_SAMPLE;
const spCount=id=>st.remote.filter(e=>e.specialty_id===id).length;
function drawSp(){
  const d=new Date();$('#spDate').textContent=`${d.getMonth()+1}월 ${d.getDate()}일`;
  $('#spRow').innerHTML=spList().map(x=>{const n=x.real?spCount(x.id):0;
    return `<div class="card sp">${x.real&&photoOk(x.photo_url)?`<img class="sp-img" src="${esc(x.photo_url)}" alt="${esc(x.menu)} 사진" loading="lazy">`:`<div class="sp-img sp-noimg" aria-hidden="true">${esc(x.region.slice(0,2))}</div>`}
    <div class="sp-body"><div><span class="pill">${esc(x.region)}</span>${x.real?'':' <span class="pill n">예시</span>'}</div>
    <div class="s sp-shop">${esc(x.shop)}</div><div class="t">${esc(x.menu)}</div>
    ${x.note?`<div class="s sp-note">${esc(x.note)}</div>`:''}
    <div class="row sp-foot"><span class="money">${x.price!=null?'약 '+won(x.price):'가격 확인 필요'}</span>${n?`<span class="s">${n}명 부탁 중</span>`:''}</div>
    <button class="cta sp-btn" data-spreq="${esc(String(x.id))}">나도 부탁하기</button></div></div>`}).join('');
}
function drawSpBan(){
  const b=$('#spBan'),x=st.spPick;b.hidden=!x;if(!x)return;
  b.innerHTML=`<div class="row"><div class="grow"><div class="s">🔥 오늘의 명물 부탁</div><div class="t">${esc(x.region)} ${esc(x.shop)} · ${esc(x.menu)}</div><div class="s">가격은 가게 사정에 따라 달라질 수 있어요. 받는 곳·전달할 곳만 확인해 주세요.</div></div><button class="chip small-btn" data-spclear="1" aria-label="명물 부탁 취소">✕</button></div>`;
}
function askSpecialty(id){
  const x=spList().find(v=>String(v.id)===String(id));if(!x)return;
  st.spPick=x;st.mode=0;drawModeChips();
  st.pick=-1;st.step=0;st.stars=0;st.tags.clear();
  $('#what').value=`${x.shop}에서 ${x.menu} 사다 주세요`+(x.price!=null?` (약 ${won(x.price)})`:'');
  $('#from').value=`${x.region} ${x.shop}`.slice(0,100);
  drawSpBan();go('req');toast('명물 내용을 채워 뒀어요');
}
async function loadSp(){
  if(!sb){drawSp();return}
  const {data,error}=await sb.from('specialties').select('*').eq('active',true).order('sort').order('id').limit(10);
  if(error)console.warn('명물 불러오기 실패 (07_specialty.sql 실행 전이면 예시만 보여요)',error.message);
  st.sp=error?[]:(data||[]);drawSp();
}
async function checkAdmin(){
  st.admin=false;$('#spAdmBtn').hidden=true;
  if(!sb||!st.user)return;
  const {data,error}=await sb.rpc('is_admin');
  st.admin=!error&&data===true;$('#spAdmBtn').hidden=!st.admin;
}
// 관리자 화면
async function loadSpAll(){
  if(!st.admin){$('#spAdmList').innerHTML='<div class="card s">관리자만 볼 수 있어요.</div>';return}
  const {data,error}=await sb.from('specialties').select('*').order('sort').order('id').limit(100);
  if(error){$('#spAdmList').innerHTML=`<div class="card s">불러오지 못했어요: ${esc(error.message)}</div>`;return}
  st.spAll=data||[];drawSpAll();
}
function drawSpAll(){
  $('#spAdmCnt').textContent=st.spAll.length+'개';
  $('#spAdmList').innerHTML=st.spAll.length?st.spAll.map(x=>`<div class="card${x.active?'':' sp-off'}"><div class="row"><div class="grow"><div class="s">${esc(x.region)} · ${esc(x.shop)} · 순서 ${x.sort}</div><div class="t">${esc(x.menu)}</div><div class="s">${x.price!=null?'약 '+won(x.price):'가격 없음'}${x.active?'':' · 숨김'}</div></div></div>
    <div class="row" style="margin-top:8px;gap:8px;flex-wrap:wrap"><button class="chip small-btn" data-spedit="${x.id}">✏️ 고치기</button><button class="chip small-btn" data-sptoggle="${x.id}">${x.active?'🙈 숨기기':'👀 보이기'}</button><button class="chip small-btn" data-spdel="${x.id}">🗑 지우기</button></div></div>`).join('')
    :'<div class="card s" style="text-align:center">아직 올린 명물이 없어요. 위에서 첫 명물을 올려 보세요.</div>';
}
function resetSpForm(){
  st.spEdit=null;st.spPhoto=null;$('#spForm').reset();$('#spSort').value=0;$('#spActive').checked=true;
  $('#spPhotoPrev').textContent='📷 사진 추가하기';$('#spFormTtl').textContent='새 명물 올리기';$('#spReset').hidden=true;
}
function editSp(id){
  const x=st.spAll.find(v=>v.id===id);if(!x)return;
  st.spEdit=x;st.spPhoto=null;
  $('#spRegion').value=x.region;$('#spShop').value=x.shop;$('#spMenu').value=x.menu;$('#spPrice').value=x.price??'';
  $('#spNote').value=x.note||'';$('#spSort').value=x.sort;$('#spActive').checked=x.active;
  $('#spPhotoPrev').innerHTML=photoOk(x.photo_url)?`<img src="${esc(x.photo_url)}" alt="지금 사진"><span class="s">사진을 바꾸려면 누르세요</span>`:'📷 사진 추가하기';
  $('#spFormTtl').textContent='명물 고치기';$('#spReset').hidden=false;window.scrollTo(0,0);
}
async function toggleSp(id){
  const x=st.spAll.find(v=>v.id===id);if(!x)return;
  const {error}=await sb.from('specialties').update({active:!x.active}).eq('id',id);
  if(error){toast('바꾸지 못했어요: '+error.message);return}
  toast(x.active?'첫 화면에서 숨겼어요':'첫 화면에 보여요');loadSpAll();loadSp();
}
async function delSp(id){
  if(!confirm('이 명물을 지울까요? 숨기기만 하려면 취소하고 "숨기기"를 누르세요'))return;
  const {error}=await sb.from('specialties').delete().eq('id',id);
  if(error){toast('지우지 못했어요: '+error.message);return}
  if(st.spEdit?.id===id)resetSpForm();
  toast('지웠어요');loadSpAll();loadSp();
}
$('#spPhoto').onchange=e=>{
  const f=e.target.files[0];if(!f)return;
  if(!/^image\//.test(f.type)){toast('사진 파일만 올릴 수 있어요');return}
  st.spPhoto=f;$('#spPhotoPrev').innerHTML=`<img src="${URL.createObjectURL(f)}" alt="올릴 사진 미리보기"><span class="s">다른 사진으로 바꾸려면 다시 누르세요</span>`;
};
$('#spReset').onclick=resetSpForm;
$('#spForm').onsubmit=async e=>{
  e.preventDefault();if(!st.admin){toast('관리자만 올릴 수 있어요');return}
  const btn=$('#spSave');btn.disabled=true;
  const pr=$('#spPrice').value.trim();
  const row={region:$('#spRegion').value.trim().slice(0,30),shop:$('#spShop').value.trim().slice(0,50),menu:$('#spMenu').value.trim().slice(0,80),
    price:pr===''?null:Math.max(0,Math.round(+pr)),note:$('#spNote').value.trim().slice(0,120)||null,sort:Math.round(+$('#spSort').value||0),active:$('#spActive').checked};
  if(st.spPhoto){const url=await uploadPhoto(st.spPhoto);if(url)row.photo_url=url}
  const q=st.spEdit?sb.from('specialties').update(row).eq('id',st.spEdit.id):sb.from('specialties').insert(row);
  const {error}=await q;btn.disabled=false;
  if(error){toast('저장하지 못했어요: '+error.message);return}
  toast(st.spEdit?'고쳤어요':'명물을 올렸어요!');resetSpForm();loadSpAll();loadSp();
};
drawSp();

drawBadge();
if('serviceWorker' in navigator&&'Notification' in window&&Notification.permission==='granted')navigator.serviceWorker.register('sw.js').catch(()=>{});
if(sb){
  sb.auth.onAuthStateChange((_ev,session)=>setTimeout(()=>onUser(session?.user),0));
  loadErrands();loadSp();
}else onUser(null);
}

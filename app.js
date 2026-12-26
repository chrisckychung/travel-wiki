(() => {
const $ = (s, r = document) => r.querySelector(s), E = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const KEY = 'travel-wiki-v1', D = { big: 0, dark: 0, recent: [], done: {}, open: {}, pack: { c: 'ph', d: 5, who: [], ck: {}, add: {} }, med: [], air: { t: 't1', ck: {}, time: '', gate: '', first: 60 }, trip: { st: 1, d: {}, a: {} }, exp: { i: 0, c: 'KRW', k: 0, rt: {}, l: [] }, fam: { n: 4, nt: 3, air: '', room: '', rooms: 2, car: '', food: '', hs: [] }, my: { t: [], c: [], d: '' }, cv: { v: '500', f: 'PHP', t: 'KRW' }, dp: { v: '', c: 'PHP', n: 4, m: '', r: 10 } };
let S; try { const o = JSON.parse(localStorage.getItem(KEY)) || {}; S = { ...D, ...o, pack: { ...D.pack, ...o.pack }, air: { ...D.air, ...o.air }, trip: { ...D.trip, ...o.trip }, fam: { ...D.fam, ...o.fam }, exp: { ...structuredClone(D.exp), ...o.exp }, my: { ...structuredClone(D.my), ...o.my } }; } catch (e) { S = structuredClone(D); }
const BADM = '저장하지 못했어요. 휴대폰 저장 공간이나 비공개 모드를 확인해 주세요. 앱을 닫으면 방금 적은 것이 사라질 수 있어요.'; let BAD = 0;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); BAD = 0; return true; } catch (e) { BAD = 1; toast(BADM); return false; } };
const byId = id => C.find(c => c.id === id), app = $('#app');
const gmap = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const link = (u, t, cls = '') => `<a class="${cls}" href="${E(u)}" target="_blank" rel="noopener">${t}</a>`;
const mapBtn = (q, t = '구글 지도에서 보기') => link(gmap(q), `📍 ${t} <small>(인터넷 필요)</small>`, 'mp');
const TF = {"+63288569210": "+63 2-8856-9210", "+639178175703": "+63 917-817-5703", "+63322311516": "+63 32-231-1516", "+81642562345": "+81 6-4256-2345", "+819030500746": "+81 90-3050-0746", "+81927710461": "+81 92-771-0461", "+818029566736": "+81 80-2956-6736", "+818085882806": "+81 80-8588-2806", "+886227588320": "+886 2-2758-8320", "+886912069230": "+886 912-069-230", "+6624816000": "+66 2-481-6000", "+66819145803": "+66 81-914-5803", "+6562561188": "+65 6256-1188", "+6596543528": "+65 9654-3528", "+60342512336": "+60 3-4251-2336", "+60176238343": "+60 17-623-8343", "+6088206110": "+60 88-206-110", "+622129672580": "+62 21-2967-2580", "+62811852446": "+62 811-852-446", "+623619588040": "+62 361-9588-040", "+6732330248": "+673 233-0248", "+81334527611": "+81 3-3452-7611", "+81112180288": "+81 11-218-0288", "+81222212751": "+81 22-221-2751", "+81456214531": "+81 45-621-4531", "+817021535454": "+81 70-2153-5454", "+81334552601": "+81 3-3455-2601", "+81252555555": "+81 25-255-5555"}, tel = n => TF[n] || n, dial = n => n.replace(/[^+\d]/g, '');
const ext = b => b[2] ? `<p>${b[2]}</p>${src(null)}` : '';
const src = s => !s ? '<p class="src no">일반 여행 팁 · 자료로 확인하지 않은 내용</p>' : `<p class="src ok">근거 자료 · ${(Array.isArray(s[0]) ? s : [s]).map(x => link(x[1], E(x[0]))).join(', ')}</p>`;
const PART = '<p class="src no">나머지는 일반 여행 정보예요</p>';
const acc = (id, h, b, op) => `<details data-k="${id}" ${S.open[id] || op ? 'open' : ''}><summary>${h}</summary><div class="in">${b}</div></details>`;
const OLD = () => (Date.now() - new Date(CHECKED).getTime()) / 864e5 > 120;
const blog = () => `<a class="blog" href="https://blog.naver.com/chris_k_chung" target="_blank" rel="noopener"><b>방구석 AI 독학생의 디지털생활</b><small>블로그에서 무료 앱과 이야기를 더 보세요</small><i aria-hidden="true">›</i></a>`;
const HOWTO = '<p><b>아이폰</b> 사파리 공유 버튼 → 홈 화면에 추가<br><b>안드로이드</b> 크롬 메뉴 ⋮ → 홈 화면에 추가</p>';
const foot = h => `${h ? '' : blog()}<footer>${OLD() ? '<p class="note">자료를 확인한 지 오래됐어요. 인터넷이 될 때 앱을 다시 열어 새 자료를 받아 주세요.</p>' : ''}<p id="ofs" class="${OFOK ? 'ok' : ''}">${OFF}</p>${OFOK || !SWOK ? '' : '<button class="tx" data-a="off">다시 저장하기</button>'}<p>업데이트 기준일 <b>${CHECKED.replace(/-/g, '.')}</b></p><p>여행 정보는 바뀔 수 있어요. 출발 전에 공식 사이트를 꼭 확인해 주세요.</p><p>${link('https://www.0404.go.kr', '외교부 여행경보 보기', 'tx')}<button class="tx" data-a="set">글자 크기·화면</button></p></footer>`;
const top = (t, sub = '') => `<header class="hd"><button class="bk" data-a="back" aria-label="뒤로">‹</button><div><h1>${t}</h1>${sub ? `<p>${sub}</p>` : ''}</div></header>`;
const cards = l => `<div class="cs">${l.map(c => `<a class="cc" href="#/c/${c.id}"><span>${c.flag}</span><b>${c.ko}</b><small>${c.en}</small></a>`).join('')}</div>`;

/* ---- 첫 화면 ---- */
let Q = '', CT = null, OFF = '인터넷 없이 쓸 수 있게 저장하는 중이에요…', OFOK = false; const SWOK = 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost');
const SOSQ = /긴급|응급|경찰|구급|앰뷸|소방|신고|119|112|911|sos|대사관|영사|공관/i, ALQ = /경보|출국권고|여행금지|여행자제|여행자세|여행유의|위험|안전|전쟁/, SIQ = /감기|아프|아플|아파|병원|약국|의원|배탈|설사|두통|몸살|진단서/;
/* 나라 이름을 찾아 떼어 내요. "필리핀경찰", "중국 일본"도 알아들어요 */
const NMS = C.flatMap(c => [c.ko, ...c.alias.split(' ')].map(w => [norm(w), c])).filter(x => x[0].length > 1 && /[가-힣]/.test(x[0]) && !/신혼여행/.test(x[0])).sort((a, b) => b[0].length - a[0].length);
function named(q) { let k = norm(q); const l = []; NMS.forEach(([w, c]) => { if (k.includes(w)) { k = k.replace(w, ' '); if (!l.includes(c)) l.push(c); } }); return [l, k.trim()]; }
function results() {
  if (!norm(Q)) return ''; const [nc, rest] = named(Q), r = searchAll(Q, C, TOPICS); let nh = '';
  if (nc.length) { const li = (h, i, t, m) => `<li><a href="#/${h}"><span>${i}</span><b>${t}</b><small>${m}</small></a></li>`;
    if (SOSQ.test(rest)) nh += nc.map(c => li('sos/' + c.id, '🚨', c.ko + ' 긴급 전화·대사관', '경찰, 구급차, 우리나라 공관')).join('');
    if (ALQ.test(rest)) nh += nc.map(c => li('c/' + c.id, '⚠️', c.ko + ' 여행경보', '나라 화면 위쪽에 있어요')).join('');
    if (SIQ.test(rest)) nh += nc.map(c => li('sick/' + c.id, '🤒', c.ko + '에서 가볍게 아플 때', '약국, 의원, 보험 서류')).join('');
    if (/준비물|짐|챙길/.test(rest) && !r.ct.length) nc.forEach(c => r.ct.push([c, 'pack']));
    if (rest && !r.ct.length) searchAll(rest, [], TOPICS).t.forEach(t => nc.forEach(c => r.ct.push([c, t])));
    nc.forEach(c => { if (!r.c.some(x => x[0] === c)) r.c.push([c, '']); });
  } else if (SOSQ.test(Q)) nh = `<li class="nt"><p>긴급 전화는 나라마다 달라요. <b>나라 이름을 함께 적어요.</b> 예: 필리핀 경찰</p></li>` + S.recent.map(byId).map(c => `<li><a href="#/sos/${c.id}"><span>🚨</span><b>${c.ko} 긴급 전화·대사관</b><small>최근에 본 나라</small></a></li>`).join('');
  const ah = /경보|출국권고|자제|자세|유의|위험|안전|전쟁|금지/.test(Q) ? '<li><a href="#/alert"><span>⚠️</span><b>외교부 여행경보</b><small>나라별로 모아 보기</small></a></li>' : '';
  const vh = /담배|흡연|벌금|껌|법/.test(Q) ? '<li><a href="#/dont"><span>🚭</span><b>전자담배, 가져가도 될까요?</b><small>나라별로 모아 보기</small></a></li>' : '';
  const kh = /감기|아프(?!리)|아플|아파|병원|약국|의원|배탈|설사|두통|몸살|보험|진단서|상비약/.test(Q) ? '<li><a href="#/sick"><span>🤒</span><b>가볍게 아플 때</b><small>약국, 의원, 보험 서류</small></a></li>' : '';
  const bh = /국경|육로|버스|유로스타|입국심사/.test(Q) ? '<li><a href="#/bord"><span>🛂</span><b>국경 넘는 방법</b><small>버스·기차·배로 나라 옮기기</small></a></li>' : '';
  const eh = /경비|가계부|지출|환율|돈 ?기록|쓴 ?돈|예산/.test(Q) ? '<li><a href="#/exp"><span>🧾</span><b>여행 경비 기록</b><small>쓴 돈을 돈 종류별로 모으기</small></a></li>' : '';
  const yh = /나의 ?여행|내 ?여행|담은|찜/.test(Q) ? '<li><a href="#/my"><span>⭐</span><b>나의 여행</b><small>고른 코스, 갈 나라, 경비, 짐 모아 보기</small></a></li>' : '';
  const oh = /오프라인|구글 ?지도|구글 ?번역|번역|지도 ?받|인터넷 ?없/.test(Q) ? '<li><a href="#/offl"><span>📥</span><b>지도와 번역 미리 받기</b><small>인터넷 없이 쓰는 방법</small></a></li>' : '';
  const xh = /환율|환전|원화|계산기/.test(Q) ? '<li><a href="#/fx"><span>💱</span><b>환율 계산기</b><small>페소, 달러, 엔을 원으로 바꿔 보기</small></a></li>' : '';
  const dh = /더치|나눠 ?내|n빵|엔빵|정산|이체|계산기/i.test(Q) ? '<li><a href="#/fx/split"><span>🍽️</span><b>더치페이 계산</b><small>한 사람 몫을 현지 돈과 원화로</small></a></li>' : '';
  const mh = xh + dh + yh + oh + nh + ah + vh + kh + bh + eh + (/공짜|무료|유료|자릿세|세금|봉사료|메뉴판|팁|물값|이용료/.test(Q) ? '<li><a href="#/money"><span>💸</span><b>메뉴판 값보다 더 내는 나라</b><small>세금·봉사료·팁 비교</small></a></li>' : '');
  if (!r.c.length && !r.t.length && !r.x.length && !r.ct.length && !tripHits().length && !mh) return `<p class="em"><b>“${E(Q)}”</b> 검색 결과가 없어요.<br>나라 이름이나 짧은 낱말로 찾아보세요. 예: 태국 팁<br>급한 일이면 위의 영사콜센터를 눌러요.</p>`;
  return `<ul class="rs">${mh}${/배낭|일주|효도|부모님|가족|친척|코스|루트|크루즈|연인|커플|신혼|허니문/.test(Q) ? tripLi() : ''}${r.ct.map(([c, t]) => `<li><a href="#/${t === 'pack' ? 'pack/' + c.id : 'c/' + c.id + '/' + t}"><span>${c.flag}</span><b>${c.ko} ${t === 'pack' ? '짐 싸기' : TOPICS[t][1]}</b></a></li>`).join('')}${r.c.map(([c, ct]) => `<li><a href="#/c/${c.id}"><span>${c.flag}</span><b>${c.ko}</b><small>${ct ? E(ct) + ' · ' : ''}${c.en}</small></a></li>`).join('')}${r.t.map(t => `<li><a href="#/t/${t}"><span>${TOPICS[t][0]}</span><b>${TOPICS[t][1]}</b><small>모든 나라 한 번에 보기</small></a></li>`).join('')}${r.x.map(([c, i, n, k]) => `<li><a href="#/c/${c.id}/${k}"><span>${i}</span><b>${E(n)}</b><small>${c.ko}</small></a></li>`).join('')}${/배낭|일주|효도|부모님|가족|친척|코스|루트|크루즈|연인|커플|신혼|허니문/.test(Q) ? '' : tripLi()}</ul>`;
}
const tripLi = () => tripHits().map(t => `<li><a href="#/${t[0]}" ${t[4] ? `data-a="topen" data-v="${t[4]}"` : ''}><span>${t[1]}</span><b>${t[2]}</b><small>${t[4] ? ({ 'trip/old': '부모님 여행', 'trip/love': '연인 여행', 'trip/cru': '크루즈' }[t[0]] || '가족 여행') : '배낭여행'}</small></a></li>`).join('');
/* 구글 앱 설치 화면으로 바로 가요. 휴대폰에 맞는 가게만 보여요 */
const STORE = { m: ['구글 지도', '585027354', 'maps'], t: ['구글 번역', '414706506', 'translate'] };
const inst = k => { const [n, i, g] = STORE[k], a = `https://apps.apple.com/kr/app/id${i}`, p = `https://play.google.com/store/apps/details?id=com.google.android.apps.${g}`, u = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(u) || (/Mac/.test(u) && navigator.maxTouchPoints > 1); return ios ? link(a, `⬇️ ${n} 설치하기`, 'bt') : /Android/.test(u) ? link(p, `⬇️ ${n} 설치하기`, 'bt') : link(a, `⬇️ ${n} (아이폰)`, 'bt') + link(p, `⬇️ ${n} (안드로이드)`, 'bt'); };
function home() {
  const m = new Date().getMonth(), rs = S.recent.map(byId).filter(Boolean), regs = REGIONS.filter(r => C.some(c => c.r.includes(r[0])));
  return `${blog()}<header class="hero"><h1>Travel-wiki</h1><p>직접 확인해서 정리하는 나라별 여행 사전</p>
  <label class="sr" for="q">나라·도시·낱말 검색</label><div class="sb"><input id="q" type="search" autocomplete="off" placeholder="필리핀, 발리, 콘센트…" value="${E(Q)}"></div><div id="rs">${results()}</div></header>
  <nav class="rg" aria-label="지역">${regs.map(r => `<a href="#/r/${r[0]}">${r[1]}</a>`).join('')}</nav>
  ${rs.length ? `<h2>최근에 본 나라</h2>${cards(rs)}` : ''}
  <h2>여행 코스</h2><div class="tc"><a href="#/trip/bag"><span>🎒</span><b>배낭여행</b><small>동남아·유럽·아프리카·남미·세계 일주</small></a><a href="#/trip/old"><span>💐</span><b>부모님과</b><small>계절별 효도여행</small></a><a href="#/trip/love"><span>💕</span><b>연인과</b><small>주말부터 먼 여행까지</small></a><a href="#/trip/fam"><span>👨‍👩‍👧‍👦</span><b>온 가족</b><small>친척까지 함께</small></a><a href="#/trip/cru"><span>🚢</span><b>크루즈</b><small>한국에서 출발하는 배</small></a></div>
  <h2>${m + 1}월 추천 여행지</h2>${recs(m)}<p class="rt"><a href="#/rec/${(m + 1) % 12}">다른 달 보기 ›</a></p>
  <section class="ofl"><h2>인터넷이 없어도 돼요</h2><p>나라 정보, 여행 코스, 짐 목록, 긴급 전화번호, 탑승 알림은 비행기 안이나 인터넷이 없는 곳에서도 볼 수 있어요.</p><p><b>떠나기 전에 해 두세요.</b></p><ul><li>이 앱을 <b>홈 화면에 추가</b>하고, 인터넷이 될 때 홈 화면에서 한 번 열기${HOWTO}</li></ul><h3>🗺️ 오프라인 지도</h3><p>구글 지도 앱에서 갈 도시를 미리 받아요.</p><div class="bs">${inst('m')}<a class="bt ln" href="#/offl/map">받는 방법 보기</a></div><h3>💬 번역 언어 파일</h3><p>구글 번역 앱에서 그 나라 말을 미리 받아요.</p><div class="bs">${inst('t')}<a class="bt ln" href="#/offl/tr">받는 방법 보기</a></div><p class="hint">지도와 공식 사이트 버튼은 인터넷이 필요해요.</p></section>
  <a class="mny al2" href="#/alert"><b>⚠️ 외교부 여행경보</b><span>가기 전에 꼭 봐요. 지금 가면 안 되는 나라와 지역이 있어요</span></a>
  <a class="mny" href="#/sick"><b>🤒 가볍게 아플 때</b><span>감기나 배탈이 나면 어디로 가고, 얼마를 내고, 어떤 서류를 받는지 봐요</span></a>
  <a class="mny" href="#/exp"><b>🧾 여행 경비 기록</b><span>쓴 돈을 적으면 페소, 원처럼 돈마다 따로 모아 줘요. 인터넷이 없어도 돼요</span></a>
  <a class="mny" href="#/bord"><b>🛂 국경 넘는 방법</b><span>버스, 기차, 배로 나라를 옮길 때 순서와 조심할 것</span></a>
  <a class="mny" href="#/dont"><b>🚭 전자담배, 가져가도 될까요?</b><span>가지고만 있어도 벌금인 나라가 많아요</span></a>
  <a class="mny" href="#/money"><b>💸 메뉴판 값보다 더 나와요</b><span>세금과 봉사료가 따로 붙는 나라, 팁을 줘야 하는 나라를 비교해요</span></a>
  <h2>나라 전체 <small>ㄱㄴㄷ 순</small></h2>${cards([...C].sort((a, b) => a.ko.localeCompare(b.ko, 'ko')))}
  <h2>낱말로 찾기</h2><nav class="wd">${Object.keys(TOPICS).map(t => `<a href="#/t/${t}">${TOPICS[t][0]} ${TOPICS[t][1]}</a>`).join('')}</nav>${foot(1)}`;
}
const recs = m => `<div class="rec">${REC[m].map(r => `<article><p class="tg ${r[2] === 'f' ? 'fe' : ''}">${r[2] === 'f' ? '축제' : '날씨 좋음'}</p><h3>${r[0]} ${r[1]}</h3><p>${r[3]}</p><p class="bad">아쉬운 점: ${r[4]}</p>${r[5] ? `<a href="#/c/${r[5]}">${byId(r[5]).ko} 보기 ›</a>` : '<span class="soon">나라 설명은 준비 중</span>'}</article>`).join('')}</div>`;
const recPage = m => `${top('이달의 추천 여행지')}<div class="mn"><a href="#/rec/${(m + 11) % 12}" aria-label="이전 달">‹</a><b>${m + 1}월</b><a href="#/rec/${(m + 1) % 12}" aria-label="다음 달">›</a></div>${recs(m)}<p class="hint">축제 날짜는 해마다 달라져요. 예약하기 전에 공식 일정을 확인해 주세요. 날씨는 보통 그 무렵의 모습이에요.</p>${foot()}`;
const region = id => { const r = REGIONS.find(x => x[0] === id); return r ? `${top(r[1])}${r[2] ? `<p class="note">${r[2]}</p>` : ''}${cards(C.filter(c => c.r.includes(id)))}${foot()}` : home(); };
const topic = t => TOPICS[t] ? `${top(TOPICS[t][0] + ' ' + TOPICS[t][1], '나라마다 어떻게 다른지 한 번에 봐요')}${C.map(c => `<section class="tp"><h3><a href="#/c/${c.id}/${t}">${c.flag} ${c.ko}</a></h3><p>${c.b[t][0]}</p>${src(c.b[t][1])}${ext(c.b[t])}</section>`).join('')}${foot()}` : home();

/* ---- 나라 ---- */
const ck = (id, t) => `<button class="ck" data-a="done" data-v="${E(id)}" aria-pressed="${!!S.done[id]}">${S.done[id] ? '✓ ' : ''}${t}</button>`;
/* ---- 공짜가 아닌 것·팁 ---- */
const s1 = s => s ? ' ' + (Array.isArray(s[0]) ? s : [s]).map(x => `<a class="ck1" href="${x[1]}" target="_blank" rel="noopener" aria-label="자료 확인: ${x[0]}">✓ 자료</a>`).join(' ') : '';
const rg = v => v[0] === v[1] ? '약 ' + v[0] : v[0] + '~' + v[1], TL = ['팁 문화가 없어요', '팁 문화가 있어요', '팁은 선택이에요', '봉사료가 계산서에 들어 있는 곳이 많아요'];
const hund = o => !o.n ? '' : `<div class="hd1"><span>메뉴판에 <b>100</b></span><i aria-hidden="true">→</i><span>실제로 <b>${o.n[0] === 100 && o.n[1] === 100 ? '100 그대로' : o.n[0] === 100 ? '100' : rg(o.n)}</b>${o.n[0] === 100 && o.n[1] > 100 ? `<small>더 받는 식당은 ${o.n[1]}까지</small>` : ''}${o.t ? `<small>팁까지 ${rg(o.t)}</small>` : ''}</span></div>`;
function tipBox(id) { const t = TIP[id]; return !t ? '' : `<p class="tl${t[0]}"><b>${TL[t[0]]}</b></p>${t[1] ? `<div class="t3"><div><small>불만족</small><b>${t[1][0]}</b></div><div><small>보통</small><b>${t[1][1]}</b></div><div><small>만족</small><b>${t[1][2]}</b></div></div>${t[0] === 3 ? '<p class="hint">계산서에 봉사료가 이미 있으면 더 주지 않아도 돼요.</p>' : ''}<p class="hint">식당 음식값 기준의 대략적인 눈금이에요. 정해진 규칙은 아니에요.</p>` : ''}`; }
function costBox(c) {
  const o = COST[c.id]; if (!o) return ''; const li = l => `<ul>${l.map(x => Array.isArray(x) ? `<li>${x[0]}${s1(x[1])}</li>` : `<li>${x}</li>`).join('')}</ul>`;
  return `<section class="cost"><h2>💸 공짜가 아니에요</h2>${hund(o)}${o.nt ? `<p>${o.nt}${s1(o.ns)}</p>` : ''}
  ${o.pay.length ? `<h3>돈을 내요</h3>${li(o.pay)}` : ''}${o.add.length ? `<h3>값에 더 붙어요</h3>${li(o.add)}` : ''}${o.free.length ? `<h3 class="fr">공짜로 받아요</h3>${li(o.free)}` : ''}
  <h3>팁</h3>${tipBox(c.id)}<p class="hint">‘✓ 자료’를 누르면 확인한 곳이 열려요. 값은 가게마다 다르고 바뀔 수 있어요.</p><a href="#/money">다른 나라와 비교하기 ›</a></section>`;
}
const vb = v => `<span class="av v${v === '?' ? 'S' : v}">${VL[v]}</span>`;
function chgBox(c) { const d = c.chg; return d ? `<section class="cost"><h2>🆕 ${d.t}</h2><p class="hint">${d.d}에 확인했어요. ‘예정’은 바뀔 수 있으니 떠나기 전에 다시 확인해요.</p><ul>${d.l.map(x => `<li><b>${x[0]}</b><br>${x[1]}${s1(x[2])}</li>`).join('')}</ul></section>` : ''; }
const VNO = '여행자가 얼마나 가져갈 수 있는지 적힌 공식 안내는 아직 못 찾았어요. 떠나기 전에 그 나라 세관이나 대사관에 확인해요.', vOff = s => (Array.isArray(s[0]) ? s : [s]).some(x => /tulli|tga\.gov|lawphil/.test(x[1]));
function dontBox(c) { const d = DONT[c.id]; if (!d) return ''; return `<section class="cost"><h2>🚫 여기서는 안 돼요</h2><p class="hint">한국에서는 괜찮거나 그냥 넘어가는 일이라 모르고 어기기 쉬운 것들이에요.</p>
  <h3>전자담배 ${vb(d[0])}</h3><p>${d[1]}${s1(d[2])}</p>${d[0] === 'O' && !vOff(d[2]) ? `<p class="hint">${VNO}</p>` : ''}${d[3].length ? `<h3>벌금을 내거나 문제가 돼요</h3><ul>${d[3].map(x => Array.isArray(x) ? `<li>${x[0]}${s1(x[1])}</li>` : `<li>${x}</li>`).join('')}</ul>` : ''}
  <p class="hint">규정은 자주 바뀌니 떠나기 전에 다시 확인해요.</p><a href="#/dont">전자담배, 나라별로 모아 보기 ›</a></section>`; }
function dontPage() { return `${top('🚭 전자담배, 가져가도 될까요?', '기기, 액상, 가열 담배를 챙기기 전에 봐요')}<p class="note">가져가면 안 되는 나라에서 <b>비행기만 갈아타도</b> 짐 검사에서 문제가 될 수 있어요. 홍콩은 입국하지 않고 공항 안에서만 갈아타면 괜찮아요. 다른 나라도 같다고 생각하지 말고 미리 확인해요. 전자담배는 부치는 짐에 넣지 않아요.</p>${[['X', '가져가면 안 돼요'], ['S', '규정이 엄격하거나 자료마다 달라요'], ['O', '막는 규정은 못 찾았어요']].map(([k, t]) => `<h2>${t}</h2>${k === 'O' ? `<p class="hint">${VNO}</p>` : ''}<ul class="mr">${C.filter(c => DONT[c.id] && (DONT[c.id][0] === k || (k === 'S' && DONT[c.id][0] === '?'))).map(c => `<li><a href="#/c/${c.id}"><span>${c.flag} <b>${c.ko}</b><small>${DONT[c.id][1]}</small></span></a></li>`).join('')}</ul>`).join('')}${foot()}`; }
function moneyPage() {
  const l = C.filter(c => COST[c.id] && COST[c.id].n), top1 = c => (COST[c.id].t || COST[c.id].n)[1], row = c => { const o = COST[c.id]; return `<li><a href="#/c/${c.id}"><span>${c.flag} <b>${c.ko}</b><small>${TL[TIP[c.id][0]]}</small></span><span class="nn"><b>${o.n[0] === 100 && o.n[1] > 100 ? '100' : rg(o.n)}</b>${o.n[0] === 100 && o.n[1] > 100 ? `<small>식당에 따라 ${o.n[1]}까지</small>` : ''}${o.t ? `<small>팁까지 ${rg(o.t)}</small>` : ''}</span></a></li>`; };
  const some = c => !COST[c.id].t && COST[c.id].n[0] === 100 && COST[c.id].n[1] > 100, more = l.filter(c => top1(c) > 100 && !some(c)).sort((a, b) => top1(b) - top1(a)), same = l.filter(c => top1(c) === 100), rest = C.filter(c => COST[c.id] && !COST[c.id].n);
  return `${top('💸 메뉴판 값보다 더 나와요', '메뉴판에 100이라고 적혀 있을 때 실제로 내는 돈이에요')}<h2>더 내는 나라</h2><ul class="mr">${more.map(row).join('')}</ul><p class="hint">식당과 지역에 따라 달라요. 기준은 나라를 누르면 볼 수 있어요.</p>
  <h2>적힌 값 그대로인 편</h2><p class="hint">물이나 빵, 자릿세는 따로 낼 수 있어요.</p><ul class="mr">${same.map(row).join('')}</ul>
  <h2>식당마다 달라요</h2><p class="hint">작은 식당은 적힌 값 그대로인 곳이 많아요. 봉사료나 세금을 더 받는 식당이 있어요.</p><ul class="mr">${l.filter(some).map(row).join('')}${rest.map(c => `<li><a href="#/c/${c.id}"><span>${c.flag} <b>${c.ko}</b><small>${COST[c.id].nt || TL[TIP[c.id][0]]}</small></span></a></li>`).join('')}</ul>${foot()}`;
}
function block(c, k) {
  const id = c.id + '/' + k;
  if (k === 'food') return acc(id, '🍜 이 나라 음식·음료', `<p class="hint">🌶️ 표시가 많을수록 처음 먹는 사람에게 낯설어요. 매운 정도나 안전한 정도가 아니에요. 날생선과 덜 익힌 고기는 탈이 날 수 있으니 아이, 어르신, 임신부는 익힌 음식을 골라요. 현지 이름을 직원에게 보여 주세요.</p>${c.food.map(f => `<div class="it"><h4>${f[0]} <span aria-label="도전 난이도 ${f[3]}단계">${'🌶️'.repeat(f[3])}</span></h4><p class="lo" lang="und">${f[1]}</p><p>${f[2]}</p><div class="rw">${ck(id + '/' + f[0], '먹어봤어요')}${mapBtn(f[1] + ' restaurant', '근처 식당')}</div></div>`).join('')}${src(c.fs)}${c.fp ? PART : ''}`);
  if (k === 'place' && !c.place.length) return '';
  if (k === 'place') return acc(id, '📍 가 볼 만한 곳', `${c.place.map(p => `<div class="it"><h4>${p[0]}</h4><p>${p[2]}</p><div class="rw">${ck(id + '/' + p[0], '가봤어요')}${mapBtn(p[1], '지도')}</div></div>`).join('')}${src(c.ps)}${c.pp ? PART : ''}`);
  if (k === 'hello') return acc(id, '💬 기본 인사 다섯 마디', `<table>${c.hello.map(h => `<tr><th>${h[0]}</th><td><b dir="auto" class="lo">${h[1]}</b><br>${h[2]}</td></tr>`).join('')}</table><p class="hint">한글 발음은 비슷하게 적은 거예요. 원어민이 검수한 것은 아니니, 글자를 보여 주면 더 정확해요.</p>${c.hnote ? `<p class="hint">${c.hnote}</p>` : ''}`);
  const b = c.b[k], T = TOPICS[k];
  return acc(id, T[0] + ' ' + T[1], `${k === 'tip' ? tipBox(c.id) : ''}<p>${b[0]}</p>${k === 'entry' && c.form ? `<div class="bs">${link(c.form[1], c.form[0] + ' 공식 사이트', 'bt ln')}</div>` : ''}${k === 'ride' ? `<div class="rw">${ck(id, '타봤어요')}</div>` : ''}${src(b[1])}${ext(b)}${k === 'plug' ? '<p class="hint">같은 나라도 건물마다 모양이 달라요. 안 들어가면 억지로 꽂지 말고 어댑터를 써요. 어댑터는 전압을 바꿔 주지 않으니 기기에 100~240V라고 적혀 있는지 봐요.</p>' : ''}${k === 'gift' ? '<p><a href="#/air/back">한국에 가져올 때 면세와 검역 보기 ›</a></p>' : ''}`);
}
/* ---- 가볍게 아플 때 ---- */
const SG = [['go', '어디로 가나요'], ['book', '예약해야 하나요'], ['cost', '얼마나 내나요'], ['night', '밤이나 주말에는'], ['med', '약'], ['tip', '알아 둘 것']], NOK = '<p class="nk">❓ 아직 확인하지 못했어요. 병원, 약국이나 보험사에 꼭 물어보세요.</p>';
const KI = [['삼성화재', 'https://www.samsungfire.com/insurance/html/travel/travel_insurance_info_18.html'], ['KB의 생각', 'https://kbthink.com/insurance/trend/travel-insurance.html']];
const sickSay = id => { const l = SAYL[id] ? [SAY[SAYL[id]], SAY.en] : [SAY.en]; return `<h2>직원에게 보여 주세요</h2>${l.map((x, n) => acc('say/' + (n || !SAYL[id] ? 'en' : SAYL[id]), '💬 ' + x[0], `<ul class="sy">${SAYK.map((k, i) => `<li><small>${k}</small><b lang="und">${x[i + 1]}</b></li>`).join('')}</ul>`, !n)).join('')}<label class="fl">약 알레르기가 있으면 약 이름을 영어로 적어요<input id="alg" type="text" maxlength="80" autocomplete="off" placeholder="예: penicillin" value="${E(S.alg || '')}"></label><p class="sy"><b lang="en" id="algo">${algT()}</b></p><p class="hint">약 이름은 이 휴대폰에만 저장돼요. 이름을 모르면 약사나 의사에게 꼭 말해요. 원어민이 검수한 문장은 아니에요.${SAYL[id] ? '' : ' 이 나라 말 문장은 아직 없어서 영어로 보여 줘요.'}</p>`; };
const algT = () => S.alg ? 'I am allergic to: ' + E(S.alg) : '';
function sick(c) { const o = SICK[c.id];
  return `${top('🤒 ' + c.ko + '에서 가볍게 아플 때')}<p class="note">📅 <b>${o ? o.d + '에 찾은 자료예요. 못 찾은 것은 ‘확인 전’이라고 적었어요.' : '이 나라 병원 정보는 아직 확인 전이에요.'}</b> 진료비는 찾은 곳의 예라서 병원마다 달라요. 문 여는 시간과 약 규정도 바뀔 수 있어요. 가기 전에 병원이나 약국에 한 번 더 확인하세요.</p>
  <section class="al hi"><h2>이러면 바로 구급차를 불러요</h2><p>가슴이 아파요 · 숨쉬기 힘들어요 · 갑자기 얼굴이나 팔다리 한쪽에 힘이 빠져요 · 말이 어눌해져요 · 정신을 잃었어요 · 온몸을 떨며 발작해요 · 피가 멈추지 않아요 · 크게 다쳤어요</p><p><b>보험사 전화나 돈 걱정보다 치료를 먼저 받아요.</b></p>${src(['호주 정부 건강 안내', 'https://www.healthdirect.gov.au/healthcare-and-services/emergency-and-urgent-care/calling-triple-zero'])}<a class="sos" href="#/sos/${c.id}">🚨 ${c.ko} 긴급 전화</a></section>
  <h2>이 순서로 해요</h2><ol class="st"><li>한국에서 챙겨 온 약을 설명서대로 먹어요.</li><li>약이 없거나 모자라면 약국에 가요.</li><li>며칠 지나도 안 낫거나 심해지면 의원에 가요. 급하지 않으면 가기 전에 보험사에 먼저 전화해요.</li><li>병원을 나오기 전에 보험 서류를 받아요.</li></ol><h2>이럴 때는 이렇게 해요</h2><ul class="sy"><li><b>설사해요</b><br>끓이거나 병에 든 물과 약국에서 파는 경구 수액(ORS)을 자주 마셔요. 피가 섞이거나 열이 함께 나면 지사제만 먹고 버티지 말고 병원에 가요. 아이와 어르신은 더 빨리 가요.${s1(['미국 질병통제예방센터', 'https://www.cdc.gov/yellow-book/hcp/preparing-international-travelers/travelers-diarrhea.html'])}</li><li><b>모기가 많은 나라에서 열이 나요</b><br>바로 병원에 가요. 뎅기열일 수 있으니 아스피린과 이부프로펜은 먹지 않아요. 열이 내린 뒤에도 배가 많이 아프거나 자꾸 토하거나 피가 나면 바로 응급실에 가요.${s1(['미국 질병통제예방센터 뎅기열', 'https://www.cdc.gov/dengue/treatment/'])}</li><li><b>한국에 돌아온 뒤 열이 나요</b><br>말라리아는 몇 달 뒤에 나타나기도 해요. 예방약을 먹었어도 바로 병원에 가서 다녀온 나라와 날짜를 말해요.${s1(['미국 질병통제예방센터 말라리아', 'https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/malaria.html'])}</li><li><b>동물에게 물리거나 긁혔어요</b><br>비누와 흐르는 물로 15분 넘게 씻고 바로 병원에 가요. 상처가 작아도 가요.${s1(['세계보건기구 광견병', 'https://www.who.int/news-room/fact-sheets/detail/rabies'])}</li></ul>
  <h2>${c.flag} ${c.ko}에서는</h2>${o ? SG.map(([k, t]) => o[k].length ? `<section class="sk"><h3>${t}</h3><ul>${o[k].map(x => Array.isArray(x) ? `<li>${x[0]}${s1(x[1])}</li>` : `<li>${x}<br><small>❓ 확인 전이에요. 병원이나 보험사에 다시 물어보세요.</small></li>`).join('')}</ul></section>` : /go|book|cost/.test(k) ? `<section class="sk"><h3>${t}</h3>${NOK}</section>` : '').join('') : NOK}
  ${o && o.ln ? `<div class="bs">${o.ln.map(x => link(x[1], x[0], 'bt ln')).join('')}</div>` : ''}
  <div class="rw">${mapBtn('pharmacy near me', '가까운 약국')}${mapBtn('clinic near me', '가까운 의원')}</div><p class="hint">약 먹는 양은 나이와 몸 상태에 따라 달라요. 약사에게 물어보세요.</p><p><a href="#/c/${c.id}/health">${c.ko}에서 조심할 병 보기 ›</a></p>
  ${sickSay(c.id)}
  <h2>보험금은 이렇게 받아요</h2><p>가벼운 진료는 보통 <b>내 돈으로 먼저 내고 한국에 와서 청구해요.</b> 큰 치료나 입원은 병원비를 내기 전에 보험사에 전화해요. 병원에 대신 내 주는 보험도 있어요.</p><p>한국에 돌아오면 서류를 다시 받기 어려워요. <b>병원을 나오기 전에 꼭 받아요.</b></p><ul class="sy">${PAPER.map(x => `<li><small>${x[0]} · ${x[2]}</small><b lang="en">${x[1]}</b></li>`).join('')}</ul>${src(KI)}<p class="hint">보험마다 필요한 서류가 달라요. 서류를 떼는 데 돈을 받는 병원도 있으니 어떤 서류가 필요한지 보험사에 먼저 물어봐요. 떠나기 전에 보험사 24시간 전화번호를 저장해 두세요.</p>${foot()}`; }
function sickPage() { const row = c => `<li><a href="#/sick/${c.id}"><span>${c.flag} <b>${c.ko}</b></span></a></li>`; return `${top('🤒 가볍게 아플 때', '감기, 배탈처럼 흔한 병에 걸렸을 때 봐요')}<h2>떠나기 전에 챙겨요</h2><p>감기약, 해열진통제, 지사제, 소화제, 알레르기약, 밴드를 챙겨요. 먹어 본 약이 제일 마음이 놓여요.</p><p class="note"><b>한국 감기약도 나라에 따라 못 가져가요.</b> 약은 원래 상자에 담고 성분을 확인해요. 처방약은 영문 처방전도 챙겨요.</p><h2>병원 정보를 확인한 나라</h2><ul class="mr">${C.filter(c => SICK[c.id]).map(row).join('')}</ul><h2>아직 확인 전인 나라</h2><p class="hint">하는 순서, 보여 주는 문장, 보험 서류는 볼 수 있어요.</p><ul class="mr">${C.filter(c => !SICK[c.id]).map(row).join('')}</ul>${foot()}`; }
/* ---- 외교부 여행경보 ---- */
const alU = n => `https://0404.go.kr/ntnSafetyInfo/${n}/detail`, alB = l => [...l].map(x => `<span class="av a${x}">${ALV[x]}</span>`).join('');
function alertBox(id) { const a = ALERT[id]; if (!a) return ''; const hi = /[S34]/.test(a[0]);
  return `<section class="al${hi ? ' hi' : ''}"><h2>외교부 여행경보</h2>${a[0] ? `<p>${alB(a[0])}</p>${a[2] ? `<p>${a[2]}</p>` : a[0] === '1' ? '<p>전 지역이 여행유의예요. 가도 되지만 조심하라는 뜻이에요.</p>' : ''}` : '<p>지금 나온 여행경보가 없어요.</p>'}${/4/.test(a[0]) ? '<p><b>여행금지 지역에 허가 없이 들어가면 처벌받아요.</b></p>' : ''}<p class="hint">${ALD} 기준이에요. 갑자기 바뀔 수 있으니 떠나기 전에 다시 봐요.</p>${src([[`외교부 해외안전여행 ${byId(id).ko}`, alU(a[1])], ...(a[3] ? (Array.isArray(a[3][0]) ? a[3] : [a[3]]) : [])])}<a href="#/alert">나라별 여행경보 모아 보기 ›</a></section>`; }
function alertPage() { const g = [['전 지역이 출국권고 이상이에요', c => !/[12S]/.test(ALERT[c.id][0]) && /[34]/.test(ALERT[c.id][0]) && c.id !== 'jp'], ['일부 지역에 높은 경보가 있어요', c => /[S34]/.test(ALERT[c.id][0])], ['여행유의·여행자제', c => ALERT[c.id][0]], ['경보가 없어요', () => 1]], done = {};
  return `${top('⚠️ 외교부 여행경보', ALD + ' 기준이에요')}${g.map(([t, f]) => { const l = C.filter(c => ALERT[c.id] && !done[c.id] && f(c)); l.forEach(c => done[c.id] = 1); return `<h2>${t}</h2><ul class="mr">${l.map(c => `<li><a href="#/c/${c.id}"><span>${c.flag} <b>${c.ko}</b></span><span class="nn">${alB(ALERT[c.id][0])}</span></a></li>`).join('')}</ul>`; }).join('')}<h2>단계 뜻</h2><ul class="mr lv"><li>${alB('1')} 조심해서 다녀요</li><li>${alB('2')} 꼭 필요하지 않으면 가지 않아요</li><li>${alB('S')} 급한 일이 아니면 취소하거나 미뤄요</li><li>${alB('3')} 여행을 취소하거나 미뤄요</li><li>${alB('4')} 갈 수 없어요. 들어가면 처벌받아요</li></ul>${src(['외교부 해외안전여행 국가별 정보', 'https://0404.go.kr/ntnSafetyInfo/list'])}${foot()}`; }
function country(c, k) {
  if (CT !== c.id) { CT = c.id; S.recent = [c.id, ...S.recent.filter(x => x !== c.id)].slice(0, 3); save(); }
  if (k) S.open[c.id + '/' + k] = 1;
  return `${top(`${c.flag} ${c.ko} <small>${c.en}</small>`)}<a class="sos" href="#/sos/${c.id}">🚨 긴급 전화·대사관</a><a class="sic" href="#/sick/${c.id}">🤒 가볍게 아플 때</a>
  <p>${c.intro}</p><ul class="fx">${c.facts.map(f => `<li>${f}</li>`).join('')}</ul>${mapBtn(c.en, c.ko + ' 지도')}<p><a href="#/offl">📥 인터넷 없이 지도·번역 쓰는 방법 ›</a></p>${myBtn('c', c.id)}
  ${alertBox(c.id)}
  <section class="mu"><h2>이것만은 꼭!</h2><ol>${c.must.map(m => `<li>${m}</li>`).join('')}</ol>${src(c.mustS)}</section>${chgBox(c)}${dontBox(c)}${costBox(c)}
  ${SECT.map(s => `<h2>${s[1]}</h2>${s[2].map(x => block(c, x)).join('')}`).join('')}
  ${BORD.some(b => b[1] === c.id || b[2] === c.id) ? `<a class="bt ln full" href="#/bord/${c.id}">🛂 ${c.ko}에서 이웃 나라로 국경 넘기</a>` : ''}
  <a class="bt full" href="#/pack/${c.id}">🧳 ${c.ko} 갈 때 짐 싸기</a>
  ${foot()}`;
}
const sos = c => `${top('🚨 ' + c.ko + ' 긴급')}<h2>현지 긴급전화</h2><div class="tl">${c.nums.map(n => `<a href="tel:${n[1]}"><span>${n[0]}</span><b>${n[1]}</b></a>`).join('')}</div>${src(c.numS)}
  <h2>우리나라 공관</h2>${c.off.map(o => `<section class="of"><h3>${o.n}</h3>${o.h ? `<p>${o.h}</p>` : ''}${o.addr ? `<p class="lo">${o.addr}</p>` : ''}<div class="tl">${o.tel.map(t => `<a href="tel:${dial(t[1])}"><span>${t[0]}</span><b>${tel(t[1])}</b></a>`).join('')}</div>${mapBtn(o.q, '위치·길 찾기')}</section>`).join('')}${c.off.length ? src(c.offS) : ''}${c.note ? `<p class="note">${c.note}</p>` : ''}
  <section class="of"><h3>영사안전콜센터 <small>24시간·한국어</small></h3><div class="tl"><a href="tel:+82232100404"><span>서울</span><b>+82 2-3210-0404</b></a></div></section>
  <h2>내 위치 보내기</h2><p>가족에게 지금 있는 곳을 문자로 보내요.</p><button class="bt full" data-a="loc">📍 내 위치 찾기</button><div id="loc" aria-live="polite"></div>
  <h2>여권을 잃어버렸다면</h2><ol class="st"><li>가까운 경찰서에서 분실 신고를 하고 접수증을 받아요.</li><li>공관에 전화해 필요한 서류와 사진, 수수료를 물어봐요.</li><li>신분증, 여권 사진, 항공권을 챙겨 방문해요.</li><li>긴급여권을 받으면 항공사와 다음 나라에서 쓸 수 있는지 확인해요.</li></ol><p class="hint">신고한 여권은 다시 찾아도 쓸 수 없어요. 가방을 한 번 더 찾아본 뒤 신고하세요.</p>${src(['주오사카 총영사관 긴급여권 안내', MOFA + 'jp-osaka-ko/brd/m_20228/view.do?seq=1295925'])}`;

/* ---- 여행 코스 ---- */
const man = v => Math.round(v).toLocaleString('ko-KR') + '만 원', TSEG = [['bag', '배낭여행'], ['old', '부모님'], ['love', '연인'], ['fam', '온 가족'], ['cru', '크루즈']];
const daysOf = t => t.legs.map((l, i) => (S.trip.d[t.id] || [])[i] || l[1]);
const legCost = (l, n, st) => { const r = RATE[l[0]]; return n * [r[1], r[2], r[2] * 1.5][st] * FX[r[3]] / 1e4; };
function bagSum(t, st = S.trip.st) { const d = daysOf(t), stay = t.legs.reduce((a, l, i) => a + legCost(l, d[i], st), 0), air = t.air ? 0 : +S.trip.a[t.id] || 0; return { n: d.reduce((a, b) => a + b, 0), stay, mv: t.mv[st], air, all: stay + t.mv[st] + air }; }
const walk = n => `<span aria-label="걷는 양 3단계 중 ${n}단계">${'👣'.repeat(n)} ${['', '적게 걸어요', '보통이에요', '많이 걸어요'][n]}</span>`;
const lines = (l, k) => `<${k} class="dl">${l.map(x => `<li>${x}</li>`).join('')}</${k}>`;
const tpack = (t, w) => t.c ? `<button class="bt ln" data-a="tpack" data-v="${t.c},${t.n},${w}">🧳 이 여행 짐 싸기</button><a class="bt ln" href="#/c/${t.c}">${byId(t.c).ko} 보기</a>` : '<span class="soon">나라 설명은 준비 중</span>';
const tsrc = l => `<p class="src bl">일정은 제안이에요. ${l.length ? `날씨와 비행시간 등은 ${CHECKED.replace(/-/g, '.')}에 이 자료를 참고했어요: ${l.map(x => link(x[1], E(x[0]))).join(', ')}` : '비행시간과 좋은 때는 어림이에요.'}</p>`;
const myBtn = (k, id) => { const on = S.my[k].includes(id); return `<button class="bt full my${on ? ' on' : ' ln'}" data-a="my" data-v="${k},${id}" aria-pressed="${on}">${on ? '✓ 나의 여행에 담았어요' : '＋ 나의 여행에 담기'}</button>`; };
const loveCard = t => acc('trip/' + t.id, `<span>${t.f} ${t.t}<small>${t.d} · ${t.when}</small></span>`, `<p>${t.why}</p><ul class="fx"><li>${t.d}</li><li>좋은 때 ${t.when}</li><li>✈️ ${t.fly}</li></ul><h4>하루하루</h4>${lines(t.plan, 'ol')}<p>💕 <b>둘이 꼭 해 보기</b> ${t.two}</p><p class="bad">아쉬운 점: ${t.bad}</p>${myBtn('t', t.id)}<div class="bs">${tpack(t, 'two')}</div>${tsrc(t.src)}`);
const oldCard = t => acc('trip/' + t.id, `<span>${t.f} ${t.t}<small>${t.d}</small></span>`, `<p>${t.why}</p><ul class="fx"><li>${t.d}</li><li>✈️ ${t.fly}</li><li>${walk(t.walk)}</li></ul><h4>하루하루</h4>${lines(t.plan, 'ol')}<p class="bad">아쉬운 점: ${t.bad}</p>${myBtn('t', t.id)}<div class="bs">${tpack(t, 'old')}</div>${tsrc(t.src)}`);
const famCard = t => acc('trip/' + t.id, `<span>${t.f} ${t.t}<small>${t.when}</small></span>`, `<p>${t.why}</p><ul class="fx"><li>${t.d}</li><li>좋은 때 ${t.when}</li><li>✈️ ${t.fly}</li></ul><table>${['부모님', '아이', '젊은 사람'].map((x, i) => `<tr><th>${x}</th><td>${t.who[i]}</td></tr>`).join('')}</table><p class="bad">아쉬운 점: ${t.bad}</p>${myBtn('t', t.id)}<div class="bs">${tpack(t, 'old,kid')}</div>${tsrc(t.src)}`);
const num = (id, l, v, u) => `<label class="nf" for="${id}"><span>${l}</span><span><input id="${id}" class="fi" type="number" inputmode="numeric" min="0" max="99999" value="${v === '' ? '' : +v}"><i>${u}</i></span></label>`;
/* 원 단위로 계산해요. 나누어떨어지지 않는 몇 원은 앞에 적은 집부터 1원씩 더 내서 합계가 꼭 맞아요 */
const won = v => { v = Math.round(v); const m = Math.floor(v / 1e4), r = v % 1e4; return m ? m.toLocaleString('ko-KR') + '만 ' + (r ? r.toLocaleString('ko-KR') : '') + '원' : r.toLocaleString('ko-KR') + '원'; };
function famSum() { const f = S.fam, w = k => Math.round((+f[k] || 0) * 1e4), n = +f.n || 0, k = +f.nt || 0, all = n * w('air') + (+f.rooms || 0) * w('room') * k + (w('car') + n * w('food')) * (k + 1), hn = f.hs.reduce((a, h) => a + h[1], 0), ok = n >= 1 && all > 0, m = ok && hn === n; let rest = 0; const part = ok ? f.hs.map(h => Math.floor(all * h[1] / n)) : []; if (m) { rest = all - part.reduce((a, b) => a + b, 0); for (let i = 0; rest > 0; i = (i + 1) % part.length, rest--) part[i]++; } return { n, k, all, hn, ok, m, part }; }
function famCalc() {
  const f = S.fam, q = famSum();
  return `<section class="al"><h2>🧮 경비 나누기</h2><p>알아본 값을 넣으면 한 사람 몫과 집마다 낼 돈을 계산해요.</p>${num('f-n', '모두 몇 명', f.n, '명')}${num('f-nt', '몇 밤', f.nt, '밤')}${num('f-air', '한 사람 비행기·배 값', f.air, '만 원')}${num('f-room', '방 하나 하룻밤', f.room, '만 원')}${num('f-rooms', '방 개수', f.rooms, '개')}${num('f-car', '차 하루', f.car, '만 원')}${num('f-food', '한 사람 하루 밥값·입장료', f.food, '만 원')}
  <div class="sum" role="status">${q.ok ? `<b>모두 ${won(q.all)}</b><span>한 사람 약 ${won(q.all / q.n)}</span>` : '<span>값을 넣으면 여기에 나와요.</span>'}</div>
  <h3>집마다 나누기</h3>${f.hs.map((h, i) => `<div class="mc"><b>${E(h[0])} ${h[1]}명</b><span>${q.m ? won(q.part[i]) : ''}<button class="x" data-a="hdel" data-v="${i}" aria-label="${E(h[0])} 지우기">✕</button></span></div>`).join('')}${f.hs.length && q.hn !== q.n ? `<p class="src no">집마다 넣은 사람은 ${q.hn}명, 위에 적은 사람은 ${q.n}명이에요. 사람 수를 맞추면 집마다 낼 돈이 나와요.</p>` : ''}
  <form data-f="hs" class="ad"><input name="v" maxlength="12" aria-label="집 이름" placeholder="예: 큰집"><input name="c" class="hc" type="number" inputmode="numeric" min="1" max="50" step="1" aria-label="사람 수" placeholder="몇 명"><button class="bt">추가</button></form>
  <p class="hint">아이도 어른과 같은 값으로 계산해요. 아이 항공권은 더 쌀 수 있어요. 가기 전에 어림해 보는 계산이고, 실제로 쓴 돈은 <a href="#/exp">여행 경비 기록</a>에 적어요.</p>${f.hs.length && q.m ? '<button class="bt full" data-a="fshare">💬 계산한 것 보내기</button>' : ''}</section>`;
}
function famText() { const f = S.fam, q = famSum(); return `[가족여행 경비 · ${q.n}명 · ${q.k}밤]\n모두 ${won(q.all)}\n한 사람 약 ${won(q.all / q.n)}\n` + f.hs.map((h, i) => `\n${h[0]} ${h[1]}명: ${won(q.part[i])}`).join('') + '\n\nTravel-wiki\nhttps://chrisckychung.github.io/travel-wiki/'; }
const today = () => { const d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); };
const cdate = x => { const d = new Date(x + 'T00:00'); return `${d.getMonth() + 1}/${d.getDate()} (${'일월화수목금토'[d.getDay()]})`; };
function cruCard(c) {
  const g = c.go ? c.go.filter(x => x[0] > today()) : null, yr = g && g[0] ? g[0][0].slice(0, 4) + '년' : '', lo = g ? Math.min(...g.map(x => x[3] || 1e9)) : 0;
  return acc('trip/' + c.id, `<span>🚢 ${c.t}<small>${c.port} 출발 · ${g ? (g.length ? `${yr} ${g.length}번` : '지금은 남은 날짜 없음') : c.d}</small></span>`, `<p>${c.why}</p><ul class="fx"><li>${c.d}</li><li>${c.s}</li></ul><p><b>타는 곳</b> ${c.where}</p>${c.fare ? `<p><b>값</b> ${c.fare}</p>` : lo < 1e9 ? `<p><b>값</b> 한 사람 약 ${man(lo)}부터 (확인한 날짜 가운데 가장 싼 방)</p>` : ''}
  ${g && g.length ? `<h4>${yr} 떠나는 날</h4><ul class="cg">${g.map(x => `<li><b>${cdate(x[0])}</b><div>${x[2]}<small>${x[1]}${x[3] ? ` · 약 ${man(x[3])}부터` : ''}${x[4] ? ` · ${x[4]}` : ''}</small></div></li>`).join('')}</ul>` : ''}
  <p class="bad">아쉬운 점: ${c.bad}</p>${myBtn('t', c.id)}${c.cn ? `<div class="wn"><p>${CN_NOTE[0]}</p>${src(CN_NOTE[1])}</div>` : ''}${src(c.src)}`);
}
function trips(a) {
  const t = BAG.find(x => x.id === a); if (t) return bagPage(t); if (!TSEG.some(x => x[0] === a)) a = 'bag';
  const now = Math.floor((new Date().getMonth() + 10) % 12 / 3), ord = [0, 1, 2, 3].map(i => (now + i) % 4);
  return `${top('🗺️ 여행 코스')}<div class="seg">${TSEG.map(x => `<a href="#/trip/${x[0]}" ${x[0] === a ? 'aria-current="page"' : ''}>${x[1]}</a>`).join('')}</div>
  ${a === 'bag' ? `<p>길과 날수, 한 사람 예상 경비를 함께 봐요.</p>${['동남아', '유럽', '아프리카', '남미', '세계'].map(g => `<h2>${g}</h2><div class="tr">${BAG.filter(x => x.g === g).map(x => { const l = bagSum(x, 0), h = bagSum(x, 1); return `<a href="#/trip/${x.id}"><b>${x.t}</b><span>${x.s}</span><small>${l.n}일 · ${man(l.all - l.air)}~${man(h.all - h.air)} ${x.air ? '(항공권 어림값 포함)' : '(한국 왕복 항공권 빼고)'}</small></a>`; }).join('')}</div>`).join('')}<p class="hint">호스텔 여럿이 쓰는 방에서 자는 배낭여행 기준이에요.</p>` : ''}
  ${a === 'old' ? `<p>부모님을 모시고 가기 좋은 곳을 계절별로 골랐어요. 지금 계절부터 보여드려요.</p>${ord.map(i => `<h2>${SEASON[i][0]} <small>${SEASON[i][1]}</small></h2>${OLD_T.filter(x => x.s === i).map(oldCard).join('')}`).join('')}<section class="tp"><h3>🚢 배 여행을 좋아하시면</h3><p>제주 강정에서 바로 타는 배와 트로트 가수 공연이 있는 배도 있어요. 짐을 한 번만 풀면 돼서 부모님이 편하세요.</p><div class="bs"><a class="bt" href="#/trip/cru">한국 출발 크루즈 보기</a></div></section><h2>모시고 갈 때 알아두기</h2>${lines(OLD_TIP, 'ul')}<section class="tp"><h3>공항에서 줄 덜 서기</h3><p>${PRI}</p>${src([S_PRI, S_WH])}</section>${famCalc()}` : ''}
  ${a === 'love' ? `<p>둘이 떠나기 좋은 곳을 짧은 여행부터 먼 여행까지 골랐어요.</p>${['짧게', '휴양', '멀리'].map(g => `<h2>${{ 짧게: '주말에 짧게', 휴양: '바다에서 쉬기', 멀리: '큰맘 먹고 멀리' }[g]}</h2>${LOVE.filter(x => x.g === g).map(loveCard).join('')}`).join('')}<h2>다투지 않는 방법</h2>${lines(LOVE_TIP, 'ul')}${famCalc()}` : ''}
  ${a === 'cru' ? `<p>한국 항구에서 바로 타는 배만 모았어요. 짐을 한 번만 풀면 되고, 떠난 항구로 돌아오는 배는 비행기도 안 타요.</p>${CRU.map(cruCard).join('')}<p class="hint">값은 찾은 때 가장 싼 방을 두 명이 쓸 때의 한 사람 값이 많아요. 항구세, 유류비, 선상팁은 따로일 수 있어요. 값이 안 적힌 날짜는 확인하지 못한 거예요. 자리가 남았는지도 확인하지 못했어요. 날짜, 들르는 곳, 값은 바뀔 수 있어요. 예약하기 전에 여행사나 배 회사에 꼭 확인해 주세요.</p><h2>처음 탈 때 알아두기</h2>${lines(CRU_TIP, 'ul')}${src([Z.late, Z.q, Z.tip, Z.sea, Z.drill])}${famCalc()}` : ''}
  ${a === 'fam' ? `<p>부모님과 형제는 물론 친척까지 함께 가는 여행이에요.</p>${FAM.map(famCard).join('')}<h2>여럿이 갈 때 준비</h2><ul class="pl">${FAM_CK.map((x, i) => `<li><label><input type="checkbox" data-a="done" data-v="fam/${i}" ${S.done['fam/' + i] ? 'checked' : ''}><span><b>${x[0]}</b><small>${x[1]}</small></span></label></li>`).join('')}</ul>${src(S_FAM)}<section class="tp"><h3>어르신이나 아이가 있으면</h3><p>${PRI}</p>${src(S_PRI)}</section>${famCalc()}` : ''}${foot()}`;
}
function bagPage(t) {
  const d = daysOf(t), m = bagSum(t), st = S.trip.st, ch = !!S.trip.d[t.id];
  return `${top(t.t, t.s)}<ul class="fx"><li>${m.n}일</li><li>좋은 때 ${t.when}</li></ul><p>${t.w}</p>${myBtn('t', t.id)}
  <h2>예상 경비 <small>한 사람</small></h2><div class="seg">${['아끼면', '보통', '넉넉히'].map((x, i) => `<button data-a="tst" data-v="${i}" aria-pressed="${st === i}">${x}</button>`).join('')}</div>
  <div class="sum" role="status"><b>약 ${man(m.all)}</b><span>머무는 돈 ${man(m.stay)} + ${t.air ? '항공권과 이동' : '나라 사이 이동'} ${man(m.mv)}${m.air ? ' + 한국 왕복 항공권 ' + man(m.air) : ''}</span>${t.air || m.air ? '' : '<small>한국 왕복 항공권은 아직 빠져 있어요.</small>'}${t.id === 'rtw1' && m.n < 365 ? `<small>지금은 ${m.n}일 값이에요. 한 해를 채우려면 남은 ${365 - m.n}일의 숙소와 밥값이 더 들어요.</small>` : ''}</div>
  ${t.air ? '' : num('t-air', '내가 알아본 왕복 항공권', S.trip.a[t.id] || '', '만 원')}
  <h2>길 <small>날수를 바꾸면 경비도 바뀌어요</small></h2><ol class="lg">${t.legs.map((l, i) => `<li><div class="lh"><div><b>${RATE[l[0]][4] ? `<a href="#/c/${RATE[l[0]][4]}">${RATE[l[0]][0]}</a>` : RATE[l[0]][0]}</b><p>${l[2]}</p><small>하루 약 ${(legCost(l, 1, st)).toFixed(1)}만 원 · ${man(legCost(l, d[i], st))}</small></div><div class="st"><button data-a="leg" data-v="${t.id},${i},-1" aria-label="${RATE[l[0]][0]} 하루 줄이기">−</button><b>${d[i]}일</b><button data-a="leg" data-v="${t.id},${i},1" aria-label="${RATE[l[0]][0]} 하루 늘리기">＋</button></div></div>${l[3] ? `<p class="go">↓ ${l[3]}${bordLink(l[0], t.legs[i + 1] && t.legs[i + 1][0], l[3])}</p>` : ''}</li>`).join('')}</ol>${ch ? `<button class="tx" data-a="lreset" data-v="${t.id}">날수 처음으로 되돌리기</button>` : ''}${schBox(t)}<h2>나라마다 챙길 것</h2><p class="hint">서류, 콘센트, 가져가면 안 되는 것이 나라마다 달라요. 하나씩 눌러 봐요.</p><div class="ch">${[...new Set(t.legs.map(l => RATE[l[0]][4]).filter(Boolean))].map(i => `<a class="cq" href="#/pack/${i}">${byId(i).flag} ${byId(i).ko}</a>`).join('')}</div>
  <h2>꼭 알아두기</h2>${lines(t.tips, 'ul')}${src(t.src)}
  <h2>경비는 이렇게 잡았어요</h2><ul class="dl"><li>머무는 돈은 여럿이 쓰는 방, 밥, 시내 교통, 구경값이에요. 호스텔 예약 사이트와 배낭여행 사이트가 2026년에 낸 하루 경비를 썼어요.</li><li>‘넉넉히’는 보통의 1.5배로 어림잡았어요.</li><li>${t.air ? '항공권과 이동비' : '나라 사이 이동비'}는 어림값이라 예약하는 때에 따라 많이 달라요.</li><li>보험, 비자, 쇼핑은 빠져 있어요. 급할 때 쓸 돈을 10~20% 더 준비해요.</li><li>환율은 1달러 ${FX.u.toLocaleString('ko-KR')}원, 1유로 ${FX.e.toLocaleString('ko-KR')}원(${FX.d})이에요.</li></ul>${src([...HZ, ['환율 (한국수출입은행 고시)', 'https://statnorth.kr/exchange-rates']])}
  <button class="bt full" data-a="bshare" data-v="${t.id}">💬 이 코스 보내기</button>${foot()}`;
}
const SCH = 'fr es it de at hu pt nl be lu pl gr hr si dk no se is fi ch cz'.split(' ');
const schBox = t => { const d = daysOf(t), n = t.legs.reduce((a, l, i) => a + (SCH.includes(l[0]) ? d[i] : 0), 0); return n ? `<p class="${n > 90 ? 'note hi' : 'hint'}">${n > 90 ? `⚠️ <b>솅겐 나라에 ${n}일이에요. 90일을 넘으면 안 돼요.</b> 날수를 줄이거나 중간에 솅겐 밖으로 나가 기간을 나눠요.` : `솅겐 나라에 모두 ${n}일이에요. 180일 안에 90일까지예요.`} 앞서 유럽에 머문 날도 함께 세요. ${link('https://home-affairs.ec.europa.eu/policies/schengen/border-crossing/short-stay-calculator_en', '유럽연합 날짜 계산기', '')}</p>` : ''; };
function bagText(t) { const d = daysOf(t), m = bagSum(t); return `[${t.t} · ${m.n}일]\n` + t.legs.map((l, i) => `${i + 1}. ${RATE[l[0]][0]} ${d[i]}일: ${l[2]}`).join('\n') + `\n\n한 사람 약 ${man(m.all)} (${['아끼면', '보통', '넉넉히'][S.trip.st]}${t.air || m.air ? '' : ', 한국 왕복 항공권 빼고'})\n좋은 때: ${t.when}\n\nTravel-wiki\nhttps://chrisckychung.github.io/travel-wiki/`; }
/* 검색에서 코스 찾기 */
const FLG = { '🇻🇳': '베트남 ', '🇬🇺': '괌 ', '🇯🇵': '일본 ', '🇹🇼': '대만 ', '🇹🇭': '태국 ', '🇮🇩': '인도네시아 ', '🇸🇬': '싱가포르 ', '🇺🇿': '우즈베키스탄 중앙아시아 실크로드 ', '🇰🇿': '카자흐스탄 중앙아시아 ', '🇫🇷': '프랑스 ', '🇨🇿': '체코 ', '🇹🇷': '튀르키예 터키 ', '🐪': '중앙아시아 우즈베키스탄 카자흐스탄 키르기스스탄 키르기즈스탄 3개국 실크로드 ', '🇨🇳': '중국 장자제 ', '🇲🇳': '몽골 ', '🇨🇦': '캐나다 ', '🇭🇰': '홍콩 ', '🇲🇵': '사이판 ', '🇲🇾': '말레이시아 ', '🇺🇸': '미국 하와이 ', '🇦🇺': '호주 ', '🇲🇻': '몰디브 ', '🇲🇽': '멕시코 ', '🇬🇷': '그리스 ', '🇳🇿': '뉴질랜드 ', '🇮🇸': '아이슬란드 ' };
const TW = [...BAG.map(t => ['trip/' + t.id, '🎒', t.t, t.g + ' 배낭여행 일주 루트 코스 예상 경비 ' + t.legs.map(l => RATE[l[0]][0] + ' ' + l[2]).join(' ')]), ...OLD_T.map(t => ['trip/old', t.f, t.t, FLG[t.f] + '부모님 효도 효도관광 효도여행 ' + SEASON[t.s][0], t.id]), ...FAM.map(t => ['trip/fam', t.f, t.t, FLG[t.f] + '가족여행 가족 친척 대가족 단체 3대', t.id]), ...LOVE.map(t => ['trip/love', t.f, t.t, (FLG[t.f] || '') + '연인 커플 데이트 신혼여행 허니문 둘이 ' + t.plan.join(' '), t.id]), ...CRU.map(t => ['trip/cru', '🚢', t.t, (t.id === 'k3' ? '트로트 트롯 가수 공연 콘서트 효도 ' : t.id === 'k6' ? '강정항 서귀포 제주도 준모항 부산 상하이 효도 ' : t.id === 'k7' ? '강정항 서귀포 제주도 일본 도쿄 후지산 효도 ' : '') + '크루즈 여행 배 여행 유람선 한국 출발 ' + t.port + ' 출발 ' + (t.go || []).map(x => x[2]).join(' '), t.id])];
function tripHits() { const q = String(Q).trim().split(/\s+/).map(norm).filter(x => x.length > 1 && /[가-힣]/.test(x)); if (!q.length) return []; const one = norm(Q); return TW.filter(t => { const h = norm(t[2] + t[3]); return h.includes(one) || q.every(x => h.includes(x)); }).slice(0, 8); }

/* ---- 국경 넘는 방법 ---- */
const bordOf = (x, y) => BORD.find(b => (b[1] === x && b[2] === y) || (b[1] === y && b[2] === x));
const bordLink = (x, y, how) => { const b = y && bordOf(x, y); return b && !b[8] && /버스|기차|걸어|차로/.test(how) ? ` <a href="#/bord/${b[0]}">🛂 넘는 순서</a>` : ''; };
const bordAl = b => [b[1], b[2]].filter(Boolean).map(i => { const c = byId(i), a = ALERT[i]; return `<li><a href="#/c/${i}">${c.flag} ${c.ko}</a> ${a && a[0] ? alB(a[0]) : '경보 없음'}</li>`; }).join('');
const bordCard = (b, op) => acc('bord/' + b[0], `<span>${b[8] ? '⛔' : '🛂'} ${b[3]}<small>${b[4]}</small></span>`, `${b[1] ? `<ul class="fx">${bordAl(b)}</ul>` : ''}<h4>${b[8] ? '이렇게 가요' : '순서'}</h4>${lines(b[5], 'ol')}<h4>조심할 것</h4>${lines(b[6], 'ul')}${src(b[7])}`, op);
function bordPage(a) {
  const c = byId(a), one = BORD.find(b => b[0] === a), l = one ? [one] : c ? BORD.filter(b => b[1] === a || b[2] === a) : BORD;
  return `${top('🛂 국경 넘는 방법', c ? c.ko + '에서 이웃 나라로' : '버스, 기차, 배로 나라를 옮길 때')}<p class="note">국경은 갑자기 닫히거나 규칙이 바뀔 수 있어요. 떠나기 전에 꼭 다시 확인해요.</p><p class="hint">순서는 앞에 적은 나라에서 떠날 때예요. 반대로 올 때는 들어가는 나라의 입국신고서와 비자를 나라 화면에서 다시 봐요.</p>
  ${l.map(b => bordCard(b, l.length === 1)).join('')}${l === BORD ? '' : '<a class="bt ln full" href="#/bord">국경 모두 보기</a>'}
  <h2>어디서나 지킬 것</h2>${lines(BORD_TIP, 'ul')}<p class="src no">어디서나 지킬 것은 일반 여행 팁이에요</p>${foot()}`;
}

/* ---- 여행 경비 기록: 돈 종류를 섞지 않고 따로 더해요 ---- */
const XC = [['🍜', '밥·간식'], ['🏨', '숙소'], ['🚕', '교통'], ['🎟️', '구경'], ['🛍️', '쇼핑'], ['✈️', '항공권'], ['💊', '병원·약'], ['📦', '그 밖']];
const X = () => S.exp.l[S.exp.i] || S.exp.l[S.exp.i = 0], UNI = { KRW: '원', PHP: '페소', JPY: '엔', USD: '달러', EUR: '유로', CNY: '위안', VND: '동', THB: '밧', MYR: '링깃', IDR: '루피아', GBP: '파운드', CHF: '프랑', MOP: '파타카', ...UNI2 };
const NOD = c => /KRW|JPY|VND|IDR|LAK|UZS|KHR|MMK|CLP|TZS/.test(c), H100 = c => /JPY|VND|IDR|LAK|UZS|KHR|MMK|TZS/.test(c), rate = c => { const o = MONS.find(x => x[0] === c); return c === 'KRW' ? 1 : +S.exp.rt[c] || (S.fx && S.fx.r[c]) || (o && o[2]) || 0; };
/* 환율: 인터넷이 될 때 하루 단위 환율을 받아 와요. 직접 넣은 값이 있으면 그 값을 먼저 써요 */
const FXH = 6 * 36e5; let FXB = 0;
const cleanFx = f => { if (!f || typeof f !== 'object' || !isDay(f.d) || !f.r || typeof f.r !== 'object') return null; const o = {}; MONS.forEach(([c, , b]) => { const v = +f.r[c]; if (c !== 'KRW' && c !== 'ETC' && typeof f.r[c] === 'number' && v > 0 && v < 1e6 && !(b && (v > b * 2 || v < b / 2))) o[c] = v; }); return Object.keys(o).length > 10 ? { t: +f.t > 0 && +f.t <= Date.now() ? +f.t : 0, d: f.d, s: f.s ? 1 : 0, r: o } : null; };
const getJ = async u => { const c = new AbortController(), h = setTimeout(() => c.abort(), 9000); try { const q = await fetch(u, { signal: c.signal, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' }); if (!q.ok) throw 0; return await q.json(); } finally { clearTimeout(h); } };
async function fxLoad(force) {
  if (FXB || navigator.onLine === false || (!force && S.fx && Date.now() - S.fx.t < FXH)) return; FXB = 1; let f = null;
  const mk = (l, d, s) => { const w = +l.KRW, o = {}; if (w > 0) MONS.forEach(([c]) => { if (+l[c] > 0) o[c] = w / l[c]; }); return cleanFx({ t: Date.now(), d, s, r: o }); };
  try { const j = await getJ('https://open.er-api.com/v6/latest/USD'); if (j.result === 'success') f = mk(j.rates, new Date(j.time_last_update_unix * 1e3).toISOString().slice(0, 10), 0); } catch (e) {}
  if (!f) try { const j = await getJ('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json'), l = {}; Object.keys(j.usd).forEach(k => l[k.toUpperCase()] = j.usd[k]); f = mk(l, j.date, 1); } catch (e) {}
  FXB = 0; if (!f || (S.fx && f.d < S.fx.d)) { if (force) toast('지금은 환율을 받지 못했어요. 잠시 뒤에 다시 눌러 주세요.'); return; }
  const same = S.fx && S.fx.d === f.d && S.fx.s === f.s; S.fx = f; save(); const a = document.activeElement; if (route()[0] === 'fx') { const l = $('#cvo'); if (a && /^dp-/.test(a.id)) $('#dpo').innerHTML = dpOut(); else if (l && a && a.id === 'cv-v') { l.innerHTML = cvOut(); $('#cvtb').innerHTML = cvTab(); } else render(1); } else if (route()[0] === 'exp' && $('#modal').hidden && !(a && /INPUT|SELECT/.test(a.tagName))) keepX(() => {}); if (force && !BAD) toast(same ? '확인했어요. 지금 환율이 가장 새 환율이에요.' : '새 환율로 바꿨어요.');
}
const fxNote = l => { const m = l.filter(k => S.exp.rt[k]), n = l.filter(k => !S.exp.rt[k] && !(S.fx && S.fx.r[k]) && rate(k)); return `<p class="hint">${S.fx ? `<b>환율 기준 ${S.fx.d.replace(/-/g, '.')}</b>${S.fx.t ? `<br>마지막 확인 ${new Date(S.fx.t).toLocaleString('ko-KR', { month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' })}` : ''}<br>환율은 하루에 한 번, ${S.fx.s ? '' : '한국 시간 오전 9시가 지나면 '}새로 나와요. 인터넷이 될 때 앱을 열면 새 환율로 바뀌어요. 인터넷이 없으면 마지막에 받은 환율을 써요.` : '아직 새 환율을 받지 못했어요. 인터넷이 될 때 앱을 열면 자동으로 받아요.'}${n.length ? ` ${n.map(curN).join(', ')}은 2026년 12월 24~26일 환율이에요.` : ''}</p>${m.length ? `<p class="src no">${m.map(curN).join(', ')}은 직접 넣은 환율이에요. 자동으로 바뀌지 않아요.</p><button class="tx" data-a="fxauto">자동 환율로 되돌리기</button>` : ''}<button class="tx" data-a="fxnow">지금 환율 다시 받기</button><p class="hint">어림값이에요. 은행이나 환전소, 카드로 낼 때의 환율과는 달라요. 환율이 바뀌면 지난 여행의 원화 값도 다시 계산돼요. 적은 금액은 바뀌지 않아요.</p>${S.fx ? `<p class="src">${S.fx.s ? link('https://github.com/fawazahmed0/exchange-api', '환율 자료: currency-api') : link('https://www.exchangerate-api.com', '환율 자료: Rates By Exchange Rate API')}</p>` : ''}`; };
const curN = c => (MONS.find(x => x[0] === c) || [c, c])[1], uni = c => UNI[c] || curN(c), num0 = v => (+v).toLocaleString('ko-KR', { maximumFractionDigits: 2 }), mon = (v, c) => num0(Math.round(v * 100) / 100) + (c === 'KRW' ? '원' : ' ' + uni(c));
/* 목록 → [[돈, 합계]…] : MONS 차례대로 */
const byCur = l => { const o = {}; l.forEach(x => o[x[3]] = (o[x[3]] || 0) + x[2]); return MONS.map(x => x[0]).filter(c => o[c]).map(c => [c, o[c]]); };
const mons = l => byCur(l).map(([c, v]) => mon(v, c)).join(' + ') || '0원';
const est = l => { let t = 0; const no = []; byCur(l).forEach(([c, v]) => rate(c) ? t += v * rate(c) : no.push(c)); return [t, no]; };
function expPage() {
  const e = S.exp, t = X(), c = e.c, days = [...new Set(t.x.map(x => x[0]))].sort().reverse(), tot = byCur(t.x), bg = Object.keys(t.bg).filter(k => t.bg[k]), es = est(t.x), usd = tot.map(x => x[0]).filter(k => k !== 'KRW');
  return `${top('🧾 여행 경비 기록', '이 휴대폰에만 저장돼요')}
  ${e.l.length > 1 ? `<div class="seg xs">${e.l.map((x, i) => `<button data-a="xt" data-v="${i}" aria-pressed="${i === e.i}">${E(x.n)}</button>`).join('')}</div>` : ''}
  <div class="sum" role="status"><span>${E(t.n)} · 쓴 돈</span>${tot.length ? tot.map(([k, v]) => `<b>${mon(v, k)}</b>${+t.p > 1 ? `<span>한 사람 약 ${mon(v / t.p, k)}</span>` : ''}`).join('') : '<b>0원</b>'}${bg.map(k => { const u = (tot.find(x => x[0] === k) || [0, 0])[1], l = t.bg[k] - u; return `<span>예산 ${mon(t.bg[k], k)} · ${l >= 0 ? '남은 돈 ' + mon(l, k) : mon(-l, k) + ' 더 썼어요'}</span>`; }).join('')}</div>
  <section class="al"><h2>쓴 돈 적기</h2><form data-f="exp" class="xf">
   <div class="xk" role="group" aria-label="종류">${XC.map((k, i) => `<button type="button" data-a="xk" data-v="${i}" aria-pressed="${i === e.k}">${k[0]}<small>${k[1]}</small></button>`).join('')}</div>
   <div class="xr"><input name="v" type="text" inputmode="decimal" autocomplete="off" maxlength="16" aria-label="쓴 금액" placeholder="금액"><select id="x-c" aria-label="돈 종류">${MONS.filter(x => x[0] !== 'ETC' || c === 'ETC' || t.x.some(y => y[3] === 'ETC')).map(x => `<option value="${x[0]}" ${x[0] === c ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></div>
   <div class="xr"><input name="m" maxlength="30" autocomplete="off" aria-label="메모" placeholder="메모 (안 써도 돼요)"><input name="d" type="date" aria-label="날짜" value="${today()}"></div>
   <button class="bt full">적기</button></form></section>
  ${tot.map(([k, v]) => `<h2>종류별 <small>${curN(k)}</small></h2><ul class="xb">${XC.map((n, i) => [n, t.x.filter(x => x[3] === k && x[1] === i).reduce((q, x) => q + x[2], 0)]).filter(x => x[1]).sort((q, w) => w[1] - q[1]).map(([n, q]) => `<li><span>${n[0]} ${n[1]}</span><b>${mon(q, k)}</b><i style="width:${Math.max(2, q / v * 100).toFixed(1)}%"></i></li>`).join('')}</ul>`).join('')}
  ${days.map(d => `<h2>${cdate(d)} <small>${mons(t.x.filter(x => x[0] === d))}</small></h2>${t.x.map((x, i) => [x, i]).filter(x => x[0][0] === d).reverse().map(([x, i]) => `<div class="mc"><b>${XC[x[1]][0]} ${E(x[5]) || XC[x[1]][1]}</b><span>${mon(x[2], x[3])}<button class="x" data-a="xdel" data-v="${i}" aria-label="${E(x[5] || XC[x[1]][1])} ${mon(x[2], x[3])} 지우기">✕</button></span></div>`).join('')}`).join('') || '<p class="em">아직 적은 것이 없어요.</p>'}
  ${usd.length ? `<section class="al"><h2>원으로 치면 얼마쯤</h2><p>${es[0] ? `<b>약 ${es[0] < 1e6 ? won(es[0]) : man(es[0] / 1e4)}</b>` : '<b>환율을 넣으면 계산해요.</b>'}</p>${es[1].length ? `<p class="src no">${es[1].map(k => mon(tot.find(x => x[0] === k)[1], k)).join(', ')}은 환율이 없어서 뺀 값이에요. 아래에 환율을 넣어 주세요.</p>` : ''}${usd.map(k => `<label class="nf" for="x-r-${k}"><span>${H100(k) ? '100 ' : '1 '}${curN(k)}</span><span><input id="x-r-${k}" class="fi xq" type="number" inputmode="decimal" step="any" min="0" value="${rate(k) ? +(rate(k) * (H100(k) ? 100 : 1)).toFixed(4) : ''}"><i>원</i></span></label>`).join('')}${fxNote(usd)}</section>` : ''}
  ${t.x.length ? `<section class="al"><h2>보내기</h2><label class="sw"><span>메모도 함께 보내기</span><input type="checkbox" data-a="xmemo" ${e.mm ? 'checked' : ''}></label><button class="bt full" data-a="xshare">💬 정리해서 보내기</button><p class="hint">공유 창이 열리면 카톡이나 문자를 골라요. 공유 창이 없으면 글이 복사돼요.</p><button class="bt ln full" data-a="xcsv">📄 표 파일로 저장하기</button></section>` : ''}
  <section class="al"><h2>이 여행 설정</h2><label class="nf" for="x-n"><span>여행 이름</span><span><input id="x-n" class="fi" maxlength="16" value="${E(t.n)}"></span></label>${num('x-p', '몇 명이 함께', t.p, '명')}<label class="nf" for="x-b"><span>${curN(c)} 예산</span><span><input id="x-b" class="fi xq" type="number" inputmode="decimal" min="0" step="any" value="${t.bg[c] || ''}"><i>${uni(c)}</i></span></label><p class="hint">예산은 돈마다 따로 넣어요. 위에서 돈 종류를 바꾸면 그 돈의 예산을 넣을 수 있어요.</p>
  <button class="bt ln full" data-a="xnew">＋ 다른 여행 만들기</button><button class="tx" data-a="xrm">이 여행 기록 지우기</button></section>
  <section class="al"><h2>기록 옮기기</h2><p>휴대폰을 바꾸거나 브라우저 기록을 지우면 여기 적은 것이 사라져요. 가끔 백업 파일로 저장해 두세요. 백업에는 경비 기록만 담겨요. 짐 목록과 체크는 담기지 않아요.</p><button class="bt full" data-a="xbak">💾 백업 파일로 저장하기</button><label class="bt ln full" for="x-f">📂 백업 파일 불러오기</label><input id="x-f" class="sr" type="file" accept=".json,application/json"></section>${foot()}`;
}
const expText = () => { const t = X(), mm = S.exp.mm, b = Object.keys(t.bg).filter(k => t.bg[k]); return `[${t.n} · 경비]\n모두 ${mons(t.x)}${+t.p > 1 ? `\n한 사람 약 ${byCur(t.x).map(([k, v]) => mon(v / t.p, k)).join(' + ')}` : ''}${b.length ? '\n예산 ' + b.map(k => mon(t.bg[k], k)).join(' + ') : ''}\n` + XC.map((k, i) => [k, t.x.filter(x => x[1] === i)]).filter(x => x[1].length).map(([k, l]) => `\n${k[0]} ${k[1]}: ${mons(l)}`).join('') + '\n' + [...new Set(t.x.map(x => x[0]))].sort().map(d => `\n${cdate(d)}\n` + t.x.filter(x => x[0] === d).map(x => `- ${(mm && x[5]) || XC[x[1]][1]} ${mon(x[2], x[3])}`).join('\n')).join('\n') + '\n\nTravel-wiki'; };
const expCsv = () => { const mm = S.exp.mm, q = v => { let s = String(v); if (typeof v !== 'number' && /^[\s\u0000-\u001f\u200b\ufeff]*[=+\-@]|^[\t\r\n]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; }; return '\ufeff' + [['날짜', '종류', ...(mm ? ['메모'] : []), '금액', '돈'], ...X().x.map(x => [x[0], XC[x[1]][1], ...(mm ? [x[5]] : []), x[2], curN(x[3])])].map(r => r.map(q).join(',')).join('\r\n'); };
const saveFile = (t, n, ty) => { const u = URL.createObjectURL(new Blob([t], { type: ty })), l = document.createElement('a'); l.href = u; l.download = n; l.click(); setTimeout(() => URL.revokeObjectURL(u), 6e4); };
/* 저장된 것이나 백업 파일을 안전한 모양으로 다듬어요. 예전 판의 예산(만 원)도 옮겨요 */
const isDay = d => { if (!/^\d{4}-\d\d-\d\d$/.test(d)) return false; const x = new Date(d + 'T00:00Z'); return !isNaN(x) && x.toISOString().slice(0, 10) === d; }, XMAX = 100;
function cleanExp(o) {
  const cs = MONS.map(x => x[0]), pos = v => typeof v !== 'boolean' && +v > 0 && +v < 1e13 ? +v : 0, kind = k => Number.isInteger(+k) && typeof k !== 'object' && k !== '' && +k >= 0 && +k < XC.length, day = isDay, l = (o && Array.isArray(o.l) ? o.l : []).filter(t => t && Array.isArray(t.x)).slice(0, XMAX).map(t => {
    const bg = {}; cs.forEach(c => { const v = pos(t.bg && t.bg[c]); if (v) bg[c] = v; }); if (!t.bg && pos(t.b)) bg.KRW = pos(t.b) * 1e4;
    return { n: String(t.n || '내 여행').slice(0, 16), bg, p: Math.max(1, Math.min(99, Math.round(+t.p) || 1)), x: t.x.filter(x => Array.isArray(x) && day(x[0]) && kind(x[1]) && pos(x[2]) && cs.includes(x[3])).map(x => [x[0], +x[1], pos(x[2]), x[3], 0, String(x[5] || '').slice(0, 30)]) }; });
  const rt = {}; cs.forEach(c => { const v = pos(o && o.rt && o.rt[c]); if (v) rt[c] = v; });
  return { i: Math.max(0, Math.min(l.length - 1, Math.round(+(o && o.i)) || 0)), c: o && cs.includes(o.c) ? o.c : 'KRW', k: o && kind(o.k) ? +o.k : 0, mm: o && o.mm ? 1 : 0, rt, l: l.length ? l : [{ n: '내 여행', bg: {}, p: 1, x: [] }] };
}
S.exp = cleanExp(S.exp);
S.fx = cleanFx(S.fx);
{ const o = S.cv && typeof S.cv === 'object' ? S.cv : {}, k = c => MONS.some(x => x[0] === c && c !== 'ETC'); const q = S.dp && typeof S.dp === 'object' ? S.dp : {}; S.dp = { v: typeof q.v === 'string' ? q.v.slice(0, 16) : '', c: k(q.c) ? q.c : 'PHP', n: Number.isInteger(q.n) && q.n > 1 && q.n < 51 ? q.n : 4, m: typeof q.m === 'string' ? q.m.slice(0, 20) : '', r: [1, 10, 100].includes(q.r) ? q.r : 10 }; S.cv = { v: typeof o.v === 'string' ? o.v.slice(0, 16) : '500', f: k(o.f) ? o.f : 'PHP', t: k(o.t) ? o.t : 'KRW' }; }
{ const a = v => [...new Set(Array.isArray(v) ? v : [])]; S.my = { t: a(S.my.t).filter(x => typeof x === 'string' && [...BAG, ...OLD_T, ...LOVE, ...FAM, ...CRU].some(t => t.id === x)), c: a(S.my.c).filter(byId), d: isDay(S.my.d) ? S.my.d : '' }; }
/* 저장된 값이 깨졌거나 예전 모양이어도 앱이 멈추지 않게 다듬어요 */
{ const ob = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {}, st = (l, n) => (Array.isArray(l) ? l : []).filter(x => typeof x === 'string' && x).map(x => x.slice(0, n)), nn = (v, d, a, b) => v === '' ? '' : Number.isFinite(+v) && v !== null && typeof v !== 'object' ? Math.max(a, Math.min(b, +v)) : d, P = S.pack, A = S.air, F = S.fam;
  S.big = S.big ? 1 : 0; S.dark = S.dark ? 1 : 0; S.recent = st(S.recent, 5).filter(byId).slice(0, 3); S.done = ob(S.done); S.open = ob(S.open); S.med = st(S.med, 80); S.alg = typeof S.alg === 'string' ? S.alg.slice(0, 80) : '';
  if (!byId(P.c)) P.c = 'ph'; P.d = Math.round(nn(P.d, 5, 1, 365)) || 5; P.who = st(P.who, 9).filter(x => ['alone', 'two', 'old', 'kid', 'baby'].includes(x)); P.ck = ob(P.ck); { const o = {}; Object.keys(ob(P.add)).filter(byId).forEach(k => { const l = [...new Set(st(P.add[k], 40))]; if (l.length) o[k] = l; }); P.add = o; }
  if (!AIR[A.t]) A.t = 't1'; A.ck = ob(A.ck); A.time = /^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(A.time) ? A.time.slice(0, 16) : ''; A.gate = typeof A.gate === 'string' ? A.gate.slice(0, 8) : ''; if (![60, 90, 120].includes(A.first)) A.first = 60;
  if (![0, 1, 2].includes(S.trip.st)) S.trip.st = 1; S.trip.a = ob(S.trip.a); S.trip.d = ob(S.trip.d); Object.keys(S.trip.d).forEach(k => { const t = BAG.find(x => x.id === k), l = S.trip.d[k]; if (!t || !Array.isArray(l) || l.length !== t.legs.length || !l.every(x => Number.isInteger(x) && x > 0 && x < 100)) delete S.trip.d[k]; });
  F.n = Math.round(nn(F.n, 4, 1, 200)) || 4; F.nt = Math.round(nn(F.nt, 3, 0, 365)) || 0; F.rooms = Math.round(nn(F.rooms, 2, 0, 200)) || 0; ['air', 'room', 'car', 'food'].forEach(k => F[k] = nn(F[k], '', 0, 99999)); F.hs = (Array.isArray(F.hs) ? F.hs : []).filter(h => Array.isArray(h) && typeof h[0] === 'string' && Number.isInteger(h[1]) && h[1] > 0).map(h => [h[0].slice(0, 12), Math.min(h[1], 50)]); }
/* 금액 "1,200.5" → 1200.5 */
const amt = s => { s = String(s).trim().replace(/^[₩₱¥$€£฿]\s*/, '').replace(/\s*원$/, ''); return /^(\d{1,3}(,\d{3})+|\d+)(\.\d{1,2})?$/.test(s) ? +s.replace(/,/g, '') : NaN; };
const keepX = f => { const g = $('form[data-f=exp]').elements, o = [g.v.value, g.m.value, g.d.value]; f(); redo(); const n = $('form[data-f=exp]').elements; n.v.value = o[0]; n.m.value = o[1]; n.d.value = o[2]; };

/* ---- 나의 여행: 고른 코스, 나라, 경비, 짐, 비행기를 한곳에 ---- */
const myTrip = id => { let t = BAG.find(x => x.id === id); if (t) { const m = bagSum(t); return { h: 'trip/' + id, f: '🎒', t: t.t, s: `${m.n}일 · 한 사람 약 ${man(m.all)}${t.air || m.air ? '' : ' (한국 왕복 항공권 빼고)'}`, c: [...new Set(t.legs.map(l => RATE[l[0]][4]).filter(Boolean))] }; }
  for (const [l, k] of [[OLD_T, 'old'], [LOVE, 'love'], [FAM, 'fam'], [CRU, 'cru']]) if ((t = l.find(x => x.id === id))) return { h: 'trip/' + k, o: 1, f: t.f || '🚢', t: t.t, s: k === 'cru' ? t.port + ' 출발' : t.d, c: t.c ? [t.c] : [] }; };
const dleft = d => { const n = Math.round((Date.parse(d) - Date.parse(today())) / 864e5); return n > 0 ? `떠나기까지 ${n}일` : n ? `여행 ${1 - n}일째` : '오늘 떠나요!'; };
const dplus = (d, n) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10), dsh = d => +d.slice(5, 7) + '/' + +d.slice(8);
/* 고른 코스의 일정. 코스를 하나만 담고 떠나는 날을 넣으면 날짜까지 붙여요 */
function myPlan(id, d) {
  const b = BAG.find(x => x.id === id); if (b) { const n = daysOf(b); let k = 0; return `<ol class="myp">${b.legs.map((l, i) => { const s = k; k += n[i]; return `<li><b>${d ? `${dsh(dplus(d, s))}~${dsh(dplus(d, k - 1))}` : n[i] + '일'}</b><span>${RATE[l[0]][0]}<small>${d ? n[i] + '일 · ' : ''}${l[2]}</small></span></li>`; }).join('')}</ol>`; }
  const t = [...OLD_T, ...LOVE].find(x => x.id === id); return t ? lines(t.plan, 'ol') : '';
}
function myPage() {
  const M = S.my, ts = M.t.map(id => [id, myTrip(id)]), cs = [...new Set([...M.c, ...ts.flatMap(x => x[1].c)])].map(byId), x = X(), tot = byCur(x.x), pn = packN(), t = bt(), fly = t && t > Date.now() - 36e5, one = ts.length === 1 ? M.d : '';
  return `${top('⭐ 나의 여행', '이 휴대폰에만 저장돼요')}
  <section class="al myd"><label for="my-d">📅 떠나는 날</label>${M.d ? `<p class="dd" role="status">${dleft(M.d)}</p>` : ''}<input id="my-d" type="date" value="${M.d}">${M.d ? '<button class="tx" data-a="mydx">날짜 지우기</button>' : ''}</section>
  <div class="myg"><a href="#/exp"><span>🧾 쓴 돈</span>${tot.length ? tot.slice(0, 2).map(([k, v]) => `<b>${mon(v, k)}</b>`).join('') + (tot.length > 2 ? `<small>외 ${tot.length - 2}가지 돈</small>` : '') : '<b>0원</b>'}<small>경비 적기 ›</small></a>${!cs.length || cs.some(c => c.id === S.pack.c) ? `<a href="#/pack"><span>🧳 짐 싸기</span><b>${pn[0]} / ${pn[1]}개</b><small>${byId(S.pack.c).ko} ${S.pack.d}일 ›</small></a>` : `<a href="#/pack/${cs[0].id}"><span>🧳 짐 싸기</span><b>시작 전</b><small>${cs[0].ko} 짐 목록 열기 ›</small></a>`}<a href="#/air"><span>✈️ 비행기</span><b>${fly ? new Date(t).toLocaleString('ko-KR', { timeZone: 'Asia/Seoul', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }) : '아직 없음'}</b><small>${fly ? '탑승' + (S.air.gate ? ' · 탑승구 ' + E(S.air.gate) : '') : '탑승 시간 넣기'} ›</small></a><a href="${cs.length === 1 ? '#/sos/' + cs[0].id : cs.length ? '#/my' : '#/'}" ${cs.length > 1 ? 'data-a="myc"' : ''}><span>🌏 갈 나라</span><b>${cs.length ? cs[0].ko + (cs.length > 1 ? ` 외 ${cs.length - 1}곳` : '') : '아직 없음'}</b><small>${cs.length ? '긴급 전화 보기' : '나라 찾기'} ›</small></a></div>
  <a class="bt ln full" href="#/offl">📥 떠나기 전에 지도·번역 받기</a>
  <h2>🗺️ 여행 일정</h2>${ts.map(([id, q]) => `<section class="myr"><div class="myh"><a href="#/${q.h}" ${q.o ? `data-a="topen" data-v="${id}"` : ''}><b>${q.f} ${q.t}</b><small>${q.s}</small></a><button class="x" data-a="my" data-v="t,${id}" aria-label="${q.t} 빼기">✕</button></div>${myPlan(id, one)}</section>`).join('') || '<p class="hint">마음에 드는 코스에서 <b>나의 여행에 담기</b>를 누르면 일정이 여기에 나와요.</p>'}${ts.length > 1 && M.d ? '<p class="hint">코스를 하나만 남기면 일정에 날짜도 나와요.</p>' : ''}<a class="bt ln full" href="#/trip">여행 코스 ${ts.length ? '더 ' : ''}고르기</a>
  <h2 id="myc">🌏 갈 나라</h2>${cs.map(c => `<section class="myr"><div class="myh"><a href="#/c/${c.id}"><b>${c.flag} ${c.ko}</b></a>${M.c.includes(c.id) ? `<button class="x" data-a="my" data-v="c,${c.id}" aria-label="${c.ko} 빼기">✕</button>` : ''}</div><nav aria-label="${c.ko}"><a href="#/sos/${c.id}">🚨 긴급 전화</a><a href="#/sick/${c.id}">🤒 아플 때</a><a href="#/pack/${c.id}">🧳 짐 싸기</a></nav></section>`).join('') || '<p class="hint">나라 화면에서 <b>나의 여행에 담기</b>를 눌러요. 코스를 담으면 그 코스의 나라도 함께 나와요.</p>'}<a class="bt ln full" href="#/">나라 ${cs.length ? '더 ' : ''}찾기</a>${foot()}`;
}

/* ---- 환율 계산기 ---- */
const cvR = () => { const { f, t } = S.cv, a = rate(f), b = rate(t); return a && b ? a / b : 0; };
const cvM = (v, c) => NOD(c) ? mon(Math.round(v), c) : v && v < .01 ? '0.01 ' + uni(c) + '보다 적어요' : mon(v, c);
const cvOut = () => { const { v, f, t } = S.cv, n = amt(v), k = cvR(); if (!k) return `<span>${curN(rate(f) ? t : f)} 환율이 아직 없어요. 인터넷이 될 때 앱을 열어 주세요.</span>`; if (!(n >= 0)) return '<span>금액을 넣으면 여기에 나와요.</span>'; return `<span>${mon(n, f)}</span><b>${n * k && n * k < .01 && !NOD(t) ? '' : '약 '}${t === 'KRW' && n * k >= 1e4 ? won(n * k) : cvM(n * k, t)}</b>`; };
const cvTab = () => { const { f, t } = S.cv, k = cvR(); if (!k) return ''; const u = NOD(f) ? (rate(f) < .3 ? 1e4 : rate(f) < 2 ? 1e3 : 100) : 10; return `<h2>많이 쓰는 금액</h2><table class="cvt">${[1, 2, 5, 10, 20, 50, 100].map(x => x * u).map(x => `<tr><th>${mon(x, f)}</th><td>${t === 'KRW' && x * k >= 1e4 ? won(x * k) : cvM(x * k, t)}</td></tr>`).join('')}</table>`; };
const cvSel = (id, v, l) => `<label class="f" for="${id}">${l}</label><select id="${id}">${MONS.filter(x => x[0] !== 'ETC').map(x => `<option value="${x[0]}" ${x[0] === v ? 'selected' : ''}>${x[1]}</option>`).join('')}</select>`;
/* 더치페이: 현지 돈 몫과 원화 몫을 같이 보여 줘요. 원화는 낸 사람이 손해 보지 않게 올려요 */
const fxSeg = a => `<div class="seg">${[['', '환율'], ['split', '더치페이']].map(x => `<a href="#/fx${x[0] && '/' + x[0]}" ${x[0] === a ? 'aria-current="page"' : ''}>${x[1]}</a>`).join('')}</div>`;
function dpSum() { const { v, c, n, r } = S.dp, all = amt(v), k = rate(c); if (!(all > 0)) return null; const one = NOD(c) ? Math.ceil(all / n - 1e-9) : Math.ceil(all / n * 100 - 1e-6) / 100, w = k ? Math.ceil(all * k / n / r - 1e-6) * r : 0; return { all, one, w, k }; }
function dpOut() { const { c, n } = S.dp, q = dpSum(); if (!q) return '<div class="sum" role="status"><span>모두 낸 돈을 넣으면 한 사람 몫이 나와요.</span></div>'; const kr = c === 'KRW';
  return `<div class="sum" role="status"><span>한 사람 몫 · ${n}명</span>${kr ? `<b>${won(q.w)}</b>` : `<b>${mon(q.one, c)}</b>${q.w ? `<b>원화로는 약 ${won(q.w)}</b>` : `<span>${curN(c)} 환율이 아직 없어서 원화로는 계산하지 못했어요.</span>`}`}</div>
  ${q.w ? `<div class="mc"><b>내가 다 냈다면 받을 돈</b><span>${n - 1}명 · ${won(q.w * (n - 1))}</span></div>` : ''}<button class="bt full" data-a="dpshare">💬 친구들에게 보내기</button><button class="bt ln full" data-a="dpexp">🧾 내 몫을 경비에 적기</button>`; }
function dpText() { const { c, n, m } = S.dp, q = dpSum(), kr = c === 'KRW'; return `[${m || '더치페이'}]\n모두 ${mon(q.all, c)} ÷ ${n}명\n한 사람 ${kr ? won(q.w) : mon(q.one, c)}${!kr && q.w ? `\n원화로 보내면 ${won(q.w)}\n(${H100(c) ? '100' : '1'} ${uni(c)} = 약 ${num0(q.k * (H100(c) ? 100 : 1))}원${!S.exp.rt[c] && S.fx && S.fx.r[c] ? ', ' + S.fx.d.replace(/-/g, '.') + ' 환율' : ''})` : ''}`; }
function dpPage() { const d = S.dp;
  return `${top('💱 여행 계산기')}${fxSeg('split')}<p>현지 돈이 없는 친구는 원화로 보낼 수 있게 두 가지로 보여 줘요.</p><label class="f" for="dp-v">모두 낸 돈</label><input id="dp-v" class="cvi" type="text" inputmode="decimal" autocomplete="off" maxlength="16" placeholder="예: 1,200" value="${E(d.v)}">${cvSel('dp-c', d.c, '돈 종류')}
  <label class="f" for="dp-n">몇 명이 나눠요?</label><div class="dy"><button data-a="dpn" data-v="-1" aria-label="한 명 줄이기">−</button><input id="dp-n" type="number" inputmode="numeric" min="2" max="50" value="${d.n}"><button data-a="dpn" data-v="1" aria-label="한 명 늘리기">＋</button></div>
  <label class="f" for="dp-m">무엇을 먹었나요? <small>안 써도 돼요</small></label><input id="dp-m" class="dpm" maxlength="20" autocomplete="off" placeholder="예: 첫날 저녁" value="${E(d.m)}">
  <div id="dpo">${dpOut()}</div>
  <p class="f">원화는 이렇게 올려요</p><div class="ch">${[[1, '1원'], [10, '10원'], [100, '100원']].map(x => `<button data-a="dpr" data-v="${x[0]}" aria-pressed="${d.r === x[0]}">${x[1]} 단위</button>`).join('')}</div><p class="hint">딱 나누어떨어지지 않으면 낸 사람이 손해 보지 않게 조금 올려요. 봉사료나 팁도 냈으면 모두 낸 돈에 함께 넣어요. 카드로 냈고 빠져나간 원화 금액을 알면 돈 종류를 ‘원’으로 바꿔 그 금액을 넣는 것이 더 정확해요.</p>${d.c === 'KRW' ? '' : fxNote([d.c])}${foot()}`; }
function fxPage(a) {
  if (a === 'split') return dpPage(); const { v, f, t } = S.cv, l = [f, t].filter((x, i, a) => x !== 'KRW' && a.indexOf(x) === i);
  return `${top('💱 여행 계산기')}${fxSeg('')}<label class="f" for="cv-v">금액</label><input id="cv-v" class="cvi" type="text" inputmode="decimal" autocomplete="off" maxlength="16" placeholder="예: 500" value="${E(v)}">${cvSel('cv-f', f, '이 돈을')}<button class="bt ln full" data-a="cvsw">⇅ 두 돈 바꾸기</button>${cvSel('cv-t', t, '이 돈으로')}
  <div class="sum" id="cvo" role="status">${cvOut()}</div><div id="cvtb">${cvTab()}</div>${l.length ? fxNote(l) : ''}<a class="bt full" href="#/exp">🧾 쓴 돈 적으러 가기</a>${foot()}`;
}

/* ---- 지도와 번역 미리 받기 ---- */
const GH = 'https://support.google.com/';
function offlPage() {
  return `${top('📥 지도와 번역 미리 받기', '인터넷이 없는 곳에서도 쓰는 방법')}<p>떠나기 전에 <b>와이파이가 되는 곳에서</b> 받아 두세요. 구글 지도와 구글 번역은 이 앱과 다른 앱이라 휴대폰에 따로 깔려 있어야 해요. 없으면 아래 단추로 무료로 설치해요.</p>
  <h2 id="of-map">🗺️ 구글 지도 받기</h2><div class="bs">${inst('m')}</div><p class="hint">아이폰과 안드로이드 모두 이 순서예요.</p><ol class="st"><li><b>구글 지도</b> 앱을 열고 로그인해요.</li><li>내 <b>프로필 사진</b>을 눌러요. 사진이 없으면 이름 첫 글자가 보여요.</li><li><b>오프라인 지도</b>를 눌러요.</li><li><b>내 지도 선택</b>을 눌러요.</li><li>갈 도시가 네모 안에 들어오게 지도를 움직이고 <b>다운로드</b>를 눌러요.</li></ol>
  <h3>받은 지도로 되는 것</h3><p>평소처럼 지도를 열면 돼요. 가는 길 전체가 받은 지도 안에 있으면 자동차 길도 안내해 줘요.</p><h3>인터넷이 있어야 되는 것</h3><p>버스·지하철, 자전거, <b>걸어가는 길 안내</b>는 인터넷이 있어야 해요. 막히는 길도 안 나와요.</p>
  <p class="note">받은 지도는 기한이 있어요. 떠나기 며칠 전에 <b>오프라인 지도</b>에서 기한을 보고, 오래됐으면 <b>업데이트</b>를 눌러요. 지도를 받을 수 없는 나라나 지역도 있어요.</p>${src([['구글 지도 도움말 (아이폰)', GH + 'maps/answer/6291838?hl=ko&co=GENIE.Platform%3DiOS'], ['구글 지도 도움말 (안드로이드)', GH + 'maps/answer/6291838?hl=ko&co=GENIE.Platform%3DAndroid']])}
  <h2 id="of-tr">💬 구글 번역 받기</h2><div class="bs">${inst('t')}</div><ol class="st"><li><b>구글 번역</b> 앱을 열어요.</li><li>화면에 보이는 <b>언어 이름</b>을 눌러요.</li><li>갈 나라 말 옆의 <b>다운로드</b> 그림을 눌러요. 그림이 없는 말은 받을 수 없어요.</li><li>받겠냐고 물으면 <b>다운로드</b>를 눌러요.</li><li><b>한국어</b>도 똑같이 받아요.</li></ol>
  <h3>메뉴판이나 간판 번역하기</h3><p>두 나라 말을 모두 받아 두면 인터넷이 없어도 돼요. 번역 앱에서 <b>카메라</b>를 누르고 글자를 비춰요. 카메라로 번역할 수 없는 말도 있어요.</p>${src([['구글 번역 도움말 (언어 받기)', GH + 'translate/answer/6142473?hl=ko&co=GENIE.Platform%3DiOS'], ['구글 번역 도움말 (카메라)', GH + 'translate/answer/6142483?hl=ko&co=GENIE.Platform%3DiOS']])}
  <h2>🔗 이 앱과 함께 쓰는 방법</h2><section class="tp"><h3>지도는 눌러서 이어져요</h3><p>이 앱에서 📍 지도를 누르면 <b>구글 지도 앱에서 그곳이 열려요.</b> 구글 지도 앱이 없으면 인터넷 창으로 열려요.</p><p>인터넷이 없을 때 누르면 <b>곳 이름을 복사하는 창</b>이 나와요. 복사한 이름을 구글 지도 검색창에 붙여 넣어요. 받아 둔 지도 안에 있는 곳만 찾을 수 있어요.</p>${src(['구글 지도 링크 안내', 'https://developers.google.com/maps/documentation/urls/get-started'])}</section>
  <section class="tp"><h3>번역은 따로 열어요</h3><p>구글 번역은 이 앱과 바로 이어지지 않아요. 번역 앱을 따로 열어서 써요.</p><p>나라별 <b>기본 인사</b>와 <b>아플 때 보여 주는 문장</b>은 이 앱에 들어 있어서 번역 앱이 없어도, 인터넷이 없어도 볼 수 있어요.</p></section>
  <p class="note">이 앱이 지도나 언어를 대신 받아 주지는 못해요. 위 순서대로 직접 받아야 해요.</p>
  <h2>받은 뒤에 꼭 해 봐요</h2><ol class="st"><li>비행기 모드를 켜고 와이파이도 꺼요.</li><li>구글 지도에서 갈 도시를 크게 봐요. 골목 이름까지 보이면 잘 받은 거예요.</li><li>구글 번역에 “화장실이 어디예요?”를 적어 봐요.</li></ol><p class="src no">받은 뒤에 해 보는 방법은 일반 여행 팁이에요</p>
  <p class="note"><b>중국 본토는 구글이 막혀 있어요.</b> 구글 지도만 믿고 가지 않아요. <a href="#/c/cn/net">중국 인터넷·앱 보기 ›</a></p>${foot()}`;
}
/* 인터넷이 없을 때 지도를 누르면 곳 이름을 복사하게 해요 */
let MQ = '';
function mapSheet(q) { MQ = q; const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1), h = ios ? 'comgooglemaps://?q=' + encodeURIComponent(q) : /Android/.test(navigator.userAgent) ? 'geo:0,0?q=' + encodeURIComponent(q) : '';
  $('#modal').innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="인터넷 없이 지도 보기"><h2>지금은 인터넷이 없어요</h2><p>구글 지도에서 미리 받아 둔 지도로 찾아요. 받아 둔 지도 안에 있는 곳만 나와요.</p><p class="lo"><b>${E(q)}</b></p><button class="bt full" data-a="mapcp">곳 이름 복사하기</button>${h ? `<a class="bt ln full" href="${E(h)}">구글 지도 앱 열기</a><p class="hint">앱이 안 열리면 이름을 복사해서 구글 지도 검색창에 붙여 넣어요.</p>` : ''}<button class="bt ln full" data-a="close">닫기</button></div>`; openM('#modal button'); }
document.addEventListener('click', e => { const l = e.target.closest('a[href^="https://www.google.com/maps/search/"]'); if (!l || navigator.onLine) return; e.preventDefault(); mapSheet(new URL(l.href).searchParams.get('query') || ''); });

/* ---- 짐 ---- */
const WHO = [['alone', '혼자'], ['two', '친구·연인'], ['old', '부모님'], ['kid', '아이'], ['baby', '유아']];
const isLong = () => S.pack.d >= 15;
const okP = w => !w || w.split(' ').some(x => x === 'l' ? isLong() : x === S.pack.c || S.pack.who.includes(x));
const pk = n => S.pack.c + '/' + n;
function packList() {
  const L = PACK.map(([h, l]) => [h, l.filter(i => okP(i[2])).map(i => [i[0], i[1]])]).filter(x => x[1].length);
  L.find(x => x[0] === '옷')[1].unshift(...clothes(S.pack.d).map(x => [x[0], x[1] + '개', 1]));
  if (!isLong()) L.find(x => x[0] === '씻기·건강')[1].push(['먹던 약', '원래 포장 그대로 들고 타요'], ['감기약·해열진통제', '나라마다 못 가져가는 성분이 있어요'], ['지사제·소화제', ''], ['알레르기약·밴드', ''], ['여행자 보험 24시간 전화번호', '휴대폰에 저장해요']);
  const base = new Set([...L.flatMap(x => x[1].map(i => i[0])), ...(isLong() ? MEDS.map(m => m[0]) : [])]), mine = (S.pack.add[S.pack.c] || []).filter(x => !base.has(x)); if (mine.length) L.push(['내가 더한 것', mine.map(x => [x, '', 0, 1])]);
  return L;
}
const pi = (n, w, x) => `<li><label><input type="checkbox" data-a="pk" data-v="${E(n)}" ${S.pack.ck[pk(n)] ? 'checked' : ''}><span><b>${E(n)}</b>${w ? `<small>${E(w)}</small>` : ''}</span></label>${x ? `<button class="x" data-a="pdel" data-v="${E(n)}" aria-label="${E(n)} 지우기">✕</button>` : ''}</li>`;
const packN = () => { const l = [...packList().flatMap(x => x[1].map(i => i[0])), ...(isLong() ? MEDS.map(m => m[0]) : [])]; return [l.filter(x => S.pack.ck[pk(x)]).length, l.length]; };
function pack() {
  const c = byId(S.pack.c), L = packList(), all = [...L.flatMap(x => x[1].map(i => i[0])), ...(isLong() ? MEDS.map(m => m[0]) : [])], n = all.filter(x => S.pack.ck[pk(x)]).length;
  return `${top('🧳 짐 싸기')}<label class="f" for="pc">어디로 가세요?</label><select id="pc">${C.map(x => `<option value="${x.id}" ${x.id === c.id ? 'selected' : ''}>${x.flag} ${x.ko}</option>`).join('')}</select>
  <label class="f" for="pd">며칠 머무세요?</label><div class="dy"><button data-a="day" data-v="-1" aria-label="하루 줄이기">−</button><input id="pd" type="number" inputmode="numeric" min="1" max="365" value="${S.pack.d}"><button data-a="day" data-v="1" aria-label="하루 늘리기">＋</button></div>
  <div class="seg"><button data-a="len" data-v="5" aria-pressed="${!isLong()}">단기</button><button data-a="len" data-v="30" aria-pressed="${isLong()}">장기</button></div><p class="hint">15일부터 장기 목록이 나와요. 약과 서류가 더 늘어나요. 여러 나라에 가면 위에서 나라를 바꿔 하나씩 확인해요.</p>
  <p class="f">누구와 가세요?</p><div class="ch">${WHO.map(w => `<button data-a="who" data-v="${w[0]}" aria-pressed="${S.pack.who.includes(w[0])}">${w[1]}</button>`).join('')}</div>
  <div class="pg" role="status"><b>${n}</b> / ${all.length}개 챙겼어요<i style="width:${all.length ? n / all.length * 100 : 0}%"></i></div>
  ${isLong() ? `<section class="md"><h2>💊 의약품 (꼭 챙기세요)</h2><ul class="pl">${MEDS.map(m => pi(m[0], m[1])).join('')}</ul><h3>내 약 카드</h3><p class="hint">이 휴대폰에만 저장돼요. 병원이나 약국에서 보여 주세요.</p>${S.med.map((m, i) => `<div class="mc"><b>${E(m)}</b><button class="x" data-a="mdel" data-v="${i}" aria-label="${E(m)} 지우기">✕</button></div>`).join('')}<form data-f="med" class="ad"><input name="v" maxlength="80" aria-label="약 이름과 용량" placeholder="영어 성분명, 용량, 하루 횟수"><button class="bt">추가</button></form></section>` : ''}
  ${L.map(x => `<h2>${x[0]}</h2>${x[0] === '옷' && S.pack.d > 7 ? '<p class="hint">일주일마다 빨래할 때의 수예요. 빨래하기 어려우면 더 챙겨요.</p>' : ''}${x[0] === '필수' ? `<p><a href="#/c/${c.id}/entry">${c.ko} 입국할 때 필요한 것 보기 ›</a></p>` : ''}<ul class="pl">${x[1].map(i => pi(i[0], i[1], i[3])).join('')}</ul>`).join('')}
  <form data-f="add" class="ad"><input name="v" maxlength="40" aria-label="직접 추가할 물건" placeholder="더 챙길 물건"><button class="bt">추가</button></form>
  <section class="np"><h2>🚫 가져가지 마세요</h2><ul>${NOPACK.filter(x => okP(x[2])).map(x => `<li><b>${x[0]}</b> ${x[1]}</li>`).join('')}</ul>${src([['영국 정부 (태국)', 'https://www.gov.uk/foreign-travel-advice/thailand/safety-and-security'], ['싱가포르 이민국', 'https://www.ica.gov.sg/enteranddeparting/before/enteranddeparting_before_whattobring'], ['대만 이민서', 'https://www.immigration.gov.tw/5475/5478/141457/141990/413532/cp_news']])}</section>
  <button class="bt full" data-a="share">💬 목록 보내기</button><button class="tx" data-a="preset">체크 모두 지우기</button>${foot()}`;
}
function shareText() { const c = byId(S.pack.c); return `[${c.flag} ${c.ko} 짐 목록 · ${S.pack.d}일]\n` + [...(isLong() ? [['의약품', MEDS]] : []), ...packList()].map(x => `\n■ ${x[0]}\n` + x[1].map(i => (S.pack.ck[pk(i[0])] ? '✅ ' : '⬜ ') + i[0] + (i[2] === 1 ? ' ' + i[1] : '')).join('\n')).join('\n') + '\n\nTravel-wiki\nhttps://chrisckychung.github.io/travel-wiki/'; }

/* ---- 공항 ---- */
let AT = 'dep', RG = {}, AC = null;
const bt = () => { const t = S.air.time ? new Date(S.air.time + ':00+09:00').getTime() : NaN; /* 한국 공항만 있으니 늘 한국 시간으로 읽어요. 휴대폰 시간대가 바뀌어도 그대로예요 */ return isNaN(t) ? 0 : t; };
function air() {
  const a = S.air, A = AIR[a.t], ix = STEPS.findIndex((x, i) => !a.ck[i]), t = bt();
  const cd = `<div id="cd" class="cd" role="timer"></div>`;
  return `${top('✈️ 공항')}<div class="seg">${[['dep', '출발'], ['fun', '시간 보내기'], ['help', '문제 생겼을 때'], ['back', '돌아올 때']].map(x => `<button data-a="at" data-v="${x[0]}" aria-pressed="${AT === x[0]}">${x[1]}</button>`).join('')}</div>${t ? cd : ''}
  ${AT === 'dep' ? `<p class="f">어느 공항에 계세요?</p><div class="ch">${Object.keys(AIR).map(k => `<button data-a="term" data-v="${k}" aria-pressed="${a.t === k}">${AIR[k].n}</button>`).join('')}</div>
   ${a.t !== 'gmp' ? `<p class="note">대한항공·아시아나·진에어·에어부산·에어서울은 <b>2터미널</b>이에요. 다른 항공사는 항공권에서 T1인지 T2인지 확인하세요. 두 항공사가 함께 파는 표(공동운항)는 실제로 타는 항공사의 터미널로 가요.</p>${src(['KB금융 인천공항 안내 (2026-01-15)', 'https://kbthink.com/life/card/incheon-airport-terminal.html'])}` : '<p class="note">김포공항은 국제선과 국내선 건물이 달라요. 표지판에서 ‘국제선’을 따라가세요.</p>'}
   <h2>지금 할 일</h2><ol class="sp">${STEPS.map((s, i) => `<li class="${a.ck[i] ? 'dn' : i === ix ? 'nw' : ''}"><label><input type="checkbox" data-a="sk" data-v="${i}" ${a.ck[i] ? 'checked' : ''}><b>${s[0]}</b></label>${i === ix ? `<p>${s[1]}</p>` : ''}</li>`).join('')}</ol>${ix < 0 ? '<p class="note">모두 마쳤어요. 좋은 여행 되세요!</p>' : ''}<button class="tx" data-a="sreset">체크만 지우기</button><button class="tx" data-a="anew">다음 비행기로 새로 시작</button>
   <section class="al"><h2>⏰ 탑승 알림</h2><p>탑승권에 적힌 <b>탑승 시간</b>을 넣으세요. 출발 시간이 아니에요.</p><label class="f" for="bt">탑승 시간 <small>한국 시간</small></label><input id="bt" type="datetime-local" value="${E(a.time)}"><label class="f" for="bg">탑승구 <small>몰라도 돼요</small></label><input id="bg" maxlength="8" value="${E(a.gate)}">
   <p class="f">첫 알림</p><div class="ch">${[[60, '1시간 전'], [90, '1시간 30분 전'], [120, '2시간 전']].map(x => `<button data-a="first" data-v="${x[0]}" aria-pressed="${a.first === x[0]}">${x[1]}</button>`).join('')}</div><p class="hint">그다음 30분 전과 10분 전에도 알려드려요. <b>앱을 닫거나 화면이 꺼지면 앱 알림은 울리지 않아요.</b> 아래 단추로 달력에도 꼭 넣어요.</p>
   <button class="bt full" data-a="ics">📅 휴대폰 달력에 알림 넣기</button><p class="hint">지연되거나 탑승구가 바뀌면 이 알림은 자동으로 바뀌지 않아요. 시간을 고쳐 다시 넣으면 달력에 둘이 될 수 있으니 예전 것은 지워요. 공항 전광판을 꼭 확인하세요. 무음이나 방해 금지 모드에서는 소리가 안 날 수 있어요.</p></section>
   <h2>보조배터리</h2><p>한 사람에 2개까지, 160Wh 이하만 들고 탈 수 있어요. 짐으로 부치면 안 돼요. 100Wh가 넘으면 항공사에 먼저 허락을 받아야 할 수 있어요. 단자를 테이프로 가리거나 하나씩 비닐봉지에 담아요. 비행기 안에서 충전하거나 쓰면 안 되고, 선반이 아니라 몸 가까이에 둬요.</p>${src([S_BAT, ['정책브리핑 (100Wh 넘는 것, 2026-04)', 'https://m.korea.kr/news/reporterView.do?newsId=148962296'], ['정책브리핑 (봉지·선반, 2025-02)', 'https://www.korea.kr/news/policyNewsView.do?newsId=148939574']])}` : ''}
  ${AT === 'fun' ? `
   <div class="ch">${Object.keys(AIR).map(k => `<button data-a="term" data-v="${k}" aria-pressed="${a.t === k}">${AIR[k].n}</button>`).join('')}</div>${[['pre', '보안검색 들어가기 전'], ['post', '들어간 뒤']].map(x => `<h2>${x[1]}</h2><ul class="fc">${FAC[a.t][x[0]].map(f => `<li><b>${f[0]}</b><span>${f[1]}</span></li>`).join('')}</ul>`).join('')}${FAC[a.t].s ? src(FAC[a.t].s) : ''}<p class="hint">시간과 자리는 바뀔 수 있어요. 지금 문 연 곳은 공항 홈페이지에서 확인해 주세요.</p>${link(a.t === 'gmp' ? 'https://www.airport.co.kr/gimpo/' : 'https://www.airport.kr', (a.t === 'gmp' ? '김포' : '인천') + '공항 홈페이지', 'bt full ln')}
   <h2>라운지에 들어가는 방법</h2><ul class="dl"><li>비즈니스석이나 항공사 우수회원</li><li>라운지 혜택이 있는 신용카드 (카드 앱에서 남은 횟수 확인)</li><li>돈을 내고 들어가는 라운지나 이용권</li></ul>` : ''}
  ${AT === 'help' ? AIRHELP.filter(h => !h[3] || h[3] === (a.t === 'gmp' ? 'g' : 'i')).map((h, i) => acc('air' + i, h[0], `<p>${h[1]}</p>${src(h[2])}`)).join('') + link(gmap(A.q), '📍 ' + A.n + ' 지도 <small>(인터넷 필요)</small>', 'mp') : ''}
  ${AT === 'back' ? BACK.map(b => `<section class="tp"><h3>${b[0]}</h3><p>${b[1]}</p>${src(b[2])}</section>`).join('') : ''}${foot()}`;
}
const beep = () => { try { if (!AC) return; [0, .3, .6].forEach(d => { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = 880; g.gain.value = .25; o.connect(g).connect(AC.destination); o.start(AC.currentTime + d); o.stop(AC.currentTime + d + .18); }); } catch (e) {} };
function tick() {
  const t = bt(); if (!t) return; const ms = t - Date.now(), e = $('#cd');
  if (e) { const s = ms < -36e5 ? '저장된 탑승 시간이 지났어요' : leftText(ms); if (e.textContent !== s) e.textContent = s; e.className = 'cd' + (ms < -36e5 ? '' : ms <= 6e5 ? ' r' : ms <= 18e5 ? ' o' : ''); }
  /* 화면이 꺼졌다 켜져도 놓친 알림 가운데 가장 최근 것 하나를 바로 알려요 */
  if (ms > 0) { const due = ALM(S.air.first).filter(a => ms <= a[0] * 6e4).sort((a, b) => a[0] - b[0]); if (due.length && !RG[t + '/' + due[0][0]]) { due.forEach(a => RG[t + '/' + a[0]] = 1); toast('⏰ ' + due[0][1]); beep(); } }
}
setInterval(tick, 1000); document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });

/* ---- 틀 ---- */
let tt; const toast = m => { if (BAD) m = BADM; const e = $('#toast'); e.textContent = m; e.className = 'on'; clearTimeout(tt); tt = setTimeout(() => e.className = '', 3200); };
function look() { const h = document.documentElement.dataset; h.big = S.big; h.dark = S.dark; }
/* 지나온 화면을 앱이 직접 기억해요. 미리보기처럼 브라우저 뒤로 가기가 막힌 곳에서도 ‹ 버튼이 돼요. */
let CUR = location.hash || '#/'; const PAST = [CUR], IN = window.top !== window; /* IN: 다른 화면 안에 끼워 넣은 미리보기 */
function route() { return CUR.replace(/^#\/?/, '').split('/'); }
function moved(h, swap) { if (h === CUR) return; if (PAST[PAST.length - 2] === h) PAST.pop(); else if (swap) PAST[PAST.length - 1] = h; else PAST.push(h); CUR = h; render(); }
function swapTo(h) { moved(h, 1); if (!IN) try { location.replace(h); } catch (e) {} }
function go(h) { moved(h); if (!IN) location.hash = CUR; }
function goBack() {
  const h = PAST.length > 1 ? PAST[PAST.length - 2] : '#/', from = CUR;
  const force = () => { if (CUR !== from) return; if (PAST.length > 1) PAST.pop(); else PAST[0] = h; CUR = h; render(); if (!IN) try { location.replace(h); } catch (e) {} };
  if (PAST.length > 1 && !IN) { history.back(); setTimeout(force, 300); } else force();
}
function render(keep) {
  const [p, a, b] = route(), y = scrollY, c = byId(a); let h;
  if (p === 'air' && ['help', 'back'].includes(a)) { AT = a; CUR = PAST[PAST.length - 1] = '#/air'; if (!IN && location.hash.startsWith('#/air/')) try { history.replaceState(null, '', '#/air'); } catch (e) {} }
  if (p === 'pack' && c) { S.pack.c = a; save(); CUR = PAST[PAST.length - 1] = '#/pack'; if (!IN && location.hash.startsWith('#/pack/')) try { history.replaceState(null, '', '#/pack'); } catch (e) {} }
  if (p === 'c' && c) h = country(c, b); else if (p === 'sos' && c) h = sos(c); else if (p === 'r') h = region(a); else if (p === 't') h = topic(a); else if (p === 'rec') h = recPage(a === undefined || a === '' ? new Date().getMonth() : ((+a || 0) % 12 + 12) % 12); else if (p === 'pack') h = pack(); else if (p === 'air') h = air(); else if (p === 'trip') h = trips(a); else if (p === 'money') h = moneyPage(); else if (p === 'alert') h = alertPage(); else if (p === 'dont') h = dontPage(); else if (p === 'exp') h = expPage(); else if (p === 'my') h = myPage(); else if (p === 'offl') h = offlPage(); else if (p === 'fx') h = fxPage(a); else if (p === 'bord') h = bordPage(a); else if (p === 'sick') h = c ? sick(c) : sickPage(); else h = home();
  if (p !== 'c') CT = null;
  app.innerHTML = h; const tab = p === 'air' ? 'air' : p === 'rec' ? 'rec' : p === 'trip' ? 'trip' : p === 'fx' ? 'fx' : ['exp', 'my', 'pack'].includes(p) ? 'my' : 'home';
  document.querySelectorAll('#tab a').forEach(x => x.dataset.t === tab ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
  tick(); if (keep) scrollTo(0, y); else { scrollTo(0, 0); if (p === 'offl' && /^(map|tr)$/.test(a)) $('#of-' + a).scrollIntoView({ block: 'start' }); if (p === 'c' && b) { const d = $(`[data-k="${a}/${b}"]`); if (d) d.scrollIntoView({ block: 'start' }); } }
}
const redo = () => { const f = document.activeElement, s = f && f.dataset && f.dataset.a ? `[data-a="${f.dataset.a}"][data-v="${CSS.escape(f.dataset.v || '')}"]` : f && f.id ? '#' + f.id : ''; save(); render(1); if (s) { const e = $(s); if (e) e.focus({ preventScroll: true }); } };
const copy = async t => { try { await navigator.clipboard.writeText(t); toast('복사했어요. 카톡이나 문자에 붙여 넣으세요.'); } catch (e) { toast('복사하지 못했어요.'); } };
const send = async t => { if (navigator.share) { try { await navigator.share({ text: t }); } catch (x) { if (x.name !== 'AbortError') copy(t); } } else copy(t); };
/* 옷 수가 바뀌면 그 옷의 체크를 풀어요. 덜 챙긴 채 다 챙긴 줄 알지 않게요 */
const setDays = v => { const o = clothes(S.pack.d); S.pack.d = Math.max(1, Math.min(365, Math.round(+v) || 1)); let n = 0; clothes(S.pack.d).forEach((x, i) => { if (x[1] !== o[i][1] && S.pack.ck[pk(x[0])]) { delete S.pack.ck[pk(x[0])]; n++; } }); redo(); if (n) toast('옷 수가 바뀌어서 체크를 풀었어요. 다시 세어 봐요.'); };
/* 잘못 눌러 바로 걸리지 않게 한 번 더 물어봐요 */
let MF = null; const BACKG = () => ['#bar', '#app', '#tab'].map(x => $(x));
function openM(f) { MF = document.activeElement; $('#modal').hidden = false; BACKG().forEach(x => x.inert = true); $(f).focus(); }
function closeM() { if ($('#modal').hidden) return; $('#modal').hidden = true; BACKG().forEach(x => x.inert = false); if (MF && MF.isConnected) MF.focus({ preventScroll: true }); MF = null; }
function callAsk() { $('#modal').innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="영사안전콜센터 전화 확인"><h2>영사안전콜센터에 전화할까요?</h2><p>외교부에서 24시간 한국어로 도와줘요. 여권을 잃어버렸거나 사고·범죄를 당했을 때 걸어요.</p><p><b>경찰이나 구급차가 급하면</b> 그 나라의 긴급번호로 먼저 걸어요.</p><a class="bt full cl" href="tel:+82232100404">📞 전화하기 +82 2-3210-0404</a><button class="bt full" data-a="close">취소</button></div>`; openM('#modal button'); }
function sheet() { $('#modal').innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="화면 설정"><h2>화면 설정</h2><label class="sw"><span>큰 글자</span><input type="checkbox" data-a="big" ${S.big ? 'checked' : ''}></label><label class="sw"><span>어두운 화면</span><input type="checkbox" data-a="dark" ${S.dark ? 'checked' : ''}></label><h3>홈 화면에 추가</h3>${HOWTO}<button class="bt full" data-a="close">닫기</button></div>`; openM('#modal input'); }
document.addEventListener('click', async e => {
  if (e.target.id === 'modal') { closeM(); return; }
  const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a, v = b.dataset.v;
  if (!AC && route()[0] === 'air') try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (x) {}
  if (a === 'back') goBack(); else if (a === 'off') { OFF = '저장하는 중이에요…'; $('#ofs').textContent = OFF; offline(); }
  else if (a === 'set') sheet(); else if (a === 'call') callAsk(); else if (a === 'close') closeM();
  else if (a === 'big' || a === 'dark') { S[a] = b.checked ? 1 : 0; save(); look(); }
  else if (a === 'done') { S.done[v] ? delete S.done[v] : S.done[v] = 1; redo(); }
  else if (a === 'pk') { S.pack.ck[pk(v)] ? delete S.pack.ck[pk(v)] : S.pack.ck[pk(v)] = 1; redo(); }
  else if (a === 'day') setDays(S.pack.d + +v); else if (a === 'len') { if ((+v >= 15) !== isLong()) setDays(v); }
  else if (a === 'who') { const w = S.pack.who, i = w.indexOf(v); if (i >= 0) w.splice(i, 1); else { if (v === 'alone') w.length = 0; else if (w.includes('alone')) w.splice(w.indexOf('alone'), 1); w.push(v); } redo(); }
  else if (a === 'pdel') { S.pack.add[S.pack.c] = S.pack.add[S.pack.c].filter(x => x !== v); delete S.pack.ck[pk(v)]; redo(); }
  else if (a === 'mdel') { S.med.splice(+v, 1); redo(); }
  else if (a === 'preset') { if (confirm('이 나라의 체크를 모두 지울까요?')) { Object.keys(S.pack.ck).forEach(k => k.startsWith(S.pack.c + '/') && delete S.pack.ck[k]); redo(); } }
  else if (a === 'share') send(shareText());
  else if (a === 'topen') S.open['trip/' + v] = 1, save(), setTimeout(() => { const d = $(`[data-k="trip/${v}"]`); if (d) d.scrollIntoView({ block: 'start' }); }, 60);
  else if (a === 'my') { const [k, id] = v.split(','), l = S.my[k], i = l.indexOf(id); if (i >= 0) l.splice(i, 1); else l.push(id); redo(); if (!BAD) toast(i >= 0 ? '나의 여행에서 뺐어요.' : '나의 여행에 담았어요. 아래 메뉴에서 볼 수 있어요.'); }
  else if (a === 'myc') { e.preventDefault(); e.stopImmediatePropagation(); $('#myc').scrollIntoView({ block: 'start', behavior: 'smooth' }); }
  else if (a === 'fxnow') { if (navigator.onLine === false) toast('지금은 인터넷이 안 돼요. 연결되면 다시 눌러 주세요.'); else fxLoad(1); }
  else if (a === 'fxauto') { if (route()[0] === 'exp') keepX(() => S.exp.rt = {}); else { (route()[1] === 'split' ? [S.dp.c] : [S.cv.f, S.cv.t]).forEach(c => delete S.exp.rt[c]); redo(); } }
  else if (a === 'dpn') { S.dp.n = Math.max(2, Math.min(50, S.dp.n + +v)); redo(); } else if (a === 'dpr') { S.dp.r = +v; redo(); } else if (a === 'dpshare') { if (dpSum()) send(dpText()); }
  else if (a === 'dpexp') { const q = dpSum(), d = S.dp, kr = d.c === 'KRW'; if (q && confirm(`내 몫 ${kr ? won(q.w) : mon(q.one, d.c)}을 ‘${X().n}’ 경비에 적을까요?`)) { X().x.push([today(), 0, kr ? q.w : q.one, d.c, 0, d.m || '더치페이']); if (save()) toast('경비에 적었어요. 나의 여행에서 볼 수 있어요.'); } }
  else if (a === 'cvsw') { S.cv = { ...S.cv, f: S.cv.t, t: S.cv.f }; redo(); }
  else if (a === 'mapcp') { closeM(); try { await navigator.clipboard.writeText(MQ); toast('복사했어요. 구글 지도 검색창에 붙여 넣으세요.'); } catch (x) { toast('복사하지 못했어요. 이름을 보고 적어 주세요.'); } }
  else if (a === 'mydx') { S.my.d = ''; redo(); }
  else if (a === 'tst') { S.trip.st = +v; redo(); }
  else if (a === 'leg') { const [id, i, n] = v.split(','), t = BAG.find(x => x.id === id), d = daysOf(t); d[i] = Math.max(1, Math.min(99, d[i] + +n)); S.trip.d[id] = d; redo(); }
  else if (a === 'lreset') { delete S.trip.d[v]; redo(); }
  else if (a === 'tpack') { const [c, n, ...w] = v.split(','); S.pack.c = c; S.pack.d = +n; S.pack.who = w; const ks = Object.keys(S.pack.ck).filter(k => k.startsWith(c + '/')); if (ks.length && confirm(`${byId(c).ko} 짐 목록에 전에 체크한 것이 ${ks.length}개 있어요. 지우고 새로 시작할까요?`)) ks.forEach(k => delete S.pack.ck[k]); save(); go('#/pack'); }
  else if (a === 'hdel') { S.fam.hs.splice(+v, 1); redo(); }
  else if (a === 'bshare') send(bagText(BAG.find(x => x.id === v))); else if (a === 'fshare') { if (famSum().m) send(famText()); }
  else if (a === 'xk') keepX(() => S.exp.k = +v); else if (a === 'xmemo') keepX(() => S.exp.mm = b.checked ? 1 : 0);
  else if (a === 'xt') { S.exp.i = +v; redo(); }
  else if (a === 'xdel') { const x = X().x[+v]; if (x && confirm(`${x[5] || XC[x[1]][1]} ${mon(x[2], x[3])}, 지울까요?`)) keepX(() => X().x.splice(+v, 1)); }
  else if (a === 'xnew') { if (S.exp.l.length >= XMAX) return toast(`여행은 ${XMAX}개까지 만들 수 있어요. 안 쓰는 여행을 백업한 뒤 지워 주세요.`); S.exp.l.push({ n: '여행 ' + (S.exp.l.length + 1), bg: {}, p: 1, x: [] }); S.exp.i = S.exp.l.length - 1; save(); render(); toast('새 여행을 만들었어요. 아래에서 이름을 바꿔 주세요.'); }
  else if (a === 'xrm') { if (confirm(`‘${X().n}’ 기록 ${X().x.length}개를 모두 지울까요? 되돌릴 수 없어요.`)) { S.exp.l.splice(S.exp.i, 1); S.exp = cleanExp({ ...S.exp, i: 0 }); save(); render(); } }
  else if (a === 'xshare') send(expText()); else if (a === 'xcsv') saveFile(expCsv(), 'travel-expense.csv', 'text/csv;charset=utf-8');
  else if (a === 'xbak') { saveFile(JSON.stringify({ app: 'travel-wiki', kind: 'expense', v: 1, day: today(), exp: S.exp }), `travel-wiki-expense-${today()}.json`, 'application/json'); }
  else if (a === 'at') { AT = v; render(); } else if (a === 'term') { S.air.t = v; redo(); }
  else if (a === 'sk') { S.air.ck[v] ? delete S.air.ck[v] : S.air.ck[v] = 1; redo(); } else if (a === 'sreset') { S.air.ck = {}; redo(); } else if (a === 'anew') { if (confirm('체크, 탑승 시간, 탑승구를 모두 지울까요? 달력에 넣은 알림은 달력에서 따로 지워야 해요.')) { S.air.ck = {}; S.air.time = ''; S.air.gate = ''; RG = {}; save(); render(); } }
  else if (a === 'first') { S.air.first = +v; redo(); }
  else if (a === 'ics') { const t = bt(); if (!t) return toast('탑승 시간을 먼저 넣어 주세요.'); if (t < Date.now()) return toast('이미 지난 시간이에요. 날짜를 확인해 주세요.');
    const u = URL.createObjectURL(new Blob([boardIcs(t, S.air.first, AIR[S.air.t].n, S.air.gate, Date.now())], { type: 'text/calendar;charset=utf-8' })), l = document.createElement('a'); l.href = u; l.download = 'boarding.ics'; l.click(); setTimeout(() => URL.revokeObjectURL(u), 6e4); toast(t - Date.now() < S.air.first * 6e4 ? '첫 알림 시간은 이미 지났어요. 남은 알림만 울려요.' : '파일을 열어 달력에 추가를 눌러 주세요.'); }
  else if (a === 'loc') { const o = $('#loc'); if (!navigator.geolocation) return o.textContent = '이 휴대폰에서는 위치를 찾을 수 없어요.'; o.textContent = '위치를 찾는 중이에요…';
    navigator.geolocation.getCurrentPosition(p => { const g = p.coords.latitude.toFixed(5) + ',' + p.coords.longitude.toFixed(5), m = '지금 저는 여기 있어요: https://www.google.com/maps?q=' + g; o.innerHTML = `<p class="lo">${g} <small>(오차 약 ${Math.round(p.coords.accuracy)}m)</small></p><div class="bs"><a class="bt" href="sms:?&body=${encodeURIComponent(m)}">💬 문자로 보내기</a><button class="bt ln" data-a="cp" data-v="${E(m)}">복사하기</button></div>`; }, () => { o.textContent = '위치를 찾지 못했어요. 휴대폰 설정에서 위치 사용을 허용해 주세요.'; }, { enableHighAccuracy: true, timeout: 15000 }); }
  else if (a === 'cp') copy(v);
});
document.addEventListener('click', e => { const l = e.target.closest('a[target="_blank"]'); if (l && navigator.onLine === false && !l.href.startsWith('https://www.google.com/maps/search/')) { e.preventDefault(); toast('지금은 인터넷이 안 돼요. 연결되면 다시 눌러 주세요.'); } }, true);
document.addEventListener('input', e => { if (e.target.id === 'q') { Q = e.target.value; $('#rs').innerHTML = results(); } if (e.target.id === 'alg') { S.alg = e.target.value.trim(); save(); $('#algo').innerHTML = algT(); } if (e.target.id === 'bg') { S.air.gate = e.target.value.trim(); save(); } });
document.addEventListener('change', e => { const i = e.target.id, v = e.target.value; if (i === 'dp-c') { S.dp.c = v; redo(); } else if (i === 'dp-n') { S.dp.n = Math.max(2, Math.min(50, Math.round(+v) || 2)); redo(); } else if (i === 'cv-f' || i === 'cv-t') { const k = i.slice(3), o = k === 'f' ? 't' : 'f'; if (S.cv[o] === v) S.cv[o] = S.cv[k]; S.cv[k] = v; redo(); } else if (i === 'my-d') { S.my.d = isDay(v) ? v : ''; redo(); } else if (i === 't-air') { S.trip.a[route()[1]] = v === '' ? '' : Math.max(0, Math.min(99999, +v || 0)); redo(); } else if (/^f-/.test(i)) { const k = i.slice(2), q = Math.max(0, Math.min(99999, +v || 0)); S.fam[k] = k === 'n' ? Math.max(1, Math.min(200, Math.round(q))) : k === 'nt' || k === 'rooms' ? Math.min(365, Math.round(q)) : v === '' ? '' : q; redo(); } else if (i === 'x-f') { const f = e.target.files[0]; e.target.value = ''; if (!f) return; f.text().then(t => { let o; try { o = JSON.parse(t); } catch (x) {} if (!o || o.app !== 'travel-wiki' || (o.kind && o.kind !== 'expense') || !o.exp || !Array.isArray(o.exp.l)) return toast('이 앱의 백업 파일이 아니에요.'); if (+o.v > 1) return toast('더 새로운 앱에서 만든 백업이에요. 앱을 새로 고친 뒤 다시 해 주세요.'); if (!o.exp.l.length) return toast('백업에 여행이 없어요. 지금 기록은 그대로예요.'); const n = cleanExp(o.exp), c = n.l.reduce((q, x) => q + x.x.length, 0), raw = o.exp.l.reduce((q, x) => q + (x && Array.isArray(x.x) ? x.x.length : 0), 0), lt = o.exp.l.length - n.l.length; if (raw && !c) return toast('백업의 기록을 하나도 읽지 못했어요. 지금 기록은 그대로예요.'); if (confirm(`백업에 여행 ${n.l.length}개, 기록 ${c}개가 있어요.${raw > c || lt > 0 ? ` 잘못된 것이 있어 여행 ${Math.max(0, lt)}개와 기록 ${raw - c}개는 빼고 불러와요.` : ''} 지금 휴대폰의 경비 기록을 이것으로 바꿀까요?`)) { S.exp = n; save(); render(); toast('불러왔어요.'); } }).catch(() => toast('파일을 읽지 못했어요.')); } else if (/^x-/.test(i)) keepX(() => { const t = X(), q = Math.max(0, Math.min(1e12, +v || 0)); if (i === 'x-c') S.exp.c = v; else if (/^x-r-/.test(i)) { const c = i.slice(4); q ? S.exp.rt[c] = q / (H100(c) ? 100 : 1) : delete S.exp.rt[c]; } else if (i === 'x-n') t.n = v.trim() || t.n; else if (i === 'x-b') { q ? t.bg[S.exp.c] = q : delete t.bg[S.exp.c]; } else if (i === 'x-p') t.p = Math.max(1, Math.min(99, Math.round(+v) || 1)); }); else if (i === 'pc') { S.pack.c = v; redo(); } else if (i === 'pd') setDays(v); else if (i === 'bt') { S.air.time = v; redo(); } });
document.addEventListener('submit', e => { e.preventDefault(); const f = e.target.dataset.f, i = e.target.elements.v, v = i.value.trim(); if (!v) return f === 'exp' ? toast('금액을 넣어 주세요.') : undefined;
  if (f === 'exp') { const n = amt(v), g = e.target.elements; if (!(n > 0)) return toast('금액을 다시 봐 주세요. 예: 1,200 또는 12.50'); if (NOD(S.exp.c) && n % 1) return toast(curN(S.exp.c) + '은 소수점 없이 넣어 주세요.'); if (n > 1e12) return toast('금액이 너무 커요.'); X().x.push([isDay(g.d.value) ? g.d.value : today(), S.exp.k, n, S.exp.c, 0, g.m.value.trim()]); const d = g.d.value; redo(); if (d) $('form[data-f=exp]').elements.d.value = d; return toast('적었어요.'); } if (f === 'hs') { const n = Math.round(+e.target.elements.c.value); if (!(n > 0)) return toast('몇 명인지 넣어 주세요.'); S.fam.hs.push([v, Math.min(n, 50)]); } else if (f === 'med') S.med.push(v); else { const l = S.pack.add[S.pack.c] = S.pack.add[S.pack.c] || []; if (l.includes(v) || packList().some(x => x[1].some(y => y[0] === v)) || (isLong() && MEDS.some(m => m[0] === v))) return toast('이미 목록에 있어요.'); l.push(v); } redo(); });
document.addEventListener('toggle', e => { const k = e.target.dataset && e.target.dataset.k; if (!k) return; e.target.open ? S.open[k] = 1 : delete S.open[k]; save(); }, true);
document.addEventListener('keydown', e => { if ($('#modal').hidden) return; if (e.key === 'Escape') closeM(); if (e.key === 'Tab') { const l = [...document.querySelectorAll('#modal a[href],#modal button,#modal input')], i = l.indexOf(document.activeElement), n = e.shiftKey ? i - 1 : i + 1; if (n < 0 || n >= l.length || i < 0) { e.preventDefault(); l[n < 0 ? l.length - 1 : 0].focus(); } } });
addEventListener('hashchange', () => moved(location.hash || '#/'));
document.addEventListener('click', e => { const l = e.target.closest('a[href^="#/"]'); if (!l || e.ctrlKey || e.metaKey) return; e.preventDefault(); const h = l.getAttribute('href'); l.closest('.seg') ? swapTo(h) : go(h); });
document.addEventListener('input', e => { if (e.target.id === 'dp-v' || e.target.id === 'dp-m') { S.dp[e.target.id.slice(3)] = e.target.value; save(); $('#dpo').innerHTML = dpOut(); } if (e.target.id !== 'cv-v') return; S.cv.v = e.target.value; save(); $('#cvo').innerHTML = cvOut(); });
look(); render();
fxLoad(); addEventListener('online', () => fxLoad()); document.addEventListener('visibilitychange', () => { if (!document.hidden) fxLoad(); });
/* 앱에 필요한 파일이 하나도 빠짐없이 저장됐을 때만 '저장됐어요'라고 보여요 */
async function offline() {
  const all = ['./', 'index.html', 'app.css', 'manifest.webmanifest', ...[...document.querySelectorAll('script[src]')].map(x => x.getAttribute('src'))], has = async () => { const l = await Promise.all(all.map(u => caches.match(u))); return l.every(Boolean); };
  OFOK = false; if (SWOK) try { await navigator.serviceWorker.register('sw.js'); await Promise.race([navigator.serviceWorker.ready, new Promise((_, no) => setTimeout(() => no(new Error('time')), 3e4))]); OFOK = await has(); } catch (e) { try { OFOK = await has(); } catch (x) {} }
  OFF = OFOK ? '✓ 저장됐어요. 이제 인터넷이 없어도 열려요.' : SWOK ? '아직 저장하지 못했어요. 인터넷이 될 때 다시 눌러 주세요.' : '미리보기라서 저장되지 않아요.';
  const e = $('#ofs'); if (e) { e.textContent = OFF; e.className = OFOK ? 'ok' : ''; const n = e.nextElementSibling; if (n && n.dataset.a === 'off') { if (OFOK) n.remove(); } else if (SWOK && !OFOK) e.insertAdjacentHTML('afterend', '<button class="tx" data-a="off">다시 저장하기</button>'); }
}
offline(); try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
})();

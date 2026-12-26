/* 2026-12-26 75개 나라를 외교부·현지 정부 안내와 다시 맞춘 것 */
{
const c = id => C.find(x => x.id === id), S = (t, u) => [t, u], arr = x => !x ? [] : Array.isArray(x[0]) ? x : [x];
const src = (o, k, ...s) => { const a = arr(o[k]); for (const x of s) if (!a.some(y => y[1] === x[1])) a.push(x); o[k] = a; };
const M = id => S('외교부 해외안전여행', 'https://0404.go.kr/ntnSafetyInfo/' + ALERT[id][1] + '/detail');
const E = (id, t) => { const e = c(id).b.entry; if (t) e[0] += ' ' + t; src(e, 1, M(id)); };
const R = (id, k, a, b) => { const f = c(id).b[k]; if (!f[0].includes(a)) throw Error('data41 ' + id + k + a); f[0] = f[0].replace(a, b); };
const T = (id, i, ...t) => c(id).off[i].tel.push(...t);

/* 여러 나라가 같은 글을 함께 쓰고 있어 먼저 나눠요 */
for (const x of C) for (const k in x.b) x.b[k] = x.b[k].map((v, i) => i === 1 && Array.isArray(v) ? v.slice() : v);
/* 비자·여권 */
for (const id of 'fr it es ch cz de hu pt nl be lu pl gr hr si dk no se is fi'.split(' ')) E(id, '여권은 솅겐 나라를 떠나는 날보다 석 달 넘게 남고, 만든 지 10년이 안 돼야 해요.');
E('at', '여권은 여섯 달 넘게 남고, 만든 지 10년이 안 된 것이 좋아요.');
const P6 = '여권은 여섯 달 넘게 남아야 해요.';
E('ph', '관광이면 비자 없이 30일까지 머물 수 있어요. ' + P6);
E('jp', '관광이면 비자 없이 90일까지 머물 수 있어요.');
E('tw', '비자 없이 90일까지 머물 수 있어요. ' + P6);
E('sg', '비자 없이 90일까지 머물 수 있어요.');
for (const id of 'th my id tj kg la ae'.split(' ')) E(id, P6);
E('uz', P6 + ' 도착하고 사흘 안에 거주 등록을 해야 해요. 안 하면 벌금이에요.');
E('kz', '비자는 필요 없지만 전자여행허가(QazETA)가 새로 생겼어요. 무료이고 떠나기 72시간 전까지 신청해요. 한 번 받으면 180일 동안 써요. 2027년 6월까지는 없어도 들어갈 수 있고, 7월 1일부터는 꼭 있어야 해요. 16세 미만과 65세 이상은 안 받아도 돼요.');
src(c('kz').b.entry, 1, S('카자흐스탄 전자여행허가 (국제뉴스)', 'https://www.gukjenews.com/news/articleView.html?idxno=3743517'));
E('vn', '돌아오는 표를 보자고 할 수 있어요.');
E('uk', '여권은 머무는 동안 유효하면 돼요.');
E('tr', '여권은 들어가는 날부터 150일 넘게 남아야 해요.');
E('us', '괌과 사이판은 따로 있는 전자여행허가(ETA)를 미리 받으면 비자 없이 45일까지 머물 수 있어요.');
E('au', '');
E('hk', '여권은 머무는 날보다 한 달 더 남아야 해요.');
E('mo', '여권은 머무는 날보다 석 달 더 남아야 해요.');
E('cn', '여권은 여섯 달 넘게 남은 것이 좋아요.');
c('mn').b.entry[0] = '관광이면 비자 없이 90일까지 머물 수 있어요. 외교부 안내에는 2027년 12월 31일까지로 적혀 있어요. 해마다 늘려 온 제도이니 떠나기 전에 한 번 더 확인해요. ' + P6;
c('mn').b.entry[1] = [M('mn')];
{ const o = OLD_T.find(x => x.id === 'o14'); o.bad = o.bad.replace('무비자는 2026년 말까지로 발표돼 있으니 2027년에 가시면 대사관 공지를 꼭 확인해요.', '무비자는 외교부 안내에 2027년 말까지로 적혀 있어요. 떠나기 전에 한 번 더 확인해요.'); }
E('ca', '');
E('nz', '여권은 석 달 넘게 남아야 해요.');
E('mx', '돌아오는 표를 챙겨요.');
E('qa', P6 + ' 여행자도 건강보험에 꼭 들어야 해요. 도착하기 전에 준비해요.');
E('in', '');
E('np', P6 + ' 비자 값은 15일 25달러, 30일 40달러, 90일 100달러예요.');
E('lk', '');
E('bd', P6 + ' 도착비자는 50달러예요. 2026년 8월부터 인터넷으로 입국카드(ED Card)를 미리 쓸 수 있어요. 아직 종이로 써도 돼요.');
E('tm', '');
E('kh', '도착비자는 관광 30달러예요. 증명사진 한 장을 챙겨요.');
E('mm', P6 + ' 돌아오는 표도 있어야 해요.');
E('il', '여권은 석 달 넘게 남아야 해요. 도장 대신 주는 파란 종이는 나갈 때까지 잘 보관해요.');
E('et', '도착비자는 60달러를 현금으로 내고 30일까지예요.');
c('et').b.entry[2] = '외교부는 황열병 예방접종 증명서가 있어야 들어갈 수 있다고 안내해요.';

/* 들고 갈 돈 신고 */
const cash = { jp: '현금이 100만 엔을 넘으면 신고해요.', tw: '현금이 1만 달러나 10만 대만달러를 넘으면 신고해요.', sg: '현금이 2만 싱가포르달러를 넘으면 신고해요.', th: '현금이 1만 5천 달러를 넘으면 신고해요.', tr: '5천 달러가 넘는 현금을 가지고 나올 때는 신고해요.', hk: '현금이 12만 홍콩달러를 넘으면 신고해요.', mo: '현금이 12만 파타카를 넘으면 신고해요.', cn: '현금이 5천 달러나 2만 위안을 넘으면 신고해요.', tj: '현금이 3천 달러를 넘으면 신고해요.', kg: '현금은 5천 달러까지만 가지고 나올 수 있어요.', no: '현금이 2만 5천 크로네를 넘으면 신고해요. 안 하면 벌금이 커요.', ae: '현금이 6만 디르함을 넘으면 신고해요.', eg: '현금이 1만 달러를 넘으면 신고해요.', jo: '현금과 보석이 1만 디나르어치를 넘으면 신고해요.', ma: '현금이 10만 디르함을 넘으면 신고해요. 모로코 돈은 가지고 나오기 어려우니 공항에서 바꿔요.', ke: '1만 달러가 넘는 현금을 가지고 나올 때는 신고해요.', zm: '현금이 5천 달러를 넘으면 신고해요.', zw: '1만 달러가 넘는 현금은 들어올 때, 2천 달러가 넘는 현금은 나갈 때 신고해요.', tm: '1만 달러가 넘는 현금을 가지고 나올 때는 신고해요.', mm: '현금이 1만 달러를 넘으면 신고해요.', kh: '1만 달러가 넘는 현금은 허가 없이 가지고 나올 수 없어요.' };
for (const id of 'fr it es ch cz de at hu pt nl be lu pl gr hr si dk se fi'.split(' ')) if (id !== 'ch') cash[id] = '현금이 1만 유로를 넘으면 신고해요.';
for (const id in cash) { const b = c(id).b.ban; if (/(현금|돈)[^.]*신고/.test(b[0] + (b[2] || ''))) continue; b[0] += ' ' + cash[id]; src(b, 1, M(id)); }

/* 틀렸거나 달라진 것 */
R('bn', 'ban', '0.25브루나이달러', '0.5브루나이달러'); src(c('bn').b.ban, 1, S('브루나이 세관 (여행자 안내)', 'https://bdnsw.mofe.gov.bn/Pages/PassengerConcessions.aspx'));
R('th', 'law', '대마는 의사 처방이 있어야 하고, 마약은 사형까지 가능해요.', '대마는 사지도 피우지도 않아요. 태국에서는 의사 처방이 있어야 하고, 성분이 진한 제품은 마약으로 처벌해요. 한국 사람은 돌아와서도 처벌받아요. 마약은 사형까지 가능해요.'); src(c('th').b.law, 1, M('th'));
ALERT.ke[2] = ALERT.ke[2].replace('만데라, 와지르, 가리사, 마르사비트, 타나리버와 킬리피 일부', '만데라, 와지르, 가리사, 라무, 타나리버와 킬리피 일부');
R('tz', 'law', '마약은', '잔지바르 마을에서 짧은 옷을 입으면 벌금이 700달러 넘게 나올 수 있어요. 마약은');
src(c('tz').b.law, 1, S('영국 정부 여행안내 (탄자니아)', 'https://www.gov.uk/foreign-travel-advice/tanzania/safety-and-security'));
c('kg').b.law[0] = '여권이나 공증받은 사본을 늘 가지고 다녀요. 없으면 붙잡힐 수 있어요. ' + c('kg').b.law[0];
c('kz').b.law[0] = '여권 원본을 가지고 다녀요. 사본은 안 돼요. ' + c('kz').b.law[0];
c('my').b.law[0] = '여권을 늘 가지고 다녀야 해요. 시위에 끼면 안 돼요. ' + c('my').b.law[0];
for (const [id, n, s] of [['kg', '키르기스스탄', 'kyrgyzstan'], ['kz', '카자흐스탄', 'kazakhstan'], ['my', '말레이시아', 'malaysia']]) src(c(id).b.law, 1, S('영국 정부 여행안내 (' + n + ')', 'https://www.gov.uk/foreign-travel-advice/' + s + '/safety-and-security'));

/* 전화번호 */
T('jp', 4, ['긴급', '+81 90-9538-0741']); T('jp', 6, ['긴급', '+81 90-8873-8853']);
c('jp').off.push({ n: '주나고야 총영사관', tel: [['대표', '+81 52-586-9221']], q: 'Consulate General of the Republic of Korea Nagoya' }, { n: '주고베 총영사관', tel: [['대표', '+81 78-221-4853'], ['긴급', '+81 90-5099-0414']], q: 'Consulate General of the Republic of Korea Kobe' }, { n: '주히로시마 총영사관', tel: [['대표', '+81 82-505-2100']], q: 'Consulate General of the Republic of Korea Hiroshima' });
T('es', 1, ['긴급(근무시간 외)', '+34 696-146-176']);
T('tj', 0, ['긴급이 안 될 때', '+992 93-888-3038']);
T('tr', 1, ['대표가 안 될 때', '+90 312-468-4821']);
T('au', 2, ['긴급', '+61 418-435-915']);
T('de', 0, ['긴급(근무시간 외)', '+49 173-407-6943']);
c('de').off.push({ n: '주프랑크푸르트 총영사관', tel: [['대표', '+49 69-956-7520'], ['긴급', '+49 173-363-4854']], q: 'Generalkonsulat der Republik Korea Frankfurt' }, { n: '주함부르크 총영사관', tel: [['대표', '+49 40-650-677-600']], q: 'Generalkonsulat der Republik Korea Hamburg' });
c('de').note = '';
T('pt', 0, ['대표가 안 될 때', '+351 21-793-7200']);
c('us').off[2].tel[0] = ['대표', '+1 415-921-9577'];
T('ca', 0, ['긴급', '+1 604-313-0911']);
c('ca').off.push({ n: '주토론토 총영사관', tel: [['대표', '+1 416-920-3809'], ['긴급', '+1 416-994-4490']], q: 'Consulate General of the Republic of Korea Toronto' }, { n: '주몬트리올 총영사관', tel: [['대표', '+1 514-845-2555'], ['긴급', '+1 514-261-4677']], q: 'Consulate General of the Republic of Korea Montreal' });
c('ca').note = '';
T('nz', 1, ['긴급', '+64 21-0269-3271']); c('nz').note = '';
c('in').off.push({ n: '주뭄바이 총영사관', tel: [['대표', '+91 22-6147-7000'], ['긴급(24시간)', '+91 96193-22425']], q: 'Consulate General of the Republic of Korea Mumbai' }, { n: '주첸나이 총영사관', tel: [['대표', '+91 44-4061-5500'], ['긴급(24시간)', '+91 97-8982-3270']], q: 'Consulate General of the Republic of Korea Chennai' });
c('in').note = '';
T('bd', 0, ['긴급(24시간)', '+880 17-5563-9618']); c('bd').note = '';
T('et', 0, ['긴급(24시간)', '+251 90-766-0404']); c('et').note = '경찰 번호는 외교부 안내에 991로 적혀 있지만 911이라는 자료도 있어요. 숙소에 부탁하거나 대사관 긴급 번호로 걸어요.';
for (const id of ['np', 'qa', 'tm']) c(id).note = (c(id).note ? c(id).note + ' ' : '') + '긴급 번호가 연결되지 않으면 아래 영사안전콜센터로 전화해요.';
c('np').nums.splice(1, 0, ['구급', '102']); c('np').note = c('np').note.replace('네팔에는 나라에서 운영하는 구급차가 없어요. 급하면', '구급차가 늦거나 안 올 수 있어요. 급하면');
c('lk').nums.push(['소방', '110']);
c('mn').nums.push(['재난', '105']);
c('la').nums.push(['구급이 안 될 때', '1623']);
c('za').nums.push(['휴대폰에서', '112']);
c('cz').nums.push(['경찰', '158'], ['구급', '155'], ['소방', '150']);
c('it').nums.push(['경찰', '113'], ['구급', '118'], ['소방', '115']);

/* 돈 */
{ const a = COST.it.add.find(x => /베네치아/.test(x[0])); a[0] = '베네치아는 2027년 3월 26일부터 8월 15일 사이 72일 동안 하루만 들러도 입장료를 내요. 열흘 전까지 내면 5유로, 그 뒤에는 10유로예요. 베네치아에 묵으면 안 내요.'; a[1] = [S('안사통신 (2026-11-20)', 'https://www.ladige.it/attualita/ticket-venezia-le-tariffe-saranno-invariate-per-il-2027-vsxa238n'), S('스모부 (2027년 날짜)', 'https://www.smoobu.com/it/blog/contributo-accesso-venezia-host/')]; }
{ const a = COST.zm.pay.find(x => /빅토리아 폭포/.test(x[0])); a[0] = '빅토리아 폭포 잠비아 쪽 입장료는 2026년에 20달러에서 30달러로 올린다고 발표됐어요. 아직 20달러로 적힌 곳도 있으니 가기 전에 확인해요.'; a[1] = [S('빅폴스 소식 (유산위원회 발표)', 'https://vicfallsbitsnblogs.blogspot.com/2025/10/zambia-agrees-mosi-oa-tunyavictoria.html')]; }
{ const a = COST.uk.add.find(x => /에든버러/.test(x[0])); a[1] = [S('에든버러시', 'https://www.edinburgh.gov.uk/business/visitor-levy-edinburgh')]; }
{ const a = COST.mv.add.find(x => /환경세/.test(x[0])); a[1] = [S('몰디브 국세청', 'https://www.mira.gov.mv/ContentItems/View/circular-re-changes-to-grt-rates-on-20250101-news')]; }
{ const a = COST.ke.pay.find(x => /마사이마라/.test(x[0])); a[1] = [S('네이션 (케냐 신문)', 'https://nation.africa/kenya/counties/narok/wildebeest-migration-season-kicks-maasai-mara-11111290')]; }

{ const a = COST.no.add.find(x => /관광세/.test(x[0])); a[0] = '2027년 1월 1일부터 트롬쇠, 링엔, 보간(로포텐)은 숙박비의 3%쯤을 관광세로 받아요. 로포텐의 다른 곳도 같은 날 시작할 계획이에요.'; }
{ const a = COST.in.pay.concat(COST.in.add).find(x => /타지마할/.test(x[0])); a[0] += ' 무덤 안까지 보려면 200루피를 더 내요. 금요일에는 닫아요.'; }
{ const w = S('위치 (관광세 정리)', 'https://www.which.co.uk/news/article/tourist-tax-pay-enter-spain-portugal-greece-aesjR8e5mNUq');
COST.es.add.push(['바르셀로나 관광세는 2026년 4월에 올라 한 사람 하룻밤에 10~15유로쯤이에요. 숙소에 따라 달라요.', w]);
COST.is.pay.push(['차를 빌리면 2026년부터 달린 거리만큼 도로 이용료가 붙어요. 1km에 7크로나쯤이고, 받는 방법은 렌터카 회사마다 달라요.', w]); }

/* 2027년 쉬는 날과 축제 */
R('it', 'holiday', '베네치아 카니발은 2027년 2월 9일에 끝나요. 시작 날은 자료마다 1월 23~30일로 달라요.', '베네치아 카니발은 2027년 1월 23일~2월 9일이에요.'); src(c('it').b.holiday, 1, S('베네치아 카니발 공식', 'https://www.carnevale.venezia.it/en/'));
R('vn', 'holiday', '설(뗏) 무렵에는', '2027년 설(뗏)은 2월 6일이고 4~10일에 쉬어요. 이 무렵에는'); src(c('vn').b.holiday, 1, S('브이티씨뉴스 (베트남)', 'https://vtcnews.vn/lich-nghi-tet-duong-lich-va-tet-nguyen-dan-2027-ar1054404.html'));
R('mn', 'holiday', '7월 나담 축제에는', '2027년 7월 11~15일 나담 축제에는'); R('mn', 'holiday', '설(차강사르)은 겨울이에요.', '설(차강사르)은 2027년 2월 7~9일쯤이에요.'); src(c('mn').b.holiday, 1, S('오피스홀리데이 (몽골 2027)', 'https://www.officeholidays.com/countries/mongolia/2027'));
R('id', 'holiday', '라마단이 끝나는 3월 초 르바란 연휴에는', '이어서 15일까지 르바란 연휴라'); src(c('id').b.holiday, 1, S('안타라통신 (정부 발표)', 'https://www.antaranews.com/berita/5749784/jadwal-libur-lebaran-2027-ada-potensi-libur-panjang-10-hari'));
{ const h = c('br').b.holiday; h[2] = h[2].replace('카니발은 해마다 2월쯤 열려요.', '카니발은 2월 6~9일 무렵이에요.'); if (!/2월 6~9일/.test(h[2])) throw Error('br'); src(h, 1, S('오피스홀리데이 (브라질 2027)', 'https://www.officeholidays.com/countries/brazil/2027')); }
R('th', 'holiday', '불교 기념일에는', '2월 21일, 5월 20일, 7월 19일 같은 불교 기념일에는'); src(c('th').b.holiday, 1, S('오피스홀리데이 (태국 2027)', 'https://www.officeholidays.com/countries/thailand/2027'));
const HS = { sg: ['싱가포르 노동부', 'https://mom.gov.sg/newsroom/press-releases/2026/0618-public-holidays-for-2027'], tw: ['대만 정부 달력 (이티투데이)', 'https://www.ettoday.net/news/20260521/3169805.htm'], cn: ['중국 국무원 (신화망)', 'https://www.news.cn/politics/20261105/f90cd6ad4df94ab4833b141e52ccfc13/c.html'], hk: ['홍콩 정부', 'https://www.gov.hk/en/about/abouthk/holiday/2027.htm'], mo: ['마카오 정부', 'https://www.gov.mo/en/?p=397525'], de: ['옥토버페스트 공식', 'https://www.oktoberfest.de/en'], hu: ['시게트 공식', 'https://szigetfestival.com/en/'], at: ['잘츠부르크 음악제 공식', 'https://www.salzburgerfestspiele.at/en'], fr: ['니스 카니발 공식', 'https://www.nicecarnaval.com/en'], kh: ['캄보디아니스 (정부 발표)', 'https://cambodianess.com/article/cambodia-has-22-public-holidays-in-2027'], in: ['인도 정부 (쉬는 날 2027)', 'https://www.gconnect.in/top-stories/central-government-holiday-list-2027.html'], lk: ['스리랑카 중앙은행', 'https://www.cbsl.gov.lk/en/about/about-the-bank/bank-holidays-2027'] };
for (const id in HS) src(c(id).b.holiday, 1, S(...HS[id]));
}

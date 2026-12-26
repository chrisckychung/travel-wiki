/* 2026-12-26 남은 자료를 다시 읽고 고친 것 + 국경 넘는 방법 */
let BORD, BORD_TIP, MONS;
{
const c = id => C.find(x => x.id === id), S = (t, u) => [t, u], arr = x => !x ? [] : Array.isArray(x[0]) ? x : [x];
const GV = u => S('영국 정부 여행 안내', 'https://www.gov.uk/foreign-travel-advice/' + u + '/safety-and-security');
const T = (id, k, f) => { const o = c(id), n = o.b[k].slice(); o.b[k] = n; f(n); };
const R = (id, k, a, b, ...s) => T(id, k, f => { if (!f[0].includes(a)) throw Error('data43 ' + id + k + a); f[0] = f[0].replace(a, b); f[1] = arr(f[1]).concat(s); });
const drop = (id, k, re) => T(id, k, f => { f[1] = arr(f[1]).filter(x => !re.test(x[1])); });
const V = (id, t, ...s) => { const d = DONT[id] = DONT[id].slice(); d[1] = t; d[2] = arr(d[2]).concat(s); };
/* 원화 결제 자료: 없어진 쪽을 금융감독원 안내로 바꿔요 */
const FSS = S('금융감독원 원화 결제 안내 (뉴시스)', 'https://www.newsis.com/view/NISX20240801_0002834267');
for (const x of C) if (JSON.stringify(x.b.money).includes('avoid-dynamic')) T(x.id, 'money', f => { f[1] = arr(f[1]).map(s => /avoid-dynamic/.test(s[1]) ? FSS : s); f[0] = f[0].replace('원화를 고르면 더 비싸요', '원화를 고르면 수수료가 3~8% 더 붙어요'); });
drop('mn', 'money', /embassy\.gov\.au/); drop('is', 'money', /goldencircle/);
R('mn', 'money', '울란바토르에서는 카드가 잘 되지만 택시와 작은 가게는 현금을 달라고 하기도 해요.', '울란바토르와 큰 도시에서는 카드가 되지만 현금도 챙겨요.');
R('au', 'money', '비자와 마스터카드에는 카드 수수료를 붙이지 못해요', '카드로 낼 때 수수료를 따로 붙이지 못해요');
R('sg', 'ride', '그대로 대고 탈 수 있어요.', '그대로 대고 탈 수 있어요. 해외 카드는 하루 0.6싱가포르달러가 더 붙어요.');
R('uz', 'money', '공식 환전소에서 바꿔요.', '공식 환전소에서 바꿔요. 2013년 이전 지폐나 찢어진 지폐는 안 받아요.');
R('ar', 'entry', '들어갈 때 여행 목적과', '요즘은 들어갈 때 여권에 도장을 찍어 주지 않아요. 들어갈 때 여행 목적과', S('영국 정부 여행 안내 (입국)', 'https://www.gov.uk/foreign-travel-advice/argentina/entry-requirements'));
R('is', 'money', '거의 모든 곳에서 카드로 내요', '거의 카드로 내요');
V('hk', '2026년 4월 30일부터 공공장소에서 가지고만 있어도 벌금 3,000홍콩달러예요. 가열 담배도 같고 여행자도 봐주지 않아요. 많이 가지고 있으면 벌금 5만 홍콩달러나 6개월 이하 징역까지 가요.', S('뉴시스 (2026-04-03)', 'https://mobile.newsis.com/view/NISX20260403_0003576947'));
V('my', '판매를 막은 주가 많고, 2026년 5월 법원 판결로 니코틴 액상 판매는 전국에서 불법이 됐다는 안내가 있어요. 나라 전체에서 막는 법도 준비 중이에요. 두고 가는 편이 안전해요.', S('말레이시아 전자담배 안내', 'https://malaysia4u.com/vape-smoking-alcohol-guide'), S('동남아 담배규제연합 (2026-06-30)', 'https://seatca.org/an-open-letter-to-malaysia-minister-of-health/'));
V('ma', DONT.ma[1], S('이시고원 모로코 (2026-07)', 'https://ecigone.co.uk/blogs/ecigone-blogs/can-you-vape-in-morocco'));
/* 공관 번호: 네팔·투르크메니스탄은 공관 누리집에서 확인. 카타르는 쪽마다 안내가 달라요 */
for (const id of ['np', 'qa', 'tm']) c(id).note = String(c(id).note || '').replace('긴급 번호가 연결되지 않으면 아래 영사안전콜센터로 전화해요.', '').trim();
c('qa').note = ('근무시간이 아니면 아래 영사안전콜센터로 전화하라고 대사관이 안내해요. 긴급 번호는 안내한 쪽도 있고 없는 쪽도 있어요. ' + c('qa').note).trim();
c('tm').note = ('이 나라는 전화가 잘 안 될 때가 있다고 대사관이 안내해요. 안 되면 아래 영사안전콜센터로 전화해요. ' + c('tm').note).trim();
/* 인사말 */
{ const h = c('hr').hello.find(x => /Upomo/.test(x[1])); h[1] = 'U pomoć!'; h[2] = '우 포모치'; }
for (const id of ['ke', 'tz']) { const h = c(id).hello.find(x => /Nisaidie/.test(x[1])); h[1] = 'Msaada! / Nisaidie!'; h[2] = '음사다 / 니사이디에'; }

/* ---- 국경 넘는 방법: [번호, 나라1, 나라2, 제목, 한눈에, 순서, 조심할 것, 출처] ---- */
BORD = [
 ['sgmy', 'sg', 'my', '싱가포르 ↔ 말레이시아 조호르바루', '버스나 기차로 다리를 건너요. 주말에는 줄이 아주 길어요.', ['두 나라 입국신고서를 먼저 써요. 말레이시아는 MDAC, 싱가포르는 SG Arrival Card예요. 둘 다 무료이고 도착 사흘 전부터 써요.', '싱가포르 우드랜즈 검문소에서 내려 나가는 심사를 받아요.', '다시 버스를 타고 다리를 건너 조호르바루에서 들어가는 심사를 받아요.', '쿠알라룸푸르로 가는 기차는 조호르바루(JB 센트럴)에서 떠나요.'], ['2027년 2월에 우드랜즈 노스와 조호르바루를 5분에 잇는 새 열차(RTS)가 열릴 예정이에요. 정확한 날짜는 아직 안 나왔어요. 타기 전에 두 나라 심사를 한 번에 받아요.'], [S('기차 여행 안내 seat61', 'https://www.seat61.com/Malaysia.htm'), S('싱가포르 육상교통청 (RTS)', 'https://www.lta.gov.sg/content/ltagov/en/newsroom/2026/10/news-releases/grantors-informed-rts-link-service-targeted-feb-2027.html'), S('싱가포르 이민국 입국카드', 'https://www.ica.gov.sg/enter-transit-depart/entering-singapore/sg-arrival-card'), S('더스타 MDAC (2026-12-23)', 'https://www.thestar.com.my/aseanplus/aseanplus-news/2026/12/23/singapore-passport-holders-must-submit-malaysia-digital-arrival-card-from-jan-1')]],
 ['thla', 'th', 'la', '태국 방콕 ↔ 라오스 비엔티안', '밤 기차 한 번으로 가요. 약 11시간 40분이에요.', ['방콕(끄룽텝 아피왓 역)에서 밤 9시 25분에 떠나 아침 9시 5분에 비엔티안에 도착해요.', '아침 8시쯤 농카이 역에서 모두 내려 태국에서 나가는 심사를 받고 다시 타요.', '라오스에 들어가는 심사는 비엔티안 역에 도착해서 받아요.', '돌아올 때는 비엔티안에서 저녁 6시 25분에 떠나요. 라오스에서 나갈 때 1만 킵을 내요.'], ['태국으로 돌아갈 때는 입국신고서(TDAC)를 다시 써요.', '기차 시간은 바뀔 수 있으니 표를 살 때 확인해요.'], [S('기차 여행 안내 seat61', 'https://www.seat61.com/laos.htm')]],
 ['vnla', 'vn', 'la', '베트남 하노이 ↔ 라오스 비엔티안', '버스로 22~25시간 걸려요. 비행기가 훨씬 편해요.', ['하노이에서 침대 버스를 타요.', '새벽에 국경(까우째오 · 남파오)에 닿아 문이 열리는 아침 7시까지 기다려요.', '짐을 들고 내려 두 나라 심사를 차례로 받아요. 두 곳 사이를 1km쯤 걷기도 해요.', '비엔티안 남부터미널에 내려요. 시내까지 11km쯤이에요.'], ['국경은 저녁 7시쯤 닫아요. 자료마다 시간이 조금 달라요.', '길이 험하고 오래 걸려요. 하노이에서 루앙프라방까지는 하루 가까이 걸려요.'], [S('베트남-라오스 육로 안내', 'https://www.legendtravelgroup.com/guide/vietnam-to-laos-by-land-which-border-crossing-bus-times-and-hours'), S('하노이-라오스 버스 2026', 'https://junglebosstours.com/explorer/tourism-blog/hanoi-to-laos-bus')]],
 ['vnkh', 'vn', 'kh', '베트남 호찌민 ↔ 캄보디아 프놈펜', '버스로 6~7시간 걸려요. 그런데 국경 마을 바벳은 여행자제예요.', ['캄보디아 전자비자를 받거나 국경에서 도착비자를 받아요. 도착비자는 달러 현금과 증명사진이 필요해요.', '전자 입국카드(e-Arrival)를 미리 써요. 무료예요.', '목바이에서 베트남 나가는 심사를, 바벳에서 캄보디아 들어가는 심사를 받아요. 두 곳 다 내려서 걸어요.'], ['바벳시는 외교부 여행자제예요. 비행기로 가는 편이 나아요.', '베트남으로 돌아갈 거면 다시 들어갈 때 필요한 것을 먼저 확인해요.'], [S('호찌민-프놈펜 버스', 'https://localvietnam.com/cambodia/from-ho-chi-minh-city-to-phnom-penh/'), S('캄보디아 여행경보 (외교부)', 'https://0404.go.kr/ntnSafetyInfo/259/detail')]],
 ['thkh', 'th', 'kh', '태국 ↔ 캄보디아', '육로 국경이 모두 닫혀 있어요. 비행기로만 가요.', ['방콕에서 시엠레아프나 프놈펜으로 가는 비행기를 타요.'], ['태국 국경 50km 안쪽은 출국권고예요. 육로로 넘어 준다는 사람을 믿지 않아요.'], [S('영국 정부 태국 지역별 안내', 'https://www.gov.uk/foreign-travel-advice/thailand/regional-risks')], 'X'],
 ['thmy', 'th', 'my', '태국 ↔ 말레이시아', '비행기로 가요. 기차 길은 권하지 않아요.', ['방콕, 푸껫, 끄라비에서 쿠알라룸푸르나 페낭으로 비행기를 타요.', '말레이시아 입국신고서(MDAC)를 도착 사흘 전부터 써요.'], ['기찻길이 지나는 송클라주 남쪽은 출국권고예요. 영국 정부도 핫야이에서 빠당베사르까지 기차를 타지 말라고 해요.'], [S('영국 정부 태국 지역별 안내', 'https://www.gov.uk/foreign-travel-advice/thailand/regional-risks')], 'X'],
 ['hkmo', 'hk', 'mo', '홍콩 ↔ 마카오', '다리 버스는 24시간 다니고 40~50분 걸려요. 배는 1시간쯤이에요.', ['버스는 홍콩 공항 옆 홍콩 검문소(HZMB Hong Kong Port)에서 타요. 낮 65홍콩달러, 밤 70홍콩달러예요.', '타기 전에 홍콩에서 나가는 심사를, 내려서 마카오에 들어가는 심사를 받아요.', '배는 셩완 페리터미널에서 타요. 아침 7시쯤부터 밤 10시쯤까지이고 175홍콩달러부터예요.'], ['홍콩과 마카오는 따로 심사해요. 여권을 꼭 가져가요.', '두 곳 다 전자담배를 가지고 가면 안 돼요.'], [S('트립닷컴 홍콩-마카오', 'https://sg.trip.com/guide/transport/hong-kong-to-macau.html'), S('홍콩 교통부 다리 검문소', 'https://td.gov.hk/en/transport_in_hong_kong/land_based_cross_boundary_transport/access_to_hzmb_hong_kong_port/index.html')]],
 ['ukfr', 'uk', 'fr', '영국 런던 ↔ 프랑스 파리 (유로스타)', '기차로 가요. 타기 전에 두 나라 심사를 모두 받아요.', ['떠나기 60~90분 전에 역에 가요. 떠나기 30분 전에 문을 닫아요.', '표와 짐을 검사하고 영국과 유럽 여권 심사를 차례로 받아요.', '내려서는 심사가 없어요. 바로 나가면 돼요.'], ['영국에 들어갈 때는 전자여행허가(ETA)가 꼭 필요해요.', '유럽에 들어갈 때 지문과 얼굴을 등록하는 제도(EES)가 2026년 4월 10일부터 모두 시작됐어요. 줄이 길 수 있어요.', '브뤼셀로 가는 유로스타도 같은 방식이에요.'], [S('기차 여행 안내 seat61', 'https://www.seat61.com/london-to-paris-by-train.htm'), S('유럽연합 EES', 'https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/entry-exit-system_en')]],
 ['sch', '', '', '유럽 솅겐 나라끼리', '보통 국경 심사가 없어요. 그래도 여권은 꼭 들고 타요.', ['기차나 버스를 그대로 타고 넘어가요.', '경찰이 타서 여권을 볼 수 있으니 짐 깊숙이 넣지 않아요.'], ['지금은 이탈리아, 덴마크, 노르웨이(배), 스웨덴, 프랑스, 오스트리아, 폴란드, 독일이 잠시 국경 검사를 하고 있어요. 나라마다 2027년 3~6월까지예요.', '머문 날은 나라를 옮겨도 모두 합쳐요. 180일 안에 90일까지예요.', '영국과 아일랜드는 솅겐이 아니에요. 따로 심사해요.'], [S('유럽연합 국경 검사 목록', 'https://home-affairs.ec.europa.eu/policies/schengen/schengen-area/temporary-reintroduction-border-control_en')]],
 ['kzkg', 'kz', 'kg', '카자흐스탄 알마티 ↔ 키르기스스탄 비슈케크', '버스로 5~6시간이에요. 국경은 24시간 열려요.', ['알마티 사이란 터미널에서 비슈케크로 가는 버스를 타요.', '코르다이 국경에서 짐을 들고 내려 걸어서 두 나라 심사를 받아요.', '건너편에서 타고 온 버스를 다시 찾아 타요. 내리기 전에 차 번호를 찍어 둬요.'], ['붐비면 한 시간 넘게 기다리기도 해요.', '건너자마자 말을 거는 사람은 대부분 택시 기사예요.', '키르기스스탄은 60일 안에 모두 30일까지만 머물 수 있어요.'], [S('카라반이스탄 국경 안내', 'https://caravanistan.com/border-crossings/kyrgyzstan/'), S('알마티-비슈케크 버스', 'https://asocialnomad.com/kazakhstan/almaty-to-bishkek/'), S('비슈케크-알마티 버스 (2026-05)', 'https://eternalarrival.com/?p=75019')]],
 ['uzkz', 'uz', 'kz', '우즈베키스탄 타슈켄트 ↔ 카자흐스탄 쉼켄트', '타슈켄트 바로 앞 국경이 2026년 11월 25일에 다시 열렸어요.', ['타슈켄트에서 기시트쿠프리크(카자흐스탄 쪽 이름은 지베크 졸리) 국경까지 택시를 타요.', '걸어서 두 나라 심사를 받고, 건너편에서 쉼켄트로 가는 차를 타요.'], ['다시 연 지 얼마 안 돼서 여는 시간을 확인하지 못했어요. 숙소나 여행사에 먼저 물어봐요.'], [S('유로뉴스 (2026-11-27)', 'https://euronews.com/2026/11/27/uzbekistan-and-kazakhstan-reopen-key-border-crossing-for-up-to-100000-travellers-a-day')]],
 ['uztj', 'uz', 'tj', '우즈베키스탄 사마르칸트 ↔ 타지키스탄 판자켄트', '택시로 국경까지 40~50분이고, 건너서 15~20분이면 판자켄트예요.', ['사마르칸트에서 자르테파 국경까지 택시를 타요.', '우즈베키스탄에서 나가는 심사를 받고 조금 걸어요.', '사라즘 쪽에서 타지키스탄 들어가는 심사를 받고 택시를 타요.'], ['2025년에 이 국경에서 뒷돈을 달라고 했다는 여행자 글이 있어요. 영수증이 없는 돈은 내지 않아요.', '타지키스탄에서는 아프가니스탄 국경 쪽이 출국권고예요. 그쪽으로는 가지 않아요.', '여는지 가기 전에 숙소에 물어봐요.'], [S('위프로젝트 (2026-06)', 'https://www.weproject.media/en/articles/detail/from-samarkand-to-sogd-a-route-through-ancient-panjakent-and-the-fann-mountains/?amp=y'), S('판자켄트-사마르칸트 국경 (2026-01)', 'https://adventuresoflilnicki.com/panjakent-samarkand-border-crossing-tajikistan-uzbekistan/')]],
 ['ketz', 'ke', 'tz', '케냐 나이로비 ↔ 탄자니아 아루샤', '셔틀버스로 5~7시간이에요. 나망가 국경을 지나요.', ['탄자니아 비자를 인터넷으로 미리 받아 종이로 뽑아 가요. 줄이 짧아요.', '나망가에서 짐을 모두 들고 내려요. 한 건물에서 두 나라 심사를 다 받아요.', '심사가 끝나면 타고 온 버스를 다시 타요.'], ['케냐에서 넘어가면 황열 예방접종 증명서를 보여 달라고 해요. 떠나기 전에 의사와 상의해 미리 맞고 종이 증명서를 챙겨요.', '두 나라 모두 외교부 여행자제예요. 밤에는 이동하지 않아요.'], [S('나이로비-아루샤 버스 안내', 'https://outofyourcomfortzone.net/?p=34478'), S('유엔 물류 자료 나망가 국경', 'https://dlca.logcluster.org/node/5882'), S('얼티밋 킬리만자로', 'https://www.ultimatekilimanjaro.com/?p=219')]],
 ['zmzw', 'zm', 'zw', '잠비아 리빙스턴 ↔ 짐바브웨 빅토리아폴스', '폭포 앞 다리를 걸어서 건너요.', ['처음 들어갈 때 카자(KAZA) 비자를 50달러에 받아요. 한국 사람도 받을 수 있어요.', '한쪽 검문소에서 나가는 심사를 받고 다리를 건너요.', '건너편 검문소에서 들어가는 심사를 받아요.'], ['카자 비자는 30일 동안 두 나라를 여러 번 오갈 수 있어요. 열두 달 안에 모두 30일까지예요.', '보츠와나는 카중굴라로 당일에 다녀올 때만 돼요. 보츠와나에서 자고 오면 비자를 다시 사야 해요.'], [S('잠비아 이민국 카자 비자', 'https://www.zambiaimmigration.gov.zm/kaza-univisa/'), S('시야보나 카자 비자 안내', 'https://www.siyabona.com/univisa-joint-zimbabwe-and-zambia-visa.html')]],
 ['clar', 'cl', 'ar', '칠레 푸에르토나탈레스 ↔ 아르헨티나 엘칼라파테', '버스로 5~6시간이에요. 국경 때문에 더 걸리기도 해요.', ['12~2월에는 표가 일찍 없어지니 미리 사요.', '국경에서 내려 두 나라 심사를 차례로 받아요.', '칠레로 들어갈 때는 세관 신고서를 인터넷으로 먼저 써요.'], ['칠레로 과일, 채소, 고기, 꿀을 가지고 가지 않아요. 신고하지 않으면 벌금이에요.', '국경은 아침 8시에 열고 밤에 닫아요. 10~4월은 밤 10시, 5~9월은 저녁 8시까지라는 안내가 있어요.', '칠레에 들어갈 때 받은 종이는 나갈 때 내야 하니 잘 보관해요.'], [S('오스트랄리스 파타고니아', 'https://blogpatagonia.australis.com/?p=11587'), S('파타고니아 국경 안내', 'https://patagoniascout.pages.dev/planning/border-crossings/'), S('영국 정부 칠레 입국', 'https://www.gov.uk/foreign-travel-advice/chile/entry-requirements')]],
 ['arbr', 'ar', 'br', '아르헨티나 푸에르토이구아수 ↔ 브라질 포스두이구아수', '시내버스로 1시간쯤이에요. 버스가 심사소에 안 설 수 있어요.', ['버스를 탈 때 기사에게 두 나라 이민국에 세워 달라고 말해요.', '아르헨티나 이민국에서 나가는 심사를 받아요.', '다음 버스를 타고 브라질 이민국에서 내려 들어가는 도장을 받아요.', '또 다음 버스를 타고 시내로 가요. 버스표는 버리지 않아요.'], ['현지 사람은 심사를 안 받아서 버스가 그냥 지나가기도 해요. 브라질 도장이 없으면 나갈 때 벌금을 낼 수 있어요.', '두 나라 모두 외교부 여행자제예요. 어두워지기 전에 건너요.', '브라질에는 전자담배를 가지고 들어갈 수 없어요.'], [S('북어웨이 국경 안내', 'https://www.bookaway.com/blog/border-crossing-brazil-argentina'), S('영국 정부 브라질 입국', 'https://www.gov.uk/foreign-travel-advice/brazil/entry-requirements'), S('아르헨티나 정부 이구아수 국경', 'https://www.argentina.gob.ar/iguazu')]],
];
BORD_TIP = ['여권은 여섯 달 넘게 남아 있고 빈 쪽이 있어야 해요.', '나가는 심사와 들어가는 심사를 둘 다 받았는지 확인해요. 한쪽을 빼먹으면 다음에 나갈 때 문제가 돼요.', '비자나 입국신고서는 국경에 가기 전에 끝내요. 국경에는 인터넷이 안 되는 곳이 많아요.', '짐은 꼭 내가 싸고, 남이 부탁한 물건은 들고 넘지 않아요.', '환전은 조금만 하고, 도와준다며 여권을 달라는 사람에게 주지 않아요.', '국경은 갑자기 닫힐 수 있어요. 떠나기 전날 숙소나 버스 회사에 물어봐요.'];
/* 경비 기록에 미리 넣어 둔 환율 (한국수출입은행 매매기준율, 2026.12.24) */
MONS = [['KRW', '원', 1], ['PHP', '필리핀 페소'], ['JPY', '일본 엔', 8.2679], ['USD', '미국 달러', 1338.2], ['EUR', '유로', 1428.39], ['CNY', '중국 위안', 199.35], ['TWD', '대만 달러'], ['VND', '베트남 동'], ['THB', '태국 밧', 39.28], ['SGD', '싱가포르 달러', 1028.4], ['MYR', '말레이시아 링깃'], ['IDR', '인도네시아 루피아'], ['HKD', '홍콩 달러', 170.79], ['MOP', '마카오 파타카'], ['GBP', '영국 파운드', 1706.54], ['CHF', '스위스 프랑', 1545.71], ['AUD', '호주 달러', 870.03], ['CAD', '캐나다 달러', 931.44], ['ETC', '다른 나라 돈']];
}
{
const c = id => C.find(x => x.id === id);
{ const h = c('eg').hello.find(x => /النجدة/.test(x[1])); h[1] = 'إلحقوني!'; h[2] = '엘하우니'; }
for (const x of C) if (JSON.stringify(x.b.net).includes('travelperk.com')) { x.b.net = x.b.net.slice(); x.b.net[1] = x.b.net[1].filter(s => !/travelperk/.test(s[1])); }
Object.assign(MONS.find(x => x[0] === 'PHP'), { 2: 20.81 }); Object.assign(MONS.find(x => x[0] === 'TWD'), { 2: 40.39 }); Object.assign(MONS.find(x => x[0] === 'MYR'), { 2: 320.63 });
}
{
const c = id => C.find(x => x.id === id), arr = x => !x ? [] : Array.isArray(x[0]) ? x : [x];
const T = (id, k, f) => { const o = c(id), n = o.b[k].slice(); o.b[k] = n; f(n); };
const R = (id, k, a, b) => T(id, k, f => { if (!f[0].includes(a)) throw Error('data43c ' + id + k + a); f[0] = f[0].replace(a, b); });
const SRC = (id, k, re, ...s) => T(id, k, f => { f[1] = arr(f[1]).filter(x => !re.test(x[1])).concat(s); });
const V = (id, t) => { DONT[id] = DONT[id].slice(); DONT[id][1] = t; };
V('mv', '여행자도 가지고 들어갈 수 없어요. 공항에서 나오면 맡아 두고 영수증을 줘요. 나갈 때 돌려받아요. 피우다 걸리면 벌금 5,000루피야예요.');
V('be', '가져갈 수 있지만 한 번 쓰고 버리는 전자담배는 팔지 않아요. 실내와 대중교통에서는 피우지 않아요. 2027년 1월 1일부터는 식당과 술집의 바깥 자리에서도 담배와 전자담배를 피우면 안 돼요.');
SRC('hk', 'manner', /tiket/, ['홍콩 관광청 예절 안내', 'https://discoverhongkong.com/eng/plan/traveller-info/customs-culture.html'], ['호텔 아이콘 식당 안내', 'https://www.hotel-icon.com/ja-jp/icon-edit/local-restaurant-tips']);
SRC('lu', 'ride', /node\/84265/, ['룩셈부르크 교통부 트램', 'https://transports.public.lu/en/se-deplacer/transports-publics/tram.html']);
R('kz', 'net', '차는 얀덱스 고(Yandex Go), 길 찾기는 2GIS 앱이 편해요.', '차는 얀덱스 고(Yandex Go) 앱으로 불러요.');
R('ke', 'manner', ' 마사이 마을 같은 곳에서는 사진값을 바라기도 해요.', '');
R('in', 'net', '묵는 곳 주소도 물어봐요', '인도에서 묵는 곳 주소도 적어야 해요');
}

/* v69: 문 닫은 CIA 월드팩트북 주소를 살아 있는 자료로 바꾸고, 남은 자료를 맞춰 봄 */
{
const c = id => C.find(x => x.id === id), arr = x => !x ? [] : Array.isArray(x[0]) ? x : [x];
const T = (id, k, f) => { const o = c(id), n = o.b[k].slice(); o.b[k] = n; f(n); };
const SRC = (id, k, re, ...s) => T(id, k, f => { f[1] = arr(f[1]).filter(x => !re.test(x[1])).concat(s); });
const TX = (id, k, t) => T(id, k, f => { f[0] = t; });
const CIA = /cia\.gov/, NO = /^$/;
const PLUG = ['위키백과 나라별 전기', 'https://en.wikipedia.org/wiki/Mains_electricity_by_country'];
for (const i of ['ph', 'th', 'id', 'uz', 'mo', 'za']) SRC(i, 'plug', CIA, PLUG);
SRC('br', 'plug', CIA);
const BNT = ['미국 상무부 브루나이 안내', 'https://www.trade.gov/country-commercial-guides/brunei-business-travel'];
SRC('bn', 'plug', CIA, BNT, PLUG); SRC('bn', 'tip', CIA, BNT);
SRC('bn', 'water', CIA, ['마일해커 브루나이', 'https://www.milehacker.com/travel/brunei/bandar-seri-begawan/bandar-seri-begawan-travel-tips-money-safety-cultu/']);
SRC('bn', 'manner', CIA, ['주브루나이 카타르 대사관 예절 안내', 'https://bsb.embassy.qa/en/brunei-darussalam/dos-and-donts']);
const LPT = ['론리플래닛 대만', 'https://www.lonelyplanet.com/articles/things-to-know-before-traveling-to-taiwan'];
SRC('tw', 'tip', CIA, LPT); SRC('tw', 'water', CIA);
COST.tw.add = [[COST.tw.add[0][0], [arr(COST.tw.add[0][1])[0], LPT]], ...COST.tw.add.slice(1)];
COST.tw.free = [[COST.tw.free[0][0], [arr(COST.tw.free[0][1])[0]]], ...COST.tw.free.slice(1)];
const OTG = ['온더고 태국 여행 안내', 'https://www.onthegotours.com/Thailand/Guides/Travel-Tips-and-Useful-Info'];
SRC('th', 'tip', CIA, OTG); SRC('th', 'water', CIA, OTG);
SRC('th', 'manner', CIA, ['호주 소비자단체 태국 안내', 'https://www.choice.com.au/-/media/7808aaa482d94eb0b99ac2185f91762d.ashx']);
SRC('id', 'water', CIA, ['영국 정부 인도네시아 건강 안내', 'https://www.gov.uk/foreign-travel-advice/indonesia/health'], ['트립닷컴 발리 안전 안내', 'https://au.trip.com/guide/info/is-bali-safe.html']);
SRC('uz', 'water', CIA, ['월드트래블가이드 우즈베키스탄 건강', 'https://www.worldtravelguide.net/guides/asia/uzbekistan/health']);
SRC('br', 'water', CIA);
SRC('br', 'manner', CIA, ['브라질 인사 안내', 'https://www.thediscoveriesof.com/brazilian-kissing-culture/'], ['컬처럴 아틀라스 브라질', 'https://culturalatlas.sbs.com.au/brazilian-culture/brazilian-culture-greetings']);
TX('br', 'manner', '처음 만나도 볼을 가볍게 대며 인사하는 일이 많아요. 남자끼리는 보통 악수를 해요. 친한 사이는 껴안기도 해요.');
c('br').mustS = arr(c('br').mustS).filter(x => !CIA.test(x[1])).concat([PLUG]);
c('za').numS = arr(c('za').numS).filter(x => !CIA.test(x[1])).concat([['영국 정부 남아공 도움 안내', 'https://www.gov.uk/foreign-travel-advice/south-africa/getting-help']]);
/* 유심·앱 */
TX('cl', 'net', '2026년 8월부터 선불 유심은 여권으로 꼭 등록해야 해요. 외국인은 안 받아 준다는 가게도 있다니 이심을 미리 사 가는 편이 편해요. 현지 유심을 30일 넘게 쓰려면 휴대폰도 등록해야 해요. 안 하면 막혀요.');
SRC('cl', 'net', /south-america-sim-card/, ['세일리 칠레 유심', 'https://saily.com/blog/sim-card-chile/'], ['론리플래닛 칠레 인터넷', 'https://www.lonelyplanet.com/articles/getting-connected-in-chile']);
SRC('mx', 'net', /vodafone/);
SRC('ph', 'net', /grab\.com/);
SRC('kh', 'net', /grab\.com\/ph/, ['그랩 캄보디아', 'https://grab.com/kh/en/transport/remorque'], ['기가고 캄보디아 앱', 'https://gigago.com/best-travel-apps-cambodia/']);
SRC('la', 'net', /p=14893/, ['인터넷 라오스 유심 안내', 'https://shop.internetlaos.com/travel/laos/sim-card-on-arrival']);
/* 예절·기념품 */
SRC('sg', 'manner', NO, ['싱가포르 환경청', 'https://www.nea.gov.sg/media/news/advisories/index/stepped-up-enforcement-against-table-littering-from-1-june-2023']);
TX('sg', 'manner', '호커센터에서 자리에 놓인 휴지는 자리를 맡았다는 표시예요. 먹은 그릇과 쟁반은 스스로 반납해요. 안 치우면 벌금을 낼 수 있어요.');
SRC('de', 'manner', NO, ['파이브 칼리지 독일 생활', 'https://www.langmedia.fivecolleges.edu/resources/germany/basic-communications/asking-time']);
SRC('dk', 'manner', /traveller\.com/, ['스투디스콜렌 덴마크 생활', 'https://www.studieskolen.dk/en/danish/survival-guide-to-denmark']);
SRC('fi', 'manner', /traveller\.com/, ['핀란드 관광청 사우나', 'https://www.visitfinland.com/en/articles/10-sauna-tips-for-beginners/'], ['헬싱키 사우나 예절', 'https://www.myhelsinki.fi/visit/sauna/helsinki-sauna-etiquette-7-simple-tips/']);
TX('fi', 'manner', '남녀가 따로 들어가는 사우나에서는 보통 수영복을 입지 않아요. 남녀가 함께 쓰는 곳에서는 수영복이나 수건을 써요. 문 앞 안내를 먼저 봐요. 모르는 사람과는 거리를 두고, 밖에서는 조용히 말해요.');
SRC('us', 'manner', NO, ['BuzzFeed 미국 예절', 'https://www.buzzfeed.com/fabianabuontempo/unspoken-american-culture-rules']);
TX('tr', 'gift', '로쿰(젤리), 커피, 도자기, 목욕 수건이 유명해요. 오래된 물건은 가지고 나오면 안 돼요. 벌이 무거워요. 오래돼 보이는 양탄자나 동전은 박물관 확인을 받지 않았으면 사지 않아요.');
SRC('tr', 'gift', NO, ['이스탄불 관광 안내 세관', 'https://istanbul-tourist-information.com/customs-regulations/']);
SRC('jp', 'health', /1945328/, ['일본 관광청 여행자 안내', 'https://www.mlit.go.jp/kankocho/content/002027216.pdf'], ['일본 관광청 병원비 안내', 'https://www.mlit.go.jp/kankocho/content/001992900.pdf']);
/* 몰디브 인사말 */
c('mv').hello = c('mv').hello.map(h => h[0].startsWith('얼마') ? [h[0], 'Kihaavarakah?', '키하 바라카'] : h[0].startsWith('실례') ? [h[0], "Ma'aaf kurey", '마아프 쿠레이'] : h[0].startsWith('도와') ? [h[0], 'Salaamai kurey!', '살라마이 쿠레이'] : h);
for (const x of C) for (const o of [x, ...Object.values(x.b)]) for (const k of o === x ? ['mustS', 'numS', 'offS'] : [1]) if (Array.isArray(o[k]) && Array.isArray(o[k][0])) {
  const n = o[k].filter(s => !/avoid-dynamic-currency-conversion|traveller\.com\.au/.test(s[1])); if (n.length && n.length < o[k].length) o[k] = n; }
}

/* v70: GPT 1차 검수에서 맞는 것으로 확인한 것 */
{
const c = id => C.find(x => x.id === id), arr = x => !x ? [] : Array.isArray(x[0]) ? x : [x];
const T = (id, k, f) => { const o = c(id), n = o.b[k].slice(); o.b[k] = n; f(n); };
const R = (id, k, a, b) => T(id, k, f => { if (!f[0].includes(a)) throw Error('v70 ' + id + k + a); f[0] = f[0].replace(a, b); });
const SRC = (id, k, re, ...s) => T(id, k, f => { f[1] = arr(f[1]).filter(x => !re || !re.test(x[1])).concat(s); });
const M = n => ['외교부 해외안전여행', 'https://0404.go.kr/ntnSafetyInfo/' + n + '/detail'];
const BAN = ['외교부 여행금지 연장 (2026-12-24)', 'https://www.0404.go.kr/bbs/safetyNtc/1343694/detail2?ntnCd=21'], BT = ' 여행금지는 2027년 7월 31일까지 이어져요.';
const AL = (id, t, s) => { const a = ALERT[id] = ALERT[id].slice(); if (t) a[2] = t; if (s) a[3] = arr(a[3]).concat([s]); };
/* 여행경보 */
AL('us', '하와이를 뺀 모든 지역이 여행유의예요. 하와이는 지금 나온 경보가 없어요.');
AL('ph', '여행금지: 민다나오의 잠보앙가 반도, 술루, 바실란, 타위타위 군도. 출국권고: 팔라완섬의 아볼란·나라·케손보다 남쪽, 민다나오 일부. 여행자제: 다바오, 카가얀데오로, 시아르가오와 나머지 대부분 지역. 여행유의: 수빅, 보라카이, 보홀, 세부 막탄섬.' + BT, BAN);
c('ph').warn = ['<b>여행금지(4단계)</b> 잠보앙가 반도, 술루, 바실란, 타위타위. 허가 없이 가면 처벌받아요. 2027년 7월 31일까지 이어져요.<br><b>출국권고(3단계)</b> 팔라완섬의 아볼란·나라·케손보다 남쪽, 다바오·카가얀데오로 등을 뺀 민다나오 일부<br><b>여행자제(2단계)</b> 마닐라, 다바오, 카가얀데오로, 시아르가오 등 대부분 지역<br><b>여행유의(1단계)</b> 보라카이, 보홀, 세부 막탄섬, 수빅', [M(252), BAN]];
for (const i of ['la', 'mm', 'il']) AL(i, ALERT[i][2] + BT, BAN);
AL('eg', '출국권고: 시나이반도 중부와 북부, 리비아 국경 30km 안쪽. 여행자제: 서부사막, 시나이반도 남부 일부(성캐더린, 타바). 카이로, 룩소르 같은 나일강 도시와 다합, 샤름엘셰이크, 마르사마트루 쪽 지중해 바닷가는 여행유의예요.');
AL('tr', '출국권고: 빙괼, 바트만, 시이르트, 시르나크, 하카리, 시리아 국경 10km 안쪽. 여행자제: 가지안테프, 샨르우르파, 툰젤리, 엘라지즈, 디야르바키르, 마르딘, 반, 비틀리스. 이스탄불과 카파도키아 등 나머지는 여행유의예요.');
AL('et', '출국권고: 암하라주, 티그라이주, 소말리주, 베니샹굴-구무즈주, 감벨라주, 오로미아주 일부(동·서·켈람 웰레가, 구지, 보레나), 수단·에리트레아·케냐·남수단 국경 10km 안쪽, 아파르주에서 티그라이주와 맞닿은 10km 안쪽. 여행자제: 아디스아바바시, 디레다와시, 하라르주 등 나머지 지역.');
AL('my', '사바주 동쪽 섬은 출국권고예요. 사바주 동쪽 바닷가는 곳에 따라 출국권고나 여행자제예요. 그쪽으로 가면 외교부 지도를 꼭 봐요. 쿠알라룸푸르와 코타키나발루 등 나머지는 여행유의예요.');
/* 긴급번호 */
c('tw').nums = [['경찰', '110'], ['구급·소방', '119'], ['외국인 상담 (영어·일본어 24시간)', '1990']];
c('tw').numS = arr(c('tw').numS).concat([['대만 이민청 1990 안내', 'https://www.immigration.gov.tw/5475/5478/6928/6940/204896/204917/cp_news']]);
R('np', 'health', '나라에서 운영하는 구급차가 없어요.', '구급차(102)는 늦거나 안 올 수 있어요.');
c('np').numS = arr(c('np').numS).concat([M(22)]);
c('mv').nums = [['통합 긴급번호 (경찰·구급·소방·해양)', '911'], ['경찰', '119'], ['구급', '102'], ['소방', '118']];
c('mv').numS = [['몰디브 경찰', 'https://www.police.gov.mv/contact'], ...arr(c('mv').numS), ['영국 정부 긴급번호', 'https://www.gov.uk/foreign-travel-advice/maldives/getting-help']];
c('in').nums = [['공통 긴급', '112'], ['경찰', '100'], ['구급', '102'], ['구급', '108'], ['소방', '101']];
c('in').numS = arr(c('in').numS).concat([M(285)]);
c('mm').nums = [['경찰', '199'], ['구급', '192'], ['소방', '191']]; c('mm').numS = arr(c('mm').numS).concat([M(75)]);
c('jp').offS = [M(183), ...arr(c('jp').offS).filter(x => !/1945328/.test(x[1]))];
c('kh').off = c('kh').off.map(f => /대사관/.test(f.n) ? { ...f, tel: [...f.tel, ['긴급(24시간)', '+855 93-555-235']] } : /시엠립/.test(f.n) ? { ...f, tel: [['대표(근무시간)', '+855 63-99-0400'], ...f.tel] } : f);
c('kh').offS = arr(c('kh').offS).concat([M(259)]);
/* 입국 */
R('tw', 'entry', '도착 전 3일 안에 온라인', '도착 7일 전부터 온라인'); SRC('tw', 'entry', 0, ['대만 이민청 7일로 늘림 (2026-07-15)', 'https://servicestation.immigration.gov.tw/2275/2281/11505/11508/415740/cp_news']);
R('sg', 'entry', '비자 없이 90일까지 머물 수 있어요.', '비자 없이 90일까지 머물 수 있어요. 내가 며칠까지 머물 수 있는지는 입국한 뒤 전자 방문증(e-Pass)에서 꼭 확인해요.'); SRC('sg', 'entry', 0, ['싱가포르 이민국 e-Pass', 'https://www.ica.gov.sg/information-and-e-services/entry-and-departure/entering-singapore/short-term-visit-pass/electronic-visit-pass-(e-pass)-retrieval-for-short-term-visitors']);
R('np', 'entry', '비자 값은 15일 25달러, 30일 40달러, 90일 100달러예요.', '비자 값은 15일 30달러, 30일 50달러, 90일 125달러예요. 10세 미만은 무료예요. 외교부 안내에는 옛 값(25·40·100달러)이 적혀 있어요.'); SRC('np', 'entry', 0, ['네팔 관광청 비자', 'https://ntb.gov.np/plan-your-trip/before-you-come/tourist-visa'], ['론리플래닛 네팔 비자', 'https://www.lonelyplanet.com/articles/visa-requirements-for-nepal']);
R('jo', 'entry', '요르단패스를 미리 사면 비자값이 빠지는데, 며칠을 묵어야 하는지 자료마다 2박과 3박으로 달라요.', '요르단패스를 미리 사고 2박 3일 넘게 머물면 비자값이 빠져요. 더 짧게 머물면 나갈 때 비자값을 내요.'); SRC('jo', 'entry', /roughguides/, ['요르단패스 자주 묻는 질문', 'https://www.jordanpass.jo/Contents/Faqs.aspx']);
R('vn', 'entry', '호치민(떤선녓) 공항에서 먼저 시작했고, 하노이와 다낭도 한다고 안내한 곳이 있어요. 무료이고 도착 72시간 전부터 써요.', '호치민, 하노이, 다낭, 냐짱, 푸꾸옥 공항에서 해요. 도착 사흘 전부터 무료로 써요. 꼭 써야 하는지는 안내마다 달라요. 미리 쓰면 줄을 덜 서요.');
R('kz', 'entry', '2027년 6월까지는 없어도 들어갈 수 있고, 7월 1일부터는 꼭 있어야 해요. 16세 미만과 65세 이상은 안 받아도 돼요.', '2027년 1월 1일부터 아스타나와 알마티 공항, 3월 1일부터 모든 국경에서 받아요. 6월까지는 없어도 들어갈 수 있고, 7월 1일부터는 꼭 있어야 해요. 16세 미만과 65세가 넘은 사람은 안 받아도 돼요.'); SRC('kz', 'entry', 0, ['카자흐스탄 외교부 QazETA', 'https://www.gov.kz/org/mfa-helsinki/press/news/details/1319051?lang=en']);
R('na', 'entry', '1,600나미비아달러예요.', '12세부터 1,600나미비아달러, 6~11세는 800나미비아달러이고 6세 미만은 무료예요.'); SRC('na', 'entry', 0, ['나미비아 정부 비자 안내', 'https://eservices.mhaiss.gov.na/form/FactSheetVisaRequirementstoNamibia.pdf']);
R('tz', 'entry', '본토와 잔지바르 모두 나라에서 정한 여행자보험(44달러)을 들어야 해요. 황열 예방접종도 하고 가요.', '나라에서 정한 여행자보험(44달러)도 꼭 들어야 해요. 본토로 먼저 들어가면 NIC, 잔지바르로 먼저 들어가면 ZIC 보험이에요. 하나만 들면 두 곳을 다 다닐 수 있어요. 황열 위험이 있는 나라를 거쳐 가면 예방접종 증명서가 필요해요.'); SRC('tz', 'entry', 0, ['영국 정부 탄자니아 입국', 'https://www.gov.uk/foreign-travel-advice/tanzania/entry-requirements'], ['탄자니아 인베스트 보험', 'https://www.tanzaniainvest.com/tourism/mainland-mandatory-travel-insurance']);
R('bn', 'entry', 'E-Arrival Card를 도착 72시간 전부터 온라인으로 무료로 써요.', '떠나기 전에 E-Arrival Card를 온라인으로 무료로 써요. 가족도 한 사람씩 따로 써요.'); SRC('bn', 'entry', /trip\.com/, ['브루나이 이민국 안내', 'https://www.immigration.gov.bn/Borang%20PDF/FAQS%20E-ARRIVAL%20CARD.pdf']);
SRC('cn', 'entry', /wikitree/, ['주한 중국대사관 (2026-12-02)', 'https://kr.china-embassy.gov.cn/kor/lsfw/lszj/202612/t20261202_12071714.htm']);
SRC('bo', 'entry', 0, ['AP 볼리비아 비자 면제', 'https://www.aol.com/articles/bolivia-eases-visa-requirements-us-220009044.html']);
/* 전자담배 */
DONT.ph = DONT.ph.slice(); DONT.ph[1] = '가져갈 수 있지만 18세부터예요. 식당, 병원, 대중교통 같은 실내 공공장소에서는 정해진 자리 말고는 피울 수 없어요. 다바오는 특히 엄격해요.'; DONT.ph[2] = [['필리핀 전자담배 법 (RA 11900)', 'https://lawphil.net/statutes/repacts/ra2022/ra_11900_2022.html']];
/* 공항·귀국 */
const H = (t, a, b, ...s) => { const h = AIRHELP.find(x => x[0].startsWith(t)); if (!h[1].includes(a)) throw Error('v70 ' + t); h[1] = h[1].replace(a, b); if (s.length) h[2] = s; };
H('부모님', '1터미널은 2~5번 출국장 옆문이에요.', '1터미널은 2~5번 출국장 옆문, 2터미널은 1번(1D)과 2번(2A) 출국장이에요. 19세 미만 자녀가 셋 이상인 집도 쓸 수 있고, 가족관계증명서나 등본이 필요해요.');
H('터미널', '2터미널은 3층 4번과 5번 출구 사이에서 무료 셔틀버스를 타요. 05~23시에 5~10분마다 오고 15~18분쯤 걸려요. 길이 막히면 더 걸려요.', '2터미널은 3층 6번과 7번 출구 쪽에서 무료 셔틀버스를 타요. 05~23시에 10~20분마다 오고 15~18분쯤 걸려요. 길이 막히면 더 걸려요. 공항철도는 6분 걸리고 1,050원이에요.', ['인천공항 터미널 이동', 'https://www.airport.kr/ap_ko/997/subview.do'], ['인천공항 셔틀버스 (2터미널 출발)', 'https://airport.kr/ap_ko/990/subview.do']);
const K = (t, a, b) => { const h = BACK.find(x => x[0] === t); if (!h[1].includes(a)) throw Error('v70 ' + t); h[1] = h[1].replace(a, b); };
K('넘으면 신고', '숨기다 걸리면 40% 이상을 더 내요.', '숨기다 걸리면 낼 세금의 40%를 더 내고, 2년 안에 두 번 걸리면 60%를 더 내요.');
K('술·담배·향수', '19세 미만은', '19세 미만은(태어난 해로 따져요)');
SRC('jp', 'money', /1945328/, ['펀재팬 현금 안내', 'https://www.fun-japan.jp/en/articles/14779'], ['라이브재팬 카드 안내', 'https://livejapan.com/en/article-a0000377/']);
}

/* v71: GPT 2차 검수 앞부분(법·반입·전자담배)에서 맞는 것으로 확인한 것 */
{
const c = id => C.find(x => x.id === id), arr = x => !x ? [] : Array.isArray(x[0]) ? x : [x];
const T = (id, k, f) => { const o = c(id), n = o.b[k].slice(); o.b[k] = n; f(n); };
const R = (id, k, a, b) => T(id, k, f => { if (!f[0].includes(a)) throw Error('v71 ' + id + k + a); f[0] = f[0].replace(a, b); });
const SRC = (id, k, re, ...s) => T(id, k, f => { f[1] = arr(f[1]).filter(x => !re || !re.test(x[1])).concat(s); });
const V = (id, a, b, re, ...s) => { const d = DONT[id] = DONT[id].slice(); if (a && !d[1].includes(a)) throw Error('v71v ' + id); d[1] = a ? d[1].replace(a, b) : b; d[2] = arr(d[2]).filter(x => !re || !re.test(x[1])).concat(s); };
const D = (id, a, t, s) => { const d = DONT[id] = DONT[id].slice(); d[3] = d[3].map(x => (Array.isArray(x) ? x[0] : x).includes(a) ? [t, s || x[1]] : x); };
/* 유럽 */
const CASH = ['유럽연합 현금 신고', 'https://taxation-customs.ec.europa.eu/customs/customs-controls/prohibitions-restrictions/eu-cash-controls_en'];
for (const x of C) { const t = x.b.ban[0];
  if (t.includes('현금이 1만 유로를 넘으면 신고해요.')) { R(x.id, 'ban', '현금이 1만 유로를 넘으면 신고해요.', '유럽연합에 들어오거나 나갈 때 현금이 1만 유로 이상이면 신고해요.'); SRC(x.id, 'ban', 0, CASH); }
  if (t.startsWith('유럽 밖에서 오면 고기와 유제품은 가지고 들어갈 수 없어요.')) R(x.id, 'ban', '가지고 들어갈 수 없어요.', '가지고 들어갈 수 없어요. 아기 분유와 치료용 음식은 2kg까지 예외예요.');
}
const EU = /europa\.eu\/youreurope/;
SRC('ch', 'ban', EU, ['스위스 식품안전청', 'https://www.blv.admin.ch/en/foods-brought-into-the-country-by-travellers']);
SRC('no', 'ban', EU, ['노르웨이 식품안전청', 'https://mattilsynet.no/en/food-and-beverages/personal-import-of-food-to-norway']);
const BJ = ['스위스 법무부 얼굴 가리기 금지', 'https://www.bj.admin.ch/en/information-on-the-ban-on-covering-the-face-in-switzerland'], FT = '2025년부터 스위스 모든 공공장소에서 얼굴을 가리면 벌금이에요. 보통 그 자리에서 100프랑이고 1,000프랑까지 나올 수 있어요. 건강 때문에 쓰는 마스크나 추위를 막는 것은 괜찮아요.';
R('ch', 'law', '티치노와 장크트갈렌에서는 얼굴을 가리면 벌금이에요.', FT); SRC('ch', 'law', 0, BJ); D('ch', '얼굴을', FT, BJ);
const HR = '스플리트와 두브로브니크 같은 도시의 시내에서는 길에서 술을 마시거나 수영복 차림으로 걸으면 벌금이에요.';
R('hr', 'law', '시내에서 술을 마시거나 수영복 차림으로 걸으면 그 자리에서 벌금이에요.', HR);
c('hr').must = c('hr').must.map(x => x.startsWith('수영복 차림으로') ? '스플리트, 두브로브니크 시내에서는 수영복 차림으로 걷지 않아요' : x);
/* 현금 신고 */
R('tw', 'ban', '현금이 1만 달러나 10만 대만달러를 넘으면 신고해요.', '외국 돈이 1만 달러어치를 넘으면 신고해요. 대만 돈은 10만 대만달러까지만 되고, 더 많으면 미리 대만 중앙은행의 허가를 받아야 해요. 중국 돈은 2만 위안까지예요.'); SRC('tw', 'ban', 0, ['대만 세관 현금 안내', 'https://web.customs.gov.tw/en/singlehtml/1865?cntId=cus16_87453_1865']);
R('mo', 'ban', '현금이 12만 파타카를 넘으면 신고해요.', '들어갈 때 현금이 12만 파타카 이상이면 신고해요. 나올 때는 세관이 물어보면 신고해요.'); SRC('mo', 'ban', 0, ['마카오 세관 신고서', 'https://www.customs.gov.mo/download/form/en_SA213.pdf']);
R('hk', 'ban', '현금이 12만 홍콩달러를 넘으면 신고해요.', '들어갈 때 현금이 12만 홍콩달러를 넘으면 빨간 통로에서 신고해요. 나올 때는 세관이 물어보면 신고해요.'); SRC('hk', 'ban', 0, ['홍콩 세관 현금 안내', 'https://www.customs.gov.hk/en/service-enforcement-information/passenger-clearance/currency-bearer-negotiable-instruments/index.html']);
R('qa', 'ban', '돈과 귀금속이 5만 리얄어치를 넘으면 신고해요.', '들어가거나 나올 때 돈과 귀금속이 5만 리얄어치 이상이면 신고해요.'); SRC('qa', 'ban', 0, ['마르하바 카타르 세관 안내', 'https://marhaba.qa/what-travellers-must-know-about-exemptions-declaration-obligations-and-prohibited-goods-upon-arrival/']);
R('in', 'ban', '현금이 5,000달러를 넘으면 신고해요.', '외국 지폐가 5,000달러어치를 넘거나, 여행자수표까지 합쳐 1만 달러어치를 넘으면 신고해요.'); SRC('in', 'ban', 0, ['인도 세관 여행자 안내', 'https://www.cbic.gov.in/resources/htdocs-cbec/travellerguide_atithi.pdf']);
R('np', 'ban', '현금이 5,000달러를 넘으면 신고해요.', '지폐가 5,000달러를 넘거나, 여행자수표까지 합쳐 1만 달러를 넘으면 신고해요. 세관이 준 신고서는 나올 때까지 가지고 있어요.');
R('eg', 'ban', '현금이 1만 달러를 넘으면 신고해요.', '들어갈 때 현금이 1만 달러 이상이면 신고해요. 전문 촬영 장비는 미리 허가를 받아야 해요.');
/* 뉴질랜드 */
R('nz', 'ban', '음식은 대부분 가지고 들어갈 수 없어요. 나무와 가죽 물건, 텐트, 낚시 도구, 골프채도 신고해요. 어기면 벌금이 최고 10만 뉴질랜드달러예요.', '음식은 모두 신고해요. 검사해 보고 되는 것만 가지고 들어가요. 나무와 가죽 물건, 텐트, 낚시 도구, 골프채도 신고해요. 실수로 빠뜨려도 그 자리에서 400뉴질랜드달러 벌금이에요. 일부러 숨기면 최고 10만 뉴질랜드달러 벌금이나 5년 징역까지 가요.'); SRC('nz', 'ban', 0, ['뉴질랜드 1차산업부 검역 안내', 'https://www.mpi.govt.nz/dmsdocument/45262/direct']);
R('nz', 'law', '자동차 보험을 꼭 들어요.', '자동차 보험은 법으로 정한 의무는 아니지만 사고에 대비해 드는 편이 좋아요.'); SRC('nz', 'law', 0, ['뉴질랜드 교통국 자동차 보험', 'https://drive.govt.nz/car-ownership-and-maintenance/car-ownership-and-insurance']);
/* 인도네시아·일본·싱가포르·몰디브 */
const BC = ['인도네시아 세관 여행자 안내', 'https://beacukai.go.id/barang-penumpang'];
R('id', 'ban', '대마 성분(CBD)이 든 제품과 전자담배 액상은 불법이에요. 대마가 없는 전자담배도 막는 방안을', '대마 성분(CBD)이 든 제품은 불법이에요. 일반 전자담배도 막는 방안을'); SRC('id', 'ban', 0, BC);
V('id', '아직은 되지만 모두 막는 방안을 정부가 검토하고 있어요.', '18세부터 액상 30ml(카트리지형은 12ml)까지 가져갈 수 있고, 넘는 것은 세관이 버려요. 모두 막는 방안을 정부가 검토하고 있어요.', 0, BC);
R('jp', 'ban', '각성제 성분 약은 치료용이라도 안 되고, 코데인이 든 약은 함량을 확인해요.', '센 진통제나 ADHD 약처럼 규제하는 성분이 든 약은 양이 적어도 미리 허가를 받아야 하고, 아예 안 되는 것도 있어요. 먹는 약의 성분을 먼저 확인해요.'); SRC('jp', 'ban', /mhlw/, ['일본 후생노동성 약 반입', 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/kojinyunyu/topics/tp010401-1_00001.html']);
const SGC = ['싱가포르 세관', 'https://www.customs.gov.sg/doing-business/import-operations/import-procedures/controlled-and-prohibited-goods-for-imports/'];
R('sg', 'ban', '껌도 안 돼요.', '껌도 안 돼요. 싱가포르 보건당국이 허가한 치과용·약용 껌만 돼요.'); SRC('sg', 'ban', 0, SGC);
D('sg', '껌은', '껌은 가지고 들어갈 수 없어요. 싱가포르 보건당국이 허가한 치과용·약용 껌만 예외예요.', SGC);
R('mv', 'law', '2007년 1월 1일 뒤에 태어난 사람은', '2007년 1월 1일이나 그 뒤에 태어난 사람은'); D('mv', '2007년', '2007년 1월 1일이나 그 뒤에 태어난 사람은 담배를 사거나 피울 수 없어요. 여행자도 같아요.');
V('mv', '', '여행자도 가지고 들어갈 수 없어요. 공항에서 맡아 두고 영수증을 줘요. 나갈 때 영수증을 내면 돌려준다고 하지만 두고 가는 편이 편해요. 피우다 걸리면 벌금 5,000루피야예요.', 0, ['주영국 몰디브 대사관 세관 안내', 'https://www.maldiveshighcommission.uk/index.php/maldives/customs-information']);
/* 전자담배 */
V('hk', '', '가지고 들어갈 수 없어요. 가열 담배도 같고 여행자도 봐주지 않아요. 2026년 4월 30일부터는 액상, 카트리지, 가열 담배 스틱을 공공장소에서 가지고만 있어도 벌금 3,000홍콩달러예요. 많이 가지고 있으면 벌금 5만 홍콩달러나 6개월 이하 징역까지 가요.', 0, ['홍콩 정부 발표 (2026-04-29)', 'https://www.info.gov.hk/gia/general/202604/29/P2026042900589p.htm'], ['홍콩 세관', 'https://www.customs.gov.hk/en/service-enforcement-information/trade-facilitation/ASP/index.html']);
V('no', '예외예요.', '예외예요. 니코틴이 없어도 과일 향 같은 향이 든 것은 안 돼요.', 0, ['노르웨이 세관', 'https://www.toll.no/en/goods/alcohol-and-tobacco/quotas']);
V('br', '', '기기, 액상, 부품까지 모두 가지고 들어갈 수 없어요. 내가 쓸 것이라도, 부친 짐에 있어도 세관이 가져가요. 여럿이 쓰는 실내에서 피우는 것도 금지예요.', 0, ['브라질 위생감시국', 'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2024/anvisa-atualiza-regulacao-de-cigarro-eletronico-e-mantem-proibicao']);
V('ar', '', '2026년 5월부터 담배처럼 관리해요. 액상은 담배 향만 팔 수 있고, 액상이 든 한 번 쓰고 버리는 제품은 금지예요. 여행자가 얼마나 가져갈 수 있는지는 공식 안내를 못 찾았어요.', /wikipedia/, ['아르헨티나 정부 (2026-05-04)', 'https://www.argentina.gob.ar/noticias/nuevo-marco-normativo-para-los-productos-de-tabaco-y-nicotina']);
V('my', '나라 전체에서 막는 법도 준비 중이에요.', '2027년 1월 1일부터는 병에 든 리필 액상도 팔지 못해요. 나라 전체에서 막는 법도 준비 중이에요.', 0, ['말레이시아 국영방송 (2026-12-16)', 'https://berita.rtm.gov.my/nasional/senarai-berita-nasional/senarai-artikel/larangan-vape-dalam-pembungkusan-botol-berkuat-kuasa-januari-2027/']);
V('nz', '한 번 쓰고 버리는 것은 2025년 6월부터 막혔어요.', '한 번 쓰고 버리는 것은 2025년 6월부터 팔 수 없어요. 여행자가 가져가도 되는지는 분명하지 않으니 두고 가요.', 0, ['뉴질랜드 보건부', 'https://www.health.govt.nz/regulation-legislation/vaping-herbal-smoking-and-smokeless-tobacco/retailers-of-vaping-and-tobacco-products/sale-or-supply-of-disposable-vaping-devices']);
V('tw', '대만 공항 면세점에서 산 허가 제품만 200개비까지 돼요.', '20세부터 대만 공항 면세점에서 산 허가받은 가열 담배만 200개비까지 돼요.', 0, ['대만 세관 가열 담배', 'https://web.customs.gov.tw/etaipei/singlehtml/1373?cntId=dd12a30cf3d142be94c73764c783beaf']);
V('fi', '18세부터 니코틴 액상을 10ml까지만 가지고 들어갈 수 있어요.', '18세부터 니코틴 액상을 10ml까지만 가지고 들어갈 수 있어요. 니코틴이 없는 액상은 양을 정해 두지 않았어요.', /okvape|tulli/, ['핀란드 세관', 'https://tulli.fi/restrictions/e-cigarettes/traveller-imports']);
const NIC = '니코틴이 20mg보다 진한 액상은 안 돼요.';
for (const i of ['ie', 'lu', 'si', 'se']) V(i, NIC, '니코틴이 1ml에 20mg보다 많이 든 액상은 팔지 않아요.', 0, ['유럽연합 담배 지침', 'https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32014L0040']);
for (const i of ['is', 'il', 'jo']) V(i, NIC, '니코틴이 1ml에 20mg보다 많이 든 액상은 막는다는 자료가 있어요.');
}

/* v72: GPT 3차 검수(병원·약·물·병)에서 맞는 것으로 확인한 것 */
{
const c = id => C.find(x => x.id === id), arr = x => !x ? [] : Array.isArray(x[0]) ? x : [x];
const T = (id, k, f) => { const o = c(id), n = o.b[k].slice(); o.b[k] = n; f(n); };
const R = (id, k, a, b) => T(id, k, f => { if (!f[0].includes(a)) throw Error('v72 ' + id + k + a); f[0] = f[0].replace(a, b); });
const SRC = (id, k, re, ...s) => T(id, k, f => { f[1] = arr(f[1]).filter(x => !re || !re.test(x[1])).concat(s); });
const ADD = (id, t, ...s) => { T(id, 'health', f => { f[0] = f[0].trim() + ' ' + t; }); if (s.length) SRC(id, 'health', 0, ...s); };
const SK = (id, k, i, t, s) => { SICK[id] = { ...SICK[id], [k]: SICK[id][k].slice() }; SICK[id][k][i] = [t, s]; };
/* 말라리아 */
const MAL = ['영국 정부 말라리아 안내 (2026)', 'https://www.gov.uk/government/publications/malaria-prevention-guidelines-for-travellers-from-the-uk-2026/country-recommendations'], DOC = ' 예방약이 필요한지 떠나기 한 달 전에 의사와 상의해요.';
const ML = { ph: '팔라완, 민다나오, 민도로, 루손의 시골에는 말라리아 위험이 조금 있어요. 도시와 보라카이, 보홀, 세부는 걱정이 없어요.',
 id: '파푸아는 말라리아 위험이 높아요. 발리, 롬복, 자바, 수마트라는 낮고 자카르타는 없어요.', th: '캄보디아, 라오스, 미얀마와 맞닿은 숲과 시골에는 말라리아가 있어요. 방콕, 치앙마이, 파타야는 걱정이 없어요.',
 la: '온 나라에 말라리아 위험이 조금 있고 비엔티안은 아주 낮아요.', my: '사바와 사라왁 안쪽 숲에는 말라리아 위험이 조금 있어요.', vn: '남부 고원과 시골에는 말라리아 위험이 조금 있어요. 큰 도시와 푸꾸옥은 걱정이 없어요.',
 br: '마나우스를 비롯한 아마존에는 말라리아 위험이 있어요. 이구아수 폭포는 걱정이 없어요.', pe: '아마존과 2,000m보다 낮은 시골에는 말라리아 위험이 있어요. 리마는 걱정이 없어요.', bo: '아마존과 2,500m보다 낮은 시골에는 말라리아 위험이 있어요.',
 mx: '말라리아 위험은 아주 낮지만 있어요.', bd: '치타공 산악 지역은 말라리아 위험이 높아요. 다른 곳은 아주 낮아요.', et: '2,000m보다 낮은 곳은 말라리아 위험이 높아요. 아디스아바바는 걱정이 없어요.' };
for (const i in ML) ADD(i, ML[i] + (i === 'mx' ? '' : DOC), MAL);
T('et', 'health', f => { f[2] = '아디스아바바는 해발 2,300m가 넘어 첫날은 쉬어요.'; });
R('tz', 'health', '말라리아와 뎅기열 모기가 온 나라에 있어요.', '잔지바르를 비롯해 1,800m보다 낮은 모든 곳은 말라리아 위험이 높아요. 뎅기열도 있어요.'); SRC('tz', 'health', 0, MAL);
R('zm', 'health', '폭포와 강가에는 말라리아모기가 있어요.', '폭포와 강가만이 아니라 온 나라가 말라리아 위험이 높아요.'); SRC('zm', 'health', 0, MAL);
R('zw', 'health', '빅토리아 폭포와 카리바 호수에는 말라리아가 있어요.', '빅토리아 폭포와 카리바 호수가 있는 잠베지강 쪽은 일 년 내내 말라리아가 있어요. 1,200m보다 낮은 다른 곳도 11월~6월에는 위험이 높아요.'); SRC('zw', 'health', 0, MAL);
R('bw', 'health', '북쪽 초베와 오카방고에는 말라리아모기가 있어요.', '초베와 오카방고를 비롯한 북쪽 절반은 10월~5월에 말라리아 위험이 높아요. 다른 달에도 조금 있어요.'); SRC('bw', 'health', 0, MAL);
T('ke', 'health', f => { f[0] = '나이로비와 2,500m보다 높은 곳을 뺀 온 나라가 말라리아 위험이 높아요. 예방약이 필요한지 떠나기 한 달 전에 의사와 상의해요. ' + f[0]; f[2] = null; }); SRC('ke', 'health', 0, MAL);
/* 고산병·황열·다이빙 */
const HI = ['미국 질병통제예방센터 고산병', 'https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html'], HT = '증상이 있으면 더 올라가지 않아요. 쉬어도 심해지거나 가만히 있어도 숨이 차거나 비틀거리거나 정신이 흐려지면 바로 낮은 곳으로 내려가 도움을 받아요.';
for (const i of ['pe', 'bo', 'np', 'tj', 'kg', 'kz', 'ch']) ADD(i, (i === 'pe' ? '' : '고산병 ') + HT, HI);
R('pe', 'health', ' 아마존에 가면 황열 예방접종 증명서를 챙겨요.', ' 페루에 들어갈 때 황열 증명서는 필요 없지만, 아마존에 가면 예방접종을 권해요. 다른 나라로 넘어갈 때는 증명서가 필요할 수 있어요.'); SRC('pe', 'health', 0, ['미국 질병통제예방센터 페루', 'https://www.cdc.gov/yellow-book/hcp/americas-caribbean/peru.html']);
R('mv', 'health', '제대로 된 큰 병원은 말레와 훌후말레에만 있어요.', '시설을 다 갖춘 병원은 말레와 훌후말레에만 있어요.');
T('mv', 'health', f => { f[2] = '햇볕이 매우 강해요.'; f[0] = f[0].trim() + ' 스쿠버다이빙을 했으면 비행기를 타기 전에 하루 넘게 쉬어요. 깊이 들어갔으면 더 오래 쉬어야 하니 다이빙 업체에 물어봐요. 몸이 이상하면 비행기를 타지 말고 병원에 가요.'; }); SRC('mv', 'health', 0, ['다이버 안전 단체 DAN', 'https://dan.org/health-medicine/health-resources/diseases-conditions/flying-after-diving/']);
/* 병원비와 약 */
SK('hk', 'cost', 0, '공립 병원 응급실은 2026년 1월부터 관광객이 한 번에 2,100홍콩달러예요. 입원하면 따로 더 내요.', ['홍콩 병원관리국 (2026)', 'https://www.ha.org.hk/visitor/fees_and_charges.asp?lang=ENG']);
const NHS = ['영국 NHS 여행자 안내', 'https://www.nhs.uk/nhs-services/visiting-or-moving-to-england/how-to-access-nhs-services-in-england-if-you-are-visiting-from-abroad/'];
R('uk', 'health', '여행자는 병원비를 모두 내요. 나라 병원도 진료비의 150%를 받고, 먼저 돈을 달라고 하기도 해요.', '잉글랜드에서는 동네 의원과 응급실 진료는 여행자도 무료예요. 입원하거나 큰 병원에서 치료받으면 진료비의 150%를 내요. 스코틀랜드, 웨일스, 북아일랜드는 규칙이 달라요.'); SRC('uk', 'health', 0, NHS);
SK('uk', 'cost', 0, '잉글랜드의 동네 의원(GP)과 응급실 진료는 관광객도 무료예요. 의원에 따라 안 받아 줄 수도 있어요. 약값과 치과는 돈을 내고, 입원하면 병원비가 많이 나와요.', NHS);
SK('sg', 'cost', 0, '공립 의원(Polyclinic)은 곳마다 달라요. 싱헬스(SingHealth) 의원은 외국인 진찰료가 90.36싱가포르달러예요. 검사와 약값은 따로예요.', ['싱헬스 공립 의원', 'https://polyclinic.singhealth.com.sg/clinic-visit/charges-and-payment']);
SK('my', 'cost', 0, '개인 의원 진찰료는 10~80링깃으로 정해져 있어요. 약과 검사, 늦은 시간 진료는 따로 붙어요.', ['말레이시아 보건부 (2026-04)', 'https://www.moh.gov.my/images/04-penerbitan/akta-kesihatan/PUA%20150%202026.pdf']);
const UAE = ['아랍에미리트 보건부 약 반입', 'https://mohap.gov.ae/en/w/issue-of-permit-to-import-medicines-for-personal-use'];
R('ae', 'health', '한국에서 산 약 가운데 허가가 필요한 것이 있어요. 아랍에미리트 보건부에 미리 신청하고, 닷새쯤 걸려요.', '수면제나 센 진통제처럼 규제하는 약은 영문 처방전과 진단서를 챙겨요. 보건부에 미리 허가를 받거나, 안 받았으면 도착해서 꼭 신고해요. 미리 받는 편이 안전해요.'); SRC('ae', 'health', 0, UAE);
R('ae', 'ban', '같은 약은 미리 허가를 받아야 해요.', '같은 약은 미리 허가를 받거나 도착해서 꼭 신고해야 해요.'); SRC('ae', 'ban', 0, UAE);
R('dk', 'health', '다른 나라 처방전은 받아 주지 않으니', '한국 처방전으로는 약을 살 수 없으니'); SRC('dk', 'health', 0, ['덴마크 의약품청', 'https://laegemiddelstyrelsen.dk/en/pharmacies/prescriptions-from-another-country/']);
const BE = ['벨기에 보건부 당번 의사', 'https://www.health.belgium.be/fr/themes/sante/aide-medicale-urgente/acteurs-laide-medicale-urgente/medecin-garde'];
R('be', 'health', '밤과 주말에 의사가 필요하면 1733으로 전화해요.', '밤과 주말에 의사가 필요하면 1733으로 전화해요. 한국 휴대폰으로는 +32 2 524 98 89예요.'); SRC('be', 'health', 0, BE);
SK('be', 'night', 0, '밤, 주말, 쉬는 날에는 1733으로 전화해요. 한국 휴대폰으로는 +32 2 524 98 89로 걸어요. 아직 다른 번호를 쓰는 지역도 있어요. 목숨이 위험하면 112예요.', BE);
const BM = ['외교부 벨기에 약 반입 안내', 'https://www.0404.go.kr/bbs/embsyNtc/507/detail?ntnCd=87'];
SK('be', 'med', 0, SICK.be.med[0][0], BM); SRC('be', 'ban', /m_21285/, BM);
/* 물 */
const OLDW = /travelawaits/;
for (const x of C) { const w = x.b.water; if (arr(w[1]).some(y => OLDW.test(y[1]))) { T(x.id, 'water', f => { f[1] = arr(f[1]).map(y => OLDW.test(y[1]) ? ['수돗물 나라 목록 (2022년 10월 기준)', y[1]] : y); f[0] = f[0].replace('수돗물을 마셔도 되는 나라예요.', '수돗물을 마셔도 되는 곳이 대부분이에요. 마시지 말라는 표시가 있거나 물이 끊겼다 나오면 병에 든 물을 마셔요.'); }); } }
R('za', 'water', '큰 도시의 수돗물은 마셔도 된다는 안내가 많아요.', '큰 도시의 수돗물도 전기와 물이 끊기는 일이 잦아 깨끗함이 들쭉날쭉해요. 병에 든 물이 안전해요.'); R('za', 'water', '시골에서는 병에 든 물을 마셔요.', '시골에서는 꼭 병에 든 물만 마셔요.'); SRC('za', 'water', /wetu/, ['미국 질병통제예방센터 남아공', 'https://www.cdc.gov/yellow-book/hcp/africa-middle-east/south-africa.html']);
SRC('bw', 'water', /wetu/, ['월드트래블가이드 보츠와나', 'https://www.worldtravelguide.net/guides/africa/botswana/health']); R('bw', 'water', '캠프에서는 정수한 물을 마셔요.', '큰 마을 밖에서는 먼저 물어보고, 확실하지 않으면 병에 든 물을 마셔요.');
SRC('na', 'water', /wetu/, ['나미비아 여행 안내', 'https://namibian.org/namibia/travel-advice-detail?slug=water']); R('na', 'water', '쇠 맛이 날 수 있어요.', '곳에 따라 물맛이 달라요. 시골에서는 마셔도 되는지 먼저 물어봐요.');
SRC('sg', 'water', /visitsingapore/, ['싱가포르 수자원공사', 'https://www.pub.gov.sg/Public/WaterLoop/Water-Quality']);
T('hk', 'water', f => { f[0] = '홍콩 수돗물은 정부 기준에 맞게 나와요. 그런데 낡은 건물은 물탱크와 수도관 때문에 더러워질 수 있어 끓여 마시는 사람이 많아요. 걱정되면 끓이거나 병에 든 물을 마셔요.'; }); SRC('hk', 'water', 0, ['홍콩 수도국', 'https://www.wsd.gov.hk/en/core-businesses/water-quality/my-drinking-water-quality/index.html']);
c('mx').mustS = arr(c('mx').mustS).map(y => OLDW.test(y[1]) ? ['수돗물 나라 목록 (2022년 10월 기준)', y[1]] : y);
c('in').mustS = arr(c('in').mustS).map(y => OLDW.test(y[1]) ? ['수돗물 나라 목록 (2022년 10월 기준)', y[1]] : y);
}

/* v73: GPT 4~6차 검수(돈·교통·콘센트·기념품·인사말)에서 맞는 것으로 확인한 것 */
{
const c = id => C.find(x => x.id === id), arr = x => !x ? [] : Array.isArray(x[0]) ? x : [x];
const T = (id, k, f) => { const o = c(id), n = o.b[k].slice(); o.b[k] = n; f(n); };
const R = (id, k, a, b) => T(id, k, f => { if (!f[0].includes(a)) throw Error('v73 ' + id + k + a); f[0] = f[0].replace(a, b); });
const SRC = (id, k, re, ...s) => T(id, k, f => { f[1] = arr(f[1]).filter(x => !re || !re.test(x[1])).concat(s); });
const E2 = (id, k, t) => T(id, k, f => { f[0] = f[0].trim() + ' ' + t; f[2] = null; });
const P = (id, n, a, b, ...s) => { const o = c(id); o.place = o.place.map(p => { if (p[0] !== n) return p; if (!p[2].includes(a)) throw Error('v73p ' + id + a); return [p[0], p[1], p[2].replace(a, b)]; }); o.ps = o.ps.concat(s); };
/* 현금 */
R('ke', 'money', '1만 달러가 넘는 외국 돈을 가지고 나갈 때는 미리 신고해요.', '현금이 1만 달러어치 이상이면 들어올 때도 나갈 때도 세관에 신고해요. 케냐 실링도 함께 세요.'); R('ke', 'ban', '1만 달러가 넘는 현금을 가지고 나올 때는 신고해요.', '현금이 1만 달러어치 이상이면 들어올 때도 나갈 때도 신고해요.');
{ const s = ['케냐 중앙은행', 'https://www.centralbank.go.ke/wp-content/uploads/2025/09/Guidance-Note-on-Cross-Border-Movement-of-Physical-Cash.pdf']; SRC('ke', 'money', 0, s); SRC('ke', 'ban', 0, s); }
R('bd', 'money', '5,000달러가 넘는 외국 돈은 신고해요.', '들어올 때 외국 돈이 1만 달러어치를 넘으면 세관에 신고해요. 타카는 1만 타카까지만 가지고 드나들 수 있어요.'); SRC('bd', 'money', 0, ['방글라데시 중앙은행 (2026-10)', 'https://www.bb.org.bd/mediaroom/circulars/fepd-2/oct172026fepd-207e.pdf']);
R('zw', 'money', '나갈 때 2,000달러가 넘으면 신고해요.', '나갈 때는 현금을 2,000달러어치까지만 가지고 나올 수 있어요.'); R('zw', 'ban', '1만 달러가 넘는 현금은 들어올 때, 2천 달러가 넘는 현금은 나갈 때 신고해요.', '1만 달러가 넘는 현금은 들어올 때 신고해요. 나갈 때는 2,000달러어치까지만 가지고 나올 수 있어요.');
{ const s = ['짐바브웨 중앙은행 (2026-03)', 'https://www.rbz.co.zw/documents/Regulations_Acts/2026/Foreign_Exchange_Guidelines_FXD5_version_2._March_2026.pdf']; SRC('zw', 'money', 0, s); SRC('zw', 'ban', 0, s); }
R('ma', 'money', '1만 달러가 넘는 돈은 들어올 때 신고해요.', '외국 돈이 10만 디르함어치 이상이면 들어올 때도 나갈 때도 신고해요. 디르함은 2,000디르함까지만 가지고 나올 수 있어요.'); SRC('ma', 'money', 0, ['모로코 외환청', 'https://www.oc.gov.ma/tf/taxonomy/term/37'], ['메디아스24 (모로코 세관)', 'https://medias24.com/2022/10/31/controle-des-voyageurs-la-reglementation-na-connu-aucun-changement-source-douaniere/']); R('ma', 'ban', '현금이 10만 디르함을 넘으면 신고해요.', '현금이 10만 디르함어치 이상이면 신고해요.');
R('et', 'money', '1만 달러가 넘는 현금은 신고해요.', '1만 달러가 넘는 현금은 신고해요. 땅 국경으로 다니면 500달러부터 신고해요.');
T('zm', 'money', f => { f[0] = '콰차(ZMW)를 써요. 잠비아 안에서 물건이나 서비스를 살 때는 콰차로 내야 해요. 외국 돈으로 내면 처벌받을 수 있어요. 5,000달러 이상을 가지고 들어오거나 나갈 때는 신고해요.'; f[2] = '투어 값이 달러로 적혀 있으면 콰차나 카드로 낼 수 있는지 먼저 물어봐요.'; }); SRC('zm', 'money', 0, ['호주 정부 여행 안내', 'https://www.smartraveller.gov.au/destinations/africa/zambia']);
R('zm', 'ban', '현금이 5천 달러를 넘으면 신고해요.', '현금이 5,000달러 이상이면 신고해요.');
T('kh', 'money', f => { f[0] = '리엘(KHR)이 캄보디아 돈이고 미국 달러도 함께 써요. ' + f[0]; f[2] = '1달러짜리를 넉넉히 챙겨요. 작은 거스름돈은 리엘로 받아요.'; });
E2('tz', 'money', '관광객은 외국 돈으로도 낼 수 있어요. 사파리와 섬 숙소는 달러를 받는 곳이 많아요.'); SRC('tz', 'money', 0, ['탄자니아 중앙은행', 'https://www.bot.go.tz/News/index/1147?lang=en']);
R('la', 'money', '달러와 태국 밧도 많이 받아요.', '법으로는 킵으로 내야 하지만 달러와 태국 밧을 받는 가게도 있어요.'); SRC('la', 'money', 0, ['미국 상무부 라오스 안내', 'https://trade.gov/country-commercial-guides/laos-trade-financing']);
R('au', 'money', '2026년 10월 1일부터 카드로 낼 때 수수료를 따로 붙이지 못해요.', '2026년 10월 1일부터 비자, 마스터, eftpos 카드로 낼 때 카드 수수료를 따로 붙이지 못해요. 택시와 주말·공휴일 추가 요금은 따로예요.'); SRC('au', 'money', 0, ['호주 중앙은행', 'https://www.rba.gov.au/payments-and-infrastructure/review-of-retail-payments-regulation/2026-03/conclusions-paper/faqs/']);
{ const a = '원화를 고르면 수수료가 3~8% 더 붙어요.', s = ['금융감독원 안내 (뉴시스)', 'https://mobile.newsis.com/view/NISX20240801_0002834267']; let n = 0; for (const x of C) if (x.b.money && x.b.money[0].includes(a)) { n++; R(x.id, 'money', a, '원화를 고르면 수수료가 보통 3~8% 더 붙어요. 떠나기 전에 카드사 앱에서 ‘해외 원화 결제 차단’을 켜 두면 막을 수 있어요.'); SRC(x.id, 'money', /newsis/, s); } if (n !== 24) throw Error('v73 dcc ' + n); }
/* 교통 */
R('ch', 'ride', '통행 스티커(비녜트)를 꼭 사서 붙여요.', '통행권(비녜트)이 꼭 있어야 해요. 붙이는 것과 번호판에 등록하는 전자식이 있고 둘 다 40프랑이에요. 렌터카는 이미 있는지 먼저 봐요.'); SRC('ch', 'ride', 0, ['스위스 세관', 'https://www.bazg.admin.ch/en/e-vignette-and-adhesive-vignette-two-types']);
{ const s = ['오스트리아 관광청 통행권', 'https://www.austria.info/en-gb/planning/toll-vignette-and-go-box']; R('at', 'ride', '고속도로는 통행 스티커(비넷)를 붙여요.', '고속도로는 통행권(비넷)이 있어야 해요. 2027년 2월부터는 붙이는 것은 못 쓰고 전자식만 돼요. 1일권과 10일권은 인터넷에서 사도 바로 쓰지만, 2개월권과 1년권은 18일째부터 쓸 수 있어요. 렌터카는 이미 있는지 먼저 봐요.'); SRC('at', 'ride', 0, s); R('at', 'law', '고속도로는 통행 스티커(비넷)를 붙여야 해요.', '고속도로는 통행권(비넷)이 있어야 해요.'); }
R('cz', 'ride', '페트르진 언덕 열차는 30분·90분 표로 못 타요.', '페트르진 언덕 열차는 30분·90분 표로 못 타요. 한 번 타는 표는 100코루나이고, 24시간·72시간 표가 있으면 그냥 타요.'); SRC('cz', 'ride', 0, ['프라하 교통 페트르진 열차', 'https://pid.cz/en/funicular/']);
R('sg', 'ride', '해외에서 쓰는 비자·마스터 카드를 그대로 대고 탈 수 있어요. 해외 카드는 하루 0.6싱가포르달러가 더 붙어요.', '한국에서 쓰는 비자·마스터·아멕스 카드도 해외 결제와 비접촉 결제가 되면 그대로 대고 타요. 비자와 마스터는 쓴 날마다 0.6싱가포르달러가 더 붙어요.'); SRC('sg', 'ride', 0, ['심플리고 공식 안내', 'https://www.simplygo.com.sg/faqs/cards-and-charms/simplygo/contactless-bank-cards']);
/* 통신 */
R('ph', 'net', '유심도 이심도 여권으로 등록해야 켜져요.', '필리핀 유심과 이심은 등록해야 켜져요. 여권, 숙소 예약 확인서, 돌아가는 비행기표를 챙겨요. 관광객 번호는 30일이 지나면 꺼지고, 비자를 늘리면 더 쓸 수 있어요.'); SRC('ph', 'net', 0, ['글로브 유심 등록', 'https://www.globe.com.ph/help/sim-registration-act.html'], ['마닐라신문 (30일)', 'https://www.manila-shimbun.com/category/english/news268449.html']);
for (const i of ['ie', 'be', 'lu', 'si', 'no', 'se', 'is']) { R(i, 'net', '유럽연합 나라와 노르웨이·아이슬란드·리히텐슈타인은', '유럽연합 나라와 노르웨이·아이슬란드·리히텐슈타인·우크라이나·몰도바는'); R(i, 'net', '규칙이 있어요.', '규칙이 있어요. 데이터 양은 줄어들 수 있고, 영국과 스위스는 빠져요.'); SRC(i, 'net', 0, ['유럽연합 로밍', 'https://digital-strategy.ec.europa.eu/en/policies/roaming']); }
T('eg', 'net', f => { f[0] = '공항과 시내 통신사 가게에서 여권으로 유심을 사요. 이집트는 외국에서 가져온 휴대폰에 세금을 매겨요. 관광객은 이집트 유심을 넣어도 올 때마다 90일까지 안 내요. 한국 유심 로밍이나 다른 나라 유심을 쓰면 상관없어요.'; f[1] = [['이집트 통신 규제 기관 (2026-01)', 'https://www.tra.gov.eg/en/?p=10745'], ['칼리즈타임스 (2026-01)', 'https://www.khaleejtimes.com/world/mena/egypt-cancels-fee-exemption-imported-mobile-phones'], arr(f[1])[0]]; });
/* 팁 */
T('in', 'tip', f => { f[0] = '팁은 마음이에요. 만족하면 10%쯤 줘요. 봉사료는 꼭 내야 하는 돈이 아니라서, 계산서에 저절로 붙어 있으면 빼 달라고 할 수 있어요.'; }); SRC('in', 'tip', 0, ['비즈니스 스탠더드 (2026-11, 델리 고등법원)', 'https://www.business-standard.com/india-news/delhi-hc-says-restaurants-hotels-cannot-impose-mandatory-service-charges-126111901187_1.html']);
/* 콘센트 */
for (const [i, v] of [['ke', '240V'], ['tz', '230V'], ['zm', '230V'], ['zw', '220V'], ['bw', '230V'], ['na', '220V']]) T(i, 'plug', f => { f[0] = v + '예요. ' + f[0]; });
for (const i of ['fr', 'be', 'pl', 'cz', 'ma']) { R(i, 'plug', '한국 플러그를 그대로 써요.', '한국 플러그가 대부분 들어가요.'); E2(i, 'plug', '콘센트 가운데에 쇠 막대가 나와 있어요. 막대가 들어갈 구멍이 없는 굵은 플러그는 안 맞을 수 있으니 작은 어댑터를 챙겨요.'); SRC(i, 'plug', 0, ['위키백과: 플러그 모양 (E형)', 'https://en.wikipedia.org/wiki/AC_power_plugs_and_sockets']); }
/* 기념품·음식 */
R('sg', 'gift', '한 가게에서 100싱가포르달러 넘게 사면 세금 9%를 돌려받을 수 있어요.', '환급을 해 주는 가게에서 100싱가포르달러 이상 사면 세금을 돌려받아요. 같은 가게에서 같은 날 받은 영수증은 3장까지 합칠 수 있어요. 수수료를 빼니 9%를 다 받지는 못해요. 살 때 여권을 보여 줘요.'); SRC('sg', 'gift', 0, ['싱가포르 국세청 관광객 환급', 'https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/consumers/tourist-refund-scheme']);
E2('uk', 'gift', '잉글랜드, 스코틀랜드, 웨일스에서는 여행자 면세 환급이 없어졌어요. 북아일랜드에는 해 주는 가게가 있어요.'); SRC('uk', 'gift', 0, ['영국 정부 면세 쇼핑', 'https://www.gov.uk/guidance/claim-vat-back-on-tax-free-shopping-in-northern-ireland']);
{ const b = BACK.find(x => x[0] === '가져오면 안 되는 음식'); if (!b) throw Error('v73 back'); b[1] += ' 살균 기준에 맞는 유제품은 들어오기도 하지만, 여행자가 가려내기 어려우니 사 오지 않는 편이 안전해요. 말린 과일, 견과, 씨앗도 신고서에 적고 검사를 받아요.'; b[2] = b[2].concat([['한국경제 (검역본부 설명)', 'https://www.hankyung.com/article/202508015566g'], ['인천공항 검역 안내', 'https://airport.kr/ap_ko/916/subview.do']]); }
const F = (id, n, t) => { let k = 0; c(id).food = c(id).food.map(f => f[0] === n ? (k = 1, [f[0], f[1], f[2] + ' ' + t, f[3]]) : f); if (!k) throw Error('v73f ' + n); };
F('ph', '키닐라우', '불에 익힌 음식은 아니에요.'); F('pe', '세비체', '불에 익힌 음식은 아니에요.'); F('us', '포케', '날생선이에요.');
/* 휴일 */
R('vn', 'holiday', '4~10일에 쉬어요.', '관공서는 4~10일에 쉬어요. 가게마다 쉬는 날은 달라요.'); R('tw', 'holiday', '2027년 설 연휴는 2월 4~10일이에요.', '2027년 설 연휴는 관공서 기준으로 2월 4~10일이에요.');
E2('cn', 'holiday', '긴 연휴 앞뒤로는 주말에 일하는 날이 있어요. 2027년은 1월 31일, 2월 14일, 5월 8일, 9월 26일, 10월 9일이에요.');
SRC('id', 'holiday', /adventureinyou/, ['인도네시아 정부 (2027 휴일)', 'https://kemenkopmk.go.id/node/6444']);
R('th', 'holiday', '2월 21일, 5월 20일, 7월 19일 같은 불교 기념일에는 술을 파는 곳이 크게 줄어요.', '불교 기념일 닷새는 가게와 보통 식당에서 술을 못 팔아요. 2027년은 2월 21일, 5월 20일, 7월 19일과 20일, 그리고 10월의 하루예요. 호텔과 국제공항, 허가받은 술집은 팔 수 있어요.');
/* 관광지 */
P('it', '베네치아', '사이 72일이에요.', '사이 정해진 72일이에요. 날짜는 공식 사이트에서 봐요.', ['베네치아 입장료 공식 사이트', 'https://cda.ve.it/en/faq']);
P('it', '폼페이', '미리 예약해요.', '미리 예약해요. 표에 이름이 들어가요. 3월 16일~10월 14일에는 오전과 오후 표가 따로예요.', ['폼페이 공식 표 안내', 'https://pompeiisites.org/en/visiting-info/timetables-and-tickets/']);
P('ph', '다바오 필리핀 독수리 센터', '날마다 오전 8시에 열어요. 닫는 시간은 자료마다 오후 3~5시로 달라 오전에 가는 것이 좋아요.', '여는 시간은 자료마다 달라서 확인하지 못했어요. 가기 전에 공식 사이트에서 보고 오전에 가는 편이 좋아요.', ['필리핀 독수리 재단', 'https://www.philippineeaglefoundation.org/pec']);
P('my', '키나발루산', '하루에 130명만 오를 수 있고, 산장 예약과 공인 안내인이 꼭 있어야 해요.', '하루에 오를 수 있는 사람 수가 정해져 있어 일찍 예약해요. 산장 예약과 공인 안내인이 꼭 있어야 해요. 2027년 1월 8일부터 공원이 파는 등산 상품은 2박 3일로 바뀌어요.', ['사바 공원 공식 안내', 'https://www.sabahparks.org.my/services/mount-kinabalu-climbing'], ['베르나마통신 (2026-12)', 'https://bernama.com/en/news.php?id=2644435']);
P('id', '브로모 화산', '닫을 예정이에요.', '닫아요. 가기 전에 여는지 꼭 확인해요.', ['CNA 인도네시아 (브로모 닫는 날)', 'https://www.cna.id/indonesia/bromo-tutup-desember-2026-januari-2027-53346']);
c('pt').ps = c('pt').ps.concat([['루사통신 (벨렝 탑, 2026-06)', 'https://www.aman-alliance.org/Home/ContentDetail/104313']]);
/* 인사말 */
for (const i of ['hk', 'mo']) { c(i).hello = c(i).hello.map(h => h[0] === '고맙습니다' ? [h[0], '唔該 / 多謝', '음꺼이 / 또제 (도와줬을 때는 음꺼이, 선물을 받으면 또제)'] : h); }
c('il').hello = c('il').hello.map(h => [h[0], /^[?!]/.test(h[1]) ? h[1].slice(1) + h[1][0] : h[1], h[2]]);
c('th').hnote = '태국말은 문장 끝에 남자는 ‘캅’, 여자는 ‘카’를 붙이면 공손해요.';
}

/* v74: GPT 7~8차 검수(공항·국경·크루즈·짐·경비)에서 맞는 것으로 확인한 것 */
const UNI2 = {};
{
const H = (t, f) => { const h = AIRHELP.find(x => x[0].startsWith(t)); if (!h) throw Error('v74 ' + t); f(h); };
H('부모님', h => h[3] = 'i');
H('터미널', h => { h[1] = '1터미널에서 2터미널로 갈 때는 3층 8번 문 앞, 2터미널에서 1터미널로 갈 때는 3층 7번 문 앞에서 무료 셔틀버스를 타요. 새벽 4시 30분부터 밤 11시 20분쯤까지 7~20분마다 와요. 공항철도로도 갈 수 있고 1,050원이에요. 움직이면서 항공사에 전화해 늦는다고 알려요.'; h[2] = [['인천공항 셔틀버스 (1터미널 출발)', 'https://airport.kr/ap_ko/6601/subview.do'], ['인천공항 셔틀버스 (2터미널 출발)', 'https://airport.kr/ap_ko/990/subview.do'], ['인천공항 터미널 이동', 'https://www.airport.kr/ap_ko/997/subview.do']]; h[3] = 'i'; });
H('여권을', h => { h[1] = '항공사 카운터에 먼저 알리고, 공항의 여권 민원센터에서 긴급여권을 물어봐요. 날마다 오전 9시부터 오후 6시까지예요. 1터미널 032-740-2777, 2터미널 032-740-2782예요. 나라에 따라 긴급여권을 받지 않으니 꼭 확인해요.'; h[2] = [['인천공항 관공서 전화', 'https://www.airport.kr/ap_ko/1379/subview.do'], ['인천시청 (긴급여권 여는 시간, 2026-09)', 'https://www.incheon.go.kr/IC030101/3086561']]; h[3] = 'i'; });
AIRHELP.splice(1, 0, ['여권을 두고 왔어요', '항공사 카운터에 먼저 알려요. 김포공항에서 긴급여권을 만들 수 있는지는 확인하지 못했어요. 영사콜센터(02-3210-0404)에 가까운 곳을 물어봐요. 나라에 따라 긴급여권을 받지 않으니 꼭 확인해요.', null, 'g'], ['국내선 건물로 왔어요', '국내선 건물에서 무료 셔틀버스(여객청사행)를 타면 5분쯤이에요. 화물청사로 가는 버스는 오래 걸리니 타기 전에 물어봐요. 지하철역 지하도로 걸으면 15분쯤이에요.', [['아시아나항공 김포공항 안내', 'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=GMPDOM']], 'g']);
STEPS[0][1] = '항공사 카운터나 무인 기계에서 탑승권을 받아요. 온라인 체크인을 했어도 여권과 비자를 보려고 카운터로 부르기도 해요. 항공사 안내를 봐요.';
STEPS[1][1] = '보조배터리와 전자담배는 부치면 안 돼요. 가방에서 꺼내 들고 타요. 보조배터리는 단자를 가리거나 봉지에 따로 담아요.';
{ const b = BACK.find(x => x[0] === '넘으면 신고'); b[1] = b[1].replace('관세의 30%를 줄여 줘요.', '관세의 30%를 줄여 줘요. 줄여 주는 돈은 20만 원까지예요.'); if (!b[1].includes('20만')) throw Error('v74 back'); b[2] = [b[2], ['정책브리핑 (자진신고 20만 원)', 'https://www.korea.kr/policy/civilView.do?newsId=148912566']]; }
/* 국경 */
const B = (id, i, a, b, ...s) => { const o = BORD.find(x => x[0] === id), k = o[i].findIndex(x => x.includes(a)); if (k < 0) throw Error('v74b ' + id + a); o[i][k] = o[i][k].replace(a, b); s.forEach(x => o[7].push(x)); };
B('vnkh', 5, '전자 입국카드(e-Arrival)를 미리 써요. 무료예요.', '전자 입국카드(e-Arrival)는 비행기로 갈 때 꼭 써요. 육로에서도 꼭 써야 하는지는 확인하지 못했어요. 무료이니 미리 써 두면 안전해요.', ['영국 정부 캄보디아 입국', 'https://www.gov.uk/foreign-travel-advice/cambodia/entry-requirements']);
B('sgmy', 5, '싱가포르 우드랜즈 검문소에서 내려', '<b>버스로 갈 때:</b> 싱가포르 우드랜즈 검문소에서 내려');
{ const o = BORD.find(x => x[0] === 'sgmy'); o[5].splice(3, 0, '<b>기차(셔틀 트브라우)로 갈 때:</b> 우드랜즈 기차 검문소에서 두 나라 심사를 모두 받고 타요. 5분이면 JB 센트럴에 닿아요. 표가 일찍 없어지니 미리 사요. 돌아올 때는 JB에서 나가는 심사를, 우드랜즈에서 들어가는 심사를 받아요.'); o[7].push(['트립닷컴 우드랜즈 기차 검문소', 'https://sg.trip.com/guide/train/woodlands-train-checkpoint.html']); }
B('sgmy', 6, '열릴 예정이에요. 정확한 날짜는 아직 안 나왔어요.', '여는 것이 목표예요. 정확한 날짜는 아직 안 나왔고 늦어질 수 있어요.');
B('ukfr', 5, '떠나기 60~90분 전에 역에 가요. 떠나기 30분 전에 문을 닫아요.', '떠나기 75~90분 전에 역에 가요. 보통 표는 떠나기 30분 전에, 프리미어 표는 15분 전에 문을 닫아요. 내 표에 적힌 시간을 먼저 봐요.', ['유로스타 공식 안내', 'https://www.eurostar.com/uk-en/travel-info/your-trip/check-in']);
B('sch', 6, '잠시 국경 검사를 하고 있어요. 나라마다 2027년 3~6월까지예요.', '잠시 국경 검사를 하고 있어요. 나라 전체가 아니라 정해진 국경에서만 하는 곳이 많아요. 나라마다 2027년 3~6월까지이고 늘어날 수 있어요. 육로로 넘을 때는 시간을 넉넉히 잡아요.');
B('zmzw', 5, '한국 사람도 받을 수 있어요.', '한국 사람도 받을 수 있어요. 아무 국경에서나 주지는 않아요. 두 나라 모두 빅토리아 폭포 국경과 카중굴라 국경에서 주고, 공항은 루사카, 리빙스턴, 하라레, 빅토리아폴스예요.');
B('arbr', 6, '현지 사람은 심사를 안 받아서 버스가 그냥 지나가기도 해요.', '버스가 심사소에 서지 않고 지나가기도 해요. 한국 사람은 두 나라 심사를 꼭 다 받아야 해요.');
/* 크루즈 */
const K = (id, f) => { const o = CRU.find(x => x.id === id); if (!o) throw Error('v74k ' + id); f(o); };
K('k5', o => { o.s = '보통은 여권 없이, 셋째 토요일은 여권 필요'; o.bad = '다른 나라에 내리지 않아요. 셋째 토요일은 대한해협까지 가는 면세 코스라 여권이 꼭 필요하다는 안내가 있어요. 여권이 없어도 신분증은 챙기고, 예약할 때 어느 코스인지 물어봐요.'; });
K('k6', o => { o.t = '아도라 매직시티 (2026년 상품 참고)'; o.why = '<b>2027년에 강정에서 떠나는 날은 아직 확인하지 못했어요.</b> 아래는 2026년 이야기예요. ' + o.why; o.bad = o.bad.replace('이 배가 2027년에 강정에서 떠나는 날은 확인하지 못했어요. ', ''); });
{ const i = CRU_TIP.findIndex(x => x.startsWith('여권은 여행이')); if (i < 0) throw Error('v74 cru'); CRU_TIP[i] = '다른 나라에 들르는 배는 여권이 여행이 끝난 뒤에도 여섯 달 넘게 남아 있어야 안전해요. 어린아이도 저마다 여권이 필요해요. 국내만 도는 배는 신분증을 챙기고 배 회사에 물어봐요.'; }
/* 짐 */
const PK = (n, t, w) => { const i = PACK.flatMap(x => x[1]).find(x => x[0] === n); if (!i) throw Error('v74p ' + n); i[1] = t; if (w !== undefined) i[2] = w; };
PK('여권', '여섯 달 이상 남아 있으면 대부분 괜찮아요. 정확한 기준은 나라와 갈아타는 곳마다 달라요');
PK('비자·체류 허가 서류', '짧게 가도 비자, 전자여행허가, 입국신고서가 필요한 나라가 있어요', '');
PK('보조배터리', '부치면 안 돼요. 1인 2개까지 들고 타요. 비행기 안에서는 쓰지 않아요. 단자를 가리거나 봉지에 따로 담아요');
/* 전자담배 금지 나라는 '가져가도 될까요' 표에서 바로 가져와 늘 같게 해요 */
NOPACK.find(x => x[0] === '전자담배')[2] = Object.keys(DONT).filter(k => DONT[k][0] === 'X').join(' ');
{ const t = BAG.find(x => x.id === 'rtw1'), u = BAG.find(x => x.id === 'eu4'); for (const x of [t, u]) x.tips = x.tips.map(y => y.replace('이 코스는 솅겐에', '처음 날수대로면 솅겐에')); }
/* 돈 종류: 앱에 있는 나라의 돈을 모두 따로 적어요. 환율은 직접 넣어요 */
const M = 'UZS 우즈베키스탄 숨|KZT 카자흐스탄 텡게|KGS 키르기스스탄 솜|TJS 타지키스탄 소모니|TMT 투르크메니스탄 마나트|BND 브루나이 달러|MNT 몽골 투그릭|LAK 라오스 킵|KHR 캄보디아 리엘|MMK 미얀마 짯|INR 인도 루피|NPR 네팔 루피|LKR 스리랑카 루피|MVR 몰디브 루피야|BDT 방글라데시 타카|TRY 튀르키예 리라|GEL 조지아 라리|CZK 체코 코루나|HUF 헝가리 포린트|PLN 폴란드 즈워티|DKK 덴마크 크로네|NOK 노르웨이 크로네|SEK 스웨덴 크로나|ISK 아이슬란드 크로나|NZD 뉴질랜드 달러|MXN 멕시코 페소|PEN 페루 솔|BOB 볼리비아 볼리비아노|BRL 브라질 헤알|ARS 아르헨티나 페소|CLP 칠레 페소|AED 아랍에미리트 디르함|QAR 카타르 리얄|JOD 요르단 디나르|ILS 이스라엘 셰켈|EGP 이집트 파운드|MAD 모로코 디르함|KES 케냐 실링|TZS 탄자니아 실링|ZMW 잠비아 콰차|BWP 보츠와나 풀라|NAD 나미비아 달러|ZAR 남아프리카공화국 랜드|ETB 에티오피아 비르'.split('|').map(x => [x.slice(0, 3), x.slice(4)]);
M.forEach(x => { if (!MONS.some(y => y[0] === x[0])) MONS.splice(MONS.length - 1, 0, x); });
{ const w = x => x[1].split(' ').pop(), n = {}; MONS.forEach(x => n[w(x)] = (n[w(x)] || 0) + 1); M.forEach(x => { if (n[w(x)] === 1) UNI2[x[0]] = w(x); }); }
}

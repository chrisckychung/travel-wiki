/* 외교부 여행경보 (2026-12-25 확인) — ALERT[나라] = [단계 글자: 1 유의 2 자제 S 특별여행주의보 3 출국권고 4 여행금지, 외교부 상세번호, 지역 설명, 추가 근거] */
const ALERT = {}, ALV = { 1: '여행유의', 2: '여행자제', S: '특별여행주의보', 3: '출국권고', 4: '여행금지' }, ALD = '2026.12.25';
{
const B = 'https://www.0404.go.kr/bbs/travelAlertAjmt/', AN = ['외교부 특별여행주의보 조정 (2026-12-02)', 'https://www.mofa.go.kr/us-anchorage-ko/brd/m_27254/view.do?seq=1344587'], H2 = ['외교부 2026 하반기 여행경보', 'http://www.civilreporter.co.kr/news/articleView.html?idxno=551486'];
const s = (ids, l) => ids.split(' ').forEach(x => { const [i, n] = x.split(':'); ALERT[i] = [l, +n, '', null]; });
s('tw:372 sg:134 bn:105 uz:168 kz:201 kg:301 de:34 nl:21 hr:218 cz:195 hu:254 no:23 fi:251 ca:204 au:255 nz:25', ''); s('vn:86 hk:377 mo:378 mn:68 tm:366 lk:124 fr:248 uk:159 ch:127 at:163 it:179 es:128 pt:244 gr:11 dk:31 us:69', '1');
s('jp:183', '3'); s('id:181 pl:246', '12'); s('my:56 kh:259 tr:228', '123'); s('ph:252', '1234'); s('th:260', '12S3'); s('cn:189', '1S'); s('la:36', '14'); s('mm:75 il:177', '34'); s('tj:302 in:285', '13'); s('np:22', '12S'); s('bd:82 et:156', '23'); s('mx:58', '23'); s('ae:135 qa:202', '3');
const t = (i, x, src) => { ALERT[i][2] = x; ALERT[i][3] = src || null; };
t('jp', '전체가 아니라 일부 지역에만 나온 경보예요. 일본 여행지 대부분은 해당하지 않아요. 지역은 아래 외교부 페이지에서 봐요.');
t('ph', '여행금지: 민다나오의 잠보앙가, 술루, 바실란, 타위타위 군도. 출국권고: 팔라완 남부, 민다나오 일부. 여행자제: 다바오시 등 대부분 지역. 여행유의: 수빅, 보라카이, 보홀, 세부 막탄섬.');
t('la', '골든트라이앵글 경제특구는 여행금지예요. 태국과 맞닿은 북서쪽 보께오주에 있어요. 높은 월급을 준다는 일자리 제안을 믿지 않아요.', ['외교부 라오스 여행금지 지정', B + 'ATC0000000047992/detail']);
t('kh', '출국권고: 태국 국경 50km 안쪽, 보코산, 포이펫시. 여행자제: 시하누크빌주, 바벳시. 나머지는 여행유의예요.', ['캄보디아 여행경보 (서울신문)', 'https://go.seoul.co.kr/news/prnewsView.php?id=463725']);
t('mm', '여행금지: 샨주 북부·동부, 까야주, 라카인주, 미야와디. 나머지 지역도 모두 출국권고예요.', H2);
t('il', '여행금지: 가자지구, 레바논 국경 4km 안쪽. 나머지 지역도 모두 출국권고예요.');
t('ae', '전 지역이 출국권고예요. 중동 정세가 나빠져 여행을 취소하거나 미루라고 해요. 이 나라에서 비행기를 갈아탈 계획이라면 항공사와 외교부에 먼저 확인해요.');
t('qa', '전 지역이 출국권고예요. 중동 정세가 나빠져 여행을 취소하거나 미루라고 해요. 이 나라에서 비행기를 갈아탈 계획이라면 항공사와 외교부에 먼저 확인해요.');
t('et', '출국권고: 암하라주, 티그라이주, 소말리주, 베니샹굴-구무즈주, 감벨라주, 오로미아주 일부, 수단·에리트레아 국경 등. 여행자제: 아디스아바바시, 디레다와시, 하라르주 등 나머지 지역.');
t('np', '특별여행주의보: 카트만두가 있는 바그마티주. 여행자제: 룸비니주, 코시주, 포카라가 있는 간다키주. 나머지는 여행유의예요. 2026년 8월 큰 홍수가 났어요.', AN);
t('mx', '출국권고: 치아파스주, 시날로아주. 나머지는 멕시코시티와 칸쿤도 모두 여행자제예요.', ['외교부 해외안전여행 (2026-12-02)', 'https://www.0404.go.kr/']);
t('tj', '출국권고: 아프가니스탄 국경 지역(아이완즈, 이쉬카심, 란가르, 카르구시 등). 파미르 여행 길과 겹치니 꼭 확인해요.', ['외교부 타지키스탄 안내', 'https://www.0404.go.kr/bbs/embsyNtc/1336544/detail?ntnCd=302']);
t('tr', '동남부와 시리아 국경 쪽에 높은 경보가 있어요. 이스탄불과 카파도키아 등 나머지는 여행유의예요.', ['외교부 튀르키예 조정 (2026-03-12)', B + 'ATC0000000048366/detail']);
t('pt', '2026년 12월 23일부터 전 지역이 여행유의예요.', ['재외동포신문', 'https://www.dongponews.net/news/articleView.html?idxno=62471']);
t('bd', '남동쪽 치타공 산악 지역이 출국권고로 알려졌고, 나머지는 여행자제예요.', ['외교부 방글라데시 안내', 'https://0404.go.kr/bbs/travelAlertAjmt/ATC0000000047853/detail']);
t('th', '남부 말레이시아 국경 쪽 등 일부 지역에 높은 경보가 있어요. 지역은 아래에서 꼭 확인해요.');
const R = '지역마다 달라요. 어느 지역인지는 아래 외교부 페이지에서 확인해요.'; ['in', 'cn', 'my', 'id', 'pl'].forEach(i => t(i, R));

/* 대사관 (외교부 공관 홈페이지) */
const O = (id, n, w, e, addr, h, q, u, note, x) => { const c = C.find(y => y.id === id); c.off = [{ n, tel: [['대표(근무시간)', w], ...(x || []), ...(e ? [['긴급(24시간)', e]] : [])], addr, h, q }]; c.offS = [n.replace(/ \(.*/, ''), u]; c.note = note; };
const CC = '근무시간이 아닐 때는 아래 영사안전콜센터로 전화해요.';
O('hr', '주크로아티아 대사관 (자그레브)', '+385 1-4821-282', '', 'Ksaverska cesta 111 a-b, 10000 Zagreb', '월~금 08:30~12:00, 12:30~16:30', 'Embassy of the Republic of Korea Zagreb', 'https://hr.mofa.go.kr/hr-ko/brd/m_27217/list.do', CC);
O('lk', '주스리랑카 대사관 (콜롬보)', '+94 11-269-9036', '', 'No 98 Dharmapala Mawatha, Colombo 7', '09:00~12:00, 14:00~16:30', 'Embassy of the Republic of Korea Colombo', 'https://lk.mofa.go.kr/lk-ko/index.do', CC + ' 구급차 번호는 자료마다 달라 숙소에 부탁하는 편이 빨라요.');
O('bd', '주방글라데시 대사관 (다카)', '+880 2-5881-2088', '', '4 Madani Avenue, Baridhara, Dhaka 1212', '09:00~16:00 (금·토 휴무)', 'Embassy of the Republic of Korea Dhaka', 'https://www.mofa.go.kr/bd-ko/brd/m_27018/index.do?textMode=Y', CC);
O('tm', '주투르크메니스탄 대사관 (아시가바트)', '+993 12-94-72-86', '+993 65-857173', '17a Azadi str., 744005 Ashgabat', '월~금 09:00~12:30, 13:30~18:00', 'Embassy of the Republic of Korea Ashgabat', 'https://overseas.mofa.go.kr/tm-ko/index.do?60323=', '경찰·구급·소방은 휴대폰에서 앞에 0을 하나 더 붙여 002, 003, 001로 걸어요.');
O('mm', '주미얀마 대사관 (양곤)', '+95 1-7527142', '+95 94-2115-8030', 'No.97 University Avenue Road, Bahan Township, Yangon', '08:30~17:00', 'Embassy of the Republic of Korea Yangon', 'https://www.mofa.go.kr/mm-ko/index.do', '경찰 번호는 자료마다 달라 넣지 않았어요. 급하면 대사관 긴급 번호로 걸어요.', [['대표가 안 될 때', '+95 97-6747-7354']]);
O('il', '주이스라엘 대사관 (헤르츨리야)', '+972 9-959-6800', '+972 50-528-8345', '6 Hasadnaot St., Herzliya Pituach 4672833', '영사 민원 월~목 09:00~12:00, 13:30~16:00 · 금 09:00~12:00', 'Embassy of the Republic of Korea Herzliya', 'https://overseas.mofa.go.kr/il-ko/index.do', '');
O('et', '주에티오피아 대사관 (아디스아바바)', '+251 11-372-8111', '', 'P.O. Box 2047, Addis Ababa', '', 'Embassy of the Republic of Korea Addis Ababa', 'https://overseas.mofa.go.kr/et-ko/wpge/m_10354/contents.do', CC + ' 경찰 번호는 911과 991로 자료마다 달라요. 숙소에 부탁하거나 콜센터에 물어봐요.');
const g = i => C.find(c => c.id === i); g('et').nums = g('et').nums.filter(n => n[0] !== '경찰');

/* 경보에 맞춰 고친 소개 */
[['ae', '사막과 초고층 건물이 있는 나라예요. 지금은 외교부가 출국을 권고하고 있어 추천 여행지를 넣지 않았어요.'], ['qa', '도하 공항에서 많이 갈아타는 나라예요. 지금은 외교부가 출국을 권고하고 있어 추천 여행지를 넣지 않았어요.']].forEach(([i, x]) => { const c = g(i); c.intro = x; c.place = []; c.facts[2] = '지금은 여행을 권하지 않아요'; c.must[0] = '여행을 미뤄요. 꼭 가야 하면 영사안전콜센터에 먼저 물어봐요'; });
g('np').intro = '히말라야를 보러 가는 나라예요. 지금은 카트만두와 포카라 쪽 여행경보가 높으니, 급하지 않으면 미루는 편이 좋아요.';
g('mx').must[0] = '나라 전체가 여행자제(2단계) 이상이에요. 갈 곳의 경보를 먼저 봐요';
}

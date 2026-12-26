/* 화장실·흥정·기념품 확인 (2026-12-26). [자료로 확인한 글, 자료, 확인하지 않은 덧붙임] */
{
const S = (n, u) => [n, u], G = id => C.find(x => x.id === id).b, all = (ids, f) => ids.split(' ').forEach(f);
/* ---- 화장실 ---- */
const SEA = S('커버모어 동남아 안내', 'https://www.covermore.com.au/blog/traveltips/things-about-south-east-asia'), FL = S('여행 화장실 휴지 안내 (2026-07)', 'https://www.under30experiences.com/blog/travelers-guide-to-flushing-toilet-paper'), FL2 = S('플루어스 휴지 안내', 'https://wearefluus.com/pages/travel-advice-on-flushing'), QS = S('나라별 화장실 요금 정리', 'https://qssupplies.co.uk/world-toilet-rates.html'), CA1 = S('중앙아시아 여행 전 알아 둘 것', 'https://littleadventurertravels.com/destinations/asia/20-things-to-know-before-travelling-central-asia/'), CA2 = S('테이크오프 중앙아시아', 'https://takeoff.to/destinations/central-asia');
const T = (id, t, s, e) => { G(id).toilet = e ? [t, s, e] : [t, s]; };
all('ph la mm my', i => T(i, '쪼그려 앉는 변기가 있는 곳이 있고 휴지가 없는 곳도 많아요. 작은 휴지를 가지고 다녀요.', SEA, i === 'la' ? '옆에 휴지통이 있으면 휴지는 거기에 버려요.' : i === 'my' ? '물 호스가 있는 곳이 많아요.' : ''));
all('th vn id', i => T(i, '휴지를 변기에 넣지 않고 옆 휴지통에 버리는 곳이 많아요. 휴지가 없는 곳도 있으니 작은 휴지를 챙겨요.', [FL, SEA], i === 'th' ? '휴지 대신 물 호스가 있는 곳이 많아요.' : i === 'id' ? '입구에서 작은 돈을 받기도 해요.' : ''));
T('kh', '휴지를 변기에 넣지 않고 옆 휴지통에 버리는 곳이 많아요. 작은 휴지를 챙겨요.', [FL2, SEA]);
all('uz kz kg tj tm', i => T(i, '박물관 같은 곳에도 휴지가 없을 때가 있어요. 휴지를 늘 가지고 다녀요. 시골 숙소는 화장실이 집 밖에 있기도 해요.', [CA1, CA2], { uz: '시장과 휴게소는 돈을 받는 곳이 있으니 잔돈을 챙겨요.', kz: '손소독제도 챙겨요.', kg: '유르트 숙소에서는 손전등이 있으면 편해요.', tj: '손소독제도 챙겨요.', tm: '사막 투어에는 화장실이 거의 없어요. 물티슈를 챙겨요.' }[i]));
T('cn', '쪼그려 앉는 변기와 앉는 변기가 섞여 있어요. 휴지가 없는 곳이 있으니 늘 가지고 다녀요.', [S('베이징시 화장실 안내', 'https://english.beijing.gov.cn/contactus/faqs/list/202006/t20200627_1932963.html'), FL2], '큰 도시 밖에서는 휴지를 옆 통에 버리는 곳이 있어요.');
T('gr', '휴지를 변기에 넣지 않아요. 옆에 있는 휴지통에 버려요. 호텔도 그런 곳이 많으니 안내를 봐요.', [S('월드노마즈 그리스 화장실', 'https://www.worldnomads.com/travel-safety/europe/greece/toilets-in-greece-water-safety'), FL]);
T('tr', '휴지를 옆 휴지통에 버리는 곳이 많아요. 쪼그려 앉는 변기도 있어요.', [FL, S('트래블 채널 화장실 안내', 'https://www.travelchannel.com/interests/travel-tips/articles/a-guide-to-bathrooms-around-the-world')], '돈을 받는 곳이 있으니 잔돈을 챙겨요. 모스크 옆에 화장실이 있어요.');
T('mx', '휴지를 변기에 넣지 않는 곳이 있어요. 옆에 휴지통이 있으면 거기에 버려요.', FL, '돈을 받는 곳이 있으니 동전을 챙겨요.');
T('in', '쪼그려 앉는 변기가 많고 휴지가 없는 곳이 많아요. 휴지는 변기에 넣지 않고 휴지통에 버려요.', [FL, QS], '손 소독제도 챙겨요.');
all('np lk bd mn et', i => T(i, '쪼그려 앉는 변기가 많고 휴지가 없는 곳이 많아요. 휴지를 늘 챙겨요.', QS, { np: '산에서는 재래식이 많아요.', mn: '초원에는 재래식이 많아요. 물티슈와 손전등도 챙겨요.', bd: '손 소독제도 챙겨요.', et: '손 소독제도 챙겨요.' }[i]));
T('de', '공중화장실은 대부분 돈을 받아요. 기차역은 1~2유로쯤이에요. 동전을 챙겨요. 베를린 같은 큰 도시에는 공짜인 곳도 있어요.', S('더 로컬 독일 (2026-01)', 'https://www.thelocal.de/20260122/explained-the-rules-and-etiquette-for-using-germanys-public-toilets'));
T('nl', '공중화장실이 적고 대부분 돈을 받아요. 0.5~1유로쯤이에요. 카페나 식당에 들렀을 때 다녀와요.', S('더치리뷰', 'https://dutchreview.com/culture/society/why-are-there-no-public-toilets-in-the-netherlands/'), '카드로 내는 곳이 많아요.');
T('dk', '코펜하겐의 공중화장실은 공짜예요. 시 누리집에 지도가 있어요.', S('코펜하겐시', 'https://visitorservice.kk.dk/en/explore-copenhagen/public-toilets'));
T('au', '정부가 만든 화장실 지도(National Public Toilet Map)에서 2만 3천 곳 넘게 찾을 수 있어요. 앱도 공짜예요.', S('호주 정부 화장실 지도', 'https://toiletmap.gov.au/about'), '공원과 해변에 공짜 화장실이 많아요.');
T('hk', '지하철역은 화장실이 있는 곳과 없는 곳이 섞여 있어요. 역 안내판이나 지하철 누리집에서 가까운 화장실을 봐요.', S('홍콩 지하철(MTR)', 'https://www.mtr.com.hk/en/customer/services/nearbytoilet.html'), '쇼핑몰 화장실이 깨끗하고 공짜예요.');
all('it cz at hu pt hr no fi pl', i => T(i, '돈을 받는 공중화장실이 있어요. 잔돈을 조금 챙겨요.', QS, { it: '카페에서 커피를 마실 때 다녀오면 편해요.', pt: '카페에서 커피를 마실 때 다녀오면 편해요.', pl: '세모(▼)는 남자, 동그라미(●)는 여자 화장실이에요.', no: '카드로 내는 곳이 많아요.' }[i]));
T('ch', '돈을 받는 공중화장실이 있어요. 큰 역은 2프랑쯤이에요.', QS, '기차 안 화장실은 공짜예요.');
T('us', '돈을 받는 화장실은 거의 없어요.', S('유료 화장실 (위키백과)', 'https://en.wikipedia.org/wiki/Pay_toilet'), '길거리 화장실이 적으니 마트, 카페, 백화점에서 다녀와요.');
/* ---- 흥정 ---- */
const D = (id, t, s, e) => { G(id).deal = e ? [t, s, e] : [t, s]; };
const TB = S('흥정하는 나라·안 하는 나라', 'https://travelbinger.com/the-9-countries-where-bargaining-is-expected-and-5-where-it-can-be-considered-rude'), OY = S('오이스터 아시아 흥정', 'https://www.oyster.com/articles/12-essential-tips-on-how-to-haggle-in-asia/'), SB = S('동남아 배낭여행 흥정 안내', 'https://southeastasiabackpacker.com/the-dos-and-donts-of-haggling-in-south-east-asia/'), PF = S('유럽 흥정 안내', 'https://www.profee.com/articles/bargain-in-europe'), WV = S('위키보이지 흥정', 'https://en.wikivoyage.org/wiki/Bargain'), FX = S('시장 흥정 이야기', 'https://www.foxnews.com/travel/finessing-the-art-of-market-haggling');
D('th', '야시장, 수상시장, 노점에서는 웃으며 깎아도 돼요. 쇼핑몰과 편의점은 정해진 값이에요. 시장에도 “정가” 가게가 있어요.', [TB, OY], '여러 개를 사면 잘 깎아줘요.');
all('vn kh', i => D(i, '시장과 작은 가게에서는 부드럽게 깎아요. 음식과 마트는 정해진 값이에요.', [TB, SB]));
all('ph my la mm', i => D(i, '시장과 기념품 노점에서는 웃으며 깎아도 괜찮아요. 식당, 술집, 마트는 정해진 값이에요.', SB));
D('in', '시장, 노점, 오토릭샤에서는 흥정이 보통이에요. 관광지는 처음에 훨씬 비싸게 부르기도 해요. 탈것은 타기 전에 값을 정해요.', [TB, OY]);
D('cn', '관광객이 많은 시장에서는 처음에 아주 비싸게 부르기도 하니 흥정해요. 보통 가게와 마트는 정해진 값이에요.', TB);
D('tr', '그랜드 바자르 같은 시장에서는 흥정이 자연스러워요. 얼마부터 시작할지는 부른 값의 절반이라는 안내도, 70~80%라는 안내도 있어요. 다른 가게 값을 먼저 봐요.', [TB, S('흥정하는 다섯 나라', 'https://travelbinger.com/before-you-pay-5-countries-where-tourists-are-expected-to-haggle-at-markets')]);
D('mx', '시장과 공예품 시장에서는 조금 깎아도 돼요. 크게 부풀려 부르는 편은 아니에요.', TB);
D('jp', '정해진 값이라 깎지 않아요. 벼룩시장과 골동품 가게는 물어봐도 괜찮아요.', TB);
D('ch', '정해진 값이에요. 깎아 달라고 하면 실례로 여겨요.', TB);
D('fr', '가게는 정해진 값이에요. 벼룩시장과 골동품 가게에서는 “더 싸게 되나요?” 하고 물어봐도 돼요.', [TB, PF]);
D('no', '거의 다 정해진 값이에요. 중고 물건을 파는 곳에서만 조금 물어봐요.', TB);
D('sg', '대부분 정해진 값이에요. 다른 동남아 나라처럼 흥정하지 않아요.', OY, '차이나타운 기념품 가게는 조금 깎아 주기도 해요.');
D('np', '카트만두 기념품 가게에서는 흥정이 보통이에요. 웃으며 부드럽게 해요.', S('카트만두 흥정 안내', 'https://www.thelongestwayhome.com/blog/?p=5738'));
D('nl', '가게와 마트는 정해진 값이에요. 벼룩시장에서는 정중하게 물어봐요.', [S('NL타임스', 'https://nltimes.nl/node/68666'), PF]);
all('it es gr', i => D(i, '가게는 정해진 값이에요. 벼룩시장과 관광지 노점에서는 조금 깎을 수 있어요.' + (i === 'gr' ? '' : ' 공예품 시장은 10~15%쯤이에요.'), i === 'gr' ? [PF, S('릭 스티브스', 'https://www.ricksteves.com/travel-tips/money/how-to-haggle')] : [PF, S('아파 유럽 쇼핑 예절', 'https://www.afar.com/magazine/the-unspoken-rules-you-need-to-know-to-shop-like-a-pro-in-europe')]));
all('uk cz de at hu pt pl hr dk fi', i => D(i, '가게, 마트, 식당은 정해진 값이에요. 벼룩시장과 중고 시장에서는 정중하게 물어봐도 돼요.', PF));
all('uz kz kg tj tm mn lk bd', i => D(i, '시장에서는 깎아도 괜찮아요. 표가 붙은 가게는 정해진 값이에요.', WV, { uz: '기차표와 큰 가게는 깎지 않아요.', kg: '사람이 많은 시장에서는 가방을 앞으로 메요.', tj: '차를 빌릴 때는 기름값까지 들어 있는지 먼저 정해요.', lk: '툭툭은 타기 전에 값을 정하거나 미터기를 켜 달라고 해요.' }[i]));
all('ae qa il', i => D(i, '전통 시장에서는 흥정이 자연스러워요. 쇼핑몰은 정해진 값이에요.', [FX, WV], { ae: '금을 살 때는 그날 금값을 먼저 알아봐요.', qa: '수크 와키프가 대표 시장이에요.', il: '옛 시가지 시장에서 흥정해요.' }[i]));
/* ---- 기념품: 한국에 못 가져오는 것 먼저 ---- */
const HK = S('검역본부 (한국경제)', 'https://www.hankyung.com/article/202508015566g'), YH = S('연합뉴스 팩트체크 (2026-06)', 'https://v.daum.net/v/20260603083201321'), HF = S('홀라플라이 유럽 기념품', 'https://esim.holafly.com/ko/travel-tips/europe-souvenirs/'), MF = S('농림축산식품부', 'https://www.mafra.go.kr/bbs/home/792/574724/artclView.do'), VT = S('정책브리핑 영양제 6병', 'https://www.korea.kr/multi/visualNewsView.do?newsId=148957712'), EN = S('유로뉴스 나라별 기념품', 'https://www.euronews.com/travel/2021/02/16/the-best-selling-souvenirs-by-country-from-boomerangs-to-russian-dolls'), INS = S('인사이트 나라별 기념품', 'https://www.insight.co.kr/news/19534');
const P = (id, t, s, e) => { G(id).gift = e ? [t, s, e] : [t, s]; };
const CH = ' 치즈와 버터, 햄은 한국에 가져올 수 없으니 현지에서 먹어요.', SEED = '말린 과일은 씨를 뺀 것으로 골라요. 씨가 있으면 한국에 못 가져오는 것이 있어요. 생과일은 안 돼요.', NUT = '땅콩은 볶은 것으로 사요. 날것은 한국에 못 가져와요.', VIT = '영양제는 한 사람 6병까지를 내가 쓸 양으로 봐요. 한국에서 막힌 성분이 든 것도 있으니 먼저 확인해요.';
P('fr', '비누, 약국 화장품, 머스터드, 향수가 인기예요.' + CH, [HF, HK], '마카롱과 초콜릿도 많이 사요. 같은 날 한 가게에서 많이 사면 세금을 돌려받을 수 있어요.');
P('es', '올리브오일, 도자기, 부채, 사프란이 인기예요. 하몽과 치즈는 한국에 가져올 수 없어요.', [HF, HK], '초콜릿과 꿀 국화차도 많이 사요.');
P('pt', '코르크 제품, 타일과 도자기, 포트와인, 정어리 통조림이 인기예요.', HF);
P('de', '크리스마스 나무 장식, 머스터드, 신호등 사람 그림 기념품이 인기예요. 소시지와 햄은 한국에 가져올 수 없어요.', [HF, HK], '초콜릿, 젤리, 주방용품도 많이 사요.');
P('gr', '올리브오일, 올리브로 만든 화장품과 나무 주방 도구, 가죽 샌들이 인기예요.' + CH, [HF, HK], '파란 눈 장식도 많이 사요.');
P('uk', '홍차, 비스킷, 머플러, 박물관 기념품이 인기예요.', HF, '여행자 면세 환급은 없어졌어요.');
P('nl', '스트룹와플과 델프트 도자기가 인기예요.' + CH, [HF, HK]);
P('ch', '초콜릿, 허브 제품, 나무 조각, 소 방울이 인기예요.' + CH, [HF, HK], '주머니칼을 샀으면 꼭 부치는 짐에 넣어요.');
P('at', '유리 장식, 초콜릿, 살구로 만든 잼과 술, 도자기가 인기예요.', HF, '모차르트 초콜릿과 웨하스 과자도 많이 사요.');
P('no', '갈색 치즈는 우유로 만들어서 한국에 가져올 수 없어요. 현지에서 먹어요.', [HK, YH], '털스웨터와 초콜릿을 많이 사요. 연어는 사기 전에 한국 검역 규정을 확인해요.');
P('hu', '파프리카 가루가 대표 기념품이에요. 소시지와 살라미는 한국에 가져올 수 없어요.', [S('비즈니스 인사이더 19개국 기념품', 'https://www.businessinsider.in/the-real-best-souvenirs-to-bring-home-from-19-countries-around-the-world/articleshow/46951140.cms'), HK], '토카이 와인과 자수도 많이 사요.');
P('pl', '호박(보석) 장신구가 대표 기념품이에요. 소시지는 한국에 가져올 수 없어요.', [EN, HK], '도자기와 초콜릿도 많이 사요.');
P('ca', '메이플 시럽이 대표 기념품이에요. ' + VIT, [EN, VT, YH]);
P('us', VIT + ' 수면 보조제 멜라토닌은 한국에서 막힐 수 있어요. 육포도 안 돼요.', [VT, YH], '초콜릿과 옷을 많이 사요.');
P('lk', '나무를 깎아 만든 가면이 대표 기념품이에요.', EN, '홍차와 계피도 많이 사요.');
P('uz', '수놓은 천(수자니), 비단, 손으로 그린 도자기, 전통 모자가 인기예요. ' + SEED, [S('아웃룩 우즈베키스탄 기념품', 'https://www.outlookindia.com/traveller/uzbek-souvenir-shopping-guide-treasures-from-tashkent-samarkand-khiva'), HK], '오래된 물건은 가지고 나올 수 없을 수 있어요.');
P('th', '야돔, 비누, 실크 스카프, 코끼리 무늬 바지와 파우치가 인기예요. ' + SEED, [S('트립스토어 태국 선물', 'https://www.tripstore.kr/blog/%ED%83%9C%EA%B5%AD-%EC%84%A0%EB%AC%BC-%EC%B6%94%EC%B2%9C-%EC%87%BC%ED%95%91-%EB%AA%85%EC%86%8C-%EA%B0%80%EC%9D%B4%EB%93%9C'), HK], '코끼리 상아 제품은 사지 않아요.');
P('vn', '커피가 가장 흔한 선물이에요. ' + NUT + ' 망고 같은 생과일도 안 돼요.', [INS, HK, MF], '라탄 가방도 많이 사요. 야생동물로 만든 물건은 사지 않아요.');
P('tw', '밀크티 분말이 인기예요. 육포와 고기가 든 과자는 한국에 못 가져와요.', [INS, HK], '펑리수, 우롱차, 누가 크래커도 많이 사요.');
P('hk', '쿠키가 인기예요. 육포와 고기가 든 과자는 한국에 못 가져와요. ' + SEED, [INS, HK], '차와 소스도 많이 사요.');
P('mo', '육포는 유명하지만 한국에 가져올 수 없어요. 현지에서만 먹어요.', HK, '아몬드 쿠키와 에그롤을 많이 사요.');
P('kz', '말고기 소시지 같은 고기 제품은 한국에 가져올 수 없어요.', HK, '초콜릿, 꿀, 펠트로 만든 물건을 많이 사요.');
P('ph', SEED + ' 포멜로 같은 생과일은 현지에서만 먹어요.', [HK, MF], '말린 망고, 카카오 초콜릿, 자개 공예품을 많이 사요. 다바오는 카카오와 포멜로가 유명해요.');
P('tj', SEED + ' ' + NUT, HK, '손으로 짠 천과 말린 과일이 좋아요.');
P('kg', SEED, HK, '펠트 양탄자와 모자(칼팍), 꿀이 좋아요.');
all('ae qa il', i => P(i, '대추야자는 씨를 뺀 것으로 골라요. 씨가 있는 말린 과일은 한국에 못 가져오는 것이 있어요.', HK, { ae: '낙타 우유 초콜릿과 향신료도 많이 사요.', qa: '향수와 향신료도 많이 사요.', il: '사해 화장품과 올리브나무 조각도 많이 사요.' }[i]));
P('mn', '말린 고기와 치즈 같은 고기·우유 제품은 한국에 가져올 수 없어요. 몽골은 한국 공항에서 짐을 더 꼼꼼히 보는 노선이에요.', [HK, S('농식품부 특별검역 (2026-07)', 'https://www.mafra.go.kr/bbs/home/792/578526/artclView.do?layout=unknown')], '캐시미어, 펠트 신발, 초콜릿을 많이 사요.');
/* ---- 돌아올 때 ---- */
{ const i = BACK.findIndex(x => x[0] === '가져오면 안 되는 것');
  BACK[i] = ['가져오면 안 되는 음식', '생과일, 육포, 소시지, 햄은 값이 싸고 양이 적어도 안 돼요. 치즈, 버터, 우유, 요구르트도 막혀요. 날땅콩 같은 생곡물과 씨가 있는 말린 과일도 조심해요. 신고하지 않고 들여오면 과태료가 최고 1,000만 원이에요. 헷갈리면 공항 검역 창구에 먼저 물어봐요.', [HK, YH, MF]];
  BACK.splice(i + 1, 0, ['약과 영양제', '2026년 11월 12일부터 해외에서 정상으로 처방받거나 산 약을 내가 쓸 것으로 6병까지 가져올 수 있어요. 6병이 넘으면 석 달 먹을 양까지예요. 그 나라에서 정식으로 허가한 약이어야 해요. 수면제나 센 진통제처럼 마약류가 든 약은 규정이 다를 수 있으니 관세청에 먼저 물어봐요. 영양제도 6병까지를 내가 쓸 양으로 봐요. 멜라토닌은 영양제로 파는 것도 막힐 수 있어요. 컵이나 파우치에 든 곤약젤리도 안 돼요.', [S('정책브리핑 약 반입 (2026-11-12)', 'https://www.korea.kr/news/policyNewsView.do?newsId=148975557'), YH, VT]], ['농산물과 수산물', '가져와도 되는 것도 한 가지에 5kg, 모두 합쳐 40kg, 해외에서 산 값 10만 원까지만 면세예요.', S_TAX]); }
}

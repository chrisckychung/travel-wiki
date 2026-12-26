/* 새 나라: 벨기에, 몰디브 (2026-12-26). [자료로 확인한 글, 자료, 확인하지 않은 덧붙임] */
{
const S = (n, u) => [n, u], g = id => C.find(x => x.id === id);
const put = (after, c) => C.splice(C.findIndex(x => x.id === after) + 1, 0, c);
const EMN = S('나라별 긴급전화 (위키백과)', 'https://en.wikipedia.org/wiki/List_of_emergency_telephone_numbers'), PLG = S('나라별 전압과 플러그 (위키백과)', 'https://en.wikipedia.org/wiki/Mains_electricity_by_country'), HOL = S('공개 공휴일 자료 holidays', 'https://github.com/vacanza/holidays'), PO = S('영국 우체국 카드 안내', 'https://www.postoffice.co.uk/travel-money/card/avoid-dynamic-currency-conversion');
/* ---- 벨기에 ---- */
const GB = S('영국 정부 여행 안내', 'https://www.gov.uk/foreign-travel-advice/belgium/safety-and-security'), LB = S('론리플래닛 벨기에', 'https://www.lonelyplanet.com/articles/things-to-know-before-traveling-to-belgium'), EMB = S('주벨기에 대사관', 'https://www.mofa.go.kr/be-ko/wpge/m_7542/contents.do'), MB = S('주벨기에 대사관 의약품 안내 (2026-09)', 'https://www.mofa.go.kr/be-ko/brd/m_21285/view.do?seq=507'), VB = S('브뤼셀 관광청 돈 안내', 'https://www.visit.brussels/en/visitors/plan-your-trip/practical-info/money-currency-and-change'), LH = S('루프트한자 브뤼셀 안내', 'https://www.lufthansa.com/es/en/articles/explore-the-world/know-before-you-go-brussels'), RD = S('리테일디테일 (주류 나이)', 'https://www.retaildetail.eu/?p=26309');
put('nl', { id: 'be', flag: '🇧🇪', ko: '벨기에', en: 'Belgium', r: ['we'], alias: '벨지움', city: '브뤼셀 브뤼헤 겐트 헨트 안트베르펜 앤트워프 Brussels Bruges Brugge Ghent Gent Antwerp', intro: '초콜릿과 와플, 옛 운하 도시의 나라예요. 작아서 기차로 하루씩 다녀오기 좋아요.',
 facts: ['여름 7시간, 겨울 8시간 늦어요', '네덜란드어 · 프랑스어 · 독일어', '4월~6월, 9월이 걷기 좋아요'], must: ['여권을 늘 가지고 다녀요', '브뤼셀 남역과 북역에서 짐을 꼭 붙들어요', '식당 계산서에 봉사료가 이미 들어 있어요'], mustS: null,
 b: { entry: [...g('fr').b.entry],
 money: ['유로(EUR)를 써요. 카드가 되는 곳이 많지만 작은 카페와 가게는 안 받기도 해요. 공중화장실도 동전이 필요해요. 카드 기계나 현금지급기가 원화로 낼지 물으면 꼭 그 나라 돈을 골라요. 원화를 고르면 더 비싸요.', [VB, LB, PO]],
 tip: ['식당 값에 봉사료가 들어 있어 꼭 주지 않아도 돼요. 만족하면 잔돈을 올려 내요.', [VB, S('브뤼셀타임스 팁 안내', 'https://www.brusselstimes.com/1798390/how-much-are-you-expected-to-tip-in-belgium')]],
 plug: ['230V, 둥근 두 구멍이에요. 한국 플러그를 그대로 써요.', PLG],
 net: ['유심이나 이심을 미리 준비해요. 여러 나라를 돌면 유럽에서 함께 쓰는 것으로 골라요. 길 찾기는 구글 지도로 해요.'],
 ban: ['유럽 밖에서 오면 고기와 유제품은 가지고 들어갈 수 없어요. 센 진통제, 수면제, ADHD 약은 영문 처방전이 있어야 하고 석 달 치까지만 돼요.', [g('nl').b.ban[1], MB]],
 holiday: ['2027년 부활절 연휴는 3월 28~29일이에요. 5월 1일, 6일, 17일도 쉬어요. 7월 21일은 국경일이고 8월 15일, 11월 1일과 11일도 쉬는 날이에요.', HOL, '12월에는 브뤼셀과 브뤼헤에 크리스마스 시장이 열려요.'],
 ride: ['브뤼셀 지하철, 트램, 버스는 카드나 휴대폰을 대고 타요. 택시는 정식 허가 택시만 타요. 고속기차 선반에 둔 짐을 문이 닫히기 직전에 들고 내리는 도둑이 있어요. 운전하면 브뤼셀, 겐트, 안트베르펜에서는 차를 미리 등록해야 해요.', [LH, GB], '브뤼셀에서 브뤼헤까지는 기차로 한 시간쯤이에요.'],
 gift: ['초콜릿이 대표 기념품이에요. 치즈와 버터, 햄은 한국에 가져올 수 없으니 현지에서 먹어요.', [S('유로뉴스 나라별 기념품', 'https://www.euronews.com/travel/2021/02/16/the-best-selling-souvenirs-by-country-from-boomerangs-to-russian-dolls'), S('검역본부 (한국경제)', 'https://www.hankyung.com/article/202508015566g')], '와플 과자와 레이스도 많이 사요.'],
 deal: ['가게, 마트, 식당은 정해진 값이에요. 벼룩시장에서는 정중하게 물어봐도 돼요.', S('유럽 흥정 안내', 'https://www.profee.com/articles/bargain-in-europe')],
 manner: ['지역마다 쓰는 말이 달라요. 북쪽은 네덜란드어, 남쪽은 프랑스어를 써요. 어느 말인지 헷갈리면 영어로 인사하는 편이 편해요.', LB],
 law: ['여권을 늘 가지고 다녀야 해요. 얼굴을 가리는 옷은 여행자도 벌금이 137유로까지예요. 대마를 포함한 마약은 감옥까지 갈 수 있어요. 전동 킥보드는 둘이 타거나 인도로 다니면 안 돼요.', GB],
 scam: ['붐비는 곳에 소매치기가 많아요. 브뤼셀 남역(Midi)과 북역(Nord), 파리와 암스테르담을 오가는 기차에서 특히 조심해요. 신호에 멈춘 차의 창문을 깨고 가방을 가져가기도 해요. 먼저 다가와 타라고 하는 택시는 타지 않아요.', GB],
 health: ['구급차는 112예요. 밤과 주말에 의사가 필요하면 1733으로 전화해요. 서북쪽 옛 전쟁터에는 터지지 않은 포탄이 남아 있으니 길 밖으로 나가지 않아요.', [S('벨기에 보건부 1733', 'https://www.health.belgium.be/en/health/need-call-doctor-call-1733'), S('컬처트립', 'https://theculturetrip.com/europe/belgium/articles/11-things-to-know-before-visiting-belgium'), GB]],
 water: ['수돗물을 마셔도 돼요. 식당에서는 물값을 받아요.', LB],
 toilet: ['공중화장실은 대부분 돈을 받아요. 0.5유로쯤이고 카드가 안 되는 곳이 많으니 동전을 챙겨요.', LB],
 drink: ['맥주와 와인은 16세, 독한 술은 18세부터 살 수 있어요.', RD, '맥주가 센 것이 많아요. 도수를 보고 골라요.'] },
 food: [['와플', 'Gaufre / Wafel', '브뤼셀 것은 네모나고 바삭해요. 리에주 것은 둥글고 달아요.', 1], ['홍합과 감자튀김', 'Moules-frites', '큰 냄비에 찐 홍합을 감자튀김과 먹어요.', 1], ['감자튀김', 'Frites / Frieten', '두껍게 썰어 두 번 튀겨요. 소스를 골라요.', 1], ['맥주 소고기 스튜', 'Stoofvlees / Carbonade', '소고기를 맥주에 오래 졸였어요.', 1], ['프랄린', 'Pralines', '속을 채운 한입 초콜릿이에요.', 1]],
 place: [['그랑플라스', 'Grand Place Brussels', '황금빛 옛 건물이 둘러싼 브뤼셀의 광장이에요. 밤에 더 예뻐요.'], ['브뤼헤 옛 시가지', 'Markt Bruges', '운하와 종탑이 있는 옛 도시. 작은 배를 타고 돌아요.'], ['겐트 백작의 성', 'Gravensteen Ghent', '도시 한가운데 있는 돌로 지은 성이에요.'], ['안트베르펜 대성당', 'Cathedral of Our Lady Antwerp', '루벤스의 그림을 볼 수 있어요.']],
 fs: null, ps: null,
 hello: [['안녕하세요', 'Bonjour / Hallo', '봉주르 / 할로'], ['고맙습니다', 'Merci / Dank u', '메르시 / 당크 위'], ['얼마예요?', 'C’est combien ? / Hoeveel kost het?', '세 콩비앙 / 후페일 코스트 헷'], ['실례합니다', 'Pardon', '파르동'], ['도와주세요!', 'Au secours ! / Help!', '오 스쿠르 / 헬프']],
 nums: [['경찰·구급·소방', '112'], ['밤·주말 의사 (급하지만 위험하지 않을 때)', '1733']], numS: [EMN, S('벨기에 보건부 1733', 'https://www.health.belgium.be/en/health/need-call-doctor-call-1733')],
 off: [{ n: '주벨기에 대사관 (브뤼셀)', tel: [['대표(근무시간)', '+32 2-675-5777'], ['긴급(근무시간 외)', '+32 476-45-7506']], addr: 'Chaussée de la Hulpe 173-175, 1170 Brussels', h: '민원실 월~금 09:00~12:00, 14:00~16:00', q: 'Embassy of the Republic of Korea Brussels' }], offS: EMB, form: ['ETIAS', 'https://travel-europe.europa.eu/etias_en'] });
TIP.be = [3, ['안 줘도 돼요', '안 줘도 돼요', '잔돈만 올려서']];
COST.be = { pay: [['식당 물은 돈을 내요. 수돗물을 공짜로 안 주는 곳이 많아요.', LB], ['공중화장실은 0.5유로쯤 내요.', LB], '봉투값을 받는 마트가 있어요. 장바구니를 챙기면 편해요.', '감자튀김 소스도 따로 돈을 내요.'], add: ['숙소에서 도시세를 따로 받는 곳이 많아요. 예약할 때 이미 낸 돈인지 봐요.'], free: [], n: [100, 100], nt: '봉사료와 세금이 들어 있는 값이에요.', ns: VB };
DONT.be = ['S', '가져갈 수 있지만 한 번 쓰고 버리는 전자담배는 팔지 않아요. 실내와 대중교통에서는 피우지 않아요.', S('쿨다운 벨기에 담배 규정', 'https://www.thecooldown.com/outdoors/belgium-smoking-ban-outdoor-terraces/'), [['얼굴을 가리는 옷은 벌금이 137유로까지예요.', GB], ['여권을 늘 가지고 다녀야 해요.', GB], ['대마도 불법이에요. 공항에서 갈아타기만 해도 짐을 검사해요.', GB], ['전동 킥보드를 둘이 타거나 인도로 다니면 안 돼요.', GB], ['놀이공원, 동물원, 놀이터에서는 밖에서도 담배를 피울 수 없어요.', S('트래블투모로', 'https://traveltomorrow.com/belgium-to-ban-smoking-and-vaping-on-terraces-and-in-smoking-rooms-from-2027/')], ['식당 야외석 금연은 2027년 1월에 시작하려다 미뤄졌어요. 새 날짜는 아직 없어요.', S('VRT 뉴스 (2026-10-26)', 'https://www.vrt.be/vrtnws/en/2026/10/26/smoking-ban-on-outdoor-terraces-delayed-council-of-state-raises/')]]];
ALERT.be = ['1', 87, '', null]; SAYL.be = 'fr';
SICK.be = { d: '2026.12.26', go: [['가벼운 약은 약국(Pharmacie, Apotheek)에서 사요. 약국 문에 밤 10시까지 여는 가까운 약국 목록이 붙어 있어요.', S('겐트시', 'https://www.gent.be/en/general-life/healthcare-services')], ['진료는 동네 의원에서 받아요.', S('Expatica 벨기에', 'https://expatica.com/be/healthcare/healthcare-services/doctors-in-belgium-446757')]], book: [['동네 의원은 전화로 예약하고 가요. 의사가 직접 전화를 받기도 해요.', S('Expatica 벨기에', 'https://expatica.com/be/healthcare/healthcare-services/doctors-in-belgium-446757')]], cost: [['보험이 없으면 동네 의원 진료 한 번에 약 25~40유로예요. 정해진 값보다 더 받는 의사도 있으니 먼저 물어봐요.', S('Expatica 벨기에', 'https://expatica.com/be/healthcare/healthcare-services/doctors-in-belgium-446757')]], night: [['밤, 주말, 쉬는 날에는 1733으로 전화해요. 브뤼셀은 02 201 22 22도 돼요. 목숨이 위험하면 112예요.', [S('브뤼셀시', 'https://www.brussels.be/doctors-call-brussels'), S('벨기에 보건부', 'https://www.health.belgium.be/en/health/need-call-doctor-call-1733')]]], med: [['센 진통제, 수면제, ADHD 약은 영문 처방전을 꼭 가져가요. 석 달 치까지 돼요.', MB]], tip: [] };
/* ---- 몰디브 ---- */
const GM = S('영국 정부 여행 안내', 'https://www.gov.uk/foreign-travel-advice/maldives/safety-and-security'), GH = S('영국 정부 건강 안내', 'https://www.gov.uk/foreign-travel-advice/maldives/health'), MO = S('외교부 몰디브 안내', 'https://0404.go.kr/ntnSafetyInfo/309/detail'), SM = S('유로뉴스 몰디브 금연', 'https://www.euronews.com/2025/11/04/maldives-bans-smoking-for-all-young-people-including-tourists-heres-what-travellers-need-t'), RT = S('RTE 몰디브 금연', 'https://www.rte.ie/news/newslens/2025/1101/1541602-maldives-smoking-ban'), IM = S('벨라나 공항 입국 안내', 'https://velana.macl.aero/guide/arrival'), TX = S('트립지 몰디브 비용', 'https://gotripzi.com/destinations/maldives-mv/cost'), EX = S('익스피리언스 트래블 팁 안내', 'https://www.experiencetravelgroup.com/blog/how-much-to-tip-in-the-maldives'), LM = S('론리플래닛 몰디브', 'https://www.lonelyplanet.com/articles/things-to-know-maldives');
put('lk', { id: 'mv', flag: '🇲🇻', ko: '몰디브', en: 'Maldives', r: ['sa'], alias: '몰디브즈 신혼여행', city: '말레 훌후말레 마푸시 아두 Male Hulhumale Maafushi Addu', intro: '작은 섬마다 리조트가 하나씩 있는 바다 나라예요. 리조트 섬과 현지 사람이 사는 섬은 규칙이 달라요.',
 facts: ['한국보다 4시간 늦어요 (리조트마다 시간이 다르기도 해요)', '디베히어 · 리조트는 영어도 잘 통해요', '비가 적은 철은 11월~4월이에요'], must: ['전자담배를 가져가지 않아요', '술과 돼지고기는 가지고 들어갈 수 없어요', '떠나기 96시간 전부터 온라인 입국신고(IMUGA)를 써요'], mustS: null,
 b: { entry: ['도착하면 30일짜리 관광 비자를 무료로 줘요. 온라인 입국신고(IMUGA)를 비행기 타기 96시간 전부터 한 사람씩 써요. 아이도 따로 써요. 무료이니 돈을 받는 사이트는 가짜예요. 숙소 예약, 돌아오는 표, 여행 경비를 보여 달라고 할 수 있어요.', [IM, S('비지트월드 (전자 비자)', 'https://visitworld.today/blog/4924/maldives-switches-to-electronic-tourist-visas-on-arrival-in-2026'), MO]],
 money: ['몰디브 루피야(MVR)를 써요. 리조트는 값이 달러로 적혀 있고 카드로 내요. 현지 섬의 배와 작은 가게에서는 루피야가 편해요.', [LM, S('세스티 몰디브 돈 안내', 'https://www.cestee.com/destination/maldives/currency')], '작은 달러 지폐를 조금 챙기면 편해요.'],
 tip: ['리조트 계산서에는 봉사료 10%가 들어 있어 더 주지 않아도 돼요. 방 청소에는 하루 2~10달러를 두는 사람이 많아요.', [EX, LM]],
 plug: ['230V예요. 영국과 같은 네모난 세 구멍이 많지만 다른 모양도 있어요. 만능 어댑터를 챙겨요.', [S('트리포매틱 몰디브', 'https://tripomatic.com/en/destinations/maldives'), PLG]],
 net: ['공항에서 짐을 찾고 나오면 디라구(Dhiraagu)와 우레두(Ooredoo) 유심 창구가 있어요.', S('월드퍼수트', 'https://theworldpursuit.com/maldives-travel-tips/'), '리조트는 대부분 와이파이가 돼요.'],
 ban: ['술, 돼지고기, 야한 사진과 영상, 다른 종교의 신상은 가지고 들어갈 수 없어요. 전자담배도 안 돼요. 공항에서 짐을 모두 검사해요. 거북 등껍질과 산호는 가지고 나올 수 없어요.', [MO, RT, GM]],
 holiday: ['2027년 라마단은 2월 8일쯤 시작해 3월 8일쯤 끝나요. 7월 26일은 독립기념일이에요. 이슬람 명절은 달을 보고 정해서 하루쯤 바뀔 수 있어요.', [HOL, GM], '라마단에도 리조트는 평소처럼 해요.'],
 ride: ['공항에서 가까운 리조트는 배로, 먼 리조트는 수상비행기로 가요. 수상비행기는 낮에만 떠요. 도착 시간이 늦으면 말레 쪽에서 하룻밤 자야 할 수 있으니 예약하기 전에 물어봐요. 작은 배를 탈 때는 구명조끼가 있는지 봐요.', [S('몰디브 관광청', 'https://visitmaldives.com/en/maldives/travel-information'), S('트립지 몰디브', 'https://gotripzi.com/country/maldives'), GM]],
 gift: ['산호와 거북 등껍질로 만든 물건은 사지 않아요. 가지고 나오면 불법이에요.', GM, '옻칠한 나무 상자와 돗자리 공예품을 많이 사요.'],
 deal: ['리조트는 정해진 값이에요. 말레의 기념품 가게에서는 흥정해도 괜찮아요.'],
 manner: ['리조트 밖에서는 어깨와 허벅지를 가려요. 물놀이할 때도 팔과 다리를 가려요. 왼손으로 악수하지 않아요. 라마단 낮에는 리조트 밖에서 먹거나 마시지 않아요.', [GM, MO], '현지 섬에는 수영복을 입어도 되는 해변(bikini beach)이 따로 있는 곳이 있어요.'],
 law: ['술은 리조트 안에서만 마셔요. 밖으로 가지고 나오거나 현지 섬에서 마시면 붙잡혀 쫓겨날 수 있어요. 2007년 1월 1일 뒤에 태어난 사람은 여행자도 담배를 피울 수 없어요. 윗옷을 벗고 일광욕하는 것은 리조트에서도 금지예요. 마약은 사형까지 있어요.', [GM, SM]],
 scam: ['해변이나 잠기지 않은 방에 귀중품을 두지 않아요. 말레의 기념품 가게와 식당은 값을 먼저 물어봐요. 대사관이 없는 나라라 여권을 잃어버리면 오래 걸려요. 여권은 방 금고에 넣어요.', [GM, MO]],
 health: ['바닷물 흐름이 세서 물에 빠져 숨지는 사고가 있어요. 안전요원이 있거나 허락된 곳에서만 놀고 구명조끼를 입어요. 제대로 된 큰 병원은 말레와 훌후말레에만 있어요. 뎅기열이 있으니 모기약을 써요.', [GM, GH, MO], '햇볕이 매우 강해요. 스쿠버다이빙을 하면 비행기를 타기 전에 하루쯤 쉬어요.'],
 water: ['수돗물은 마시지 말고 병에 든 물을 마셔요.', MO, '리조트에서는 마실 물을 병에 담아 주는 곳이 많아요.'],
 toilet: ['리조트와 공항 화장실이 깨끗해요. 현지 섬에서는 휴지를 챙겨요.'],
 drink: ['술은 리조트 섬에서만 팔아요. 현지 섬과 말레 시내에서는 마실 수 없어요.', [GM, MO]] },
 food: [['마스 후니', 'Mas huni', '참치와 코코넛, 양파를 버무려 얇은 빵에 싸 먹어요. 아침에 먹어요.', 1], ['가루디야', 'Garudhiya', '참치를 맑게 끓인 국이에요. 밥과 라임을 곁들여요.', 1], ['로시', 'Roshi', '얇게 구운 빵이에요. 카레나 마스 후니와 먹어요.', 1], ['헤디카', 'Hedhikaa', '생선을 넣어 튀긴 간식이에요. 차와 함께 먹어요.', 1]],
 place: [['마푸시', 'Maafushi', '리조트보다 값이 싼 숙소가 모인 현지 섬이에요.'], ['하니파루 만', 'Hanifaru Bay', '쥐가오리가 모이는 바다예요. 안내인과 함께 들어가요.'], ['말레 금요일 모스크', 'Malé Friday Mosque', '산호 돌로 지은 오래된 모스크예요. 옷차림을 갖춰요.'], ['훌후말레 해변', 'Hulhumalé Beach', '공항에서 가까워 하룻밤 머물기 좋아요.']],
 fs: null, ps: null,
 hello: [['안녕하세요', 'Assalaamu alaikum', '앗살라무 알라이쿰'], ['고맙습니다', 'Shukuriyyaa', '슈쿠리야'], ['얼마예요?', 'How much is it?', '하우 머치 이즈 잇'], ['실례합니다', 'Excuse me', '익스큐즈 미'], ['도와주세요!', 'Help!', '헬프']],
 nums: [['통합 긴급번호 (경찰·구급·소방·해양)', '911'], ['경찰', '119'], ['구급', '102']], numS: [S('에디션 (911 시작)', 'https://edition.mv/uk/37502'), S('호주 정부 몰디브 안내', 'https://smartraveller.gov.au/Maldives'), GH, S('스탠더드 몰디브 (119)', 'https://standard.mv/maldives-police-restore-119-emergency-line-after-brief-outage/')],
 off: [{ n: '주스리랑카 대사관 (몰디브도 맡아요)', tel: [['대표(근무시간)', '+94 11-269-9036'], ['긴급(24시간)', '+94 77-332-5676']], addr: 'No 98 Dharmapala Mawatha, Colombo 7, Sri Lanka', h: '', q: 'Embassy of the Republic of Korea Colombo' }], offS: MO, form: ['IMUGA 입국신고', 'https://imuga.immigration.gov.mv/'], note: '몰디브에는 우리나라 대사관이 없어요. 여권을 잃어버리면 먼저 리조트 직원에게 말하고 대사관에 전화해요.' });
TIP.mv = [3, ['안 줘도 돼요', '안 줘도 돼요', '방 청소 하루 2~10달러']];
COST.mv = { pay: ['리조트에서는 물과 음료도 비싸요. 식사가 어디까지 들어 있는 상품인지 꼭 봐요.', '공항에서 리조트까지 가는 배나 수상비행기 값은 따로인 곳이 많아요.'], add: [['세금 17%와 봉사료 10%가 더 붙어요. “++”라고 적혀 있으면 따로라는 뜻이에요.', [TX, EX]], ['환경세를 한 사람 하룻밤에 따로 내요. 리조트는 12달러, 작은 숙소는 6달러쯤이에요.', S('티켓닷컴 몰디브 입국 안내', 'https://www.tiket.com/info/country-policy-mv')]], free: [], n: [100, 129], nt: '리조트 식당은 세금과 봉사료가 붙어 128~129쯤이에요. 다 들어 있는 값인지 먼저 물어봐요.', ns: TX };
DONT.mv = ['X', '가지고 들어가는 것도, 피우는 것도 금지예요. 여행자도 벌금 5,000루피야예요.', [RT, SM], [['술을 리조트 밖으로 가지고 나오면 붙잡힐 수 있어요.', GM], ['2007년 1월 1일 뒤에 태어난 사람은 담배를 사거나 피울 수 없어요. 여행자도 같아요.', SM], ['윗옷을 벗고 일광욕하는 것은 리조트에서도 금지예요.', GM], ['다른 종교 활동을 사람들 앞에서 하면 불법이에요.', GM], ['산호와 거북 등껍질을 가지고 나오면 안 돼요.', GM]]];
ALERT.mv = ['1', 309, '', null];
SICK.mv = { d: '2026.12.26', go: [['리조트에는 대부분 의사나 작은 의무실이 있어요. 먼저 직원에게 말해요. 큰 병원은 말레와 훌후말레에만 있고, 몇 시간 걸리는 섬도 많아요.', GH]], book: [], cost: [], night: [['급하면 102로 구급차를 불러요. 통합 번호 911도 돼요.', [GH, S('에디션 (911 시작)', 'https://edition.mv/uk/37502')]]], med: [], tip: [['섬에서 큰 병원까지 옮기는 값이 많이 나올 수 있어요. 옮기는 비용까지 되는 여행자 보험을 들어요.', GH]] };
/* 스리랑카 대사관 24시간 번호도 외교부 자료로 확인 */
{ const l = g('lk'); if (l.off[0].tel.length < 2) l.off[0].tel.push(['긴급(24시간)', '+94 77-332-5676']); l.offS = [l.offS, MO].flatMap(x => Array.isArray(x[0]) ? x : [x]); delete l.note; }
/* 짐 싸기 목록 */
{ NOPACK.find(x => x[0] === '전자담배')[2] += ' mv'; NOPACK.push(['술과 돼지고기', '몰디브는 공항에서 짐을 검사해 못 들어가게 해요', 'mv']); const f = n => PACK.flatMap(x => x[1]).find(x => x[0] === n); f('콘센트 어댑터')[2] += ' mv'; f('모기 기피제')[2] += ' mv'; }
}

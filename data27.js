/* 새 나라: 아일랜드, 슬로베니아, 룩셈부르크, 모로코 (2026-12-26). [자료로 확인한 글, 자료, 확인하지 않은 덧붙임] */
{
const S = (n, u) => [n, u], g = id => C.find(x => x.id === id), put = (after, c) => C.splice(C.findIndex(x => x.id === after) + 1, 0, c);
const GV = p => S('영국 정부 여행 안내', `https://www.gov.uk/foreign-travel-advice/${p}/safety-and-security`), MO = (n, i) => S('외교부 ' + n + ' 안내', `https://0404.go.kr/ntnSafetyInfo/${i}/detail`);
const PLG = S('나라별 전압과 플러그 (위키백과)', 'https://en.wikipedia.org/wiki/Mains_electricity_by_country'), HOL = S('공개 공휴일 자료 holidays', 'https://github.com/vacanza/holidays'), PO = S('영국 우체국 카드 안내', 'https://www.postoffice.co.uk/travel-money/card/avoid-dynamic-currency-conversion'), VP = S('나라별 전자담배 규정 (위키백과)', 'https://en.wikipedia.org/wiki/Regulation_of_electronic_cigarettes'), PF = S('유럽 흥정 안내', 'https://www.profee.com/articles/bargain-in-europe'), HK = S('검역본부 (한국경제)', 'https://www.hankyung.com/article/202508015566g');
const P2 = ['230V, 둥근 두 구멍이에요. 한국 플러그를 그대로 써요.', PLG], DCC = ' 카드 기계가 원화로 낼지 물으면 꼭 그 나라 돈을 골라요. 원화를 고르면 더 비싸요.', ETI = ['ETIAS', 'https://travel-europe.europa.eu/etias_en'], SIM = ['유심이나 이심을 미리 준비해요. 여러 나라를 돌면 유럽에서 함께 쓰는 것으로 골라요. 길 찾기는 구글 지도로 해요.'], DEAL = ['가게, 마트, 식당은 정해진 값이에요. 벼룩시장에서는 정중하게 물어봐도 돼요.', PF], EUR = '유로(EUR)를 써요.';
/* ---- 아일랜드 ---- */
const cg = GV('ireland'), cm = MO('아일랜드', 141), NV = S('노르딕비지터 아일랜드', 'https://www.nordicvisitor.com/ireland/travel-guide/other-useful-info/'), LP = S('론리플래닛 아일랜드', 'https://www.lonelyplanet.com/articles/things-to-know-before-traveling-to-ireland'), OT = S('온더고 투어 아일랜드', 'https://www.onthegotours.com/ie/Ireland/Guides/Travel-Tips-and-Useful-Info'), DT = S('더블린시 공중화장실', 'https://www.dublincity.ie/find/public-toilet'), HSE = S('아일랜드 보건청', 'https://www.hse.ie/services/schemes-allowances/ehic/visitors-to-ireland/');
put('uk', { id: 'ie', flag: '🇮🇪', ko: '아일랜드', en: 'Ireland', r: ['we'], alias: '에이레 남아일랜드', city: '더블린 골웨이 코크 킬라니 Dublin Galway Cork Killarney', intro: '푸른 언덕과 바다 절벽, 음악이 흐르는 펍의 나라예요. 영국과는 다른 나라이고 유로를 써요.',
 facts: ['여름 8시간, 겨울 9시간 늦어요', '영어 · 아일랜드어', '5월~9월이 해가 길어요'], must: ['콘센트가 영국과 같은 세 구멍이에요. 어댑터를 챙겨요', '차가 왼쪽으로 다녀요. 길을 건널 때 오른쪽부터 봐요', '북아일랜드는 영국이라 ETA가 따로 필요해요'], mustS: null,
 b: { entry: ['관광이면 비자 없이 90일까지 머물 수 있어요. 여권은 머무는 날보다 여섯 달 더 남아 있어야 해요. 돌아가는 항공권과 숙소를 보자고 할 수 있어요.', cm, '유럽 솅겐 지역이 아니라서 솅겐 90일과 따로 세요. 북아일랜드(벨파스트)에 갈 거면 영국 ETA를 미리 받아요.'],
 money: [EUR + ' 북아일랜드로 넘어가면 파운드를 써요.' + DCC, [cm, S('컬처트립 아일랜드', 'https://theculturetrip.com/europe/ireland/articles/12-useful-travel-tips-for-ireland'), PO]],
 tip: ['계산서에 봉사료(10%쯤)가 들어 있으면 더 주지 않아요. 없으면 식당은 5~10%, 택시도 5~10%를 줘요.', cm],
 plug: ['230V, 네모난 세 구멍이라 어댑터가 필요해요. 영국과 같은 모양이에요.', [cm, OT]], net: SIM, ban: [...g('nl').b.ban],
 holiday: ['2027년 3월 17일은 성 패트릭의 날이에요. 부활절 월요일은 3월 29일이고, 8월 2일과 10월 25일도 쉬어요.', HOL, '성 패트릭의 날에는 더블린 방값이 아주 비싸요.'],
 ride: ['충전해서 쓰는 리프 카드(Leap Card)를 쓰면 버스와 트램이 더 싸요. 표 없이 타면 벌금이 100유로예요. 차는 왼쪽으로 다니고, 시골길은 좁은데 차가 빨라요. 회전 교차로에서는 오른쪽에서 오는 차가 먼저예요.', cm],
 gift: ['치즈와 버터는 한국에 가져올 수 없어요. 현지에서 먹어요.', HK, '양털 스웨터, 홍차, 초콜릿, 위스키를 많이 사요.'], deal: DEAL,
 manner: ['펍에서 누가 술을 사 주면 다음 잔은 내가 사요. 날씨 이야기로 말을 트는 사람이 많아요.', [LP, cm]],
 law: ['식당, 술집, 사무실 같은 실내에서는 담배를 피울 수 없어요. 대마를 포함한 마약은 조금만 있어도 처벌받고, 공항에서 갈아타기만 해도 짐을 검사해요.', [cm, cg]],
 scam: ['더블린 오코넬 거리, 그래프턴 거리, 템플 바에서 휴대폰을 낚아채 가요. 여럿이 자는 숙소에서도 짐을 잃어버리는 일이 많아요. 늦은 밤에는 혼자 걷지 않아요.', cm],
 health: ['구급차는 999나 112예요. 급하지 않으면 동네 의원(GP)에 먼저 전화해요.', HSE, '바다 절벽은 바람이 세고 울타리가 없는 곳이 많아요. 끝에 서지 않아요.'],
 water: ['차가운 수돗물을 그대로 마셔도 돼요.', NV], toilet: ['더블린은 거리 화장실이 적어요. 도서관, 공원, 쇼핑센터 화장실을 써요.', [DT, S('더저널 (2025)', 'https://www.thejournal.ie/dublin-city-council-four-new-public-toilets-locations-6725352-Jun2025')]],
 drink: ['18세부터예요. 가게에서는 밤 10시까지만 술을 팔아요.', NV] },
 food: [['아이리시 스튜', 'Irish stew', '양고기와 감자를 푹 끓인 음식이에요.', 1], ['소다빵', 'Soda bread', '효모 없이 구운 빵이에요. 버터를 발라 먹어요.', 1], ['콜캐넌', 'Colcannon', '으깬 감자에 양배추나 케일을 섞어요.', 1], ['해물 차우더', 'Seafood chowder', '생선과 조개를 넣은 크림 수프예요.', 1], ['블랙 푸딩', 'Black pudding', '돼지 피로 만든 소시지예요. 순대와 비슷해요.', 2]],
 place: [['모허 절벽', 'Cliffs of Moher', '바다 위로 솟은 긴 절벽이에요. 정해진 길로만 걸어요.'], ['트리니티 대학 도서관', 'Trinity College Dublin Old Library', '아주 오래된 책 켈스의 서를 볼 수 있어요.'], ['글렌달록', 'Glendalough', '호수 옆 옛 수도원 터예요. 더블린에서 하루에 다녀와요.'], ['킬라니 국립공원', 'Killarney National Park', '호수와 산, 옛 성이 있어요.']], fs: null, ps: null,
 hello: [['안녕하세요', 'Hello', '헬로'], ['고맙습니다', 'Thank you', '생큐'], ['얼마예요?', 'How much is it?', '하우 머치 이즈 잇'], ['실례합니다', 'Excuse me', '익스큐즈 미'], ['도와주세요!', 'Help!', '헬프']],
 nums: [['경찰·구급·소방', '999'], ['경찰·구급·소방 (휴대폰)', '112'], ['관광객 피해 도움', '+353 1-661-0562']], numS: cm,
 off: [{ n: '주아일랜드 대사관 (더블린)', tel: [['대표(근무시간)', '+353 1-609-9111']], addr: '72 Merrion Square South, Dublin 2', h: '', q: 'Embassy of the Republic of Korea Dublin' }], offS: cm, form: null, note: '근무시간이 아닐 때는 영사콜센터로 전화해요.' });
delete g('ie').form;
TIP.ie = [1, ['잔돈', '5%', '10%']];
COST.ie = { pay: ['병과 캔은 보증금이 더 붙고, 돌려주면 돈을 받아요.', '봉투값을 받는 가게가 있어요. 장바구니를 챙기면 편해요.'], add: [['봉사료 10%쯤이 계산서에 들어가는 식당이 있어요. 들어 있으면 팁을 더 주지 않아요.', cm]], free: [['수돗물이 깨끗해 병을 챙겨 다니면 물값이 안 들어요.', NV]], n: [100, 110], nt: '세금은 들어 있어요. 봉사료는 식당마다 달라요.', ns: cm };
DONT.ie = ['O', '18세부터 가져갈 수 있어요. 니코틴이 20mg보다 진한 액상은 안 돼요. 한 번 쓰고 버리는 제품은 2026년 7월부터 팔지 못해요.', [VP, S('아일랜드 약물 자료관', 'https://www.drugsandalcohol.ie/47031/')], [['식당, 술집 같은 실내에서 담배를 피우면 안 돼요.', cm], ['표 없이 버스나 트램을 타면 벌금이 100유로예요.', cm], ['대마를 포함한 마약은 조금만 있어도 처벌받아요.', cg], '길에서 술을 마시면 안 되는 도시가 많아요.']];
ALERT.ie = ['', 141, '', null];
SICK.ie = { d: '2026.12.26', go: [['동네 의원(GP)에 먼저 전화해요. 밤과 주말에는 전화 안내로 문을 연 곳을 알려 줘요.', HSE]], book: [], cost: [['의원 진료는 50~90유로쯤이에요.', S('엑스팻포커스 아일랜드', 'https://www.expatfocus.com/ireland/guide/ireland-doctors')], ['병원 응급실은 의원의 소개 편지 없이 가면 100유로라는 안내가 많아요. 유럽 밖에서 온 사람에게 더 받는 병원도 있어요. 코크대학병원은 295유로라고 적혀 있어요(2023년).', S('코크대학병원 진료비', 'https://cuh.hse.ie/patients-visitors/paying-your-bill/fees-charges')]], night: [['목숨이 위험하면 999나 112에 전화해요.', HSE]], med: [], tip: [] };
/* ---- 룩셈부르크 ---- */
const lg = GV('luxembourg'), lm = MO('룩셈부르크', 337), VL = S('룩셈부르크시 무료 교통', 'https://www.vdl.lu/en/node/84265'), MB = S('룩셈부르크 교통 안내', 'https://www.mobiliteit.lu/en/profiles/tourists/'), IP = S('인유어포켓 룩셈부르크', 'https://inyourpocket.com/luxembourg-city/luxembourg-basics'), EX = S('엑스패티카 룩셈부르크', 'https://www.expatica.com/lu/healthcare/healthcare-basics/doctors-in-luxembourg-1149916');
put('be', { id: 'lu', flag: '🇱🇺', ko: '룩셈부르크', en: 'Luxembourg', r: ['we'], alias: '룩셈부루크 룩셈부르그', city: '룩셈부르크시 비안덴 에히터나흐 Vianden Echternach', intro: '골짜기 위에 선 요새 도시와 작은 성들의 나라예요. 버스, 트램, 기차가 모두 공짜예요.',
 facts: ['여름 7시간, 겨울 8시간 늦어요', '룩셈부르크어 · 프랑스어 · 독일어', '5월~9월이 다니기 좋아요'], must: ['버스, 트램, 기차 2등석은 표 없이 그냥 타요', '이웃 나라로 넘어가면 그때부터 표가 필요해요', '여권을 늘 가지고 다녀요'], mustS: [VL, lm],
 b: { entry: [...g('fr').b.entry], money: [EUR + ' 일부 한국 카드가 현금지급기에서 안 될 수 있어요. 안 되면 두 번 넘게 다시 하지 않아요.' + DCC, [lm, PO]],
 tip: ['식당과 카페 값에 봉사료가 들어 있어요. 만족하면 10% 안에서 더 줘요. 짐을 들어 준 사람에게는 1~3유로를 줘요.', lm], plug: P2, net: SIM, ban: [...g('nl').b.ban],
 holiday: ['2027년 6월 23일은 국경일이에요. 부활절 월요일은 3월 29일이고, 5월 1일, 6일, 9일, 17일도 쉬는 날이에요.', HOL, '국경일 전날 밤에 불꽃놀이를 해요. 일요일에는 문을 닫는 가게가 많아요.'],
 ride: ['버스, 트램, 기차 2등석이 온 나라에서 공짜예요. 여행자도 표 없이 타요. 공항에서 트램을 타면 시내와 중앙역까지 한 번에 가요. 기차 1등석과 이웃 나라로 가는 표는 돈을 내요.', [VL, MB]],
 gift: ['치즈와 햄은 한국에 가져올 수 없어요. 현지에서 먹어요.', HK, '초콜릿, 모젤 와인, 도자기를 많이 사요.'], deal: DEAL,
 manner: ['사람이 많은 곳에서 큰 소리를 내지 않아요.', lm, '가게에 들어갈 때 "모이엔" 하고 인사해요.'],
 law: ['경찰이 갑자기 신분증을 보자고 할 수 있어 여권을 가지고 다녀요. 술에 취해 소란을 피우면 하룻밤 갇히고 큰 벌금을 낼 수 있어요. 여행자가 대마를 가지고 있으면 처벌받아요.', [lm, lg]],
 scam: ['중앙역과 버스 안에 소매치기가 있어요. 공항 가까운 호텔 로비에서도 가방을 훔쳐 가요. 사진을 찍을 때 짐을 바닥에 두지 않아요.', [lg, lm]],
 health: ['구급차는 112예요. 약국은 초록 십자 간판을 찾아요.', [lm, IP], '골짜기 길은 계단이 많아요. 위아래를 잇는 공짜 승강기를 타면 편해요.'],
 water: ['수돗물을 그대로 마셔도 돼요.', IP], toilet: ['시내 가운데에는 공짜 화장실이 있어요. 시골에서는 주유소 화장실을 써요.', IP],
 drink: ['16세부터예요. 술에 취해 소란을 피우면 처벌받아요.', lg] },
 food: [['유드 마트 가르데보우넨', 'Judd mat Gaardebounen', '훈제 돼지고기에 누에콩 크림소스를 곁들여요.', 1], ['그롬퍼키셸셔', 'Gromperekichelcher', '바삭하게 부친 감자전이에요. 시장에서 팔아요.', 1], ['보우네슐루프', 'Bouneschlupp', '깍지콩과 감자를 넣은 수프예요.', 1], ['카흐케이스', 'Kachkéis', '녹여서 빵에 발라 먹는 치즈예요.', 2]],
 place: [['보크 포대', 'Casemates du Bock', '바위 속에 판 요새 굴이에요. 겨울에는 쉬는지 먼저 확인해요.'], ['코르니슈 길', 'Chemin de la Corniche', '골짜기와 옛 마을이 내려다보이는 산책길이에요.'], ['비안덴 성', 'Vianden Castle', '숲 언덕 위의 큰 성이에요.'], ['뮐러탈', 'Mullerthal Trail', '바위와 작은 폭포가 있는 숲길이에요.']], fs: null, ps: null,
 hello: [['안녕하세요', 'Moien', '모이엔'], ['고맙습니다', 'Merci', '메르시'], ['얼마예요?', 'C’est combien ?', '세 콩비앵'], ['실례합니다', 'Excusez-moi', '엑스퀴제 무아'], ['도와주세요!', 'Au secours !', '오 스쿠르']],
 nums: [['구급·소방', '112'], ['경찰', '113']], numS: lm,
 off: [{ n: '주룩셈부르크 대사관', tel: [['대표(근무시간)', '+352 2699-7012'], ['긴급(24시간)', '+352 621-523-488']], addr: '5 Rue Pierre d’Aspelt, L-1142 Luxembourg', h: '', q: 'Embassy of the Republic of Korea Luxembourg' }], offS: lm, form: ETI });
TIP.lu = [3, ['안 줘도 돼요', '안 줘도 돼요', '10% 안에서']];
COST.lu = { pay: ['기차 1등석과 이웃 나라로 가는 구간은 표를 사야 해요.', '봉투값을 받는 마트가 있어요. 장바구니를 챙기면 편해요.'], add: [], free: [['버스, 트램, 기차 2등석이 모두 공짜예요.', VL], ['수돗물이 깨끗해 병을 챙겨 다니면 물값이 안 들어요.', IP]], n: [100, 100], nt: '봉사료와 세금이 들어 있는 값이에요.', ns: lm };
DONT.lu = ['O', '18세부터 가져갈 수 있어요. 니코틴이 20mg보다 진한 액상은 안 돼요. 금연 구역에서는 피우지 않아요.', VP, [['여권 없이 다니지 않아요. 경찰이 확인해요.', lm], ['술에 취해 소란을 피우면 처벌받아요.', lg], ['여행자가 대마를 가지고 있으면 처벌받아요.', lg]]];
ALERT.lu = ['', 337, '', null]; SAYL.lu = 'fr';
SICK.lu = { d: '2026.12.26', go: [['동네 의원에 가요. 밤과 주말에는 당번 의원(Maison médicale)이 문을 열어요.', EX]], book: [], cost: [['보험이 없으면 의원 진료가 60유로쯤이에요. 검사와 약값은 따로예요.', EX]], night: [['목숨이 위험하면 112에 전화해요.', S('영국 웨일스 보건청', 'https://111.wales.nhs.uk/travelhealth/Luxembourg')]], med: [], tip: [] };
/* ---- 슬로베니아 ---- */
const vg = GV('slovenia'), vm = MO('슬로베니아', 130), PZ = S('피란 관광청', 'https://www.portoroz.si/en/3012'), LB = S('인유어포켓 류블랴나', 'https://www.inyourpocket.com/ljubljana/ljubljana-basics');
put('hr', { id: 'si', flag: '🇸🇮', ko: '슬로베니아', en: 'Slovenia', r: g('hr') ? [...g('hr').r] : ['ee'], alias: '슬로배니아', city: '류블랴나 블레드 피란 포스토이나 Ljubljana Bled Piran Postojna', intro: '호수 가운데 섬 교회와 알프스, 큰 동굴이 있는 작은 나라예요. 슬로바키아와 다른 나라예요.',
 facts: ['여름 7시간, 겨울 8시간 늦어요', '슬로베니아어 · 영어도 잘 통해요', '5월~9월이 다니기 좋아요'], must: ['여권이나 사본이 없으면 벌금을 낼 수 있어요', '차로 고속도로를 타려면 통행권을 먼저 사요', '횡단보도가 아닌 곳으로 건너면 벌금이 비싸요'], mustS: [vg, vm],
 b: { entry: [...g('fr').b.entry], money: [EUR + DCC, [vm, PO], '카드가 거의 다 되지만 시골에서는 현금이 조금 필요해요.'],
 tip: ['꼭 줄 필요는 없어요. 만족하면 잔돈을 올려 내거나 10%까지 줘요. 카드 기계가 팁을 고르라고 물어보기도 해요.', [PZ, S('류블랴나 안내 (유로독)', 'https://eurodoc.net/node/535'), vm]], plug: P2, net: SIM, ban: [...g('nl').b.ban],
 holiday: ['2027년 6월 25일은 국경일이에요. 부활절 월요일은 3월 29일이고, 5월 1~2일도 쉬어요.', HOL, '쉬는 날과 일요일에는 마트가 거의 문을 닫아요.'],
 ride: ['차로 고속도로를 타려면 전자 통행권(비넷)을 먼저 사요. 없으면 300~800유로를 그 자리에서 내요. 11월 15일부터 3월 15일까지는 차에 겨울 장비가 있어야 해요. 불은 낮에도 켜요. 류블랴나 시내버스는 카드로 타요.', [vm, vg]],
 gift: ['치즈, 소시지, 햄은 한국에 가져올 수 없어요. 현지에서 먹어요.', HK, '소금(피란), 호박씨 기름, 와인, 나무 제품을 많이 사요.'], deal: DEAL,
 manner: ['인도에 그려진 자전거 길에는 서 있지 않아요.', vm, '작은 가게에 들어갈 때 "도베르 단" 하고 인사해요.'],
 law: ['여권이나 사본을 늘 가지고 다녀요. 못 보여 주면 50~200유로 벌금이에요. 정해진 곳이 아닌 데서 텐트를 치면 40~500유로 벌금이에요. 대마를 포함한 마약은 조금만 있어도 처벌받아요.', vg],
 scam: ['기차역, 버스 터미널, 공항에 소매치기가 있어요. 호텔 아침 식사 때 가방을 훔쳐 간 일도 있어요. 자리를 맡으려고 가방을 두지 않아요.', vm],
 health: ['구급차, 소방, 산악 구조가 모두 112예요. 산에 가기 전에 날씨를 보고 정해진 길로만 걸어요. 숲에는 곰이 살아요. 매달 첫 토요일 낮 12시에는 사이렌을 시험으로 울려요.', [vm, vg]],
 water: ['수돗물을 그대로 마셔도 돼요. 마시지 말라는 표시가 있는 곳만 피해요.', PZ], toilet: ['류블랴나 가운데 삼중교, 정육점 다리, 콩그레스 광장에 공짜 화장실이 있어요.', LB],
 drink: ['18세부터예요. 밤 9시가 넘으면 가게에서 술을 팔지 않아요.', LB] },
 food: [['크란스카 클로바사', 'Kranjska klobasa', '겨자를 곁들여 먹는 훈제 소시지예요.', 1], ['크렘나 레지나', 'Kremna rezina', '블레드에서 이름난 네모난 크림 케이크예요.', 1], ['포티차', 'Potica', '호두를 넣어 돌돌 만 명절 빵이에요.', 1], ['이드리야 지크로피', 'Idrijski žlikrofi', '감자를 넣은 작은 만두예요.', 1], ['슈트루클리', 'Štruklji', '치즈나 호두를 넣어 말아 찐 음식이에요.', 1]],
 place: [['블레드 호수', 'Lake Bled', '섬 교회까지 나무배를 타고 가요.'], ['포스토이나 동굴', 'Postojna Cave', '작은 기차를 타고 들어가요. 안이 추워서 겉옷이 필요해요.'], ['류블랴나 성', 'Ljubljana Castle', '옛 시가지가 내려다보여요.'], ['피란', 'Piran Slovenia', '붉은 지붕이 모인 바닷가 옛 마을이에요.']], fs: null, ps: null,
 hello: [['안녕하세요', 'Dober dan', '도베르 단'], ['고맙습니다', 'Hvala', '흐발라'], ['얼마예요?', 'Koliko stane?', '콜리코 스타네'], ['실례합니다', 'Oprostite', '오프로스티테'], ['도와주세요!', 'Na pomoč!', '나 포모치']],
 nums: [['구급·소방·산악 구조', '112'], ['경찰', '113'], ['차가 고장 났을 때', '1987']], numS: vm,
 off: [{ n: '주슬로베니아 대사관 (류블랴나)', tel: [['대표(근무시간)', '+386 1-432-2120']], addr: 'Slovenska cesta 54, 12층, 1000 Ljubljana', h: '', q: 'Embassy of the Republic of Korea Ljubljana' }], offS: vm, form: ETI, note: '근무시간이 아닐 때는 영사콜센터로 전화해요.' });
TIP.si = [2, ['안 줘도 돼요', '안 줘도 돼요', '10%까지']];
COST.si = { pay: [['차로 고속도로를 타려면 통행권(비넷)을 사야 해요.', vm], '봉투값을 받는 마트가 있어요. 장바구니를 챙기면 편해요.'], add: [], free: [['수돗물이 깨끗해 병을 챙겨 다니면 물값이 안 들어요.', PZ], ['류블랴나 가운데 공중화장실은 공짜예요.', LB]], n: [100, 100], nt: '세금이 들어 있는 값이에요.', ns: PZ };
DONT.si = ['O', '18세부터 가져갈 수 있어요. 니코틴이 20mg보다 진한 액상은 안 돼요. 금연 구역에서는 피우지 않아요.', VP, [['신분증 없이 다니면 50~200유로 벌금이에요.', vg], ['횡단보도가 아닌 곳으로 건너면 벌금이 비싸요.', vg], ['통행권 없이 고속도로를 타면 300~800유로예요.', vm], ['정해진 곳이 아닌 데서 텐트를 치면 안 돼요.', vg]]];
ALERT.si = ['1', 130, '', null];
SICK.si = { d: '2026.12.26', go: [['약은 처방전이 있어야 살 수 있는 것이 많아요. 약국은 평일 저녁 7시, 토요일 오후 1시쯤 닫고 일요일에는 쉬어요.', vm]], book: [], cost: [['여행자는 진료비를 먼저 내고 나중에 보험사에 청구해요. 영수증을 꼭 받아요.', vm]], night: [['류블랴나에 24시간 약국(Lekarna pri polikliniki)이 있어요. 전화는 +386 1-230-6100이에요. 목숨이 위험하면 112예요.', vm]], med: [], tip: [] };
/* ---- 모로코 ---- */
const mg = GV('morocco'), mm = MO('모로코', 60), LM = S('론리플래닛 모로코', 'https://www.lonelyplanet.com/articles/things-to-know-before-traveling-to-morocco'), LK = S('론리플래닛 마라케시', 'https://www.lonelyplanet.com/articles/things-to-know-before-traveling-to-marrakesh'), OG = S('온더고 투어 모로코', 'https://www.onthegotours.com/us/Morocco/Guides/Travel-Tips-and-Useful-Info'), TX = S('엑스팻포커스 모로코 택시 (2026-05)', 'https://www.expatfocus.com/morocco/guide/morocco-taxis-and-ride-hailing-services');
put('eg', { id: 'ma', flag: '🇲🇦', ko: '모로코', en: 'Morocco', r: ['me'], alias: '모로꼬', city: '마라케시 페스 카사블랑카 라바트 셰프샤우엔 메르주가 Marrakech Fes Casablanca Rabat Chefchaouen Merzouga', intro: '붉은 도시의 시장과 사하라 사막, 파란 마을의 나라예요. 골목이 복잡하고 말을 거는 사람이 많아요.',
 facts: ['일 년 내내 9시간 늦어요', '아랍어 · 프랑스어', '3월~5월, 9월~11월이 덜 더워요'], must: ['길을 알려 주겠다며 따라오는 사람은 돈을 달라고 해요', '드론은 가지고 들어갈 수 없어요', '택시는 미터기를 켜 달라고 하거나 값을 먼저 정해요'], mustS: [mg, mm, TX],
 b: { entry: ['비자 없이 90일까지 머물 수 있어요. 여권은 여섯 달 넘게 남아야 해요.', mm],
 money: ['디르함(MAD)을 써요. 카드가 안 되는 곳이 있어 도착하면 현금을 마련해요. 1만 달러가 넘는 돈은 들어올 때 신고해요. 환전 영수증을 두었다가 남은 돈은 공항에서 다시 바꿔요.', [mm, LM]],
 tip: ['식당과 카페는 5~10%, 짐을 들어 준 사람에게는 5~10디르함을 줘요. 잔돈을 챙겨 다녀요.', mm], plug: ['220V, 둥근 두 구멍이에요. 한국 플러그를 그대로 써요.', [mm, OG]], net: ['공항에서 여권으로 유심을 사거나 이심을 준비해요. 사막에서는 전화와 인터넷이 안 되는 곳이 많아요.'],
 ban: ['허가받지 않은 드론은 공항에서 빼앗겨요. 음란물을 가지고 있는 것도 불법이에요.', [mm, mg]],
 holiday: ['2027년 라마단은 2월 8일쯤 시작해 3월 9일쯤 끝나요. 이어서 명절로 쉬어요. 이드 알아드하는 5월 17일쯤이에요. 이슬람 명절은 달을 보고 정해서 하루쯤 바뀔 수 있어요. 7월 30일과 11월 18일도 쉬어요.', HOL],
 ride: ['작은 택시(프티 택시)는 한 도시 안에서 세 명까지 타요. 미터기(콩퇴르)를 켜 달라고 해요. 저녁 8시부터 아침 6시까지는 50% 더 받아요. 큰 택시는 도시 사이를 다니고 값을 먼저 정해요. 앱으로 부른 차는 경찰이 내리라고 하는 일도 있어요. 먼 길은 기차나 버스가 좋아요.', [mm, mg, TX]],
 gift: ['대추야자는 씨를 뺀 것으로 골라요. 씨가 있는 말린 과일은 한국에 못 가져오는 것이 있어요.', HK, '아르간 기름, 가죽 신발, 도자기, 양탄자를 많이 사요.'],
 deal: ['시장에서는 흥정이 보통이에요. 웃으며 천천히 해요. 처음에 좋은 물건을 보여 주고 다른 것을 싸 주는 일이 있으니 포장할 때 봐요.', [LK, OG, mg]],
 manner: ['옛 시가지에서는 어깨와 무릎을 가려요. 모스크는 무슬림이 아니면 거의 못 들어가요. 라마단 낮에는 사람들 앞에서 먹거나 마시거나 담배를 피우지 않아요. 사람을 찍기 전에 꼭 물어봐요.', [LK, mm, mg]],
 law: ['왕과 왕실, 이슬람을 헐뜯지 않아요. 서사하라 이야기도 하지 않아요. 다른 종교를 권하면 감옥에 갈 수 있어요. 군사 시설과 정치 시설은 찍지 않아요. 같은 성별끼리의 관계는 불법이에요. 대마도 엄하게 처벌해요.', [mm, mg]],
 scam: ['가짜 안내원이 많아요. 진짜는 공식 배지를 달고 있어요. 마라케시와 페스의 좁은 골목에서 소매치기와 오토바이 날치기를 조심해요. 늦은 밤에는 골목에 가지 않아요. 사막 투어는 믿을 만한 여행사에서 예약해요.', [mg, mm]],
 health: ['사막과 산에서는 비가 오면 갑자기 물이 불어나요. 안내인과 함께 가고 가족에게 미리 알려요. 바다는 물살이 세고 안전요원이 없는 곳이 많아요. 이름 모를 술은 마시지 않아요. 메탄올이 든 술로 숨진 사람이 있어요.', [mm, mg]],
 water: ['병에 든 물을 마셔요. 얼음은 수돗물로 만드는 곳이 많으니 조심해요.', [OG, S('러프가이드 모로코', 'https://www.roughguides.com/destinations/africa/morocco/travel-tips/')]],
 toilet: ['휴지가 없는 곳이 많아 늘 챙겨요. 쪼그려 앉는 곳도 많고, 지키는 사람에게 동전을 줘요.', [LM, S('어드벤처 얼터너티브', 'https://www.adventurealternative.com/morocco/practical-information/'), S('익스플로어나우오어네버', 'https://explorenowornever.com/morocco-tips-morocco-travel-tips/')]],
 drink: ['허가받은 식당과 술집에서만 마셔요. 길에서 마시면 붙잡힐 수 있어요.', mg] },
 food: [['타진', 'Tajine', '뾰족한 뚜껑의 질그릇에 고기와 채소를 익혀요.', 1], ['쿠스쿠스', 'Couscous', '좁쌀 같은 알갱이에 채소와 고기를 얹어요. 금요일에 많이 먹어요.', 1], ['하리라', 'Harira', '토마토와 콩을 끓인 수프예요.', 1], ['파스티야', 'Pastilla', '얇은 반죽에 닭이나 비둘기를 넣고 설탕과 계피를 뿌려요.', 2], ['박하차', 'Atay', '설탕을 많이 넣은 뜨거운 박하차예요.', 1]],
 place: [['제마 엘프나 광장', 'Jemaa el-Fnaa Marrakech', '저녁에 음식 노점과 공연이 열려요. 사진을 찍으면 돈을 달라고 하는 사람이 있어요.'], ['페스 옛 시가지', 'Fes el Bali', '골목이 아주 복잡해요. 공식 안내인과 가면 편해요.'], ['셰프샤우엔', 'Chefchaouen', '집과 골목이 온통 파란 산속 마을이에요.'], ['하산 2세 모스크', 'Hassan II Mosque Casablanca', '무슬림이 아니어도 정해진 시간에 표를 사서 볼 수 있어요.']], fs: null, ps: null,
 hello: [['안녕하세요', 'السلام عليكم', '앗살라무 알라이쿰'], ['고맙습니다', 'شكراً', '슈크란'], ['얼마예요?', 'بشحال؟', '브슈할'], ['괜찮아요 (거절)', 'لا شكراً', '라 슈크란'], ['도와주세요!', 'Au secours !', '오 스쿠르']],
 nums: [['경찰', '19'], ['구급·소방', '15'], ['시골 경찰(헌병)', '177']], numS: mm,
 off: [{ n: '주모로코 대사관 (라바트)', tel: [['대표(근무시간)', '+212 5-3775-1767']], addr: '41 Avenue Mehdi Ben Barka, Souissi, Rabat', h: '', q: 'Embassy of the Republic of Korea Rabat' }], offS: mm, form: null, note: '2026년 9월 20일부터 시간이 바뀌었어요. 예전 안내에는 8시간 차이라고 적힌 곳이 있어요. 근무시간이 아닐 때는 영사콜센터로 전화해요.' });
delete g('ma').form;
TIP.ma = [1, ['잔돈', '5%', '10%']];
COST.ma = { pay: ['화장실을 지키는 사람에게 동전을 줘요.', '병에 든 물은 돈을 내요.', '사진을 찍으면 돈을 달라고 하는 사람이 있어요.'], add: [['밤 택시는 50% 더 받아요.', mm]], free: [], nt: '식당과 카페에서는 5~10%를 따로 줘요.', ns: mm };
DONT.ma = ['O', '전자담배를 따로 정한 규정이 없다는 자료가 있어요. 금연 구역에서는 피우지 않아요.', VP, [['허가받지 않은 드론은 공항에서 빼앗겨요.', mm], ['왕과 왕실을 헐뜯지 않아요.', mm], ['길에서 술을 마시면 붙잡힐 수 있어요.', mg], ['다른 종교를 권하면 감옥에 갈 수 있어요.', mm]]];
ALERT.ma = ['123', 60, '여행자제: 서사하라의 모래 방벽 서쪽. 출국권고: 서사하라의 모래 방벽 동쪽. 나머지 지역은 여행유의예요.', null]; SAYL.ma = 'fr';
SICK.ma = { d: '2026.12.26', go: [['공공 병원은 시설이 모자라요. 큰 도시의 개인 병원으로 가요.', S('영국 정부 모로코 건강', 'https://www.gov.uk/foreign-travel-advice/morocco/health')], ['중요한 약은 처방전이 있어야 사요. 수입 약이 비싸니 늘 먹는 약은 챙겨 가요.', mm]], book: [], cost: [['개인 의원 진료가 150~400디르함쯤이라는 안내가 있어요. 자료마다 값이 달라요.', [S('리우타임스 (2026-09)', 'https://www.riotimesonline.com/healthcare-morocco-expats-2026/'), S('MRE 의료 안내', 'https://www.lesmre.com/en/guides/medical-care-morocco-mre-private-clinics-rates')]]], night: [['주말과 쉬는 날에는 당번 약국만 문을 열어요. 숙소에 물어봐요.', mm]], med: [], tip: [] };
const f = n => PACK.flatMap(x => x[1]).find(x => x[0] === n); f('콘센트 어댑터')[2] += ' ie';
NOPACK.push(['드론', '이집트와 모로코는 허가 없이 가지고 들어갈 수 없어요', 'eg ma']);
}

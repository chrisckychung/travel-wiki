/* 새 나라: 스웨덴, 아이슬란드, 이집트 (2026-12-26). [자료로 확인한 글, 자료, 확인하지 않은 덧붙임] */
{
const S = (n, u) => [n, u], g = id => C.find(x => x.id === id), put = (after, c) => C.splice(C.findIndex(x => x.id === after) + 1, 0, c);
const GV = (p, h) => S(h ? '영국 정부 건강 안내' : '영국 정부 여행 안내', `https://www.gov.uk/foreign-travel-advice/${p}/${h || 'safety-and-security'}`), MO = (n, i) => S('외교부 ' + n + ' 안내', `https://0404.go.kr/ntnSafetyInfo/${i}/detail`);
const PLG = S('나라별 전압과 플러그 (위키백과)', 'https://en.wikipedia.org/wiki/Mains_electricity_by_country'), HOL = S('공개 공휴일 자료 holidays', 'https://github.com/vacanza/holidays'), PO = S('영국 우체국 카드 안내', 'https://www.postoffice.co.uk/travel-money/card/avoid-dynamic-currency-conversion'), VP = S('나라별 전자담배 규정 (위키백과)', 'https://en.wikipedia.org/wiki/Regulation_of_electronic_cigarettes'), PF = S('유럽 흥정 안내', 'https://www.profee.com/articles/bargain-in-europe'), HK = S('검역본부 (한국경제)', 'https://www.hankyung.com/article/202508015566g');
const P2 = ['230V, 둥근 두 구멍이에요. 한국 플러그를 그대로 써요.', PLG], DCC = ' 카드 기계가 원화로 낼지 물으면 꼭 그 나라 돈을 골라요. 원화를 고르면 더 비싸요.', EUB = [...g('nl').b.ban], ETI = ['ETIAS', 'https://travel-europe.europa.eu/etias_en'], SIM = ['유심이나 이심을 미리 준비해요. 여러 나라를 돌면 유럽에서 함께 쓰는 것으로 골라요. 길 찾기는 구글 지도로 해요.'];
/* ---- 스웨덴 ---- */
const sg = GV('sweden'), sm = MO('스웨덴', 126), GO = S('예테보리 관광청', 'https://www.goteborg.com/en/guides/sweden-in-brief'), ST = S('스톡홀름 여행 안내 (2026)', 'https://stockholmtourism.org/stockholm-travel-tips/'), WC = S('스톡홀름 화장실 (2026)', 'https://www.stockholmtourism.org/public-restrooms-stockholm/'), KR = S('스웨덴 정부 방문자 의료 안내', 'https://www.krisinformation.se/en/finding-help-and-services/information-about-swedish-healthcare-for-people-visiting-sweden/'), VS = S('스톡홀름 관광청 의료 안내', 'https://www.visitstockholm.com/live-work/your-life-stockholm/healthcare/');
put('no', { id: 'se', flag: '🇸🇪', ko: '스웨덴', en: 'Sweden', r: ['ne'], alias: '스웨던 서전', city: '스톡홀름 예테보리 말뫼 키루나 아비스코 Stockholm Gothenburg Malmo Kiruna Abisko', intro: '물 위에 놓인 도시와 숲, 북쪽의 오로라가 있는 나라예요. 현금 없이도 다닐 수 있어요.',
 facts: ['여름 7시간, 겨울 8시간 늦어요', '스웨덴어 · 영어도 잘 통해요', '6월~8월, 오로라는 9월~3월이에요'], must: ['현금을 안 받는 곳이 많아요. 카드를 두 장 챙겨요', '술은 정해진 가게에서만 팔고 일요일에는 닫아요', '스톡홀름 감라스탄에서 가방을 조심해요'], mustS: null,
 b: { entry: [...g('fr').b.entry],
 money: ['스웨덴 크로나(SEK)를 써요. 유로가 아니에요. 거의 카드만 쓰고 현금을 안 받는 가게가 많아요. 버스도 현금을 받지 않아요.' + DCC, [ST, sm, PO]],
 tip: ['계산서에 봉사료가 들어 있는 곳이 많아 꼭 주지 않아도 돼요. 만족하면 잔돈을 올려 내거나 5~10%를 줘요.', [sm, ST]], plug: P2, net: SIM, ban: EUB,
 holiday: ['2027년 6월 6일은 국경일이고, 하지 연휴는 6월 25~26일이에요. 부활절 연휴는 3월 26~29일이에요.', HOL, '하지 연휴에는 문을 닫는 가게가 많아요. 12월에는 크리스마스 시장이 열려요.'],
 ride: ['스톡홀름 지하철과 버스는 카드나 휴대폰을 개찰구에 대고 타요. 75분 동안 갈아탈 수 있고, 한 카드로 한 사람만 타요. 택시는 회사마다 값이 달라서 우버나 볼트, 이름난 회사 앱으로 불러요.', [S('스톡홀름 교통공사(SL)', 'https://sl.se/en/fares-and-tickets/contactless-pay-as-you-go/how-to-pay-as-you-go'), S('론리플래닛 스톡홀름 교통', 'https://www.lonelyplanet.com/articles/getting-around-stockholm')]],
 gift: ['치즈와 말린 순록 고기는 한국에 가져올 수 없어요. 현지에서 먹어요.', HK, '나무로 만든 달라 말, 커피, 초콜릿, 유리 제품을 많이 사요.'],
 deal: ['가게, 마트, 식당은 정해진 값이에요. 벼룩시장에서는 정중하게 물어봐도 돼요.', PF],
 manner: ['집에서는 신발을 벗어요. 번호표를 뽑고 순서를 기다려요. 에스컬레이터는 오른쪽에 서고, 지하철에서는 작게 말해요.', S('스웨덴 예절 안내 (2026-09)', 'https://www.stockholmtourism.org/swedish-cultural-etiquette/')],
 law: ['대마를 포함한 마약은 조금만 가지고 있어도 처벌받아요. 공항에서 갈아타기만 해도 짐을 검사해요. 12월부터 3월까지는 차에 겨울 타이어가 있어야 해요.', sg],
 scam: ['감라스탄, 시청 앞, 바사 박물관, 중앙역, 호텔 로비에 소매치기가 있어요. 반갑다며 껴안거나, 옷에 소스를 묻히고 닦아 주거나, 지도를 펴서 물건을 덮고 훔쳐 가요.', sm],
 health: ['구급차는 112예요. 여름 풀숲에는 진드기가 있으니 긴 바지를 입어요. 북쪽 끝은 구급차와 구조대가 많지 않아요.', [KR, sm, sg], '겨울에는 해가 아주 짧고 길이 얼어요.'],
 water: ['수돗물을 그대로 마셔도 돼요.', GO],
 toilet: ['스톡홀름 거리 화장실은 10크로나이고 카드나 휴대폰으로만 내요. 2026년에 새것으로 바꾸는 중이라 없는 곳도 있어요. 도서관과 박물관은 공짜인 곳이 많아요.', WC],
 drink: ['센 술은 정해진 가게(Systembolaget)에서 20세부터 살 수 있어요. 토요일에는 일찍 닫고 일요일에는 쉬어요. 신분증을 챙겨요.', GO] },
 food: [['미트볼', 'Köttbullar', '크림소스와 새콤한 링곤베리 잼을 곁들여요.', 1], ['시나몬 롤', 'Kanelbulle', '커피와 함께 먹는 계피 빵이에요. 이 시간을 피카라고 해요.', 1], ['절인 청어', 'Inlagd sill', '여러 양념에 절인 청어예요. 명절에 많이 먹어요.', 2], ['새우 토스트', 'Toast Skagen', '새우를 듬뿍 얹은 빵이에요.', 1], ['수르스트뢰밍', 'Surströmming', '냄새가 아주 강한 발효 청어예요. 밖에서 열어요.', 3]],
 place: [['감라스탄', 'Gamla Stan Stockholm', '좁은 골목과 왕궁이 있는 옛 시가지예요.'], ['바사 박물관', 'Vasa Museum', '300년 넘게 바다에 잠겼던 큰 배를 볼 수 있어요.'], ['스톡홀름 시청', 'Stockholm City Hall', '노벨상 축하 만찬이 열리는 곳이에요. 안내인과 함께 봐요.'], ['아비스코 국립공원', 'Abisko National Park', '겨울에 오로라를 보러 가는 북쪽 마을이에요.']], fs: null, ps: null,
 hello: [['안녕하세요', 'Hej', '헤이'], ['고맙습니다', 'Tack', '탁'], ['얼마예요?', 'Vad kostar det?', '바드 코스타르 데'], ['실례합니다', 'Ursäkta', '우르셱타'], ['도와주세요!', 'Hjälp!', '옐프']],
 nums: [['경찰·구급·소방', '112'], ['경찰 (급하지 않을 때)', '11414'], ['간호사 상담 (24시간)', '1177']], numS: [sm, KR],
 off: [{ n: '주스웨덴 대사관 (스톡홀름)', tel: [['대표(근무시간)', '+46 8-5458-9400'], ['긴급(24시간)', '+46 73-564-1648']], addr: 'Laboratoriegatan 10, Stockholm', h: '', q: 'Embassy of the Republic of Korea Stockholm' }], offS: sm, form: ETI });
TIP.se = [3, ['안 줘도 돼요', '안 줘도 돼요', '5~10%']];
COST.se = { pay: [['공중화장실은 10크로나쯤 내요. 카드로만 내는 곳이 많아요.', WC], '병과 캔은 보증금이 더 붙고, 돌려주면 돈을 받아요.', '봉투값을 받는 마트가 있어요. 장바구니를 챙기면 편해요.'], add: [], free: [['수돗물이 깨끗해 병을 챙겨 다니면 물값이 안 들어요.', GO]], n: [100, 100], nt: '봉사료와 세금이 들어 있는 값이에요.', ns: sm };
DONT.se = ['O', '18세부터 가져갈 수 있어요. 니코틴이 20mg보다 진한 액상은 안 돼요. 금연 구역에서는 피우지 않아요.', VP, [['대마를 포함한 마약은 조금만 있어도 처벌받아요.', sg], ['12월부터 3월까지 겨울 타이어 없이 운전하면 안 돼요.', sg], '공원마다 술을 마실 수 없는 시간이 있어요.']];
ALERT.se = ['', 126, '', null];
SICK.se = { d: '2026.12.26', go: [['가벼운 약은 약국(Apotek)에서 사요. 진료는 동네 보건소(vårdcentral)에서 받아요.', KR]], book: [['먼저 1177에 전화해 간호사에게 물어봐요. 24시간이고 영어도 돼요. 외국 번호로는 +46 771-11-77-00이에요.', [KR, S('스톡홀름 1177', 'https://www.1177.se/Stockholm/sa-fungerar-varden/varden-i-stockholms-lan/healthcare-in-stockholm/')]]], cost: [['한국 사람은 진료비를 모두 내요. 스웨덴 사람이 내는 약 260~275크로나보다 훨씬 비싸서, 보통 진료의 실제 값이 약 3,000크로나라는 안내가 있어요.', [VS, S('웁살라대학교', 'https://www.uu.se/en/about-uu/join-us/plan-your-stay/medical-care')]]], night: [['스톡홀름 중앙역 가까이에 밤에도 여는 약국이 있어요. 전화는 +46 8-454-8130이에요.', sm]], med: [], tip: [] };
/* ---- 아이슬란드 ---- */
const ig = GV('iceland'), im = MO('아이슬란드', 139), NV = S('노르딕비지터', 'https://www.nordicvisitor.com/iceland/travel-guide/other-useful-information/'), RG = S('러프가이드 아이슬란드', 'https://www.roughguides.com/iceland/travel-tips/'), LR = S('론리플래닛 레이캬비크', 'https://www.lonelyplanet.com/articles/things-to-know-before-traveling-to-reykjavik'), GC = S('골든서클 투어', 'https://www.goldencircledaytours.is/blog/iceland-travel-tips'), BL = S('블루카 렌털 화장실 (2026-08)', 'https://www.bluecarrental.is/blog/bathroom-breaks-in-iceland-when-nature-calls-on-the-road/'), HH = S('수도권 보건소 값', 'https://island.is/en/o/hh/price-list/without-icelandic-health-insurance'), JM = S('일본 외무성 아이슬란드 의료', 'https://www.mofa.go.jp/mofaj/toko/medi/europe/iceland.html');
put('se', { id: 'is', flag: '🇮🇸', ko: '아이슬란드', en: 'Iceland', r: ['ne'], alias: '아이스랜드', city: '레이캬비크 비크 아쿠레이리 케플라비크 Reykjavik Vik Akureyri Keflavik', intro: '빙하와 화산, 폭포와 오로라의 나라예요. 차로 다니는 사람이 많고 날씨가 하루에도 여러 번 바뀌어요.',
 facts: ['한국보다 9시간 늦어요', '아이슬란드어 · 영어도 잘 통해요', '여름은 6월~8월, 오로라는 9월~3월이에요'], must: ['운전하기 전에 road.is에서 길을 확인해요', '검은 모래 해변에서 바다를 등지지 않아요', '길이 아닌 곳으로 차를 몰지 않아요'], mustS: null,
 b: { entry: [...g('fr').b.entry],
 money: ['아이슬란드 크로나(ISK)를 써요. 유로가 아니에요. 거의 모든 곳에서 카드로 내요.' + DCC, [im, GC, PO]],
 tip: ['값에 봉사료와 세금이 들어 있어 주지 않아도 돼요.', [NV, S('레이캬네스 관광 안내', 'https://visitreykjanes.is/en/blogg/the-tipping-culture-in-iceland-are-you-expected-to-tip-in-iceland')]], plug: P2, net: SIM,
 ban: ['유럽 밖에서 오면 고기와 유제품은 가지고 들어갈 수 없는 것이 많아요. 떠나기 전에 세관 안내를 봐요.'],
 holiday: ['2027년 6월 17일은 국경일이에요. 부활절 연휴는 3월 25~29일이고, 8월 2일도 쉬어요.', HOL, '8월 첫 주말에는 현지 사람도 많이 여행해서 방이 일찍 없어져요.'],
 ride: ['차는 낮에도 불을 켜고 운전해요. 자갈길이 많고 한 대씩만 지나는 다리가 있어요. 산속 길은 여름에 잠깐만 열리고 사륜차만 갈 수 있는 곳이 있어요. 빌린 차는 받을 때 흠집을 영상으로 찍고, 모래바람까지 되는 보험인지 봐요.', [ig, im]],
 gift: ['치즈와 스키르(요구르트), 말린 양고기는 한국에 가져올 수 없어요. 현지에서 먹어요.', HK, '양털 스웨터, 소금, 초콜릿을 많이 사요.'],
 deal: ['가게, 마트, 식당은 정해진 값이에요. 벼룩시장에서는 정중하게 물어봐도 돼요.', PF],
 manner: ['수영장과 온천에 들어가기 전에 옷을 다 벗고 비누로 꼭 씻어요. 물에 소독약을 적게 넣기 때문이에요. 수영복은 씻은 다음에 입어요. 탈의실에서는 휴대폰을 넣어 둬요.', [S('레이캬비크 수영장 규칙', 'https://reykjavik.is/en/swimming-pools/rules-on-safety-and-conduct'), S('블루라군 이용 예절', 'https://www.bluelagoon.com/stories/shower-and-changing-room-etiquette-in-iceland'), S('가이드 투 아이슬란드', 'https://guidetoiceland.is/history-culture/getting-naked-in-iceland')]],
 law: ['신분증이나 여권 사진 면 사본을 가지고 다니면 좋아요. 길 밖으로 차를 모는 것은 엄하게 막아요. 술을 마시고 전동 킥보드를 타도 음주운전과 똑같이 처벌받아요. 대마도 불법이에요.', ig],
 scam: ['범죄는 적지만 레이캬비크 술집 거리에서 도난을 조심해요. 차를 빌린 뒤 흠집을 두고 다투는 일이 잦으니 받을 때와 돌려줄 때 모두 사진을 찍어요.', [ig, im]],
 health: ['레이니스피아라 검은 모래 해변은 갑자기 큰 파도가 와서 사람을 끌고 가요. 바다에서 멀리 떨어져요. 온천 땅은 얇고 뜨거우니 표시된 길로만 걸어요. 화산이 터진 곳은 안내를 따르고 굳은 용암 위를 걷지 않아요.', [RG, GC, ig], '여름에도 비옷과 따뜻한 옷이 필요해요.'],
 water: ['차가운 수돗물을 그대로 마셔도 돼요. 뜨거운 물에서 달걀 냄새가 나는 것은 온천물이라 그래요.', NV],
 toilet: ['관광지 화장실은 100~300크로나를 내는 곳이 있어요. 주유소는 손님이면 공짜인 곳이 많아요. 마을 사이가 멀어 보일 때마다 들러요.', BL],
 drink: ['20세부터이고 신분증을 봐요. 술은 정해진 가게(Vínbúðin)에서만 팔고 일요일과 공휴일에는 거의 닫아요.', S('골든서클 투어 술 안내', 'https://www.goldencircledaytours.is/blog/buying-alcohol-in-iceland')] },
 food: [['양고기 수프', 'Kjötsúpa', '양고기와 뿌리채소를 푹 끓인 국이에요.', 1], ['핫도그', 'Pylsa', '양고기가 든 소시지에 바삭한 양파를 얹어요.', 1], ['스키르', 'Skyr', '진한 요구르트 같은 유제품이에요.', 1], ['말린 생선', 'Harðfiskur', '꾸덕하게 말린 생선에 버터를 발라 먹어요.', 2], ['하우카르틀', 'Hákarl', '삭힌 상어 고기예요. 냄새가 아주 강해요.', 3]],
 place: [['싱벨리어 국립공원', 'Thingvellir National Park', '땅이 갈라진 골짜기를 걸어요.'], ['굴포스 폭포', 'Gullfoss', '두 단으로 떨어지는 큰 폭포예요.'], ['요쿨살론', 'Jökulsárlón', '빙하 조각이 떠 있는 호수예요.'], ['할그림스키르캬', 'Hallgrímskirkja', '레이캬비크가 내려다보이는 교회예요.']], fs: null, ps: null,
 hello: [['안녕하세요', 'Halló', '할로'], ['고맙습니다', 'Takk', '타크'], ['얼마예요?', 'Hvað kostar þetta?', '크바드 코스타르 세타'], ['실례합니다', 'Afsakið', '압사키드'], ['도와주세요!', 'Hjálp!', '햘프']],
 nums: [['경찰·구급·소방·구조', '112'], ['의료 상담', '1700']], numS: [im, JM],
 off: [{ n: '주노르웨이 대사관 (아이슬란드도 맡아요)', tel: [['대표(근무시간)', '+47 2254-7090'], ['긴급(24시간)', '+47 9026-3544']], addr: 'Holbergs gate 1, 0166 Oslo, Norway', h: '', q: 'Embassy of the Republic of Korea Oslo' }], offS: [im, S('노르웨이 정부 공관 목록 (2026-12)', 'https://www.regjeringen.no/contentassets/5ec3f5f82d11443a980e4beb7ed139bf/resident-missions-accredited-to-norway-14-december-2026.pdf')], form: ETI, note: '아이슬란드에는 우리나라 대사관이 없어요. 여권을 잃어버리면 현지 경찰에 신고하고 노르웨이에 있는 대사관에 전화해요.' });
TIP.is = [0]; COST.is = { pay: [['관광지 화장실은 100~300크로나를 내는 곳이 있어요.', BL], '폭포와 온천은 주차비를 따로 내는 곳이 많아요.', '봉투값을 받는 마트가 있어요. 장바구니를 챙기면 편해요.'], add: [], free: [['수돗물이 깨끗해 병을 챙겨 다니면 물값이 안 들어요.', NV]], n: [100, 100], nt: '봉사료와 세금이 들어 있는 값이에요.', ns: NV };
DONT.is = ['O', '18세부터 가져갈 수 있어요. 니코틴이 20mg보다 진한 액상은 안 돼요. 식당, 술집, 버스, 공공건물에서 피우면 벌금이에요.', [VP, ig], [['길이 아닌 곳으로 차를 몰면 안 돼요.', ig], ['술을 마시고 전동 킥보드를 타면 음주운전이에요.', ig], ['화산이 터진 곳의 굳은 용암 위를 걷지 않아요.', ig], '이끼를 밟거나 뜯지 않아요. 다시 자라는 데 아주 오래 걸려요.']];
ALERT.is = ['1', 139, '', null];
SICK.is = { d: '2026.12.26', go: [['아프면 먼저 1700에 전화해요. 어디로 갈지 알려 주고 예약도 도와줘요.', JM]], book: [['여행자는 보건소를 바로 못 쓰는 경우가 있어 1700에 먼저 물어봐요. 레이캬비크의 라이크나바크틴(Læknavaktin) 의원은 예약 없이 가요.', JM]], cost: [['보험이 없는 사람의 수도권 보건소 진료비는 오전 8시~오후 4시 13,951크로나, 그 뒤에는 20,648크로나예요. 지역마다 달라요.', HH]], night: [['밤과 주말에는 1700에 전화해요. 목숨이 위험하면 112예요.', [JM, im]]], med: [], tip: [] };
/* ---- 이집트 ---- */
const eg = GV('egypt'), em = MO('이집트', 178), LE = S('론리플래닛 이집트', 'https://www.lonelyplanet.com/articles/things-to-know-before-traveling-to-egypt'), AZ = S('알리안츠케어 이집트', 'https://www.allianzcare.com/en/support/health-and-wellness/national-healthcare-systems/healthcare-in-egypt.html'), VW = S('비지트월드 이집트 의료', 'https://stage678hd8l1r7nzl.visitworld.today/blog/807/medicine-in-egypt-conditions-of-treatment-in-the-country-health-insurance');
put('qa', { id: 'eg', flag: '🇪🇬', ko: '이집트', en: 'Egypt', r: ['me'], alias: '에집트 애굽', city: '카이로 기자 룩소르 아스완 후르가다 다합 샤름엘셰이크 Cairo Giza Luxor Aswan Hurghada Dahab Sharm El Sheikh', intro: '피라미드와 나일강, 홍해의 나라예요. 지역마다 여행경보가 다르니 갈 곳을 먼저 확인해요.',
 facts: ['여름 6시간, 겨울 7시간 늦어요', '아랍어', '10월~4월이 덜 더워요'], must: ['드론, 쌍안경, 무전기, AI 안경은 가지고 들어갈 수 없어요', '차는 우버나 인드라이브 앱으로 불러요', '여권을 늘 가지고 다녀요. 검문이 잦아요'], mustS: null,
 b: { entry: ['비자가 필요해요. 공항에 도착해서 30일짜리 관광 비자를 받을 수 있어요. 2026년 8월부터 36달러예요. 공항 기계에서는 신용카드로, 은행 창구에서는 현금으로 사요. 여권은 여섯 달 넘게 남아야 해요. 샤름엘셰이크로 바로 들어가면 시나이 지역만 14일 무료인데, 카이로로 가려면 비자를 따로 사야 해요.', em],
 money: ['이집트 파운드(EGP)를 써요. 나라 밖으로는 5,000파운드까지만 가지고 나갈 수 있어요. 1만 달러가 넘는 돈은 들어올 때 신고해요.', em, '큰 호텔과 식당은 카드가 되고, 시장과 팁에는 작은 지폐가 필요해요.'],
 tip: ['팁(박시시)을 바라는 일이 많아요. 식당이나 주차장에서 20~50파운드쯤 줘요. 계산서에 봉사료 12%가 들어 있어도 따로 기대하기도 해요. 작은 지폐를 챙겨요.', [em, LE]],
 plug: ['220V, 둥근 두 구멍이에요. 한국 플러그를 그대로 써요.', S('파이어버드 투어', 'https://www.firebirdtours.com/travel-tips/egypt')], net: ['공항에서 여권으로 유심을 사거나 이심을 준비해요.'],
 ban: ['드론, 무전기, 고성능 쌍안경과 카메라, AI 안경은 가지고 들어갈 수 없어요. 드론은 감옥까지 갈 수 있어요.', [em, eg], '오래된 유물은 사거나 가지고 나오지 않아요.'],
 holiday: ['2027년 라마단은 2월 8일쯤 시작해 3월 8일쯤 끝나요. 이어서 며칠 쉬어요. 이드 알아드하는 5월 16일쯤이에요. 이슬람 명절은 달을 보고 정해서 하루쯤 바뀔 수 있어요. 금요일과 토요일이 쉬는 날이에요.', [HOL, em]],
 ride: ['택시는 미터기를 안 켜고 비싸게 부르는 일이 많아 우버나 인드라이브 앱이 나아요. 택시를 타면 값을 먼저 정하고 내린 뒤에 내요. 기차는 사고가 잦아 외교부가 타지 않는 편이 좋다고 안내해요. 밤에 먼 길을 택시로 가지 않아요.', em],
 gift: ['대추야자는 씨를 뺀 것으로 골라요. 씨가 있는 말린 과일은 한국에 못 가져오는 것이 있어요.', HK, '파피루스 그림, 면 제품, 향신료를 많이 사요. 싼 파피루스는 바나나 잎으로 만든 것이 많아요.'],
 deal: ['시장에서는 흥정이 보통이에요. 웃으며 값을 물어봐요.', S('인카운터스 트래블', 'https://www.encounterstravel.com/blog/top-tips-egypt-tour')],
 manner: ['노출이 심한 옷은 피해요. 여성에게 먼저 악수를 청하지 않아요. 라마단 낮에는 사람들 앞에서 먹거나 마시거나 담배를 피우지 않아요. 밖에서 껴안거나 입 맞추지 않아요.', [em, eg]],
 law: ['여권과 비자를 가지고 다녀요. 아이들은 찍으면 안 되고, 현지 사람은 글로 허락을 받아야 찍을 수 있어요. 군사 시설과 수에즈 운하는 찍지 않아요. 술은 허가받은 곳에서만 마셔요. 정부를 헐뜯는 글을 올리거나 다른 종교를 권하면 붙잡힐 수 있어요. 마약은 사형까지 있어요.', eg],
 scam: ['유적지에서 공짜라며 물건을 쥐여 주거나 길을 안내하는 사람은 돈을 달라고 해요. 걸을 때 휴대폰을 들고 있으면 오토바이 날치기가 채 가요. 급하면 관광경찰 126에 전화해요.', [eg, em]],
 health: ['길에 떠돌이 개와 고양이가 많고 광견병이 있어요. 물리거나 할퀴면 바로 병원에 가요. 홍해에서는 이름난 업체의 배만 타고 안전 설명을 들어요. 드물지만 상어 사고도 있었으니 현지 안내를 따라요.', [em, eg], '낮에는 매우 덥고 그늘이 없어요. 물과 모자를 챙겨요.'],
 water: ['수돗물은 마시지 말고 병에 든 물을 마셔요.', [em, LE]],
 toilet: ['휴지를 변기에 넣지 않고 옆 휴지통에 버려요. 휴지가 없는 곳이 많고, 지키는 사람에게 5~10파운드쯤 줘요. 휴지를 늘 챙겨요.', [S('시티즌데일리포스트 (2026-10)', 'https://www.citizendailypost.com/faq/does-egypt-use-toilet-paper'), S('포도스 이집트', 'https://www.fodors.com/world/africa-and-middle-east/egypt/experiences/news/10-things-to-know-before-you-go-to-egypt')]],
 drink: ['허가받은 식당, 호텔, 휴양지에서만 마셔요. 길에서 마시면 붙잡힐 수 있어요.', eg] },
 food: [['코샤리', 'كشري', '밥, 국수, 렌틸콩에 토마토소스를 얹어요. 나라를 대표하는 서민 음식이에요.', 1], ['타메야', 'طعمية', '누에콩을 갈아 튀긴 완자예요. 빵에 끼워 먹어요.', 1], ['풀 메다메스', 'فول مدمس', '누에콩을 푹 끓인 아침 음식이에요.', 1], ['비둘기 요리', 'حمام محشي', '속에 밥을 채워 구운 비둘기예요.', 3]],
 place: [['기자 피라미드', 'Giza Pyramids', '스핑크스와 함께 봐요. 낙타를 타기 전에 값을 정해요.'], ['카르나크 신전', 'Karnak Temple Luxor', '거대한 돌기둥이 숲처럼 서 있어요.'], ['왕가의 계곡', 'Valley of the Kings', '파라오의 무덤이 모인 골짜기예요. 아침 일찍 가요.'], ['칸 엘칼릴리 시장', 'Khan el-Khalili', '카이로의 오래된 시장이에요.']], fs: null, ps: null,
 hello: [['안녕하세요', 'السلام عليكم', '앗살라무 알라이쿰'], ['고맙습니다', 'شكراً', '슈크란'], ['얼마예요?', 'بكام؟', '비캄'], ['실례합니다', 'لو سمحت', '라우 사마흐트'], ['도와주세요!', 'النجدة!', '안나그다']],
 nums: [['경찰', '122'], ['구급', '123'], ['관광경찰', '126'], ['소방', '180']], numS: em,
 off: [{ n: '주이집트 대사관 (카이로)', tel: [['대표(근무시간)', '+20 2-3761-1234'], ['긴급(24시간)', '+20 12-8333-3236']], addr: '3 Boulos Hanna St., Dokki, Cairo', h: '', q: 'Embassy of the Republic of Korea Cairo' }], offS: em, form: null, note: '택시 기사가 북한 대사관으로 잘못 가는 일이 있었어요. 지도로 자리를 꼭 확인해요.' });
TIP.eg = [1, ['잔돈', '20~50파운드', '50파운드 이상']];
COST.eg = { pay: ['유적지는 표가 건물마다 따로인 곳이 많아요.', '화장실 입구에서 작은 돈을 받는 곳이 많아요.', '병에 든 물은 돈을 내요.'], add: [['식당 계산서에 봉사료 12%와 세금 14%가 더해지는 곳이 많아요.', em]], free: [], nt: '봉사료 12%와 세금 14%가 붙는 식당이 있어요. 메뉴판 아래를 봐요.' };
DONT.eg = ['O', '18세부터 가져갈 수 있어요. 금연 구역에서는 피우지 않아요.', VP, [['드론은 가지고 들어가기만 해도 처벌받아요.', eg], ['아이들을 찍으면 안 되고, 어른도 글로 허락을 받아야 해요.', eg], ['군사 시설과 수에즈 운하를 찍지 않아요.', eg], ['길에서 술을 마시면 붙잡힐 수 있어요.', eg], ['정부를 헐뜯는 글을 올리지 않아요.', eg]]];
ALERT.eg = ['123', 178, '출국권고: 북부 시나이반도, 리비아 국경 30km 안쪽. 여행자제: 서부사막, 시나이반도 남부 일부(성캐더린, 타바). 카이로, 룩소르 같은 나일강 도시와 다합, 샤름엘셰이크는 여행유의예요.', null];
SICK.eg = { d: '2026.12.26', go: [['가벼운 약은 약국에서 처방 없이 살 수 있어요. 엘에자비(El Ezaby)처럼 24시간 여는 큰 약국도 있어요.', [em, AZ]], ['진료는 큰 도시의 개인 병원에서 받아요. 의사는 영어를 하는 경우가 많아요.', S('핀란드 정부 이집트 의료', 'https://www.eu-healthcare.fi/locations/egypt')]], book: [], cost: [['개인 병원 진료 한 번에 약 15~40달러라는 안내가 있어요. 현금으로 먼저 내라고 하는 곳이 많아요.', [VW, S('엑스팻포커스 이집트', 'https://www.expatfocus.com/egypt/guide/egypt-health-service')]]], night: [['구급차는 123이에요. 관광지 호텔은 의사를 불러 주기도 하니 먼저 물어봐요.', [em, S('핀란드 정부 이집트 의료', 'https://www.eu-healthcare.fi/locations/egypt')]]], med: [], tip: [['외교부는 수술은 되도록 이집트에서 받지 말라고 안내해요. 큰 병이면 보험사와 먼저 상의해요.', em]] };
delete g('eg').form;
/* 노르웨이 대사관 대표번호: 노르웨이 정부 목록(2026-12-14)과 외교부 자료가 모두 7090 */
g('no').off[0].tel[0][1] = '+47 2254-7090';
}

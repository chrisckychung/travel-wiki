{
/* 2026-12-26: '이것만은 꼭'을 근거 있는 내용으로 다시 씀 + 전자담배 첫 줄 + 가 볼 만한 곳 1차 */
const g = id => C.find(c => c.id === id), S = (n, u) => [n, u];
const uniq = a => { const seen = {}; return a.filter(x => x && !seen[x[1]] && (seen[x[1]] = 1)); };
const pairs = s => !s ? [] : typeof s[0] === 'string' ? [s] : s;
/* 줄마다 [글, 근거가 있는 주제]. A = 외교부 여행경보 */
const M = (id, rows) => { const c = g(id); c.must = rows.map(r => r[0]); c.mustS = uniq(rows.flatMap(r => r[1] === 'A' ? [S('외교부 여행경보', 'https://0404.go.kr/ntnSafetyInfo/' + ALERT[id][1] + '/detail')] : pairs(c.b[r[1]][1]).slice(0, 2))); };
M('ie', [['콘센트가 영국과 같은 세 구멍이에요. 어댑터를 챙겨요', 'plug'], ['차가 왼쪽으로 다녀요. 길을 건널 때 오른쪽부터 봐요', 'ride'], ['표 없이 버스나 트램을 타면 벌금이 100유로예요', 'ride']]);
M('de', [['빨간불에는 차가 없어도 건너지 않아요', 'manner'], ['일요일에는 거의 모든 가게가 닫아요', 'manner'], ['돈은 은행이나 현금지급기에서만 바꾸고 거스름돈을 확인해요', 'scam']]);
M('at', [['일요일에는 가게가 거의 닫아요. 토요일에 사 둬요', 'manner'], ['타기 전에 표를 기계에 찍어요. 안 찍으면 100~500유로예요', 'ride'], ['현금을 많이 쓰는 나라예요. 조금 챙겨요', 'money']]);
M('hu', [['유로가 아니라 포린트를 써요', 'money'], ['표를 꼭 찍어요. 지하철은 들어가기 전, 버스와 트램은 타자마자예요', 'ride'], ['술집은 값을 보고 주문하고, 길에서 환전하지 않아요', 'scam']]);
M('pt', [['사람이 많이 모인 시위 장소를 피해요', 'health'], ['여럿이 정신을 뺏는 소매치기를 조심해요', 'scam'], ['기차는 타기 전에 꼭 카드를 찍어요', 'ride']]);
M('nl', [['자전거 길을 막고 서지 않아요', 'manner'], ['신분증을 가지고 다녀요. 안 보여 주면 벌금 100유로예요', 'law'], ['현금과 카드를 달라는 경찰은 가짜예요', 'scam']]);
M('be', [['여권을 늘 가지고 다녀요', 'law'], ['브뤼셀 남역과 북역에서 짐을 꼭 붙들어요', 'scam'], ['식당 값에 봉사료가 이미 들어 있어요', 'tip']]);
M('pl', [['유로가 아니라 즈워티를 써요', 'money'], ['길에서 술을 마시거나 무단횡단을 하면 벌금이에요', 'law'], ['우크라이나 국경 30km 안쪽에는 가지 않아요', 'A']]);
M('gr', [['화장실에 휴지를 넣지 말고 옆 통에 버려요', 'toilet'], ['여권 원본을 가지고 다녀요', 'law'], ['섬에는 병원이 부족할 수 있어요. 먹던 약을 넉넉히 챙겨요', 'health']]);
M('hr', [['여름에는 산불을, 길 밖에서는 옛 지뢰를 조심해요', 'health'], ['수영복 차림으로 시내를 걸으면 벌금이에요', 'law'], ['유흥업소에서 수천 유로를 내라고 한 일이 있어요', 'scam']]);
M('dk', [['유로가 아니라 크로네를 써요', 'money'], ['자전거 길에 서 있지 않아요', 'manner'], ['대마는 조금만 가지고 있어도 처벌받아요', 'law']]);
M('no', [['산에 갈 때는 날씨와 눈사태 정보를 먼저 봐요', 'health'], ['센 술은 정해진 가게에서만 팔고, 밖에서 마시면 안 돼요', 'drink'], ['낮에도 불을 켜고 운전해요. 술은 한 잔도 마시지 않아요', 'ride']]);
M('se', [['현금을 안 받는 곳이 많아요. 카드를 챙겨요', 'money'], ['센 술은 정해진 가게에서만 팔고 일요일에는 닫아요', 'drink'], ['스톡홀름 감라스탄에서 가방을 조심해요', 'scam']]);
M('is', [['검은 모래 해변에서는 바다에서 멀리 떨어져요', 'health'], ['길이 아닌 곳으로 차를 몰지 않아요', 'law'], ['빌린 차는 받을 때 흠집을 영상으로 찍어요', 'ride']]);
M('fi', [['대마는 조금만 가지고 있어도 무겁게 처벌받아요', 'law'], ['북극 지역은 병원과 구조대가 멀어요', 'health'], ['음주운전은 조금만 마셔도 감옥에 갈 수 있어요', 'ride']]);
M('ca', [['비행기로 가면 전자여행허가(eTA)를 꼭 받아요', 'entry'], ['야생동물에게 가까이 가지 않고 쓰레기는 가지고 나와요', 'health'], ['식당에서는 값의 15~22%를 팁으로 줘요', 'tip']]);
M('nz', [['전자여행허가(NZeTA)를 미리 받아요', 'entry'], ['음식, 나무와 가죽 물건, 텐트는 신고해요', 'ban'], ['탁자에 걸터앉지 않아요', 'manner']]);
M('mx', [['나라 전체가 여행자제(2단계) 이상이에요. 갈 곳의 경보를 먼저 봐요', 'A'], ['길에서 택시를 잡지 않고 호텔이나 정식 승차장에서 타요', 'ride'], ['수돗물과 얼음을 조심해요', 'water']]);
M('ae', [['여행을 미뤄요. 꼭 가야 하면 영사안전콜센터에 먼저 물어봐요', 'A'], ['모르는 사람을 찍거나 메신저로 욕하지 않아요', 'law'], ['먹던 약은 미리 허가가 필요한지 확인해요', 'ban']]);
M('qa', [['여행을 미뤄요. 꼭 가야 하면 영사안전콜센터에 먼저 물어봐요', 'A'], ['어깨와 무릎을 가리는 옷을 입어요', 'law'], ['전자담배는 양과 상관없이 불법이에요', 'ban']]);
M('eg', [['드론, 쌍안경, 무전기, AI 안경은 가지고 들어갈 수 없어요', 'ban'], ['차는 우버나 인드라이브 앱으로 불러요', 'ride'], ['여권을 늘 가지고 다녀요', 'law']]);
M('in', [['비자를 미리 받아요', 'entry'], ['병에 든 물을 마시고 얼음도 조심해요', 'water'], ['길에서 술을 마시지 않고 전자담배를 가져가지 않아요', 'law']]);
M('np', [['높은 산에서는 고산병을 조심해요', 'health'], ['국립공원은 현지 안내원이나 짐꾼과 함께 걸어요', 'law'], ['비행기가 자주 늦어져요. 하루 여유를 둬요', 'ride']]);
M('lk', [['전자여행허가(ETA)를 미리 받아요', 'entry'], ['부처 그림이나 문신을 드러내지 않아요', 'manner'], ['불상을 등지고 사진을 찍지 않아요', 'manner']]);
M('mv', [['전자담배, 술, 돼지고기를 가져가지 않아요', 'ban'], ['비행기 타기 96시간 전부터 온라인 입국신고(IMUGA)를 써요', 'entry'], ['술은 리조트 안에서만 마셔요', 'law']]);
M('bd', [['외교부 여행경보를 먼저 확인해요', 'A'], ['밤에는 이동하지 않아요', 'ride'], ['몰래 만든 술은 마시지 않아요. 독이 들어 있을 수 있어요', 'scam']]);
M('tm', [['초청장과 비자가 꼭 필요해요', 'entry'], ['깨끗한 달러를 여행 내내 쓸 만큼 가져가요', 'money'], ['공항과 정부 건물은 찍지 않아요', 'law']]);
M('kh', [['높은 월급을 준다는 일자리 제안은 거의 범죄예요. 절대 가지 않아요', 'scam'], ['금방 친해져 집이나 호텔로 부르는 사람을 조심해요', 'scam'], ['여행경보가 높은 곳은 지나가지도 않아요', 'A']]);
M('mm', [['여행금지 지역에는 절대 들어가지 않아요', 'A'], ['군인, 경찰, 시위를 찍지 않아요', 'law'], ['떠나기 전에 영사안전콜센터에 꼭 물어봐요', 'A']]);
M('il', [['여행금지 지역에는 절대 들어가지 않아요', 'A'], ['공습 경보를 알려 주는 홈프런트 커맨드 앱을 받아요', 'net'], ['떠나기 전에 영사안전콜센터에 꼭 물어봐요', 'A']]);
M('et', [['위험한 지역이 많아요. 외교부 여행경보 지도를 먼저 봐요', 'A'], ['해가 진 뒤에는 도시 밖으로 나가지 않아요', 'ride'], ['위성전화, 쌍안경, 드론은 미리 허가를 받아요', 'ban']]);

/* 전자담배 첫 줄 */
const EC = S('이시고원 (나라별 전자담배 안내)', 'https://ecigone.co.uk/pages/uk-vaping-abroad-hub'), TE = S('더 일렉트로닉 시가렛', 'https://www.theelectroniccigarette.co.uk/blog/?p=19226'), WV = S('화이트 베이프 (2026 나라별 안내)', 'https://www.whitevapeco.uk/?p=627213');
const own = '자기가 쓸 것은 가져갈 수 있어요. 실내와 대중교통에서는 피우지 않아요.';
const D = (id, v, t, s) => { DONT[id][0] = v; DONT[id][1] = t; DONT[id][2] = s; };
D('fr', 'O', own + ' 한 번 쓰고 버리는 것은 팔지 않아요.', [EC, S('아이베이프그레이트', 'https://ivapegreat.com/blogs/blog/vaping-on-holiday-guide')]);
['it', 'es'].forEach(i => D(i, 'O', own, [EC, TE]));
['de', 'pt', 'gr'].forEach(i => D(i, 'O', own, [EC, WV]));
['ch', 'cz', 'at', 'hu', 'pl', 'hr'].forEach(i => D(i, 'O', own, EC));
D('uk', 'S', '한 번 쓰고 버리는 것은 2025년 6월부터 팔지 않아요. 다시 쓰는 기기는 가져갈 수 있어요. 실내에서는 피우지 않아요.', [EC, S('베이포홀릭', 'https://vapoholic.co.uk/news/taking-a-vape-on-holiday-2025/')]);
D('us', 'O', '가져갈 수 있지만 21세부터 살 수 있고 주마다 규정이 달라요. 기기는 손가방에 넣어요.', EC);
D('nl', 'O', own + ' 담배 향 말고 다른 향은 팔지 않아요.', EC);
D('dk', 'O', own + ' 과일 향 같은 액상은 팔지 않아요.', EC);
D('ca', 'O', '가져갈 수 있어요. 살 수 있는 나이가 지역마다 18~21세로 달라요.', [EC, S('캔아이브링투', 'https://www.canibringto.com/blog/global-vape-laws-country-comparison-2026')]);
D('nz', 'O', '다시 쓰는 기기는 가져갈 수 있어요. 한 번 쓰고 버리는 것은 2025년 6월부터 막혔어요.', EC);
D('no', 'X', '니코틴이 든 전자담배와 액상, 가열 담배(아이코스)는 가지고 들어갈 수 없어요. 2026년에 규정이 엄격해졌어요.', [S('스모킹에어포츠 (노르웨이 세관 목록 정리)', 'https://smokingairports.com/countries/norway/vaping'), S('베이프앤리퀴드', 'https://vapeandeliquid.co.uk/hub/travel/norway')]);
D('fi', 'S', '18세부터 니코틴 액상을 10ml까지만 가지고 들어갈 수 있어요. 담배 향 말고 다른 향은 팔지 않아요.', [S('핀란드 세관', 'https://tulli.fi/en/restrictions/e-cigarettes/traveller-imports'), S('오케이베이프', 'https://okvape.co.uk/?p=215393')]);
D('mm', 'X', '2026년 2월 18일부터 가지고 들어가는 것, 가지고 있는 것, 피우는 것이 모두 불법이에요.', [S('더스타 (신화통신)', 'https://www.thestar.com.my/aseanplus/aseanplus-news/2026/02/21/myanmar-issues-complete-ban-on-e-cigarettes-and-e-shisha'), S('GSTHR', 'https://gsthr.org/countries/profile/mmr/e_cigarettes/')]);

/* 가 볼 만한 곳: 근거에 있는 내용으로 고침. part=1 은 일부만 확인 */
const P = (id, fix, s, part) => { const c = g(id); for (const k in fix) { const p = c.place[k]; if (typeof fix[k] === 'string') p[2] = fix[k]; else { p[0] = fix[k][0]; p[2] = fix[k][1]; } } c.ps = s; if (part) c.pp = 1; };
P('tw', { 0: '대리석 절벽 사이 길이에요. 2024년 지진 뒤로 이름난 산책길은 아직 많이 닫혀 있고, 차로 지나며 보는 곳이 중심이에요. 가기 전에 꼭 확인해요.' }, [S('저스타이완투어 (타이루거 2026년 12월)', 'https://www.justaiwantour.com/taroko-gorge-travel-updates/'), S('마일아시아 화롄 안내', 'https://mileasia.com/taiwan/hualien/'), S('타이완옵세스드', 'https://www.taiwanobsessed.com/closed-attractions/'), S('트립닷컴 대만', 'https://ca.trip.com/travel-guide/destination/taiwan-100076/')], 1);
P('sg', { 1: '공항에 붙은 쇼핑몰 안에 40m 높이 실내 폭포가 있어요. 밤에는 불빛 쇼도 해요.' }, [S('캐세이퍼시픽', 'https://www.cathaypacific.com/cx/en_KR/inspiration/travel/top-10-things-to-do-in-singapore.html'), S('타임아웃 싱가포르', 'https://www.timeout.com/singapore/attractions/the-best-singapore-attractions'), S('ISARC 싱가포르 안내', 'https://www.iaarc.org/isarc-2026/places-to-visit')]);
P('my', { 2: '알록달록한 계단 272개를 오르면 힌두 사원이 나와요. 원숭이를 조심해요.' }, [S('론리플래닛', 'https://www.lonelyplanet.com/articles/top-things-to-do-in-malaysia'), S('아코르 말레이시아', 'https://all.accor.com/a/en/limitless/thematics/top-things-to-do/places-to-visit-malaysia.html'), S('캐세이퍼시픽', 'https://www.cathaypacific.com/cx/en_GB/inspiration/travel/malaysia-holiday-bucket-list.html'), S('트래블노츠', 'https://travelnotes.org/web3/malaysia.htm')], 1);
P('id', { 0: '세계에서 가장 큰 불교 사원으로 꼽혀요. 위까지 올라가려면 안내원이 함께하는 표를 미리 사요.', 3: '해돋이로 유명해요. 산불과 행사로 자주 닫혀요. 2027년 1월 6일 저녁부터 7일 밤까지도 닫을 예정이에요.' }, [S('라우다빔크로켐 (보로부두르 표)', 'https://loudavymkrokem.cz/en/borobudur-indonesia-tickets-sunrise/'), S('비짓월드 (브로모 닫는 날)', 'https://visitworld.today/blog/5056/mount-bromo-reopens-in-2026-closures-and-ticket-rules-in-southeast-asia'), S('인도네시아 국영 라디오 (산불)', 'https://rri.co.id/en/tourism/2642880/indonesia-temporarily-closes-mount-bromo-following-forest-fire')], 1);
P('vn', { 0: '바위섬이 천 개 넘게 떠 있는 바다예요. 배를 탈 때 안전 장비를 확인해요.', 3: '전쟁 때 판 땅굴이에요. 좁아서 답답할 수 있어요.' }, [S('호텔스닷컴', 'https://nz.hotels.com/go/vietnam/best-things-to-do-vietnam'), S('베트남항공', 'https://www.vietnamairlines.com/vn/en/useful-information/travel-guide/best-cities-to-go-in-vietnam'), S('트래펄가', 'https://www.trafalgar.com/real-word/?p=882373'), S('호텔스닷컴 (꾸찌 터널)', 'https://be.hotels.com/see/go/vietnam/best-things-to-do-vietnam')]);
P('hk', { 2: '케이블카를 타고 25분쯤 가요. 불상 앞에 계단이 268개 있어요.', 3: ['몽콕 레이디스 마켓', '옷과 기념품을 파는 길거리 시장이에요. 낮부터 밤까지 열어요.'] }, [S('홍콩관광청', 'https://www.discoverhongkong.com/uk/explore/iconic-hong-kong-experiences.html'), S('플래닛웨어', 'https://www.planetware.com/hong-kong/kowloon-hk-ko-ko.htm'), S('어드벤처라이프', 'https://www.adventure-life.com/asia/china/hong-kong/articles/top-12-things-to-do-in-hong-kong-best-attractions-experiences')]);
P('mo', { 0: '불이 나서 앞면과 계단만 남은 옛 성당이에요.', 2: '포르투갈식 집과 중국식 집이 섞인 옛 마을이에요.', 3: '파스텔색 집이 있는 조용한 마을이에요.' }, [S('론리플래닛', 'https://www.lonelyplanet.com/china/macau/sights'), S('마카오뉴스', 'https://macaonews.org/travel/what-are-the-best-attractions-in-macau/'), S('포더스', 'https://www.fodors.com/world/asia/china/macau/things-to-do/sights'), S('컬처트립', 'https://theculturetrip.com/articles/20-must-visit-attractions-in-macau')]);
P('cn', { 0: '무톈위 구간은 케이블카로 오를 수 있고 바다링보다 덜 붐벼요.', 1: '하루에 들어가는 사람 수가 정해져 있어요. 표를 미리 예약해요. 월요일은 쉬어요.', 4: '첫 황제의 무덤을 지키는 실물 크기의 흙 병사들이에요.' }, [S('론리플래닛', 'https://www.lonelyplanet.com/china/attractions'), S('쿼츠', 'https://qz.com/best-most-unforgettable-experiences-china'), S('트립닷컴', 'https://us.trip.com/guide/destination/places-to-visit-in-china.html'), S('캐세이퍼시픽', 'https://www.cathaypacific.com/cx/en_CN/inspiration/travel/chinese-mainland-best-experiences.html')], 1);
P('fr', { 0: '해가 진 뒤 매시 정각에 5분 동안 반짝여요.', 2: '바다 위 바위섬의 수도원이에요. 물이 들고 나는 차이가 아주 커요.' }, [S('부킹닷컴 파리', 'https://www.booking.com/articles/things-to-know-before-visiting-paris.en-gb.html'), S('예스겟어웨이스', 'https://yesgetaways.com/en-us/destination/france/why-visit/best-things-to-do-in-france'), S('스카이스캐너 (몽생미셸)', 'https://www.skyscanner.co.in/destinations/country-destinations/29475385/france')], 1);
P('es', { 0: '가우디가 설계한 성당이에요. 2~4주 전에 표가 떨어지기도 하니 미리 예약해요.', 1: '하루에 들어가는 사람 수가 정해져 있어요. 미리 예약하고 여권을 가져가요.', 2: '아주 큰 고딕 성당이에요. 옛 이슬람 사원 자리에 지었어요.' }, [S('오포도', 'https://www.opodo.co.uk/blog/spain-attractions-things-to-do/'), S('이드림스', 'https://www.edreams.com/blog/spain-top-attractions-landmarks/')], 1);
P('uk', { 2: '사화산 위에 세운 성이에요. 표를 미리 예약해요.', 3: '런던에서 기차로 80~90분쯤 걸려 하루에 다녀올 수 있어요.' }, [S('비짓브리튼 숍', 'https://www.visitbritainshop.com/us/en/experiences-in-london-and-the-uk'), S('젯팩', 'https://www.jetpacglobal.com/blog/things-to-do-in-the-uk/'), S('트래블고잇 (바스)', 'https://travelgoeat.com/10-best-things-to-do-in-the-united-kingdom/')], 1);
P('us', { 1: '배를 타고 섬으로 들어가요. 왕관까지 올라가는 표는 따로 있어요.' }, [S('캐세이퍼시픽', 'https://www.cathaypacific.com/cx/en_CN/inspiration/travel/25-unmissable-us-travel-experiences.html'), S('플래닛웨어', 'https://www.planetware.com/tourist-attractions/usa-us.htm')], 1);
P('au', { 3: '사막의 큰 붉은 바위예요. 원주민의 성스러운 곳이라 올라가지 않아요.' }, [S('호주관광청', 'https://www.australia.com/en/travel-inspiration/where-to-visit.html'), S('컬처트립', 'https://theculturetrip.com/pacific/australia/articles/the-15-best-destinations-in-australia'), S('비자가브', 'https://www.visagov.com/blog/what-to-see-in-australia')]);
P('mn', { 1: '높이 40m쯤 되는 은빛 동상이에요. 말 머리까지 올라가 초원을 봐요.', 3: '높이가 300m까지 되는 모래 언덕이에요. 낙타를 타기도 해요.' }, [S('타임트래블터틀', 'https://www.timetravelturtle.com/mongolia/things-to-do-in-mongolia'), S('론리플래닛', 'https://www.lonelyplanet.com/mongolia/attractions'), S('투어레이더', 'https://www.tourradar.com/days-to-come/your-perfect-mongolia-itinerary/'), S('지어드벤처', 'https://www.gadventures.com/blog/landscapes-mongolia-travel/')]);
/* 음식 근거 */
g('my').food[3][2] = '더울 때 먹는 시원한 얼음 간식이에요.';
g('my').fs = [S('컬처트립', 'https://theculturetrip.com/articles/21-best-dishes-malaysia'), S('말레이시아항공', 'https://goingplaces.malaysiaairlines.com/9-iconic-malaysian-street-foods-you-cant-miss/'), S('CNN', 'https://amp.cnn.com/cnn/travel/article/malaysian-food'), S('레미틀리', 'https://blog.remitly.com/lifestyle-culture/traditional-malaysian-dishes')];
g('vn').food[0][2] = '쌀국수예요. 북쪽은 국물이 담백하고 남쪽으로 갈수록 달아요.';
g('vn').food[3][2] = '다낭 쪽 국수예요. 노란 국수에 돼지고기, 새우, 땅콩을 얹어요.';
g('vn').fs = [S('트래블온라인', 'https://www.travelonline.com/vietnam/food'), S('러프가이드', 'https://roughguides.com/articles/best-vietnamese-food'), S('론리플래닛', 'https://www.lonelyplanet.com/articles/what-to-eat-and-drink-in-vietnam'), S('부커웨이', 'https://bookaway.com/blog/dig-in-to-vietnams-culinary-culture')];
}

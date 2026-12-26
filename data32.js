/* 확인 전이던 유심·기념품·화장실·흥정을 자료로 확인해 고침 (2026-12-26) */
{
const S = (n, u) => [n, u], g = id => C.find(x => x.id === id).b;
/* 유심 */
const EU = S('유럽연합 로밍 안내', 'https://europa.eu/youreurope/citizens/consumers/internet-telecoms/mobile-roaming-costs/faq/'), TM = S('투매니어댑터스 (유럽 유심)', 'https://toomanyadapters.com/no-eu-roaming-charges-travelers/');
const EUT = '유럽연합 나라와 노르웨이·아이슬란드·리히텐슈타인은 한 나라 유심을 다른 나라에서도 같은 요금으로 쓰는 규칙이 있어요. 여행자에게는 막아 둔 유심도 있으니 사기 전에 "다른 나라에서도 되나요?" 하고 물어봐요.';
for (const i of ['ie', 'be', 'lu', 'si', 'se', 'no']) g(i).net = [EUT, [EU, TM], '유럽 여러 나라에서 되는 이심을 미리 준비하면 편해요. 길 찾기는 구글 지도로 해요.'];
g('is').net = [EUT, [EU, TM, S('아이슬란드 정부 로밍 안내', 'https://island.is/en/o/ecoi/roaming-within-and-outside-eea')], '유럽 여러 나라에서 되는 이심을 미리 준비하면 편해요.'];
g('ge').net = ['공항과 시내 통신사 가게에서 유심과 이심을 팔아요. 살 때 여권이 필요해요.', [S('원더러시 조지아 유심', 'https://wander-lush.org/georgian-sim-card-beeline-magti/'), S('마들로바 조지아 안내', 'https://madloba.info/en/faq/mobile-and-internet/buying-a-sim-card-in-georgia/')]];
g('pe').net = ['여권을 가지고 통신사 공식 가게에서 사요. 휴대폰 등록도 함께 물어봐요. 길에서 파는 유심은 사지 않아요.', [S('얼러티파이 페루 유심', 'https://alertify.eu/peru-sim-card/')], '이심을 미리 준비하면 이 과정이 없어요.'];
g('cl').net = ['통신사 가게, 마트, 약국에서 유심을 팔고 여권으로 등록해요. 현지 유심을 쓰면 휴대폰도 등록해야 할 수 있으니 살 때 물어봐요.', [S('세일리 남미 유심', 'https://saily.com/blog/south-america-sim-card/'), S('심코너 남미 인터넷', 'https://simcorner.com/blogs/travel-guides/internet-in-south-america')], '국립공원 안에서는 안 터지는 곳이 많아요.'];
g('ar').net = ['유심은 여권으로 꼭 등록해야 해요. 통신사 가게에서 사면 등록을 도와줘요.', [S('세일리 남미 유심', 'https://saily.com/blog/south-america-sim-card/')], '이심을 미리 준비하는 방법도 있어요.'];
g('eg').net = ['공항과 시내 통신사 가게에서 여권으로 유심을 사요. 2026년부터 외국에서 가져온 휴대폰에 등록 규칙이 생겼어요. 이집트 유심을 넣으면 90일쯤은 그냥 쓸 수 있다고 해요. 로밍이나 여행용 이심은 이 요금을 내지 않아요.', [S('퓨어나일투어 이집트 유심', 'https://pureniletours.com/egypt-sim-card-esim/'), S('이심폭스 이집트 유심', 'https://esimfox.com/en/blog/sim-cards/egypt-sim-card')], '오래 머물면 통신사에 규칙을 다시 물어봐요.'];
g('jo').net = ['암만 공항 도착장에 통신사 가게 세 곳이 있어요. 여권으로 등록해야 해요.', [S('로플라이 암만 공항 유심', 'https://www.roafly.com/blog/amman-airport-sim-card'), S('매그니피선트 요르단 유심', 'https://www.magnificenttravel.com/en/blog/jordan/how-to-get-a-sim-card-in-jordan-a-complete-guide/')]];
g('ma').net = ['큰 공항 도착장과 시내 통신사 가게에서 유심을 팔아요. 여권으로 등록해야 해요.', [S('이트래블심 모로코', 'https://etravelsim.com/ja/blogs/updates/morocco-sim-card-or-esim'), S('세일리 모로코 유심', 'https://saily.com/blog/morocco-sim-card/')], '사막에서는 전화와 인터넷이 안 되는 곳이 많아요.'];
g('ke').net = ['공항과 시내 통신사 가게에서 여권으로 등록하고 사요. 등록에 15분에서 45분쯤 걸리기도 해요.', [S('홀라플라이 케냐 유심', 'https://esim.holafly.com/sim-card/kenya-sim-card/'), S('리우타임스 케냐 통신', 'https://www.riotimesonline.com/internet-sim-cards-kenya-foreigners-2026/')], '국립공원 안에서는 안 터지는 곳이 많아요.'];
g('tz').net = ['통신사 가게에서 여권으로 등록하고 사요. 지문이나 사진을 찍기도 해서 시간이 걸려요. 탄자니아 유심은 잔지바르에서도 써요.', [S('얼러티파이 탄자니아 유심', 'https://alertify.eu/tanzania-sim-card/'), S('오하유 잔지바르 유심', 'https://ohayu.com/travel-esim/zanzibar/')], '국립공원 안에서는 안 터지는 곳이 많아요.'];
g('za').net = ['유심은 여권으로 등록해야 해요. 공항 밖에서 사면 묵는 곳 주소가 적힌 예약 확인서도 보여 달라고 할 수 있어요.', [S('리우타임스 남아공 통신', 'https://www.riotimesonline.com/internet-sim-cards-south-africa-expats-2026/'), S('로플라이 남아공 유심', 'https://www.roafly.com/blog/south-africa-sim-cards')], '여행용 이심은 이 등록이 없어서 편해요.'];
g('na').net = ['빈트후크 공항 도착장에 통신사(MTC) 가게가 있어요. 도시와 마을에서는 잘 되지만, 외딴 곳에서는 안 터지는 일이 많아요.', [S('나미비아 여행 안내', 'https://namibian.org/blog/namibian-sim-card-especially-for-holidaymakers'), S('투매니어댑터스 나미비아 유심', 'https://toomanyadapters.com/buying-sim-card-namibia/')], '떠나기 전에 지도를 휴대폰에 받아 둬요.'];
g('bw').net = ['공항보다 시내 통신사 가게가 더 싸요. 여권을 보여 달라고 할 수 있어요.', [S('어브로큰백팩 보츠와나 유심', 'https://abrokenbackpack.com/botswana-sim-cards/')], '국립공원 안에서는 안 터지는 곳이 많아요.'];
g('zw').net = ['통신사 가게에서 여권을 보여 주고 사요.', [S('이심넷 짐바브웨 유심', 'https://www.esim.net/guides/zimbabwe-sim-card-guide')], '국립공원 안에서는 안 터지는 곳이 많아요.'];
/* 기념품 */
const HT = S('인사이드아시아 동남아 기념품', 'https://www.insideasiatours.com/us/blog/best-souvenirs-in-southeast-asia'), VS = S('동남아 관광 안내', 'https://visitsoutheastasia.travel/?p=2633');
g('my').gift = ['바틱 천, 주석 그릇, 화이트커피, 코코넛 과자(도돌)가 유명해요.', [S('픽유어트레일 말레이시아 기념품', 'https://pickyourtrail.com/blog/malaysia-souvenir')]];
g('id').gift = ['바틱 천과 술라웨시 토라자 커피가 유명해요.', [VS], '나무로 만든 것은 한국 검역을 확인해요.'];
g('bn').gift = ['은 공예품과 손으로 짠 전통 천(종사랏)이 유명해요. 강가 공예 센터에서 만들고 팔아요.', [VS, S('가야트래블', 'https://issuu.com/gayatravel/docs/gtn_15.1/s/10514668')], '장식용 전통 칼은 비행기와 한국 반입이 까다로우니 사지 않는 편이 좋아요.'];
g('cz').gift = ['보헤미아 유리잔, 나무 인형, 석류석(가넷), 맥주 화장품이 유명해요. 가넷은 가짜가 많으니 보증서를 받아요.', [S('컬처트립 프라하 기념품', 'https://theculturetrip.com/articles/10-traditional-souvenirs-to-buy-in-prague'), S('체코 관광청', 'https://www.visitczechia.com/en-US/News/2017/09/n-quality-souvenirs')]];
g('tr').gift = ['로쿰(젤리), 커피, 도자기, 목욕 수건이 유명해요. 오래된 물건과 옛 양탄자는 서류 없이 가지고 나올 수 없어요.', [S('인유어포켓 이스탄불', 'https://www.inyourpocket.com/istanbul/what-to-buy-in-istanbul-and-what-to-skip_82037f'), S('매그니피선트 튀르키예 기념품', 'https://www.magnificenttravel.com/en/blog/turkey/turkish-souvenirs/')]];
g('au').gift = ['마카다미아와 양털 부츠가 유명해요. 견과류는 한국에 들어올 때 신고하고 검역을 받아야 할 수 있어요.', [S('와이즈 호주 기념품', 'https://wise.com/au/blog/unique-australian-gifts-for-overseas'), S('반입 제한 품목 (2026-06-03)', 'https://v.daum.net/v/20260603083201321')], '꿀도 한국 반입 규정을 확인해요.'];
g('nz').gift = ['마누카꿀, 메리노 양털 옷, 초록 돌(포우나무) 장신구가 유명해요.', [S('뉴질랜드 관광청', 'https://www.newzealand.com/au/feature/new-zealand-souvenir-shopping/'), S('로열캐리비안 뉴질랜드 기념품', 'https://www.royalcaribbean.com/inspire/what-to-buy-in-new-zealand')], '꿀은 한국 반입 규정을 확인해요.'];
g('hr').gift = ['라벤더 주머니와 비누, 레이스, 과일로 만든 술이 유명해요. 라벤더는 흐바르섬이 이름나 있어요.', [S('비짓크로아티아', 'https://www.visit-croatia.co.uk/about-croatia/top-souvenirs-from-croatia/')]];
g('dk').gift = ['감초 과자가 유명해요. 짭짤한 맛이 있어서 한국 사람 입에는 낯설 수 있어요.', [S('노르딕비지터 쇼핑', 'https://www.nordicvisitor.com/scandinavia/travel-guide/shopping/')], '버터 쿠키, 도자기, 레고도 많이 사요.'];
g('fi').gift = ['무민 컵, 유리 그릇, 짠맛 감초 사탕(살미아키)이 유명해요.', [S('핀란드 관광청', 'https://www.visitfinland.com/en/articles/best-souvenirs-to-bring-home-from-finland/'), S('컬처트립 핀란드', 'https://theculturetrip.com/europe/finland/articles/11-things-you-can-only-buy-in-finland')]];
g('mx').gift = ['푸에블라의 탈라베라 도자기와 죽은 자의 날 인형이 유명해요.', [S('사우스차이나모닝포스트 기념품', 'https://amp.scmp.com/lifestyle/travel-leisure/article/3017350/best-souvenirs-china-italy-mexico-canada-australia-and')], '바닐라, 초콜릿, 자수도 많이 사요.'];
g('in').gift = ['홍차(아삼·다르질링), 향신료, 파시미나 숄이 유명해요.', [S('포더스 인도 쇼핑', 'https://fodors.fodors.com/world/asia/india/experiences/news/photos/you-cant-buy-happiness-but-you-can-buy-thangkas-plus-10-more-things-you-should-shop-for-in-india'), S('셀러브리티 크루즈 인도 기념품', 'https://www.celebritycruises.com/blog/india-souvenirs')]];
g('np').gift = ['노래하는 그릇, 파시미나, 네팔 차, 기도 깃발이 유명해요. 파시미나는 다른 실을 섞은 것이 있으니 잘 봐요.', [S('러프가이드 네팔 기념품', 'https://www.roughguides.com/articles/nepal-souvenirs/')]];
g('la').gift = ['볼라벤고원에서 난 커피가 유명해요.', [HT], '손으로 짠 천도 많이 사요.'];
g('kh').gift = ['캄폿 후추와 손으로 짠 비단이 유명해요.', [HT, S('호텔스닷컴 캄보디아', 'https://au.hotels.com/see/go/cambodia/best-cambodia-things-to-buy')], '스카프(크로마)와 팜 설탕도 많이 사요.'];
/* 화장실 */
g('es').toilet = ['길에는 공중화장실이 거의 없어요. 시내 백화점(엘 코르테 잉글레스) 화장실을 공짜로 쓸 수 있어요.', [S('스페인핸드북', 'https://spainhandbook.com/how-to-use-public-toilets-when-traveling-in-spain/')], '카페는 무언가 사고 쓰는 것이 예의예요.'];
g('il').toilet = ['도시에는 깨끗한 앉는 화장실이 많아요. 여행자가 적은 곳에는 쪼그려 앉는 화장실도 있어요.', [S('트래블채널 세계 화장실', 'https://www.travelchannel.com/interests/travel-tips/articles/a-guide-to-bathrooms-around-the-world')]];
g('tz').toilet = ['공중화장실은 돈을 내고, 쪼그려 앉는 곳이 많아요. 휴지와 비누가 없는 곳이 많으니 챙겨 가요.', [S('랭미디어 탄자니아 화장실', 'https://www.langmedia.fivecolleges.edu/resources/tanzania/basic-communications/restrooms')]];
const JW = S('젠스월드 남부 아프리카 여행기', 'https://jensworld.substack.com/p/bushy');
g('na').toilet = ['입구에서 작은 돈을 받고 휴지를 나눠 주는 곳이 있어요. 외딴 곳에는 휴지와 물이 없기도 해요. 휴지, 손 소독제, 잔돈을 챙겨요.', [JW]];
g('bw').toilet = ['공중화장실이 드물어요. 보일 때 미리 다녀오고 휴지를 챙겨요.', [JW]];
/* 흥정 */
g('tw').deal = ['야시장의 옷과 소품은 조금 깎아 주기도 해요. 크게 깎지는 않아요. 큰 가게와 백화점은 정해진 값이에요.', [S('웬디우 대만 쇼핑', 'https://help.wendywutours.com.au/knowledge/shopping-taiwan'), S('시노스플라이스 대만 흥정', 'https://www.sinosplice.com/life/archives/2005/03/01/haggling-in-taiwan')], '먹을거리는 깎지 않아요.'];
g('hk').deal = ['템플스트리트 야시장 같은 노점에서는 흥정해도 돼요.', [S('로열캐리비안 흥정 안내', 'https://www.royalcaribbean.com/guides/how-to-haggle-in-street-markets-world-travel')], '큰 가게는 대체로 정해진 값이에요.'];
g('us').deal = ['가게에서 깎아 달라고 하면 실례로 봐요. 벼룩시장에서는 조금 깎아도 괜찮아요.', [S('아일랜즈 흥정', 'https://www.islands.com/1881688/haggling-learning-behavior-faux-pas-america-way-save-money-travel-international'), S('키플링어', 'https://www.kiplinger.com/article/spending/t059-c000-s002-avoid-etiquette-traps-when-traveling-overseas.html')]];
g('ca').deal = ['벼룩시장에서는 조금 깎아도 괜찮아요. 처음부터 반값을 부르면 기분 나빠할 수 있어요.', [S('에브리싱주머 (캐나다)', 'https://www.everythingzoomer.com/haggle-your-way-to-a-great-deal/')], '가게와 마트는 정해진 값이에요.'];
}

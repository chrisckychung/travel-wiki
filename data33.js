/* 남은 반입 금지·돈·유심·예절·흥정·기념품 확인 (2026-12-26) */
{
const S = (n, u) => [n, u], g = id => C.find(x => x.id === id).b;
/* 반입 금지 */
g('is').ban = ['유럽 밖에서 산 고기와 유제품은 여행 가방에 넣어 가지고 들어갈 수 없어요. 육포, 햄, 치즈도 두고 가요.', [S('아이슬란드 세관', 'https://www.skatturinn.is/english/individuals/customs-matters/travelling-to-iceland/duty-free-imports/duty-free-imports'), S('아이슬란드 식품수의청', 'https://mast.is/en/import-export')]];
g('ar').ban = ['고기, 햄, 소시지, 꿀, 집에서 만든 음식, 상표가 없는 음식은 가지고 들어갈 수 없어요. 공장에서 포장하고 상표가 붙은 살균 우유와 치즈는 괜찮아요. 걸리면 빼앗아 버려요.', [S('아르헨티나 정부 음식 반입 안내', 'https://www.argentina.gob.ar/node/102932'), S('아르헨티나 검역청 유제품 안내', 'https://www.argentina.gob.ar/node/454797')], '파타고니아로 들어갈 때는 과일과 고기를 한 번 더 검사해요.'];
const CO = [S('코카잎 반입 법률 안내 (법무법인 심우)', 'https://xn--z92b21a99fca115gjiveha.org/%EC%BD%94%EC%B9%B4%EC%9E%8E%EB%B0%98%EC%9E%85464/')], CT = '코카잎, 코카차, 코카 사탕은 한국에 가져오지 않아요. 그 나라에서는 흔히 팔아도 한국에서는 마약류 관리법에 걸릴 수 있어요.';
g('bo').ban = [CT, CO];
{ const v = g('pe').ban; g('pe').ban = [v[0] + ' ' + CT, [v[1], ...CO]]; }
/* 돈 */
g('cl').money = ['칠레 페소(CLP)를 써요. 산티아고 같은 도시의 가게와 식당은 카드가 잘 돼요. 작은 가게와 시골은 현금만 받기도 해요. 현금 인출기는 수수료가 붙는 곳이 많아요.', [S('월드트래블가이드 칠레', 'https://www.worldtravelguide.net/guides/south-america/chile/money-duty-free'), S('와이즈 칠레 돈 안내', 'https://wise.com/au/blog/money-and-banks-in-chile')]];
g('bw').money = ['풀라(BWP)를 써요. 호텔, 식당, 사파리 회사는 카드가 잘 돼요. 주유소와 외딴 가게는 현금만 받을 수 있으니 현금을 챙겨요.', [S('보츠와나 관광청', 'https://botswanatourism.co.bw/travel-info/money'), S('월드트래블가이드 보츠와나', 'https://www.worldtravelguide.net/guides/africa/botswana/money-duty-free')]];
/* 유심 */
g('zm').net = ['루사카 공항과 리빙스턴 시내 통신사 가게에서 사요. 여권으로 등록해야 해요.', [S('로플라이 잠비아 유심', 'https://www.roafly.com/blog/zambia-tourist-sim-card'), S('트래블톰톰 잠비아 유심', 'https://www.traveltomtom.net/destinations/africa/zambia/buying-a-sim-card-in-zambia')], '국립공원 안에서는 안 터지는 곳이 많아요.'];
g('bo').net = ['시내 통신사 가게(엔텔, 티고)에서 여권으로 등록하고 사요. 길가 작은 가게는 충전만 되고 새로 만들지는 못하는 곳이 많아요. 우유니나 티티카카 쪽은 엔텔이 더 넓게 터져요.', [S('부숍 볼리비아 유심', 'https://bushop.com/bolivia/guides/best-sim-cards-and-mobile-data-options-in-bolivia/'), S('로플라이 볼리비아 유심', 'https://www.roafly.com/blog/bolivia-sim-card')]];
g('bd').net = ['다카 공항 통신사 창구에서 여행자 유심을 팔아요. 여권이 필요하고 지문을 찍기도 해서 시간이 걸려요.', [S('어소셜노마드 방글라데시 유심', 'https://asocialnomad.com/?p=64670'), S('바이트심 방글라데시', 'https://bytesim.com/blogs/reviews/grameenphone-esim-price-activation-guide-real-tourist-experience')], '시위 때는 인터넷이 끊기기도 해요.'];
/* 예절 */
g('cl').manner = ['여자끼리, 또는 남자와 여자가 만나면 오른쪽 볼을 한 번 대며 인사해요. 남자끼리나 일로 만날 때는 악수해요.', [S('론리플래닛 칠레', 'https://www.lonelyplanet.com/articles/things-to-know-before-traveling-to-chile'), S('칠레 생활 안내', 'https://www.expat.cl/living/chilean-customs/')]];
g('ke').manner = ['말을 걸기 전에 인사부터 나눠요. 사람을 찍기 전에는 꼭 물어봐요. 마사이 마을 같은 곳에서는 사진값을 바라기도 해요.', [S('러프가이드 케냐', 'https://roughguides.com/kenya/culture-etiquette'), S('컬처아틀라스 케냐', 'https://culturalatlas.sbs.com.au/kenyan-culture/kenyan-culture-do-s-and-don-ts'), S('고웨이 케냐', 'https://Goway.com/travel-information/africa-middle-east/kenya/culture/')]];
g('zm').manner = ['어른에게 먼저 인사해요. 물건은 왼손으로 받지 않고, 음식도 오른손으로 먹어요.', [S('컬처트립 잠비아', 'https://theculturetrip.com/africa/zambia/articles/12-traditions-only-zambians-can-understand'), S('잠비아 예절', 'https://hungerforculture.com/?p=307')]];
g('bw').manner = ['부탁하기 전에 인사부터 나눠요. 여럿이 있으면 어른부터 모두에게 인사해요. 악수는 살살 해요.', [S('내추럴해비탯 보츠와나 예절', 'https://www.nathab.com/articles/african-safaris/southern-africa/botswana-travel-etiquette'), S('헬로 보츠와나 문화 안내', 'https://www.travelwithhello.com/blog/botswana-cultural-guide')]];
g('na').manner = ['힘바족 마을에는 그 말을 아는 안내인과 함께 가요. 집과 마당에 들어가기 전, 사진을 찍기 전에 꼭 허락을 받아요. 싫다고 하면 찍지 않아요.', [S('에이티아이 힘바족 안내', 'https://ati-holidays.com/himbas-of-namibia/'), S('나미비아플러스', 'https://namibiaplus.com/culture/himba-people')]];
g('mo').manner = ['카지노 게임장 안에서는 사진과 동영상을 찍지 않아요. 직원이 막아요.', [S('마카오 카지노 안내', 'https://discover-macau.pages.dev/macau-casinos'), S('마일해커 마카오', 'https://www.milehacker.com/travel/macao/macau/macau-travel-tips-money-safety-culture/')], '성당과 사원에서는 조용히 해요.'];
/* 흥정 */
g('mo').deal = ['쇼핑몰은 정해진 값이에요. 노점과 작은 가게에서는 조금 깎아 달라고 해도 괜찮아요.', [S('포더스 마카오 쇼핑', 'https://cdn.fodors.com/world/asia/china/macau/things-to-do/shopping'), S('아이익스플로어 마카오', 'https://www.iexplore.com/articles/travel-guides/far-east/china/macau/shopping-and-leisure')]];
g('mv').deal = ['시장과 기념품 가게에서는 흥정이 보통이에요. 쇼핑몰과 리조트는 정해진 값이에요.', [S('픽유어트레일 몰디브 쇼핑', 'https://pickyourtrail.com/blog/shopping-in-the-maldives')]];
g('zm').deal = ['시장과 길가 노점에서는 흥정이 보통이에요. 웃으면서 깎아요.', [S('월드트래블가이드 잠비아 쇼핑', 'https://www.worldtravelguide.net/guides/africa/zambia/shopping-nightlife')], '마트와 숙소는 정해진 값이에요.'];
g('et').deal = ['시장에서는 흥정하고, 시내 가게는 정해진 값이에요.', [S('월드트래블가이드 에티오피아 쇼핑', 'https://www.worldtravelguide.net/guides/africa/ethiopia/shopping-nightlife')]];
/* 기념품 */
g('bd').gift = ['잠다니 천, 수놓은 천(낙시 칸타), 황마로 만든 가방이 유명해요.', [S('트립엑스엘 다카 쇼핑', 'https://tripxl.com/blog/?p=250973')]];
g('et').gift = ['커피 원두가 가장 유명해요. 바구니와 나무 십자가도 많이 사요. 옛 물건, 종교 물건, 동물 가죽은 반출 증명서가 있어야 해요.', [S('월드트래블가이드 에티오피아 쇼핑', 'https://www.worldtravelguide.net/guides/africa/ethiopia/shopping-nightlife'), S('러프가이드 에티오피아 쇼핑', 'https://www.roughguides.com/destinations/africa/ethiopia/shopping'), S('미국 상무부 에티오피아 안내', 'https://trade.gov/country-commercial-guides/ethiopia-business-travel')]];
g('cn').gift = ['차, 비단, 젓가락, 부채가 유명해요. 옛 물건은 붉은 도장이 찍힌 정부 허가가 없으면 가지고 나올 수 없어요. 오래된 것일수록 아예 막혀 있으니 사지 않는 편이 안전해요.', [S('차이나하이라이트 기념품', 'https://www.chinahighlights.com/travelguide/article-top-10-souvenirs.htm'), S('트립닷컴 중국 쇼핑', 'https://www.trip.com/guide/shopping/shopping-in-china.html'), S('와이즈 중국 골동품 안내', 'https://transferwise.com/gb/blog/buying-antiques-in-china')], '비싼 술은 가짜를 조심해요.'];
/* 화장실 */
g('cl').toilet = ['공중화장실에는 휴지가 없는 곳이 많아 챙겨 가요. 쓴 휴지는 변기가 아니라 옆 휴지통에 버려요.', [S('타통카 칠레 안내', 'https://blog.tatonka.com/en/dos-donts-chile/'), S('마타도어 칠레', 'https://matadornetwork.com/life/8-ways-learn-chileans-really/')], '돈을 받는 곳도 있으니 잔돈을 챙겨요.'];
g('ge').toilet = ['공중화장실이 드물고, 쪼그려 앉는 곳이 많아요. 트빌리시 기차역처럼 작은 돈을 받는 곳도 있어요. 식당과 카페 화장실을 미리 써요. 휴지통이 옆에 있으면 휴지는 거기에 버려요.', [S('파어웨이월즈 조지아', 'https://farawayworlds.com/travel/georgia/plan/travel-tips'), S('마들로바 화장실 안내', 'https://madloba.info/en/blog/useful-tips/this-is-not-europe-what-to-prepare-for-when-going-to-the-toilet-in-georgia'), S('마들로바 트빌리시역', 'https://madloba.info/en/tbilisi/tualety/platnyi-tualet-vozle-zh-d-vokzala/')]];
}

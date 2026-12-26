/* 확인 전이던 화장실·흥정·물·술 나이를 자료로 확인해 고침 (2026-12-26) */
{
const S = (n, u) => [n, u], g = id => C.find(x => x.id === id).b, OG = (p, n) => S('온더고 투어 ' + n, `https://www.onthegotours.com/${p}/Guides/Travel-Tips-and-Useful-Info`);
const AG = S('나라별 술 나이 (위키백과)', 'https://en.wikipedia.org/wiki/Legal_drinking_age'), WT = i => S('위투 여행 안내', 'https://wetu.com/Itinerary/TravelInfo/' + i), BA = S('부에노스아이레스 관광청', 'https://turismo.buenosaires.gob.ar/en/article/health-and-security?page=1');
/* 물 */
g('cl').water = ['산티아고 같은 큰 도시의 수돗물은 마셔도 돼요. 미네랄이 많아 배탈이 나는 사람도 있어요. 시골과 북쪽 사막에서는 병에 든 물을 마셔요.', [WT('8e5171e1-1f47-4d25-9a35-2c9db1eee16a'), OG('au/Chile', '칠레')]];
g('ar').water = ['부에노스아이레스 수돗물은 마셔도 돼요. 미네랄이 많아 배탈이 나는 사람도 있어요. 작은 마을에서는 병에 든 물을 마셔요.', [BA, OG('ca/Argentina', '아르헨티나')]];
g('bo').water = ['수돗물은 마시지 말고 병에 든 물을 마셔요. 얼음도 조심해요.', [S('론리플래닛 볼리비아', 'https://www.lonelyplanet.com/articles/things-to-know-before-traveling-to-bolivia'), OG('ca/Bolivia', '볼리비아')]];
g('ke').water = ['병에 든 물을 마셔요. 얼음과 생채소도 조심해요.', [OG('au/Kenya', '케냐'), S('프로머스 케냐', 'https://www.frommers.com/destinations/kenya/planning-a-trip/health--safety')]];
g('tz').water = ['병에 든 물을 마셔요. 뚜껑이 뜯기지 않았는지 봐요.', [OG('Tanzania', '탄자니아'), S('프로머스 탄자니아', 'https://www.frommers.com/destinations/tanzania/planning-a-trip/staying-healthy')]];
g('zm').water = ['병에 든 물을 마셔요. 얼음과 생채소도 조심해요.', OG('ca/Zambia', '잠비아')];
g('zw').water = ['병에 든 물을 마셔요.', S('온더고 투어 짐바브웨', 'https://www.onthegotours.com/Zimbabwe/Guides/Travel-tips-and-useful-info')];
g('bw').water = ['수돗물은 대체로 마셔도 된다고 해요. 캠프에서는 정수한 물을 마셔요.', [S('온더고 투어 보츠와나', 'https://www.onthegotours.com/au/Botswana/Guides/Travel-tips-and-useful-info'), WT('d063561c-6284-45af-beb9-c41d873ddcfa')]];
g('na').water = ['큰 마을의 수돗물은 대체로 마셔도 돼요. 쇠 맛이 날 수 있어요. 사막으로 갈 때는 물을 넉넉히 싣고 가요.', [WT('40913ff6-42b8-4b10-8a62-a0696c9f8aec'), OG('us/Namibia', '나미비아')]];
/* 흥정 */
g('bo').deal = ['가게와 식당은 정해진 값이에요. 시장, 숙소, 버스표는 조금 깎아 달라고 할 수 있어요. 적은 돈을 두고 세게 깎지는 않아요.', S('러프가이드 볼리비아', 'https://www.roughguides.com/bolivia/travel-advice/')];
g('ar').deal = ['가게는 정해진 값이에요. 시장과 노점에서는 물어봐도 되고, 부에노스아이레스 가죽 가게도 깎아 주는 곳이 있어요.', S('온더고 투어 아르헨티나', 'https://onthegotours.com/Argentina/Travel-tips-and-useful-info')];
g('br').deal = ['마트, 미터기 택시, 주유소는 정해진 값이에요. 바닷가에서 의자나 음식을 시킬 때는 값을 먼저 물어봐요.', [OG('us/Brazil', '브라질'), S('브라질 여행 안내', 'https://discover-brazil.pages.dev/practical/')]];
g('ke').deal = ['시장에서는 흥정이 보통이에요. 처음에는 아주 비싸게 부르는 일이 많아요. 웃으며 하고, 안 맞으면 그냥 나와요.', [OG('us/Kenya', '케냐'), S('론리플래닛 케냐', 'https://www.lonelyplanet.com/articles/things-to-know-before-traveling-to-kenya')]];
g('bw').deal = ['길가에서 직접 만든 것을 파는 사람에게는 많이 깎지 않아요. 시세를 몰라 싸게 부르는 일도 있어요.', S('온더고 투어 보츠와나', 'https://www.onthegotours.com/uk/Botswana/Guides/Travel-tips-and-useful-info')];
g('na').deal = ['시장에서는 흥정이 보통이에요. 여행자에게는 비싸게 부르는 일이 많아요.', OG('Namibia', '나미비아')];
g('za').deal = ['가게와 마트는 정해진 값이에요. 공예품 시장에서는 흥정해도 괜찮아요.', S('월드트래블가이드 남아공', 'https://www.worldtravelguide.net/guides/africa/south-africa/shopping-nightlife')];
g('ge').deal = ['데제르티르 시장과 드라이브리지 벼룩시장에서는 흥정해도 돼요. 식당, 카페, 가게는 정해진 값이에요.', S('사흐바트래블 조지아', 'https://sakhva-travel.com/en/blog/georgia-first-time-tips/')];
/* 화장실 */
g('bo').toilet = ['휴지를 변기에 넣지 않고 옆 휴지통에 버려요. 공중화장실은 1~2볼리비아노를 받아요. 숙소에도 휴지가 없는 곳이 있어 늘 챙겨요.', [S('볼리비아 트래블사이트', 'https://boliviatravelsite.com/travel-articles/top/top-10-things-not-to-do-in-bolivia'), S('얼롱더스티로즈', 'https://www.alongdustyroads.com/posts/2016/8/3/things-to-know-travel-backpacking-guide-bolivia')]];
g('ar').toilet = ['쇼핑센터, 주유소, 버스 터미널에 화장실이 있어요. 휴지와 비누가 없는 곳이 많아 챙겨요. 문에 H는 남자, M은 여자예요.', S('플라이트센터 부에노스아이레스', 'https://www.flightcentre.co.uk/travel-guides/argentina/buenos-aires/restrooms')];
g('br').toilet = ['휴지를 변기에 넣지 않고 옆 휴지통에 버려요.', [S('컬처트립 브라질', 'https://www.theculturetrip.com/south-america/brazil/articles/11-things-you-should-never-do-in-brazil-ever'), S('데스티네이션리스 트래블', 'https://destinationlesstravel.com/backpacking-brazil-important-tips/')]];
g('za').toilet = ['큰 도로의 주유소 화장실이 크고 깨끗해요. 도시에서는 쇼핑몰과 식당 화장실을 써요.', S('포도스 남아공 화장실', 'https://www.fodors.com/world/africa-and-middle-east/south-africa/travel-tips/restrooms-285809610'), '거리 화장실은 혼자 가지 않아요.'];
g('jp').toilet = ['역, 공원, 백화점 화장실이 깨끗하고 공짜예요. 편의점도 쓸 수 있는 곳이 많지만 가게마다 달라요. 손 닦을 종이가 없는 곳이 많아 손수건을 챙겨요.', [S('닛폰닷컴 편의점 화장실', 'https://www.nippon.com/en/articles/-/16494'), S('라이브재팬', 'https://livejapan.com/ko/in-tokyo/in-pref-tokyo/in-tokyo_train_station/article-a0003704/')], '물 내리는 손잡이의 大는 큰 물, 小는 작은 물이에요.'];
g('sg').toilet = ['쇼핑몰 화장실을 함께 쓰는 식당과 카페가 많아요. 몰 안의 표시를 따라가요.', S('싱가포르 화장실 이야기', 'https://meanwhileinsingapore.substack.com/p/25-going-to-the-loo-in-singapore')];
g('nz').toilet = ['마을마다 공중화장실이 있고 대부분 공짜예요. 쇼핑몰에도 있어요. 주유소는 손님에게만 열어 주는 곳이 있어요.', [S('포도스 뉴질랜드 이야기방', 'https://www.fodors.com/community/australia-and-the-pacific/restroom-availibility-in-nz-416389-printthread/?pp=40'), S('뉴질랜드 AA 트래블러', 'https://www.scoop.co.nz/stories/CU1701/S00096/kiwis-identify-the-best-spots-for-when-youve-just-got-to-go.htm')]];
g('ca').toilet = ['거리 화장실이 적어요. 쇼핑몰이나 카페 화장실을 쓰는데, 카페는 무언가 사야 열어 주는 곳이 있어요.', [S('캐나다 방송 CBC', 'https://www.cbc.ca/1.5645470'), S('나시티 토론토', 'https://www.narcity.com/2668299278.html')]];
g('ae').toilet = ['공중화장실이 깨끗한 편이에요. 휴지 대신 옆에 물 호스가 있는 곳이 많아요.', S('트래블채널 화장실 안내', 'https://www.travelchannel.com/interests/travel-tips/articles/a-guide-to-bathrooms-around-the-world')];
/* 술 나이 */
const D = (i, t, x) => { g(i).drink = x ? [t, AG, x] : [t, AG]; }, B18 = '18세부터 살 수 있어요.', NW = '밤에 술집에서 걸어 나오지 않아요. 택시를 불러요.';
D('ge', B18, '식사 때 건배를 여러 번 하니 조금씩 마셔요.'); D('pe', B18, '높은 곳에 도착한 날에는 마시지 않아요.'); D('bo', B18, '높은 곳에 도착한 날에는 마시지 않아요.');
g('ar').drink = ['18세부터예요. 길에서는 마실 수 없어요. 부에노스아이레스 마트는 밤 10시까지만 술을 팔아요.', [BA, AG]];
['ke', 'tz', 'zw', 'bw', 'na'].forEach(i => D(i, B18, NW)); D('zm', '18세부터예요.', NW); D('za', B18, '일요일에는 술 가게가 일찍 닫거나 쉬는 곳이 많아요.');
g('eg').drink = ['21세부터예요. 허가받은 식당, 호텔, 휴양지에서만 마셔요. 길에서 마시면 붙잡힐 수 있어요.', [AG, S('영국 정부 여행 안내', 'https://www.gov.uk/foreign-travel-advice/egypt/safety-and-security')]];
g('br').net = ['현지 유심은 여권으로 살 수 있지만 현지 세금 번호(CPF)를 달라고 하는 가게가 많아요. 떠나기 전에 이심을 사 두면 편해요.', S('론리플래닛 브라질 인터넷', 'https://www.lonelyplanet.com/articles/get-connected-brazil')];
g('bw').tip = ['식당에서는 10~15%를 줘요. 계산서에 이미 들어 있는 곳도 있으니 먼저 봐요. 사파리 안내인에게는 따로 줘요.', [S('온더고 투어 보츠와나', 'https://www.onthegotours.com/Botswana/Guides/Travel-tips-and-useful-info'), WT('d063561c-6284-45af-beb9-c41d873ddcfa')]];
/* 말라리아 지역 확인, 잠비아 비닐봉지 */
const MB = S('영국 정부 보츠와나 안내', 'https://www.gov.uk/foreign-travel-advice/botswana/safety-and-security');
g('bw').health = ['강과 호수에 들어가면 악어와 하마, 물에서 옮는 병이 위험해요. 북쪽 초베와 오카방고에는 말라리아모기가 있어요. 떠나기 한 달 전에 의사와 상의해요.', [MB, WT('7e896f40-9063-4f10-97ee-d0d44f559751')]];
g('ke').health[2] = '말라리아모기가 있는 지역이 많아요. 나이로비와 아주 높은 곳은 위험이 낮아요. 떠나기 한 달 전에 의사와 상의해요.';
g('zm').ban = ['허가서가 없는 보석과 광물, 상아와 뿔은 가지고 나올 수 없어요. 비닐봉지는 가져가지 않는 편이 좋아요.', [S('외교부 잠비아 안내', 'https://0404.go.kr/ntnSafetyInfo/186/detail'), OG('za/Zambia', '잠비아')]];
TIP.bw = [1, ['5%', '10%', '15%']];
}

/* 남은 흥정·화장실·기념품과 세 나라 여행경보 지역 확인 (2026-12-26) */
{
const S = (n, u) => [n, u], g = id => C.find(x => x.id === id).b;
const A2 = '전 지역이 여행자제예요. 꼭 필요한 여행이 아니면 미루고, 가면 특별히 조심하라는 뜻이에요.';
for (const i of ['br', 'ar']) ALERT[i][2] = A2;
ALERT.za[2] = A2 + ' 2025년 12월까지는 더 높은 특별여행주의보였어요.';
ALERT.za[3] = S('외교부 보도자료 (2025-12-19)', 'https://www.mofa.go.kr/www/brd/m_4080/view.do?seq=376799');
/* 흥정 */
g('bn').deal = ['낮 시장에서는 조금 깎아 달라고 해도 괜찮아요. 가동 야시장은 값이 적혀 있으니 깎지 않아요.', [S('트래블가이즈 브루나이 물가', 'https://trvlguides.com/articles/is-brunei-expensive'), S('머스트시스폿 브루나이 쇼핑', 'https://www.mustseespots.com/brunei/articles/shopping-in-brunei-markets-malls-and-souvenirs/')], '물택시는 타기 전에 값을 정해요.'];
g('au').deal = ['가게는 정해진 값이에요. 흥정은 벼룩시장이나 길거리 시장에서만 해요.', [S('트래블렉스 흥정 안내', 'https://travelex.com.au/media/1210/bartering-guide-final.pdf')]];
g('nz').deal = ['가게에서는 보통 흥정하지 않아요. 적힌 값대로 사요.', [S('더니든 시청 쇼핑 안내', 'https://www.dunedin.govt.nz/services/new-to-dunedin/shopping-info'), S('아이익스플로어 뉴질랜드', 'https://www.iexplore.com/articles/travel-guides/australia-and-south-pacific/new-zealand/shopping-and-leisure')]];
g('cl').deal = ['흥정을 많이 하는 나라가 아니에요. 곳에 따라 예의 없게 볼 수 있어요. 공예품 시장에서 웃으면서 조금만 깎아 달라고 하는 정도는 괜찮아요.', [S('온더고 투어 칠레', 'https://www.onthegotours.com/ie/Chile/Guides/Travel-Tips-and-Useful-Info'), S('월드트래블가이드 칠레 쇼핑', 'https://worldtravelguide.net/guides/south-america/chile/shopping-nightlife')]];
g('zw').deal = ['시장과 길가 노점에서는 흥정이 보통이에요. 여행자에게 처음 값을 높게 부르기도 해요. 쇼핑몰은 정해진 값이에요.', [S('웬디우 짐바브웨 쇼핑', 'https://help.wendywutours.com.au/knowledge/shopping-zimbabwe')], '파는 사람 형편이 어려운 곳이 많으니 너무 심하게 깎지 않아요.'];
/* 화장실 */
g('mo').toilet = ['공중화장실 안내판이 200개 넘게 있어요. 안내판의 QR 코드를 찍으면 가까운 화장실과 여는 시간을 알려 줘요.', [S('마카오 정부 (안내판)', 'https://www.gov.mo/en/news/331980/'), S('마카오 정부 (QR 안내)', 'https://www.gov.mo/en/?p=304191')], '큰 호텔과 쇼핑몰 화장실도 깨끗해요.'];
g('qa').toilet = ['큰 쇼핑몰 화장실이 깨끗해요. 휴지와 비누도 잘 갖춰져 있어요.', [S('걸프타임스', 'https://www.gulf-times.com/article/731078/qatar/why-qatars-malls-and-their-toilets-are-setting-a-higher-standard-for-public-hygiene')]];
g('ke').toilet = ['나이로비 공중화장실은 돈을 받아요. 한 번에 10실링쯤이고 20실링을 받는 곳도 있어요. 휴지는 조금만 주니 챙겨 가요.', [S('스탠더드 (케냐 신문)', 'https://www.standardmedia.co.ke/amp/news/article/2001457483/kanjo-toilets-dirtier-than-hell'), S('시티즌 디지털', 'https://citizen.digital/article/nairobis-sanitation-crisis-as-some-residents-defy-guidelines-n368616'), S('펄스 (요금 인상)', 'https://www.pulse.ng/news/world/kenyans-online-react-after-nairobi-public-toilets-increase-charges-by-100/nc39tgy')], '잔돈을 준비해요.'];
/* 기념품 */
g('tm').gift = ['손으로 짠 양탄자가 유명해요. 양탄자를 가지고 나오려면 허가 서류가 필요해요. 나라에서 하는 가게에서 사면 서류를 함께 줘요. 시장에서 산 것은 양탄자 박물관에서 따로 확인받아야 해요. 50년 넘은 것은 특별 허가가 있어야 해요.', [S('투르크메니스탄 세관', 'https://customs.gov.tm/index.php/en/customs-info/for-individuals'), S('위프로젝트 기념품 안내', 'https://weproject.media/en/articles/detail/what-to-bring-back-from-turkmenistan-a-souvenir-guide/?amp=y'), S('유라시아트래블', 'https://eurasia.travel/turkmenistan/ashgabat/shopping-and-souvenirs/')], '말린 과일과 과자도 많이 사요.'];
g('mm').gift = ['골동품은 나라 밖으로 가지고 나올 수 없어요. 비싼 보석과 옥은 반출 허가가 필요할 수 있으니 사지 않는 편이 안전해요.', [S('미얀마 무역 포털 (반출 금지)', 'https://myanmartradeportal.gov.mm/guide-to-export'), S('고미얀마', 'https://www.go-myanmar.com/node/809')]];
}

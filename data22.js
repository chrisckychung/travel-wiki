/* 전체 다시 보기 1차 (2026-12-26): 모든 가게가 그런 것처럼 적은 문장 고치기 */
{
const S = (n, u) => [n, u];
/* 근거 없이 여러 나라에 똑같이 넣었던 문장을 단정하지 않게 */
const SOFT = [['식당 물은 병째 사 먹는 곳이 많아요. 탁자에 놓인 물도 따면 돈을 내요.', '병에 든 물은 돈을 내요. 탁자에 미리 놓인 병도 따면 값을 받을 수 있어요.'],
 ['공중화장실은 동전이나 카드로 돈을 내는 곳이 많아요.', '돈을 받는 공중화장실도 있어요. 잔돈을 조금 챙겨요.'], ['공중화장실은 동전을 내는 곳이 많아요.', '돈을 받는 공중화장실도 있어요. 잔돈을 조금 챙겨요.'], ['공중화장실은 카드로 돈을 내는 곳이 많아요.', '돈을 받는 공중화장실도 있어요. 카드로 내는 곳이 있어요.'],
 ['마트 봉투는 돈을 내요. 장바구니를 챙겨요.', '봉투값을 받는 마트가 있어요. 장바구니를 챙기면 편해요.'],
 ['바닷가 의자와 파라솔은 돈을 내요.', '바닷가 의자와 파라솔은 대부분 빌리는 값을 내요. 앉기 전에 물어봐요.']];
for (const id in COST) for (const k of ['pay', 'add', 'free']) COST[id][k] = COST[id][k].map(x => { if (typeof x !== 'string') return x; const r = SOFT.find(y => y[0] === x); return r ? r[1] : x; });
const ph = COST.ph;
ph.pay = ['병에 든 물(미네랄 워터)은 돈을 내요.', ['봉투값은 도시와 가게마다 달라요. 종이봉투값을 조금 받는 가게가 있어요.', [S('마닐라 불러틴 (2026-07)', 'https://mb.com.ph/2026/07/01/bringing-your-own-shopping-bag-matters-more-than-you-think')]]];
ph.free = [['많은 식당이 물을 공짜로 줘요. “서비스 워터”라고 하면 돼요. 안 주는 곳도 있어요. 배탈이 걱정되면 병에 든 물을 마셔요.', [S('인콰이어러', 'https://entertainment.inquirer.net/?p=276875'), S('더 프리맨 (세부)', 'https://www.philstar.com/the-freeman/cebu-news/2023/05/30/2270117/restos-eateries-told-have-potable-water')]]];
const kg = S('The Times of Central Asia (2025-10)', 'https://timesca.com/?p=37726');
COST.kg.add = [['식당이 봉사료를 따로 받지 못하게 하는 규정이 2025년 10월에 나왔어요. 계산서에 붙어 있으면 물어봐요.', kg]]; TIP.kg[0] = 2;
/* 여기서는 안 돼요 */
const D = (id, from, to) => { const l = DONT[id][3], i = l.findIndex(x => (Array.isArray(x) ? x[0] : x).startsWith(from)); if (i < 0) throw Error(id + from); l[i] = to; };
const dv = S('선스타 다바오 (2026)', 'https://www.sunstar.com.ph/davao/nearly-4000-anti-smoking-liquor-code-violations-cited-in-h1-2026');
D('ph', '다바오는 새벽', ['다바오는 새벽 1시부터 아침 8시까지 술을 팔지 않아요. 길 같은 공공장소에서는 하루 종일 마실 수 없어요.', dv]);
D('mn', '한 달에', ['선거 날처럼 술을 팔지 않는 날이 있어요.', S('TripBase', 'https://www.tripbase.com/drug-laws/mongolia/')]);
D('cn', '카카오톡', '구글과 유튜브는 막혀 있고 카카오톡도 잘 안 될 때가 많아요. 허가받지 않은 우회 접속(VPN)도 문제가 될 수 있어요.');
DONT.ca[1] = '가져갈 수 있지만 피울 수 있는 나이가 지역마다 18~21세로 달라요. 향이 있는 것을 막은 지역도 있어요.';
const tga = S('호주 의약품청', 'https://www.tga.gov.au/node/288026');
DONT.au[1] = '여행자는 내가 쓸 것으로 2개까지만 가져갈 수 있어요. 부치지 말고 들고 타고, 입국할 때 꼭 신고해요. 외교부는 처벌하는 나라로 안내하니 떠나기 전에 다시 확인해요.'; DONT.au[2] = [tga, S('호주 의약품청 소비자 안내', 'https://www.tga.gov.au/products/unapproved-therapeutic-goods/vaping-hub/vapes-information-patients-and-consumers')];
const au = C.find(c => c.id === 'au').b.law; au[0] = au[0].replace('니코틴 전자담배는 처방전이 있어야 살 수 있어요.', '전자담배는 약국에서만 팔아요.');
DONT.tw[1] = '가지고 들어가는 것도, 피우는 것도 처벌받아요. 외국에서 산 가열 담배(아이코스 등)도 안 돼요. 대만 공항 면세점에서 산 허가 제품만 200개비까지 돼요.'; DONT.tw[2] = [S('포커스 타이완 (2026-01)', 'https://focustaiwan.tw/society/202601190016'), S('타이베이 타임스 (2026-01)', 'https://www.taipeitimes.com/News/taiwan/archives/2026/01/20/2003850916')];
DONT.my[1] = '판매를 막은 주가 있고, 나라 전체에서 막는 법도 준비 중이에요. 아직 시작하는 날은 정해지지 않았어요. 떠나기 전에 다시 확인해요.'; DONT.my[2] = S('비즈니스 투데이 말레이시아 (2026-11)', 'https://www.businesstoday.com.my/2026/11/08/vape-linked-diseases-cost-taxpayers-rm369-million-time-for-ban-of-vape-and-nicotine-says-pharmacists/');
DONT.id[0] = 'S'; DONT.id[1] = '아직은 되지만 모두 막는 방안을 정부가 검토하고 있어요. 대마 성분(CBD)이 든 액상은 불법이에요. 떠나기 전에 다시 확인해요.'; DONT.id[2] = [].concat(Array.isArray((DONT.id[2] || [])[0]) ? DONT.id[2] : DONT.id[2] ? [DONT.id[2]] : [], [S('자카르타 포스트 (2026-11)', 'https://www.thejakartapost.com/indonesia/2026/11/12/health-ministry-considers-banning-vapes-after-mui-fatwa'), S('인도네시아 국영 라디오 (2026-09)', 'https://rri.co.id/en/national/2719326/indonesia-for-stronger-e-cigarette-controls-concerns-over-dangerous-substance')]);
}
